import { getLayout, isMasked, type QRGrid } from "./matrix"
import { reedSolomonDecode } from "./reed-solomon"
import {
    ALPHANUMERIC_CHARSET,
    ECC_FROM_FORMAT_BITS,
    getBlocksLayout,
    getCharCountBits,
    getFormatBits,
    QRMode,
} from "./tables"
import type { TgdQRCodeErrorCorrection } from "./types"

/**
 * Decode a grid of modules into a text.
 *
 * Internal to the QR Code module: not exported by the library.
 *
 * The grid is tried in its 8 possible orientations (4 rotations, mirrored or not).
 *
 * @returns The decoded text, or `null` if the grid is not a readable QR Code.
 */
export function decodeGrid(grid: QRGrid): string | null {
    let current = grid
    for (let mirror = 0; mirror < 2; mirror++) {
        for (let rotation = 0; rotation < 4; rotation++) {
            const text = decodeOriented(current)
            if (text !== null) return text

            current = rotate(current)
        }
        current = transpose(grid)
    }
    return null
}

function decodeOriented(grid: QRGrid): string | null {
    const { size } = grid
    const version = (size - 17) / 4
    if (!Number.isInteger(version) || version < 1 || version > 40) return null

    const layout = getLayout(version)
    const format = readFormat(grid.modules, layout.formatIndices)
    if (!format) return null

    const { ecc, mask } = format
    // Read the codewords.
    const blocksLayout = getBlocksLayout(version, ecc)
    const { rawCodewords } = blocksLayout
    const { dataIndices } = layout
    const codewords = new Uint8Array(rawCodewords)
    const bitsCount = rawCodewords * 8
    for (let i = 0; i < bitsCount; i++) {
        const index = dataIndices[i]
        let bit = grid.modules[index]
        if (isMasked(mask, index % size, Math.floor(index / size))) bit ^= 1
        codewords[i >>> 3] |= bit << (7 - (i & 7))
    }
    // De-interleave and correct the blocks.
    const { blocksCount, eccPerBlock, shortBlocksCount, shortBlockLength, dataCodewords } = blocksLayout
    const blocks: Uint8Array[] = []
    for (let j = 0; j < blocksCount; j++) {
        blocks.push(new Uint8Array(j < shortBlocksCount ? shortBlockLength : shortBlockLength + 1))
    }
    let k = 0
    for (let i = 0; i <= shortBlockLength; i++) {
        for (let j = 0; j < blocksCount; j++) {
            if (i === shortBlockLength - eccPerBlock && j < shortBlocksCount) continue

            // In short blocks, the error correction codewords come one position earlier.
            const index = j < shortBlocksCount && i > shortBlockLength - eccPerBlock ? i - 1 : i
            blocks[j][index] = codewords[k++]
        }
    }
    const data = new Uint8Array(dataCodewords)
    let offset = 0
    for (const block of blocks) {
        if (!reedSolomonDecode(block, eccPerBlock)) return null

        const dataLength = block.length - eccPerBlock
        data.set(block.subarray(0, dataLength), offset)
        offset += dataLength
    }
    return parseSegments(data, version)
}

function readFormat(
    modules: Uint8Array,
    [first, second]: [number[], number[]],
): { ecc: TgdQRCodeErrorCorrection; mask: number } | null {
    let bitsA = 0
    let bitsB = 0
    for (let i = 0; i < 15; i++) {
        bitsA |= modules[first[i]] << i
        bitsB |= modules[second[i]] << i
    }
    // Find the closest valid format information (BCH code: up to 3 errors).
    let best: { ecc: TgdQRCodeErrorCorrection; mask: number } | null = null
    let bestDistance = 4
    for (let eccBits = 0; eccBits < 4; eccBits++) {
        const ecc = ECC_FROM_FORMAT_BITS[eccBits]
        for (let mask = 0; mask < 8; mask++) {
            const expected = getFormatBits(ecc, mask)
            const distance = Math.min(countBits(expected ^ bitsA), countBits(expected ^ bitsB))
            if (distance < bestDistance) {
                bestDistance = distance
                best = { ecc, mask }
            }
        }
    }
    return best
}

function countBits(value: number): number {
    let count = 0
    while (value) {
        count += value & 1
        value >>>= 1
    }
    return count
}

/**
 * Encodings of the ECI designators supported by `TextDecoder`.
 */
const ECI_ENCODINGS: Record<number, string> = {
    1: "iso-8859-1",
    3: "iso-8859-1",
    4: "iso-8859-2",
    5: "iso-8859-3",
    6: "iso-8859-4",
    7: "iso-8859-5",
    8: "iso-8859-6",
    9: "iso-8859-7",
    10: "iso-8859-8",
    11: "windows-874",
    13: "iso-8859-11",
    15: "iso-8859-13",
    16: "iso-8859-14",
    17: "iso-8859-15",
    18: "iso-8859-16",
    20: "shift_jis",
    21: "windows-1250",
    22: "windows-1251",
    23: "windows-1252",
    24: "windows-1256",
    25: "utf-16be",
    26: "utf-8",
    27: "us-ascii",
    28: "big5",
    29: "gb18030",
    30: "euc-kr",
}

function parseSegments(data: Uint8Array, version: number): string | null {
    const reader = new BitReader(data)
    let text = ""
    let encoding: string | null = null
    while (reader.remaining >= 4) {
        const mode = reader.read(4)
        switch (mode) {
            case 0:
                // Terminator.
                return text
            case QRMode.Numeric: {
                let count = reader.read(getCharCountBits(QRMode.Numeric, version))
                while (count > 0) {
                    const digits = Math.min(3, count)
                    const value = reader.read(digits * 3 + 1)
                    text += `${value}`.padStart(digits, "0")
                    count -= digits
                }
                break
            }
            case QRMode.Alphanumeric: {
                let count = reader.read(getCharCountBits(QRMode.Alphanumeric, version))
                while (count > 1) {
                    const value = reader.read(11)
                    text += ALPHANUMERIC_CHARSET.charAt(Math.floor(value / 45))
                    text += ALPHANUMERIC_CHARSET.charAt(value % 45)
                    count -= 2
                }
                if (count === 1) text += ALPHANUMERIC_CHARSET.charAt(reader.read(6))
                break
            }
            case QRMode.Byte: {
                const count = reader.read(getCharCountBits(QRMode.Byte, version))
                if (reader.remaining < count * 8) return null

                const bytes = new Uint8Array(count)
                for (let i = 0; i < count; i++) bytes[i] = reader.read(8)
                text += decodeBytes(bytes, encoding)
                break
            }
            case QRMode.Kanji: {
                const count = reader.read(getCharCountBits(QRMode.Kanji, version))
                const bytes = new Uint8Array(count * 2)
                for (let i = 0; i < count; i++) {
                    const value = reader.read(13)
                    let code = (Math.floor(value / 0xc0) << 8) | (value % 0xc0)
                    code += code < 0x1f00 ? 0x8140 : 0xc140
                    bytes[i * 2] = code >>> 8
                    bytes[i * 2 + 1] = code & 0xff
                }
                text += decodeBytes(bytes, "shift_jis")
                break
            }
            case QRMode.Eci: {
                let designator = reader.read(8)
                if ((designator & 0x80) === 0) {
                    // One byte: 0xxxxxxx
                } else if ((designator & 0xc0) === 0x80) {
                    designator = ((designator & 0x3f) << 8) | reader.read(8)
                } else if ((designator & 0xe0) === 0xc0) {
                    designator = ((designator & 0x1f) << 16) | reader.read(16)
                } else {
                    return null
                }
                encoding = ECI_ENCODINGS[designator] ?? null
                break
            }
            case QRMode.StructuredAppend:
                // Position and parity of this symbol in a sequence: not needed for a single symbol.
                reader.read(16)
                break
            case QRMode.Fnc1First:
                break
            case QRMode.Fnc1Second:
                reader.read(8)
                break
            default:
                return null
        }
        if (reader.remaining < 0) return null
    }
    return text
}

/**
 * Without any ECI, the standard says the bytes are ISO-8859-1, but most generators
 * actually write UTF-8. So we try UTF-8 first.
 */
function decodeBytes(bytes: Uint8Array, encoding: string | null): string {
    if (encoding) {
        try {
            return new TextDecoder(encoding).decode(bytes)
        } catch {
            // Encoding not supported by this browser: fall back to the guess below.
        }
    }
    try {
        return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    } catch {
        return new TextDecoder("iso-8859-1").decode(bytes)
    }
}

class BitReader {
    private position = 0

    constructor(private readonly data: Uint8Array) {}

    get remaining() {
        return this.data.length * 8 - this.position
    }

    read(length: number): number {
        let value = 0
        for (let i = 0; i < length; i++) {
            const pos = this.position++
            const byte = this.data[pos >>> 3] ?? 0
            value = (value << 1) | ((byte >>> (7 - (pos & 7))) & 1)
        }
        return value
    }
}

/**
 * Rotate a grid by 90 degrees clockwise.
 */
function rotate({ size, modules }: QRGrid): QRGrid {
    const result = new Uint8Array(size * size)
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) result[size - 1 - y + x * size] = modules[x + y * size]
    }
    return { size, modules: result }
}

function transpose({ size, modules }: QRGrid): QRGrid {
    const result = new Uint8Array(size * size)
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) result[y + x * size] = modules[x + y * size]
    }
    return { size, modules: result }
}
