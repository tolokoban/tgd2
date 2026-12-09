import { getAlignmentPositions, getSize } from "./tables"

/**
 * Layout of the modules of a QR Code symbol, shared by the encoder and the decoder.
 *
 * Internal to the QR Code module: not exported by the library.
 */

/**
 * A square of modules. `modules[x + y * size]` is 1 for a dark module, 0 for a light one.
 */
export interface QRGrid {
    size: number
    modules: Uint8Array
}

export interface QRLayout {
    version: number
    size: number
    /** The function patterns (finders, timing, alignment, dark module) drawn in place. */
    modules: Uint8Array
    /** 1 for every module that does not hold data (function patterns, format and version info). */
    reserved: Uint8Array
    /** Indices of the data modules, in the zigzag order of the bits. */
    dataIndices: Uint32Array
    /** For each of the 15 bits of the format information, the indices of its two copies. */
    formatIndices: [first: number[], second: number[]]
    /** For each of the 18 bits of the version information, the indices of its two copies (empty below version 7). */
    versionIndices: [first: number[], second: number[]]
}

const layouts = new Map<number, QRLayout>()

export function getLayout(version: number): QRLayout {
    const cached = layouts.get(version)
    if (cached) return cached

    const size = getSize(version)
    const modules = new Uint8Array(size * size)
    const reserved = new Uint8Array(size * size)
    const set = (x: number, y: number, dark: boolean) => {
        if (x < 0 || y < 0 || x >= size || y >= size) return

        modules[x + y * size] = dark ? 1 : 0
        reserved[x + y * size] = 1
    }
    // Timing patterns.
    for (let i = 0; i < size; i++) {
        set(6, i, i % 2 === 0)
        set(i, 6, i % 2 === 0)
    }
    // Finder patterns, with their separators.
    for (const [cx, cy] of [
        [3, 3],
        [size - 4, 3],
        [3, size - 4],
    ]) {
        for (let dy = -4; dy <= 4; dy++) {
            for (let dx = -4; dx <= 4; dx++) {
                const dist = Math.max(Math.abs(dx), Math.abs(dy))
                set(cx + dx, cy + dy, dist !== 2 && dist !== 4)
            }
        }
    }
    // Alignment patterns.
    const positions = getAlignmentPositions(version)
    const last = positions.length - 1
    for (let i = 0; i <= last; i++) {
        for (let j = 0; j <= last; j++) {
            // Skip the three corners where the finder patterns are.
            if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) continue

            for (let dy = -2; dy <= 2; dy++) {
                for (let dx = -2; dx <= 2; dx++) {
                    set(positions[i] + dx, positions[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
                }
            }
        }
    }
    // Format information.
    const formatFirst: number[] = []
    const formatSecond: number[] = []
    const index = (x: number, y: number) => x + y * size
    for (let i = 0; i < 6; i++) formatFirst.push(index(8, i))
    formatFirst.push(index(8, 7), index(8, 8), index(7, 8))
    for (let i = 9; i < 15; i++) formatFirst.push(index(14 - i, 8))
    for (let i = 0; i < 8; i++) formatSecond.push(index(size - 1 - i, 8))
    for (let i = 8; i < 15; i++) formatSecond.push(index(8, size - 15 + i))
    for (const i of [...formatFirst, ...formatSecond]) reserved[i] = 1
    // The "dark module", always dark.
    set(8, size - 8, true)
    // Version information.
    const versionFirst: number[] = []
    const versionSecond: number[] = []
    if (version >= 7) {
        for (let i = 0; i < 18; i++) {
            const a = size - 11 + (i % 3)
            const b = Math.floor(i / 3)
            versionFirst.push(index(a, b))
            versionSecond.push(index(b, a))
        }
        for (const i of [...versionFirst, ...versionSecond]) reserved[i] = 1
    }
    // Zigzag order of the data bits: two columns at a time, from the right,
    // going up and down alternately. Column 6 is the vertical timing pattern.
    const dataIndices: number[] = []
    for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5
        const upward = ((right + 1) & 2) === 0
        for (let vert = 0; vert < size; vert++) {
            const y = upward ? size - 1 - vert : vert
            for (let j = 0; j < 2; j++) {
                const i = index(right - j, y)
                if (!reserved[i]) dataIndices.push(i)
            }
        }
    }
    const layout: QRLayout = {
        version,
        size,
        modules,
        reserved,
        dataIndices: new Uint32Array(dataIndices),
        formatIndices: [formatFirst, formatSecond],
        versionIndices: [versionFirst, versionSecond],
    }
    layouts.set(version, layout)
    return layout
}

/**
 * @returns `true` if the module at column `x` and row `y` must be flipped by mask `mask`.
 */
export function isMasked(mask: number, x: number, y: number): boolean {
    switch (mask) {
        case 0:
            return (x + y) % 2 === 0
        case 1:
            return y % 2 === 0
        case 2:
            return x % 3 === 0
        case 3:
            return (x + y) % 3 === 0
        case 4:
            return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0
        case 5:
            return ((x * y) % 2) + ((x * y) % 3) === 0
        case 6:
            return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0
        case 7:
            return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
        default:
            throw new Error(`[QRCode] Invalid mask: ${mask}!`)
    }
}

/**
 * Flip the data modules (not the reserved ones) according to `mask`.
 */
export function applyMask(layout: QRLayout, modules: Uint8Array, mask: number) {
    const { size, dataIndices } = layout
    for (const i of dataIndices) {
        if (isMasked(mask, i % size, Math.floor(i / size))) modules[i] ^= 1
    }
}
