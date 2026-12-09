import { applyHomography, computeHomography, getPixel, type Homography, type QRBinaryImage } from "./image"
import { getAlignmentPositions } from "./tables"
import type { TgdQRCodeGeometry } from "./types"

/**
 * Locate a QR Code in a black and white image.
 *
 * Internal to the QR Code module: not exported by the library.
 *
 * 1. Find the three finder patterns: their rows and columns look like
 *    black/white/black/white/black with the ratios 1:1:3:1:1.
 * 2. Keep the three that form the best right isosceles triangle.
 * 3. Find the 4 outer corners of each finder pattern: 12 points whose
 *    positions in the QR Code are known. They capture the perspective.
 * 4. Count the modules along the timing patterns.
 * 5. Fit a homography on the corners, then refine it with the alignment patterns.
 *
 * @returns The outer corners of the QR Code, or `null` if not found.
 */
export function detectQRCode(image: QRBinaryImage): TgdQRCodeGeometry | null {
    return detectQRCodeGeometries(image)[0] ?? null
}

/**
 * Same as `detectQRCode()`, but the number of modules is just an estimation.
 * So we also return the geometries for the closest dimensions.
 *
 * @returns The possible geometries, the most probable first. Empty if no QR Code was found.
 */
export function detectQRCodeGeometries(image: QRBinaryImage): TgdQRCodeGeometry[] {
    const candidates = findFinderCandidates(image)
    const triangle = selectBestTriangle(candidates)
    if (!triangle) return []

    const [tl, tr, bl] = triangle
    const moduleSizeH = (measureModuleSize(image, tl, tr) + measureModuleSize(image, tr, tl)) / 2
    const moduleSizeV = (measureModuleSize(image, tl, bl) + measureModuleSize(image, bl, tl)) / 2
    if (!(moduleSizeH > 0) || !(moduleSizeV > 0)) return []

    const finders = getFindersCorners(image, tl, tr, bl)
    const best = finders
        ? computeDimensionFromCorners(image, finders, tl, tr, bl, moduleSizeH, moduleSizeV)
        : computeDimension(image, tl, tr, bl, moduleSizeH, moduleSizeV)
    const geometries: TgdQRCodeGeometry[] = []
    for (const modules of [best, best - 4, best + 4]) {
        if (modules < 21 || modules > 177) continue

        const geometry = finders
            ? computeGeometryFromCorners(image, finders, modules)
            : computeGeometry(image, tl, tr, bl, modules)
        if (geometry) geometries.push(geometry)
    }
    return geometries
}

/**
 * Outer corners of a finder pattern, in image coordinates,
 * in the order of the QR Code: top left, top right, bottom right, bottom left.
 */
type FinderCorners = [Point, Point, Point, Point]
type Point = [x: number, y: number]

interface Finders {
    tl: FinderCorners
    tr: FinderCorners
    bl: FinderCorners
}

function getFindersCorners(
    image: QRBinaryImage,
    tl: FinderCandidate,
    tr: FinderCandidate,
    bl: FinderCandidate,
): Finders | null {
    // Axes of the QR Code (unit vectors).
    const lengthU = Math.sqrt(dist2(tl, tr))
    const lengthV = Math.sqrt(dist2(tl, bl))
    const u: Point = [(tr.x - tl.x) / lengthU, (tr.y - tl.y) / lengthU]
    const v: Point = [(bl.x - tl.x) / lengthV, (bl.y - tl.y) / lengthV]
    const cornersTL = getFinderCorners(image, tl, u, v, u)
    const cornersTR = getFinderCorners(image, tr, u, v, [-u[0], -u[1]])
    const cornersBL = getFinderCorners(image, bl, u, v, v)
    if (!cornersTL || !cornersTR || !cornersBL) return null

    return { tl: cornersTL, tr: cornersTR, bl: cornersBL }
}

/**
 * The outer ring of a finder pattern is a connected black region, isolated by
 * the white separator. We flood fill it and take its extreme points along
 * the diagonals of the QR Code.
 *
 * @param walk Direction in which we walk from the center to reach the outer ring.
 * It must not point outside of the QR Code, because the separator is not always
 * followed by a quiet zone outside.
 */
function getFinderCorners(
    image: QRBinaryImage,
    finder: FinderCandidate,
    u: Point,
    v: Point,
    walk: Point,
): FinderCorners | null {
    // From the center: black, white, then black (the outer ring).
    let start: Point | null = null
    let color = 1
    let transitions = 0
    const limit = finder.moduleSize * 6
    for (let step = 0; step <= limit; step += 0.5) {
        const x = finder.x + step * walk[0]
        const y = finder.y + step * walk[1]
        const pixel = getPixel(image, x, y)
        if (pixel !== color) {
            color = pixel
            transitions++
            if (transitions === 2) {
                start = [Math.floor(x), Math.floor(y)]
                break
            }
        }
    }
    if (!start) return null

    const radius = Math.ceil(finder.moduleSize * 7)
    const ring = floodFill(image, start, [Math.floor(finder.x), Math.floor(finder.y)], radius)
    if (!ring) return null

    const directions: Point[] = [
        [-u[0] - v[0], -u[1] - v[1]],
        [u[0] - v[0], u[1] - v[1]],
        [u[0] + v[0], u[1] + v[1]],
        [-u[0] + v[0], -u[1] + v[1]],
    ]
    const corners = directions.map(([dx, dy]) => {
        let best = ring[0]
        let bestDot = Number.NEGATIVE_INFINITY
        for (const point of ring) {
            const dot = point[0] * dx + point[1] * dy
            if (dot > bestDot) {
                bestDot = dot
                best = point
            }
        }
        // From the center of the pixel to its outer corner.
        const norm = Math.max(Math.abs(dx), Math.abs(dy))
        return [best[0] + 0.5 + (0.5 * dx) / norm, best[1] + 0.5 + (0.5 * dy) / norm] as Point
    }) as FinderCorners
    // The ring must be roughly a square.
    const sides = corners.map((corner, i) => Math.hypot(...sub(corners[(i + 1) % 4], corner)))
    const minSide = Math.min(...sides)
    const maxSide = Math.max(...sides)
    if (minSide < 3 || maxSide > minSide * 2.5) return null

    return corners
}

/**
 * @returns The pixels of the black region that contains `start`, or `null` if
 * this region goes farther than `radius` from `center` (it's not an isolated ring then).
 */
function floodFill(image: QRBinaryImage, start: Point, center: Point, radius: number): Point[] | null {
    const { width, pixels } = image
    const side = radius * 2 + 1
    const visited = new Uint8Array(side * side)
    const left = center[0] - radius
    const top = center[1] - radius
    const result: Point[] = []
    const stack: Point[] = [start]
    while (stack.length > 0) {
        const point = stack.pop()
        if (!point) break

        const [x, y] = point
        const lx = x - left
        const ly = y - top
        if (lx < 0 || ly < 0 || lx >= side || ly >= side) return null

        const index = lx + ly * side
        if (visited[index]) continue

        visited[index] = 1
        if (getPixel(image, x, y) !== 1) continue

        result.push(point)
        stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
    }
    // The ring around 7x7 modules has 24 modules. Less than that is noise.
    return result.length >= 24 && width > 0 ? result : null
}

function sub(a: Point, b: Point): Point {
    return [a[0] - b[0], a[1] - b[1]]
}

/**
 * Bilinear interpolation inside a finder pattern.
 * (s, t) are module coordinates relative to the finder: from 0 to 7.
 */
function pointInFinder(corners: FinderCorners, s: number, t: number): Point {
    const a = s / 7
    const b = t / 7
    const [p00, p10, p11, p01] = corners
    return [
        (1 - a) * (1 - b) * p00[0] + a * (1 - b) * p10[0] + a * b * p11[0] + (1 - a) * b * p01[0],
        (1 - a) * (1 - b) * p00[1] + a * (1 - b) * p10[1] + a * b * p11[1] + (1 - a) * b * p01[1],
    ]
}

function computeDimensionFromCorners(
    image: QRBinaryImage,
    finders: Finders,
    tl: FinderCandidate,
    tr: FinderCandidate,
    bl: FinderCandidate,
    moduleSizeH: number,
    moduleSizeV: number,
): number {
    // Each finder is 7 modules wide: local module sizes.
    const size = (corners: FinderCorners) =>
        (Math.hypot(...sub(corners[1], corners[0])) +
            Math.hypot(...sub(corners[2], corners[1])) +
            Math.hypot(...sub(corners[3], corners[2])) +
            Math.hypot(...sub(corners[0], corners[3]))) /
        28
    const sizeTL = size(finders.tl)
    const estimate = snapDimension(
        (Math.sqrt(dist2(tl, tr)) / ((sizeTL + size(finders.tr)) / 2) +
            Math.sqrt(dist2(tl, bl)) / ((sizeTL + size(finders.bl)) / 2)) /
            2 +
            7,
    )
    // The timing patterns go through the middle of the last row/column of the finders.
    const timingH = countTimingModules(image, pointInFinder(finders.tl, 3.5, 6.5), pointInFinder(finders.tr, 3.5, 6.5))
    const timingV = countTimingModules(image, pointInFinder(finders.tl, 6.5, 3.5), pointInFinder(finders.bl, 6.5, 3.5))
    const result = chooseDimension(estimate, timingH, timingV)
    // If the corners gave nothing useful, try the old way.
    return result === estimate && timingH === null && timingV === null
        ? computeDimension(image, tl, tr, bl, moduleSizeH, moduleSizeV)
        : result
}

function chooseDimension(estimate: number, timingH: number | null, timingV: number | null): number {
    const close = (value: number | null) => value !== null && Math.abs(value - estimate) <= 8
    if (timingH !== null && timingH === timingV && close(timingH)) return timingH
    if (close(timingH) && !close(timingV)) return timingH ?? estimate
    if (close(timingV) && !close(timingH)) return timingV ?? estimate
    return estimate
}

function computeGeometryFromCorners(image: QRBinaryImage, finders: Finders, modules: number): TgdQRCodeGeometry | null {
    const from: Point[] = []
    const to: Point[] = []
    const far = modules - 7
    for (const [corners, fx, fy] of [
        [finders.tl, 0, 0],
        [finders.tr, far, 0],
        [finders.bl, 0, far],
    ] as const) {
        from.push([fx, fy], [fx + 7, fy], [fx + 7, fy + 7], [fx, fy + 7])
        to.push(...corners)
    }
    let h: Homography
    try {
        h = computeHomography(from, to)
        // Alignment patterns, starting from the bottom right one, which is the most useful.
        const positions = getAlignmentPositions((modules - 17) / 4)
        const last = positions.length - 1
        const centers: Point[] = []
        if (last > 0) centers.push([positions[last], positions[last]])
        for (let i = 0; i <= last; i++) {
            for (let j = 0; j <= last; j++) {
                if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) continue
                if (i === last && j === last) continue

                centers.push([positions[i], positions[j]])
            }
        }
        for (let k = 0; k < centers.length; k++) {
            const [mx, my] = centers[k]
            // The first search is wide, the next ones are guided by a better homography.
            const found = searchAlignmentPattern(image, h, mx + 0.5, my + 0.5, k === 0 ? 4 : 2)
            if (!found) continue

            // An alignment pattern is a precise point: give it more weight than a single corner.
            for (let weight = 0; weight < 4; weight++) {
                from.push([mx + 0.5, my + 0.5])
                to.push(found)
            }
            // Refining after each pattern helps to predict the next ones.
            if (k === 0 || k % 4 === 0 || k === centers.length - 1) h = computeHomography(from, to)
        }
    } catch {
        return null
    }
    const [x0, y0] = applyHomography(h, 0, 0)
    const [x1, y1] = applyHomography(h, modules, 0)
    const [x2, y2] = applyHomography(h, modules, modules)
    const [x3, y3] = applyHomography(h, 0, modules)
    return { x0, y0, x1, y1, x2, y2, x3, y3, modules }
}

/**
 * Look for an alignment pattern around its predicted position.
 *
 * @param mx Expected X of the center, in module coordinates.
 * @param my Expected Y of the center, in module coordinates.
 * @param radiusInModules How far to look around the predicted position.
 */
function searchAlignmentPattern(
    image: QRBinaryImage,
    h: Homography,
    mx: number,
    my: number,
    radiusInModules: number,
): Point | null {
    const [px, py] = applyHomography(h, mx, my)
    const [ax, ay] = applyHomography(h, mx + 1, my)
    const [bx, by] = applyHomography(h, mx, my + 1)
    return searchAlignmentTemplate(image, px, py, ax - px, ay - py, bx - px, by - py, radiusInModules, [1, 0.85, 1.15])
}

function computeGeometry(
    image: QRBinaryImage,
    tl: FinderCandidate,
    tr: FinderCandidate,
    bl: FinderCandidate,
    modules: number,
): TgdQRCodeGeometry | null {
    // Module coordinates of the centers of the finder patterns.
    const near = 3.5
    const far = modules - 3.5
    const from: Point[] = [
        [near, near],
        [far, near],
        [near, far],
    ]
    const to: Point[] = [
        [tl.x, tl.y],
        [tr.x, tr.y],
        [bl.x, bl.y],
    ]
    const alignment = modules > 21 ? findAlignmentPattern(image, tl, tr, bl, modules) : null
    if (alignment) {
        from.push([modules - 6.5, modules - 6.5])
        to.push(alignment)
    } else {
        // Parallelogram: no perspective correction.
        from.push([far, far])
        to.push([tr.x + bl.x - tl.x, tr.y + bl.y - tl.y])
    }
    let h: Homography
    try {
        h = computeHomography(from, to)
    } catch {
        return null
    }
    const [x0, y0] = applyHomography(h, 0, 0)
    const [x1, y1] = applyHomography(h, modules, 0)
    const [x2, y2] = applyHomography(h, modules, modules)
    const [x3, y3] = applyHomography(h, 0, modules)
    return { x0, y0, x1, y1, x2, y2, x3, y3, modules }
}

interface FinderCandidate {
    x: number
    y: number
    /** Estimated size of a module, in pixels. */
    moduleSize: number
    /** How many scan lines found this candidate. */
    count: number
}

function findFinderCandidates(image: QRBinaryImage): FinderCandidate[] {
    const { width, height, pixels } = image
    const candidates: FinderCandidate[] = []
    const counts = [0, 0, 0, 0, 0]
    for (let y = 0; y < height; y++) {
        counts.fill(0)
        let state = 0
        const row = y * width
        for (let x = 0; x <= width; x++) {
            const black = x < width && pixels[row + x] === 1
            if (black) {
                // From white to black.
                if (state & 1) state++
                counts[state]++
            } else if (state & 1) {
                counts[state]++
            } else if (state === 4) {
                if (hasFinderRatios(counts)) {
                    const centerX = x - counts[4] - counts[3] - counts[2] / 2
                    tryCandidate(image, candidates, centerX, y + 0.5, sum(counts))
                }
                counts[0] = counts[2]
                counts[1] = counts[3]
                counts[2] = counts[4]
                counts[3] = 1
                counts[4] = 0
                state = 3
            } else if (state > 0 || counts[0] > 0) {
                state++
                counts[state]++
            }
        }
    }
    return candidates
}

function sum(counts: number[]): number {
    return counts[0] + counts[1] + counts[2] + counts[3] + counts[4]
}

function hasFinderRatios(counts: number[]): boolean {
    const total = sum(counts)
    if (total < 7) return false

    const module = total / 7
    const tolerance = module * 0.6
    return (
        Math.abs(module - counts[0]) < tolerance &&
        Math.abs(module - counts[1]) < tolerance &&
        Math.abs(3 * module - counts[2]) < 3 * tolerance &&
        Math.abs(module - counts[3]) < tolerance &&
        Math.abs(module - counts[4]) < tolerance
    )
}

/**
 * Check that the pattern also exists vertically and diagonally,
 * and add it to the candidates (or reinforce an existing one).
 */
function tryCandidate(
    image: QRBinaryImage,
    candidates: FinderCandidate[],
    centerX: number,
    centerY: number,
    total: number,
) {
    const maxCount = total * 2
    const vertical = crossCheck(image, centerX, centerY, 0, 1, maxCount)
    // Perspective can squeeze a finder pattern, but not that much.
    if (!vertical || vertical.total > total * 2 || vertical.total * 2 < total) return

    const y = centerY + vertical.offset
    const horizontal = crossCheck(image, centerX, y, 1, 0, maxCount)
    if (!horizontal) return

    const x = centerX + horizontal.offset
    if (!crossCheck(image, x, y, 1, 1, maxCount)) return

    const moduleSize = (vertical.total + horizontal.total) / 14
    for (const candidate of candidates) {
        if (
            Math.abs(candidate.x - x) <= candidate.moduleSize * 2 &&
            Math.abs(candidate.y - y) <= candidate.moduleSize * 2 &&
            Math.abs(candidate.moduleSize - moduleSize) <= Math.max(1, candidate.moduleSize * 0.5)
        ) {
            const n = candidate.count
            candidate.x = (candidate.x * n + x) / (n + 1)
            candidate.y = (candidate.y * n + y) / (n + 1)
            candidate.moduleSize = (candidate.moduleSize * n + moduleSize) / (n + 1)
            candidate.count = n + 1
            return
        }
    }
    candidates.push({ x, y, moduleSize, count: 1 })
}

/**
 * Count the runs of the finder pattern along the line that goes through (x, y)
 * with direction (dx, dy).
 *
 * @returns The total length of the pattern (in steps), and the offset (in steps)
 * from (x, y) to the actual center of the pattern. `null` if the pattern is not there.
 */
function crossCheck(
    image: QRBinaryImage,
    x: number,
    y: number,
    dx: number,
    dy: number,
    maxCount: number,
): { total: number; offset: number } | null {
    if (getPixel(image, x, y) !== 1) return null

    // counts[2] is the center, counts[1] and counts[0] are before it, counts[3] and counts[4] after it.
    const counts = [0, 0, 0, 0, 0]
    let backward = 0
    // Backward: center, white, black.
    let step = 0
    for (let state = 2; state >= 0; state--) {
        const color = state === 1 ? 0 : 1
        while (getPixel(image, x - step * dx, y - step * dy) === color) {
            counts[state]++
            step++
            if (step > maxCount) return null
        }
        if (state === 2) backward = step
        if (counts[state] === 0) return null
    }
    // Forward: (center), white, black.
    step = 1
    while (getPixel(image, x + step * dx, y + step * dy) === 1) {
        counts[2]++
        step++
        if (step > maxCount) return null
    }
    const forward = step
    for (let state = 3; state <= 4; state++) {
        const color = state === 3 ? 0 : 1
        while (getPixel(image, x + step * dx, y + step * dy) === color) {
            counts[state]++
            step++
            if (step > maxCount) return null
        }
        if (counts[state] === 0) return null
    }
    if (!hasFinderRatios(counts)) return null

    // The center run goes from -(backward - 1) to (forward - 1).
    return { total: sum(counts), offset: (forward - backward) / 2 }
}

function selectBestTriangle(
    candidates: FinderCandidate[],
): [topLeft: FinderCandidate, topRight: FinderCandidate, bottomLeft: FinderCandidate] | null {
    // Candidates seen on a single scan line are probably noise.
    let pool = candidates.filter((c) => c.count > 1)
    if (pool.length < 3) return null

    pool.sort((a, b) => b.count - a.count)
    pool = pool.slice(0, 12)
    let best: [FinderCandidate, FinderCandidate, FinderCandidate] | null = null
    let bestScore = Number.POSITIVE_INFINITY
    for (let i = 0; i < pool.length; i++) {
        for (let j = i + 1; j < pool.length; j++) {
            for (let k = j + 1; k < pool.length; k++) {
                const result = scoreTriangle(pool[i], pool[j], pool[k])
                if (result && result.score < bestScore) {
                    bestScore = result.score
                    best = result.corners
                }
            }
        }
    }
    return best
}

function scoreTriangle(
    a: FinderCandidate,
    b: FinderCandidate,
    c: FinderCandidate,
): { score: number; corners: [FinderCandidate, FinderCandidate, FinderCandidate] } | null {
    const sizes = [a.moduleSize, b.moduleSize, c.moduleSize]
    const minSize = Math.min(...sizes)
    const maxSize = Math.max(...sizes)
    if (maxSize > minSize * 2) return null

    const ab = dist2(a, b)
    const bc = dist2(b, c)
    const ca = dist2(c, a)
    // The right angle is opposite to the longest side (hypotenuse).
    let corner: FinderCandidate
    let p: FinderCandidate
    let q: FinderCandidate
    let hyp: number
    if (ab >= bc && ab >= ca) {
        ;[corner, p, q, hyp] = [c, a, b, ab]
    } else if (bc >= ab && bc >= ca) {
        ;[corner, p, q, hyp] = [a, b, c, bc]
    } else {
        ;[corner, p, q, hyp] = [b, c, a, ca]
    }
    const side1 = dist2(corner, p)
    const side2 = dist2(corner, q)
    const meanSize = (a.moduleSize + b.moduleSize + c.moduleSize) / 3
    // Finder centers are at least 14 modules apart (version 1),
    // but the module size can be overestimated by a factor sqrt(2) on rotated codes.
    if (Math.min(side1, side2) < (7 * meanSize) ** 2) return null

    const legRatio = Math.sqrt(Math.min(side1, side2) / Math.max(side1, side2))
    if (legRatio < 0.5) return null

    const pythagoras = Math.abs(hyp - side1 - side2) / hyp
    if (pythagoras > 0.4) return null

    const score = 1 - legRatio + pythagoras + (maxSize - minSize) / maxSize - 0.01 * Math.min(a.count, b.count, c.count)
    // Orientation: in image coordinates (Y pointing down), (TR - TL) x (BL - TL) > 0.
    const cross = (p.x - corner.x) * (q.y - corner.y) - (p.y - corner.y) * (q.x - corner.x)
    return { score, corners: cross > 0 ? [corner, p, q] : [corner, q, p] }
}

function dist2(a: { x: number; y: number }, b: { x: number; y: number }): number {
    return (a.x - b.x) ** 2 + (a.y - b.y) ** 2
}

/**
 * Size of a module of the finder pattern centered on `from`, measured along the line toward `to`.
 * From the center, we cross: black (1.5 modules), white (1), black (1). That's 3.5 modules.
 * Doing it in both directions gives 7 modules.
 */
function measureModuleSize(image: QRBinaryImage, from: FinderCandidate, to: FinderCandidate): number {
    const length = Math.sqrt(dist2(from, to))
    const ux = (to.x - from.x) / length
    const uy = (to.y - from.y) / length
    const limit = from.moduleSize * 8
    const forward = distanceToFinderEdge(image, from.x, from.y, ux, uy, limit)
    const backward = distanceToFinderEdge(image, from.x, from.y, -ux, -uy, limit)
    if (forward === null && backward === null) return from.moduleSize
    if (forward === null) return (backward ?? 0) / 3.5
    if (backward === null) return forward / 3.5
    return (forward + backward) / 7
}

function distanceToFinderEdge(
    image: QRBinaryImage,
    x: number,
    y: number,
    ux: number,
    uy: number,
    limit: number,
): number | null {
    // Expected colors: black (center), white, black, then white (outside).
    let transitions = 0
    let color = 1
    for (let step = 0; step <= limit; step += 0.5) {
        const pixel = getPixel(image, x + step * ux, y + step * uy)
        if (pixel !== color) {
            transitions++
            color = pixel
            if (transitions === 3) return step
        }
    }
    return null
}

/**
 * Count the modules on a side of the QR Code, without the corners of the finder patterns.
 * We first estimate it from the distances between the finder patterns,
 * then we try to count the modules of the timing patterns.
 */
function computeDimension(
    image: QRBinaryImage,
    tl: FinderCandidate,
    tr: FinderCandidate,
    bl: FinderCandidate,
    moduleSizeH: number,
    moduleSizeV: number,
): number {
    const estimate = snapDimension(
        (Math.sqrt(dist2(tl, tr)) / moduleSizeH + Math.sqrt(dist2(tl, bl)) / moduleSizeV) / 2 + 7,
    )
    // The timing patterns are 3 modules away from the finders' centers.
    const lengthV = Math.sqrt(dist2(tl, bl))
    const lengthH = Math.sqrt(dist2(tl, tr))
    const shiftH: Point = [((bl.x - tl.x) / lengthV) * 3 * moduleSizeV, ((bl.y - tl.y) / lengthV) * 3 * moduleSizeV]
    const shiftV: Point = [((tr.x - tl.x) / lengthH) * 3 * moduleSizeH, ((tr.y - tl.y) / lengthH) * 3 * moduleSizeH]
    const timingH = countTimingModules(
        image,
        [tl.x + shiftH[0], tl.y + shiftH[1]],
        [tr.x + shiftH[0], tr.y + shiftH[1]],
    )
    const timingV = countTimingModules(
        image,
        [tl.x + shiftV[0], tl.y + shiftV[1]],
        [bl.x + shiftV[0], bl.y + shiftV[1]],
    )
    return chooseDimension(estimate, timingH, timingV)
}

function snapDimension(value: number): number {
    const version = Math.min(40, Math.max(1, Math.round((value - 17) / 4)))
    return version * 4 + 17
}

/**
 * Walk along a timing pattern, from the middle of a finder pattern to the middle of another one,
 * and count the dark modules between them.
 *
 * @returns The dimension, or `null` if the timing pattern looks wrong.
 */
function countTimingModules(image: QRBinaryImage, from: Point, to: Point): number | null {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1])
    // Two samples per pixel.
    const samplesCount = Math.ceil(length * 2)
    if (samplesCount < 2) return null

    const runs: { color: number; length: number }[] = []
    for (let i = 0; i <= samplesCount; i++) {
        const t = i / samplesCount
        const color = getPixel(image, from[0] + t * (to[0] - from[0]), from[1] + t * (to[1] - from[1]))
        const last = runs.at(-1)
        if (last && last.color === color) last.length++
        else runs.push({ color, length: 1 })
    }
    // Remove the noise: runs too short to be a module.
    // The median length of the runs is about the length of a module.
    const lengths = runs.map((run) => run.length).sort((a, b) => a - b)
    const minLength = lengths[Math.floor(lengths.length / 2)] * 0.3
    const cleaned: { color: number; length: number }[] = []
    for (const run of runs) {
        const last = cleaned.at(-1)
        if (last && (run.length < minLength || last.color === run.color)) {
            last.length += run.length
        } else {
            cleaned.push({ ...run })
        }
    }
    // Expected: dark (finder), light, (dark, light) * k, dark (finder).
    if (cleaned.length < 5 || cleaned[0].color !== 1 || cleaned.at(-1)?.color !== 1) return null

    const darkInside = (cleaned.length - 3) / 2
    if (!Number.isInteger(darkInside)) return null

    const dimension = darkInside * 2 + 15
    return (dimension - 17) % 4 === 0 ? dimension : null
}

/**
 * Look for the bottom right alignment pattern around the position predicted by the
 * centers of the three finders (an affine approximation).
 */
function findAlignmentPattern(
    image: QRBinaryImage,
    tl: FinderCandidate,
    tr: FinderCandidate,
    bl: FinderCandidate,
    modules: number,
): Point | null {
    const span = modules - 7
    // Affine module vectors.
    const ux = (tr.x - tl.x) / span
    const uy = (tr.y - tl.y) / span
    const vx = (bl.x - tl.x) / span
    const vy = (bl.y - tl.y) / span
    const offset = span - 3
    const px = tl.x + offset * (ux + vx)
    const py = tl.y + offset * (uy + vy)
    // With perspective, the actual position can be far from the prediction,
    // and the modules there can be smaller or bigger.
    return searchAlignmentTemplate(image, px, py, ux, uy, vx, vy, Math.max(6, modules / 8), [1, 0.85, 1.15, 0.7, 0.6])
}

/**
 * Look for an alignment pattern (a 5x5 modules square with a black center,
 * a white ring and a black ring) around (px, py).
 *
 * @param ux X of the vector of a module along the top edge of the QR Code.
 * @param uy Y of the vector of a module along the top edge of the QR Code.
 * @param vx X of the vector of a module along the left edge of the QR Code.
 * @param vy Y of the vector of a module along the left edge of the QR Code.
 * @param scales Scales to apply to the module vectors.
 */
function searchAlignmentTemplate(
    image: QRBinaryImage,
    px: number,
    py: number,
    ux: number,
    uy: number,
    vx: number,
    vy: number,
    radiusInModules: number,
    scales: number[],
): Point | null {
    const moduleSize = Math.sqrt((ux * ux + uy * uy + vx * vx + vy * vy) / 2)
    const radius = moduleSize * radiusInModules
    const step = Math.max(1, moduleSize / 6)
    let bestScore = 0
    let matches: [x: number, y: number, scale: number][] = []
    for (let y = py - radius; y <= py + radius; y += step) {
        for (let x = px - radius; x <= px + radius; x += step) {
            for (const scale of scales) {
                const score = scoreAlignment(image, x, y, ux * scale, uy * scale, vx * scale, vy * scale)
                if (score > bestScore) {
                    bestScore = score
                    matches = [[x, y, scale]]
                } else if (score === bestScore) {
                    matches.push([x, y, scale])
                }
            }
        }
    }
    if (bestScore < 23) return null

    // Several positions can have the best score: keep the closest to the prediction,
    // and average it with its neighbours to get a sub-pixel center.
    const predicted = { x: px, y: py }
    let closest = matches[0]
    for (const match of matches) {
        if (dist2({ x: match[0], y: match[1] }, predicted) < dist2({ x: closest[0], y: closest[1] }, predicted)) {
            closest = match
        }
    }
    const neighbourhood = (moduleSize * closest[2] * 0.5) ** 2
    let sumX = 0
    let sumY = 0
    let count = 0
    for (const [x, y] of matches) {
        if (dist2({ x, y }, { x: closest[0], y: closest[1] }) > neighbourhood) continue

        sumX += x
        sumY += y
        count++
    }
    return [sumX / count, sumY / count]
}

/**
 * Number of modules (out of 25) that match the alignment pattern centered on (x, y).
 */
function scoreAlignment(
    image: QRBinaryImage,
    x: number,
    y: number,
    ux: number,
    uy: number,
    vx: number,
    vy: number,
): number {
    let score = 0
    for (let j = -2; j <= 2; j++) {
        for (let i = -2; i <= 2; i++) {
            const expected = Math.max(Math.abs(i), Math.abs(j)) === 1 ? 0 : 1
            if (getPixel(image, x + i * ux + j * vx, y + i * uy + j * vy) === expected) score++
        }
    }
    return score
}
