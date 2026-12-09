import { gfDiv, gfMul, gfPow2 } from "./galois"

/**
 * Reed-Solomon codes over GF(256), as used by QR Codes:
 * the generator polynomial has the roots alpha^0 ... alpha^(n-1).
 *
 * Internal to the QR Code module: not exported by the library.
 */

const generators = new Map<number, Uint8Array>()

/**
 * Coefficients of the generator polynomial of degree `degree`,
 * from the highest power to the lowest, without the leading 1.
 */
function getGenerator(degree: number): Uint8Array {
    const cached = generators.get(degree)
    if (cached) return cached

    const result = new Uint8Array(degree)
    result[degree - 1] = 1
    // Multiply by (x - alpha^i) for i in [0, degree).
    let root = 1
    for (let i = 0; i < degree; i++) {
        for (let j = 0; j < degree; j++) {
            result[j] = gfMul(result[j], root)
            if (j + 1 < degree) result[j] ^= result[j + 1]
        }
        root = gfMul(root, 2)
    }
    generators.set(degree, result)
    return result
}

/**
 * @returns The `eccLength` error correction codewords of `data`.
 */
export function reedSolomonEncode(data: ArrayLike<number>, eccLength: number): Uint8Array {
    const generator = getGenerator(eccLength)
    const result = new Uint8Array(eccLength)
    for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ result[0]
        result.copyWithin(0, 1)
        result[eccLength - 1] = 0
        for (let j = 0; j < eccLength; j++) result[j] ^= gfMul(generator[j], factor)
    }
    return result
}

/**
 * Fix the errors of a block in place.
 *
 * @param block Data codewords followed by `eccLength` error correction codewords.
 * The first codeword is the coefficient of the highest power.
 * @returns `false` if there are too many errors to fix them.
 */
export function reedSolomonDecode(block: Uint8Array, eccLength: number): boolean {
    const n = block.length
    const syndromes = computeSyndromes(block, eccLength)
    if (syndromes.every((s) => s === 0)) return true

    // Polynomials below are stored from the lowest power to the highest.
    const locator = berlekampMassey(syndromes)
    const errorsCount = locator.length - 1
    if (errorsCount * 2 > eccLength) return false

    // Chien search: the error at power `p` makes `locator(alpha^-p)` vanish.
    const powers: number[] = []
    for (let p = 0; p < n; p++) {
        if (evaluate(locator, gfPow2(-p)) === 0) powers.push(p)
    }
    if (powers.length !== errorsCount) return false

    // Forney algorithm. Omega = Syndromes * Locator mod x^eccLength
    const omega = new Uint8Array(eccLength)
    for (let i = 0; i < eccLength; i++) {
        let sum = 0
        for (let j = 0; j <= i && j < locator.length; j++) sum ^= gfMul(syndromes[i - j], locator[j])
        omega[i] = sum
    }
    // Formal derivative: in GF(2^n), only the odd powers remain.
    const derivative = new Uint8Array(Math.max(1, locator.length - 1))
    for (let i = 1; i < locator.length; i += 2) derivative[i - 1] = locator[i]
    for (const p of powers) {
        const x = gfPow2(p)
        const xInv = gfPow2(-p)
        const denominator = evaluate(derivative, xInv)
        if (denominator === 0) return false

        const magnitude = gfMul(x, gfDiv(evaluate(omega, xInv), denominator))
        block[n - 1 - p] ^= magnitude
    }
    return computeSyndromes(block, eccLength).every((s) => s === 0)
}

function computeSyndromes(block: Uint8Array, eccLength: number): Uint8Array {
    const syndromes = new Uint8Array(eccLength)
    for (let i = 0; i < eccLength; i++) {
        const x = gfPow2(i)
        // Horner's method, from the highest power.
        let sum = 0
        for (const codeword of block) sum = gfMul(sum, x) ^ codeword
        syndromes[i] = sum
    }
    return syndromes
}

/**
 * @returns The error locator polynomial, from the lowest power to the highest.
 */
function berlekampMassey(syndromes: Uint8Array): number[] {
    let current: number[] = [1]
    let previous: number[] = [1]
    let length = 0
    let shift = 1
    let previousDiscrepancy = 1
    for (let k = 0; k < syndromes.length; k++) {
        let discrepancy = syndromes[k]
        for (let i = 1; i <= length; i++) discrepancy ^= gfMul(current[i] ?? 0, syndromes[k - i])
        if (discrepancy === 0) {
            shift++
            continue
        }

        const coef = gfDiv(discrepancy, previousDiscrepancy)
        const next = current.slice()
        while (next.length < previous.length + shift) next.push(0)
        for (let i = 0; i < previous.length; i++) next[i + shift] ^= gfMul(coef, previous[i])
        if (2 * length <= k) {
            previous = current
            length = k + 1 - length
            previousDiscrepancy = discrepancy
            shift = 1
        } else {
            shift++
        }
        current = next
    }
    // Trim to the actual degree.
    current.length = length + 1
    for (let i = 0; i < current.length; i++) current[i] ??= 0
    return current
}

/**
 * Evaluate a polynomial stored from the lowest power to the highest.
 */
function evaluate(poly: ArrayLike<number>, x: number): number {
    let result = 0
    for (let i = poly.length - 1; i >= 0; i--) result = gfMul(result, x) ^ poly[i]
    return result
}
