import type { QRGrid } from "./matrix"
import type { TgdQRCodeGeometry } from "./types"

/**
 * Image processing helpers of the QR Code module.
 *
 * Internal to the QR Code module: not exported by the library.
 */

/**
 * A black and white image: `pixels[x + y * width]` is 1 for black and 0 for white.
 */
export interface QRBinaryImage {
    width: number
    height: number
    pixels: Uint8Array
}

export type QRImageSource = HTMLCanvasElement | HTMLImageElement | HTMLVideoElement | OffscreenCanvas

/**
 * Draw any image source into a 2D canvas and read its pixels.
 *
 * @param maxSize If defined, the image is scaled down so that its biggest side
 * is not greater than `maxSize` pixels.
 * @returns The pixels and the scale that has been applied.
 */
export function readImageData(source: QRImageSource, maxSize = Number.POSITIVE_INFINITY) {
    const [width, height] = getSourceSize(source)
    if (width < 1 || height < 1) throw new Error("[QRCode] The image is empty!")

    const scale = Math.min(1, maxSize / Math.max(width, height))
    const w = Math.max(1, Math.round(width * scale))
    const h = Math.max(1, Math.round(height * scale))
    const canvas = new OffscreenCanvas(w, h)
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) throw new Error("[QRCode] Unable to create a 2D context!")

    ctx.drawImage(source, 0, 0, w, h)
    return { imageData: ctx.getImageData(0, 0, w, h), scale }
}

function getSourceSize(source: QRImageSource): [width: number, height: number] {
    if (source instanceof HTMLVideoElement) return [source.videoWidth, source.videoHeight]
    if (source instanceof HTMLImageElement) return [source.naturalWidth, source.naturalHeight]
    return [source.width, source.height]
}

/**
 * Minimal difference of gray level (from 0 to 255) between a black pixel and the mean of its neighbourhood.
 */
const MIN_CONTRAST = 24

/**
 * Binarize an image with an adaptive threshold (Bradley-Roth):
 * a pixel is black if it is darker than the mean of its neighbourhood
 * by more than a few percents. This copes with uneven lighting.
 */
export function binarize({ width, height, data }: ImageData): QRBinaryImage {
    const count = width * height
    const gray = new Float32Array(count)
    for (let i = 0; i < count; i++) {
        const k = i * 4
        // Transparent pixels are considered white.
        const alpha = data[k + 3] / 255
        const luminance = 0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]
        gray[i] = luminance * alpha + 255 * (1 - alpha)
    }
    // Integral image, to get the mean of any rectangle in constant time.
    const stride = width + 1
    const integral = new Float64Array(stride * (height + 1))
    for (let y = 0; y < height; y++) {
        let rowSum = 0
        for (let x = 0; x < width; x++) {
            rowSum += gray[x + y * width]
            integral[x + 1 + (y + 1) * stride] = integral[x + 1 + y * stride] + rowSum
        }
    }
    // The window must be bigger than the 3x3 modules black center of a finder pattern.
    const radius = Math.max(8, Math.round(Math.max(width, height) / 8))
    const pixels = new Uint8Array(count)
    for (let y = 0; y < height; y++) {
        const y0 = Math.max(0, y - radius)
        const y1 = Math.min(height, y + radius + 1)
        for (let x = 0; x < width; x++) {
            const x0 = Math.max(0, x - radius)
            const x1 = Math.min(width, x + radius + 1)
            const sum =
                integral[x1 + y1 * stride] -
                integral[x0 + y1 * stride] -
                integral[x1 + y0 * stride] +
                integral[x0 + y0 * stride]
            const mean = sum / ((x1 - x0) * (y1 - y0))
            const value = gray[x + y * width]
            // The absolute contrast prevents the sensor noise of uniform areas from turning into black dots.
            pixels[x + y * width] = value < mean * 0.85 && mean - value > MIN_CONTRAST ? 1 : 0
        }
    }
    return { width, height, pixels }
}

/**
 * Binarize with a fixed threshold. Good enough for images that are already
 * black and white (with maybe some antialiasing).
 */
export function binarizeFixed({ width, height, data }: ImageData): QRBinaryImage {
    const count = width * height
    const pixels = new Uint8Array(count)
    for (let i = 0; i < count; i++) {
        const k = i * 4
        const alpha = data[k + 3] / 255
        const luminance = 0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]
        pixels[i] = luminance * alpha + 255 * (1 - alpha) < 128 ? 1 : 0
    }
    return { width, height, pixels }
}

/**
 * A 3x3 projective transformation (homography), row major.
 */
export type Homography = Float64Array

/**
 * Compute the homography that maps the points `from` to the points `to`.
 * With exactly 4 points, the mapping is exact. With more, it is a least squares fit.
 */
export function computeHomography(
    from: ReadonlyArray<readonly [number, number]>,
    to: ReadonlyArray<readonly [number, number]>,
): Homography {
    if (from.length < 4 || from.length !== to.length) {
        throw new Error("[QRCode] A homography needs at least 4 pairs of points!")
    }

    // Normalizing the points makes the linear system well conditioned.
    const [normFrom, pointsFrom] = normalizePoints(from)
    const [normTo, pointsTo] = normalizePoints(to)
    // Normal equations (A^T.A).h = A^T.b of the system A.h = b, with h33 = 1.
    const ata = new Float64Array(64)
    const atb = new Float64Array(8)
    const accumulate = (row: number[], b: number) => {
        for (let i = 0; i < 8; i++) {
            atb[i] += row[i] * b
            for (let j = 0; j < 8; j++) ata[i * 8 + j] += row[i] * row[j]
        }
    }
    for (let i = 0; i < pointsFrom.length; i++) {
        const [x, y] = pointsFrom[i]
        const [u, v] = pointsTo[i]
        accumulate([x, y, 1, 0, 0, 0, -u * x, -u * y], u)
        accumulate([0, 0, 0, x, y, 1, -v * x, -v * y], v)
    }
    const h = solveLinearSystem(ata, atb, 8)
    const normalized = new Float64Array([...h, 1])
    return multiply3(invertNormalization(normTo), multiply3(normalized, normFrom))
}

function normalizePoints(
    points: ReadonlyArray<readonly [number, number]>,
): [transform: Float64Array, normalized: Array<[number, number]>] {
    let cx = 0
    let cy = 0
    for (const [x, y] of points) {
        cx += x
        cy += y
    }
    cx /= points.length
    cy /= points.length
    let meanDistance = 0
    for (const [x, y] of points) meanDistance += Math.hypot(x - cx, y - cy)
    meanDistance /= points.length
    const scale = meanDistance > 0 ? Math.SQRT2 / meanDistance : 1
    return [
        new Float64Array([scale, 0, -scale * cx, 0, scale, -scale * cy, 0, 0, 1]),
        points.map(([x, y]) => [(x - cx) * scale, (y - cy) * scale]),
    ]
}

function invertNormalization(m: Float64Array): Float64Array {
    const scale = m[0]
    return new Float64Array([1 / scale, 0, -m[2] / scale, 0, 1 / scale, -m[5] / scale, 0, 0, 1])
}

function multiply3(a: Float64Array, b: Float64Array): Float64Array {
    const result = new Float64Array(9)
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            let sum = 0
            for (let k = 0; k < 3; k++) sum += a[row * 3 + k] * b[k * 3 + col]
            result[row * 3 + col] = sum
        }
    }
    return result
}

/**
 * Gaussian elimination with partial pivoting.
 * @param matrix Square matrix of size `n`, row major. It is modified.
 * @param vector Right hand side. It is modified.
 */
function solveLinearSystem(matrix: Float64Array, vector: Float64Array, n: number): Float64Array {
    for (let col = 0; col < n; col++) {
        let pivot = col
        for (let row = col + 1; row < n; row++) {
            if (Math.abs(matrix[row * n + col]) > Math.abs(matrix[pivot * n + col])) pivot = row
        }
        if (Math.abs(matrix[pivot * n + col]) < 1e-12) throw new Error("[QRCode] Degenerated quadrilateral!")

        if (pivot !== col) {
            for (let k = 0; k < n; k++) {
                const tmp = matrix[col * n + k]
                matrix[col * n + k] = matrix[pivot * n + k]
                matrix[pivot * n + k] = tmp
            }
            const tmp = vector[col]
            vector[col] = vector[pivot]
            vector[pivot] = tmp
        }
        for (let row = col + 1; row < n; row++) {
            const factor = matrix[row * n + col] / matrix[col * n + col]
            if (factor === 0) continue

            for (let k = col; k < n; k++) matrix[row * n + k] -= factor * matrix[col * n + k]
            vector[row] -= factor * vector[col]
        }
    }
    const result = new Float64Array(n)
    for (let row = n - 1; row >= 0; row--) {
        let sum = vector[row]
        for (let k = row + 1; k < n; k++) sum -= matrix[row * n + k] * result[k]
        result[row] = sum / matrix[row * n + row]
    }
    return result
}

export function applyHomography(h: Homography, x: number, y: number): [x: number, y: number] {
    const w = h[6] * x + h[7] * y + h[8]
    return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]
}

/**
 * @returns The homography from module coordinates (from 0 to `modules`)
 * to image coordinates.
 */
export function getGeometryHomography(geometry: TgdQRCodeGeometry): Homography {
    const n = geometry.modules
    return computeHomography(
        [
            [0, 0],
            [n, 0],
            [n, n],
            [0, n],
        ],
        [
            [geometry.x0, geometry.y0],
            [geometry.x1, geometry.y1],
            [geometry.x2, geometry.y2],
            [geometry.x3, geometry.y3],
        ],
    )
}

/**
 * Read the color of each module of the QR Code.
 * Each module is sampled on 5 points (center and around) and the majority wins.
 */
export function sampleGrid(image: QRBinaryImage, geometry: TgdQRCodeGeometry): QRGrid {
    const size = geometry.modules
    const h = getGeometryHomography(geometry)
    const modules = new Uint8Array(size * size)
    const offsets = [
        [0.5, 0.5],
        [0.3, 0.3],
        [0.7, 0.3],
        [0.3, 0.7],
        [0.7, 0.7],
    ]
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            let votes = 0
            for (const [dx, dy] of offsets) votes += getPixel(image, ...applyHomography(h, x + dx, y + dy))
            modules[x + y * size] = votes >= 3 ? 1 : 0
        }
    }
    return { size, modules }
}

/**
 * @returns 1 for black, 0 for white. Outside of the image is white.
 */
export function getPixel({ width, height, pixels }: QRBinaryImage, x: number, y: number): number {
    const ix = Math.floor(x)
    const iy = Math.floor(y)
    if (ix < 0 || iy < 0 || ix >= width || iy >= height) return 0

    return pixels[ix + iy * width]
}

/**
 * Paint a grid into a new canvas, with a white margin of `margin` modules
 * and `pixelsPerModule` pixels per module.
 */
export function paintGrid(
    { size, modules }: QRGrid,
    options: {
        canvasSize: number
        margin: number
        colorDark: string
        colorLight: string
    },
): HTMLCanvasElement {
    const { canvasSize, margin, colorDark, colorLight } = options
    const canvas = document.createElement("canvas")
    canvas.width = canvasSize
    canvas.height = canvasSize
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("[QRCode] Unable to create a 2D context!")

    ctx.fillStyle = colorLight
    ctx.fillRect(0, 0, canvasSize, canvasSize)
    ctx.fillStyle = colorDark
    const scale = canvasSize / (size + 2 * margin)
    // Rounded boundaries: crisp modules without gaps, even when `scale` is not an integer.
    const edge = (i: number) => Math.round((i + margin) * scale)
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (!modules[x + y * size]) continue

            const left = edge(x)
            const top = edge(y)
            ctx.fillRect(left, top, edge(x + 1) - left, edge(y + 1) - top)
        }
    }
    return canvas
}
