// Load the whole library first: its circular imports only resolve in the barrel order.
import "@tgd"

import { TgdGeometryCube } from "./cube"
import { TgdGeometryDodecahedron } from "./dodecahedron"
import { TgdGeometryIcosahedron } from "./icosahedron"
import { TgdGeometryOctahedron } from "./octahedron"
import { TgdGeometryTetrahedron } from "./tetrahedron"
import type { TgdGeometry } from "../geometry"
import type { TgdGeometryPlatonicSolidOptions } from "./platonic"

const CASES: Array<
    [
        name: string,
        factory: (options?: TgdGeometryPlatonicSolidOptions) => TgdGeometry,
        triangles: number,
        volume: number,
    ]
> = [
    ["tetrahedron", (options) => new TgdGeometryTetrahedron(options), 4, volumeTetrahedron()],
    ["cube", (options) => new TgdGeometryCube(options), 12, (2 / Math.sqrt(3)) ** 3],
    ["octahedron", (options) => new TgdGeometryOctahedron(options), 8, 4 / 3],
    ["dodecahedron", (options) => new TgdGeometryDodecahedron(options), 36, volumeDodecahedron()],
    ["icosahedron", (options) => new TgdGeometryIcosahedron(options), 20, volumeIcosahedron()],
]

describe("geometry/platonic", () => {
    for (const [name, factory, triangles, volume] of CASES) {
        describe(name, () => {
            const geometry = factory()
            it("should have the right number of triangles", () => {
                expect(geometry.count / 3).toBe(triangles)
            })
            it("should have its vertices on the unit sphere", () => {
                const pos = geometry.dataset.get("POSITION")
                for (let i = 0; i < pos.length; i += 3) {
                    expect(Math.hypot(pos[i], pos[i + 1], pos[i + 2])).toBeCloseTo(1, 5)
                }
            })
            it("should have counter-clockwise faces seen from outside, with matching normals", () => {
                const { pos, nrm, elements } = getData(geometry)
                for (let t = 0; t < elements.length; t += 3) {
                    const [a, b, c] = [elements[t], elements[t + 1], elements[t + 2]].map((i) => vec(pos, i))
                    const n = cross(sub(b, a), sub(c, a))
                    expect(dot(n, vec(nrm, elements[t]))).toBeGreaterThan(0)
                    expect(dot(n, a)).toBeGreaterThan(0)
                }
            })
            it("should have the right volume", () => {
                expect(signedVolume(geometry)).toBeCloseTo(volume, 5)
            })
            it("should be scaled", () => {
                expect(signedVolume(factory({ scale: [1, 2, 3] }))).toBeCloseTo(volume * 6, 5)
                // A mirror must not turn the faces inside out.
                expect(signedVolume(factory({ scale: [-1, 1, 1] }))).toBeCloseTo(volume, 5)
            })
        })
    }
})

function getData(geometry: TgdGeometry) {
    return {
        pos: geometry.dataset.get("POSITION"),
        nrm: geometry.dataset.get("NORMAL"),
        elements: Array.from(geometry.elements ?? []),
    }
}

function signedVolume(geometry: TgdGeometry) {
    const { pos, elements } = getData(geometry)
    let volume = 0
    for (let t = 0; t < elements.length; t += 3) {
        const [a, b, c] = [elements[t], elements[t + 1], elements[t + 2]].map((i) => vec(pos, i))
        volume += dot(a, cross(b, c)) / 6
    }
    return volume
}

type V = [number, number, number]

function vec(data: ArrayLike<number>, index: number): V {
    return [data[index * 3], data[index * 3 + 1], data[index * 3 + 2]]
}

function sub(a: V, b: V): V {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

function dot(a: V, b: V) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

function cross(a: V, b: V): V {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}

function volumeTetrahedron() {
    const a = Math.sqrt(8 / 3)
    return a ** 3 / (6 * Math.SQRT2)
}

function volumeDodecahedron() {
    const a = 4 / (Math.sqrt(3) * (1 + Math.sqrt(5)))
    return ((15 + 7 * Math.sqrt(5)) / 4) * a ** 3
}

function volumeIcosahedron() {
    const a = 4 / Math.sqrt(10 + 2 * Math.sqrt(5))
    return ((5 * (3 + Math.sqrt(5))) / 12) * a ** 3
}
