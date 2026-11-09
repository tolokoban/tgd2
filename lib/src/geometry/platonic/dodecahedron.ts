import type { ArrayNumber3 } from "@tgd/types"
import { TgdGeometry } from "../geometry"
import {
    findTriangularFaces,
    makeIcosahedronVertices,
    makePlatonicSolid,
    normalize,
    type TgdGeometryPlatonicSolidOptions,
} from "./platonic"

/**
 * @see {@link TgdGeometryPlatonicSolidOptions}
 */
export type TgdGeometryDodecahedronOptions = TgdGeometryPlatonicSolidOptions

/**
 * Regular dodecahedron: 12 pentagonal faces, 20 vertices and 30 edges.
 *
 * The shading is flat (every face has its own vertices).
 * The geometry has `POSITION`, `NORMAL` and `TEXCOORD_0` attributes.
 *
 * @example
 * ```ts
 * const geometry = new TgdGeometryDodecahedron({ scale: [1, 1, 0.5] })
 * ```
 */
export class TgdGeometryDodecahedron extends TgdGeometry {
    constructor(options: TgdGeometryDodecahedronOptions = {}) {
        // The dodecahedron is the dual of the icosahedron:
        // a vertex for each face of the icosahedron, and a face for each vertex.
        const icoVertices = makeIcosahedronVertices()
        const icoFaces = findTriangularFaces(icoVertices)
        const vertices: ArrayNumber3[] = icoFaces.map(([a, b, c]) =>
            normalize([
                icoVertices[a][0] + icoVertices[b][0] + icoVertices[c][0],
                icoVertices[a][1] + icoVertices[b][1] + icoVertices[c][1],
                icoVertices[a][2] + icoVertices[b][2] + icoVertices[c][2],
            ]),
        )
        const faces: number[][] = icoVertices.map((_vertex, icoVertexIndex) => {
            const face: number[] = []
            icoFaces.forEach((icoFace, index) => {
                if (icoFace.includes(icoVertexIndex)) face.push(index)
            })
            return face
        })
        super(makePlatonicSolid(vertices, faces, options))
    }
}
