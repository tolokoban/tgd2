import { tgdQRCodeCreate } from "./create"
import { tgdQRCodeExtract } from "./extract"
import { tgdQRCodeFind } from "./find"
import { applyHomography, computeHomography } from "./image"
import { tgdQRCodeRead } from "./read"
import type { TgdQRCodeErrorCorrection } from "./types"

const URL = "https://tolokoban.github.io/tgd2/#/articles/utils/qrcode"

describe("tgd/utils/qrcode (canvas)", () => {
    describe("tgdQRCodeCreate() + tgdQRCodeRead()", () => {
        const cases: Array<[text: string, size: number, margin: number, ecc: TgdQRCodeErrorCorrection]> = [
            ["HELLO", 256, 4, "M"],
            [URL, 300, 1, "L"],
            [URL, 517, 0, "H"],
            ["Ünïcödé ✓", 200, 2, "Q"],
            ["x".repeat(800), 800, 4, "M"],
        ]
        for (const [text, size, margin, errorCorrection] of cases) {
            it(`should read ${JSON.stringify(text.slice(0, 20))} (size=${size}, margin=${margin}, ecc=${errorCorrection})`, () => {
                const canvas = tgdQRCodeCreate(text, { size, margin, errorCorrection })
                expect(canvas.width).toBe(size)
                expect(canvas.height).toBe(size)
                expect(tgdQRCodeRead(canvas)).toBe(text)
            })
        }
        it("should return null for an empty image", () => {
            const canvas = document.createElement("canvas")
            canvas.width = 64
            canvas.height = 64
            const ctx = canvas.getContext("2d")
            if (!ctx) throw new Error("No 2D context!")

            ctx.fillStyle = "#fff"
            ctx.fillRect(0, 0, 64, 64)
            expect(tgdQRCodeRead(canvas)).toBeNull()
        })
    })

    describe("tgdQRCodeFind() + tgdQRCodeExtract() + tgdQRCodeRead()", () => {
        const cases: Array<[label: string, text: string, angle: number, perspective: number, size?: number]> = [
            ["straight", URL, 0, 0],
            ["rotated 30°", URL, 30, 0],
            ["rotated 135°", "HELLO WORLD", 135, 0],
            ["in perspective", URL, 10, 0.25],
            ["in strong perspective", URL, -60, 0.4],
            ["version 1 in perspective", "HELLO", 200, 0.3],
            ["small, in perspective", URL, 75, 0.2, 160],
            ["big version, rotated", "y".repeat(300), -20, 0],
        ]
        for (const [label, text, angle, perspective, size = 360] of cases) {
            it(`should find and read a QR Code ${label}`, () => {
                const photo = makePhoto(tgdQRCodeCreate(text, { size, margin: 2 }), angle, perspective)
                const geometry = tgdQRCodeFind(photo)
                expect(geometry).not.toBeNull()
                if (!geometry) return

                const extracted = tgdQRCodeExtract(photo, geometry)
                expect(extracted.width).toBe(extracted.height)
                expect(extracted.width % (geometry.modules + 2)).toBe(0)
                expect(tgdQRCodeRead(extracted)).toBe(text)
            })
        }
        it("should return null when there is no QR Code", () => {
            const canvas = makePhoto(null, 0, 0)
            expect(tgdQRCodeFind(canvas)).toBeNull()
        })
    })
})

/**
 * Simulate a photo: grey background with a gradient, the QR Code rotated and seen
 * in perspective (its right side is `perspective` times shorter), plus noise.
 */
function makePhoto(qrcode: HTMLCanvasElement | null, angleInDegrees: number, perspective: number): HTMLCanvasElement {
    const size = 800
    const canvas = document.createElement("canvas")
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("No 2D context!")

    const gradient = ctx.createLinearGradient(0, 0, size, size)
    gradient.addColorStop(0, "#777")
    gradient.addColorStop(1, "#bbb")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
    const image = ctx.getImageData(0, 0, size, size)
    if (qrcode) {
        const source = qrcode.getContext("2d")?.getImageData(0, 0, qrcode.width, qrcode.height)
        if (!source) throw new Error("No 2D context!")

        const half = qrcode.width / 2
        const angle = (angleInDegrees * Math.PI) / 180
        const corners: Array<[number, number]> = [
            [-half, -half],
            [half, -half * (1 - perspective)],
            [half, half * (1 - perspective)],
            [-half, half],
        ].map(([x, y]) => [
            size / 2 + x * Math.cos(angle) - y * Math.sin(angle),
            size / 2 + x * Math.sin(angle) + y * Math.cos(angle),
        ])
        const h = computeHomography(corners, [
            [0, 0],
            [source.width, 0],
            [source.width, source.height],
            [0, source.height],
        ])
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                const [u, v] = applyHomography(h, x + 0.5, y + 0.5)
                const iu = Math.floor(u)
                const iv = Math.floor(v)
                if (iu < 0 || iv < 0 || iu >= source.width || iv >= source.height) continue

                // Not pure black and white, like in a real photo.
                const value = source.data[(iu + iv * source.width) * 4] > 127 ? 220 : 40
                const k = (x + y * size) * 4
                image.data[k] = value
                image.data[k + 1] = value
                image.data[k + 2] = value
            }
        }
    }
    // Noise.
    let seed = 12345
    for (let i = 0; i < image.data.length; i += 4) {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff
        const noise = ((seed >>> 16) % 41) - 20
        for (let k = 0; k < 3; k++) image.data[i + k] = Math.max(0, Math.min(255, image.data[i + k] + noise))
    }
    ctx.putImageData(image, 0, 0)
    return canvas
}
