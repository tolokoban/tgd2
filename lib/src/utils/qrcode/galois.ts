/**
 * Arithmetic in GF(256) with the QR Code primitive polynomial
 * x^8 + x^4 + x^3 + x^2 + 1 (0x11D).
 *
 * Internal to the QR Code module: not exported by the library.
 */

const EXP = new Uint8Array(512)
const LOG = new Uint8Array(256)

let value = 1
for (let i = 0; i < 255; i++) {
    EXP[i] = value
    LOG[value] = i
    value <<= 1
    if (value & 0x100) value ^= 0x11d
}
// Doubling the table avoids a modulo in `gfMul()`.
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]

export function gfMul(a: number, b: number): number {
    if (a === 0 || b === 0) return 0

    return EXP[LOG[a] + LOG[b]]
}

export function gfDiv(a: number, b: number): number {
    if (b === 0) throw new Error("[QRCode] Division by zero in GF(256)!")
    if (a === 0) return 0

    return EXP[(LOG[a] + 255 - LOG[b]) % 255]
}

/**
 * @returns alpha^n, for any integer `n` (even negative).
 */
export function gfPow2(n: number): number {
    return EXP[((n % 255) + 255) % 255]
}
