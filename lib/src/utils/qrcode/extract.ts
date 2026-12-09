import { binarize, paintGrid, readImageData, sampleGrid } from "./image"
import type { TgdQRCodeGeometry } from "./types"

/**
 * Extract a QR Code from an image, as a straight, pure black and white square.
 *
 * Each module (the little squares of the QR Code) of `geometry` is sampled once in
 * `image`, and painted as a square of `pixelsPerModule` pixels. A white margin of
 * one module is added around the QR Code. So the side of the resulting canvas is
 * `(geometry.modules + 2) * pixelsPerModule`.
 *
 * `pixelsPerModule` is chosen so that the canvas is about twice as big as the QR Code
 * in `image`.
 *
 * @param image The image that contains the QR Code.
 * @param geometry Where the QR Code is in `image`, usually given by {@link tgdQRCodeFind}.
 * @returns A canvas that can be decoded by {@link tgdQRCodeRead}.
 */
export function tgdQRCodeExtract(
    image: HTMLCanvasElement | HTMLImageElement,
    geometry: TgdQRCodeGeometry,
): HTMLCanvasElement {
    const { imageData } = readImageData(image)
    const grid = sampleGrid(binarize(imageData), geometry)
    const { x0, y0, x1, y1, x2, y2, x3, y3, modules } = geometry
    const maxEdge = Math.max(
        Math.hypot(x1 - x0, y1 - y0),
        Math.hypot(x2 - x1, y2 - y1),
        Math.hypot(x3 - x2, y3 - y2),
        Math.hypot(x0 - x3, y0 - y3),
    )
    const pixelsPerModule = Math.max(1, Math.round((2 * maxEdge) / modules))
    return paintGrid(grid, {
        canvasSize: (modules + 2) * pixelsPerModule,
        margin: 1,
        colorDark: "#000",
        colorLight: "#fff",
    })
}
