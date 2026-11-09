import type { ArrayNumber3 } from "@tgd/types"
import { TgdGeometry } from "../geometry"
import { makePlatonicSolid, normalize, type TgdGeometryPlatonicSolidOptions } from "./platonic"

/**
 * @see {@link TgdGeometryPlatonicSolidOptions}
 */
export type TgdGeometryCubeOptions = TgdGeometryPlatonicSolidOptions

/**
 * Cube (regular hexahedron): 6 square faces, 8 vertices and 12 edges.
 *
 * Unlike {@link TgdGeometryBox}, its vertices lie on a sphere of radius 1 (before scaling),
 * like the other Platonic solids. The length of its edges is `2 / √3`.
 *
 * The shading is flat (every face has its own vertices).
 * The geometry has `POSITION`, `NORMAL` and `TEXCOORD_0` attributes.
 *
 * @example
 * ```ts
 * const geometry = new TgdGeometryCube({ scale: 2 })
 * ```
 */
export class TgdGeometryCube extends TgdGeometry {
    constructor(options: TgdGeometryCubeOptions = {}) {
        const vertices: ArrayNumber3[] = []
        for (const x of [-1, +1]) {
            for (const y of [-1, +1]) {
                for (const z of [-1, +1]) vertices.push(normalize([x, y, z]))
            }
        }
        // A face is made of the 4 vertices sharing the same sign on one axis.
        const faces: number[][] = []
        for (let axis = 0; axis < 3; axis++) {
            for (const sign of [-1, +1]) {
                const face: number[] = []
                vertices.forEach((vertex, index) => {
                    if (Math.sign(vertex[axis]) === sign) face.push(index)
                })
                faces.push(face)
            }
        }
        super(makePlatonicSolid(vertices, faces, options))
    }
}
