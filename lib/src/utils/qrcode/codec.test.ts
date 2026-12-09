import { decodeGrid } from "./decoder"
import { encodeText } from "./encoder"
import { getBlocksLayout, getAlignmentPositions } from "./tables"

describe("tgd/utils/qrcode (pure encoder/decoder)", () => {
    it("should match the data capacities of the standard", () => {
        expect(getBlocksLayout(1, "L").dataCodewords).toBe(19)
        expect(getBlocksLayout(1, "H").dataCodewords).toBe(9)
        expect(getBlocksLayout(5, "Q").dataCodewords).toBe(62)
        expect(getBlocksLayout(10, "M").dataCodewords).toBe(216)
        expect(getBlocksLayout(20, "Q").dataCodewords).toBe(485)
        expect(getBlocksLayout(40, "L").dataCodewords).toBe(2956)
        expect(getBlocksLayout(40, "H").dataCodewords).toBe(1276)
    })
    it("should place the alignment patterns where the standard says", () => {
        expect(getAlignmentPositions(2)).toEqual([6, 18])
        expect(getAlignmentPositions(7)).toEqual([6, 22, 38])
        expect(getAlignmentPositions(32)).toEqual([6, 34, 60, 86, 112, 138])
        expect(getAlignmentPositions(40)).toEqual([6, 30, 58, 86, 114, 142, 170])
    })
    const texts = [
        "",
        "0",
        "0123456789",
        "HELLO WORLD",
        "https://tolokoban.github.io/tgd2",
        "Héllo wörld! 日本語 🎉",
        "x".repeat(500),
        "1234567890".repeat(200),
    ]
    for (const ecc of ["L", "M", "Q", "H"] as const) {
        for (const text of texts) {
            it(`should round-trip ${JSON.stringify(text.slice(0, 30))} (${text.length} chars) with ECC ${ecc}`, () => {
                const grid = encodeText(text, ecc)
                expect(decodeGrid(grid)).toBe(text)
            })
        }
    }
    it("should round-trip every version", () => {
        for (let version = 1; version <= 40; version++) {
            const grid = encodeText("VERSION TEST", "Q", version)
            expect(grid.size).toBe(17 + 4 * version)
            expect(decodeGrid(grid)).toBe("VERSION TEST")
        }
    })
    it("should fix damaged modules", () => {
        const text = "https://tolokoban.github.io/tgd2/#/articles/utils/qrcode"
        const grid = encodeText(text, "H")
        // Erase a 6x6 square in the middle of the symbol.
        const center = Math.floor(grid.size / 2)
        for (let y = center - 3; y < center + 3; y++) {
            for (let x = center - 3; x < center + 3; x++) grid.modules[x + y * grid.size] ^= 1
        }
        expect(decodeGrid(grid)).toBe(text)
    })
    it("should read a rotated grid", () => {
        const text = "Rotated"
        const { size, modules } = encodeText(text, "M")
        const rotated = new Uint8Array(size * size)
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) rotated[y + (size - 1 - x) * size] = modules[x + y * size]
        }
        expect(decodeGrid({ size, modules: rotated })).toBe(text)
    })
    it("should return null on noise", () => {
        const size = 25
        const modules = new Uint8Array(size * size)
        for (let i = 0; i < modules.length; i++) modules[i] = (i * 7919) % 3 === 0 ? 1 : 0
        expect(decodeGrid({ size, modules })).toBeNull()
    })
})
