import { encodeText } from "./encoder"
import { paintGrid } from "./image"
import type { TgdQRCodeErrorCorrection } from "./types"

export interface TgdQRCodeCreateOptions {
    /**
     * Size (in pixels) of the side of the resulting square canvas, margin included.
     *
     * Default to **256**.
     */
    size: number
    /**
     * Error correction level.
     *
     * Default to **"M"**.
     * @see {@link TgdQRCodeErrorCorrection}
     */
    errorCorrection: TgdQRCodeErrorCorrection
    /**
     * Width of the white border around the QR Code, in modules.
     * The standard asks for 4, but 1 or 2 is usually enough for phones.
     *
     * Default to **4**.
     */
    margin: number
    /**
     * CSS color of the dark modules.
     *
     * Default to **"#000"**.
     */
    colorDark: string
    /**
     * CSS color of the light modules and the margin.
     * Readers expect dark modules on a light background.
     *
     * Default to **"#fff"**.
     */
    colorLight: string
}

/**
 * Create a QR Code image.
 *
 * The text is encoded in UTF-8 (or in the more compact numeric and alphanumeric modes
 * when possible), with the smallest version (from 1 to 40) that can hold it.
 *
 * @example
 * ```ts
 * const canvas = tgdQRCodeCreate("https://tolokoban.github.io/tgd2", { size: 512 })
 * document.body.appendChild(canvas)
 * ```
 * @param text URL (or any text) to encode into the QR Code.
 * @param options Options of the resulting image.
 * @returns A square canvas with the QR Code.
 * @throws If the text is too long (more than 2953 bytes with error correction "L").
 */
export function tgdQRCodeCreate(text: string, options: Partial<TgdQRCodeCreateOptions> = {}): HTMLCanvasElement {
    const { size = 256, errorCorrection = "M", margin = 4, colorDark = "#000", colorLight = "#fff" } = options
    const grid = encodeText(text, errorCorrection)
    return paintGrid(grid, {
        canvasSize: Math.max(1, Math.round(size)),
        margin: Math.max(0, margin),
        colorDark,
        colorLight,
    })
}
