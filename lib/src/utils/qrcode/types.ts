/**
 * Error correction level of a QR Code:
 *
 * - `L`: about 7% of the codewords can be restored.
 * - `M`: about 15%.
 * - `Q`: about 25%.
 * - `H`: about 30%.
 *
 * The higher the level, the bigger the QR Code for the same text.
 */
export type TgdQRCodeErrorCorrection = "L" | "M" | "Q" | "H"

/**
 * Position of a QR Code in an image, in pixels.
 *
 * The four points are the **outer corners** of the QR Code symbol
 * (the quiet zone, i.e. the white margin, is not included).
 * "Top left" is the corner of the symbol that has a finder pattern
 * with no other finder pattern on its diagonal: it is not necessarily
 * the top left corner of the image, if the QR Code is rotated.
 */
export interface TgdQRCodeGeometry {
    /** Top left corner X */
    x0: number
    /** Top left corner Y */
    y0: number
    /** Top right corner X */
    x1: number
    /** Top right corner Y */
    y1: number
    /** Bottom right corner X */
    x2: number
    /** Bottom right corner Y */
    y2: number
    /** Bottom left corner X */
    x3: number
    /** Bottom left corner Y */
    y3: number
    /**
     * Number of modules (the little squares) on one side of the QR Code.
     * It is `17 + 4 * version`, so it goes from 21 (version 1) to 177 (version 40).
     */
    modules: number
}
