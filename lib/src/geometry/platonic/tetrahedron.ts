import type { ArrayNumber3 } from "@tgd/types"
import { TgdGeometry } from "../geometry"
import { findTriangularFaces, makePlatonicSolid, normalize, type TgdGeometryPlatonicSolidOptions } from "./platonic"

/**
 * @see {@link TgdGeometryPlatonicSolidOptions}
 */
export type TgdGeometryTetrahedronOptions = TgdGeometryPlatonicSolidOptions

/**
 * Regular tetrahedron: 4 triangular faces, 4 vertices and 6 edges.
 *
 * The shading is flat (every face has its own vertices).
 * The geometry has `POSITION`, `NORMAL` and `TEXCOORD_0` attributes.
 *
 * @example
 * ```ts
 * const geometry = new TgdGeometryTetrahedron({ scale: [1, 2, 1] })
 * ```
 */
export class TgdGeometryTetrahedron extends TgdGeometry {
    constructor(options: TgdGeometryTetrahedronOptions = {}) {
        // Every other corner of a cube.
        // prettier-ignore
        const vertices = ([
            [+1, +1, +1],
            [+1, -1, -1],
            [-1, +1, -1],
            [-1, -1, +1],
        ] as ArrayNumber3[]).map((vertex) => normalize(vertex))
        super(makePlatonicSolid(vertices, findTriangularFaces(vertices), options))
    }
}
