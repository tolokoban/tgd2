"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_deferred-shading_lighting_page_mdx-src_components_demo_CodeViewer_Co-bb0a63"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9kZWZlcnJlZC1zaGFkaW5nX2xpZ2h0aW5nX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Dby1iYjBhNjMuOTI2ZGQxYzMxNjU4MmMyNS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZGVmZXJyZWQtc2hhZGluZy9saWdodGluZy9fbGlnaHRpbmcvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2RlZmVycmVkLXNoYWRpbmcvbGlnaHRpbmcvX2xpZ2h0aW5nL2xpZ2h0aW5nLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2RlZmVycmVkLXNoYWRpbmcvbGlnaHRpbmcvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2xpZ2h0aW5nLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiICAgIC8vIE1ldGFsbGljIGdyb3dzIGZyb20gbGVmdCB0byByaWdodCwgYW5kIHJvdWdobmVzcyBmcm9tIHRvcCB0byBib3R0b20uXFxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzEsIDAuNywgMC4yLCAxXSB9KSxcXG4gICAgICAgIHRleHR1cmVzOiB7XFxuICAgICAgICAgICAgbWV0YWxsaWM6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICBsb2FkOiB0Z2RDYW52YXNDcmVhdGVHcmFkaWVudEhvcml6b250YWwoNjQsIFtcXFwiIzAwMFxcXCIsIFxcXCIjZmZmXFxcIl0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIHJvdWdobmVzczogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGxvYWQ6IHRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwoNjQsIFtcXFwiIzAwMFxcXCIsIFxcXCIjZmZmXFxcIl0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICAvLyBPcmJpdHMgb24gdGhlIG90aGVyIHNpZGUgb2YgdGhlIGhlbG1ldCwgaW4gdGhlIG9wcG9zaXRlIGRpcmVjdGlvbi5cXG4gICAgLy8gV2l0aG91dCB0ZXh0dXJlcywgbWV0YWxsaWMgaXMgMCBhbmQgcm91Z2huZXNzIGlzIDAuNS5cXG4gICAgY29uc3Qgc3V6YW5uZTogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMCwgMF0sIGRpc3RhbmNlOiAyIH0pLm9yYml0QXJvdW5kWShNYXRoLlBJKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMC42LCAwLjEsIDAuMywgMV0gfSksXFxuICAgIH1cXG4gICAgLy8gZ2xURiBzdG9yZXMgbWV0YWxsaWMgaW4gQkxVRSBhbmQgcm91Z2huZXNzIGluIEdSRUVOLlxcbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcXG4gICAgY29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMClcXG4gICAgY29uc3QgaW5kZXhCYXNlQ29sb3IgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4T2NjbHVzaW9uID0gZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhOb3JtYWxzID0gZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgLy8gVGhlIGVtaXNzaW9uIHRleHR1cmUgaXMgb3B0aW9uYWwgaW4gZ2xURi5cXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XFxuICAgIGNvbnN0IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyA9IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE1ldGFsbGljUm91Z2huZXNzKVxcbiAgICBjb25zdCBoZWxtZXQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhCYXNlQ29sb3IpLFxcbiAgICAgICAgfSksXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG5vcm1hbHM6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE5vcm1hbHMpLFxcbiAgICAgICAgICAgIG1ldGFsbGljOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcXFwiYlxcXCIsXFxuICAgICAgICAgICAgcm91Z2huZXNzOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXFxcImdcXFwiLFxcbiAgICAgICAgICAgIGJha2VkQU86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE9jY2x1c2lvbiksXFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFxcXCJyXFxcIixcXG4gICAgICAgICAgICBlbWlzc2lvbjogaW5kZXhFbWlzc2lvbiA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4RW1pc3Npb24pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzOiBbYm94LCBzdXphbm5lLCBoZWxtZXRdIH0pXFxuICAgIGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuICAgICAgICBpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxcbiAgICAgICAgaW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG4gICAgICAgIGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXFxuICAgICAgICBpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxcbiAgICAgICAgaW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG4gICAgICAgIGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXFxuICAgIH0pXFxuICAgIC8vIFRoZSBzaGFkb3cgY2FtZXJhIGRlcGVuZHMgb24gdGhlIGluaXRpYWwgcG9zaXRpb24gb2YgdGhlIG1haW4gY2FtZXJhLlxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXFxuICAgIGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcXG4gICAgICAgIGNhbWVyYTogbWFrZVNoYWRvd0NhbWVyYShjb250ZXh0KSxcXG4gICAgICAgIG1lc2hlczogW2JveCwgc3V6YW5uZSwgaGVsbWV0XSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIGxpZ2h0IGNhbWVyYSBsb29rcyB0b3dhcmQgaXRzIC1aIGF4aXMuXFxuICAgIGNvbnN0IFtseCwgbHksIGx6XSA9IHNoYWRvdy5jYW1lcmEudHJhbnNmby5heGlzWlxcbiAgICBjb25zdCBsaWdodCA9IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMC45LCAwLjgsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KVxcbiAgICAvLyBOb3RoaW5nIGlzIHBhaW50ZWQgKGFscGhhID0gMCkgd2hlcmUgdGhlcmUgaXMgbm8gbWVzaC5cXG4gICAgY29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgIGRlcHRoOiBcXFwib2ZmXFxcIixcXG4gICAgICAgIGN1bGw6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgIH0pXFxuICAgIGNvbnN0IGJhc2U6IFNjZW5lQmFzZSA9IHsgZGVmZXJyZWQsIHNreWJveCwgbGlnaHQsIHNoYWRvdywgc3RhdGUgfVxcbiAgICByZWZTY2VuZS5jdXJyZW50ID0geyAuLi5iYXNlLCAuLi5yZWJ1aWxkRmlsdGVycyhjb250ZXh0LCBiYXNlLCBERUZBVUxUX1NFVFRJTkdTKSB9XFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgc2hhZG93LFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7IHRleHR1cmU6IHNreWJveCB9KSxcXG4gICAgICAgIHN0YXRlLFxcbiAgICAgICAgKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpID0+IHtcXG4gICAgICAgICAgICBib3gudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjA3MSkub3JiaXRBcm91bmRZKGRlbHRhICogMC4wOTQpXFxuICAgICAgICAgICAgY29uc3Qgc3BlZWQgPSAtMC4wNjI0NyAqIGRlbHRhXFxuICAgICAgICAgICAgc3V6YW5uZS50cmFuc2ZvLm9yYml0QXJvdW5kWChzcGVlZCAqIDAuNjMpLm9yYml0QXJvdW5kWShzcGVlZCAqIDAuODQpXFxuICAgICAgICB9LFxcbiAgICApXFxuICAgIGNvbnRleHQucGxheSgpXCIsXCJyZWJ1aWxkRmlsdGVycygpXCI6XCIvKipcXG4gKiBSZXBsYWNlIHRoZSBmaWx0ZXJzIGFuZCB0aGVpciBwYWludGVycywgYmVjYXVzZSBgc2hhZGluZ2AsIGBjYXZpdHlgIGFuZCBgYW1iaWVudE9jY2x1c2lvbmBcXG4gKiBjYW4gb25seSBiZSBzZXQgaW4gdGhlIGNvbnN0cnVjdG9yLlxcbiAqIFRoZSBwcmV2aW91cyBvbmVzLCBpZiBhbnksIGFyZSBkZWxldGVkLlxcbiAqL1xcbmZ1bmN0aW9uIHJlYnVpbGRGaWx0ZXJzKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBzY2VuZTogU2NlbmVCYXNlICYgUGFydGlhbDxTY2VuZUZpbHRlcnM+LFxcbiAgICBzZXR0aW5nczogU2V0dGluZ3MsXFxuKTogU2NlbmVGaWx0ZXJzIHtcXG4gICAgY29uc3QgeyBkZWZlcnJlZCwgc2t5Ym94LCBsaWdodCwgc2hhZG93LCBzdGF0ZSB9ID0gc2NlbmVcXG4gICAgLy8gVGhlIHBhaW50ZXJzIGRvIG5vdCBvd24gdGhlIGZpbHRlcnMsIHNvIHdlIGRlbGV0ZSBib3RoLlxcbiAgICBzdGF0ZS5yZW1vdmVBbGwoKVxcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKHNjZW5lLmZpbHRlcnMgPz8ge30pKSBmaWx0ZXIuZGVsZXRlKClcXG4gICAgY29uc3Qgc2hhZG93T3B0aW9ucyA9IHsgY2FtZXJhOiBzaGFkb3cuY2FtZXJhLCB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSB9XFxuICAgIGNvbnN0IGNhdml0eSA9IHNldHRpbmdzLmNhdml0eSA/IHsgcmlkZ2U6IHNldHRpbmdzLnJpZGdlLCB2YWxsZXk6IHNldHRpbmdzLnZhbGxleSwgb3V0bGluZTogc2V0dGluZ3Mub3V0bGluZSB9IDogdW5kZWZpbmVkXFxuICAgIGNvbnN0IGFtYmllbnRPY2NsdXNpb24gPSBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uXFxuICAgICAgICA/IHtcXG4gICAgICAgICAgICAgIGludGVuc2l0eTogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSxcXG4gICAgICAgICAgICAgIGJsdXI6IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25CbHVyLFxcbiAgICAgICAgICAgICAgY29tYmluZVdpdGhMaWdodDogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsXFxuICAgICAgICAgIH1cXG4gICAgICAgIDogdW5kZWZpbmVkXFxuICAgIGNvbnN0IGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+ID0ge1xcbiAgICAgICAgc2t5Ym94OiBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuICAgICAgICAgICAgc2hhZGluZzogc2V0dGluZ3Muc2hhZGluZyxcXG4gICAgICAgICAgICBza3lib3hUZXh0dXJlOiBza3lib3gsXFxuICAgICAgICAgICAgc2t5Ym94U3RyZW5ndGg6IHNldHRpbmdzLnN0cmVuZ3RoLFxcbiAgICAgICAgICAgIHNreWJveEV4cG9uZW50OiBzZXR0aW5ncy5leHBvbmVudCxcXG4gICAgICAgICAgICBsaWdodCxcXG4gICAgICAgICAgICBzaGFkb3c6IHNoYWRvd09wdGlvbnMsXFxuICAgICAgICAgICAgY2F2aXR5LFxcbiAgICAgICAgICAgIGFtYmllbnRPY2NsdXNpb24sXFxuICAgICAgICB9KSxcXG4gICAgICAgIC8vIEEgMcOXMSBjdWJlIHRleHR1cmUgaXMgY3JlYXRlZCBmcm9tIHRoaXMgY29sb3IuXFxuICAgICAgICBjb2xvcjogbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcbiAgICAgICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcbiAgICAgICAgICAgIHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzogZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxcbiAgICAgICAgICAgIHNoYWRpbmc6IHNldHRpbmdzLnNoYWRpbmcsXFxuICAgICAgICAgICAgc2t5Ym94VGV4dHVyZTogXFxcIiM3YWZcXFwiLFxcbiAgICAgICAgICAgIHNreWJveFN0cmVuZ3RoOiBzZXR0aW5ncy5zdHJlbmd0aCxcXG4gICAgICAgICAgICBza3lib3hFeHBvbmVudDogc2V0dGluZ3MuZXhwb25lbnQsXFxuICAgICAgICAgICAgbGlnaHQsXFxuICAgICAgICAgICAgc2hhZG93OiBzaGFkb3dPcHRpb25zLFxcbiAgICAgICAgICAgIGNhdml0eSxcXG4gICAgICAgICAgICBhbWJpZW50T2NjbHVzaW9uLFxcbiAgICAgICAgfSksXFxuICAgIH1cXG4gICAgY29uc3QgcGFpbnRlcnM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyRmlsdGVyPiA9IHtcXG4gICAgICAgIHNreWJveDogbWFrZVBhaW50ZXJGaWx0ZXIoY29udGV4dCwgZGVmZXJyZWQsIGZpbHRlcnMuc2t5Ym94KSxcXG4gICAgICAgIGNvbG9yOiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0LCBkZWZlcnJlZCwgZmlsdGVycy5jb2xvciksXFxuICAgIH1cXG4gICAgYXBwbHlNb2RlKHBhaW50ZXJzLCBzZXR0aW5ncy5tb2RlKVxcbiAgICBzdGF0ZS5hZGQocGFpbnRlcnMuc2t5Ym94LCBwYWludGVycy5jb2xvcilcXG4gICAgcmV0dXJuIHsgZmlsdGVycywgcGFpbnRlcnMgfVxcbn1cIixcIm1ha2VQYWludGVyRmlsdGVyKClcIjpcIi8qKlxcbiAqIFRoZSBhbGJlZG8gaXMgdGhlIGlucHV0IHRleHR1cmUgb2YgdGhlIGZpbHRlci5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0OiBUZ2RDb250ZXh0LCBkZWZlcnJlZDogVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZywgZmlsdGVyOiBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcpIHtcXG4gICAgcmV0dXJuIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuICAgICAgICBmaWx0ZXJzOiBbZmlsdGVyXSxcXG4gICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICB9KVxcbn1cIixcIm1ha2VTaGFkb3dDYW1lcmEoKVwiOlwiLyoqXFxuICogVGhlIGxpZ2h0IGlzIGF0IHRoZSB0b3AgbGVmdCBvZiB0aGUgaW5pdGlhbCBjYW1lcmEsXFxuICogYXQgYSBkaXN0YW5jZSBvZiA4IGZyb20gaXQsIGFuZCBsb29rcyBhdCB0aGUgY2FtZXJhJ3MgdGFyZ2V0LlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VTaGFkb3dDYW1lcmEoY29udGV4dDogVGdkQ29udGV4dCkge1xcbiAgICBjb25zdCB7IHRyYW5zZm8gfSA9IGNvbnRleHQuY2FtZXJhXFxuICAgIGNvbnN0IHRhcmdldCA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8ucG9zaXRpb24pXFxuICAgIGNvbnN0IG9mZnNldCA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8uYXhpc1kpLnN1YnRyYWN0KHRyYW5zZm8uYXhpc1gpLm5vcm1hbGl6ZSgpLnNjYWxlKDgpXFxuICAgIGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzModHJhbnNmby5hY3R1YWxQb3NpdGlvbikuYWRkKG9mZnNldClcXG4gICAgY29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QodGFyZ2V0KS5zaXplXFxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbiB9KSxcXG4gICAgICAgIC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxcbiAgICAgICAgc3BhY2VIZWlnaHQ6IDMsXFxuICAgICAgICBuZWFyOiBNYXRoLm1heCgwLjEsIGRpc3RhbmNlIC0gNSksXFxuICAgICAgICBmYXI6IGRpc3RhbmNlICsgNSxcXG4gICAgfSlcXG4gICAgbGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxcbiAgICAvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXFxuICAgIGxpZ2h0LnNjcmVlbldpZHRoID0gMVxcbiAgICBsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuICAgIHJldHVybiBsaWdodFxcbn1cIixcImFwcGx5TW9kZSgpXCI6XCJmdW5jdGlvbiBhcHBseU1vZGUocGFpbnRlcnM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyRmlsdGVyPiwgbW9kZTogTW9kZSkge1xcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhwYWludGVycykgYXMgTW9kZVtdKSB7XFxuICAgICAgICBwYWludGVyc1trZXldLmFjdGl2ZSA9IGtleSA9PT0gbW9kZVxcbiAgICB9XFxufVwiLFwiYXBwbHlTdHJlbmd0aCgpXCI6XCJmdW5jdGlvbiBhcHBseVN0cmVuZ3RoKGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCBzdHJlbmd0aDogbnVtYmVyKSB7XFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcXG4gICAgICAgIGZpbHRlci5za3lib3hTdHJlbmd0aCA9IHN0cmVuZ3RoXFxuICAgIH1cXG59XCIsXCJhcHBseUV4cG9uZW50KClcIjpcImZ1bmN0aW9uIGFwcGx5RXhwb25lbnQoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIGV4cG9uZW50OiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xcbiAgICAgICAgZmlsdGVyLnNreWJveEV4cG9uZW50ID0gZXhwb25lbnRcXG4gICAgfVxcbn1cIixcImFwcGx5Q2F2aXR5KClcIjpcImZ1bmN0aW9uIGFwcGx5Q2F2aXR5KGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCByaWRnZTogbnVtYmVyLCB2YWxsZXk6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XFxuICAgICAgICBmaWx0ZXIuY2F2aXR5UmlkZ2UgPSByaWRnZVxcbiAgICAgICAgZmlsdGVyLmNhdml0eVZhbGxleSA9IHZhbGxleVxcbiAgICB9XFxufVwiLFwiYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5KClcIjpcImZ1bmN0aW9uIGFwcGx5QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eShmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPiwgaW50ZW5zaXR5OiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xcbiAgICAgICAgZmlsdGVyLmFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkgPSBpbnRlbnNpdHlcXG4gICAgfVxcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuICAgIFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcXG4gICAgdHlwZSBUZ2RDb250ZXh0LFxcbiAgICBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZEdlb21ldHJ5Qm94LFxcbiAgICBUZ2RMaWdodCxcXG4gICAgVGdkTWF0ZXJpYWxGbGF0LFxcbiAgICBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxcbiAgICB0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXFxuICAgIFRnZFBhaW50ZXJTaGFkb3csXFxuICAgIFRnZFBhaW50ZXJTa3lib3gsXFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcXG4gICAgVGdkVGV4dHVyZTJELFxcbiAgICBUZ2RUZXh0dXJlQ3ViZSxcXG4gICAgVGdkVHJhbnNmbyxcXG4gICAgVGdkVmVjMyxcXG4gICAgdGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCxcXG4gICAgdGdkQ2FudmFzQ3JlYXRlR3JhZGllbnRIb3Jpem9udGFsLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IHsgVmlld0lucHV0TnVtYmVyLCBWaWV3T3B0aW9ucywgVmlld1BhbmVsLCBWaWV3U3dpdGNoIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuaW1wb3J0IEhlbG1ldFVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL2hlbG1ldC5nbGJcXFwiXFxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLWxvdy5nbGJcXFwiXFxuaW1wb3J0IFBvc1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWC53ZWJwXFxcIlxcbmltcG9ydCBQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1kud2VicFxcXCJcXG5pbXBvcnQgUG9zWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NaLndlYnBcXFwiXFxuaW1wb3J0IE5lZ1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWC53ZWJwXFxcIlxcbmltcG9ydCBOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1kud2VicFxcXCJcXG5pbXBvcnQgTmVnWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdaLndlYnBcXFwiXFxuXFxudHlwZSBNb2RlID0gXFxcInNreWJveFxcXCIgfCBcXFwiY29sb3JcXFwiXFxuXFxuLyoqIFdoYXQgdGhlIHVzZXIgY2FuIGNoYW5nZSBpbiB0aGUgcGFuZWwuICovXFxuaW50ZXJmYWNlIFNldHRpbmdzIHtcXG4gICAgbW9kZTogTW9kZVxcbiAgICBzdHJlbmd0aDogbnVtYmVyXFxuICAgIGV4cG9uZW50OiBudW1iZXJcXG4gICAgc2hhZGluZzogYm9vbGVhblxcbiAgICBjYXZpdHk6IGJvb2xlYW5cXG4gICAgcmlkZ2U6IG51bWJlclxcbiAgICB2YWxsZXk6IG51bWJlclxcbiAgICBvdXRsaW5lOiBib29sZWFuXFxuICAgIGFtYmllbnRPY2NsdXNpb246IGJvb2xlYW5cXG4gICAgYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eTogbnVtYmVyXFxuICAgIGFtYmllbnRPY2NsdXNpb25CbHVyOiBib29sZWFuXFxuICAgIGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0OiBib29sZWFuXFxufVxcblxcbmNvbnN0IERFRkFVTFRfU0VUVElOR1M6IFNldHRpbmdzID0ge1xcbiAgICBtb2RlOiBcXFwic2t5Ym94XFxcIixcXG4gICAgc3RyZW5ndGg6IDEsXFxuICAgIGV4cG9uZW50OiAyLjIsXFxuICAgIHNoYWRpbmc6IHRydWUsXFxuICAgIGNhdml0eTogdHJ1ZSxcXG4gICAgcmlkZ2U6IDEsXFxuICAgIHZhbGxleTogMSxcXG4gICAgb3V0bGluZTogdHJ1ZSxcXG4gICAgYW1iaWVudE9jY2x1c2lvbjogdHJ1ZSxcXG4gICAgYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eTogMSxcXG4gICAgYW1iaWVudE9jY2x1c2lvbkJsdXI6IHRydWUsXFxuICAgIGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0OiBmYWxzZSxcXG59XFxuXFxuLyoqXFxuICogRXZlcnl0aGluZyB0aGUgZmlsdGVycyBuZWVkLCBzbyB3ZSBjYW4gcmVidWlsZCB0aGVtIHdoZW4gYHNoYWRpbmdgLCBgY2F2aXR5YFxcbiAqIG9yIGBhbWJpZW50T2NjbHVzaW9uYCBjaGFuZ2VzLlxcbiAqL1xcbmludGVyZmFjZSBTY2VuZUJhc2Uge1xcbiAgICBkZWZlcnJlZDogVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZ1xcbiAgICBza3lib3g6IFRnZFRleHR1cmVDdWJlXFxuICAgIGxpZ2h0OiBUZ2RMaWdodFxcbiAgICBzaGFkb3c6IFRnZFBhaW50ZXJTaGFkb3dcXG4gICAgLyoqIFBhcmVudCBvZiB0aGUgZmlsdGVyIHBhaW50ZXJzLiAqL1xcbiAgICBzdGF0ZTogVGdkUGFpbnRlclN0YXRlXFxufVxcblxcbmludGVyZmFjZSBTY2VuZUZpbHRlcnMge1xcbiAgICBmaWx0ZXJzOiBSZWNvcmQ8TW9kZSwgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nPlxcbiAgICBwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+XFxufVxcblxcbnR5cGUgU2NlbmUgPSBTY2VuZUJhc2UgJiBTY2VuZUZpbHRlcnNcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzLCByZWZTY2VuZTogeyBjdXJyZW50OiBTY2VuZSB8IG51bGwgfSkge1xcbiAgICAvLyBNZXRhbGxpYyBncm93cyBmcm9tIGxlZnQgdG8gcmlnaHQsIGFuZCByb3VnaG5lc3MgZnJvbSB0b3AgdG8gYm90dG9tLlxcbiAgICBjb25zdCBib3g6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMCwgMF0sIGRpc3RhbmNlOiAyIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFsxLCAwLjcsIDAuMiwgMV0gfSksXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG1ldGFsbGljOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlR3JhZGllbnRIb3Jpem9udGFsKDY0LCBbXFxcIiMwMDBcXFwiLCBcXFwiI2ZmZlxcXCJdKSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICByb3VnaG5lc3M6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICBsb2FkOiB0Z2RDYW52YXNDcmVhdGVDcmVhdGVHcmFkaWVudHZlcnRpY2FsKDY0LCBbXFxcIiMwMDBcXFwiLCBcXFwiI2ZmZlxcXCJdKSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgIH0sXFxuICAgIH1cXG4gICAgLy8gT3JiaXRzIG9uIHRoZSBvdGhlciBzaWRlIG9mIHRoZSBoZWxtZXQsIGluIHRoZSBvcHBvc2l0ZSBkaXJlY3Rpb24uXFxuICAgIC8vIFdpdGhvdXQgdGV4dHVyZXMsIG1ldGFsbGljIGlzIDAgYW5kIHJvdWdobmVzcyBpcyAwLjUuXFxuICAgIGNvbnN0IHN1emFubmU6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDAsIDBdLCBkaXN0YW5jZTogMiB9KS5vcmJpdEFyb3VuZFkoTWF0aC5QSSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuNiwgMC4xLCAwLjMsIDFdIH0pLFxcbiAgICB9XFxuICAgIC8vIGdsVEYgc3RvcmVzIG1ldGFsbGljIGluIEJMVUUgYW5kIHJvdWdobmVzcyBpbiBHUkVFTi5cXG4gICAgY29uc3QgeyBoZWxtZXQ6IGFzc2V0IH0gPSBhc3NldHMuZ2xiXFxuICAgIGNvbnN0IGdsdGZNYXRlcmlhbCA9IGFzc2V0LmdldE1hdGVyaWFsKDApXFxuICAgIGNvbnN0IGluZGV4QmFzZUNvbG9yID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzPy5iYXNlQ29sb3JUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4TWV0YWxsaWNSb3VnaG5lc3MgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/Lm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZT8uaW5kZXggPz8gMFxcbiAgICBjb25zdCBpbmRleE9jY2x1c2lvbiA9IGdsdGZNYXRlcmlhbC5vY2NsdXNpb25UZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4Tm9ybWFscyA9IGdsdGZNYXRlcmlhbC5ub3JtYWxUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIC8vIFRoZSBlbWlzc2lvbiB0ZXh0dXJlIGlzIG9wdGlvbmFsIGluIGdsVEYuXFxuICAgIGNvbnN0IGluZGV4RW1pc3Npb24gPSBnbHRmTWF0ZXJpYWwuZW1pc3NpdmVUZXh0dXJlPy5pbmRleFxcbiAgICBjb25zdCB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MgPSBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhNZXRhbGxpY1JvdWdobmVzcylcXG4gICAgY29uc3QgaGVsbWV0OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0Lm1ha2VHZW9tZXRyeSgpLFxcbiAgICAgICAgdHJhbnNmbzogYXNzZXQuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGFzc2V0LmdldE5vZGUoMCkpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7XFxuICAgICAgICAgICAgdGV4dHVyZTogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4QmFzZUNvbG9yKSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgdGV4dHVyZXM6IHtcXG4gICAgICAgICAgICBub3JtYWxzOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhOb3JtYWxzKSxcXG4gICAgICAgICAgICBtZXRhbGxpYzogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxcbiAgICAgICAgICAgIG1ldGFsbGljQ2hhbm5lbDogXFxcImJcXFwiLFxcbiAgICAgICAgICAgIHJvdWdobmVzczogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxcbiAgICAgICAgICAgIHJvdWdobmVzc0NoYW5uZWw6IFxcXCJnXFxcIixcXG4gICAgICAgICAgICBiYWtlZEFPOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhPY2NsdXNpb24pLFxcbiAgICAgICAgICAgIGJha2VkQU9DaGFubmVsOiBcXFwiclxcXCIsXFxuICAgICAgICAgICAgZW1pc3Npb246IGluZGV4RW1pc3Npb24gPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEVtaXNzaW9uKSxcXG4gICAgICAgIH0sXFxuICAgIH1cXG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlczogW2JveCwgc3V6YW5uZSwgaGVsbWV0XSB9KVxcbiAgICBjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcbiAgICAgICAgaW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcXG4gICAgICAgIGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXFxuICAgICAgICBpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcbiAgICAgICAgaW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcXG4gICAgICAgIGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXFxuICAgICAgICBpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcbiAgICB9KVxcbiAgICAvLyBUaGUgc2hhZG93IGNhbWVyYSBkZXBlbmRzIG9uIHRoZSBpbml0aWFsIHBvc2l0aW9uIG9mIHRoZSBtYWluIGNhbWVyYS5cXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxcbiAgICBjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XFxuICAgICAgICBjYW1lcmE6IG1ha2VTaGFkb3dDYW1lcmEoY29udGV4dCksXFxuICAgICAgICBtZXNoZXM6IFtib3gsIHN1emFubmUsIGhlbG1ldF0sXFxuICAgIH0pXFxuICAgIC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxcbiAgICBjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcXG4gICAgY29uc3QgbGlnaHQgPSBuZXcgVGdkTGlnaHQoeyBjb2xvcjogWzEsIDAuOSwgMC44LCAxXSwgZGlyZWN0aW9uOiBbLWx4LCAtbHksIC1sel0gfSlcXG4gICAgLy8gTm90aGluZyBpcyBwYWludGVkIChhbHBoYSA9IDApIHdoZXJlIHRoZXJlIGlzIG5vIG1lc2guXFxuICAgIGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICBjdWxsOiBcXFwib2ZmXFxcIixcXG4gICAgICAgIGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcbiAgICB9KVxcbiAgICBjb25zdCBiYXNlOiBTY2VuZUJhc2UgPSB7IGRlZmVycmVkLCBza3lib3gsIGxpZ2h0LCBzaGFkb3csIHN0YXRlIH1cXG4gICAgcmVmU2NlbmUuY3VycmVudCA9IHsgLi4uYmFzZSwgLi4ucmVidWlsZEZpbHRlcnMoY29udGV4dCwgYmFzZSwgREVGQVVMVF9TRVRUSU5HUykgfVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIHNoYWRvdyxcXG4gICAgICAgIGRlZmVycmVkLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwgeyB0ZXh0dXJlOiBza3lib3ggfSksXFxuICAgICAgICBzdGF0ZSxcXG4gICAgICAgIChfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKSA9PiB7XFxuICAgICAgICAgICAgYm94LnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC4wNzEpLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuMDk0KVxcbiAgICAgICAgICAgIGNvbnN0IHNwZWVkID0gLTAuMDYyNDcgKiBkZWx0YVxcbiAgICAgICAgICAgIHN1emFubmUudHJhbnNmby5vcmJpdEFyb3VuZFgoc3BlZWQgKiAwLjYzKS5vcmJpdEFyb3VuZFkoc3BlZWQgKiAwLjg0KVxcbiAgICAgICAgfSxcXG4gICAgKVxcbiAgICBjb250ZXh0LnBsYXkoKVxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcbiAgICBjb25zdCByZWZDb250ZXh0ID0gUmVhY3QudXNlUmVmPFRnZENvbnRleHQgfCBudWxsPihudWxsKVxcbiAgICBjb25zdCByZWZTY2VuZSA9IFJlYWN0LnVzZVJlZjxTY2VuZSB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IFttb2RlLCBzZXRNb2RlXSA9IFJlYWN0LnVzZVN0YXRlPE1vZGU+KERFRkFVTFRfU0VUVElOR1MubW9kZSlcXG4gICAgY29uc3QgW3N0cmVuZ3RoLCBzZXRTdHJlbmd0aF0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLnN0cmVuZ3RoKVxcbiAgICBjb25zdCBbZXhwb25lbnQsIHNldEV4cG9uZW50XSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MuZXhwb25lbnQpXFxuICAgIGNvbnN0IFtzaGFkaW5nLCBzZXRTaGFkaW5nXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1Muc2hhZGluZylcXG4gICAgY29uc3QgW2Nhdml0eSwgc2V0Q2F2aXR5XSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MuY2F2aXR5KVxcbiAgICBjb25zdCBbcmlkZ2UsIHNldFJpZGdlXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MucmlkZ2UpXFxuICAgIGNvbnN0IFt2YWxsZXksIHNldFZhbGxleV0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLnZhbGxleSlcXG4gICAgY29uc3QgW291dGxpbmUsIHNldE91dGxpbmVdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5vdXRsaW5lKVxcbiAgICBjb25zdCBbYW1iaWVudE9jY2x1c2lvbiwgc2V0QW1iaWVudE9jY2x1c2lvbl0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLmFtYmllbnRPY2NsdXNpb24pXFxuICAgIGNvbnN0IFthbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LCBzZXRBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5XSA9IFJlYWN0LnVzZVN0YXRlKFxcbiAgICAgICAgREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LFxcbiAgICApXFxuICAgIGNvbnN0IFthbWJpZW50T2NjbHVzaW9uQmx1ciwgc2V0QW1iaWVudE9jY2x1c2lvbkJsdXJdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uQmx1cilcXG4gICAgY29uc3QgW2FtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0LCBzZXRBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodF0gPSBSZWFjdC51c2VTdGF0ZShcXG4gICAgICAgIERFRkFVTFRfU0VUVElOR1MuYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsXFxuICAgIClcXG4gICAgY29uc3Qgc2V0dGluZ3M6IFNldHRpbmdzID0ge1xcbiAgICAgICAgbW9kZSxcXG4gICAgICAgIHN0cmVuZ3RoLFxcbiAgICAgICAgZXhwb25lbnQsXFxuICAgICAgICBzaGFkaW5nLFxcbiAgICAgICAgY2F2aXR5LFxcbiAgICAgICAgcmlkZ2UsXFxuICAgICAgICB2YWxsZXksXFxuICAgICAgICBvdXRsaW5lLFxcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbixcXG4gICAgICAgIGFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHksXFxuICAgICAgICBhbWJpZW50T2NjbHVzaW9uQmx1cixcXG4gICAgICAgIGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0LFxcbiAgICB9XFxuICAgIC8qKiBTb21lIG9wdGlvbnMgY2FuIG9ubHkgYmUgc2V0IGluIHRoZSBjb25zdHJ1Y3RvciBvZiB0aGUgZmlsdGVycy4gKi9cXG4gICAgY29uc3QgcmVidWlsZCA9IChjaGFuZ2VzOiBQYXJ0aWFsPFNldHRpbmdzPikgPT4ge1xcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cXG5cXG4gICAgICAgIE9iamVjdC5hc3NpZ24oc2NlbmUsIHJlYnVpbGRGaWx0ZXJzKGNvbnRleHQsIHNjZW5lLCB7IC4uLnNldHRpbmdzLCAuLi5jaGFuZ2VzIH0pKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlTW9kZUNoYW5nZSA9ICh2YWx1ZTogTW9kZSkgPT4ge1xcbiAgICAgICAgc2V0TW9kZSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseU1vZGUoc2NlbmUucGFpbnRlcnMsIHZhbHVlKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlU3RyZW5ndGhDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xcbiAgICAgICAgc2V0U3RyZW5ndGgodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxcblxcbiAgICAgICAgYXBwbHlTdHJlbmd0aChzY2VuZS5maWx0ZXJzLCB2YWx1ZSlcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZUV4cG9uZW50Q2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcXG4gICAgICAgIHNldEV4cG9uZW50KHZhbHVlKVxcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cXG5cXG4gICAgICAgIGFwcGx5RXhwb25lbnQoc2NlbmUuZmlsdGVycywgdmFsdWUpXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVDYXZpdHlDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcXG4gICAgICAgIHNldENhdml0eSh2YWx1ZSlcXG4gICAgICAgIHJlYnVpbGQoeyBjYXZpdHk6IHZhbHVlIH0pXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlT3V0bGluZUNoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xcbiAgICAgICAgc2V0T3V0bGluZSh2YWx1ZSlcXG4gICAgICAgIHJlYnVpbGQoeyBvdXRsaW5lOiB2YWx1ZSB9KVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZVNoYWRpbmdDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcXG4gICAgICAgIHNldFNoYWRpbmcodmFsdWUpXFxuICAgICAgICByZWJ1aWxkKHsgc2hhZGluZzogdmFsdWUgfSlcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XFxuICAgICAgICBzZXRBbWJpZW50T2NjbHVzaW9uKHZhbHVlKVxcbiAgICAgICAgcmVidWlsZCh7IGFtYmllbnRPY2NsdXNpb246IHZhbHVlIH0pXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlQW1iaWVudE9jY2x1c2lvbkJsdXJDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcXG4gICAgICAgIHNldEFtYmllbnRPY2NsdXNpb25CbHVyKHZhbHVlKVxcbiAgICAgICAgcmVidWlsZCh7IGFtYmllbnRPY2NsdXNpb25CbHVyOiB2YWx1ZSB9KVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZUFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0Q2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XFxuICAgICAgICBzZXRBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCh2YWx1ZSlcXG4gICAgICAgIHJlYnVpbGQoeyBhbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodDogdmFsdWUgfSlcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5Q2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcXG4gICAgICAgIHNldEFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxcblxcbiAgICAgICAgYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5KHNjZW5lLmZpbHRlcnMsIHZhbHVlKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlUmlkZ2VDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xcbiAgICAgICAgc2V0UmlkZ2UodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxcblxcbiAgICAgICAgYXBwbHlDYXZpdHkoc2NlbmUuZmlsdGVycywgdmFsdWUsIHZhbGxleSlcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZVZhbGxleUNoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBzZXRWYWxsZXkodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxcblxcbiAgICAgICAgYXBwbHlDYXZpdHkoc2NlbmUuZmlsdGVycywgcmlkZ2UsIHZhbHVlKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuICAgICAgICAgICAgICAgIHJlZkNvbnRleHQuY3VycmVudCA9IGNvbnRleHRcXG4gICAgICAgICAgICAgICAgaW5pdChjb250ZXh0LCBhc3NldHMsIHJlZlNjZW5lKVxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgYXNzZXRzPXt7XFxuICAgICAgICAgICAgICAgIGdsYjogeyBoZWxtZXQ6IEhlbG1ldFVSTCwgc3V6YW5uZTogU3V6YW5uZVVSTCB9LFxcbiAgICAgICAgICAgICAgICBpbWFnZToge1xcbiAgICAgICAgICAgICAgICAgICAgcG9zWDogUG9zWCxcXG4gICAgICAgICAgICAgICAgICAgIHBvc1k6IFBvc1ksXFxuICAgICAgICAgICAgICAgICAgICBwb3NaOiBQb3NaLFxcbiAgICAgICAgICAgICAgICAgICAgbmVnWDogTmVnWCxcXG4gICAgICAgICAgICAgICAgICAgIG5lZ1k6IE5lZ1ksXFxuICAgICAgICAgICAgICAgICAgICBuZWdaOiBOZWdaLFxcbiAgICAgICAgICAgICAgICB9LFxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG4gICAgICAgICAgICBnaXptbz5cXG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGZsZXhEaXJlY3Rpb249XFxcImNvbHVtblxcXCIgZ2FwPVxcXCJTXFxcIj5cXG4gICAgICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVxcXCJmbGV4XFxcIiBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIiBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiIGZsZXhXcmFwPVxcXCJ3cmFwXFxcIiBnYXA9XFxcIlNcXFwiPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXttb2RlfSBvbkNoYW5nZT17aGFuZGxlTW9kZUNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcInNreWJveFxcXCI+c2t5Ym94IHRleHR1cmU8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiY29sb3JcXFwiPnNreWJveCBjb2xvcjwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XFxcInNreWJveFN0cmVuZ3RoXFxcIiB2YWx1ZT17c3RyZW5ndGh9IG9uQ2hhbmdlPXtoYW5kbGVTdHJlbmd0aENoYW5nZX0gLz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XFxcInNreWJveEV4cG9uZW50XFxcIiB2YWx1ZT17ZXhwb25lbnR9IG9uQ2hhbmdlPXtoYW5kbGVFeHBvbmVudENoYW5nZX0gLz5cXG4gICAgICAgICAgICAgICAgPC9WaWV3UGFuZWw+XFxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cXFwiZmxleFxcXCIganVzdGlmeUNvbnRlbnQ9XFxcInNwYWNlLWFyb3VuZFxcXCIgYWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIiBmbGV4V3JhcD1cXFwid3JhcFxcXCIgZ2FwPVxcXCJTXFxcIj5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXtzaGFkaW5nfSBvbkNoYW5nZT17aGFuZGxlU2hhZGluZ0NoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgU2hhZGluZ1xcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e2Nhdml0eX0gb25DaGFuZ2U9e2hhbmRsZUNhdml0eUNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgQ2F2aXR5XFxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVxcXCJSaWRnZVxcXCIgdmFsdWU9e3JpZGdlfSBvbkNoYW5nZT17aGFuZGxlUmlkZ2VDaGFuZ2V9IGVuYWJsZWQ9e2Nhdml0eX0gLz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XFxcIlZhbGxleVxcXCIgdmFsdWU9e3ZhbGxleX0gb25DaGFuZ2U9e2hhbmRsZVZhbGxleUNoYW5nZX0gZW5hYmxlZD17Y2F2aXR5fSAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e291dGxpbmV9IG9uQ2hhbmdlPXtoYW5kbGVPdXRsaW5lQ2hhbmdlfSBlbmFibGVkPXtjYXZpdHl9PlxcbiAgICAgICAgICAgICAgICAgICAgICAgIE91dGxpbmVcXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cXG4gICAgICAgICAgICAgICAgPC9WaWV3UGFuZWw+XFxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cXFwiZmxleFxcXCIganVzdGlmeUNvbnRlbnQ9XFxcInNwYWNlLWFyb3VuZFxcXCIgYWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIiBmbGV4V3JhcD1cXFwid3JhcFxcXCIgZ2FwPVxcXCJTXFxcIj5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXthbWJpZW50T2NjbHVzaW9ufSBvbkNoYW5nZT17aGFuZGxlQW1iaWVudE9jY2x1c2lvbkNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgQW1iaWVudCBPY2NsdXNpb25cXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXJcXG4gICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD1cXFwiSW50ZW5zaXR5XFxcIlxcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXthbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5fVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5Q2hhbmdlfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIGVuYWJsZWQ9e2FtYmllbnRPY2NsdXNpb259XFxuICAgICAgICAgICAgICAgICAgICAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2hcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17YW1iaWVudE9jY2x1c2lvbkJsdXJ9XFxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUFtYmllbnRPY2NsdXNpb25CbHVyQ2hhbmdlfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIGVuYWJsZWQ9e2FtYmllbnRPY2NsdXNpb259PlxcbiAgICAgICAgICAgICAgICAgICAgICAgIEJsdXJcXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoXFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2FtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0fVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodENoYW5nZX1cXG4gICAgICAgICAgICAgICAgICAgICAgICBlbmFibGVkPXthbWJpZW50T2NjbHVzaW9uICYmIHNoYWRpbmd9PlxcbiAgICAgICAgICAgICAgICAgICAgICAgIENvbWJpbmUgd2l0aCBsaWdodFxcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgIDwvVmlldz5cXG4gICAgKVxcbn1cXG5cXG4vKipcXG4gKiBSZXBsYWNlIHRoZSBmaWx0ZXJzIGFuZCB0aGVpciBwYWludGVycywgYmVjYXVzZSBgc2hhZGluZ2AsIGBjYXZpdHlgIGFuZCBgYW1iaWVudE9jY2x1c2lvbmBcXG4gKiBjYW4gb25seSBiZSBzZXQgaW4gdGhlIGNvbnN0cnVjdG9yLlxcbiAqIFRoZSBwcmV2aW91cyBvbmVzLCBpZiBhbnksIGFyZSBkZWxldGVkLlxcbiAqL1xcbmZ1bmN0aW9uIHJlYnVpbGRGaWx0ZXJzKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBzY2VuZTogU2NlbmVCYXNlICYgUGFydGlhbDxTY2VuZUZpbHRlcnM+LFxcbiAgICBzZXR0aW5nczogU2V0dGluZ3MsXFxuKTogU2NlbmVGaWx0ZXJzIHtcXG4gICAgY29uc3QgeyBkZWZlcnJlZCwgc2t5Ym94LCBsaWdodCwgc2hhZG93LCBzdGF0ZSB9ID0gc2NlbmVcXG4gICAgLy8gVGhlIHBhaW50ZXJzIGRvIG5vdCBvd24gdGhlIGZpbHRlcnMsIHNvIHdlIGRlbGV0ZSBib3RoLlxcbiAgICBzdGF0ZS5yZW1vdmVBbGwoKVxcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKHNjZW5lLmZpbHRlcnMgPz8ge30pKSBmaWx0ZXIuZGVsZXRlKClcXG4gICAgY29uc3Qgc2hhZG93T3B0aW9ucyA9IHsgY2FtZXJhOiBzaGFkb3cuY2FtZXJhLCB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSB9XFxuICAgIGNvbnN0IGNhdml0eSA9IHNldHRpbmdzLmNhdml0eSA/IHsgcmlkZ2U6IHNldHRpbmdzLnJpZGdlLCB2YWxsZXk6IHNldHRpbmdzLnZhbGxleSwgb3V0bGluZTogc2V0dGluZ3Mub3V0bGluZSB9IDogdW5kZWZpbmVkXFxuICAgIGNvbnN0IGFtYmllbnRPY2NsdXNpb24gPSBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uXFxuICAgICAgICA/IHtcXG4gICAgICAgICAgICAgIGludGVuc2l0eTogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSxcXG4gICAgICAgICAgICAgIGJsdXI6IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25CbHVyLFxcbiAgICAgICAgICAgICAgY29tYmluZVdpdGhMaWdodDogc2V0dGluZ3MuYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQsXFxuICAgICAgICAgIH1cXG4gICAgICAgIDogdW5kZWZpbmVkXFxuICAgIGNvbnN0IGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+ID0ge1xcbiAgICAgICAgc2t5Ym94OiBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuICAgICAgICAgICAgc2hhZGluZzogc2V0dGluZ3Muc2hhZGluZyxcXG4gICAgICAgICAgICBza3lib3hUZXh0dXJlOiBza3lib3gsXFxuICAgICAgICAgICAgc2t5Ym94U3RyZW5ndGg6IHNldHRpbmdzLnN0cmVuZ3RoLFxcbiAgICAgICAgICAgIHNreWJveEV4cG9uZW50OiBzZXR0aW5ncy5leHBvbmVudCxcXG4gICAgICAgICAgICBsaWdodCxcXG4gICAgICAgICAgICBzaGFkb3c6IHNoYWRvd09wdGlvbnMsXFxuICAgICAgICAgICAgY2F2aXR5LFxcbiAgICAgICAgICAgIGFtYmllbnRPY2NsdXNpb24sXFxuICAgICAgICB9KSxcXG4gICAgICAgIC8vIEEgMcOXMSBjdWJlIHRleHR1cmUgaXMgY3JlYXRlZCBmcm9tIHRoaXMgY29sb3IuXFxuICAgICAgICBjb2xvcjogbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcbiAgICAgICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcbiAgICAgICAgICAgIHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzogZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxcbiAgICAgICAgICAgIHNoYWRpbmc6IHNldHRpbmdzLnNoYWRpbmcsXFxuICAgICAgICAgICAgc2t5Ym94VGV4dHVyZTogXFxcIiM3YWZcXFwiLFxcbiAgICAgICAgICAgIHNreWJveFN0cmVuZ3RoOiBzZXR0aW5ncy5zdHJlbmd0aCxcXG4gICAgICAgICAgICBza3lib3hFeHBvbmVudDogc2V0dGluZ3MuZXhwb25lbnQsXFxuICAgICAgICAgICAgbGlnaHQsXFxuICAgICAgICAgICAgc2hhZG93OiBzaGFkb3dPcHRpb25zLFxcbiAgICAgICAgICAgIGNhdml0eSxcXG4gICAgICAgICAgICBhbWJpZW50T2NjbHVzaW9uLFxcbiAgICAgICAgfSksXFxuICAgIH1cXG4gICAgY29uc3QgcGFpbnRlcnM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyRmlsdGVyPiA9IHtcXG4gICAgICAgIHNreWJveDogbWFrZVBhaW50ZXJGaWx0ZXIoY29udGV4dCwgZGVmZXJyZWQsIGZpbHRlcnMuc2t5Ym94KSxcXG4gICAgICAgIGNvbG9yOiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0LCBkZWZlcnJlZCwgZmlsdGVycy5jb2xvciksXFxuICAgIH1cXG4gICAgYXBwbHlNb2RlKHBhaW50ZXJzLCBzZXR0aW5ncy5tb2RlKVxcbiAgICBzdGF0ZS5hZGQocGFpbnRlcnMuc2t5Ym94LCBwYWludGVycy5jb2xvcilcXG4gICAgcmV0dXJuIHsgZmlsdGVycywgcGFpbnRlcnMgfVxcbn1cXG5cXG4vKipcXG4gKiBUaGUgYWxiZWRvIGlzIHRoZSBpbnB1dCB0ZXh0dXJlIG9mIHRoZSBmaWx0ZXIuXFxuICovXFxuZnVuY3Rpb24gbWFrZVBhaW50ZXJGaWx0ZXIoY29udGV4dDogVGdkQ29udGV4dCwgZGVmZXJyZWQ6IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsIGZpbHRlcjogVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKSB7XFxuICAgIHJldHVybiBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuICAgICAgICB0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxcbiAgICAgICAgZmlsdGVyczogW2ZpbHRlcl0sXFxuICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgfSlcXG59XFxuXFxuLyoqXFxuICogVGhlIGxpZ2h0IGlzIGF0IHRoZSB0b3AgbGVmdCBvZiB0aGUgaW5pdGlhbCBjYW1lcmEsXFxuICogYXQgYSBkaXN0YW5jZSBvZiA4IGZyb20gaXQsIGFuZCBsb29rcyBhdCB0aGUgY2FtZXJhJ3MgdGFyZ2V0LlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VTaGFkb3dDYW1lcmEoY29udGV4dDogVGdkQ29udGV4dCkge1xcbiAgICBjb25zdCB7IHRyYW5zZm8gfSA9IGNvbnRleHQuY2FtZXJhXFxuICAgIGNvbnN0IHRhcmdldCA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8ucG9zaXRpb24pXFxuICAgIGNvbnN0IG9mZnNldCA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8uYXhpc1kpLnN1YnRyYWN0KHRyYW5zZm8uYXhpc1gpLm5vcm1hbGl6ZSgpLnNjYWxlKDgpXFxuICAgIGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzModHJhbnNmby5hY3R1YWxQb3NpdGlvbikuYWRkKG9mZnNldClcXG4gICAgY29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QodGFyZ2V0KS5zaXplXFxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbiB9KSxcXG4gICAgICAgIC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxcbiAgICAgICAgc3BhY2VIZWlnaHQ6IDMsXFxuICAgICAgICBuZWFyOiBNYXRoLm1heCgwLjEsIGRpc3RhbmNlIC0gNSksXFxuICAgICAgICBmYXI6IGRpc3RhbmNlICsgNSxcXG4gICAgfSlcXG4gICAgbGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxcbiAgICAvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXFxuICAgIGxpZ2h0LnNjcmVlbldpZHRoID0gMVxcbiAgICBsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuICAgIHJldHVybiBsaWdodFxcbn1cXG5cXG5mdW5jdGlvbiBhcHBseU1vZGUocGFpbnRlcnM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyRmlsdGVyPiwgbW9kZTogTW9kZSkge1xcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhwYWludGVycykgYXMgTW9kZVtdKSB7XFxuICAgICAgICBwYWludGVyc1trZXldLmFjdGl2ZSA9IGtleSA9PT0gbW9kZVxcbiAgICB9XFxufVxcblxcbmZ1bmN0aW9uIGFwcGx5U3RyZW5ndGgoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIHN0cmVuZ3RoOiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xcbiAgICAgICAgZmlsdGVyLnNreWJveFN0cmVuZ3RoID0gc3RyZW5ndGhcXG4gICAgfVxcbn1cXG5cXG5mdW5jdGlvbiBhcHBseUV4cG9uZW50KGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCBleHBvbmVudDogbnVtYmVyKSB7XFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcXG4gICAgICAgIGZpbHRlci5za3lib3hFeHBvbmVudCA9IGV4cG9uZW50XFxuICAgIH1cXG59XFxuXFxuZnVuY3Rpb24gYXBwbHlDYXZpdHkoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIHJpZGdlOiBudW1iZXIsIHZhbGxleTogbnVtYmVyKSB7XFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcXG4gICAgICAgIGZpbHRlci5jYXZpdHlSaWRnZSA9IHJpZGdlXFxuICAgICAgICBmaWx0ZXIuY2F2aXR5VmFsbGV5ID0gdmFsbGV5XFxuICAgIH1cXG59XFxuXFxuZnVuY3Rpb24gYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5KGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCBpbnRlbnNpdHk6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XFxuICAgICAgICBmaWx0ZXIuYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSA9IGludGVuc2l0eVxcbiAgICB9XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuICAgIFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZEdlb21ldHJ5Qm94LFxuICAgIFRnZExpZ2h0LFxuICAgIFRnZE1hdGVyaWFsRmxhdCxcbiAgICBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxuICAgIHR5cGUgVGdkTWVzaFdpdGhUZXh0dXJlcyxcbiAgICBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXG4gICAgVGdkUGFpbnRlclNoYWRvdyxcbiAgICBUZ2RQYWludGVyU2t5Ym94LFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RUZXh0dXJlMkQsXG4gICAgVGdkVGV4dHVyZUN1YmUsXG4gICAgVGdkVHJhbnNmbyxcbiAgICBUZ2RWZWMzLFxuICAgIHRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwsXG4gICAgdGdkQ2FudmFzQ3JlYXRlR3JhZGllbnRIb3Jpem9udGFsLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHsgVmlld0lucHV0TnVtYmVyLCBWaWV3T3B0aW9ucywgVmlld1BhbmVsLCBWaWV3U3dpdGNoIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuaW1wb3J0IEhlbG1ldFVSTCBmcm9tIFwiQC9hc3NldHMvbWVzaC9oZWxtZXQuZ2xiXCJcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUtbG93LmdsYlwiXG5pbXBvcnQgUG9zWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWC53ZWJwXCJcbmltcG9ydCBQb3NZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NZLndlYnBcIlxuaW1wb3J0IFBvc1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1oud2VicFwiXG5pbXBvcnQgTmVnWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWC53ZWJwXCJcbmltcG9ydCBOZWdZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdZLndlYnBcIlxuaW1wb3J0IE5lZ1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1oud2VicFwiXG5cbnR5cGUgTW9kZSA9IFwic2t5Ym94XCIgfCBcImNvbG9yXCJcblxuLyoqIFdoYXQgdGhlIHVzZXIgY2FuIGNoYW5nZSBpbiB0aGUgcGFuZWwuICovXG5pbnRlcmZhY2UgU2V0dGluZ3Mge1xuICAgIG1vZGU6IE1vZGVcbiAgICBzdHJlbmd0aDogbnVtYmVyXG4gICAgZXhwb25lbnQ6IG51bWJlclxuICAgIHNoYWRpbmc6IGJvb2xlYW5cbiAgICBjYXZpdHk6IGJvb2xlYW5cbiAgICByaWRnZTogbnVtYmVyXG4gICAgdmFsbGV5OiBudW1iZXJcbiAgICBvdXRsaW5lOiBib29sZWFuXG4gICAgYW1iaWVudE9jY2x1c2lvbjogYm9vbGVhblxuICAgIGFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHk6IG51bWJlclxuICAgIGFtYmllbnRPY2NsdXNpb25CbHVyOiBib29sZWFuXG4gICAgYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQ6IGJvb2xlYW5cbn1cblxuY29uc3QgREVGQVVMVF9TRVRUSU5HUzogU2V0dGluZ3MgPSB7XG4gICAgbW9kZTogXCJza3lib3hcIixcbiAgICBzdHJlbmd0aDogMSxcbiAgICBleHBvbmVudDogMi4yLFxuICAgIHNoYWRpbmc6IHRydWUsXG4gICAgY2F2aXR5OiB0cnVlLFxuICAgIHJpZGdlOiAxLFxuICAgIHZhbGxleTogMSxcbiAgICBvdXRsaW5lOiB0cnVlLFxuICAgIGFtYmllbnRPY2NsdXNpb246IHRydWUsXG4gICAgYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eTogMSxcbiAgICBhbWJpZW50T2NjbHVzaW9uQmx1cjogdHJ1ZSxcbiAgICBhbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodDogZmFsc2UsXG59XG5cbi8qKlxuICogRXZlcnl0aGluZyB0aGUgZmlsdGVycyBuZWVkLCBzbyB3ZSBjYW4gcmVidWlsZCB0aGVtIHdoZW4gYHNoYWRpbmdgLCBgY2F2aXR5YFxuICogb3IgYGFtYmllbnRPY2NsdXNpb25gIGNoYW5nZXMuXG4gKi9cbmludGVyZmFjZSBTY2VuZUJhc2Uge1xuICAgIGRlZmVycmVkOiBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nXG4gICAgc2t5Ym94OiBUZ2RUZXh0dXJlQ3ViZVxuICAgIGxpZ2h0OiBUZ2RMaWdodFxuICAgIHNoYWRvdzogVGdkUGFpbnRlclNoYWRvd1xuICAgIC8qKiBQYXJlbnQgb2YgdGhlIGZpbHRlciBwYWludGVycy4gKi9cbiAgICBzdGF0ZTogVGdkUGFpbnRlclN0YXRlXG59XG5cbmludGVyZmFjZSBTY2VuZUZpbHRlcnMge1xuICAgIGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+XG4gICAgcGFpbnRlcnM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyRmlsdGVyPlxufVxuXG50eXBlIFNjZW5lID0gU2NlbmVCYXNlICYgU2NlbmVGaWx0ZXJzXG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIHJlZlNjZW5lOiB7IGN1cnJlbnQ6IFNjZW5lIHwgbnVsbCB9KSB7XG4gICAgLy8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuICAgIC8vIE1ldGFsbGljIGdyb3dzIGZyb20gbGVmdCB0byByaWdodCwgYW5kIHJvdWdobmVzcyBmcm9tIHRvcCB0byBib3R0b20uXG4gICAgY29uc3QgYm94OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFsxLCAwLjcsIDAuMiwgMV0gfSksXG4gICAgICAgIHRleHR1cmVzOiB7XG4gICAgICAgICAgICBtZXRhbGxpYzogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlR3JhZGllbnRIb3Jpem9udGFsKDY0LCBbXCIjMDAwXCIsIFwiI2ZmZlwiXSksXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIHJvdWdobmVzczogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCg2NCwgW1wiIzAwMFwiLCBcIiNmZmZcIl0pLFxuICAgICAgICAgICAgfSksXG4gICAgICAgIH0sXG4gICAgfVxuICAgIC8vIE9yYml0cyBvbiB0aGUgb3RoZXIgc2lkZSBvZiB0aGUgaGVsbWV0LCBpbiB0aGUgb3Bwb3NpdGUgZGlyZWN0aW9uLlxuICAgIC8vIFdpdGhvdXQgdGV4dHVyZXMsIG1ldGFsbGljIGlzIDAgYW5kIHJvdWdobmVzcyBpcyAwLjUuXG4gICAgY29uc3Qgc3V6YW5uZTogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKSxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDAsIDBdLCBkaXN0YW5jZTogMiB9KS5vcmJpdEFyb3VuZFkoTWF0aC5QSSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjYsIDAuMSwgMC4zLCAxXSB9KSxcbiAgICB9XG4gICAgLy8gZ2xURiBzdG9yZXMgbWV0YWxsaWMgaW4gQkxVRSBhbmQgcm91Z2huZXNzIGluIEdSRUVOLlxuICAgIGNvbnN0IHsgaGVsbWV0OiBhc3NldCB9ID0gYXNzZXRzLmdsYlxuICAgIGNvbnN0IGdsdGZNYXRlcmlhbCA9IGFzc2V0LmdldE1hdGVyaWFsKDApXG4gICAgY29uc3QgaW5kZXhCYXNlQ29sb3IgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDBcbiAgICBjb25zdCBpbmRleE1ldGFsbGljUm91Z2huZXNzID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzPy5tZXRhbGxpY1JvdWdobmVzc1RleHR1cmU/LmluZGV4ID8/IDBcbiAgICBjb25zdCBpbmRleE9jY2x1c2lvbiA9IGdsdGZNYXRlcmlhbC5vY2NsdXNpb25UZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgY29uc3QgaW5kZXhOb3JtYWxzID0gZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDBcbiAgICAvLyBUaGUgZW1pc3Npb24gdGV4dHVyZSBpcyBvcHRpb25hbCBpbiBnbFRGLlxuICAgIGNvbnN0IGluZGV4RW1pc3Npb24gPSBnbHRmTWF0ZXJpYWwuZW1pc3NpdmVUZXh0dXJlPy5pbmRleFxuICAgIGNvbnN0IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyA9IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE1ldGFsbGljUm91Z2huZXNzKVxuICAgIGNvbnN0IGhlbG1ldDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0Lm1ha2VHZW9tZXRyeSgpLFxuICAgICAgICB0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7XG4gICAgICAgICAgICB0ZXh0dXJlOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhCYXNlQ29sb3IpLFxuICAgICAgICB9KSxcbiAgICAgICAgdGV4dHVyZXM6IHtcbiAgICAgICAgICAgIG5vcm1hbHM6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE5vcm1hbHMpLFxuICAgICAgICAgICAgbWV0YWxsaWM6IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyxcbiAgICAgICAgICAgIG1ldGFsbGljQ2hhbm5lbDogXCJiXCIsXG4gICAgICAgICAgICByb3VnaG5lc3M6IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyxcbiAgICAgICAgICAgIHJvdWdobmVzc0NoYW5uZWw6IFwiZ1wiLFxuICAgICAgICAgICAgYmFrZWRBTzogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4T2NjbHVzaW9uKSxcbiAgICAgICAgICAgIGJha2VkQU9DaGFubmVsOiBcInJcIixcbiAgICAgICAgICAgIGVtaXNzaW9uOiBpbmRleEVtaXNzaW9uID09PSB1bmRlZmluZWQgPyB1bmRlZmluZWQgOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhFbWlzc2lvbiksXG4gICAgICAgIH0sXG4gICAgfVxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXM6IFtib3gsIHN1emFubmUsIGhlbG1ldF0gfSlcbiAgICBjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xuICAgICAgICBpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxuICAgICAgICBpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5wb3NZLFxuICAgICAgICBpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxuICAgICAgICBpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxuICAgICAgICBpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5uZWdZLFxuICAgICAgICBpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxuICAgIH0pXG4gICAgLy8gVGhlIHNoYWRvdyBjYW1lcmEgZGVwZW5kcyBvbiB0aGUgaW5pdGlhbCBwb3NpdGlvbiBvZiB0aGUgbWFpbiBjYW1lcmEuXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxuICAgIGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcbiAgICAgICAgY2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKGNvbnRleHQpLFxuICAgICAgICBtZXNoZXM6IFtib3gsIHN1emFubmUsIGhlbG1ldF0sXG4gICAgfSlcbiAgICAvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cbiAgICBjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcbiAgICBjb25zdCBsaWdodCA9IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMC45LCAwLjgsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KVxuICAgIC8vIE5vdGhpbmcgaXMgcGFpbnRlZCAoYWxwaGEgPSAwKSB3aGVyZSB0aGVyZSBpcyBubyBtZXNoLlxuICAgIGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgIGRlcHRoOiBcIm9mZlwiLFxuICAgICAgICBjdWxsOiBcIm9mZlwiLFxuICAgICAgICBibGVuZDogXCJhbHBoYVwiLFxuICAgIH0pXG4gICAgY29uc3QgYmFzZTogU2NlbmVCYXNlID0geyBkZWZlcnJlZCwgc2t5Ym94LCBsaWdodCwgc2hhZG93LCBzdGF0ZSB9XG4gICAgcmVmU2NlbmUuY3VycmVudCA9IHsgLi4uYmFzZSwgLi4ucmVidWlsZEZpbHRlcnMoY29udGV4dCwgYmFzZSwgREVGQVVMVF9TRVRUSU5HUykgfVxuICAgIGNvbnRleHQuYWRkKFxuICAgICAgICBzaGFkb3csXG4gICAgICAgIGRlZmVycmVkLFxuICAgICAgICBuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7IHRleHR1cmU6IHNreWJveCB9KSxcbiAgICAgICAgc3RhdGUsXG4gICAgICAgIChfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKSA9PiB7XG4gICAgICAgICAgICBib3gudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjA3MSkub3JiaXRBcm91bmRZKGRlbHRhICogMC4wOTQpXG4gICAgICAgICAgICBjb25zdCBzcGVlZCA9IC0wLjA2MjQ3ICogZGVsdGFcbiAgICAgICAgICAgIHN1emFubmUudHJhbnNmby5vcmJpdEFyb3VuZFgoc3BlZWQgKiAwLjYzKS5vcmJpdEFyb3VuZFkoc3BlZWQgKiAwLjg0KVxuICAgICAgICB9LFxuICAgIClcbiAgICBjb250ZXh0LnBsYXkoKVxuICAgIC8vICNlbmRcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcbiAgICBjb25zdCByZWZDb250ZXh0ID0gUmVhY3QudXNlUmVmPFRnZENvbnRleHQgfCBudWxsPihudWxsKVxuICAgIGNvbnN0IHJlZlNjZW5lID0gUmVhY3QudXNlUmVmPFNjZW5lIHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBbbW9kZSwgc2V0TW9kZV0gPSBSZWFjdC51c2VTdGF0ZTxNb2RlPihERUZBVUxUX1NFVFRJTkdTLm1vZGUpXG4gICAgY29uc3QgW3N0cmVuZ3RoLCBzZXRTdHJlbmd0aF0gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLnN0cmVuZ3RoKVxuICAgIGNvbnN0IFtleHBvbmVudCwgc2V0RXhwb25lbnRdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5leHBvbmVudClcbiAgICBjb25zdCBbc2hhZGluZywgc2V0U2hhZGluZ10gPSBSZWFjdC51c2VTdGF0ZShERUZBVUxUX1NFVFRJTkdTLnNoYWRpbmcpXG4gICAgY29uc3QgW2Nhdml0eSwgc2V0Q2F2aXR5XSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MuY2F2aXR5KVxuICAgIGNvbnN0IFtyaWRnZSwgc2V0UmlkZ2VdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5yaWRnZSlcbiAgICBjb25zdCBbdmFsbGV5LCBzZXRWYWxsZXldID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy52YWxsZXkpXG4gICAgY29uc3QgW291dGxpbmUsIHNldE91dGxpbmVdID0gUmVhY3QudXNlU3RhdGUoREVGQVVMVF9TRVRUSU5HUy5vdXRsaW5lKVxuICAgIGNvbnN0IFthbWJpZW50T2NjbHVzaW9uLCBzZXRBbWJpZW50T2NjbHVzaW9uXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MuYW1iaWVudE9jY2x1c2lvbilcbiAgICBjb25zdCBbYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSwgc2V0QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eV0gPSBSZWFjdC51c2VTdGF0ZShcbiAgICAgICAgREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5LFxuICAgIClcbiAgICBjb25zdCBbYW1iaWVudE9jY2x1c2lvbkJsdXIsIHNldEFtYmllbnRPY2NsdXNpb25CbHVyXSA9IFJlYWN0LnVzZVN0YXRlKERFRkFVTFRfU0VUVElOR1MuYW1iaWVudE9jY2x1c2lvbkJsdXIpXG4gICAgY29uc3QgW2FtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0LCBzZXRBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodF0gPSBSZWFjdC51c2VTdGF0ZShcbiAgICAgICAgREVGQVVMVF9TRVRUSU5HUy5hbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCxcbiAgICApXG4gICAgY29uc3Qgc2V0dGluZ3M6IFNldHRpbmdzID0ge1xuICAgICAgICBtb2RlLFxuICAgICAgICBzdHJlbmd0aCxcbiAgICAgICAgZXhwb25lbnQsXG4gICAgICAgIHNoYWRpbmcsXG4gICAgICAgIGNhdml0eSxcbiAgICAgICAgcmlkZ2UsXG4gICAgICAgIHZhbGxleSxcbiAgICAgICAgb3V0bGluZSxcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbixcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSxcbiAgICAgICAgYW1iaWVudE9jY2x1c2lvbkJsdXIsXG4gICAgICAgIGFtYmllbnRPY2NsdXNpb25Db21iaW5lV2l0aExpZ2h0LFxuICAgIH1cbiAgICAvKiogU29tZSBvcHRpb25zIGNhbiBvbmx5IGJlIHNldCBpbiB0aGUgY29uc3RydWN0b3Igb2YgdGhlIGZpbHRlcnMuICovXG4gICAgY29uc3QgcmVidWlsZCA9IChjaGFuZ2VzOiBQYXJ0aWFsPFNldHRpbmdzPikgPT4ge1xuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cblxuICAgICAgICBPYmplY3QuYXNzaWduKHNjZW5lLCByZWJ1aWxkRmlsdGVycyhjb250ZXh0LCBzY2VuZSwgeyAuLi5zZXR0aW5ncywgLi4uY2hhbmdlcyB9KSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZU1vZGVDaGFuZ2UgPSAodmFsdWU6IE1vZGUpID0+IHtcbiAgICAgICAgc2V0TW9kZSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZlNjZW5lLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlNb2RlKHNjZW5lLnBhaW50ZXJzLCB2YWx1ZSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVN0cmVuZ3RoQ2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcbiAgICAgICAgc2V0U3RyZW5ndGgodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGFwcGx5U3RyZW5ndGgoc2NlbmUuZmlsdGVycywgdmFsdWUpXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVFeHBvbmVudENoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIHNldEV4cG9uZW50KHZhbHVlKVxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cblxuICAgICAgICBhcHBseUV4cG9uZW50KHNjZW5lLmZpbHRlcnMsIHZhbHVlKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQ2F2aXR5Q2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XG4gICAgICAgIHNldENhdml0eSh2YWx1ZSlcbiAgICAgICAgcmVidWlsZCh7IGNhdml0eTogdmFsdWUgfSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlT3V0bGluZUNoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xuICAgICAgICBzZXRPdXRsaW5lKHZhbHVlKVxuICAgICAgICByZWJ1aWxkKHsgb3V0bGluZTogdmFsdWUgfSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlU2hhZGluZ0NoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xuICAgICAgICBzZXRTaGFkaW5nKHZhbHVlKVxuICAgICAgICByZWJ1aWxkKHsgc2hhZGluZzogdmFsdWUgfSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQW1iaWVudE9jY2x1c2lvbkNoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xuICAgICAgICBzZXRBbWJpZW50T2NjbHVzaW9uKHZhbHVlKVxuICAgICAgICByZWJ1aWxkKHsgYW1iaWVudE9jY2x1c2lvbjogdmFsdWUgfSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQW1iaWVudE9jY2x1c2lvbkJsdXJDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcbiAgICAgICAgc2V0QW1iaWVudE9jY2x1c2lvbkJsdXIodmFsdWUpXG4gICAgICAgIHJlYnVpbGQoeyBhbWJpZW50T2NjbHVzaW9uQmx1cjogdmFsdWUgfSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHRDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcbiAgICAgICAgc2V0QW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQodmFsdWUpXG4gICAgICAgIHJlYnVpbGQoeyBhbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodDogdmFsdWUgfSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQW1iaWVudE9jY2x1c2lvbkludGVuc2l0eUNoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIHNldEFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGFwcGx5QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eShzY2VuZS5maWx0ZXJzLCB2YWx1ZSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVJpZGdlQ2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcbiAgICAgICAgc2V0UmlkZ2UodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGFwcGx5Q2F2aXR5KHNjZW5lLmZpbHRlcnMsIHZhbHVlLCB2YWxsZXkpXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVWYWxsZXlDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xuICAgICAgICBzZXRWYWxsZXkodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGFwcGx5Q2F2aXR5KHNjZW5lLmZpbHRlcnMsIHJpZGdlLCB2YWx1ZSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIHJldHVybiAoXG4gICAgICAgIDxWaWV3XG4gICAgICAgICAgICBvblJlYWR5PXsoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpID0+IHtcbiAgICAgICAgICAgICAgICByZWZDb250ZXh0LmN1cnJlbnQgPSBjb250ZXh0XG4gICAgICAgICAgICAgICAgaW5pdChjb250ZXh0LCBhc3NldHMsIHJlZlNjZW5lKVxuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGFzc2V0cz17e1xuICAgICAgICAgICAgICAgIGdsYjogeyBoZWxtZXQ6IEhlbG1ldFVSTCwgc3V6YW5uZTogU3V6YW5uZVVSTCB9LFxuICAgICAgICAgICAgICAgIGltYWdlOiB7XG4gICAgICAgICAgICAgICAgICAgIHBvc1g6IFBvc1gsXG4gICAgICAgICAgICAgICAgICAgIHBvc1k6IFBvc1ksXG4gICAgICAgICAgICAgICAgICAgIHBvc1o6IFBvc1osXG4gICAgICAgICAgICAgICAgICAgIG5lZ1g6IE5lZ1gsXG4gICAgICAgICAgICAgICAgICAgIG5lZ1k6IE5lZ1ksXG4gICAgICAgICAgICAgICAgICAgIG5lZ1o6IE5lZ1osXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuICAgICAgICAgICAgZ2l6bW8+XG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XCJmbGV4XCIgZmxleERpcmVjdGlvbj1cImNvbHVtblwiIGdhcD1cIlNcIj5cbiAgICAgICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XCJmbGV4XCIganVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIiBhbGlnbkl0ZW1zPVwiY2VudGVyXCIgZmxleFdyYXA9XCJ3cmFwXCIgZ2FwPVwiU1wiPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgdmFsdWU9e21vZGV9IG9uQ2hhbmdlPXtoYW5kbGVNb2RlQ2hhbmdlfT5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwic2t5Ym94XCI+c2t5Ym94IHRleHR1cmU8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiY29sb3JcIj5za3lib3ggY29sb3I8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlciBsYWJlbD1cInNreWJveFN0cmVuZ3RoXCIgdmFsdWU9e3N0cmVuZ3RofSBvbkNoYW5nZT17aGFuZGxlU3RyZW5ndGhDaGFuZ2V9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XCJza3lib3hFeHBvbmVudFwiIHZhbHVlPXtleHBvbmVudH0gb25DaGFuZ2U9e2hhbmRsZUV4cG9uZW50Q2hhbmdlfSAvPlxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBmbGV4V3JhcD1cIndyYXBcIiBnYXA9XCJTXCI+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXtzaGFkaW5nfSBvbkNoYW5nZT17aGFuZGxlU2hhZGluZ0NoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgICAgICBTaGFkaW5nXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e2Nhdml0eX0gb25DaGFuZ2U9e2hhbmRsZUNhdml0eUNoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgICAgICBDYXZpdHlcbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVwiUmlkZ2VcIiB2YWx1ZT17cmlkZ2V9IG9uQ2hhbmdlPXtoYW5kbGVSaWRnZUNoYW5nZX0gZW5hYmxlZD17Y2F2aXR5fSAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVwiVmFsbGV5XCIgdmFsdWU9e3ZhbGxleX0gb25DaGFuZ2U9e2hhbmRsZVZhbGxleUNoYW5nZX0gZW5hYmxlZD17Y2F2aXR5fSAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17b3V0bGluZX0gb25DaGFuZ2U9e2hhbmRsZU91dGxpbmVDaGFuZ2V9IGVuYWJsZWQ9e2Nhdml0eX0+XG4gICAgICAgICAgICAgICAgICAgICAgICBPdXRsaW5lXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cbiAgICAgICAgICAgICAgICA8L1ZpZXdQYW5lbD5cbiAgICAgICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XCJmbGV4XCIganVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIiBhbGlnbkl0ZW1zPVwiY2VudGVyXCIgZmxleFdyYXA9XCJ3cmFwXCIgZ2FwPVwiU1wiPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17YW1iaWVudE9jY2x1c2lvbn0gb25DaGFuZ2U9e2hhbmRsZUFtYmllbnRPY2NsdXNpb25DaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICAgICAgQW1iaWVudCBPY2NsdXNpb25cbiAgICAgICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyXG4gICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD1cIkludGVuc2l0eVwiXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17YW1iaWVudE9jY2x1c2lvbkludGVuc2l0eX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5Q2hhbmdlfVxuICAgICAgICAgICAgICAgICAgICAgICAgZW5hYmxlZD17YW1iaWVudE9jY2x1c2lvbn1cbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2hcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXthbWJpZW50T2NjbHVzaW9uQmx1cn1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVBbWJpZW50T2NjbHVzaW9uQmx1ckNoYW5nZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGVuYWJsZWQ9e2FtYmllbnRPY2NsdXNpb259PlxuICAgICAgICAgICAgICAgICAgICAgICAgQmx1clxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17YW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHR9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlQW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHRDaGFuZ2V9XG4gICAgICAgICAgICAgICAgICAgICAgICBlbmFibGVkPXthbWJpZW50T2NjbHVzaW9uICYmIHNoYWRpbmd9PlxuICAgICAgICAgICAgICAgICAgICAgICAgQ29tYmluZSB3aXRoIGxpZ2h0XG4gICAgICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cbiAgICAgICAgICAgICAgICA8L1ZpZXdQYW5lbD5cbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICA8L1ZpZXc+XG4gICAgKVxufVxuXG4vLyAjYmVnaW4gcmVidWlsZEZpbHRlcnMoKVxuLyoqXG4gKiBSZXBsYWNlIHRoZSBmaWx0ZXJzIGFuZCB0aGVpciBwYWludGVycywgYmVjYXVzZSBgc2hhZGluZ2AsIGBjYXZpdHlgIGFuZCBgYW1iaWVudE9jY2x1c2lvbmBcbiAqIGNhbiBvbmx5IGJlIHNldCBpbiB0aGUgY29uc3RydWN0b3IuXG4gKiBUaGUgcHJldmlvdXMgb25lcywgaWYgYW55LCBhcmUgZGVsZXRlZC5cbiAqL1xuZnVuY3Rpb24gcmVidWlsZEZpbHRlcnMoXG4gICAgY29udGV4dDogVGdkQ29udGV4dCxcbiAgICBzY2VuZTogU2NlbmVCYXNlICYgUGFydGlhbDxTY2VuZUZpbHRlcnM+LFxuICAgIHNldHRpbmdzOiBTZXR0aW5ncyxcbik6IFNjZW5lRmlsdGVycyB7XG4gICAgY29uc3QgeyBkZWZlcnJlZCwgc2t5Ym94LCBsaWdodCwgc2hhZG93LCBzdGF0ZSB9ID0gc2NlbmVcbiAgICAvLyBUaGUgcGFpbnRlcnMgZG8gbm90IG93biB0aGUgZmlsdGVycywgc28gd2UgZGVsZXRlIGJvdGguXG4gICAgc3RhdGUucmVtb3ZlQWxsKClcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKHNjZW5lLmZpbHRlcnMgPz8ge30pKSBmaWx0ZXIuZGVsZXRlKClcbiAgICBjb25zdCBzaGFkb3dPcHRpb25zID0geyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH1cbiAgICBjb25zdCBjYXZpdHkgPSBzZXR0aW5ncy5jYXZpdHkgPyB7IHJpZGdlOiBzZXR0aW5ncy5yaWRnZSwgdmFsbGV5OiBzZXR0aW5ncy52YWxsZXksIG91dGxpbmU6IHNldHRpbmdzLm91dGxpbmUgfSA6IHVuZGVmaW5lZFxuICAgIGNvbnN0IGFtYmllbnRPY2NsdXNpb24gPSBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uXG4gICAgICAgID8ge1xuICAgICAgICAgICAgICBpbnRlbnNpdHk6IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHksXG4gICAgICAgICAgICAgIGJsdXI6IHNldHRpbmdzLmFtYmllbnRPY2NsdXNpb25CbHVyLFxuICAgICAgICAgICAgICBjb21iaW5lV2l0aExpZ2h0OiBzZXR0aW5ncy5hbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCxcbiAgICAgICAgICB9XG4gICAgICAgIDogdW5kZWZpbmVkXG4gICAgY29uc3QgZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4gPSB7XG4gICAgICAgIHNreWJveDogbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XG4gICAgICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXG4gICAgICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcbiAgICAgICAgICAgIHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzogZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxuICAgICAgICAgICAgc2hhZGluZzogc2V0dGluZ3Muc2hhZGluZyxcbiAgICAgICAgICAgIHNreWJveFRleHR1cmU6IHNreWJveCxcbiAgICAgICAgICAgIHNreWJveFN0cmVuZ3RoOiBzZXR0aW5ncy5zdHJlbmd0aCxcbiAgICAgICAgICAgIHNreWJveEV4cG9uZW50OiBzZXR0aW5ncy5leHBvbmVudCxcbiAgICAgICAgICAgIGxpZ2h0LFxuICAgICAgICAgICAgc2hhZG93OiBzaGFkb3dPcHRpb25zLFxuICAgICAgICAgICAgY2F2aXR5LFxuICAgICAgICAgICAgYW1iaWVudE9jY2x1c2lvbixcbiAgICAgICAgfSksXG4gICAgICAgIC8vIEEgMcOXMSBjdWJlIHRleHR1cmUgaXMgY3JlYXRlZCBmcm9tIHRoaXMgY29sb3IuXG4gICAgICAgIGNvbG9yOiBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcbiAgICAgICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcbiAgICAgICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxuICAgICAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXG4gICAgICAgICAgICBzaGFkaW5nOiBzZXR0aW5ncy5zaGFkaW5nLFxuICAgICAgICAgICAgc2t5Ym94VGV4dHVyZTogXCIjN2FmXCIsXG4gICAgICAgICAgICBza3lib3hTdHJlbmd0aDogc2V0dGluZ3Muc3RyZW5ndGgsXG4gICAgICAgICAgICBza3lib3hFeHBvbmVudDogc2V0dGluZ3MuZXhwb25lbnQsXG4gICAgICAgICAgICBsaWdodCxcbiAgICAgICAgICAgIHNoYWRvdzogc2hhZG93T3B0aW9ucyxcbiAgICAgICAgICAgIGNhdml0eSxcbiAgICAgICAgICAgIGFtYmllbnRPY2NsdXNpb24sXG4gICAgICAgIH0pLFxuICAgIH1cbiAgICBjb25zdCBwYWludGVyczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJGaWx0ZXI+ID0ge1xuICAgICAgICBza3lib3g6IG1ha2VQYWludGVyRmlsdGVyKGNvbnRleHQsIGRlZmVycmVkLCBmaWx0ZXJzLnNreWJveCksXG4gICAgICAgIGNvbG9yOiBtYWtlUGFpbnRlckZpbHRlcihjb250ZXh0LCBkZWZlcnJlZCwgZmlsdGVycy5jb2xvciksXG4gICAgfVxuICAgIGFwcGx5TW9kZShwYWludGVycywgc2V0dGluZ3MubW9kZSlcbiAgICBzdGF0ZS5hZGQocGFpbnRlcnMuc2t5Ym94LCBwYWludGVycy5jb2xvcilcbiAgICByZXR1cm4geyBmaWx0ZXJzLCBwYWludGVycyB9XG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBtYWtlUGFpbnRlckZpbHRlcigpXG4vKipcbiAqIFRoZSBhbGJlZG8gaXMgdGhlIGlucHV0IHRleHR1cmUgb2YgdGhlIGZpbHRlci5cbiAqL1xuZnVuY3Rpb24gbWFrZVBhaW50ZXJGaWx0ZXIoY29udGV4dDogVGdkQ29udGV4dCwgZGVmZXJyZWQ6IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsIGZpbHRlcjogVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKSB7XG4gICAgcmV0dXJuIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcbiAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcbiAgICAgICAgZmlsdGVyczogW2ZpbHRlcl0sXG4gICAgICAgIGZsaXBZOiB0cnVlLFxuICAgIH0pXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBtYWtlU2hhZG93Q2FtZXJhKClcbi8qKlxuICogVGhlIGxpZ2h0IGlzIGF0IHRoZSB0b3AgbGVmdCBvZiB0aGUgaW5pdGlhbCBjYW1lcmEsXG4gKiBhdCBhIGRpc3RhbmNlIG9mIDggZnJvbSBpdCwgYW5kIGxvb2tzIGF0IHRoZSBjYW1lcmEncyB0YXJnZXQuXG4gKi9cbmZ1bmN0aW9uIG1ha2VTaGFkb3dDYW1lcmEoY29udGV4dDogVGdkQ29udGV4dCkge1xuICAgIGNvbnN0IHsgdHJhbnNmbyB9ID0gY29udGV4dC5jYW1lcmFcbiAgICBjb25zdCB0YXJnZXQgPSBuZXcgVGdkVmVjMyh0cmFuc2ZvLnBvc2l0aW9uKVxuICAgIGNvbnN0IG9mZnNldCA9IG5ldyBUZ2RWZWMzKHRyYW5zZm8uYXhpc1kpLnN1YnRyYWN0KHRyYW5zZm8uYXhpc1gpLm5vcm1hbGl6ZSgpLnNjYWxlKDgpXG4gICAgY29uc3QgcG9zaXRpb24gPSBuZXcgVGdkVmVjMyh0cmFuc2ZvLmFjdHVhbFBvc2l0aW9uKS5hZGQob2Zmc2V0KVxuICAgIGNvbnN0IGRpc3RhbmNlID0gbmV3IFRnZFZlYzMocG9zaXRpb24pLnN1YnRyYWN0KHRhcmdldCkuc2l6ZVxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAsIHBvc2l0aW9uIH0pLFxuICAgICAgICAvLyBIYWxmIG9mIHRoZSBoZWlnaHQgb2YgdGhlIHZpc2libGUgYXJlYS5cbiAgICAgICAgc3BhY2VIZWlnaHQ6IDMsXG4gICAgICAgIG5lYXI6IE1hdGgubWF4KDAuMSwgZGlzdGFuY2UgLSA1KSxcbiAgICAgICAgZmFyOiBkaXN0YW5jZSArIDUsXG4gICAgfSlcbiAgICBsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXG4gICAgLy8gU3F1YXJlIHNoYWRvdyB0ZXh0dXJlLlxuICAgIGxpZ2h0LnNjcmVlbldpZHRoID0gMVxuICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcbiAgICByZXR1cm4gbGlnaHRcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGFwcGx5TW9kZSgpXG5mdW5jdGlvbiBhcHBseU1vZGUocGFpbnRlcnM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyRmlsdGVyPiwgbW9kZTogTW9kZSkge1xuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHBhaW50ZXJzKSBhcyBNb2RlW10pIHtcbiAgICAgICAgcGFpbnRlcnNba2V5XS5hY3RpdmUgPSBrZXkgPT09IG1vZGVcbiAgICB9XG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBhcHBseVN0cmVuZ3RoKClcbmZ1bmN0aW9uIGFwcGx5U3RyZW5ndGgoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIHN0cmVuZ3RoOiBudW1iZXIpIHtcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBPYmplY3QudmFsdWVzKGZpbHRlcnMpKSB7XG4gICAgICAgIGZpbHRlci5za3lib3hTdHJlbmd0aCA9IHN0cmVuZ3RoXG4gICAgfVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gYXBwbHlFeHBvbmVudCgpXG5mdW5jdGlvbiBhcHBseUV4cG9uZW50KGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCBleHBvbmVudDogbnVtYmVyKSB7XG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xuICAgICAgICBmaWx0ZXIuc2t5Ym94RXhwb25lbnQgPSBleHBvbmVudFxuICAgIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGFwcGx5Q2F2aXR5KClcbmZ1bmN0aW9uIGFwcGx5Q2F2aXR5KGZpbHRlcnM6IFJlY29yZDxNb2RlLCBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmc+LCByaWRnZTogbnVtYmVyLCB2YWxsZXk6IG51bWJlcikge1xuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIE9iamVjdC52YWx1ZXMoZmlsdGVycykpIHtcbiAgICAgICAgZmlsdGVyLmNhdml0eVJpZGdlID0gcmlkZ2VcbiAgICAgICAgZmlsdGVyLmNhdml0eVZhbGxleSA9IHZhbGxleVxuICAgIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGFwcGx5QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSgpXG5mdW5jdGlvbiBhcHBseUFtYmllbnRPY2NsdXNpb25JbnRlbnNpdHkoZmlsdGVyczogUmVjb3JkPE1vZGUsIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZz4sIGludGVuc2l0eTogbnVtYmVyKSB7XG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgT2JqZWN0LnZhbHVlcyhmaWx0ZXJzKSkge1xuICAgICAgICBmaWx0ZXIuYW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSA9IGludGVuc2l0eVxuICAgIH1cbn1cbi8vICNlbmRcbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ2FtZXJhT3J0aG9ncmFwaGljIiwiVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkR2VvbWV0cnlCb3giLCJUZ2RMaWdodCIsIlRnZE1hdGVyaWFsRmxhdCIsIlRnZE1hdGVyaWFsRmxhdFRleHR1cmUiLCJUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJTaGFkb3ciLCJUZ2RQYWludGVyU2t5Ym94IiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVGV4dHVyZUN1YmUiLCJUZ2RUcmFuc2ZvIiwiVGdkVmVjMyIsInRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwiLCJ0Z2RDYW52YXNDcmVhdGVHcmFkaWVudEhvcml6b250YWwiLCJWaWV3SW5wdXROdW1iZXIiLCJWaWV3T3B0aW9ucyIsIlZpZXdQYW5lbCIsIlZpZXdTd2l0Y2giLCJSZWFjdCIsIlZpZXciLCJIZWxtZXRVUkwiLCJTdXphbm5lVVJMIiwiUG9zWCIsIlBvc1kiLCJQb3NaIiwiTmVnWCIsIk5lZ1kiLCJOZWdaIiwiREVGQVVMVF9TRVRUSU5HUyIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwicmVmU2NlbmUiLCJfZ2x0Zk1hdGVyaWFsX3Bick1ldGFsbGljUm91Z2huZXNzX2Jhc2VDb2xvclRleHR1cmUiLCJfZ2x0Zk1hdGVyaWFsX3Bick1ldGFsbGljUm91Z2huZXNzX21ldGFsbGljUm91Z2huZXNzVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfb2NjbHVzaW9uVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfbm9ybWFsVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfZW1pc3NpdmVUZXh0dXJlIiwiYm94Iiwic3V6YW5uZSIsIk1hdGgiLCJfYXNzZXRzX2dsYiIsImFzc2V0IiwiZ2x0Zk1hdGVyaWFsIiwiaW5kZXhCYXNlQ29sb3IiLCJpbmRleE1ldGFsbGljUm91Z2huZXNzIiwiaW5kZXhPY2NsdXNpb24iLCJpbmRleE5vcm1hbHMiLCJpbmRleEVtaXNzaW9uIiwidGV4dHVyZU1ldGFsbGljUm91Z2huZXNzIiwiaGVsbWV0IiwidW5kZWZpbmVkIiwiZGVmZXJyZWQiLCJza3lib3giLCJzaGFkb3ciLCJtYWtlU2hhZG93Q2FtZXJhIiwiX3NoYWRvd19jYW1lcmFfdHJhbnNmb19heGlzWiIsImx4IiwibHkiLCJseiIsImxpZ2h0Iiwic3RhdGUiLCJiYXNlIiwicmVidWlsZEZpbHRlcnMiLCJfdGltZSIsImRlbHRhIiwic3BlZWQiLCJyZWZDb250ZXh0IiwiX1JlYWN0X3VzZVN0YXRlIiwibW9kZSIsInNldE1vZGUiLCJfUmVhY3RfdXNlU3RhdGUxIiwic3RyZW5ndGgiLCJzZXRTdHJlbmd0aCIsIl9SZWFjdF91c2VTdGF0ZTIiLCJleHBvbmVudCIsInNldEV4cG9uZW50IiwiX1JlYWN0X3VzZVN0YXRlMyIsInNoYWRpbmciLCJzZXRTaGFkaW5nIiwiX1JlYWN0X3VzZVN0YXRlNCIsImNhdml0eSIsInNldENhdml0eSIsIl9SZWFjdF91c2VTdGF0ZTUiLCJyaWRnZSIsInNldFJpZGdlIiwiX1JlYWN0X3VzZVN0YXRlNiIsInZhbGxleSIsInNldFZhbGxleSIsIl9SZWFjdF91c2VTdGF0ZTciLCJvdXRsaW5lIiwic2V0T3V0bGluZSIsIl9SZWFjdF91c2VTdGF0ZTgiLCJhbWJpZW50T2NjbHVzaW9uIiwic2V0QW1iaWVudE9jY2x1c2lvbiIsIl9SZWFjdF91c2VTdGF0ZTkiLCJhbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5Iiwic2V0QW1iaWVudE9jY2x1c2lvbkludGVuc2l0eSIsIl9SZWFjdF91c2VTdGF0ZTEwIiwiYW1iaWVudE9jY2x1c2lvbkJsdXIiLCJzZXRBbWJpZW50T2NjbHVzaW9uQmx1ciIsIl9SZWFjdF91c2VTdGF0ZTExIiwiYW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHQiLCJzZXRBbWJpZW50T2NjbHVzaW9uQ29tYmluZVdpdGhMaWdodCIsInNldHRpbmdzIiwicmVidWlsZCIsImNoYW5nZXMiLCJzY2VuZSIsIk9iamVjdCIsImhhbmRsZU1vZGVDaGFuZ2UiLCJ2YWx1ZSIsImFwcGx5TW9kZSIsImhhbmRsZVN0cmVuZ3RoQ2hhbmdlIiwiYXBwbHlTdHJlbmd0aCIsImhhbmRsZUV4cG9uZW50Q2hhbmdlIiwiYXBwbHlFeHBvbmVudCIsImhhbmRsZUNhdml0eUNoYW5nZSIsImhhbmRsZU91dGxpbmVDaGFuZ2UiLCJoYW5kbGVTaGFkaW5nQ2hhbmdlIiwiaGFuZGxlQW1iaWVudE9jY2x1c2lvbkNoYW5nZSIsImhhbmRsZUFtYmllbnRPY2NsdXNpb25CbHVyQ2hhbmdlIiwiaGFuZGxlQW1iaWVudE9jY2x1c2lvbkNvbWJpbmVXaXRoTGlnaHRDaGFuZ2UiLCJoYW5kbGVBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5Q2hhbmdlIiwiYXBwbHlBbWJpZW50T2NjbHVzaW9uSW50ZW5zaXR5IiwiaGFuZGxlUmlkZ2VDaGFuZ2UiLCJhcHBseUNhdml0eSIsImhhbmRsZVZhbGxleUNoYW5nZSIsIm9uUmVhZHkiLCJfc2NlbmVfZmlsdGVycyIsIl9pdGVyYXRvckVycm9yIiwiZmlsdGVyIiwic2hhZG93T3B0aW9ucyIsImZpbHRlcnMiLCJwYWludGVycyIsIm1ha2VQYWludGVyRmlsdGVyIiwidHJhbnNmbyIsInRhcmdldCIsIm9mZnNldCIsInBvc2l0aW9uIiwiZGlzdGFuY2UiLCJrZXkiLCJpbnRlbnNpdHkiLCJWaWV3QnV0dG9uIiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ2Y7QUFFbEMsSUFBTUUsUUFBUTtJQUFDLHNCQUFxQjtJQUFvb0ksb0JBQW1CO0lBQXlrRix1QkFBc0I7SUFBMlUsc0JBQXFCO0lBQTI0QixlQUFjO0lBQThMLG1CQUFrQjtJQUFzTSxtQkFBa0I7SUFBc00saUJBQWdCO0lBQWlQLG9DQUFtQztBQUFtTztBQUN4b1MsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCwwQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ011QjtBQUM0RDtBQUMxRDtBQUNnQztBQUNUO0FBQ007QUFDSTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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