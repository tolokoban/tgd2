"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_deferred-shading_lighting_page_mdx-src_components_demo_CodeViewer_Co-bb0a63"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
74167(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/helmet.d635f1c712b5efea.glb";

},
98771(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne-low.9e07f8932ceaa6ca.glb";

},
39232(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _lighting_demo__rspack_import_2 = __webpack_require__(53511);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    // Metallic grows from left to right, and roughness from top to bottom.\n    const box: TgdMeshWithTextures = {\n        geometry: new TgdGeometryBox(),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 2 }),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [1, 0.7, 0.2, 1] }),\n        textures: {\n            metallic: new TgdTexture2D(context, {\n                load: tgdCanvasCreateGradientHorizontal(64, [\"#000\", \"#fff\"]),\n            }),\n            roughness: new TgdTexture2D(context, {\n                load: tgdCanvasCreateCreateGradientvertical(64, [\"#000\", \"#fff\"]),\n            }),\n        },\n    }\n    // Orbits on the other side of the helmet, in the opposite direction.\n    // Without textures, metallic is 0 and roughness is 0.5.\n    const suzanne: TgdMeshWithTextures = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 2 }).orbitAroundY(Math.PI),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [0.6, 0.1, 0.3, 1] }),\n    }\n    // glTF stores metallic in BLUE and roughness in GREEN.\n    const { helmet: asset } = assets.glb\n    const gltfMaterial = asset.getMaterial(0)\n    const indexBaseColor = gltfMaterial.pbrMetallicRoughness?.baseColorTexture?.index ?? 0\n    const indexMetallicRoughness = gltfMaterial.pbrMetallicRoughness?.metallicRoughnessTexture?.index ?? 0\n    const indexOcclusion = gltfMaterial.occlusionTexture?.index ?? 0\n    const indexNormals = gltfMaterial.normalTexture?.index ?? 0\n    // The emission texture is optional in glTF.\n    const indexEmission = gltfMaterial.emissiveTexture?.index\n    const textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness)\n    const helmet: TgdMeshWithTextures = {\n        geometry: asset.makeGeometry(),\n        transfo: asset.createTransfoFromNode(asset.getNode(0)),\n        visible: true,\n        material: new TgdMaterialFlatTexture({\n            texture: asset.createTexture2D(context, indexBaseColor),\n        }),\n        textures: {\n            normals: asset.createTexture2D(context, indexNormals),\n            metallic: textureMetallicRoughness,\n            metallicChannel: \"b\",\n            roughness: textureMetallicRoughness,\n            roughnessChannel: \"g\",\n            bakedAO: asset.createTexture2D(context, indexOcclusion),\n            bakedAOChannel: \"r\",\n            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission),\n        },\n    }\n    const deferred = new TgdPainterDeferredShading(context, { meshes: [box, suzanne, helmet] })\n    const skybox = new TgdTextureCube(context, {\n        imagePosX: assets.image.posX,\n        imagePosY: assets.image.posY,\n        imagePosZ: assets.image.posZ,\n        imageNegX: assets.image.negX,\n        imageNegY: assets.image.negY,\n        imageNegZ: assets.image.negZ,\n    })\n    // The shadow camera depends on the initial position of the main camera.\n    context.camera.fitSpaceAtTarget(4, 4)\n    const shadow = new TgdPainterShadow(context, {\n        camera: makeShadowCamera(context),\n        meshes: [box, suzanne, helmet],\n    })\n    // The light camera looks toward its -Z axis.\n    const [lx, ly, lz] = shadow.camera.transfo.axisZ\n    const light = new TgdLight({ color: [1, 0.9, 0.8, 1], direction: [-lx, -ly, -lz] })\n    // Nothing is painted (alpha = 0) where there is no mesh.\n    const state = new TgdPainterState(context, {\n        depth: \"off\",\n        cull: \"off\",\n        blend: \"alpha\",\n    })\n    const base: SceneBase = { deferred, skybox, light, shadow, state }\n    refScene.current = { ...base, ...rebuildFilters(context, base, DEFAULT_SETTINGS) }\n    context.add(\n        shadow,\n        deferred,\n        new TgdPainterSkybox(context, { texture: skybox }),\n        state,\n        (_time: number, delta: number) => {\n            box.transfo.orbitAroundX(delta * 0.071).orbitAroundY(delta * 0.094)\n            const speed = -0.06247 * delta\n            suzanne.transfo.orbitAroundX(speed * 0.63).orbitAroundY(speed * 0.84)\n        },\n    )\n    context.play()",
    "rebuildFilters()": "/**\n * Replace the filters and their painters, because `shading`, `cavity` and `ambientOcclusion`\n * can only be set in the constructor.\n * The previous ones, if any, are deleted.\n */\nfunction rebuildFilters(\n    context: TgdContext,\n    scene: SceneBase & Partial<SceneFilters>,\n    settings: Settings,\n): SceneFilters {\n    const { deferred, skybox, light, shadow, state } = scene\n    // The painters do not own the filters, so we delete both.\n    state.removeAll()\n    for (const filter of Object.values(scene.filters ?? {})) filter.delete()\n    const shadowOptions = { camera: shadow.camera, texture: shadow.texture }\n    const cavity = settings.cavity ? { ridge: settings.ridge, valley: settings.valley, outline: settings.outline } : undefined\n    const ambientOcclusion = settings.ambientOcclusion\n        ? {\n              intensity: settings.ambientOcclusionIntensity,\n              blur: settings.ambientOcclusionBlur,\n              combineWithLight: settings.ambientOcclusionCombineWithLight,\n          }\n        : undefined\n    const filters: Record<Mode, TgdFilterDeferredShading> = {\n        skybox: new TgdFilterDeferredShading(context, {\n            textureNormals: deferred.textureNormals,\n            textureDepth: deferred.textureDepth,\n            textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n            shading: settings.shading,\n            skyboxTexture: skybox,\n            skyboxStrength: settings.strength,\n            skyboxExponent: settings.exponent,\n            light,\n            shadow: shadowOptions,\n            cavity,\n            ambientOcclusion,\n        }),\n        // A 1×1 cube texture is created from this color.\n        color: new TgdFilterDeferredShading(context, {\n            textureNormals: deferred.textureNormals,\n            textureDepth: deferred.textureDepth,\n            textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n            shading: settings.shading,\n            skyboxTexture: \"#7af\",\n            skyboxStrength: settings.strength,\n            skyboxExponent: settings.exponent,\n            light,\n            shadow: shadowOptions,\n            cavity,\n            ambientOcclusion,\n        }),\n    }\n    const painters: Record<Mode, TgdPainterFilter> = {\n        skybox: makePainterFilter(context, deferred, filters.skybox),\n        color: makePainterFilter(context, deferred, filters.color),\n    }\n    applyMode(painters, settings.mode)\n    state.add(painters.skybox, painters.color)\n    return { filters, painters }\n}",
    "makePainterFilter()": "/**\n * The albedo is the input texture of the filter.\n */\nfunction makePainterFilter(context: TgdContext, deferred: TgdPainterDeferredShading, filter: TgdFilterDeferredShading) {\n    return new TgdPainterFilter(context, {\n        texture: deferred.textureAlbedo,\n        filters: [filter],\n        flipY: true,\n    })\n}",
    "makeShadowCamera()": "/**\n * The light is at the top left of the initial camera,\n * at a distance of 8 from it, and looks at the camera's target.\n */\nfunction makeShadowCamera(context: TgdContext) {\n    const { transfo } = context.camera\n    const target = new TgdVec3(transfo.position)\n    const offset = new TgdVec3(transfo.axisY).subtract(transfo.axisX).normalize().scale(8)\n    const position = new TgdVec3(transfo.actualPosition).add(offset)\n    const distance = new TgdVec3(position).subtract(target).size\n    const light = new TgdCameraOrthographic({\n        transfo: new TgdTransfo({ distance: 0, position }),\n        // Half of the height of the visible area.\n        spaceHeight: 3,\n        near: Math.max(0.1, distance - 5),\n        far: distance + 5,\n    })\n    light.transfo.lookAt(target)\n    // Square shadow texture.\n    light.screenWidth = 1\n    light.screenHeight = 1\n    return light\n}",
    "applyMode()": "function applyMode(painters: Record<Mode, TgdPainterFilter>, mode: Mode) {\n    for (const key of Object.keys(painters) as Mode[]) {\n        painters[key].active = key === mode\n    }\n}",
    "applyStrength()": "function applyStrength(filters: Record<Mode, TgdFilterDeferredShading>, strength: number) {\n    for (const filter of Object.values(filters)) {\n        filter.skyboxStrength = strength\n    }\n}",
    "applyExponent()": "function applyExponent(filters: Record<Mode, TgdFilterDeferredShading>, exponent: number) {\n    for (const filter of Object.values(filters)) {\n        filter.skyboxExponent = exponent\n    }\n}",
    "applyCavity()": "function applyCavity(filters: Record<Mode, TgdFilterDeferredShading>, ridge: number, valley: number) {\n    for (const filter of Object.values(filters)) {\n        filter.cavityRidge = ridge\n        filter.cavityValley = valley\n    }\n}",
    "applyAmbientOcclusionIntensity()": "function applyAmbientOcclusionIntensity(filters: Record<Mode, TgdFilterDeferredShading>, intensity: number) {\n    for (const filter of Object.values(filters)) {\n        filter.ambientOcclusionIntensity = intensity\n    }\n}"
};
var FULL = "import {\n    TgdCameraOrthographic,\n    type TgdContext,\n    TgdFilterDeferredShading,\n    TgdGeometryBox,\n    TgdLight,\n    TgdMaterialFlat,\n    TgdMaterialFlatTexture,\n    type TgdMeshWithTextures,\n    TgdPainterDeferredShading,\n    TgdPainterFilter,\n    TgdPainterShadow,\n    TgdPainterSkybox,\n    TgdPainterState,\n    TgdTexture2D,\n    TgdTextureCube,\n    TgdTransfo,\n    TgdVec3,\n    tgdCanvasCreateCreateGradientvertical,\n    tgdCanvasCreateGradientHorizontal,\n} from \"@tolokoban/tgd\"\nimport { ViewInputNumber, ViewOptions, ViewPanel, ViewSwitch } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport HelmetURL from \"@/assets/mesh/helmet.glb\"\nimport SuzanneURL from \"@/assets/mesh/suzanne-low.glb\"\nimport PosX from \"@/assets/cubemap/sky/contrast/posX.webp\"\nimport PosY from \"@/assets/cubemap/sky/contrast/posY.webp\"\nimport PosZ from \"@/assets/cubemap/sky/contrast/posZ.webp\"\nimport NegX from \"@/assets/cubemap/sky/contrast/negX.webp\"\nimport NegY from \"@/assets/cubemap/sky/contrast/negY.webp\"\nimport NegZ from \"@/assets/cubemap/sky/contrast/negZ.webp\"\n\ntype Mode = \"skybox\" | \"color\"\n\n/** What the user can change in the panel. */\ninterface Settings {\n    mode: Mode\n    strength: number\n    exponent: number\n    shading: boolean\n    cavity: boolean\n    ridge: number\n    valley: number\n    outline: boolean\n    ambientOcclusion: boolean\n    ambientOcclusionIntensity: number\n    ambientOcclusionBlur: boolean\n    ambientOcclusionCombineWithLight: boolean\n}\n\nconst DEFAULT_SETTINGS: Settings = {\n    mode: \"skybox\",\n    strength: 1,\n    exponent: 2.2,\n    shading: true,\n    cavity: true,\n    ridge: 1,\n    valley: 1,\n    outline: true,\n    ambientOcclusion: true,\n    ambientOcclusionIntensity: 1,\n    ambientOcclusionBlur: true,\n    ambientOcclusionCombineWithLight: false,\n}\n\n/**\n * Everything the filters need, so we can rebuild them when `shading`, `cavity`\n * or `ambientOcclusion` changes.\n */\ninterface SceneBase {\n    deferred: TgdPainterDeferredShading\n    skybox: TgdTextureCube\n    light: TgdLight\n    shadow: TgdPainterShadow\n    /** Parent of the filter painters. */\n    state: TgdPainterState\n}\n\ninterface SceneFilters {\n    filters: Record<Mode, TgdFilterDeferredShading>\n    painters: Record<Mode, TgdPainterFilter>\n}\n\ntype Scene = SceneBase & SceneFilters\n\nfunction init(context: TgdContext, assets: Assets, refScene: { current: Scene | null }) {\n    // Metallic grows from left to right, and roughness from top to bottom.\n    const box: TgdMeshWithTextures = {\n        geometry: new TgdGeometryBox(),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 2 }),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [1, 0.7, 0.2, 1] }),\n        textures: {\n            metallic: new TgdTexture2D(context, {\n                load: tgdCanvasCreateGradientHorizontal(64, [\"#000\", \"#fff\"]),\n            }),\n            roughness: new TgdTexture2D(context, {\n                load: tgdCanvasCreateCreateGradientvertical(64, [\"#000\", \"#fff\"]),\n            }),\n        },\n    }\n    // Orbits on the other side of the helmet, in the opposite direction.\n    // Without textures, metallic is 0 and roughness is 0.5.\n    const suzanne: TgdMeshWithTextures = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 2 }).orbitAroundY(Math.PI),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [0.6, 0.1, 0.3, 1] }),\n    }\n    // glTF stores metallic in BLUE and roughness in GREEN.\n    const { helmet: asset } = assets.glb\n    const gltfMaterial = asset.getMaterial(0)\n    const indexBaseColor = gltfMaterial.pbrMetallicRoughness?.baseColorTexture?.index ?? 0\n    const indexMetallicRoughness = gltfMaterial.pbrMetallicRoughness?.metallicRoughnessTexture?.index ?? 0\n    const indexOcclusion = gltfMaterial.occlusionTexture?.index ?? 0\n    const indexNormals = gltfMaterial.normalTexture?.index ?? 0\n    // The emission texture is optional in glTF.\n    const indexEmission = gltfMaterial.emissiveTexture?.index\n    const textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness)\n    const helmet: TgdMeshWithTextures = {\n        geometry: asset.makeGeometry(),\n        transfo: asset.createTransfoFromNode(asset.getNode(0)),\n        visible: true,\n        material: new TgdMaterialFlatTexture({\n            texture: asset.createTexture2D(context, indexBaseColor),\n        }),\n        textures: {\n            normals: asset.createTexture2D(context, indexNormals),\n            metallic: textureMetallicRoughness,\n            metallicChannel: \"b\",\n            roughness: textureMetallicRoughness,\n            roughnessChannel: \"g\",\n            bakedAO: asset.createTexture2D(context, indexOcclusion),\n            bakedAOChannel: \"r\",\n            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission),\n        },\n    }\n    const deferred = new TgdPainterDeferredShading(context, { meshes: [box, suzanne, helmet] })\n    const skybox = new TgdTextureCube(context, {\n        imagePosX: assets.image.posX,\n        imagePosY: assets.image.posY,\n        imagePosZ: assets.image.posZ,\n        imageNegX: assets.image.negX,\n        imageNegY: assets.image.negY,\n        imageNegZ: assets.image.negZ,\n    })\n    // The shadow camera depends on the initial position of the main camera.\n    context.camera.fitSpaceAtTarget(4, 4)\n    const shadow = new TgdPainterShadow(context, {\n        camera: makeShadowCamera(context),\n        meshes: [box, suzanne, helmet],\n    })\n    // The light camera looks toward its -Z axis.\n    const [lx, ly, lz] = shadow.camera.transfo.axisZ\n    const light = new TgdLight({ color: [1, 0.9, 0.8, 1], direction: [-lx, -ly, -lz] })\n    // Nothing is painted (alpha = 0) where there is no mesh.\n    const state = new TgdPainterState(context, {\n        depth: \"off\",\n        cull: \"off\",\n        blend: \"alpha\",\n    })\n    const base: SceneBase = { deferred, skybox, light, shadow, state }\n    refScene.current = { ...base, ...rebuildFilters(context, base, DEFAULT_SETTINGS) }\n    context.add(\n        shadow,\n        deferred,\n        new TgdPainterSkybox(context, { texture: skybox }),\n        state,\n        (_time: number, delta: number) => {\n            box.transfo.orbitAroundX(delta * 0.071).orbitAroundY(delta * 0.094)\n            const speed = -0.06247 * delta\n            suzanne.transfo.orbitAroundX(speed * 0.63).orbitAroundY(speed * 0.84)\n        },\n    )\n    context.play()\n}\n\nexport default function Demo() {\n    const refContext = React.useRef<TgdContext | null>(null)\n    const refScene = React.useRef<Scene | null>(null)\n    const [mode, setMode] = React.useState<Mode>(DEFAULT_SETTINGS.mode)\n    const [strength, setStrength] = React.useState(DEFAULT_SETTINGS.strength)\n    const [exponent, setExponent] = React.useState(DEFAULT_SETTINGS.exponent)\n    const [shading, setShading] = React.useState(DEFAULT_SETTINGS.shading)\n    const [cavity, setCavity] = React.useState(DEFAULT_SETTINGS.cavity)\n    const [ridge, setRidge] = React.useState(DEFAULT_SETTINGS.ridge)\n    const [valley, setValley] = React.useState(DEFAULT_SETTINGS.valley)\n    const [outline, setOutline] = React.useState(DEFAULT_SETTINGS.outline)\n    const [ambientOcclusion, setAmbientOcclusion] = React.useState(DEFAULT_SETTINGS.ambientOcclusion)\n    const [ambientOcclusionIntensity, setAmbientOcclusionIntensity] = React.useState(\n        DEFAULT_SETTINGS.ambientOcclusionIntensity,\n    )\n    const [ambientOcclusionBlur, setAmbientOcclusionBlur] = React.useState(DEFAULT_SETTINGS.ambientOcclusionBlur)\n    const [ambientOcclusionCombineWithLight, setAmbientOcclusionCombineWithLight] = React.useState(\n        DEFAULT_SETTINGS.ambientOcclusionCombineWithLight,\n    )\n    const settings: Settings = {\n        mode,\n        strength,\n        exponent,\n        shading,\n        cavity,\n        ridge,\n        valley,\n        outline,\n        ambientOcclusion,\n        ambientOcclusionIntensity,\n        ambientOcclusionBlur,\n        ambientOcclusionCombineWithLight,\n    }\n    /** Some options can only be set in the constructor of the filters. */\n    const rebuild = (changes: Partial<Settings>) => {\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        Object.assign(scene, rebuildFilters(context, scene, { ...settings, ...changes }))\n        context.paint()\n    }\n    const handleModeChange = (value: Mode) => {\n        setMode(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        applyMode(scene.painters, value)\n        context.paint()\n    }\n    const handleStrengthChange = (value: number) => {\n        setStrength(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        applyStrength(scene.filters, value)\n        context.paint()\n    }\n    const handleExponentChange = (value: number) => {\n        setExponent(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        applyExponent(scene.filters, value)\n        context.paint()\n    }\n    const handleCavityChange = (value: boolean) => {\n        setCavity(value)\n        rebuild({ cavity: value })\n    }\n    const handleOutlineChange = (value: boolean) => {\n        setOutline(value)\n        rebuild({ outline: value })\n    }\n    const handleShadingChange = (value: boolean) => {\n        setShading(value)\n        rebuild({ shading: value })\n    }\n    const handleAmbientOcclusionChange = (value: boolean) => {\n        setAmbientOcclusion(value)\n        rebuild({ ambientOcclusion: value })\n    }\n    const handleAmbientOcclusionBlurChange = (value: boolean) => {\n        setAmbientOcclusionBlur(value)\n        rebuild({ ambientOcclusionBlur: value })\n    }\n    const handleAmbientOcclusionCombineWithLightChange = (value: boolean) => {\n        setAmbientOcclusionCombineWithLight(value)\n        rebuild({ ambientOcclusionCombineWithLight: value })\n    }\n    const handleAmbientOcclusionIntensityChange = (value: number) => {\n        setAmbientOcclusionIntensity(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        applyAmbientOcclusionIntensity(scene.filters, value)\n        context.paint()\n    }\n    const handleRidgeChange = (value: number) => {\n        setRidge(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        applyCavity(scene.filters, value, valley)\n        context.paint()\n    }\n    const handleValleyChange = (value: number) => {\n        setValley(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        applyCavity(scene.filters, ridge, value)\n        context.paint()\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                refContext.current = context\n                init(context, assets, refScene)\n            }}\n            assets={{\n                glb: { helmet: HelmetURL, suzanne: SuzanneURL },\n                image: {\n                    posX: PosX,\n                    posY: PosY,\n                    posZ: PosZ,\n                    negX: NegX,\n                    negY: NegY,\n                    negZ: NegZ,\n                },\n            }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewPanel display=\"flex\" flexDirection=\"column\" gap=\"S\">\n                <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                    <ViewOptions value={mode} onChange={handleModeChange}>\n                        <div key=\"skybox\">skybox texture</div>\n                        <div key=\"color\">skybox color</div>\n                    </ViewOptions>\n                    <ViewInputNumber label=\"skyboxStrength\" value={strength} onChange={handleStrengthChange} />\n                    <ViewInputNumber label=\"skyboxExponent\" value={exponent} onChange={handleExponentChange} />\n                </ViewPanel>\n                <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                    <ViewSwitch value={shading} onChange={handleShadingChange}>\n                        Shading\n                    </ViewSwitch>\n                    <ViewSwitch value={cavity} onChange={handleCavityChange}>\n                        Cavity\n                    </ViewSwitch>\n                    <ViewInputNumber label=\"Ridge\" value={ridge} onChange={handleRidgeChange} enabled={cavity} />\n                    <ViewInputNumber label=\"Valley\" value={valley} onChange={handleValleyChange} enabled={cavity} />\n                    <ViewSwitch value={outline} onChange={handleOutlineChange} enabled={cavity}>\n                        Outline\n                    </ViewSwitch>\n                </ViewPanel>\n                <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                    <ViewSwitch value={ambientOcclusion} onChange={handleAmbientOcclusionChange}>\n                        Ambient Occlusion\n                    </ViewSwitch>\n                    <ViewInputNumber\n                        label=\"Intensity\"\n                        value={ambientOcclusionIntensity}\n                        onChange={handleAmbientOcclusionIntensityChange}\n                        enabled={ambientOcclusion}\n                    />\n                    <ViewSwitch\n                        value={ambientOcclusionBlur}\n                        onChange={handleAmbientOcclusionBlurChange}\n                        enabled={ambientOcclusion}>\n                        Blur\n                    </ViewSwitch>\n                    <ViewSwitch\n                        value={ambientOcclusionCombineWithLight}\n                        onChange={handleAmbientOcclusionCombineWithLightChange}\n                        enabled={ambientOcclusion && shading}>\n                        Combine with light\n                    </ViewSwitch>\n                </ViewPanel>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * Replace the filters and their painters, because `shading`, `cavity` and `ambientOcclusion`\n * can only be set in the constructor.\n * The previous ones, if any, are deleted.\n */\nfunction rebuildFilters(\n    context: TgdContext,\n    scene: SceneBase & Partial<SceneFilters>,\n    settings: Settings,\n): SceneFilters {\n    const { deferred, skybox, light, shadow, state } = scene\n    // The painters do not own the filters, so we delete both.\n    state.removeAll()\n    for (const filter of Object.values(scene.filters ?? {})) filter.delete()\n    const shadowOptions = { camera: shadow.camera, texture: shadow.texture }\n    const cavity = settings.cavity ? { ridge: settings.ridge, valley: settings.valley, outline: settings.outline } : undefined\n    const ambientOcclusion = settings.ambientOcclusion\n        ? {\n              intensity: settings.ambientOcclusionIntensity,\n              blur: settings.ambientOcclusionBlur,\n              combineWithLight: settings.ambientOcclusionCombineWithLight,\n          }\n        : undefined\n    const filters: Record<Mode, TgdFilterDeferredShading> = {\n        skybox: new TgdFilterDeferredShading(context, {\n            textureNormals: deferred.textureNormals,\n            textureDepth: deferred.textureDepth,\n            textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n            shading: settings.shading,\n            skyboxTexture: skybox,\n            skyboxStrength: settings.strength,\n            skyboxExponent: settings.exponent,\n            light,\n            shadow: shadowOptions,\n            cavity,\n            ambientOcclusion,\n        }),\n        // A 1×1 cube texture is created from this color.\n        color: new TgdFilterDeferredShading(context, {\n            textureNormals: deferred.textureNormals,\n            textureDepth: deferred.textureDepth,\n            textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n            shading: settings.shading,\n            skyboxTexture: \"#7af\",\n            skyboxStrength: settings.strength,\n            skyboxExponent: settings.exponent,\n            light,\n            shadow: shadowOptions,\n            cavity,\n            ambientOcclusion,\n        }),\n    }\n    const painters: Record<Mode, TgdPainterFilter> = {\n        skybox: makePainterFilter(context, deferred, filters.skybox),\n        color: makePainterFilter(context, deferred, filters.color),\n    }\n    applyMode(painters, settings.mode)\n    state.add(painters.skybox, painters.color)\n    return { filters, painters }\n}\n\n/**\n * The albedo is the input texture of the filter.\n */\nfunction makePainterFilter(context: TgdContext, deferred: TgdPainterDeferredShading, filter: TgdFilterDeferredShading) {\n    return new TgdPainterFilter(context, {\n        texture: deferred.textureAlbedo,\n        filters: [filter],\n        flipY: true,\n    })\n}\n\n/**\n * The light is at the top left of the initial camera,\n * at a distance of 8 from it, and looks at the camera's target.\n */\nfunction makeShadowCamera(context: TgdContext) {\n    const { transfo } = context.camera\n    const target = new TgdVec3(transfo.position)\n    const offset = new TgdVec3(transfo.axisY).subtract(transfo.axisX).normalize().scale(8)\n    const position = new TgdVec3(transfo.actualPosition).add(offset)\n    const distance = new TgdVec3(position).subtract(target).size\n    const light = new TgdCameraOrthographic({\n        transfo: new TgdTransfo({ distance: 0, position }),\n        // Half of the height of the visible area.\n        spaceHeight: 3,\n        near: Math.max(0.1, distance - 5),\n        far: distance + 5,\n    })\n    light.transfo.lookAt(target)\n    // Square shadow texture.\n    light.screenWidth = 1\n    light.screenHeight = 1\n    return light\n}\n\nfunction applyMode(painters: Record<Mode, TgdPainterFilter>, mode: Mode) {\n    for (const key of Object.keys(painters) as Mode[]) {\n        painters[key].active = key === mode\n    }\n}\n\nfunction applyStrength(filters: Record<Mode, TgdFilterDeferredShading>, strength: number) {\n    for (const filter of Object.values(filters)) {\n        filter.skyboxStrength = strength\n    }\n}\n\nfunction applyExponent(filters: Record<Mode, TgdFilterDeferredShading>, exponent: number) {\n    for (const filter of Object.values(filters)) {\n        filter.skyboxExponent = exponent\n    }\n}\n\nfunction applyCavity(filters: Record<Mode, TgdFilterDeferredShading>, ridge: number, valley: number) {\n    for (const filter of Object.values(filters)) {\n        filter.cavityRidge = ridge\n        filter.cavityValley = valley\n    }\n}\n\nfunction applyAmbientOcclusionIntensity(filters: Record<Mode, TgdFilterDeferredShading>, intensity: number) {\n    for (const filter of Object.values(filters)) {\n        filter.ambientOcclusionIntensity = intensity\n    }\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_lighting_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
53511(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _components_demo_Tgd__rspack_import_4 = __webpack_require__(43475);
/* import */ var _assets_mesh_helmet_glb__rspack_import_5 = __webpack_require__(74167);
/* import */ var _assets_mesh_suzanne_low_glb__rspack_import_6 = __webpack_require__(98771);
/* import */ var _assets_cubemap_sky_contrast_posX_webp__rspack_import_7 = __webpack_require__(10618);
/* import */ var _assets_cubemap_sky_contrast_posY_webp__rspack_import_8 = __webpack_require__(24645);
/* import */ var _assets_cubemap_sky_contrast_posZ_webp__rspack_import_9 = __webpack_require__(85720);
/* import */ var _assets_cubemap_sky_contrast_negX_webp__rspack_import_10 = __webpack_require__(28814);
/* import */ var _assets_cubemap_sky_contrast_negY_webp__rspack_import_11 = __webpack_require__(51561);
/* import */ var _assets_cubemap_sky_contrast_negZ_webp__rspack_import_12 = __webpack_require__(30892);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}













var DEFAULT_SETTINGS = {
    mode: "skybox",
    strength: 1,
    exponent: 2.2,
    shading: true,
    cavity: true,
    ridge: 1,
    valley: 1,
    outline: true,
    ambientOcclusion: true,
    ambientOcclusionIntensity: 1,
    ambientOcclusionBlur: true,
    ambientOcclusionCombineWithLight: false
};
function init(context, assets, refScene) {
    var _ref, _ref1, _ref2, _ref3;
    var _gltfMaterial_pbrMetallicRoughness_baseColorTexture, _gltfMaterial_pbrMetallicRoughness, _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture, _gltfMaterial_pbrMetallicRoughness1, _gltfMaterial_occlusionTexture, _gltfMaterial_normalTexture, _gltfMaterial_emissiveTexture;
    // #begin Initializing WebGL
    // Metallic grows from left to right, and roughness from top to bottom.
    var box = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox(),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                0,
                0
            ],
            distance: 2
        }),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
            color: [
                1,
                0.7,
                0.2,
                1
            ]
        }),
        textures: {
            metallic: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
                load: (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateGradientHorizontal)(64, [
                    "#000",
                    "#fff"
                ])
            }),
            roughness: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
                load: (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateCreateGradientvertical)(64, [
                    "#000",
                    "#fff"
                ])
            })
        }
    };
    // Orbits on the other side of the helmet, in the opposite direction.
    // Without textures, metallic is 0 and roughness is 0.5.
    var suzanne = {
        geometry: assets.glb.suzanne.makeGeometry(),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                0,
                0
            ],
            distance: 2
        }).orbitAroundY(Math.PI),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
            color: [
                0.6,
                0.1,
                0.3,
                1
            ]
        })
    };
    // glTF stores metallic in BLUE and roughness in GREEN.
    var _assets_glb = assets.glb, asset = _assets_glb.helmet;
    var gltfMaterial = asset.getMaterial(0);
    var indexBaseColor = (_ref = (_gltfMaterial_pbrMetallicRoughness = gltfMaterial.pbrMetallicRoughness) === null || _gltfMaterial_pbrMetallicRoughness === void 0 ? void 0 : (_gltfMaterial_pbrMetallicRoughness_baseColorTexture = _gltfMaterial_pbrMetallicRoughness.baseColorTexture) === null || _gltfMaterial_pbrMetallicRoughness_baseColorTexture === void 0 ? void 0 : _gltfMaterial_pbrMetallicRoughness_baseColorTexture.index) !== null && _ref !== void 0 ? _ref : 0;
    var indexMetallicRoughness = (_ref1 = (_gltfMaterial_pbrMetallicRoughness1 = gltfMaterial.pbrMetallicRoughness) === null || _gltfMaterial_pbrMetallicRoughness1 === void 0 ? void 0 : (_gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture = _gltfMaterial_pbrMetallicRoughness1.metallicRoughnessTexture) === null || _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture === void 0 ? void 0 : _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture.index) !== null && _ref1 !== void 0 ? _ref1 : 0;
    var indexOcclusion = (_ref2 = (_gltfMaterial_occlusionTexture = gltfMaterial.occlusionTexture) === null || _gltfMaterial_occlusionTexture === void 0 ? void 0 : _gltfMaterial_occlusionTexture.index) !== null && _ref2 !== void 0 ? _ref2 : 0;
    var indexNormals = (_ref3 = (_gltfMaterial_normalTexture = gltfMaterial.normalTexture) === null || _gltfMaterial_normalTexture === void 0 ? void 0 : _gltfMaterial_normalTexture.index) !== null && _ref3 !== void 0 ? _ref3 : 0;
    // The emission texture is optional in glTF.
    var indexEmission = (_gltfMaterial_emissiveTexture = gltfMaterial.emissiveTexture) === null || _gltfMaterial_emissiveTexture === void 0 ? void 0 : _gltfMaterial_emissiveTexture.index;
    var textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness);
    var helmet = {
        geometry: asset.makeGeometry(),
        transfo: asset.createTransfoFromNode(asset.getNode(0)),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlatTexture({
            texture: asset.createTexture2D(context, indexBaseColor)
        }),
        textures: {
            normals: asset.createTexture2D(context, indexNormals),
            metallic: textureMetallicRoughness,
            metallicChannel: "b",
            roughness: textureMetallicRoughness,
            roughnessChannel: "g",
            bakedAO: asset.createTexture2D(context, indexOcclusion),
            bakedAOChannel: "r",
            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission)
        }
    };
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: [
            box,
            suzanne,
            helmet
        ]
    });
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.posX,
        imagePosY: assets.image.posY,
        imagePosZ: assets.image.posZ,
        imageNegX: assets.image.negX,
        imageNegY: assets.image.negY,
        imageNegZ: assets.image.negZ
    });
    // The shadow camera depends on the initial position of the main camera.
    context.camera.fitSpaceAtTarget(4, 4);
    var shadow = new _tolokoban_tgd__rspack_import_1.TgdPainterShadow(context, {
        camera: makeShadowCamera(context),
        meshes: [
            box,
            suzanne,
            helmet
        ]
    });
    // The light camera looks toward its -Z axis.
    var _shadow_camera_transfo_axisZ = _sliced_to_array(shadow.camera.transfo.axisZ, 3), lx = _shadow_camera_transfo_axisZ[0], ly = _shadow_camera_transfo_axisZ[1], lz = _shadow_camera_transfo_axisZ[2];
    var light = new _tolokoban_tgd__rspack_import_1.TgdLight({
        color: [
            1,
            0.9,
            0.8,
            1
        ],
        direction: [
            -lx,
            -ly,
            -lz
        ]
    });
    // Nothing is painted (alpha = 0) where there is no mesh.
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "alpha"
    });
    var base = {
        deferred: deferred,
        skybox: skybox,
        light: light,
        shadow: shadow,
        state: state
    };
    refScene.current = _object_spread({}, base, rebuildFilters(context, base, DEFAULT_SETTINGS));
    context.add(shadow, deferred, new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        texture: skybox
    }), state, function(_time, delta) {
        box.transfo.orbitAroundX(delta * 0.071).orbitAroundY(delta * 0.094);
        var speed = -0.06247 * delta;
        suzanne.transfo.orbitAroundX(speed * 0.63).orbitAroundY(speed * 0.84);
    });
    context.play();
// #end
}
function Demo() {
    var refContext = react__rspack_import_3_default().useRef(null);
    var refScene = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.mode), 2), mode = _React_useState[0], setMode = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.strength), 2), strength = _React_useState1[0], setStrength = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.exponent), 2), exponent = _React_useState2[0], setExponent = _React_useState2[1];
    var _React_useState3 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.shading), 2), shading = _React_useState3[0], setShading = _React_useState3[1];
    var _React_useState4 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.cavity), 2), cavity = _React_useState4[0], setCavity = _React_useState4[1];
    var _React_useState5 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.ridge), 2), ridge = _React_useState5[0], setRidge = _React_useState5[1];
    var _React_useState6 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.valley), 2), valley = _React_useState6[0], setValley = _React_useState6[1];
    var _React_useState7 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.outline), 2), outline = _React_useState7[0], setOutline = _React_useState7[1];
    var _React_useState8 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.ambientOcclusion), 2), ambientOcclusion = _React_useState8[0], setAmbientOcclusion = _React_useState8[1];
    var _React_useState9 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.ambientOcclusionIntensity), 2), ambientOcclusionIntensity = _React_useState9[0], setAmbientOcclusionIntensity = _React_useState9[1];
    var _React_useState10 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.ambientOcclusionBlur), 2), ambientOcclusionBlur = _React_useState10[0], setAmbientOcclusionBlur = _React_useState10[1];
    var _React_useState11 = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS.ambientOcclusionCombineWithLight), 2), ambientOcclusionCombineWithLight = _React_useState11[0], setAmbientOcclusionCombineWithLight = _React_useState11[1];
    var settings = {
        mode: mode,
        strength: strength,
        exponent: exponent,
        shading: shading,
        cavity: cavity,
        ridge: ridge,
        valley: valley,
        outline: outline,
        ambientOcclusion: ambientOcclusion,
        ambientOcclusionIntensity: ambientOcclusionIntensity,
        ambientOcclusionBlur: ambientOcclusionBlur,
        ambientOcclusionCombineWithLight: ambientOcclusionCombineWithLight
    };
    /** Some options can only be set in the constructor of the filters. */ var rebuild = function rebuild(changes) {
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        Object.assign(scene, rebuildFilters(context, scene, _object_spread({}, settings, changes)));
        context.paint();
    };
    var handleModeChange = function handleModeChange(value) {
        setMode(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        applyMode(scene.painters, value);
        context.paint();
    };
    var handleStrengthChange = function handleStrengthChange(value) {
        setStrength(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        applyStrength(scene.filters, value);
        context.paint();
    };
    var handleExponentChange = function handleExponentChange(value) {
        setExponent(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        applyExponent(scene.filters, value);
        context.paint();
    };
    var handleCavityChange = function handleCavityChange(value) {
        setCavity(value);
        rebuild({
            cavity: value
        });
    };
    var handleOutlineChange = function handleOutlineChange(value) {
        setOutline(value);
        rebuild({
            outline: value
        });
    };
    var handleShadingChange = function handleShadingChange(value) {
        setShading(value);
        rebuild({
            shading: value
        });
    };
    var handleAmbientOcclusionChange = function handleAmbientOcclusionChange(value) {
        setAmbientOcclusion(value);
        rebuild({
            ambientOcclusion: value
        });
    };
    var handleAmbientOcclusionBlurChange = function handleAmbientOcclusionBlurChange(value) {
        setAmbientOcclusionBlur(value);
        rebuild({
            ambientOcclusionBlur: value
        });
    };
    var handleAmbientOcclusionCombineWithLightChange = function handleAmbientOcclusionCombineWithLightChange(value) {
        setAmbientOcclusionCombineWithLight(value);
        rebuild({
            ambientOcclusionCombineWithLight: value
        });
    };
    var handleAmbientOcclusionIntensityChange = function handleAmbientOcclusionIntensityChange(value) {
        setAmbientOcclusionIntensity(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        applyAmbientOcclusionIntensity(scene.filters, value);
        context.paint();
    };
    var handleRidgeChange = function handleRidgeChange(value) {
        setRidge(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        applyCavity(scene.filters, value, valley);
        context.paint();
    };
    var handleValleyChange = function handleValleyChange(value) {
        setValley(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        applyCavity(scene.filters, ridge, value);
        context.paint();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            refContext.current = context;
            init(context, assets, refScene);
        },
        assets: {
            glb: {
                helmet: _assets_mesh_helmet_glb__rspack_import_5,
                suzanne: _assets_mesh_suzanne_low_glb__rspack_import_6
            },
            image: {
                posX: _assets_cubemap_sky_contrast_posX_webp__rspack_import_7,
                posY: _assets_cubemap_sky_contrast_posY_webp__rspack_import_8,
                posZ: _assets_cubemap_sky_contrast_posZ_webp__rspack_import_9,
                negX: _assets_cubemap_sky_contrast_negX_webp__rspack_import_10,
                negY: _assets_cubemap_sky_contrast_negY_webp__rspack_import_11,
                negZ: _assets_cubemap_sky_contrast_negZ_webp__rspack_import_12
            }
        },
        controller: {
            inertiaOrbit: 1000
        },
        gizmo: true,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
            display: "flex",
            flexDirection: "column",
            gap: "S",
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "S",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                            value: mode,
                            onChange: handleModeChange,
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    children: "skybox texture"
                                }, "skybox", false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                                    lineNumber: 323,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    children: "skybox color"
                                }, "color", false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                                    lineNumber: 324,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 322,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "skyboxStrength",
                            value: strength,
                            onChange: handleStrengthChange
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 326,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "skyboxExponent",
                            value: exponent,
                            onChange: handleExponentChange
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 327,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                    lineNumber: 321,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "S",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: shading,
                            onChange: handleShadingChange,
                            children: "Shading"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 330,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: cavity,
                            onChange: handleCavityChange,
                            children: "Cavity"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 333,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "Ridge",
                            value: ridge,
                            onChange: handleRidgeChange,
                            enabled: cavity
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 336,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "Valley",
                            value: valley,
                            onChange: handleValleyChange,
                            enabled: cavity
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 337,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: outline,
                            onChange: handleOutlineChange,
                            enabled: cavity,
                            children: "Outline"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 338,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                    lineNumber: 329,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "S",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: ambientOcclusion,
                            onChange: handleAmbientOcclusionChange,
                            children: "Ambient Occlusion"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 343,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "Intensity",
                            value: ambientOcclusionIntensity,
                            onChange: handleAmbientOcclusionIntensityChange,
                            enabled: ambientOcclusion
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 346,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: ambientOcclusionBlur,
                            onChange: handleAmbientOcclusionBlurChange,
                            enabled: ambientOcclusion,
                            children: "Blur"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 352,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: ambientOcclusionCombineWithLight,
                            onChange: handleAmbientOcclusionCombineWithLightChange,
                            enabled: ambientOcclusion && shading,
                            children: "Combine with light"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                            lineNumber: 358,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
                    lineNumber: 342,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
            lineNumber: 320,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/_lighting/lighting.demo.tsx",
        lineNumber: 302,
        columnNumber: 9
    }, this);
}
// #begin rebuildFilters()
/**
 * Replace the filters and their painters, because `shading`, `cavity` and `ambientOcclusion`
 * can only be set in the constructor.
 * The previous ones, if any, are deleted.
 */ function rebuildFilters(context, scene, settings) {
    var _scene_filters;
    var deferred = scene.deferred, skybox = scene.skybox, light = scene.light, shadow = scene.shadow, state = scene.state;
    // The painters do not own the filters, so we delete both.
    state.removeAll();
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.values((_scene_filters = scene.filters) !== null && _scene_filters !== void 0 ? _scene_filters : {})[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var filter = _step.value;
            filter.delete();
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var shadowOptions = {
        camera: shadow.camera,
        texture: shadow.texture
    };
    var cavity = settings.cavity ? {
        ridge: settings.ridge,
        valley: settings.valley,
        outline: settings.outline
    } : undefined;
    var ambientOcclusion = settings.ambientOcclusion ? {
        intensity: settings.ambientOcclusionIntensity,
        blur: settings.ambientOcclusionBlur,
        combineWithLight: settings.ambientOcclusionCombineWithLight
    } : undefined;
    var filters = {
        skybox: new _tolokoban_tgd__rspack_import_1.TgdFilterDeferredShading(context, {
            textureNormals: deferred.textureNormals,
            textureDepth: deferred.textureDepth,
            textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
            shading: settings.shading,
            skyboxTexture: skybox,
            skyboxStrength: settings.strength,
            skyboxExponent: settings.exponent,
            light: light,
            shadow: shadowOptions,
            cavity: cavity,
            ambientOcclusion: ambientOcclusion
        }),
        // A 1×1 cube texture is created from this color.
        color: new _tolokoban_tgd__rspack_import_1.TgdFilterDeferredShading(context, {
            textureNormals: deferred.textureNormals,
            textureDepth: deferred.textureDepth,
            textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
            shading: settings.shading,
            skyboxTexture: "#7af",
            skyboxStrength: settings.strength,
            skyboxExponent: settings.exponent,
            light: light,
            shadow: shadowOptions,
            cavity: cavity,
            ambientOcclusion: ambientOcclusion
        })
    };
    var painters = {
        skybox: makePainterFilter(context, deferred, filters.skybox),
        color: makePainterFilter(context, deferred, filters.color)
    };
    applyMode(painters, settings.mode);
    state.add(painters.skybox, painters.color);
    return {
        filters: filters,
        painters: painters
    };
}
// #end
// #begin makePainterFilter()
/**
 * The albedo is the input texture of the filter.
 */ function makePainterFilter(context, deferred, filter) {
    return new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
        texture: deferred.textureAlbedo,
        filters: [
            filter
        ],
        flipY: true
    });
}
// #end
// #begin makeShadowCamera()
/**
 * The light is at the top left of the initial camera,
 * at a distance of 8 from it, and looks at the camera's target.
 */ function makeShadowCamera(context) {
    var transfo = context.camera.transfo;
    var target = new _tolokoban_tgd__rspack_import_1.TgdVec3(transfo.position);
    var offset = new _tolokoban_tgd__rspack_import_1.TgdVec3(transfo.axisY).subtract(transfo.axisX).normalize().scale(8);
    var position = new _tolokoban_tgd__rspack_import_1.TgdVec3(transfo.actualPosition).add(offset);
    var distance = new _tolokoban_tgd__rspack_import_1.TgdVec3(position).subtract(target).size;
    var light = new _tolokoban_tgd__rspack_import_1.TgdCameraOrthographic({
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            distance: 0,
            position: position
        }),
        // Half of the height of the visible area.
        spaceHeight: 3,
        near: Math.max(0.1, distance - 5),
        far: distance + 5
    });
    light.transfo.lookAt(target);
    // Square shadow texture.
    light.screenWidth = 1;
    light.screenHeight = 1;
    return light;
}
// #end
// #begin applyMode()
function applyMode(painters, mode) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.keys(painters)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var key = _step.value;
            painters[key].active = key === mode;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
}
// #end
// #begin applyStrength()
function applyStrength(filters, strength) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.values(filters)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var filter = _step.value;
            filter.skyboxStrength = strength;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
}
// #end
// #begin applyExponent()
function applyExponent(filters, exponent) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.values(filters)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var filter = _step.value;
            filter.skyboxExponent = exponent;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
}
// #end
// #begin applyCavity()
function applyCavity(filters, ridge, valley) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.values(filters)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var filter = _step.value;
            filter.cavityRidge = ridge;
            filter.cavityValley = valley;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
}
// #end
// #begin applyAmbientOcclusionIntensity()
function applyAmbientOcclusionIntensity(filters, intensity) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.values(filters)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var filter = _step.value;
            filter.ambientOcclusionIntensity = intensity;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
} // #end


},
96750(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoCode)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_ui__rspack_import_1 = __webpack_require__(62430);
/* import */ var react__rspack_import_2 = __webpack_require__(96540);
/* import */ var react__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_2);
/* import */ var _CodeViewer__rspack_import_3 = __webpack_require__(16391);
/* import */ var _DemoCode_module_css__rspack_import_4 = __webpack_require__(82947);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}





/**
 * Must match the small screen breakpoint of `ArticleLayout.module.css`.
 */ var SMALL_SCREEN = "(width <= 640px)";
/**
 * Right half of a demo: the code viewer.
 * On small screens, the code is collapsed by default to keep the demo
 * visible without scrolling.
 */ function DemoCode(param) {
    var focus = param.focus, full = param.full;
    var small = useMediaQuery(SMALL_SCREEN);
    var _React_useState = _sliced_to_array(react__rspack_import_2_default().useState(function() {
        return !matches(SMALL_SCREEN);
    }), 2), expanded = _React_useState[0], setExpanded = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_2_default().useState(false), 2), showFull = _React_useState1[0], setShowFull = _React_useState1[1];
    var visible = expanded || !small;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "half-right ".concat(_DemoCode_module_css__rspack_import_4["default"].DemoCode),
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _DemoCode_module_css__rspack_import_4["default"].buttons,
                children: [
                    small && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_1.ViewButton, {
                        variant: "elevated",
                        onClick: function onClick() {
                            return setExpanded(!expanded);
                        },
                        children: expanded ? "Hide code" : "Show code"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/DemoCode/DemoCode.tsx",
                        lineNumber: 32,
                        columnNumber: 6
                    }, this),
                    visible && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_1.ViewButton, {
                        variant: "elevated",
                        onClick: function onClick() {
                            return setShowFull(!showFull);
                        },
                        children: showFull ? "Show code details" : "Show full code"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/DemoCode/DemoCode.tsx",
                        lineNumber: 37,
                        columnNumber: 6
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/DemoCode/DemoCode.tsx",
                lineNumber: 30,
                columnNumber: 4
            }, this),
            visible && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_CodeViewer__rspack_import_3["default"], {
                language: "tsx",
                value: showFull ? full : focus
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/DemoCode/DemoCode.tsx",
                lineNumber: 42,
                columnNumber: 16
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/DemoCode/DemoCode.tsx",
        lineNumber: 29,
        columnNumber: 3
    }, this);
}
function matches(query) {
    return typeof window !== "undefined" && window.matchMedia(query).matches;
}
function useMediaQuery(query) {
    return react__rspack_import_2_default().useSyncExternalStore(function(onChange) {
        var media = window.matchMedia(query);
        media.addEventListener("change", onChange);
        return function() {
            return media.removeEventListener("change", onChange);
        };
    }, function() {
        return matches(query);
    });
}


},
94290(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport safe */ _DemoCode__rspack_import_0["default"])
});
/* import */ var _DemoCode__rspack_import_0 = __webpack_require__(96750);



},
2186(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _lighting__rspack_import_1 = __webpack_require__(39232);
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}



function _createMdxContent(props) {
    var _components = _object_spread({
        a: "a",
        code: "code",
        h1: "h1",
        hr: "hr",
        li: "li",
        p: "p",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdFilterDeferredShading.html",
                    children: "TgdFilterDeferredShading"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Physically based lighting computed in screen space from the textures of a\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/deferred-shading",
                        children: "TgdPainterDeferredShading"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 6,
                        columnNumber: 1
                    }, this),
                    ".\nThe main texture of the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterFilter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 7,
                        columnNumber: 25
                    }, this),
                    " is ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureAlbedo"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 7,
                        columnNumber: 47
                    }, this),
                    ", and the filter reads the normals, the depth,\nthe metallic, the roughness, the specular and the baked ambient occlusion from the other textures."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_lighting__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The light comes from two sources:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "light"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 14,
                                columnNumber: 3
                            }, this),
                            ": a directional ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "TgdLight"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 14,
                                columnNumber: 26
                            }, this),
                            ". Its ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "direction"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 14,
                                columnNumber: 42
                            }, this),
                            " is in world space, and the alpha of its ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "color"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 14,
                                columnNumber: 94
                            }, this),
                            " is the intensity."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 14,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "skyboxTexture"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 15,
                                columnNumber: 3
                            }, this),
                            ": a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "TgdTextureCube"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 15,
                                columnNumber: 22
                            }, this),
                            " used for the reflections on metallic surfaces (blurrier with a higher roughness)\nand for the global illumination. If you give a color instead, a cube texture of 1×1 pixels is created with this color.\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "skyboxTransfo"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 17,
                                columnNumber: 3
                            }, this),
                            " orients the skybox.\nThe light coming from the skybox is ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "skyboxStrength * pow(skyboxTexture.rgb, skyboxExponent)"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 18,
                                columnNumber: 39
                            }, this),
                            "\n(defaults: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "skyboxStrength = 1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 19,
                                columnNumber: 14
                            }, this),
                            " and ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "skyboxExponent = 2.2"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                                lineNumber: 19,
                                columnNumber: 39
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "If ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavity"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 21,
                        columnNumber: 4
                    }, this),
                    " is defined, the ridges are lightened and the valleys darkened, like the screen space cavity\nof Blender's viewport in \"Solid\" shading. The curvature is computed from the normals of the neighbour pixels.\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavityRidge"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 23,
                        columnNumber: 1
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavityValley"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 23,
                        columnNumber: 19
                    }, this),
                    " (default: 1) set the strength of each side and can be changed at any time.\nSet them to 0 to disable the effect.\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "outline"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 25,
                        columnNumber: 1
                    }, this),
                    " (default: ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "true"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 25,
                        columnNumber: 21
                    }, this),
                    ") keeps the dark contour that the curvature finds on each silhouette,\nin front of other objects and in front of nothing (where nothing has been painted, the filter outputs a transparent black\nthat darkens what is behind it). Set it to ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "false"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 27,
                        columnNumber: 44
                    }, this),
                    " to remove this contour: the curvature is then ignored where the depth\njumps between two neighbour pixels."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Set ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "shading: false"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 30,
                        columnNumber: 5
                    }, this),
                    " to skip the lighting: the albedo is used as is, but ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavity"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 30,
                        columnNumber: 74
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "shadow"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 30,
                        columnNumber: 87
                    }, this),
                    " are still applied."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 30,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The three textures are optional. A missing one is replaced by a constant: a normal facing the camera\n(every pixel is considered painted), a depth of 0.5, and the default material\n(metallic 0, roughness 0.5, specular 0.5, baked AO 1).\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavity"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 35,
                        columnNumber: 1
                    }, this),
                    " needs ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureNormals"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                        lineNumber: 35,
                        columnNumber: 16
                    }, this),
                    ": without it, the cavity is disabled and an error is printed in the console."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 32,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The specular parameter sets the reflectance of non metallic surfaces: 0.5 gives the usual 4%."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 37,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Where nothing has been painted, the filter outputs a transparent black. The demo uses an alpha blending\nto see the skybox behind the meshes."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 39,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "On the box, metallic grows from left to right, and roughness from top to bottom."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 42,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 44,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter/deferred-shading",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                    lineNumber: 46,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
                lineNumber: 46,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/lighting/page.mdx"
    }, this) : _createMdxContent(props);
}


},
28453(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  MDXProvider: () => (MDXProvider),
  useMDXComponents: () => (useMDXComponents)
});
/* import */ var react__rspack_import_0 = __webpack_require__(96540);
/**
 * @import {MDXComponents} from 'mdx/types.js'
 * @import {Component, ReactElement, ReactNode} from 'react'
 */

/**
 * @callback MergeComponents
 *   Custom merge function.
 * @param {Readonly<MDXComponents>} currentComponents
 *   Current components from the context.
 * @returns {MDXComponents}
 *   Additional components.
 *
 * @typedef Props
 *   Configuration for `MDXProvider`.
 * @property {ReactNode | null | undefined} [children]
 *   Children (optional).
 * @property {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @property {boolean | null | undefined} [disableParentContext=false]
 *   Turn off outer component context (default: `false`).
 */



/** @type {Readonly<MDXComponents>} */
const emptyComponents = {}

const MDXContext = react__rspack_import_0.createContext(emptyComponents)

/**
 * Get current components from the MDX Context.
 *
 * @param {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @returns {MDXComponents}
 *   Current components.
 */
function useMDXComponents(components) {
  const contextComponents = react__rspack_import_0.useContext(MDXContext)

  // Memoize to avoid unnecessary top-level context changes
  return react__rspack_import_0.useMemo(
    function () {
      // Custom merge via a function prop
      if (typeof components === 'function') {
        return components(contextComponents)
      }

      return {...contextComponents, ...components}
    },
    [contextComponents, components]
  )
}

/**
 * Provider for MDX context.
 *
 * @param {Readonly<Props>} properties
 *   Properties.
 * @returns {ReactElement}
 *   Element.
 * @satisfies {Component}
 */
function MDXProvider(properties) {
  /** @type {Readonly<MDXComponents>} */
  let allComponents

  if (properties.disableParentContext) {
    allComponents =
      typeof properties.components === 'function'
        ? properties.components(emptyComponents)
        : properties.components || emptyComponents
  } else {
    allComponents = useMDXComponents(properties.components)
  }

  return react__rspack_import_0.createElement(
    MDXContext.Provider,
    {value: allComponents},
    properties.children
  )
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9kZWZlcnJlZC1zaGFkaW5nX2xpZ2h0aW5nX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Dby1iYjBhNjMuYjQ2MWQ3OWMxMWQ3YjgwMC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9kZWZlcnJlZC1zaGFkaW5nL2xpZ2h0aW5nL19saWdodGluZy9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZGVmZXJyZWQtc2hhZGluZy9saWdodGluZy9fbGlnaHRpbmcvbGlnaHRpbmcuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZGVmZXJyZWQtc2hhZGluZy9saWdodGluZy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbGlnaHRpbmcuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCIgICAgLy8gTWV0YWxsaWMgZ3Jvd3MgZnJvbSBsZWZ0IHRvIHJpZ2h0LCBhbmQgcm91Z2huZXNzIGZyb20gdG9wIHRvIGJvdHRvbS5cXG4gICAgY29uc3QgYm94OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCgpLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDAsIDBdLCBkaXN0YW5jZTogMiB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMSwgMC43LCAwLjIsIDFdIH0pLFxcbiAgICAgICAgdGV4dHVyZXM6IHtcXG4gICAgICAgICAgICBtZXRhbGxpYzogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGxvYWQ6IHRnZENhbnZhc0NyZWF0ZUdyYWRpZW50SG9yaXpvbnRhbCg2NCwgW1xcXCIjMDAwXFxcIiwgXFxcIiNmZmZcXFwiXSksXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgcm91Z2huZXNzOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCg2NCwgW1xcXCIjMDAwXFxcIiwgXFxcIiNmZmZcXFwiXSksXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICB9LFxcbiAgICB9XFxuICAgIC8vIE9yYml0cyBvbiB0aGUgb3RoZXIgc2lkZSBvZiB0aGUgaGVsbWV0LCBpbiB0aGUgb3Bwb3NpdGUgZGlyZWN0aW9uLlxcbiAgICAvLyBXaXRob3V0IHRleHR1cmVzLCBtZXRhbGxpYyBpcyAwIGFuZCByb3VnaG5lc3MgaXMgMC41LlxcbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSkub3JiaXRBcm91bmRZKE1hdGguUEkpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjYsIDAuMSwgMC4zLCAxXSB9KSxcXG4gICAgfVxcbiAgICAvLyBnbFRGIHN0b3JlcyBtZXRhbGxpYyBpbiBCTFVFIGFuZCByb3VnaG5lc3MgaW4gR1JFRU4uXFxuICAgIGNvbnN0IHsgaGVsbWV0OiBhc3NldCB9ID0gYXNzZXRzLmdsYlxcbiAgICBjb25zdCBnbHRmTWF0ZXJpYWwgPSBhc3NldC5nZXRNYXRlcmlhbCgwKVxcbiAgICBjb25zdCBpbmRleEJhc2VDb2xvciA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8uYmFzZUNvbG9yVGV4dHVyZT8uaW5kZXggPz8gMFxcbiAgICBjb25zdCBpbmRleE1ldGFsbGljUm91Z2huZXNzID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzPy5tZXRhbGxpY1JvdWdobmVzc1RleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhPY2NsdXNpb24gPSBnbHRmTWF0ZXJpYWwub2NjbHVzaW9uVGV4dHVyZT8uaW5kZXggPz8gMFxcbiAgICBjb25zdCBpbmRleE5vcm1hbHMgPSBnbHRmTWF0ZXJpYWwubm9ybWFsVGV4dHVyZT8uaW5kZXggPz8gMFxcbiAgICAvLyBUaGUgZW1pc3Npb24gdGV4dHVyZSBpcyBvcHRpb25hbCBpbiBnbFRGLlxcbiAgICBjb25zdCBpbmRleEVtaXNzaW9uID0gZ2x0Zk1hdGVyaWFsLmVtaXNzaXZlVGV4dHVyZT8uaW5kZXhcXG4gICAgY29uc3QgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzID0gYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4TWV0YWxsaWNSb3VnaG5lc3MpXFxuICAgIGNvbnN0IGhlbG1ldDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBhc3NldC5tYWtlR2VvbWV0cnkoKSxcXG4gICAgICAgIHRyYW5zZm86IGFzc2V0LmNyZWF0ZVRyYW5zZm9Gcm9tTm9kZShhc3NldC5nZXROb2RlKDApKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoe1xcbiAgICAgICAgICAgIHRleHR1cmU6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEJhc2VDb2xvciksXFxuICAgICAgICB9KSxcXG4gICAgICAgIHRleHR1cmVzOiB7XFxuICAgICAgICAgICAgbm9ybWFsczogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4Tm9ybWFscyksXFxuICAgICAgICAgICAgbWV0YWxsaWM6IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyxcXG4gICAgICAgICAgICBtZXRhbGxpY0NoYW5uZWw6IFxcXCJiXFxcIixcXG4gICAgICAgICAgICByb3VnaG5lc3M6IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyxcXG4gICAgICAgICAgICByb3VnaG5lc3NDaGFubmVsOiBcXFwiZ1xcXCIsXFxuICAgICAgICAgICAgYmFrZWRBTzogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4T2NjbHVzaW9uKSxcXG4gICAgICAgICAgICBiYWtlZEFPQ2hhbm5lbDogXFxcInJcXFwiLFxcbiAgICAgICAgICAgIGVtaXNzaW9uOiBpbmRleEVtaXNzaW9uID09PSB1bmRlZmluZWQgPyB1bmRlZmluZWQgOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhFbWlzc2lvbiksXFxuICAgICAgICB9LFxcbiAgICB9XFxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXM6IFtib3gsIHN1emFubmUsIGhlbG1ldF0gfSlcXG4gICAgY29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcXG4gICAgICAgIGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXFxuICAgICAgICBpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5wb3NZLFxcbiAgICAgICAgaW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UucG9zWixcXG4gICAgICAgIGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXFxuICAgICAgICBpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5uZWdZLFxcbiAgICAgICAgaW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UubmVnWixcXG4gICAgfSlcXG4gICAgLy8gVGhlIHNoYWRvdyBjYW1lcmEgZGVwZW5kcyBvbiB0aGUgaW5pdGlhbCBwb3NpdGlvbiBvZiB0aGUgbWFpbiBjYW1lcmEuXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgNClcXG4gICAgY29uc3Qgc2hhZG93ID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xcbiAgICAgICAgY2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKGNvbnRleHQpLFxcbiAgICAgICAgbWVzaGVzOiBbYm94LCBzdXphbm5lLCBoZWxtZXRdLFxcbiAgICB9KVxcbiAgICAvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cXG4gICAgY29uc3QgW2x4LCBseSwgbHpdID0gc2hhZG93LmNhbWVyYS50cmFuc2ZvLmF4aXNaXFxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAwLjksIDAuOCwgMV0sIGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pXFxuICAgIC8vIE5vdGhpbmcgaXMgcGFpbnRlZCAoYWxwaGEgPSAwKSB3aGVyZSB0aGVyZSBpcyBubyBtZXNoLlxcbiAgICBjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgZGVwdGg6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICBibGVuZDogXFxcImFscGhhXFxcIixcXG4gICAgfSlcXG4gICAgY29uc3QgYmFzZTogU2NlbmVCYXNlID0geyBkZWZlcnJlZCwgc2t5Ym94LCBsaWdodCwgc2hhZG93LCBzdGF0ZSB9XFxuICAgIHJlZlNjZW5lLmN1cnJlbnQgPSB7IC4uLmJhc2UsIC4uLnJlYnVpbGRGaWx0ZXJzKGNvbnRleHQsIGJhc2UsIERFRkFVTFRfU0VUVElOR1MpIH1cXG4gICAgY29udGV4dC5hZGQoXFxuICAgICAgICBzaGFkb3csXFxuICAgICAgICBkZWZlcnJlZCxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHsgdGV4dHVyZTogc2t5Ym94IH0pLFxcbiAgICAgICAgc3RhdGUsXFxuICAgICAgICAoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcikgPT4ge1xcbiAgICAgICAgICAgIGJveC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMDcxKS5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjA5NClcXG4gICAgICAgICAgICBjb25zdCBzcGVlZCA9IC0wLjA2MjQ3ICogZGVsdGFcXG4gICAgICAgICAgICBzdXphbm5lLnRyYW5zZm8ub3JiaXRBcm91bmRYKHNwZWVkICogMC42Mykub3JiaXRBcm91bmRZKHNwZWVkICogMC44NClcXG4gICAgICAgIH0sXFxuICAgIClcXG4gICAgY29udGV4dC5wbGF5KClcIixcInJlYnVpbGRGaWx0ZXJzKClcIjpcIi8qKlxcbiAqIFJlcGxhY2UgdGhlIGZpbHRlcnMgYW5kIHRoZWlyIHBhaW50ZXJzLCBiZWNhdXNlIGBzaGFkaW5nYCwgYGNhdml0eWAgYW5kIGBhbWJpZW50T2NjbHVzaW9uYFxcbiAqIGNhbiBvbmx5IGJlIHNldCBpbiB0aGUgY29uc3RydWN0b3IuXFxuICogVGhlIHByZXZpb3VzIG9uZXMsIGlmIGFueSwgYXJlIGRlbGV0ZWQuXFxuICovXFxuZnVuY3Rpb24gcmVidWlsZEZpbHRlcnMoXFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXFxuICAgIHNjZW5lOiBTY2VuZUJhc2UgJiBQYXJ0aWFsPFNjZW5lRmlsdGVycz4sXFxuICAgIHNldHRpbmdzOiBTZXR0aW5ncyxcXG4pOiBTY2VuZUZpbHRlcnMge1xcbiAgICBjb25zdCB7IGRlZmVycmVkLCBza3lib3gsIGxpZ2h0LCBzaGFkb3csIHN0YXRlIH0gPSBzY2VuZVxcbiAgICAvLyBUaGUgcGFpbnRlcnMgZG8gbm90IG93biB0aGUgZmlsdGVycywgc28gd2UgZGVsZXRlIGJvdGguXFxuICAgIHN0YXRlLnJlbW92ZUFsbCgpXFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoc2NlbmUuZmlsdGVycyA/PyB7fSkpIGZpbHRlci5kZWxldGUoKVxcbiAgICBjb25zdCBzaGFkb3dPcHRpb25zID0geyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH1cXG4gICAgY29uc3QgY2F2aXR5ID0gc2V0dGluZ3MuY2F2aXR5ID8geyByaWRnZTogc2V0dGluZ3MucmlkZ2UsIHZhbGxleTogc2V0dGluZ3MudmFsbGV5LCBvdXRsaW5lOiBzZXR0aW5ncy5vdXRsaW5lIH0gOiB1bmRlZmluZWRcXG4gICAgY29uc3QgYW1iaWVudE9jY2x1c2lvbiA9IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25cXG4gICAgICAgID8ge1xcbiAgICAgICAgICAgICAgaW50ZW5zaXR5OiBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LFxcbiAgICAgICAgICAgICAgYmx1cjogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkJsdXIsXFxuICAgICAgICAgICAgICBjb21iaW5lV2l0aExpZ2h0OiBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCxcXG4gICAgICAgICAgfVxcbiAgICAgICAgOiB1bmRlZmluZWRcXG4gICAgY29uc3QgZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4gPSB7XFxuICAgICAgICBza3lib3g6IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcbiAgICAgICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcXG4gICAgICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG4gICAgICAgICAgICB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86IGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcXG4gICAgICAgICAgICBzaGFkaW5nOiBzZXR0aW5ncy5zaGFkaW5nLFxcbiAgICAgICAgICAgIHNreWJveFRleHR1cmU6IHNreWJveCxcXG4gICAgICAgICAgICBza3lib3hTdHJlbmd0aDogc2V0dGluZ3Muc3RyZW5ndGgsXFxuICAgICAgICAgICAgc2t5Ym94RXhwb25lbnQ6IHNldHRpbmdzLmV4cG9uZW50LFxcbiAgICAgICAgICAgIGxpZ2h0LFxcbiAgICAgICAgICAgIHNoYWRvdzogc2hhZG93T3B0aW9ucyxcXG4gICAgICAgICAgICBjYXZpdHksXFxuICAgICAgICAgICAgYW1iaWVudE9jY2x1c2lvbixcXG4gICAgICAgIH0pLFxcbiAgICAgICAgLy8gQSAxw5cxIGN1YmUgdGV4dHVyZSBpcyBjcmVhdGVkIGZyb20gdGhpcyBjb2xvci5cXG4gICAgICAgIGNvbG9yOiBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuICAgICAgICAgICAgc2hhZGluZzogc2V0dGluZ3Muc2hhZGluZyxcXG4gICAgICAgICAgICBza3lib3hUZXh0dXJlOiBcXFwiIzdhZlxcXCIsXFxuICAgICAgICAgICAgc2t5Ym94U3RyZW5ndGg6IHNldHRpbmdzLnN0cmVuZ3RoLFxcbiAgICAgICAgICAgIHNreWJveEV4cG9uZW50OiBzZXR0aW5ncy5leHBvbmVudCxcXG4gICAgICAgICAgICBsaWdodCxcXG4gICAgICAgICAgICBzaGFkb3c6IHNoYWRvd09wdGlvbnMsXFxuICAgICAgICAgICAgY2F2aXR5LFxcbiAgICAgICAgICAgIGFtYmllbnRPY2NsdXNpb24sXFxuICAgICAgICB9KSxcXG4gICAgfVxcbiAgICBjb25zdCBwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+ID0ge1xcbiAgICAgICAgc2t5Ym94OiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0LCBkZWZlcnJlZCwgZmlsdGVycy5za3lib3gpLFxcbiAgICAgICAgY29sb3I6IG1ha2VQYWludGVyRmlsdGVyKGNvbnRleHQsIGRlZmVycmVkLCBmaWx0ZXJzLmNvbG9yKSxcXG4gICAgfVxcbiAgICBhcHBseU1vZGUocGFpbnRlcnMsIHNldHRpbmdzLm1vZGUpXFxuICAgIHN0YXRlLmFkZChwYWludGVycy5za3lib3gsIHBhaW50ZXJzLmNvbG9yKVxcbiAgICByZXR1cm4geyBmaWx0ZXJzLCBwYWludGVycyB9XFxufVwiLFwibWFrZVBhaW50ZXJGaWx0ZXIoKVwiOlwiLyoqXFxuICogVGhlIGFsYmVkbyBpcyB0aGUgaW5wdXQgdGV4dHVyZSBvZiB0aGUgZmlsdGVyLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VQYWludGVyRmlsdGVyKGNvbnRleHQ6IFRnZENvbnRleHQsIGRlZmVycmVkOiBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLCBmaWx0ZXI6IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZykge1xcbiAgICByZXR1cm4gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcXG4gICAgICAgIGZpbHRlcnM6IFtmaWx0ZXJdLFxcbiAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgIH0pXFxufVwiLFwibWFrZVNoYWRvd0NhbWVyYSgpXCI6XCIvKipcXG4gKiBUaGUgbGlnaHQgaXMgYXQgdGhlIHRvcCBsZWZ0IG9mIHRoZSBpbml0aWFsIGNhbWVyYSxcXG4gKiBhdCBhIGRpc3RhbmNlIG9mIDggZnJvbSBpdCwgYW5kIGxvb2tzIGF0IHRoZSBjYW1lcmEncyB0YXJnZXQuXFxuICovXFxuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYShjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuICAgIGNvbnN0IHsgdHJhbnNmbyB9ID0gY29udGV4dC5jYW1lcmFcXG4gICAgY29uc3QgdGFyZ2V0ID0gbmV3IFRnZFZlYzModHJhbnNmby5wb3NpdGlvbilcXG4gICAgY29uc3Qgb2Zmc2V0ID0gbmV3IFRnZFZlYzModHJhbnNmby5heGlzWSkuc3VidHJhY3QodHJhbnNmby5heGlzWCkubm9ybWFsaXplKCkuc2NhbGUoOClcXG4gICAgY29uc3QgcG9zaXRpb24gPSBuZXcgVGdkVmVjMyh0cmFuc2ZvLmFjdHVhbFBvc2l0aW9uKS5hZGQob2Zmc2V0KVxcbiAgICBjb25zdCBkaXN0YW5jZSA9IG5ldyBUZ2RWZWMzKHBvc2l0aW9uKS5zdWJ0cmFjdCh0YXJnZXQpLnNpemVcXG4gICAgY29uc3QgbGlnaHQgPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHtcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAsIHBvc2l0aW9uIH0pLFxcbiAgICAgICAgLy8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuICAgICAgICBzcGFjZUhlaWdodDogMyxcXG4gICAgICAgIG5lYXI6IE1hdGgubWF4KDAuMSwgZGlzdGFuY2UgLSA1KSxcXG4gICAgICAgIGZhcjogZGlzdGFuY2UgKyA1LFxcbiAgICB9KVxcbiAgICBsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXFxuICAgIC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG4gICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG4gICAgcmV0dXJuIGxpZ2h0XFxufVwiLFwiYXBwbHlNb2RlKClcIjpcImZ1bmN0aW9uIGFwcGx5TW9kZShwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+LCBtb2RlOiBNb2RlKSB7XFxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHBhaW50ZXJzKSBhcyBNb2RlW10pIHtcXG4gICAgICAgIHBhaW50ZXJzW2tleV0uYWN0aXZlID0ga2V5ID09PSBtb2RlXFxuICAgIH1cXG59XCIsXCJhcHBseVN0cmVuZ3RoKClcIjpcImZ1bmN0aW9uIGFwcGx5U3RyZW5ndGgoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIHN0cmVuZ3RoOiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xcbiAgICAgICAgZmlsdGVyLnNreWJveFN0cmVuZ3RoID0gc3RyZW5ndGhcXG4gICAgfVxcbn1cIixcImFwcGx5RXhwb25lbnQoKVwiOlwiZnVuY3Rpb24gYXBwbHlFeHBvbmVudChmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiwgZXhwb25lbnQ6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XFxuICAgICAgICBmaWx0ZXIuc2t5Ym94RXhwb25lbnQgPSBleHBvbmVudFxcbiAgICB9XFxufVwiLFwiYXBwbHlDYXZpdHkoKVwiOlwiZnVuY3Rpb24gYXBwbHlDYXZpdHkoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIHJpZGdlOiBudW1iZXIsIHZhbGxleTogbnVtYmVyKSB7XFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcXG4gICAgICAgIGZpbHRlci5jYXZpdHlSaWRnZSA9IHJpZGdlXFxuICAgICAgICBmaWx0ZXIuY2F2aXR5VmFsbGV5ID0gdmFsbGV5XFxuICAgIH1cXG59XCIsXCJhcHBseUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkoKVwiOlwiZnVuY3Rpb24gYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5KGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCBpbnRlbnNpdHk6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XFxuICAgICAgICBmaWx0ZXIuYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSA9IGludGVuc2l0eVxcbiAgICB9XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG4gICAgVGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxcbiAgICB0eXBlIFRnZENvbnRleHQsXFxuICAgIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyxcXG4gICAgVGdkR2VvbWV0cnlCb3gsXFxuICAgIFRnZExpZ2h0LFxcbiAgICBUZ2RNYXRlcmlhbEZsYXQsXFxuICAgIFRnZE1hdGVyaWFsRmxhdFRleHR1cmUsXFxuICAgIHR5cGUgVGdkTWVzaFdpdGhUZXh0dXJlcyxcXG4gICAgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyxcXG4gICAgVGdkUGFpbnRlckZpbHRlcixcXG4gICAgVGdkUGFpbnRlclNoYWRvdyxcXG4gICAgVGdkUGFpbnRlclNreWJveCxcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RUZXh0dXJlMkQsXFxuICAgIFRnZFRleHR1cmVDdWJlLFxcbiAgICBUZ2RUcmFuc2ZvLFxcbiAgICBUZ2RWZWMzLFxcbiAgICB0Z2RDYW52YXNDcmVhdGVDcmVhdGVHcmFkaWVudHZlcnRpY2FsLFxcbiAgICB0Z2RDYW52YXNDcmVhdGVHcmFkaWVudEhvcml6b250YWwsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQgeyBWaWV3SW5wdXROdW1iZXIsIFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTd2l0Y2ggfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCJcXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvaGVsbWV0LmdsYlxcXCJcXG5pbXBvcnQgU3V6YW5uZVVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUtbG93LmdsYlxcXCJcXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcXFwiXFxuaW1wb3J0IFBvc1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXFxcIlxcbmltcG9ydCBQb3NaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1oud2VicFxcXCJcXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcXFwiXFxuaW1wb3J0IE5lZ1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXFxcIlxcbmltcG9ydCBOZWdaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1oud2VicFxcXCJcXG5cXG50eXBlIE1vZGUgPSBcXFwic2t5Ym94XFxcIiB8IFxcXCJjb2xvclxcXCJcXG5cXG4vKiogV2hhdCB0aGUgdXNlciBjYW4gY2hhbmdlIGluIHRoZSBwYW5lbC4gKi9cXG5pbnRlcmZhY2UgU2V0dGluZ3Mge1xcbiAgICBtb2RlOiBNb2RlXFxuICAgIHN0cmVuZ3RoOiBudW1iZXJcXG4gICAgZXhwb25lbnQ6IG51bWJlclxcbiAgICBzaGFkaW5nOiBib29sZWFuXFxuICAgIGNhdml0eTogYm9vbGVhblxcbiAgICByaWRnZTogbnVtYmVyXFxuICAgIHZhbGxleTogbnVtYmVyXFxuICAgIG91dGxpbmU6IGJvb2xlYW5cXG4gICAgYW1iaWVudE9jY2x1c2lvbjogYm9vbGVhblxcbiAgICBhbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5OiBudW1iZXJcXG4gICAgYW1iaWVudE9jY2x1c2lvbkJsdXI6IGJvb2xlYW5cXG4gICAgYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQ6IGJvb2xlYW5cXG59XFxuXFxuY29uc3QgREVGQVVMVF9TRVRUSU5HUzogU2V0dGluZ3MgPSB7XFxuICAgIG1vZGU6IFxcXCJza3lib3hcXFwiLFxcbiAgICBzdHJlbmd0aDogMSxcXG4gICAgZXhwb25lbnQ6IDIuMixcXG4gICAgc2hhZGluZzogdHJ1ZSxcXG4gICAgY2F2aXR5OiB0cnVlLFxcbiAgICByaWRnZTogMSxcXG4gICAgdmFsbGV5OiAxLFxcbiAgICBvdXRsaW5lOiB0cnVlLFxcbiAgICBhbWJpZW50T2NjbHVzaW9uOiB0cnVlLFxcbiAgICBhbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5OiAxLFxcbiAgICBhbWJpZW50T2NjbHVzaW9uQmx1cjogdHJ1ZSxcXG4gICAgYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQ6IGZhbHNlLFxcbn1cXG5cXG4vKipcXG4gKiBFdmVyeXRoaW5nIHRoZSBmaWx0ZXJzIG5lZWQsIHNvIHdlIGNhbiByZWJ1aWxkIHRoZW0gd2hlbiBgc2hhZGluZ2AsIGBjYXZpdHlgXFxuICogb3IgYGFtYmllbnRPY2NsdXNpb25gIGNoYW5nZXMuXFxuICovXFxuaW50ZXJmYWNlIFNjZW5lQmFzZSB7XFxuICAgIGRlZmVycmVkOiBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nXFxuICAgIHNreWJveDogVGdkVGV4dHVyZUN1YmVcXG4gICAgbGlnaHQ6IFRnZExpZ2h0XFxuICAgIHNoYWRvdzogVGdkUGFpbnRlclNoYWRvd1xcbiAgICAvKiogUGFyZW50IG9mIHRoZSBmaWx0ZXIgcGFpbnRlcnMuICovXFxuICAgIHN0YXRlOiBUZ2RQYWludGVyU3RhdGVcXG59XFxuXFxuaW50ZXJmYWNlIFNjZW5lRmlsdGVycyB7XFxuICAgIGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+XFxuICAgIHBhaW50ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckZpbHRlcj5cXG59XFxuXFxudHlwZSBTY2VuZSA9IFNjZW5lQmFzZSAmIFNjZW5lRmlsdGVyc1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIHJlZlNjZW5lOiB7IGN1cnJlbnQ6IFNjZW5lIHwgbnVsbCB9KSB7XFxuICAgIC8vIE1ldGFsbGljIGdyb3dzIGZyb20gbGVmdCB0byByaWdodCwgYW5kIHJvdWdobmVzcyBmcm9tIHRvcCB0byBib3R0b20uXFxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzEsIDAuNywgMC4yLCAxXSB9KSxcXG4gICAgICAgIHRleHR1cmVzOiB7XFxuICAgICAgICAgICAgbWV0YWxsaWM6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICBsb2FkOiB0Z2RDYW52YXNDcmVhdGVHcmFkaWVudEhvcml6b250YWwoNjQsIFtcXFwiIzAwMFxcXCIsIFxcXCIjZmZmXFxcIl0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIHJvdWdobmVzczogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGxvYWQ6IHRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwoNjQsIFtcXFwiIzAwMFxcXCIsIFxcXCIjZmZmXFxcIl0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICAvLyBPcmJpdHMgb24gdGhlIG90aGVyIHNpZGUgb2YgdGhlIGhlbG1ldCwgaW4gdGhlIG9wcG9zaXRlIGRpcmVjdGlvbi5cXG4gICAgLy8gV2l0aG91dCB0ZXh0dXJlcywgbWV0YWxsaWMgaXMgMCBhbmQgcm91Z2huZXNzIGlzIDAuNS5cXG4gICAgY29uc3Qgc3V6YW5uZTogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMCwgMF0sIGRpc3RhbmNlOiAyIH0pLm9yYml0QXJvdW5kWShNYXRoLlBJKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMC42LCAwLjEsIDAuMywgMV0gfSksXFxuICAgIH1cXG4gICAgLy8gZ2xURiBzdG9yZXMgbWV0YWxsaWMgaW4gQkxVRSBhbmQgcm91Z2huZXNzIGluIEdSRUVOLlxcbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcXG4gICAgY29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMClcXG4gICAgY29uc3QgaW5kZXhCYXNlQ29sb3IgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4T2NjbHVzaW9uID0gZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhOb3JtYWxzID0gZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgLy8gVGhlIGVtaXNzaW9uIHRleHR1cmUgaXMgb3B0aW9uYWwgaW4gZ2xURi5cXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XFxuICAgIGNvbnN0IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyA9IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE1ldGFsbGljUm91Z2huZXNzKVxcbiAgICBjb25zdCBoZWxtZXQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhCYXNlQ29sb3IpLFxcbiAgICAgICAgfSksXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG5vcm1hbHM6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE5vcm1hbHMpLFxcbiAgICAgICAgICAgIG1ldGFsbGljOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcXFwiYlxcXCIsXFxuICAgICAgICAgICAgcm91Z2huZXNzOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXFxcImdcXFwiLFxcbiAgICAgICAgICAgIGJha2VkQU86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE9jY2x1c2lvbiksXFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFxcXCJyXFxcIixcXG4gICAgICAgICAgICBlbWlzc2lvbjogaW5kZXhFbWlzc2lvbiA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4RW1pc3Npb24pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzOiBbYm94LCBzdXphbm5lLCBoZWxtZXRdIH0pXFxuICAgIGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuICAgICAgICBpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxcbiAgICAgICAgaW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG4gICAgICAgIGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXFxuICAgICAgICBpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxcbiAgICAgICAgaW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG4gICAgICAgIGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXFxuICAgIH0pXFxuICAgIC8vIFRoZSBzaGFkb3cgY2FtZXJhIGRlcGVuZHMgb24gdGhlIGluaXRpYWwgcG9zaXRpb24gb2YgdGhlIG1haW4gY2FtZXJhLlxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXFxuICAgIGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcXG4gICAgICAgIGNhbWVyYTogbWFrZVNoYWRvd0NhbWVyYShjb250ZXh0KSxcXG4gICAgICAgIG1lc2hlczogW2JveCwgc3V6YW5uZSwgaGVsbWV0XSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIGxpZ2h0IGNhbWVyYSBsb29rcyB0b3dhcmQgaXRzIC1aIGF4aXMuXFxuICAgIGNvbnN0IFtseCwgbHksIGx6XSA9IHNoYWRvdy5jYW1lcmEudHJhbnNmby5heGlzWlxcbiAgICBjb25zdCBsaWdodCA9IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMC45LCAwLjgsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KVxcbiAgICAvLyBOb3RoaW5nIGlzIHBhaW50ZWQgKGFscGhhID0gMCkgd2hlcmUgdGhlcmUgaXMgbm8gbWVzaC5cXG4gICAgY29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgIGRlcHRoOiBcXFwib2ZmXFxcIixcXG4gICAgICAgIGN1bGw6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgIH0pXFxuICAgIGNvbnN0IGJhc2U6IFNjZW5lQmFzZSA9IHsgZGVmZXJyZWQsIHNreWJveCwgbGlnaHQsIHNoYWRvdywgc3RhdGUgfVxcbiAgICByZWZTY2VuZS5jdXJyZW50ID0geyAuLi5iYXNlLCAuLi5yZWJ1aWxkRmlsdGVycyhjb250ZXh0LCBiYXNlLCBERUZBVUxUX1NFVFRJTkdTKSB9XFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgc2hhZG93LFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7IHRleHR1cmU6IHNreWJveCB9KSxcXG4gICAgICAgIHN0YXRlLFxcbiAgICAgICAgKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpID0+IHtcXG4gICAgICAgICAgICBib3gudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjA3MSkub3JiaXRBcm91bmRZKGRlbHRhICogMC4wOTQpXFxuICAgICAgICAgICAgY29uc3Qgc3BlZWQgPSAtMC4wNjI0NyAqIGRlbHRhXFxuICAgICAgICAgICAgc3V6YW5uZS50cmFuc2ZvLm9yYml0QXJvdW5kWChzcGVlZCAqIDAuNjMpLm9yYml0QXJvdW5kWShzcGVlZCAqIDAuODQpXFxuICAgICAgICB9LFxcbiAgICApXFxuICAgIGNvbnRleHQucGxheSgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IHJlZlNjZW5lID0gUmVhY3QudXNlUmVmPFNjZW5lIHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgW21vZGUsIHNldE1vZGVdID0gUmVhY3QudXNlU3RhdGU8TW9kZT4oREVGQVVMVF9TRVRUSU5HUy5tb2RlKVxcbiAgICBjb25zdCBbc3RyZW5ndGgsIHNldFN0cmVuZ3RoXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1Muc3RyZW5ndGgpXFxuICAgIGNvbnN0IFtleHBvbmVudCwgc2V0RXhwb25lbnRdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5leHBvbmVudClcXG4gICAgY29uc3QgW3NoYWRpbmcsIHNldFNoYWRpbmddID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5zaGFkaW5nKVxcbiAgICBjb25zdCBbY2F2aXR5LCBzZXRDYXZpdHldID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5jYXZpdHkpXFxuICAgIGNvbnN0IFtyaWRnZSwgc2V0UmlkZ2VdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5yaWRnZSlcXG4gICAgY29uc3QgW3ZhbGxleSwgc2V0VmFsbGV5XSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MudmFsbGV5KVxcbiAgICBjb25zdCBbb3V0bGluZSwgc2V0T3V0bGluZV0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLm91dGxpbmUpXFxuICAgIGNvbnN0IFthbWJpZW50T2NjbHVzaW9uLCBzZXRBbWJpZW50T2NjbHVzaW9uXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MuYW1iaWVudE9jY2x1c2lvbilcXG4gICAgY29uc3QgW2FtYmllbnRPY2NsdXNpb25JbnRlbnNpdHksIHNldEFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHldID0gUmVhY3QudXNlU3RhdGUoXFxuICAgICAgICBERUZBVUxUX1NFVFRJTkdTLmFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHksXFxuICAgIClcXG4gICAgY29uc3QgW2FtYmllbnRPY2NsdXNpb25CbHVyLCBzZXRBbWJpZW50T2NjbHVzaW9uQmx1cl0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLmFtYmllbnRPY2NsdXNpb25CbHVyKVxcbiAgICBjb25zdCBbYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsIHNldEFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0XSA9IFJlYWN0LnVzZVN0YXRlKFxcbiAgICAgICAgREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCxcXG4gICAgKVxcbiAgICBjb25zdCBzZXR0aW5nczogU2V0dGluZ3MgPSB7XFxuICAgICAgICBtb2RlLFxcbiAgICAgICAgc3RyZW5ndGgsXFxuICAgICAgICBleHBvbmVudCxcXG4gICAgICAgIHNoYWRpbmcsXFxuICAgICAgICBjYXZpdHksXFxuICAgICAgICByaWRnZSxcXG4gICAgICAgIHZhbGxleSxcXG4gICAgICAgIG91dGxpbmUsXFxuICAgICAgICBhbWJpZW50T2NjbHVzaW9uLFxcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSxcXG4gICAgICAgIGFtYmllbnRPY2NsdXNpb25CbHVyLFxcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsXFxuICAgIH1cXG4gICAgLyoqIFNvbWUgb3B0aW9ucyBjYW4gb25seSBiZSBzZXQgaW4gdGhlIGNvbnN0cnVjdG9yIG9mIHRoZSBmaWx0ZXJzLiAqL1xcbiAgICBjb25zdCByZWJ1aWxkID0gKGNoYW5nZXM6IFBhcnRpYWw8U2V0dGluZ3M+KSA9PiB7XFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxcblxcbiAgICAgICAgT2JqZWN0LmFzc2lnbihzY2VuZSwgcmVidWlsZEZpbHRlcnMoY29udGV4dCwgc2NlbmUsIHsgLi4uc2V0dGluZ3MsIC4uLmNoYW5nZXMgfSkpXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVNb2RlQ2hhbmdlID0gKHZhbHVlOiBNb2RlKSA9PiB7XFxuICAgICAgICBzZXRNb2RlKHZhbHVlKVxcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cXG5cXG4gICAgICAgIGFwcGx5TW9kZShzY2VuZS5wYWludGVycywgdmFsdWUpXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVTdHJlbmd0aENoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBzZXRTdHJlbmd0aCh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseVN0cmVuZ3RoKHNjZW5lLmZpbHRlcnMsIHZhbHVlKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlRXhwb25lbnRDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xcbiAgICAgICAgc2V0RXhwb25lbnQodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxcblxcbiAgICAgICAgYXBwbHlFeHBvbmVudChzY2VuZS5maWx0ZXJzLCB2YWx1ZSlcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZUNhdml0eUNoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xcbiAgICAgICAgc2V0Q2F2aXR5KHZhbHVlKVxcbiAgICAgICAgcmVidWlsZCh7IGNhdml0eTogdmFsdWUgfSlcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVPdXRsaW5lQ2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XFxuICAgICAgICBzZXRPdXRsaW5lKHZhbHVlKVxcbiAgICAgICAgcmVidWlsZCh7IG91dGxpbmU6IHZhbHVlIH0pXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlU2hhZGluZ0NoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xcbiAgICAgICAgc2V0U2hhZGluZyh2YWx1ZSlcXG4gICAgICAgIHJlYnVpbGQoeyBzaGFkaW5nOiB2YWx1ZSB9KVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZUFtYmllbnRPY2NsdXNpb25DaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcXG4gICAgICAgIHNldEFtYmllbnRPY2NsdXNpb24odmFsdWUpXFxuICAgICAgICByZWJ1aWxkKHsgYW1iaWVudE9jY2x1c2lvbjogdmFsdWUgfSlcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uQmx1ckNoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xcbiAgICAgICAgc2V0QW1iaWVudE9jY2x1c2lvbkJsdXIodmFsdWUpXFxuICAgICAgICByZWJ1aWxkKHsgYW1iaWVudE9jY2x1c2lvbkJsdXI6IHZhbHVlIH0pXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlQW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHRDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcXG4gICAgICAgIHNldEFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0KHZhbHVlKVxcbiAgICAgICAgcmVidWlsZCh7IGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0OiB2YWx1ZSB9KVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHlDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xcbiAgICAgICAgc2V0QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkoc2NlbmUuZmlsdGVycywgdmFsdWUpXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVSaWRnZUNoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBzZXRSaWRnZSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseUNhdml0eShzY2VuZS5maWx0ZXJzLCB2YWx1ZSwgdmFsbGV5KVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlVmFsbGV5Q2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcXG4gICAgICAgIHNldFZhbGxleSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseUNhdml0eShzY2VuZS5maWx0ZXJzLCByaWRnZSwgdmFsdWUpXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICByZXR1cm4gKFxcbiAgICAgICAgPFZpZXdcXG4gICAgICAgICAgICBvblJlYWR5PXsoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpID0+IHtcXG4gICAgICAgICAgICAgICAgcmVmQ29udGV4dC5jdXJyZW50ID0gY29udGV4dFxcbiAgICAgICAgICAgICAgICBpbml0KGNvbnRleHQsIGFzc2V0cywgcmVmU2NlbmUpXFxuICAgICAgICAgICAgfX1cXG4gICAgICAgICAgICBhc3NldHM9e3tcXG4gICAgICAgICAgICAgICAgZ2xiOiB7IGhlbG1ldDogSGVsbWV0VVJMLCBzdXphbm5lOiBTdXphbm5lVVJMIH0sXFxuICAgICAgICAgICAgICAgIGltYWdlOiB7XFxuICAgICAgICAgICAgICAgICAgICBwb3NYOiBQb3NYLFxcbiAgICAgICAgICAgICAgICAgICAgcG9zWTogUG9zWSxcXG4gICAgICAgICAgICAgICAgICAgIHBvc1o6IFBvc1osXFxuICAgICAgICAgICAgICAgICAgICBuZWdYOiBOZWdYLFxcbiAgICAgICAgICAgICAgICAgICAgbmVnWTogTmVnWSxcXG4gICAgICAgICAgICAgICAgICAgIG5lZ1o6IE5lZ1osXFxuICAgICAgICAgICAgICAgIH0sXFxuICAgICAgICAgICAgfX1cXG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxcbiAgICAgICAgICAgIGdpem1vPlxcbiAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cXFwiZmxleFxcXCIgZmxleERpcmVjdGlvbj1cXFwiY29sdW1uXFxcIiBnYXA9XFxcIlNcXFwiPlxcbiAgICAgICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCIgZmxleFdyYXA9XFxcIndyYXBcXFwiIGdhcD1cXFwiU1xcXCI+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgdmFsdWU9e21vZGV9IG9uQ2hhbmdlPXtoYW5kbGVNb2RlQ2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwic2t5Ym94XFxcIj5za3lib3ggdGV4dHVyZTwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJjb2xvclxcXCI+c2t5Ym94IGNvbG9yPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlciBsYWJlbD1cXFwic2t5Ym94U3RyZW5ndGhcXFwiIHZhbHVlPXtzdHJlbmd0aH0gb25DaGFuZ2U9e2hhbmRsZVN0cmVuZ3RoQ2hhbmdlfSAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlciBsYWJlbD1cXFwic2t5Ym94RXhwb25lbnRcXFwiIHZhbHVlPXtleHBvbmVudH0gb25DaGFuZ2U9e2hhbmRsZUV4cG9uZW50Q2hhbmdlfSAvPlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVxcXCJmbGV4XFxcIiBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIiBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiIGZsZXhXcmFwPVxcXCJ3cmFwXFxcIiBnYXA9XFxcIlNcXFwiPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e3NoYWRpbmd9IG9uQ2hhbmdlPXtoYW5kbGVTaGFkaW5nQ2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgICAgICBTaGFkaW5nXFxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17Y2F2aXR5fSBvbkNoYW5nZT17aGFuZGxlQ2F2aXR5Q2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgICAgICBDYXZpdHlcXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XFxcIlJpZGdlXFxcIiB2YWx1ZT17cmlkZ2V9IG9uQ2hhbmdlPXtoYW5kbGVSaWRnZUNoYW5nZX0gZW5hYmxlZD17Y2F2aXR5fSAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlciBsYWJlbD1cXFwiVmFsbGV5XFxcIiB2YWx1ZT17dmFsbGV5fSBvbkNoYW5nZT17aGFuZGxlVmFsbGV5Q2hhbmdlfSBlbmFibGVkPXtjYXZpdHl9IC8+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17b3V0bGluZX0gb25DaGFuZ2U9e2hhbmRsZU91dGxpbmVDaGFuZ2V9IGVuYWJsZWQ9e2Nhdml0eX0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgT3V0bGluZVxcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVxcXCJmbGV4XFxcIiBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIiBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiIGZsZXhXcmFwPVxcXCJ3cmFwXFxcIiBnYXA9XFxcIlNcXFwiPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e2FtYmllbnRPY2NsdXNpb259IG9uQ2hhbmdlPXtoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgICAgICBBbWJpZW50IE9jY2x1c2lvblxcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlclxcbiAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPVxcXCJJbnRlbnNpdHlcXFwiXFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2FtYmllbnRPY2NsdXNpb25JbnRlbnNpdHl9XFxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHlDaGFuZ2V9XFxuICAgICAgICAgICAgICAgICAgICAgICAgZW5hYmxlZD17YW1iaWVudE9jY2x1c2lvbn1cXG4gICAgICAgICAgICAgICAgICAgIC8+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaFxcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXthbWJpZW50T2NjbHVzaW9uQmx1cn1cXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlQW1iaWVudE9jY2x1c2lvbkJsdXJDaGFuZ2V9XFxuICAgICAgICAgICAgICAgICAgICAgICAgZW5hYmxlZD17YW1iaWVudE9jY2x1c2lvbn0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgQmx1clxcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2hcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17YW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHR9XFxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0Q2hhbmdlfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIGVuYWJsZWQ9e2FtYmllbnRPY2NsdXNpb24gJiYgc2hhZGluZ30+XFxuICAgICAgICAgICAgICAgICAgICAgICAgQ29tYmluZSB3aXRoIGxpZ2h0XFxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XFxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgPC9WaWV3PlxcbiAgICApXFxufVxcblxcbi8qKlxcbiAqIFJlcGxhY2UgdGhlIGZpbHRlcnMgYW5kIHRoZWlyIHBhaW50ZXJzLCBiZWNhdXNlIGBzaGFkaW5nYCwgYGNhdml0eWAgYW5kIGBhbWJpZW50T2NjbHVzaW9uYFxcbiAqIGNhbiBvbmx5IGJlIHNldCBpbiB0aGUgY29uc3RydWN0b3IuXFxuICogVGhlIHByZXZpb3VzIG9uZXMsIGlmIGFueSwgYXJlIGRlbGV0ZWQuXFxuICovXFxuZnVuY3Rpb24gcmVidWlsZEZpbHRlcnMoXFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXFxuICAgIHNjZW5lOiBTY2VuZUJhc2UgJiBQYXJ0aWFsPFNjZW5lRmlsdGVycz4sXFxuICAgIHNldHRpbmdzOiBTZXR0aW5ncyxcXG4pOiBTY2VuZUZpbHRlcnMge1xcbiAgICBjb25zdCB7IGRlZmVycmVkLCBza3lib3gsIGxpZ2h0LCBzaGFkb3csIHN0YXRlIH0gPSBzY2VuZVxcbiAgICAvLyBUaGUgcGFpbnRlcnMgZG8gbm90IG93biB0aGUgZmlsdGVycywgc28gd2UgZGVsZXRlIGJvdGguXFxuICAgIHN0YXRlLnJlbW92ZUFsbCgpXFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoc2NlbmUuZmlsdGVycyA/PyB7fSkpIGZpbHRlci5kZWxldGUoKVxcbiAgICBjb25zdCBzaGFkb3dPcHRpb25zID0geyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH1cXG4gICAgY29uc3QgY2F2aXR5ID0gc2V0dGluZ3MuY2F2aXR5ID8geyByaWRnZTogc2V0dGluZ3MucmlkZ2UsIHZhbGxleTogc2V0dGluZ3MudmFsbGV5LCBvdXRsaW5lOiBzZXR0aW5ncy5vdXRsaW5lIH0gOiB1bmRlZmluZWRcXG4gICAgY29uc3QgYW1iaWVudE9jY2x1c2lvbiA9IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25cXG4gICAgICAgID8ge1xcbiAgICAgICAgICAgICAgaW50ZW5zaXR5OiBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LFxcbiAgICAgICAgICAgICAgYmx1cjogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkJsdXIsXFxuICAgICAgICAgICAgICBjb21iaW5lV2l0aExpZ2h0OiBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCxcXG4gICAgICAgICAgfVxcbiAgICAgICAgOiB1bmRlZmluZWRcXG4gICAgY29uc3QgZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4gPSB7XFxuICAgICAgICBza3lib3g6IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcbiAgICAgICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcXG4gICAgICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG4gICAgICAgICAgICB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86IGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcXG4gICAgICAgICAgICBzaGFkaW5nOiBzZXR0aW5ncy5zaGFkaW5nLFxcbiAgICAgICAgICAgIHNreWJveFRleHR1cmU6IHNreWJveCxcXG4gICAgICAgICAgICBza3lib3hTdHJlbmd0aDogc2V0dGluZ3Muc3RyZW5ndGgsXFxuICAgICAgICAgICAgc2t5Ym94RXhwb25lbnQ6IHNldHRpbmdzLmV4cG9uZW50LFxcbiAgICAgICAgICAgIGxpZ2h0LFxcbiAgICAgICAgICAgIHNoYWRvdzogc2hhZG93T3B0aW9ucyxcXG4gICAgICAgICAgICBjYXZpdHksXFxuICAgICAgICAgICAgYW1iaWVudE9jY2x1c2lvbixcXG4gICAgICAgIH0pLFxcbiAgICAgICAgLy8gQSAxw5cxIGN1YmUgdGV4dHVyZSBpcyBjcmVhdGVkIGZyb20gdGhpcyBjb2xvci5cXG4gICAgICAgIGNvbG9yOiBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuICAgICAgICAgICAgc2hhZGluZzogc2V0dGluZ3Muc2hhZGluZyxcXG4gICAgICAgICAgICBza3lib3hUZXh0dXJlOiBcXFwiIzdhZlxcXCIsXFxuICAgICAgICAgICAgc2t5Ym94U3RyZW5ndGg6IHNldHRpbmdzLnN0cmVuZ3RoLFxcbiAgICAgICAgICAgIHNreWJveEV4cG9uZW50OiBzZXR0aW5ncy5leHBvbmVudCxcXG4gICAgICAgICAgICBsaWdodCxcXG4gICAgICAgICAgICBzaGFkb3c6IHNoYWRvd09wdGlvbnMsXFxuICAgICAgICAgICAgY2F2aXR5LFxcbiAgICAgICAgICAgIGFtYmllbnRPY2NsdXNpb24sXFxuICAgICAgICB9KSxcXG4gICAgfVxcbiAgICBjb25zdCBwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+ID0ge1xcbiAgICAgICAgc2t5Ym94OiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0LCBkZWZlcnJlZCwgZmlsdGVycy5za3lib3gpLFxcbiAgICAgICAgY29sb3I6IG1ha2VQYWludGVyRmlsdGVyKGNvbnRleHQsIGRlZmVycmVkLCBmaWx0ZXJzLmNvbG9yKSxcXG4gICAgfVxcbiAgICBhcHBseU1vZGUocGFpbnRlcnMsIHNldHRpbmdzLm1vZGUpXFxuICAgIHN0YXRlLmFkZChwYWludGVycy5za3lib3gsIHBhaW50ZXJzLmNvbG9yKVxcbiAgICByZXR1cm4geyBmaWx0ZXJzLCBwYWludGVycyB9XFxufVxcblxcbi8qKlxcbiAqIFRoZSBhbGJlZG8gaXMgdGhlIGlucHV0IHRleHR1cmUgb2YgdGhlIGZpbHRlci5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0OiBUZ2RDb250ZXh0LCBkZWZlcnJlZDogVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZywgZmlsdGVyOiBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcpIHtcXG4gICAgcmV0dXJuIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuICAgICAgICBmaWx0ZXJzOiBbZmlsdGVyXSxcXG4gICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICB9KVxcbn1cXG5cXG4vKipcXG4gKiBUaGUgbGlnaHQgaXMgYXQgdGhlIHRvcCBsZWZ0IG9mIHRoZSBpbml0aWFsIGNhbWVyYSxcXG4gKiBhdCBhIGRpc3RhbmNlIG9mIDggZnJvbSBpdCwgYW5kIGxvb2tzIGF0IHRoZSBjYW1lcmEncyB0YXJnZXQuXFxuICovXFxuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYShjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuICAgIGNvbnN0IHsgdHJhbnNmbyB9ID0gY29udGV4dC5jYW1lcmFcXG4gICAgY29uc3QgdGFyZ2V0ID0gbmV3IFRnZFZlYzModHJhbnNmby5wb3NpdGlvbilcXG4gICAgY29uc3Qgb2Zmc2V0ID0gbmV3IFRnZFZlYzModHJhbnNmby5heGlzWSkuc3VidHJhY3QodHJhbnNmby5heGlzWCkubm9ybWFsaXplKCkuc2NhbGUoOClcXG4gICAgY29uc3QgcG9zaXRpb24gPSBuZXcgVGdkVmVjMyh0cmFuc2ZvLmFjdHVhbFBvc2l0aW9uKS5hZGQob2Zmc2V0KVxcbiAgICBjb25zdCBkaXN0YW5jZSA9IG5ldyBUZ2RWZWMzKHBvc2l0aW9uKS5zdWJ0cmFjdCh0YXJnZXQpLnNpemVcXG4gICAgY29uc3QgbGlnaHQgPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHtcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAsIHBvc2l0aW9uIH0pLFxcbiAgICAgICAgLy8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuICAgICAgICBzcGFjZUhlaWdodDogMyxcXG4gICAgICAgIG5lYXI6IE1hdGgubWF4KDAuMSwgZGlzdGFuY2UgLSA1KSxcXG4gICAgICAgIGZhcjogZGlzdGFuY2UgKyA1LFxcbiAgICB9KVxcbiAgICBsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXFxuICAgIC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG4gICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG4gICAgcmV0dXJuIGxpZ2h0XFxufVxcblxcbmZ1bmN0aW9uIGFwcGx5TW9kZShwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+LCBtb2RlOiBNb2RlKSB7XFxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHBhaW50ZXJzKSBhcyBNb2RlW10pIHtcXG4gICAgICAgIHBhaW50ZXJzW2tleV0uYWN0aXZlID0ga2V5ID09PSBtb2RlXFxuICAgIH1cXG59XFxuXFxuZnVuY3Rpb24gYXBwbHlTdHJlbmd0aChmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiwgc3RyZW5ndGg6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XFxuICAgICAgICBmaWx0ZXIuc2t5Ym94U3RyZW5ndGggPSBzdHJlbmd0aFxcbiAgICB9XFxufVxcblxcbmZ1bmN0aW9uIGFwcGx5RXhwb25lbnQoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIGV4cG9uZW50OiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xcbiAgICAgICAgZmlsdGVyLnNreWJveEV4cG9uZW50ID0gZXhwb25lbnRcXG4gICAgfVxcbn1cXG5cXG5mdW5jdGlvbiBhcHBseUNhdml0eShmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiwgcmlkZ2U6IG51bWJlciwgdmFsbGV5OiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xcbiAgICAgICAgZmlsdGVyLmNhdml0eVJpZGdlID0gcmlkZ2VcXG4gICAgICAgIGZpbHRlci5jYXZpdHlWYWxsZXkgPSB2YWxsZXlcXG4gICAgfVxcbn1cXG5cXG5mdW5jdGlvbiBhcHBseUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIGludGVuc2l0eTogbnVtYmVyKSB7XFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcXG4gICAgICAgIGZpbHRlci5hbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5ID0gaW50ZW5zaXR5XFxuICAgIH1cXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG4gICAgVGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxuICAgIHR5cGUgVGdkQ29udGV4dCxcbiAgICBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXG4gICAgVGdkR2VvbWV0cnlCb3gsXG4gICAgVGdkTGlnaHQsXG4gICAgVGdkTWF0ZXJpYWxGbGF0LFxuICAgIFRnZE1hdGVyaWFsRmxhdFRleHR1cmUsXG4gICAgdHlwZSBUZ2RNZXNoV2l0aFRleHR1cmVzLFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXG4gICAgVGdkUGFpbnRlckZpbHRlcixcbiAgICBUZ2RQYWludGVyU2hhZG93LFxuICAgIFRnZFBhaW50ZXJTa3lib3gsXG4gICAgVGdkUGFpbnRlclN0YXRlLFxuICAgIFRnZFRleHR1cmUyRCxcbiAgICBUZ2RUZXh0dXJlQ3ViZSxcbiAgICBUZ2RUcmFuc2ZvLFxuICAgIFRnZFZlYzMsXG4gICAgdGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCxcbiAgICB0Z2RDYW52YXNDcmVhdGVHcmFkaWVudEhvcml6b250YWwsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgeyBWaWV3SW5wdXROdW1iZXIsIFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTd2l0Y2ggfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL2hlbG1ldC5nbGJcIlxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS1sb3cuZ2xiXCJcbmltcG9ydCBQb3NYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcIlxuaW1wb3J0IFBvc1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1kud2VicFwiXG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXCJcbmltcG9ydCBOZWdYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcIlxuaW1wb3J0IE5lZ1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1kud2VicFwiXG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXCJcblxudHlwZSBNb2RlID0gXCJza3lib3hcIiB8IFwiY29sb3JcIlxuXG4vKiogV2hhdCB0aGUgdXNlciBjYW4gY2hhbmdlIGluIHRoZSBwYW5lbC4gKi9cbmludGVyZmFjZSBTZXR0aW5ncyB7XG4gICAgbW9kZTogTW9kZVxuICAgIHN0cmVuZ3RoOiBudW1iZXJcbiAgICBleHBvbmVudDogbnVtYmVyXG4gICAgc2hhZGluZzogYm9vbGVhblxuICAgIGNhdml0eTogYm9vbGVhblxuICAgIHJpZGdlOiBudW1iZXJcbiAgICB2YWxsZXk6IG51bWJlclxuICAgIG91dGxpbmU6IGJvb2xlYW5cbiAgICBhbWJpZW50T2NjbHVzaW9uOiBib29sZWFuXG4gICAgYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eTogbnVtYmVyXG4gICAgYW1iaWVudE9jY2x1c2lvbkJsdXI6IGJvb2xlYW5cbiAgICBhbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodDogYm9vbGVhblxufVxuXG5jb25zdCBERUZBVUxUX1NFVFRJTkdTOiBTZXR0aW5ncyA9IHtcbiAgICBtb2RlOiBcInNreWJveFwiLFxuICAgIHN0cmVuZ3RoOiAxLFxuICAgIGV4cG9uZW50OiAyLjIsXG4gICAgc2hhZGluZzogdHJ1ZSxcbiAgICBjYXZpdHk6IHRydWUsXG4gICAgcmlkZ2U6IDEsXG4gICAgdmFsbGV5OiAxLFxuICAgIG91dGxpbmU6IHRydWUsXG4gICAgYW1iaWVudE9jY2x1c2lvbjogdHJ1ZSxcbiAgICBhbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5OiAxLFxuICAgIGFtYmllbnRPY2NsdXNpb25CbHVyOiB0cnVlLFxuICAgIGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0OiBmYWxzZSxcbn1cblxuLyoqXG4gKiBFdmVyeXRoaW5nIHRoZSBmaWx0ZXJzIG5lZWQsIHNvIHdlIGNhbiByZWJ1aWxkIHRoZW0gd2hlbiBgc2hhZGluZ2AsIGBjYXZpdHlgXG4gKiBvciBgYW1iaWVudE9jY2x1c2lvbmAgY2hhbmdlcy5cbiAqL1xuaW50ZXJmYWNlIFNjZW5lQmFzZSB7XG4gICAgZGVmZXJyZWQ6IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmdcbiAgICBza3lib3g6IFRnZFRleHR1cmVDdWJlXG4gICAgbGlnaHQ6IFRnZExpZ2h0XG4gICAgc2hhZG93OiBUZ2RQYWludGVyU2hhZG93XG4gICAgLyoqIFBhcmVudCBvZiB0aGUgZmlsdGVyIHBhaW50ZXJzLiAqL1xuICAgIHN0YXRlOiBUZ2RQYWludGVyU3RhdGVcbn1cblxuaW50ZXJmYWNlIFNjZW5lRmlsdGVycyB7XG4gICAgZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz5cbiAgICBwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+XG59XG5cbnR5cGUgU2NlbmUgPSBTY2VuZUJhc2UgJiBTY2VuZUZpbHRlcnNcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cywgcmVmU2NlbmU6IHsgY3VycmVudDogU2NlbmUgfCBudWxsIH0pIHtcbiAgICAvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG4gICAgLy8gTWV0YWxsaWMgZ3Jvd3MgZnJvbSBsZWZ0IHRvIHJpZ2h0LCBhbmQgcm91Z2huZXNzIGZyb20gdG9wIHRvIGJvdHRvbS5cbiAgICBjb25zdCBib3g6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDAsIDBdLCBkaXN0YW5jZTogMiB9KSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzEsIDAuNywgMC4yLCAxXSB9KSxcbiAgICAgICAgdGV4dHVyZXM6IHtcbiAgICAgICAgICAgIG1ldGFsbGljOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcbiAgICAgICAgICAgICAgICBsb2FkOiB0Z2RDYW52YXNDcmVhdGVHcmFkaWVudEhvcml6b250YWwoNjQsIFtcIiMwMDBcIiwgXCIjZmZmXCJdKSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgcm91Z2huZXNzOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcbiAgICAgICAgICAgICAgICBsb2FkOiB0Z2RDYW52YXNDcmVhdGVDcmVhdGVHcmFkaWVudHZlcnRpY2FsKDY0LCBbXCIjMDAwXCIsIFwiI2ZmZlwiXSksXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgfSxcbiAgICB9XG4gICAgLy8gT3JiaXRzIG9uIHRoZSBvdGhlciBzaWRlIG9mIHRoZSBoZWxtZXQsIGluIHRoZSBvcHBvc2l0ZSBkaXJlY3Rpb24uXG4gICAgLy8gV2l0aG91dCB0ZXh0dXJlcywgbWV0YWxsaWMgaXMgMCBhbmQgcm91Z2huZXNzIGlzIDAuNS5cbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMCwgMF0sIGRpc3RhbmNlOiAyIH0pLm9yYml0QXJvdW5kWShNYXRoLlBJKSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuNiwgMC4xLCAwLjMsIDFdIH0pLFxuICAgIH1cbiAgICAvLyBnbFRGIHN0b3JlcyBtZXRhbGxpYyBpbiBCTFVFIGFuZCByb3VnaG5lc3MgaW4gR1JFRU4uXG4gICAgY29uc3QgeyBoZWxtZXQ6IGFzc2V0IH0gPSBhc3NldHMuZ2xiXG4gICAgY29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMClcbiAgICBjb25zdCBpbmRleEJhc2VDb2xvciA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8uYmFzZUNvbG9yVGV4dHVyZT8uaW5kZXggPz8gMFxuICAgIGNvbnN0IGluZGV4TWV0YWxsaWNSb3VnaG5lc3MgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/Lm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZT8uaW5kZXggPz8gMFxuICAgIGNvbnN0IGluZGV4T2NjbHVzaW9uID0gZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDBcbiAgICBjb25zdCBpbmRleE5vcm1hbHMgPSBnbHRmTWF0ZXJpYWwubm9ybWFsVGV4dHVyZT8uaW5kZXggPz8gMFxuICAgIC8vIFRoZSBlbWlzc2lvbiB0ZXh0dXJlIGlzIG9wdGlvbmFsIGluIGdsVEYuXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XG4gICAgY29uc3QgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzID0gYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4TWV0YWxsaWNSb3VnaG5lc3MpXG4gICAgY29uc3QgaGVsbWV0OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXG4gICAgICAgIHRyYW5zZm86IGFzc2V0LmNyZWF0ZVRyYW5zZm9Gcm9tTm9kZShhc3NldC5nZXROb2RlKDApKSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcbiAgICAgICAgICAgIHRleHR1cmU6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEJhc2VDb2xvciksXG4gICAgICAgIH0pLFxuICAgICAgICB0ZXh0dXJlczoge1xuICAgICAgICAgICAgbm9ybWFsczogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4Tm9ybWFscyksXG4gICAgICAgICAgICBtZXRhbGxpYzogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcImJcIixcbiAgICAgICAgICAgIHJvdWdobmVzczogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXCJnXCIsXG4gICAgICAgICAgICBiYWtlZEFPOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhPY2NsdXNpb24pLFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFwiclwiLFxuICAgICAgICAgICAgZW1pc3Npb246IGluZGV4RW1pc3Npb24gPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEVtaXNzaW9uKSxcbiAgICAgICAgfSxcbiAgICB9XG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlczogW2JveCwgc3V6YW5uZSwgaGVsbWV0XSB9KVxuICAgIGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XG4gICAgICAgIGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXG4gICAgICAgIGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXG4gICAgICAgIGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXG4gICAgICAgIGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXG4gICAgICAgIGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXG4gICAgICAgIGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXG4gICAgfSlcbiAgICAvLyBUaGUgc2hhZG93IGNhbWVyYSBkZXBlbmRzIG9uIHRoZSBpbml0aWFsIHBvc2l0aW9uIG9mIHRoZSBtYWluIGNhbWVyYS5cbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXG4gICAgY29uc3Qgc2hhZG93ID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xuICAgICAgICBjYW1lcmE6IG1ha2VTaGFkb3dDYW1lcmEoY29udGV4dCksXG4gICAgICAgIG1lc2hlczogW2JveCwgc3V6YW5uZSwgaGVsbWV0XSxcbiAgICB9KVxuICAgIC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxuICAgIGNvbnN0IFtseCwgbHksIGx6XSA9IHNoYWRvdy5jYW1lcmEudHJhbnNmby5heGlzWlxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAwLjksIDAuOCwgMV0sIGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pXG4gICAgLy8gTm90aGluZyBpcyBwYWludGVkIChhbHBoYSA9IDApIHdoZXJlIHRoZXJlIGlzIG5vIG1lc2guXG4gICAgY29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcbiAgICAgICAgZGVwdGg6IFwib2ZmXCIsXG4gICAgICAgIGN1bGw6IFwib2ZmXCIsXG4gICAgICAgIGJsZW5kOiBcImFscGhhXCIsXG4gICAgfSlcbiAgICBjb25zdCBiYXNlOiBTY2VuZUJhc2UgPSB7IGRlZmVycmVkLCBza3lib3gsIGxpZ2h0LCBzaGFkb3csIHN0YXRlIH1cbiAgICByZWZTY2VuZS5jdXJyZW50ID0geyAuLi5iYXNlLCAuLi5yZWJ1aWxkRmlsdGVycyhjb250ZXh0LCBiYXNlLCBERUZBVUxUX1NFVFRJTkdTKSB9XG4gICAgY29udGV4dC5hZGQoXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgZGVmZXJyZWQsXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHsgdGV4dHVyZTogc2t5Ym94IH0pLFxuICAgICAgICBzdGF0ZSxcbiAgICAgICAgKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICAgICAgICAgIGJveC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMDcxKS5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjA5NClcbiAgICAgICAgICAgIGNvbnN0IHNwZWVkID0gLTAuMDYyNDcgKiBkZWx0YVxuICAgICAgICAgICAgc3V6YW5uZS50cmFuc2ZvLm9yYml0QXJvdW5kWChzcGVlZCAqIDAuNjMpLm9yYml0QXJvdW5kWShzcGVlZCAqIDAuODQpXG4gICAgICAgIH0sXG4gICAgKVxuICAgIGNvbnRleHQucGxheSgpXG4gICAgLy8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgcmVmU2NlbmUgPSBSZWFjdC51c2VSZWY8U2NlbmUgfCBudWxsPihudWxsKVxuICAgIGNvbnN0IFttb2RlLCBzZXRNb2RlXSA9IFJlYWN0LnVzZVN0YXRlPE1vZGU+KERFRkFVTFRfU0VUVElOR1MubW9kZSlcbiAgICBjb25zdCBbc3RyZW5ndGgsIHNldFN0cmVuZ3RoXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1Muc3RyZW5ndGgpXG4gICAgY29uc3QgW2V4cG9uZW50LCBzZXRFeHBvbmVudF0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLmV4cG9uZW50KVxuICAgIGNvbnN0IFtzaGFkaW5nLCBzZXRTaGFkaW5nXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1Muc2hhZGluZylcbiAgICBjb25zdCBbY2F2aXR5LCBzZXRDYXZpdHldID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5jYXZpdHkpXG4gICAgY29uc3QgW3JpZGdlLCBzZXRSaWRnZV0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLnJpZGdlKVxuICAgIGNvbnN0IFt2YWxsZXksIHNldFZhbGxleV0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLnZhbGxleSlcbiAgICBjb25zdCBbb3V0bGluZSwgc2V0T3V0bGluZV0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLm91dGxpbmUpXG4gICAgY29uc3QgW2FtYmllbnRPY2NsdXNpb24sIHNldEFtYmllbnRPY2NsdXNpb25dID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uKVxuICAgIGNvbnN0IFthbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LCBzZXRBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5XSA9IFJlYWN0LnVzZVN0YXRlKFxuICAgICAgICBERUZBVUxUX1NFVFRJTkdTLmFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHksXG4gICAgKVxuICAgIGNvbnN0IFthbWJpZW50T2NjbHVzaW9uQmx1ciwgc2V0QW1iaWVudE9jY2x1c2lvbkJsdXJdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uQmx1cilcbiAgICBjb25zdCBbYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsIHNldEFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0XSA9IFJlYWN0LnVzZVN0YXRlKFxuICAgICAgICBERUZBVUxUX1NFVFRJTkdTLmFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0LFxuICAgIClcbiAgICBjb25zdCBzZXR0aW5nczogU2V0dGluZ3MgPSB7XG4gICAgICAgIG1vZGUsXG4gICAgICAgIHN0cmVuZ3RoLFxuICAgICAgICBleHBvbmVudCxcbiAgICAgICAgc2hhZGluZyxcbiAgICAgICAgY2F2aXR5LFxuICAgICAgICByaWRnZSxcbiAgICAgICAgdmFsbGV5LFxuICAgICAgICBvdXRsaW5lLFxuICAgICAgICBhbWJpZW50T2NjbHVzaW9uLFxuICAgICAgICBhbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LFxuICAgICAgICBhbWJpZW50T2NjbHVzaW9uQmx1cixcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsXG4gICAgfVxuICAgIC8qKiBTb21lIG9wdGlvbnMgY2FuIG9ubHkgYmUgc2V0IGluIHRoZSBjb25zdHJ1Y3RvciBvZiB0aGUgZmlsdGVycy4gKi9cbiAgICBjb25zdCByZWJ1aWxkID0gKGNoYW5nZXM6IFBhcnRpYWw8U2V0dGluZ3M+KSA9PiB7XG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIE9iamVjdC5hc3NpZ24oc2NlbmUsIHJlYnVpbGRGaWx0ZXJzKGNvbnRleHQsIHNjZW5lLCB7IC4uLnNldHRpbmdzLCAuLi5jaGFuZ2VzIH0pKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlTW9kZUNoYW5nZSA9ICh2YWx1ZTogTW9kZSkgPT4ge1xuICAgICAgICBzZXRNb2RlKHZhbHVlKVxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cblxuICAgICAgICBhcHBseU1vZGUoc2NlbmUucGFpbnRlcnMsIHZhbHVlKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlU3RyZW5ndGhDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xuICAgICAgICBzZXRTdHJlbmd0aCh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlTdHJlbmd0aChzY2VuZS5maWx0ZXJzLCB2YWx1ZSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZUV4cG9uZW50Q2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcbiAgICAgICAgc2V0RXhwb25lbnQodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGFwcGx5RXhwb25lbnQoc2NlbmUuZmlsdGVycywgdmFsdWUpXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVDYXZpdHlDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcbiAgICAgICAgc2V0Q2F2aXR5KHZhbHVlKVxuICAgICAgICByZWJ1aWxkKHsgY2F2aXR5OiB2YWx1ZSB9KVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVPdXRsaW5lQ2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XG4gICAgICAgIHNldE91dGxpbmUodmFsdWUpXG4gICAgICAgIHJlYnVpbGQoeyBvdXRsaW5lOiB2YWx1ZSB9KVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVTaGFkaW5nQ2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XG4gICAgICAgIHNldFNoYWRpbmcodmFsdWUpXG4gICAgICAgIHJlYnVpbGQoeyBzaGFkaW5nOiB2YWx1ZSB9KVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XG4gICAgICAgIHNldEFtYmllbnRPY2NsdXNpb24odmFsdWUpXG4gICAgICAgIHJlYnVpbGQoeyBhbWJpZW50T2NjbHVzaW9uOiB2YWx1ZSB9KVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uQmx1ckNoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xuICAgICAgICBzZXRBbWJpZW50T2NjbHVzaW9uQmx1cih2YWx1ZSlcbiAgICAgICAgcmVidWlsZCh7IGFtYmllbnRPY2NsdXNpb25CbHVyOiB2YWx1ZSB9KVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodENoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xuICAgICAgICBzZXRBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCh2YWx1ZSlcbiAgICAgICAgcmVidWlsZCh7IGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0OiB2YWx1ZSB9KVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5Q2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcbiAgICAgICAgc2V0QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5KHNjZW5lLmZpbHRlcnMsIHZhbHVlKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlUmlkZ2VDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xuICAgICAgICBzZXRSaWRnZSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlDYXZpdHkoc2NlbmUuZmlsdGVycywgdmFsdWUsIHZhbGxleSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVZhbGxleUNoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIHNldFZhbGxleSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlDYXZpdHkoc2NlbmUuZmlsdGVycywgcmlkZ2UsIHZhbHVlKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgcmV0dXJuIChcbiAgICAgICAgPFZpZXdcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xuICAgICAgICAgICAgICAgIHJlZkNvbnRleHQuY3VycmVudCA9IGNvbnRleHRcbiAgICAgICAgICAgICAgICBpbml0KGNvbnRleHQsIGFzc2V0cywgcmVmU2NlbmUpXG4gICAgICAgICAgICB9fVxuICAgICAgICAgICAgYXNzZXRzPXt7XG4gICAgICAgICAgICAgICAgZ2xiOiB7IGhlbG1ldDogSGVsbWV0VVJMLCBzdXphbm5lOiBTdXphbm5lVVJMIH0sXG4gICAgICAgICAgICAgICAgaW1hZ2U6IHtcbiAgICAgICAgICAgICAgICAgICAgcG9zWDogUG9zWCxcbiAgICAgICAgICAgICAgICAgICAgcG9zWTogUG9zWSxcbiAgICAgICAgICAgICAgICAgICAgcG9zWjogUG9zWixcbiAgICAgICAgICAgICAgICAgICAgbmVnWDogTmVnWCxcbiAgICAgICAgICAgICAgICAgICAgbmVnWTogTmVnWSxcbiAgICAgICAgICAgICAgICAgICAgbmVnWjogTmVnWixcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XG4gICAgICAgICAgICBnaXptbz5cbiAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBmbGV4RGlyZWN0aW9uPVwiY29sdW1uXCIgZ2FwPVwiU1wiPlxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBmbGV4V3JhcD1cIndyYXBcIiBnYXA9XCJTXCI+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyB2YWx1ZT17bW9kZX0gb25DaGFuZ2U9e2hhbmRsZU1vZGVDaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJza3lib3hcIj5za3lib3ggdGV4dHVyZTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJjb2xvclwiPnNreWJveCBjb2xvcjwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVwic2t5Ym94U3RyZW5ndGhcIiB2YWx1ZT17c3RyZW5ndGh9IG9uQ2hhbmdlPXtoYW5kbGVTdHJlbmd0aENoYW5nZX0gLz5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlciBsYWJlbD1cInNreWJveEV4cG9uZW50XCIgdmFsdWU9e2V4cG9uZW50fSBvbkNoYW5nZT17aGFuZGxlRXhwb25lbnRDaGFuZ2V9IC8+XG4gICAgICAgICAgICAgICAgPC9WaWV3UGFuZWw+XG4gICAgICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVwiZmxleFwiIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCIgYWxpZ25JdGVtcz1cImNlbnRlclwiIGZsZXhXcmFwPVwid3JhcFwiIGdhcD1cIlNcIj5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e3NoYWRpbmd9IG9uQ2hhbmdlPXtoYW5kbGVTaGFkaW5nQ2hhbmdlfT5cbiAgICAgICAgICAgICAgICAgICAgICAgIFNoYWRpbmdcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17Y2F2aXR5fSBvbkNoYW5nZT17aGFuZGxlQ2F2aXR5Q2hhbmdlfT5cbiAgICAgICAgICAgICAgICAgICAgICAgIENhdml0eVxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XCJSaWRnZVwiIHZhbHVlPXtyaWRnZX0gb25DaGFuZ2U9e2hhbmRsZVJpZGdlQ2hhbmdlfSBlbmFibGVkPXtjYXZpdHl9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XCJWYWxsZXlcIiB2YWx1ZT17dmFsbGV5fSBvbkNoYW5nZT17aGFuZGxlVmFsbGV5Q2hhbmdlfSBlbmFibGVkPXtjYXZpdHl9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXtvdXRsaW5lfSBvbkNoYW5nZT17aGFuZGxlT3V0bGluZUNoYW5nZX0gZW5hYmxlZD17Y2F2aXR5fT5cbiAgICAgICAgICAgICAgICAgICAgICAgIE91dGxpbmVcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBmbGV4V3JhcD1cIndyYXBcIiBnYXA9XCJTXCI+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXthbWJpZW50T2NjbHVzaW9ufSBvbkNoYW5nZT17aGFuZGxlQW1iaWVudE9jY2x1c2lvbkNoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgICAgICBBbWJpZW50IE9jY2x1c2lvblxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPVwiSW50ZW5zaXR5XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXthbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5fVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHlDaGFuZ2V9XG4gICAgICAgICAgICAgICAgICAgICAgICBlbmFibGVkPXthbWJpZW50T2NjbHVzaW9ufVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2FtYmllbnRPY2NsdXNpb25CbHVyfVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUFtYmllbnRPY2NsdXNpb25CbHVyQ2hhbmdlfVxuICAgICAgICAgICAgICAgICAgICAgICAgZW5hYmxlZD17YW1iaWVudE9jY2x1c2lvbn0+XG4gICAgICAgICAgICAgICAgICAgICAgICBCbHVyXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2hcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXthbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodENoYW5nZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGVuYWJsZWQ9e2FtYmllbnRPY2NsdXNpb24gJiYgc2hhZGluZ30+XG4gICAgICAgICAgICAgICAgICAgICAgICBDb21iaW5lIHdpdGggbGlnaHRcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XG4gICAgICAgIDwvVmlldz5cbiAgICApXG59XG5cbi8vICNiZWdpbiByZWJ1aWxkRmlsdGVycygpXG4vKipcbiAqIFJlcGxhY2UgdGhlIGZpbHRlcnMgYW5kIHRoZWlyIHBhaW50ZXJzLCBiZWNhdXNlIGBzaGFkaW5nYCwgYGNhdml0eWAgYW5kIGBhbWJpZW50T2NjbHVzaW9uYFxuICogY2FuIG9ubHkgYmUgc2V0IGluIHRoZSBjb25zdHJ1Y3Rvci5cbiAqIFRoZSBwcmV2aW91cyBvbmVzLCBpZiBhbnksIGFyZSBkZWxldGVkLlxuICovXG5mdW5jdGlvbiByZWJ1aWxkRmlsdGVycyhcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxuICAgIHNjZW5lOiBTY2VuZUJhc2UgJiBQYXJ0aWFsPFNjZW5lRmlsdGVycz4sXG4gICAgc2V0dGluZ3M6IFNldHRpbmdzLFxuKTogU2NlbmVGaWx0ZXJzIHtcbiAgICBjb25zdCB7IGRlZmVycmVkLCBza3lib3gsIGxpZ2h0LCBzaGFkb3csIHN0YXRlIH0gPSBzY2VuZVxuICAgIC8vIFRoZSBwYWludGVycyBkbyBub3Qgb3duIHRoZSBmaWx0ZXJzLCBzbyB3ZSBkZWxldGUgYm90aC5cbiAgICBzdGF0ZS5yZW1vdmVBbGwoKVxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoc2NlbmUuZmlsdGVycyA/PyB7fSkpIGZpbHRlci5kZWxldGUoKVxuICAgIGNvbnN0IHNoYWRvd09wdGlvbnMgPSB7IGNhbWVyYTogc2hhZG93LmNhbWVyYSwgdGV4dHVyZTogc2hhZG93LnRleHR1cmUgfVxuICAgIGNvbnN0IGNhdml0eSA9IHNldHRpbmdzLmNhdml0eSA/IHsgcmlkZ2U6IHNldHRpbmdzLnJpZGdlLCB2YWxsZXk6IHNldHRpbmdzLnZhbGxleSwgb3V0bGluZTogc2V0dGluZ3Mub3V0bGluZSB9IDogdW5kZWZpbmVkXG4gICAgY29uc3QgYW1iaWVudE9jY2x1c2lvbiA9IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25cbiAgICAgICAgPyB7XG4gICAgICAgICAgICAgIGludGVuc2l0eTogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSxcbiAgICAgICAgICAgICAgYmx1cjogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkJsdXIsXG4gICAgICAgICAgICAgIGNvbWJpbmVXaXRoTGlnaHQ6IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0LFxuICAgICAgICAgIH1cbiAgICAgICAgOiB1bmRlZmluZWRcbiAgICBjb25zdCBmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiA9IHtcbiAgICAgICAgc2t5Ym94OiBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcbiAgICAgICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcbiAgICAgICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxuICAgICAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXG4gICAgICAgICAgICBzaGFkaW5nOiBzZXR0aW5ncy5zaGFkaW5nLFxuICAgICAgICAgICAgc2t5Ym94VGV4dHVyZTogc2t5Ym94LFxuICAgICAgICAgICAgc2t5Ym94U3RyZW5ndGg6IHNldHRpbmdzLnN0cmVuZ3RoLFxuICAgICAgICAgICAgc2t5Ym94RXhwb25lbnQ6IHNldHRpbmdzLmV4cG9uZW50LFxuICAgICAgICAgICAgbGlnaHQsXG4gICAgICAgICAgICBzaGFkb3c6IHNoYWRvd09wdGlvbnMsXG4gICAgICAgICAgICBjYXZpdHksXG4gICAgICAgICAgICBhbWJpZW50T2NjbHVzaW9uLFxuICAgICAgICB9KSxcbiAgICAgICAgLy8gQSAxw5cxIGN1YmUgdGV4dHVyZSBpcyBjcmVhdGVkIGZyb20gdGhpcyBjb2xvci5cbiAgICAgICAgY29sb3I6IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xuICAgICAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxuICAgICAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXG4gICAgICAgICAgICB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86IGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcbiAgICAgICAgICAgIHNoYWRpbmc6IHNldHRpbmdzLnNoYWRpbmcsXG4gICAgICAgICAgICBza3lib3hUZXh0dXJlOiBcIiM3YWZcIixcbiAgICAgICAgICAgIHNreWJveFN0cmVuZ3RoOiBzZXR0aW5ncy5zdHJlbmd0aCxcbiAgICAgICAgICAgIHNreWJveEV4cG9uZW50OiBzZXR0aW5ncy5leHBvbmVudCxcbiAgICAgICAgICAgIGxpZ2h0LFxuICAgICAgICAgICAgc2hhZG93OiBzaGFkb3dPcHRpb25zLFxuICAgICAgICAgICAgY2F2aXR5LFxuICAgICAgICAgICAgYW1iaWVudE9jY2x1c2lvbixcbiAgICAgICAgfSksXG4gICAgfVxuICAgIGNvbnN0IHBhaW50ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckZpbHRlcj4gPSB7XG4gICAgICAgIHNreWJveDogbWFrZVBhaW50ZXJGaWx0ZXIoY29udGV4dCwgZGVmZXJyZWQsIGZpbHRlcnMuc2t5Ym94KSxcbiAgICAgICAgY29sb3I6IG1ha2VQYWludGVyRmlsdGVyKGNvbnRleHQsIGRlZmVycmVkLCBmaWx0ZXJzLmNvbG9yKSxcbiAgICB9XG4gICAgYXBwbHlNb2RlKHBhaW50ZXJzLCBzZXR0aW5ncy5tb2RlKVxuICAgIHN0YXRlLmFkZChwYWludGVycy5za3lib3gsIHBhaW50ZXJzLmNvbG9yKVxuICAgIHJldHVybiB7IGZpbHRlcnMsIHBhaW50ZXJzIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIG1ha2VQYWludGVyRmlsdGVyKClcbi8qKlxuICogVGhlIGFsYmVkbyBpcyB0aGUgaW5wdXQgdGV4dHVyZSBvZiB0aGUgZmlsdGVyLlxuICovXG5mdW5jdGlvbiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0OiBUZ2RDb250ZXh0LCBkZWZlcnJlZDogVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZywgZmlsdGVyOiBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcpIHtcbiAgICByZXR1cm4gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xuICAgICAgICB0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxuICAgICAgICBmaWx0ZXJzOiBbZmlsdGVyXSxcbiAgICAgICAgZmxpcFk6IHRydWUsXG4gICAgfSlcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIG1ha2VTaGFkb3dDYW1lcmEoKVxuLyoqXG4gKiBUaGUgbGlnaHQgaXMgYXQgdGhlIHRvcCBsZWZ0IG9mIHRoZSBpbml0aWFsIGNhbWVyYSxcbiAqIGF0IGEgZGlzdGFuY2Ugb2YgOCBmcm9tIGl0LCBhbmQgbG9va3MgYXQgdGhlIGNhbWVyYSdzIHRhcmdldC5cbiAqL1xuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYShjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG4gICAgY29uc3QgeyB0cmFuc2ZvIH0gPSBjb250ZXh0LmNhbWVyYVxuICAgIGNvbnN0IHRhcmdldCA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8ucG9zaXRpb24pXG4gICAgY29uc3Qgb2Zmc2V0ID0gbmV3IFRnZFZlYzModHJhbnNmby5heGlzWSkuc3VidHJhY3QodHJhbnNmby5heGlzWCkubm9ybWFsaXplKCkuc2NhbGUoOClcbiAgICBjb25zdCBwb3NpdGlvbiA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8uYWN0dWFsUG9zaXRpb24pLmFkZChvZmZzZXQpXG4gICAgY29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QodGFyZ2V0KS5zaXplXG4gICAgY29uc3QgbGlnaHQgPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHtcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXG4gICAgICAgIC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxuICAgICAgICBzcGFjZUhlaWdodDogMyxcbiAgICAgICAgbmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDUpLFxuICAgICAgICBmYXI6IGRpc3RhbmNlICsgNSxcbiAgICB9KVxuICAgIGxpZ2h0LnRyYW5zZm8ubG9va0F0KHRhcmdldClcbiAgICAvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXG4gICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXG4gICAgbGlnaHQuc2NyZWVuSGVpZ2h0ID0gMVxuICAgIHJldHVybiBsaWdodFxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gYXBwbHlNb2RlKClcbmZ1bmN0aW9uIGFwcGx5TW9kZShwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+LCBtb2RlOiBNb2RlKSB7XG4gICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMocGFpbnRlcnMpIGFzIE1vZGVbXSkge1xuICAgICAgICBwYWludGVyc1trZXldLmFjdGl2ZSA9IGtleSA9PT0gbW9kZVxuICAgIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGFwcGx5U3RyZW5ndGgoKVxuZnVuY3Rpb24gYXBwbHlTdHJlbmd0aChmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiwgc3RyZW5ndGg6IG51bWJlcikge1xuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcbiAgICAgICAgZmlsdGVyLnNreWJveFN0cmVuZ3RoID0gc3RyZW5ndGhcbiAgICB9XG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBhcHBseUV4cG9uZW50KClcbmZ1bmN0aW9uIGFwcGx5RXhwb25lbnQoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIGV4cG9uZW50OiBudW1iZXIpIHtcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XG4gICAgICAgIGZpbHRlci5za3lib3hFeHBvbmVudCA9IGV4cG9uZW50XG4gICAgfVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gYXBwbHlDYXZpdHkoKVxuZnVuY3Rpb24gYXBwbHlDYXZpdHkoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIHJpZGdlOiBudW1iZXIsIHZhbGxleTogbnVtYmVyKSB7XG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xuICAgICAgICBmaWx0ZXIuY2F2aXR5UmlkZ2UgPSByaWRnZVxuICAgICAgICBmaWx0ZXIuY2F2aXR5VmFsbGV5ID0gdmFsbGV5XG4gICAgfVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5KClcbmZ1bmN0aW9uIGFwcGx5QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eShmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiwgaW50ZW5zaXR5OiBudW1iZXIpIHtcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XG4gICAgICAgIGZpbHRlci5hbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5ID0gaW50ZW5zaXR5XG4gICAgfVxufVxuLy8gI2VuZFxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RDYW1lcmFPcnRob2dyYXBoaWMiLCJUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmciLCJUZ2RHZW9tZXRyeUJveCIsIlRnZExpZ2h0IiwiVGdkTWF0ZXJpYWxGbGF0IiwiVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSIsIlRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmciLCJUZ2RQYWludGVyRmlsdGVyIiwiVGdkUGFpbnRlclNoYWRvdyIsIlRnZFBhaW50ZXJTa3lib3giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RUZXh0dXJlQ3ViZSIsIlRnZFRyYW5zZm8iLCJUZ2RWZWMzIiwidGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCIsInRnZENhbnZhc0NyZWF0ZUdyYWRpZW50SG9yaXpvbnRhbCIsIlZpZXdJbnB1dE51bWJlciIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiVmlld1N3aXRjaCIsIlJlYWN0IiwiVmlldyIsIkhlbG1ldFVSTCIsIlN1emFubmVVUkwiLCJQb3NYIiwiUG9zWSIsIlBvc1oiLCJOZWdYIiwiTmVnWSIsIk5lZ1oiLCJERUZBVUxUX1NFVFRJTkdTIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJyZWZTY2VuZSIsIl9nbHRmTWF0ZXJpYWxfcGJyTWV0YWxsaWNSb3VnaG5lc3NfYmFzZUNvbG9yVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfcGJyTWV0YWxsaWNSb3VnaG5lc3NfbWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9vY2NsdXNpb25UZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9ub3JtYWxUZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9lbWlzc2l2ZVRleHR1cmUiLCJib3giLCJzdXphbm5lIiwiTWF0aCIsIl9hc3NldHNfZ2xiIiwiYXNzZXQiLCJnbHRmTWF0ZXJpYWwiLCJpbmRleEJhc2VDb2xvciIsImluZGV4TWV0YWxsaWNSb3VnaG5lc3MiLCJpbmRleE9jY2x1c2lvbiIsImluZGV4Tm9ybWFscyIsImluZGV4RW1pc3Npb24iLCJ0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MiLCJoZWxtZXQiLCJ1bmRlZmluZWQiLCJkZWZlcnJlZCIsInNreWJveCIsInNoYWRvdyIsIm1ha2VTaGFkb3dDYW1lcmEiLCJfc2hhZG93X2NhbWVyYV90cmFuc2ZvX2F4aXNaIiwibHgiLCJseSIsImx6IiwibGlnaHQiLCJzdGF0ZSIsImJhc2UiLCJyZWJ1aWxkRmlsdGVycyIsIl90aW1lIiwiZGVsdGEiLCJzcGVlZCIsInJlZkNvbnRleHQiLCJfUmVhY3RfdXNlU3RhdGUiLCJtb2RlIiwic2V0TW9kZSIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzdHJlbmd0aCIsInNldFN0cmVuZ3RoIiwiX1JlYWN0X3VzZVN0YXRlMiIsImV4cG9uZW50Iiwic2V0RXhwb25lbnQiLCJfUmVhY3RfdXNlU3RhdGUzIiwic2hhZGluZyIsInNldFNoYWRpbmciLCJfUmVhY3RfdXNlU3RhdGU0IiwiY2F2aXR5Iiwic2V0Q2F2aXR5IiwiX1JlYWN0X3VzZVN0YXRlNSIsInJpZGdlIiwic2V0UmlkZ2UiLCJfUmVhY3RfdXNlU3RhdGU2IiwidmFsbGV5Iiwic2V0VmFsbGV5IiwiX1JlYWN0X3VzZVN0YXRlNyIsIm91dGxpbmUiLCJzZXRPdXRsaW5lIiwiX1JlYWN0X3VzZVN0YXRlOCIsImFtYmllbnRPY2NsdXNpb24iLCJzZXRBbWJpZW50T2NjbHVzaW9uIiwiX1JlYWN0X3VzZVN0YXRlOSIsImFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkiLCJzZXRBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5IiwiX1JlYWN0X3VzZVN0YXRlMTAiLCJhbWJpZW50T2NjbHVzaW9uQmx1ciIsInNldEFtYmllbnRPY2NsdXNpb25CbHVyIiwiX1JlYWN0X3VzZVN0YXRlMTEiLCJhbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCIsInNldEFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0Iiwic2V0dGluZ3MiLCJyZWJ1aWxkIiwiY2hhbmdlcyIsInNjZW5lIiwiT2JqZWN0IiwiaGFuZGxlTW9kZUNoYW5nZSIsInZhbHVlIiwiYXBwbHlNb2RlIiwiaGFuZGxlU3RyZW5ndGhDaGFuZ2UiLCJhcHBseVN0cmVuZ3RoIiwiaGFuZGxlRXhwb25lbnRDaGFuZ2UiLCJhcHBseUV4cG9uZW50IiwiaGFuZGxlQ2F2aXR5Q2hhbmdlIiwiaGFuZGxlT3V0bGluZUNoYW5nZSIsImhhbmRsZVNoYWRpbmdDaGFuZ2UiLCJoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ2hhbmdlIiwiaGFuZGxlQW1iaWVudE9jY2x1c2lvbkJsdXJDaGFuZ2UiLCJoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodENoYW5nZSIsImhhbmRsZUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHlDaGFuZ2UiLCJhcHBseUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkiLCJoYW5kbGVSaWRnZUNoYW5nZSIsImFwcGx5Q2F2aXR5IiwiaGFuZGxlVmFsbGV5Q2hhbmdlIiwib25SZWFkeSIsIl9zY2VuZV9maWx0ZXJzIiwiX2l0ZXJhdG9yRXJyb3IiLCJmaWx0ZXIiLCJzaGFkb3dPcHRpb25zIiwiZmlsdGVycyIsInBhaW50ZXJzIiwibWFrZVBhaW50ZXJGaWx0ZXIiLCJ0cmFuc2ZvIiwidGFyZ2V0Iiwib2Zmc2V0IiwicG9zaXRpb24iLCJkaXN0YW5jZSIsImtleSIsImludGVuc2l0eSIsIlZpZXdCdXR0b24iLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDZjtBQUVsQyxJQUFNRSxRQUFRO0lBQUMsc0JBQXFCO0lBQW9vSSxvQkFBbUI7SUFBeWtGLHVCQUFzQjtJQUEyVSxzQkFBcUI7SUFBMjRCLGVBQWM7SUFBOEwsbUJBQWtCO0lBQXNNLG1CQUFrQjtJQUFzTSxpQkFBZ0I7SUFBaVAsb0NBQW1DO0FBQW1PO0FBQ3hvUyxJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILDBDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDTXVCO0FBQzREO0FBQzFEO0FBQ2dDO0FBQ1Q7QUFDTTtBQUNJO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtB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