import { TgdGeometry } from "../geometry"
import {
    findTriangularFaces,
    makeIcosahedronVertices,
    makePlatonicSolid,
    type TgdGeometryPlatonicSolidOptions,
} from "./platonic"

/**
 * @see {@link TgdGeometryPlatonicSolidOptions}
 */
export type TgdGeometryIcosahedronOptions = TgdGeometryPlatonicSolidOptions

/**
 * Regular icosahedron: 20 triangular faces, 12 vertices and 30 edges.
 *
 * The shading is flat (every face has its own vertices).
 * If you need a smooth shading, use {@link TgdGeometrySphereIco} with `subdivisions: 0`.
 * The geometry has `POSITION`, `NORMAL` and `TEXCOORD_0` attributes.
 *
 * @example
 * ```ts
 * const geometry = new TgdGeometryIcosahedron({ scale: 0.5 })
 * ```
 */
export class TgdGeometryIcosahedron extends TgdGeometry {
    constructor(options: TgdGeometryIcosahedronOptions = {}) {
        const vertices = makeIcosahedronVertices()
        super(makePlatonicSolid(vertices, findTriangularFaces(vertices), options))
    }
}
