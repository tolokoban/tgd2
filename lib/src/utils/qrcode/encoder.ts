import { applyMask, getLayout, type QRGrid, type QRLayout } from "./matrix"
import { reedSolomonEncode } from "./reed-solomon"
import {
    ALPHANUMERIC_CHARSET,
    getBlocksLayout,
    getCharCountBits,
    getFormatBits,
    getVersionBits,
    QRMode,
} from "./tables"
import type { TgdQRCodeErrorCorrection } from "./types"

/**
 * Turn a text into a grid of modules.
 *
 * Internal to the QR Code module: not exported by the library.
 *
 * The whole text is encoded in a single segment, using the most compact mode
 * that can hold all its characters: numeric, alphanumeric or bytes (UTF-8).
 *
 * @param minVersion Smallest version to use. The actual version is the smallest
 * one, greater or equal to `minVersion`, that can hold the text.
 */
export function encodeText(text: string, ecc: TgdQRCodeErrorCorrection, minVersion = 1): QRGrid {
    const segment = makeSegment(text)
    for (let version = Math.max(1, minVersion); version <= 40; version++) {
        const blocks = getBlocksLayout(version, ecc)
        const countBits = getCharCountBits(segment.mode, version)
        if (segment.count >= 1 << countBits) continue

        const capacity = blocks.dataCodewords * 8
        const usedBits = 4 + countBits + segment.bits.length
        if (usedBits > capacity) continue

        const bits = new BitBuffer()
        bits.append(segment.mode, 4)
        bits.append(segment.count, countBits)
        bits.appendBuffer(segment.bits)
        // Terminator, then padding to a byte boundary.
        bits.append(0, Math.min(4, capacity - bits.length))
        bits.append(0, (8 - (bits.length % 8)) % 8)
        const data = bits.toBytes()
        const codewords = new Uint8Array(blocks.dataCodewords)
        codewords.set(data)
        for (let i = data.length; i < codewords.length; i++) codewords[i] = (i - data.length) % 2 === 0 ? 0xec : 0x11
        return drawSymbol(version, ecc, interleave(codewords, version, ecc))
    }
    throw new Error(`[tgdQRCodeCreate] The text is too long to fit in a QR Code (${text.length} characters)!`)
}

interface Segment {
    mode: QRMode
    /** Number of characters (or bytes in byte mode). */
    count: number
    bits: BitBuffer
}

function makeSegment(text: string): Segment {
    const bits = new BitBuffer()
    if (/^\d*$/.test(text)) {
        for (let i = 0; i < text.length; i += 3) {
            const group = text.slice(i, i + 3)
            bits.append(Number.parseInt(group, 10), group.length * 3 + 1)
        }
        return { mode: QRMode.Numeric, count: text.length, bits }
    }
    if ([...text].every((c) => ALPHANUMERIC_CHARSET.includes(c))) {
        for (let i = 0; i < text.length; i += 2) {
            const a = ALPHANUMERIC_CHARSET.indexOf(text.charAt(i))
            if (i + 1 < text.length) {
                bits.append(a * 45 + ALPHANUMERIC_CHARSET.indexOf(text.charAt(i + 1)), 11)
            } else {
                bits.append(a, 6)
            }
        }
        return { mode: QRMode.Alphanumeric, count: text.length, bits }
    }
    const bytes = new TextEncoder().encode(text)
    for (const byte of bytes) bits.append(byte, 8)
    return { mode: QRMode.Byte, count: bytes.length, bits }
}

/**
 * Split the data in blocks, add the error correction codewords to each block,
 * and interleave the blocks.
 */
function interleave(data: Uint8Array, version: number, ecc: TgdQRCodeErrorCorrection): Uint8Array {
    const { blocksCount, eccPerBlock, shortBlocksCount, shortBlockLength, rawCodewords } = getBlocksLayout(version, ecc)
    const blocks: Uint8Array[] = []
    let offset = 0
    for (let i = 0; i < blocksCount; i++) {
        const dataLength = shortBlockLength - eccPerBlock + (i < shortBlocksCount ? 0 : 1)
        const blockData = data.subarray(offset, offset + dataLength)
        offset += dataLength
        // Short blocks get a dummy codeword so that all blocks have the same length.
        const block = new Uint8Array(shortBlockLength + 1)
        block.set(blockData)
        block.set(reedSolomonEncode(blockData, eccPerBlock), shortBlockLength + 1 - eccPerBlock)
        blocks.push(block)
    }
    const result = new Uint8Array(rawCodewords)
    let k = 0
    for (let i = 0; i <= shortBlockLength; i++) {
        for (let j = 0; j < blocks.length; j++) {
            // Skip the dummy codewords.
            if (i === shortBlockLength - eccPerBlock && j < shortBlocksCount) continue

            result[k++] = blocks[j][i]
        }
    }
    return result
}

function drawSymbol(version: number, ecc: TgdQRCodeErrorCorrection, codewords: Uint8Array): QRGrid {
    const layout = getLayout(version)
    const base = layout.modules.slice()
    const { dataIndices } = layout
    const bitsCount = codewords.length * 8
    for (let i = 0; i < bitsCount; i++) {
        base[dataIndices[i]] = (codewords[i >>> 3] >>> (7 - (i & 7))) & 1
    }
    if (version >= 7) {
        const versionBits = getVersionBits(version)
        for (let i = 0; i < 18; i++) {
            const bit = (versionBits >>> i) & 1
            base[layout.versionIndices[0][i]] = bit
            base[layout.versionIndices[1][i]] = bit
        }
    }
    let bestModules = base
    let bestPenalty = Number.POSITIVE_INFINITY
    for (let mask = 0; mask < 8; mask++) {
        const modules = base.slice()
        applyMask(layout, modules, mask)
        writeFormatBits(layout, modules, ecc, mask)
        const penalty = computePenalty(layout.size, modules)
        if (penalty < bestPenalty) {
            bestPenalty = penalty
            bestModules = modules
        }
    }
    return { size: layout.size, modules: bestModules }
}

function writeFormatBits(layout: QRLayout, modules: Uint8Array, ecc: TgdQRCodeErrorCorrection, mask: number) {
    const formatBits = getFormatBits(ecc, mask)
    for (let i = 0; i < 15; i++) {
        const bit = (formatBits >>> i) & 1
        modules[layout.formatIndices[0][i]] = bit
        modules[layout.formatIndices[1][i]] = bit
    }
}

/**
 * Penalty score of a masked symbol, as defined by the standard.
 * The mask with the lowest score is the easiest to read.
 */
function computePenalty(size: number, modules: Uint8Array): number {
    let penalty = 0
    const get = (x: number, y: number) => modules[x + y * size]
    for (let pass = 0; pass < 2; pass++) {
        // pass 0: rows, pass 1: columns.
        const at = pass === 0 ? (i: number, j: number) => get(j, i) : (i: number, j: number) => get(i, j)
        for (let i = 0; i < size; i++) {
            // Rule 1: runs of 5 or more modules of the same color.
            let runColor = -1
            let runLength = 0
            for (let j = 0; j < size; j++) {
                const color = at(i, j)
                if (color === runColor) {
                    runLength++
                    if (runLength === 5) penalty += 3
                    else if (runLength > 5) penalty++
                } else {
                    runColor = color
                    runLength = 1
                }
            }
            // Rule 3: patterns that look like a finder: 1:1:3:1:1 with 4 light modules on one side.
            for (let j = -4; j < size; j++) {
                if (matchesFinderLike(at, i, j, size)) penalty += 40
            }
        }
    }
    // Rule 2: 2x2 blocks of the same color.
    for (let y = 0; y < size - 1; y++) {
        for (let x = 0; x < size - 1; x++) {
            const color = get(x, y)
            if (color === get(x + 1, y) && color === get(x, y + 1) && color === get(x + 1, y + 1)) penalty += 3
        }
    }
    // Rule 4: balance of dark and light modules.
    let dark = 0
    for (const module of modules) dark += module
    const total = size * size
    const k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1
    penalty += Math.max(0, k) * 10
    return penalty
}

const FINDER_LIKE_A = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0]
const FINDER_LIKE_B = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1]

function matchesFinderLike(at: (i: number, j: number) => number, i: number, start: number, size: number): boolean {
    let matchA = true
    let matchB = true
    for (let k = 0; k < 11 && (matchA || matchB); k++) {
        const j = start + k
        // Outside of the symbol is the light quiet zone.
        const color = j < 0 || j >= size ? 0 : at(i, j)
        if (color !== FINDER_LIKE_A[k]) matchA = false
        if (color !== FINDER_LIKE_B[k]) matchB = false
    }
    return matchA || matchB
}

export class BitBuffer {
    private readonly bits: number[] = []

    get length() {
        return this.bits.length
    }

    append(value: number, length: number) {
        for (let i = length - 1; i >= 0; i--) this.bits.push((value >>> i) & 1)
    }

    appendBuffer(buffer: BitBuffer) {
        for (const bit of buffer.bits) this.bits.push(bit)
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(Math.ceil(this.bits.length / 8))
        for (let i = 0; i < this.bits.length; i++) bytes[i >>> 3] |= this.bits[i] << (7 - (i & 7))
        return bytes
    }
}
