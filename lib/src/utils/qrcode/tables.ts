import type { TgdQRCodeErrorCorrection } from "./types"

/**
 * Constants of the QR Code standard (ISO/IEC 18004).
 *
 * Internal to the QR Code module: not exported by the library.
 */

/**
 * Index of the error correction level in the tables below.
 */
export const ECC_INDEX: Record<TgdQRCodeErrorCorrection, number> = { L: 0, M: 1, Q: 2, H: 3 }

/**
 * Two bits stored in the format information.
 */
export const ECC_FORMAT_BITS: Record<TgdQRCodeErrorCorrection, number> = { L: 1, M: 0, Q: 3, H: 2 }

export const ECC_FROM_FORMAT_BITS: TgdQRCodeErrorCorrection[] = ["M", "L", "H", "Q"]

// Index 0 is unused: versions go from 1 to 40.
// biome-ignore format: keep matrix-like alignment
// prettier-ignore
const ECC_CODEWORDS_PER_BLOCK = [
    [-1,  7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], // L
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], // M
    [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], // Q
    [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], // H
]

// biome-ignore format: keep matrix-like alignment
// prettier-ignore
const ECC_BLOCKS_COUNT = [
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2,  4,  4,  4,  4,  4,  6,  6,  6,  6,  7,  8,  8,  9,  9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25], // L
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5,  5,  5,  8,  9,  9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49], // M
    [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8,  8,  8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68], // Q
    [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8,  8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81], // H
]

export interface QRBlocksLayout {
    /** Number of error correction codewords in each block. */
    eccPerBlock: number
    /** Total number of blocks. */
    blocksCount: number
    /** Number of blocks with one data codeword less than the others. */
    shortBlocksCount: number
    /** Number of codewords (data + ecc) in a short block. */
    shortBlockLength: number
    /** Total number of codewords (data + ecc) of the symbol. */
    rawCodewords: number
    /** Total number of data codewords of the symbol. */
    dataCodewords: number
}

export function getBlocksLayout(version: number, ecc: TgdQRCodeErrorCorrection): QRBlocksLayout {
    const index = ECC_INDEX[ecc]
    const eccPerBlock = ECC_CODEWORDS_PER_BLOCK[index][version]
    const blocksCount = ECC_BLOCKS_COUNT[index][version]
    const rawCodewords = Math.floor(getRawDataModulesCount(version) / 8)
    return {
        eccPerBlock,
        blocksCount,
        shortBlocksCount: blocksCount - (rawCodewords % blocksCount),
        shortBlockLength: Math.floor(rawCodewords / blocksCount),
        rawCodewords,
        dataCodewords: rawCodewords - eccPerBlock * blocksCount,
    }
}

/**
 * Number of modules available for data and error correction
 * (everything but the function patterns and the format/version information).
 * It can be a little more than a multiple of 8: these remainder bits are left blank.
 */
export function getRawDataModulesCount(version: number): number {
    let result = (16 * version + 128) * version + 64
    if (version >= 2) {
        const alignCount = Math.floor(version / 7) + 2
        result -= (25 * alignCount - 10) * alignCount - 55
        if (version >= 7) result -= 36
    }
    return result
}

/**
 * @returns The coordinates of the centers of the alignment patterns,
 * on both axes (ascending).
 */
export function getAlignmentPositions(version: number): number[] {
    if (version === 1) return []

    const alignCount = Math.floor(version / 7) + 2
    const step = Math.floor((version * 8 + alignCount * 3 + 5) / (alignCount * 4 - 4)) * 2
    const size = getSize(version)
    const result = [6]
    for (let pos = size - 7; result.length < alignCount; pos -= step) result.splice(1, 0, pos)
    return result
}

export function getSize(version: number): number {
    return version * 4 + 17
}

export enum QRMode {
    Numeric = 0b0001,
    Alphanumeric = 0b0010,
    StructuredAppend = 0b0011,
    Byte = 0b0100,
    Fnc1First = 0b0101,
    Eci = 0b0111,
    Kanji = 0b1000,
    Fnc1Second = 0b1001,
}

/**
 * Number of bits of the characters count field.
 */
export function getCharCountBits(mode: QRMode, version: number): number {
    const range = version < 10 ? 0 : version < 27 ? 1 : 2
    switch (mode) {
        case QRMode.Numeric:
            return [10, 12, 14][range]
        case QRMode.Alphanumeric:
            return [9, 11, 13][range]
        case QRMode.Byte:
            return [8, 16, 16][range]
        case QRMode.Kanji:
            return [8, 10, 12][range]
        default:
            return 0
    }
}

export const ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:"

/**
 * 15 bits of format information: error correction level and mask, with BCH error correction.
 */
export function getFormatBits(ecc: TgdQRCodeErrorCorrection, mask: number): number {
    const data = (ECC_FORMAT_BITS[ecc] << 3) | mask
    let rem = data
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537)
    return ((data << 10) | rem) ^ 0x5412
}

/**
 * 18 bits of version information (only for versions 7 and above), with BCH error correction.
 */
export function getVersionBits(version: number): number {
    let rem = version
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25)
    return (version << 12) | rem
}
