import { detectQRCode } from "./detector"
import { binarize, readImageData } from "./image"
import type { TgdQRCodeGeometry } from "./types"

/**
 * Find a QR Code in an image.
 *
 * The QR Code can be rotated and seen in perspective, but it must be sharp enough
 * and its three finder patterns (the big squares in the corners) must be visible.
 *
 * @example
 * ```ts
 * const geometry = tgdQRCodeFind(photo)
 * if (geometry) {
 *     const text = tgdQRCodeRead(tgdQRCodeExtract(photo, geometry))
 * }
 * ```
 * @param image The image in which to look for a QR Code.
 * @returns The position of the QR Code inside `image` (in pixels), or `null` if not found.
 * @see {@link TgdQRCodeGeometry}
 */
export function tgdQRCodeFind(image: HTMLCanvasElement | HTMLImageElement): TgdQRCodeGeometry | null {
    const { imageData } = readImageData(image)
    return detectQRCode(binarize(imageData))
}
