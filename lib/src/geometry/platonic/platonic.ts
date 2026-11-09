import { TgdDataset } from "@tgd/dataset"
import type { TgdVec3, TgdVec4 } from "@tgd/math"
import type { ArrayNumber3 } from "@tgd/types"
import { webglElementTypeArrayFromNumberArray } from "@tgd/utils"
import type { TgdGeometryOptions1 } from "../geometry"

/**
 * Options shared by all the Platonic solids:
 * {@link TgdGeometryTetrahedron}, {@link TgdGeometryCube}, {@link TgdGeometryOctahedron},
 * {@link TgdGeometryDodecahedron} and {@link TgdGeometryIcosahedron}.
 */
export interface TgdGeometryPlatonicSolidOptions {
    /**
     * Before scaling, all the vertices of the solid lie on a sphere of radius 1.
     * A number scales the solid uniformly, a vector scales each axis independently.
     * The normals stay perpendicular to the faces even with a non-uniform scale.
     *
     * Default to **1**.
     */
    scale?: number | ArrayNumber3 | TgdVec3
    /**
     * Center of the solid.
     *
     * Default to **[0, 0, 0]**.
     */
    center?: ArrayNumber3 | TgdVec3 | TgdVec4
}

/**
 * Build the dataset of a convex polyhedron with flat shading:
 * every face has its own vertices, with the normal of the face.
 *
 * The vertices of a face can be given in any order:
 * they are sorted to make the face counter-clockwise when seen from the outside.
 *
 * Each face gets UVs as a regular polygon inscribed in the circle
 * of center (0.5, 0.5) and radius 0.5.
 */
export function makePlatonicSolid(
    vertices: ArrayNumber3[],
    faces: number[][],
    { scale = 1, center = [0, 0, 0] }: TgdGeometryPlatonicSolidOptions,
): TgdGeometryOptions1 {
    const [sx, sy, sz] = typeof scale === "number" ? [scale, scale, scale] : scale
    const [cx, cy, cz] = center
    const points: ArrayNumber3[] = vertices.map(([x, y, z]) => [x * sx + cx, y * sy + cy, z * sz + cz])
    const positions: number[] = []
    const normals: number[] = []
    const texcoords: number[] = []
    const elements: number[] = []
    for (const face of faces) {
        const facePoints = face.map((index) => points[index])
        const centroid: ArrayNumber3 = [0, 0, 0]
        for (const point of facePoints) {
            for (let k = 0; k < 3; k++) centroid[k] += point[k] / facePoints.length
        }
        const normal = normalize(cross(sub(facePoints[1], facePoints[0]), sub(facePoints[2], facePoints[0])))
        // The solid is convex, so the normal must point away from its center.
        if (dot(normal, sub(centroid, [cx, cy, cz])) < 0) {
            for (let k = 0; k < 3; k++) normal[k] = -normal[k]
        }
        // (axisU, axisV, normal) is a direct basis: sorting by angle gives a counter-clockwise polygon.
        const axisU = normalize(sub(facePoints[0], centroid))
        const axisV = cross(normal, axisU)
        const angle = (point: ArrayNumber3) => {
            const vec = sub(point, centroid)
            return Math.atan2(dot(vec, axisV), dot(vec, axisU))
        }
        facePoints.sort((a, b) => angle(a) - angle(b))
        const base = positions.length / 3
        const count = facePoints.length
        for (let k = 0; k < count; k++) {
            positions.push(...facePoints[k])
            normals.push(...normal)
            const ang = (2 * Math.PI * k) / count - Math.PI / 2 - Math.PI / count
            texcoords.push(0.5 + 0.5 * Math.cos(ang), 0.5 + 0.5 * Math.sin(ang))
        }
        for (let k = 1; k < count - 1; k++) {
            elements.push(base, base + k, base + k + 1)
        }
    }
    const dataset = new TgdDataset({
        POSITION: "vec3",
        NORMAL: "vec3",
        TEXCOORD_0: "vec2",
    })
    dataset.set("POSITION", new Float32Array(positions))
    dataset.set("NORMAL", new Float32Array(normals))
    dataset.set("TEXCOORD_0", new Float32Array(texcoords))
    return {
        dataset,
        elements: webglElementTypeArrayFromNumberArray(elements),
        drawMode: "TRIANGLES",
    }
}

/**
 * For a solid with triangular faces (tetrahedron, octahedron, icosahedron),
 * the faces are the triplets of vertices that are all at the length of an edge from each other.
 */
export function findTriangularFaces(vertices: ArrayNumber3[]): number[][] {
    let edge = Number.POSITIVE_INFINITY
    for (let i = 0; i < vertices.length; i++) {
        for (let j = i + 1; j < vertices.length; j++) {
            edge = Math.min(edge, distance(vertices[i], vertices[j]))
        }
    }
    const isEdge = (i: number, j: number) => Math.abs(distance(vertices[i], vertices[j]) - edge) < 1e-6
    const faces: number[][] = []
    for (let i = 0; i < vertices.length; i++) {
        for (let j = i + 1; j < vertices.length; j++) {
            if (!isEdge(i, j)) continue

            for (let k = j + 1; k < vertices.length; k++) {
                if (isEdge(i, k) && isEdge(j, k)) faces.push([i, j, k])
            }
        }
    }
    return faces
}

/**
 * The 12 vertices of a regular icosahedron on the unit sphere:
 * the cyclic permutations of (0, ±1, ±φ).
 */
export function makeIcosahedronVertices(): ArrayNumber3[] {
    const phi = (1 + Math.sqrt(5)) / 2
    const vertices: ArrayNumber3[] = []
    for (const a of [-1, +1]) {
        for (const b of [-phi, +phi]) {
            vertices.push(normalize([0, a, b]), normalize([a, b, 0]), normalize([b, 0, a]))
        }
    }
    return vertices
}

export function normalize(vec: ArrayNumber3): ArrayNumber3 {
    const len = Math.hypot(...vec)
    return [vec[0] / len, vec[1] / len, vec[2] / len]
}

function sub(a: ArrayNumber3, b: ArrayNumber3): ArrayNumber3 {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

function dot(a: ArrayNumber3, b: ArrayNumber3): number {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

function cross(a: ArrayNumber3, b: ArrayNumber3): ArrayNumber3 {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}

function distance(a: ArrayNumber3, b: ArrayNumber3): number {
    return Math.hypot(...sub(a, b))
}
