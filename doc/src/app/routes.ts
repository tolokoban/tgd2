/**
 * build-react-routes
 *
 * WARNING! this file has been generated automatically.
 * Please do not edit it because it will probably be overwritten.
 *
 * If you find a bug or if you need an improvement, please fill an issue:
 * https://github.com/tolokoban/build-react-routes/issues
 */

import React from "react"

import { RoutePath, RouteMatch } from "./types"


export const ROUTES: Record<RoutePath, string[]> = {
    "/": ["/"],
    "/api": ["/api"],
    "/articles": ["/articles"],
    "/articles/animation": ["/articles/animation"],
    "/articles/animation/basic": ["/articles/animation/basic"],
    "/articles/animation/chain": ["/articles/animation/chain"],
    "/articles/animation/transfo": ["/articles/animation/transfo"],
    "/articles/camera": ["/articles/camera"],
    "/articles/camera/screen-coords": ["/articles/camera/screen-coords"],
    "/articles/context": ["/articles/context"],
    "/articles/context/painters": ["/articles/context/painters"],
    "/articles/context/play-pause": ["/articles/context/play-pause"],
    "/articles/custom-shader": ["/articles/custom-shader"],
    "/articles/custom-shader/holes": ["/articles/custom-shader/holes"],
    "/articles/gltf": ["/articles/gltf"],
    "/articles/input": ["/articles/input"],
    "/articles/input/gestures": ["/articles/input/gestures"],
    "/articles/math": ["/articles/math"],
    "/articles/math/fractal": ["/articles/math/fractal"],
    "/articles/math/fractal/pascal-triangle": ["/articles/math/fractal/pascal-triangle"],
    "/articles/mesh": ["/articles/mesh"],
    "/articles/mesh/geometry": ["/articles/mesh/geometry"],
    "/articles/mesh/geometry/shape": ["/articles/mesh/geometry/shape"],
    "/articles/mesh/geometry/shape/box": ["/articles/mesh/geometry/shape/box"],
    "/articles/mesh/geometry/shape/cube": ["/articles/mesh/geometry/shape/cube"],
    "/articles/mesh/geometry/shape/dodecahedron": ["/articles/mesh/geometry/shape/dodecahedron"],
    "/articles/mesh/geometry/shape/gltf": ["/articles/mesh/geometry/shape/gltf"],
    "/articles/mesh/geometry/shape/grid": ["/articles/mesh/geometry/shape/grid"],
    "/articles/mesh/geometry/shape/icosahedron": ["/articles/mesh/geometry/shape/icosahedron"],
    "/articles/mesh/geometry/shape/octahedron": ["/articles/mesh/geometry/shape/octahedron"],
    "/articles/mesh/geometry/shape/path": ["/articles/mesh/geometry/shape/path"],
    "/articles/mesh/geometry/shape/plane": ["/articles/mesh/geometry/shape/plane"],
    "/articles/mesh/geometry/shape/sphere-ico": ["/articles/mesh/geometry/shape/sphere-ico"],
    "/articles/mesh/geometry/shape/tetrahedron": ["/articles/mesh/geometry/shape/tetrahedron"],
    "/articles/mesh/geometry/tool": ["/articles/mesh/geometry/tool"],
    "/articles/mesh/geometry/tool/join": ["/articles/mesh/geometry/tool/join"],
    "/articles/mesh/geometry/tool/subdivision": ["/articles/mesh/geometry/tool/subdivision"],
    "/articles/mesh/marching-cubes": ["/articles/mesh/marching-cubes"],
    "/articles/mesh/material": ["/articles/mesh/material"],
    "/articles/mesh/material/depth": ["/articles/mesh/material/depth"],
    "/articles/mesh/material/diffuse": ["/articles/mesh/material/diffuse"],
    "/articles/mesh/material/face-orientation": ["/articles/mesh/material/face-orientation"],
    "/articles/mesh/material/flat": ["/articles/mesh/material/flat"],
    "/articles/mesh/material/flat-texture": ["/articles/mesh/material/flat-texture"],
    "/articles/mesh/material/ghost": ["/articles/mesh/material/ghost"],
    "/articles/mesh/material/glass": ["/articles/mesh/material/glass"],
    "/articles/mesh/material/global": ["/articles/mesh/material/global"],
    "/articles/mesh/material/gltf": ["/articles/mesh/material/gltf"],
    "/articles/mesh/material/hull": ["/articles/mesh/material/hull"],
    "/articles/mesh/material/mask": ["/articles/mesh/material/mask"],
    "/articles/mesh/material/mirror": ["/articles/mesh/material/mirror"],
    "/articles/mesh/material/normal-map": ["/articles/mesh/material/normal-map"],
    "/articles/mesh/material/shadow": ["/articles/mesh/material/shadow"],
    "/articles/mesh/material/solid": ["/articles/mesh/material/solid"],
    "/articles/mesh/volume-to-mesh": ["/articles/mesh/volume-to-mesh"],
    "/articles/painter": ["/articles/painter"],
    "/articles/painter/ambient-occlusion-screen-space": ["/articles/painter/ambient-occlusion-screen-space"],
    "/articles/painter/background": ["/articles/painter/background"],
    "/articles/painter/background-with-depth": ["/articles/painter/background-with-depth"],
    "/articles/painter/background/2": ["/articles/painter/background/2"],
    "/articles/painter/bbox": ["/articles/painter/bbox"],
    "/articles/painter/clear": ["/articles/painter/clear"],
    "/articles/painter/custom": ["/articles/painter/custom"],
    "/articles/painter/deferred-shading": ["/articles/painter/deferred-shading"],
    "/articles/painter/deferred-shading/lighting": ["/articles/painter/deferred-shading/lighting"],
    "/articles/painter/deferred-shading/picking": ["/articles/painter/deferred-shading/picking"],
    "/articles/painter/filter": ["/articles/painter/filter"],
    "/articles/painter/filter/anti-aliasing": ["/articles/painter/filter/anti-aliasing"],
    "/articles/painter/filter/bloom": ["/articles/painter/filter/bloom"],
    "/articles/painter/filter/blur": ["/articles/painter/filter/blur"],
    "/articles/painter/filter/chromatic-aberration": ["/articles/painter/filter/chromatic-aberration"],
    "/articles/painter/filter/custom": ["/articles/painter/filter/custom"],
    "/articles/painter/filter/glow": ["/articles/painter/filter/glow"],
    "/articles/painter/filter/hue": ["/articles/painter/filter/hue"],
    "/articles/painter/filter/multiply": ["/articles/painter/filter/multiply"],
    "/articles/painter/filter/scale": ["/articles/painter/filter/scale"],
    "/articles/painter/filter/several": ["/articles/painter/filter/several"],
    "/articles/painter/filter/verbatim": ["/articles/painter/filter/verbatim"],
    "/articles/painter/filter/zoom": ["/articles/painter/filter/zoom"],
    "/articles/painter/fragment-shader": ["/articles/painter/fragment-shader"],
    "/articles/painter/fragment-shader/flame": ["/articles/painter/fragment-shader/flame"],
    "/articles/painter/fragment-shader/pattern": ["/articles/painter/fragment-shader/pattern"],
    "/articles/painter/fragment-shader/tunnel": ["/articles/painter/fragment-shader/tunnel"],
    "/articles/painter/framebuffer": ["/articles/painter/framebuffer"],
    "/articles/painter/framebuffer/anti-alising": ["/articles/painter/framebuffer/anti-alising"],
    "/articles/painter/framebuffer/anti-alising/msaa": ["/articles/painter/framebuffer/anti-alising/msaa"],
    "/articles/painter/framebuffer/example0": ["/articles/painter/framebuffer/example0"],
    "/articles/painter/framebuffer/example0/01": ["/articles/painter/framebuffer/example0/01"],
    "/articles/painter/framebuffer/example0/02": ["/articles/painter/framebuffer/example0/02"],
    "/articles/painter/framebuffer/example0/03": ["/articles/painter/framebuffer/example0/03"],
    "/articles/painter/framebuffer/example0/04": ["/articles/painter/framebuffer/example0/04"],
    "/articles/painter/framebuffer/example0/05": ["/articles/painter/framebuffer/example0/05"],
    "/articles/painter/framebuffer/example1": ["/articles/painter/framebuffer/example1"],
    "/articles/painter/framebuffer/example2": ["/articles/painter/framebuffer/example2"],
    "/articles/painter/framebuffer/example3": ["/articles/painter/framebuffer/example3"],
    "/articles/painter/framebuffer/fixed-size": ["/articles/painter/framebuffer/fixed-size"],
    "/articles/painter/framebuffer/fixed-size/01": ["/articles/painter/framebuffer/fixed-size/01"],
    "/articles/painter/framebuffer/fixed-size/02": ["/articles/painter/framebuffer/fixed-size/02"],
    "/articles/painter/gizmo": ["/articles/painter/gizmo"],
    "/articles/painter/lod": ["/articles/painter/lod"],
    "/articles/painter/lod/detail": ["/articles/painter/lod/detail"],
    "/articles/painter/lod/neuron": ["/articles/painter/lod/neuron"],
    "/articles/painter/lod/neuron-test": ["/articles/painter/lod/neuron-test"],
    "/articles/painter/logic": ["/articles/painter/logic"],
    "/articles/painter/meshes": ["/articles/painter/meshes"],
    "/articles/painter/node": ["/articles/painter/node"],
    "/articles/painter/overlay": ["/articles/painter/overlay"],
    "/articles/painter/particles": ["/articles/painter/particles"],
    "/articles/painter/particles/example1": ["/articles/painter/particles/example1"],
    "/articles/painter/particles/example2": ["/articles/painter/particles/example2"],
    "/articles/painter/particles/example3": ["/articles/painter/particles/example3"],
    "/articles/painter/particles/example4": ["/articles/painter/particles/example4"],
    "/articles/painter/points-cloud": ["/articles/painter/points-cloud"],
    "/articles/painter/points-cloud/variant": ["/articles/painter/points-cloud/variant"],
    "/articles/painter/points-cloud/variant/default": ["/articles/painter/points-cloud/variant/default"],
    "/articles/painter/points-cloud/variant/material-flat": ["/articles/painter/points-cloud/variant/material-flat"],
    "/articles/painter/points-cloud/variant/material-sphere": ["/articles/painter/points-cloud/variant/material-sphere"],
    "/articles/painter/points-cloud/variant/morphing": ["/articles/painter/points-cloud/variant/morphing"],
    "/articles/painter/program": ["/articles/painter/program"],
    "/articles/painter/segments": ["/articles/painter/segments"],
    "/articles/painter/segments/02": ["/articles/painter/segments/02"],
    "/articles/painter/segments/morphing": ["/articles/painter/segments/morphing"],
    "/articles/painter/shadow": ["/articles/painter/shadow"],
    "/articles/painter/sprites": ["/articles/painter/sprites"],
    "/articles/painter/x-ray": ["/articles/painter/x-ray"],
    "/articles/state": ["/articles/state"],
    "/articles/state/blend": ["/articles/state/blend"],
    "/articles/state/cull": ["/articles/state/cull"],
    "/articles/state/stencil": ["/articles/state/stencil"],
    "/articles/suzanne": ["/articles/suzanne"],
    "/articles/test": ["/articles/test"],
    "/articles/texture": ["/articles/texture"],
    "/articles/texture/2d": ["/articles/texture/2d"],
    "/articles/texture/2d/bitmap": ["/articles/texture/2d/bitmap"],
    "/articles/texture/2d/data": ["/articles/texture/2d/data"],
    "/articles/texture/2d/fill": ["/articles/texture/2d/fill"],
    "/articles/texture/2d/video": ["/articles/texture/2d/video"],
    "/articles/texture/2d/webcam": ["/articles/texture/2d/webcam"],
    "/articles/texture/cube": ["/articles/texture/cube"],
    "/articles/time": ["/articles/time"],
    "/articles/utils": ["/articles/utils"],
    "/articles/utils/easing": ["/articles/utils/easing"],
    "/articles/utils/loaders": ["/articles/utils/loaders"],
    "/articles/utils/loaders/tgdLoadCanvasFromCamera": ["/articles/utils/loaders/tgdLoadCanvasFromCamera"],
    "/articles/utils/loaders/tgdLoadImageFromElement": ["/articles/utils/loaders/tgdLoadImageFromElement"],
    "/articles/utils/qrcode": ["/articles/utils/qrcode"],
    "/example": ["/example"],
    "/example/fonts": ["/example/fonts"],
    "/example/retro-futuristic-screen": ["/example/retro-futuristic-screen"],
    "/quick-start": ["/quick-start"],
    "/tools": ["/tools"],
    "/tools/filter": ["/tools/filter"],
    "/tools/gltf": ["/tools/gltf"],
    "/tools/palette": ["/tools/palette"],
    "/tools/palette/[value]": ["/tools/palette","[value]"],
    "/tricks": ["/tricks"],
    "/tricks/color-mask": ["/tricks/color-mask"],
    "/tricks/color-mask/2": ["/tricks/color-mask/2"],
    "/tricks/color-mask/3": ["/tricks/color-mask/3"],
    "/tricks/object-picker": ["/tricks/object-picker"],
    "/tricks/stereo-vision": ["/tricks/stereo-vision"],
}

/**
 * Using this function prevents dangling routes from being
 * discovered at runtime. If you try to reach a route that
 * does not exist anymore, you will get a compilation error.
 * @param route Canonic name of the target route.
 * @param params If the canonical name has `[name]` parts,
 * they will be hydrated by the `params`.
 * For instance, `goto("/article/[id]/detail", 27)` will lead
 * to `"/article/27/detail"`.
 * @returns `false` if we already are on this page (with the same params).
 */
export function goto(route: RoutePath, ...params: (string | number)[]) {
    const path = hydrateRoute(route, params)
    if (path === getRouteContext().value?.path) return false

    window.location.hash = path
    return true
}

/**
 * Syntaxic sugar to return `() => { goto(...) }`.
 */
export function makeGoto(route: RoutePath, ...params: (string | number)[]) {
    return () => { goto(route, ...params) }
}

export function isRouteEqualTo(route: RoutePath, ...params: (string | number)[]) {
    return getRouteContext().value?.path === hydrateRoute(route, params)
}

export function findRouteForPath(path: string): RouteMatch | null {
    let bestMatch: RouteMatch | null = null
    for (const parts of Object.values(ROUTES)) {
        const match = matchRoute(path, parts)
        if (!match) continue

        if (match.distance === 0) return match

        if (!bestMatch || match.distance < bestMatch.distance) {
            bestMatch = match
        }
    }
    return bestMatch
}

export function matchRoute(path: string, parts: string[] | undefined): RouteMatch | null {
    if (!parts) return null
    
    let current = path
    const params: Record<string, string> = {}
    for (let i = 0; i < parts.length; i++) {
        if (current.length < 1) return null

        const part = parts[i]
        if (part.startsWith("[")) {
            const name = part.substring(1, part.length - 1)
            const [head, tail] = decapitate(current)
            params[name] = head
            current = tail
        } else if (isPrefixedBy(current,part)) {
            current = current.substring(part.length + 1)
        } else {
            return null
        }
    }
    const match: RouteMatch = {
        path,
        route: parts.join("/") as RoutePath,
        params,
        distance: current.length,
    }
    return match
}

function isPrefixedBy(current: string, part: string): boolean {
    if (part === "/" && current.startsWith("/")) return true

    const items = current.split("/")
    for (let i = 1; i < items.length + 1; i++) {
        const prefix = items.slice(0, i).join("/")
        if (prefix === part) return true
    }
    return false
}

function decapitate(text: string): [string, string] {
    const pos = text.indexOf("/")
    if (pos < 0) return [text, ""]

    return [text.substring(0, pos), text.substring(pos + 1)]
}

function hydrateRoute(route: RoutePath, params: (string | number)[]) {
    const items = ROUTES[route]
    let i = 0
    return items
        .map(item => (item.charAt(0) === "[" ? params[i++] : item))
        .join("/")
}

class RouteContext {
    private readonly listeners = new Set<(context: RouteMatch | null) => void>()
    private _value: RouteMatch | null = null

    constructor(
        private readonly security: [
            RoutePath,
            (path: RoutePath, hash: string) => Promise<RoutePath | undefined>
        ][]
    ) {
        const hash = this.extractHash(window.location.href)
        this.setHash(hash).then(() =>
            window.addEventListener("hashchange", this.handleHashChange)
        ).catch(ex => {
            console.error(`Unable to set hash to "${hash}":`, ex)
        })
    }

    addListener(listener: (value: RouteMatch | null) => void) {
        this.listeners.add(listener)
    }

    removeListener(listener: (value: RouteMatch | null) => void) {
        this.listeners.delete(listener)
    }

    get value() {
        return this._value
    }

    private async setHash(hash: string) {
        let value = findRouteForPath(hash)
        if (value) {
            for (const [route, access] of this.security) {
                if (!value.route.startsWith(route)) continue

                const authorizedRoute = await access(value.route, hash)
                if (authorizedRoute && authorizedRoute !== value.route) {
                    value = findRouteForPath(authorizedRoute)
                    if (!value) break

                    this._value = null
                    goto(value.path as RoutePath)
                    return
                }
            }
        }
        if (this._value?.route === value?.route) return

        this._value = value
        this.listeners.forEach(listener => listener(value))
    }

    private readonly handleHashChange = (event: HashChangeEvent) => {
        const oldHash = this.extractHash(event.oldURL)
        const newHash = this.extractHash(event.newURL)
        const absHash = this.ensureAbsoluteHash(newHash, oldHash)
        if (absHash !== newHash) {
            globalThis.history.replaceState({}, "", `#${absHash}`)
        }
        void this.setHash(absHash)
    }

    private extractHash(url: string) {
        const hash = new URL(url).hash
        if (!hash) return "/"

        return hash.startsWith("#") ? hash.substring(1) : hash
    }

    private ensureAbsoluteHash(newHash: string, oldHash: string) {
        if (newHash.startsWith("/")) return newHash

        let hash = newHash
        while (hash.startsWith("./")) {
            hash = hash.substring("./".length)
        }
        const path = oldHash.split("/").filter(this.nonEmpty)
        for (const item of newHash.split("/")) {
            if (item === "..") {
                if (path.length > 0) path.pop()
            } else {
                path.push(item)
            }
        }
        return `/${path.filter(this.nonEmpty).join("/")}`
    }

    private readonly nonEmpty = (s: unknown): s is string => {
        return typeof s === "string" && s.trim().length > 0
    }
}

export function useRouteContext(): RouteMatch | null {
    const [params, setParams] = React.useState(getRouteContext().value)
    React.useEffect(() => {
        const update = (value: RouteMatch | null) => {
            setParams(value)
        }
        getRouteContext().addListener(update)
        return () => getRouteContext().removeListener(update)
    }, [])
    return params
}

export function useRouteParams<T extends string>(
    ...names: T[]
): Partial<Record<T, string>> {
    const context = useRouteContext()
    const params: Partial<Record<T, string>> = {}
    if (context) {
        for (const name of names) {
            const value = context.params[name]
            if (typeof value === "string") params[name] = value
        }
    }
    return params
}

export function useRouteParamAsString(name: string, defaultValue = ""): string {
    const params = useRouteParams(name)
    return params[name] ?? defaultValue
}

export function useRouteParamAsInt(name: string, defaultValue = 0): number {
    const params = useRouteParams(name)
    const value = parseInt(params[name] ?? "", 10)
    return Number.isNaN(value) ? defaultValue : value
}

export function useRouteParamAsFloat(name: string, defaultValue = 0): number {
    const params = useRouteParams(name)
    const value = parseFloat(params[name] ?? "")
    return Number.isNaN(value) ? defaultValue : value
}

/**
 * Parse param as JSON strings.
 */
export function useRouteParam<T>(
    name: string,
    defaultValue: T,
    typeGuard: (data: unknown) => data is T
): T {
    const params = useRouteParams(name)
    try {
        const text = decodeURIComponent(params[name] ?? "")
        const value: unknown = JSON.parse(text)
        return typeGuard(value) ? value : defaultValue
    } catch (ex) {
        return defaultValue
    }
}

// Initialize RouteContext with potential access files
const SECURITY: [RoutePath, (path: RoutePath, hash: string) => Promise<RoutePath | undefined>][] = [

]
let currentRouteContext: null | RouteContext = null

function getRouteContext() {
    if (!currentRouteContext) currentRouteContext = new RouteContext(SECURITY)
    return currentRouteContext
}