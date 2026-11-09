import type { ArrayNumber3 } from "@tgd/types"
import { TgdGeometry } from "../geometry"
import { findTriangularFaces, makePlatonicSolid, type TgdGeometryPlatonicSolidOptions } from "./platonic"

/**
 * @see {@link TgdGeometryPlatonicSolidOptions}
 */
export type TgdGeometryOctahedronOptions = TgdGeometryPlatonicSolidOptions

/**
 * Regular octahedron: 8 triangular faces, 6 vertices and 12 edges.
 * The vertices are on the X, Y and Z axes.
 *
 * The shading is flat (every face has its own vertices).
 * The geometry has `POSITION`, `NORMAL` and `TEXCOORD_0` attributes.
 *
 * @example
 * ```ts
 * const geometry = new TgdGeometryOctahedron({ scale: [1, 2, 1] })
 * ```
 */
export class TgdGeometryOctahedron extends TgdGeometry {
    constructor(options: TgdGeometryOctahedronOptions = {}) {
        // prettier-ignore
        const vertices: ArrayNumber3[] = [
            [+1, 0, 0], [-1, 0, 0],
            [0, +1, 0], [0, -1, 0],
            [0, 0, +1], [0, 0, -1],
        ]
        super(makePlatonicSolid(vertices, findTriangularFaces(vertices), options))
    }
}
