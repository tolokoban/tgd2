import {
    type ArrayNumber3,
    type ArrayNumber4,
    TgdCameraOrthographic,
    type TgdContext,
    TgdFilterDeferredShading,
    TgdGeometryIcosahedron,
    TgdGeometryPlane,
    TgdLight,
    TgdMaterialFlat,
    type TgdMeshWithTextures,
    TgdPainterClear,
    TgdPainterDeferredShading,
    TgdPainterFilter,
    TgdPainterShadow,
    TgdPainterState,
    TgdTransfo,
    TgdVec3,
} from "@tolokoban/tgd"

import View from "@/components/demo/Tgd"

const BACKGROUND: ArrayNumber4 = [0.68, 0.85, 1, 1]

// #begin
function init(context: TgdContext) {
    const solid: TgdMeshWithTextures = {
        geometry: new TgdGeometryIcosahedron({ scale: 1 }),
        transfo: new TgdTransfo({ position: [0, 1.5, 0] }),
        visible: true,
        material: new TgdMaterialFlat({ color: [0.2, 0.5, 1, 1] }),
    }
    // The floor receives the shadow of the solid.
    const floor: TgdMeshWithTextures = {
        geometry: new TgdGeometryPlane({
            sizeX: 20,
            sizeY: 20,
            vecX: [1, 0, 0],
            vecY: [0, 0, -1],
        }),
        transfo: new TgdTransfo(),
        visible: true,
        material: new TgdMaterialFlat({ color: BACKGROUND }),
    }
    const meshes = [solid, floor]
    const deferred = new TgdPainterDeferredShading(context, { meshes })
    const target: ArrayNumber3 = [0, 1, 0]
    const shadow = new TgdPainterShadow(context, {
        camera: makeShadowCamera(target),
        meshes,
        resolution: 2048,
    })
    // The light camera looks toward its -Z axis.
    const [lx, ly, lz] = shadow.camera.transfo.axisZ
    const filter = new TgdFilterDeferredShading(context, {
        textureNormals: deferred.textureNormals,
        textureDepth: deferred.textureDepth,
        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
        skyboxTexture: "#ccc",
        light: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),
        shadow: { camera: shadow.camera, texture: shadow.texture, bias: 0.05 },
        // Light ridges and dark valleys reveal the edges of the faces.
        cavity: { ridge: 1, valley: 1 },
    })
    context.camera.near = 0.1
    context.camera.far = 100
    context.camera.transfo.setPosition(...target)
    context.camera.transfo.orientation = new TgdTransfo({
        position: [0, 2, 6],
    }).lookAt([0, 0, 0]).orientation
    context.camera.fitSpaceAtTarget(4, 4)
    context.add(
        shadow,
        deferred,
        new TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),
        new TgdPainterState(context, {
            depth: "off",
            cull: "off",
            blend: "alpha",
            children: [
                new TgdPainterFilter(context, {
                    texture: deferred.textureAlbedo,
                    filters: [filter],
                    flipY: true,
                }),
            ],
        }),
        (_time: number, delta: number) => {
            solid.transfo.orbitAroundY(delta * 0.5)
            solid.transfo.orbitAroundX(delta * 0.3)
        },
    )
    context.play()
}
// #end

export default function Demo() {
    return <View onReady={init} controller={{ inertiaOrbit: 1000 }} />
}

// #begin makeShadowCamera()
/**
 * The light is at the top left of the solid, in front of it,
 * and looks at `target`.
 */
function makeShadowCamera(target: ArrayNumber3) {
    const position = new TgdVec3(-4, 6, 3)
    const distance = new TgdVec3(position).subtract(new TgdVec3(target)).size
    const light = new TgdCameraOrthographic({
        transfo: new TgdTransfo({ distance: 0, position }),
        // Half of the height of the visible area.
        spaceHeight: 3,
        near: Math.max(0.1, distance - 4),
        far: distance + 8,
    })
    light.transfo.lookAt(target)
    // Square shadow texture.
    light.screenWidth = 1
    light.screenHeight = 1
    return light
}
// #end
