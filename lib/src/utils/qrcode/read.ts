import { decodeGrid } from "./decoder"
import { binarizeFixed, getPixel, readImageData, type QRBinaryImage } from "./image"
import type { QRGrid } from "./matrix"

/**
 * Decode a QR Code into a string.
 *
 * The image must contain a single, straight, black and white QR Code,
 * like the ones produced by {@link tgdQRCodeCreate} or {@link tgdQRCodeExtract}.
 * The margin around it can have any size. It can be rotated by a multiple of 90°.
 * To read a QR Code from a photo, use {@link tgdQRCodeFind} and {@link tgdQRCodeExtract} first.
 *
 * @param qrCodeImage A black and white square image of a QR Code.
 * @returns The decoded text, or `null` if the QR Code cannot be read.
 */
export function tgdQRCodeRead(qrCodeImage: HTMLCanvasElement | HTMLImageElement): string | null {
    const { imageData } = readImageData(qrCodeImage)
    for (const grid of readStraightGrids(binarizeFixed(imageData))) {
        const text = decodeGrid(grid)
        if (text !== null) return text
    }
    return null
}

/**
 * Find the bounding box of the dark pixels, measure the module size on a
 * finder pattern (7 modules wide), and sample the center of each module.
 *
 * The measure of the module size is not precise enough for big versions,
 * so we also return the grids of the closest versions.
 */
function* readStraightGrids(image: QRBinaryImage): Generator<QRGrid> {
    const { width, height, pixels } = image
    let left = width
    let right = -1
    let top = height
    let bottom = -1
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (!pixels[x + y * width]) continue

            if (x < left) left = x
            if (x > right) right = x
            if (y < top) top = y
            if (y > bottom) bottom = y
        }
    }
    if (right < left || bottom < top) return

    const boxWidth = right - left + 1
    const boxHeight = bottom - top + 1
    // Whatever the rotation, three corners have a finder pattern, whose outer edge is 7 modules long.
    // The fourth corner gives a random run: the second longest run is a finder.
    const runs = [
        measureRun(image, left, top, 1),
        measureRun(image, right, top, -1),
        measureRun(image, left, bottom, 1),
        measureRun(image, right, bottom, -1),
    ].sort((a, b) => b - a)
    const finderWidth = runs[1]
    if (finderWidth < 7) return

    const moduleSize = finderWidth / 7
    const estimate = Math.round(((boxWidth + boxHeight) / 2 / moduleSize - 17) / 4)
    for (const delta of [0, -1, 1, -2, 2]) {
        const version = estimate + delta
        if (version < 1 || version > 40) continue

        const size = version * 4 + 17
        const stepX = boxWidth / size
        const stepY = boxHeight / size
        const modules = new Uint8Array(size * size)
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                modules[x + y * size] = getPixel(image, left + (x + 0.5) * stepX, top + (y + 0.5) * stepY)
            }
        }
        yield { size, modules }
    }
}

/**
 * Length of the dark run starting at (x, y), going horizontally in direction `dx`.
 */
function measureRun(image: QRBinaryImage, x: number, y: number, dx: number): number {
    let length = 0
    while (getPixel(image, x + length * dx, y) === 1) length++
    return length
}
