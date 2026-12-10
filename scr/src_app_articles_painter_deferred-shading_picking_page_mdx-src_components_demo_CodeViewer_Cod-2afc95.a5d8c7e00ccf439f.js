"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_deferred-shading_picking_page_mdx-src_components_demo_CodeViewer_Cod-2afc95"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
29730(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _picking_demo__rspack_import_2 = __webpack_require__(14496);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    const textureBackground = makeBackgroundTexture(context)\n    // A ring of objects, with an id from 1 to COUNT.\n    const colors: TgdVec4[] = []\n    const materials: TgdMaterialToon[] = []\n    const children: TgdMesh[] = []\n    const box = new TgdGeometryBox({ sizeX: 0.6, sizeY: 0.6, sizeZ: 0.6 })\n    const sphere = new TgdGeometrySphereIco({ radius: 0.4, subdivisions: 2 })\n    const suzanne = new TgdGeometryGltf({ data: assets.glb.suzanne })\n    // We alternate: box > sphere > suzanne > box > ...\n    const geometries = [box, sphere, suzanne]\n    // Suzanne is about 2 units wide: we scale it down to the size of the others.\n    const scales = [1, 1, 0.35]\n    for (let index = 0; index < COUNT; index++) {\n        const angle = (2 * Math.PI * index) / COUNT\n        const color = TgdColor.fromHSL(index / COUNT, 0.8, 0.5).toVec4()\n        const material = new TgdMaterialToon({ color, shades: 4, specularSharpness: 0.5 })\n        const scale = scales[index % scales.length]\n        colors.push(color)\n        materials.push(material)\n        children.push({\n            id: index + 1,\n            geometry: geometries[index % geometries.length],\n            material,\n            transfo: new TgdTransfo({\n                position: [2 * Math.cos(angle), 0, 2 * Math.sin(angle)],\n                scale: [scale, scale, scale],\n            }),\n            visible: true,\n        })\n    }\n    const root: TgdMesh = { transfo: new TgdTransfo(), visible: true, children }\n    // This mesh has no id: it cannot be picked, but it hides the objects behind it.\n    // It does not belong to the rotating root, so it keeps facing the initial camera.\n    const plane: TgdMesh = {\n        geometry: new TgdGeometryPlane({ sizeX: 2.4, sizeY: 2.4 }),\n        material: new TgdMaterialFlatTexture({ texture: textureBackground }),\n        transfo: new TgdTransfo(),\n        visible: true,\n    }\n    const deferred = new TgdPainterDeferredShading(context, {\n        meshes: [root, plane],\n        enableIDs: true,\n    })\n    const animations = new Animations(context, children)\n    // Last position of the pointer, in screen space (between -1 and +1).\n    const pointer = { x: 0, y: 0 }\n    context.inputs.pointer.eventHover.addListener((event) => {\n        pointer.x = event.current.x\n        pointer.y = event.current.y\n    })\n    context.inputs.pointer.eventTap.addListener((event) => {\n        const id = deferred.readID(event.x, event.y)\n        if (id > 0) {\n            const index = id - 1\n            colors[index] = TgdColor.fromHSL(Math.random(), 1, 0.5).toVec4()\n        }\n    })\n    context.add(\n        (_time: number, delta: number) => {\n            root.transfo.orbitAroundY(delta * 0.2)\n        },\n        deferred,\n        // The objects move, so we pick at every frame, even if the pointer does not move.\n        () => {\n            const index = deferred.readID(pointer.x, pointer.y)\n            animations.hover(index)\n            onHover(index)\n        },\n        new TgdPainterClear(context, { depth: 1 }),\n        new TgdPainterBackground(context, {\n            texture: textureBackground,\n        }),\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [\n                new TgdPainterFilter(context, {\n                    texture: deferred.textureAlbedo,\n                    filters: [\n                        new TgdFilterDeferredShading(context, {\n                            ...deferred,\n                            cavity: {},\n                            shading: false,\n                        }),\n                    ],\n                }),\n            ],\n            // children: [new TgdPainterBackground(context, { texture: deferred.textureAlbedo, scaleY: -1 })],\n        }),\n    )\n    context.camera.transfo.orbitAroundX(-0.4)\n    plane.transfo.orientation = context.camera.transfo.orientation\n    context.camera.fitSpaceAtTarget(5.5, 5.5)\n    context.play()",
    "highlight()": "/**\n * The hovered object is painted in white, the others with their own color.\n */\nfunction highlight(materials: TgdMaterialToon[], colors: TgdVec4[], highlights: TgdVec4[], id: number) {\n    for (let index = 0; index < materials.length; index++) {\n        materials[index].color = index + 1 === id ? highlights[index] : colors[index]\n    }\n}\n\nfunction highlightColor(input: TgdVec4): TgdVec4 {\n    const color = new TgdColor(input)\n    // color.R += 0.5 * (1 - color.R)\n    // color.G += 0.5 * (1 - color.G)\n    // color.B += 0.5 * (1 - color.B)\n    color.R *= 0.5\n    color.G *= 0.5\n    color.B *= 0.5\n    return color.toVec4()\n}"
};
var FULL = "import {\n    TgdAnimation,\n    tgdCalcMix,\n    tgdCanvasCreateWithContext2D,\n    TgdColor,\n    type TgdContext,\n    TgdFilter,\n    TgdFilterDeferredShading,\n    TgdFilterVerbatim,\n    TgdGeometryBox,\n    TgdGeometryGltf,\n    TgdGeometryPlane,\n    TgdGeometrySphereIco,\n    TgdMaterial,\n    TgdMaterialDiffuse,\n    TgdMaterialFlatTexture,\n    TgdMaterialToon,\n    type TgdMesh,\n    TgdPainterBackground,\n    TgdPainterClear,\n    TgdPainterDeferredShading,\n    TgdPainterFilter,\n    TgdPainterState,\n    TgdTexture2D,\n    TgdTransfo,\n    TgdVec4,\n} from \"@tolokoban/tgd\"\nimport { ViewOptions, ViewPanel, ViewSwitch } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\n\ntype Resolution = \"1\" | \"1/2\" | \"1/4\" | \"1/8\"\n\nconst RESOLUTIONS: Record<Resolution, number> = {\n    \"1\": 1,\n    \"1/2\": 1 / 2,\n    \"1/4\": 1 / 4,\n    \"1/8\": 1 / 8,\n}\n\nconst COUNT = 12\n\nfunction init(context: TgdContext, assets: Assets, onHover: (id: number) => void): TgdPainterDeferredShading {\n    const textureBackground = makeBackgroundTexture(context)\n    // A ring of objects, with an id from 1 to COUNT.\n    const colors: TgdVec4[] = []\n    const materials: TgdMaterialToon[] = []\n    const children: TgdMesh[] = []\n    const box = new TgdGeometryBox({ sizeX: 0.6, sizeY: 0.6, sizeZ: 0.6 })\n    const sphere = new TgdGeometrySphereIco({ radius: 0.4, subdivisions: 2 })\n    const suzanne = new TgdGeometryGltf({ data: assets.glb.suzanne })\n    // We alternate: box > sphere > suzanne > box > ...\n    const geometries = [box, sphere, suzanne]\n    // Suzanne is about 2 units wide: we scale it down to the size of the others.\n    const scales = [1, 1, 0.35]\n    for (let index = 0; index < COUNT; index++) {\n        const angle = (2 * Math.PI * index) / COUNT\n        const color = TgdColor.fromHSL(index / COUNT, 0.8, 0.5).toVec4()\n        const material = new TgdMaterialToon({ color, shades: 4, specularSharpness: 0.5 })\n        const scale = scales[index % scales.length]\n        colors.push(color)\n        materials.push(material)\n        children.push({\n            id: index + 1,\n            geometry: geometries[index % geometries.length],\n            material,\n            transfo: new TgdTransfo({\n                position: [2 * Math.cos(angle), 0, 2 * Math.sin(angle)],\n                scale: [scale, scale, scale],\n            }),\n            visible: true,\n        })\n    }\n    const root: TgdMesh = { transfo: new TgdTransfo(), visible: true, children }\n    // This mesh has no id: it cannot be picked, but it hides the objects behind it.\n    // It does not belong to the rotating root, so it keeps facing the initial camera.\n    const plane: TgdMesh = {\n        geometry: new TgdGeometryPlane({ sizeX: 2.4, sizeY: 2.4 }),\n        material: new TgdMaterialFlatTexture({ texture: textureBackground }),\n        transfo: new TgdTransfo(),\n        visible: true,\n    }\n    const deferred = new TgdPainterDeferredShading(context, {\n        meshes: [root, plane],\n        enableIDs: true,\n    })\n    const animations = new Animations(context, children)\n    // Last position of the pointer, in screen space (between -1 and +1).\n    const pointer = { x: 0, y: 0 }\n    context.inputs.pointer.eventHover.addListener((event) => {\n        pointer.x = event.current.x\n        pointer.y = event.current.y\n    })\n    context.inputs.pointer.eventTap.addListener((event) => {\n        const id = deferred.readID(event.x, event.y)\n        if (id > 0) {\n            const index = id - 1\n            colors[index] = TgdColor.fromHSL(Math.random(), 1, 0.5).toVec4()\n        }\n    })\n    context.add(\n        (_time: number, delta: number) => {\n            root.transfo.orbitAroundY(delta * 0.2)\n        },\n        deferred,\n        // The objects move, so we pick at every frame, even if the pointer does not move.\n        () => {\n            const index = deferred.readID(pointer.x, pointer.y)\n            animations.hover(index)\n            onHover(index)\n        },\n        new TgdPainterClear(context, { depth: 1 }),\n        new TgdPainterBackground(context, {\n            texture: textureBackground,\n        }),\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [\n                new TgdPainterFilter(context, {\n                    texture: deferred.textureAlbedo,\n                    filters: [\n                        new TgdFilterDeferredShading(context, {\n                            ...deferred,\n                            cavity: {},\n                            shading: false,\n                        }),\n                    ],\n                }),\n            ],\n            // children: [new TgdPainterBackground(context, { texture: deferred.textureAlbedo, scaleY: -1 })],\n        }),\n    )\n    context.camera.transfo.orbitAroundX(-0.4)\n    plane.transfo.orientation = context.camera.transfo.orientation\n    context.camera.fitSpaceAtTarget(5.5, 5.5)\n    context.play()\n    return deferred\n}\n\nexport default function Demo() {\n    const refDeferred = React.useRef<TgdPainterDeferredShading | null>(null)\n    const [hovered, setHovered] = React.useState(0)\n    const [enableIDs, setEnableIDs] = React.useState(true)\n    const [resolution, setResolution] = React.useState<Resolution>(\"1\")\n    const handleEnableIDsChange = (value: boolean) => {\n        setEnableIDs(value)\n        const deferred = refDeferred.current\n        if (deferred) deferred.enableIDs = value\n    }\n    const handleResolutionChange = (value: Resolution) => {\n        setResolution(value)\n        const deferred = refDeferred.current\n        if (deferred) deferred.resolutionIDs = RESOLUTIONS[value]\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                refDeferred.current = init(context, assets, setHovered)\n            }}\n            assets={{ glb: { suzanne: SuzanneURL } }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                <ViewSwitch value={enableIDs} onChange={handleEnableIDsChange}>\n                    enableIDs\n                </ViewSwitch>\n                <ViewOptions value={resolution} onChange={handleResolutionChange}>\n                    <div key=\"1\">1</div>\n                    <div key=\"1/2\">1/2</div>\n                    <div key=\"1/4\">1/4</div>\n                    <div key=\"1/8\">1/8</div>\n                </ViewOptions>\n                <div>{hovered > 0 ? `Hovered id: ${hovered}` : \"Nothing hovered\"}</div>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * The hovered object is painted in white, the others with their own color.\n */\nfunction highlight(materials: TgdMaterialToon[], colors: TgdVec4[], highlights: TgdVec4[], id: number) {\n    for (let index = 0; index < materials.length; index++) {\n        materials[index].color = index + 1 === id ? highlights[index] : colors[index]\n    }\n}\n\nfunction highlightColor(input: TgdVec4): TgdVec4 {\n    const color = new TgdColor(input)\n    // color.R += 0.5 * (1 - color.R)\n    // color.G += 0.5 * (1 - color.G)\n    // color.B += 0.5 * (1 - color.B)\n    color.R *= 0.5\n    color.G *= 0.5\n    color.B *= 0.5\n    return color.toVec4()\n}\n\nfunction makeBackgroundTexture(context: TgdContext): TgdTexture2D {\n    const W = 2048\n    const H = 2048\n    const { canvas, ctx } = tgdCanvasCreateWithContext2D(W, H)\n\n    ctx.fillStyle = new TgdColor(0.2, 0.3, 0.4, 1).toString()\n    ctx.fillRect(0, 0, W, H)\n    ctx.font = `${Math.min(W, H) / 10}px serif`\n    ctx.fillStyle = new TgdColor(0.8, 0.6, 0.4, 1).toString()\n    ctx.fillText(\"Pick an object\", W / 6, H / 4)\n    const texture = new TgdTexture2D(context).loadBitmap(canvas)\n    return texture\n}\n\nclass Animations {\n    private readonly animations = new Map<\n        number,\n        {\n            index: number\n            time: number\n            anim: TgdAnimation | null\n        }\n    >()\n\n    constructor(\n        private readonly context: TgdContext,\n        private readonly meshes: TgdMesh[],\n    ) {}\n\n    hover(index: number) {\n        const DURATION = 500\n        const time = Date.now()\n        for (const [key, val] of this.animations.entries()) {\n            if (key === index) continue\n\n            if (val.anim) {\n                const mesh = this.meshes[val.index]\n                if (!mesh) continue\n\n                this.context.animCancel(val.anim)\n                val.anim = null\n                const duration = Math.min(DURATION, Math.abs(val.time - time))\n                const scale = mesh.transfo.scale.x\n                this.context.animSchedule({\n                    duration,\n                    action: (alpha) => {\n                        const s = tgdCalcMix(scale, 1, alpha)\n                        mesh.transfo.scale.set([s, s, s])\n                    },\n                })\n            }\n        }\n        if (!this.animations.has(index)) {\n            const mesh = this.meshes[index]\n            if (mesh) {\n                const anim: TgdAnimation = {\n                    duration: DURATION,\n                    action: (alpha) => {\n                        const s = tgdCalcMix(1, 2, alpha)\n                        mesh.transfo.scale.set([s, s, s])\n                    },\n                }\n                this.context.animSchedule(anim)\n                this.animations.delete(index)\n                this.animations.set(index, {\n                    anim,\n                    index,\n                    time: Date.now(),\n                })\n            }\n        }\n    }\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_picking_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
14496(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_4 = __webpack_require__(21278);
/* import */ var _components_demo_Tgd__rspack_import_5 = __webpack_require__(43475);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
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






var RESOLUTIONS = {
    "1": 1,
    "1/2": 1 / 2,
    "1/4": 1 / 4,
    "1/8": 1 / 8
};
var COUNT = 12;
function init(context, assets, onHover) {
    // #begin Initializing WebGL
    var textureBackground = makeBackgroundTexture(context);
    // A ring of objects, with an id from 1 to COUNT.
    var colors = [];
    var materials = [];
    var children = [];
    var box = new _tolokoban_tgd__rspack_import_1.TgdGeometryBox({
        sizeX: 0.6,
        sizeY: 0.6,
        sizeZ: 0.6
    });
    var sphere = new _tolokoban_tgd__rspack_import_1.TgdGeometrySphereIco({
        radius: 0.4,
        subdivisions: 2
    });
    var suzanne = new _tolokoban_tgd__rspack_import_1.TgdGeometryGltf({
        data: assets.glb.suzanne
    });
    // We alternate: box > sphere > suzanne > box > ...
    var geometries = [
        box,
        sphere,
        suzanne
    ];
    // Suzanne is about 2 units wide: we scale it down to the size of the others.
    var scales = [
        1,
        1,
        0.35
    ];
    for(var index = 0; index < COUNT; index++){
        var angle = 2 * Math.PI * index / COUNT;
        var color = _tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(index / COUNT, 0.8, 0.5).toVec4();
        var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialToon({
            color: color,
            shades: 4,
            specularSharpness: 0.5
        });
        var scale = scales[index % scales.length];
        colors.push(color);
        materials.push(material);
        children.push({
            id: index + 1,
            geometry: geometries[index % geometries.length],
            material: material,
            transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
                position: [
                    2 * Math.cos(angle),
                    0,
                    2 * Math.sin(angle)
                ],
                scale: [
                    scale,
                    scale,
                    scale
                ]
            }),
            visible: true
        });
    }
    var root = {
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo(),
        visible: true,
        children: children
    };
    // This mesh has no id: it cannot be picked, but it hides the objects behind it.
    // It does not belong to the rotating root, so it keeps facing the initial camera.
    var plane = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryPlane({
            sizeX: 2.4,
            sizeY: 2.4
        }),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlatTexture({
            texture: textureBackground
        }),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo(),
        visible: true
    };
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: [
            root,
            plane
        ],
        enableIDs: true
    });
    var animations = new Animations(context, children);
    // Last position of the pointer, in screen space (between -1 and +1).
    var pointer = {
        x: 0,
        y: 0
    };
    context.inputs.pointer.eventHover.addListener(function(event) {
        pointer.x = event.current.x;
        pointer.y = event.current.y;
    });
    context.inputs.pointer.eventTap.addListener(function(event) {
        var id = deferred.readID(event.x, event.y);
        if (id > 0) {
            var index = id - 1;
            colors[index] = _tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(Math.random(), 1, 0.5).toVec4();
        }
    });
    context.add(function(_time, delta) {
        root.transfo.orbitAroundY(delta * 0.2);
    }, deferred, // The objects move, so we pick at every frame, even if the pointer does not move.
    function() {
        var index = deferred.readID(pointer.x, pointer.y);
        animations.hover(index);
        onHover(index);
    }, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterBackground(context, {
        texture: textureBackground
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "alpha",
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: deferred.textureAlbedo,
                filters: [
                    new _tolokoban_tgd__rspack_import_1.TgdFilterDeferredShading(context, _object_spread_props(_object_spread({}, deferred), {
                        cavity: {},
                        shading: false
                    }))
                ]
            })
        ]
    }));
    context.camera.transfo.orbitAroundX(-0.4);
    plane.transfo.orientation = context.camera.transfo.orientation;
    context.camera.fitSpaceAtTarget(5.5, 5.5);
    context.play();
    // #end
    return deferred;
}
function Demo() {
    var refDeferred = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(0), 2), hovered = _React_useState[0], setHovered = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(true), 2), enableIDs = _React_useState1[0], setEnableIDs = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState("1"), 2), resolution = _React_useState2[0], setResolution = _React_useState2[1];
    var handleEnableIDsChange = function handleEnableIDsChange(value) {
        setEnableIDs(value);
        var deferred = refDeferred.current;
        if (deferred) deferred.enableIDs = value;
    };
    var handleResolutionChange = function handleResolutionChange(value) {
        setResolution(value);
        var deferred = refDeferred.current;
        if (deferred) deferred.resolutionIDs = RESOLUTIONS[value];
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_5["default"], {
        onReady: function onReady(context, assets) {
            refDeferred.current = init(context, assets, setHovered);
        },
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_glb__rspack_import_4
            }
        },
        controller: {
            inertiaOrbit: 1000
        },
        gizmo: true,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "S",
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                    value: enableIDs,
                    onChange: handleEnableIDsChange,
                    children: "enableIDs"
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                    lineNumber: 169,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    value: resolution,
                    onChange: handleResolutionChange,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1"
                        }, "1", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                            lineNumber: 173,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1/2"
                        }, "1/2", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                            lineNumber: 174,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1/4"
                        }, "1/4", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                            lineNumber: 175,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1/8"
                        }, "1/8", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                            lineNumber: 176,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                    lineNumber: 172,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    children: hovered > 0 ? "Hovered id: ".concat(hovered) : "Nothing hovered"
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
                    lineNumber: 178,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
            lineNumber: 168,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/_picking/picking.demo.tsx",
        lineNumber: 161,
        columnNumber: 9
    }, this);
}
// #begin highlight()
/**
 * The hovered object is painted in white, the others with their own color.
 */ function highlight(materials, colors, highlights, id) {
    for(var index = 0; index < materials.length; index++){
        materials[index].color = index + 1 === id ? highlights[index] : colors[index];
    }
}
function highlightColor(input) {
    var color = new _tolokoban_tgd__rspack_import_1.TgdColor(input);
    // color.R += 0.5 * (1 - color.R)
    // color.G += 0.5 * (1 - color.G)
    // color.B += 0.5 * (1 - color.B)
    color.R *= 0.5;
    color.G *= 0.5;
    color.B *= 0.5;
    return color.toVec4();
}
// #end
function makeBackgroundTexture(context) {
    var W = 2048;
    var H = 2048;
    var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateWithContext2D)(W, H), canvas = _tgdCanvasCreateWithContext2D.canvas, ctx = _tgdCanvasCreateWithContext2D.ctx;
    ctx.fillStyle = new _tolokoban_tgd__rspack_import_1.TgdColor(0.2, 0.3, 0.4, 1).toString();
    ctx.fillRect(0, 0, W, H);
    ctx.font = "".concat(Math.min(W, H) / 10, "px serif");
    ctx.fillStyle = new _tolokoban_tgd__rspack_import_1.TgdColor(0.8, 0.6, 0.4, 1).toString();
    ctx.fillText("Pick an object", W / 6, H / 4);
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(canvas);
    return texture;
}
var Animations = /*#__PURE__*/ function() {
    "use strict";
    function Animations(context, meshes) {
        _class_call_check(this, Animations);
        _define_property(this, "context", void 0);
        _define_property(this, "meshes", void 0);
        _define_property(this, "animations", void 0);
        this.context = context;
        this.meshes = meshes;
        this.animations = new Map();
    }
    _create_class(Animations, [
        {
            key: "hover",
            value: function hover(index) {
                var DURATION = 500;
                var time = Date.now();
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    var _this, _loop = function() {
                        var _step_value = _sliced_to_array(_step.value, 2), key = _step_value[0], val = _step_value[1];
                        if (key === index) return "continue";
                        if (val.anim) {
                            var mesh = _this.meshes[val.index];
                            if (!mesh) return "continue";
                            _this.context.animCancel(val.anim);
                            val.anim = null;
                            var duration = Math.min(DURATION, Math.abs(val.time - time));
                            var scale = mesh.transfo.scale.x;
                            _this.context.animSchedule({
                                duration: duration,
                                action: function action(alpha) {
                                    var s = (0,_tolokoban_tgd__rspack_import_1.tgdCalcMix)(scale, 1, alpha);
                                    mesh.transfo.scale.set([
                                        s,
                                        s,
                                        s
                                    ]);
                                }
                            });
                        }
                    };
                    for(var _iterator = this.animations.entries()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_this = this, _loop();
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
                if (!this.animations.has(index)) {
                    var mesh = this.meshes[index];
                    if (mesh) {
                        var anim = {
                            duration: DURATION,
                            action: function action(alpha) {
                                var s = (0,_tolokoban_tgd__rspack_import_1.tgdCalcMix)(1, 2, alpha);
                                mesh.transfo.scale.set([
                                    s,
                                    s,
                                    s
                                ]);
                            }
                        };
                        this.context.animSchedule(anim);
                        this.animations.delete(index);
                        this.animations.set(index, {
                            anim: anim,
                            index: index,
                            time: Date.now()
                        });
                    }
                }
            }
        }
    ]);
    return Animations;
}();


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
8335(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _picking__rspack_import_1 = __webpack_require__(29730);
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
        p: "p",
        pre: "pre",
        span: "span"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: [
                    "Object picking with ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdPainterDeferredShading.html",
                        children: "TgdPainterDeferredShading"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 3,
                        columnNumber: 23
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Move the pointer over the objects to highlight them.\nClick to change their color."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_picking__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Give an ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "id"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    " greater than 0 to the meshes you want to pick, and set the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "enableIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 10,
                        columnNumber: 73
                    }, this),
                    " option.\nA second pass then writes the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "id"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 11,
                        columnNumber: 31
                    }, this),
                    " of these meshes in ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 11,
                        columnNumber: 55
                    }, this),
                    " (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "R32UI"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 11,
                        columnNumber: 69
                    }, this),
                    "), and 0 everywhere else.\nThe meshes without ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "id"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 12,
                        columnNumber: 20
                    }, this),
                    " (like the big grey sphere) are not painted in this pass,\nbut they still hide the objects behind them, because the pass is tested against ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureDepth"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 13,
                        columnNumber: 81
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        " deferred = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdPainterDeferredShading"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        "(context, {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "meshes"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        ": [{ ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "id"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        ", geometry, material, transfo, ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "visible"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-literal",
                            children: "true"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        " }],\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "enableIDs"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-literal",
                            children: "true"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        ",\n})\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Same coordinates as the pointer events: between -1 and +1."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        " id = deferred.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "readID"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
                        }, this),
                        "(x, y)\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                    lineNumber: 15,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "readID()"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 24,
                        columnNumber: 1
                    }, this),
                    " reads the result of the last ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "paint()"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 24,
                        columnNumber: 41
                    }, this),
                    ". It stalls the GPU pipeline, so call it at most once per frame.\nIn this demo, it is called at every frame because the objects move even if the pointer does not."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 24,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "If ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "enableIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 27,
                        columnNumber: 4
                    }, this),
                    " is a number, it sets the resolution of ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 27,
                        columnNumber: 55
                    }, this),
                    " relative to the other textures:\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "1/4"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 28,
                        columnNumber: 1
                    }, this),
                    " divides its width and height by 4. The pass is cheaper, but the borders of the objects are less precise.\nBoth can be changed at runtime with the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "enableIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 29,
                        columnNumber: 41
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "resolutionIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                        lineNumber: 29,
                        columnNumber: 57
                    }, this),
                    " fields."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The materials are ignored in this pass. A material that moves the vertices in its vertex shader will give wrong IDs."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 31,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 33,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter/deferred-shading",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                    lineNumber: 35,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
                lineNumber: 35,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/picking/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9kZWZlcnJlZC1zaGFkaW5nX3BpY2tpbmdfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZC0yYWZjOTUuYTVkOGM3ZTAwY2NmNDM5Zi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9kZWZlcnJlZC1zaGFkaW5nL3BpY2tpbmcvX3BpY2tpbmcvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2RlZmVycmVkLXNoYWRpbmcvcGlja2luZy9fcGlja2luZy9waWNraW5nLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2RlZmVycmVkLXNoYWRpbmcvcGlja2luZy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vcGlja2luZy5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIiAgICBjb25zdCB0ZXh0dXJlQmFja2dyb3VuZCA9IG1ha2VCYWNrZ3JvdW5kVGV4dHVyZShjb250ZXh0KVxcbiAgICAvLyBBIHJpbmcgb2Ygb2JqZWN0cywgd2l0aCBhbiBpZCBmcm9tIDEgdG8gQ09VTlQuXFxuICAgIGNvbnN0IGNvbG9yczogVGdkVmVjNFtdID0gW11cXG4gICAgY29uc3QgbWF0ZXJpYWxzOiBUZ2RNYXRlcmlhbFRvb25bXSA9IFtdXFxuICAgIGNvbnN0IGNoaWxkcmVuOiBUZ2RNZXNoW10gPSBbXVxcbiAgICBjb25zdCBib3ggPSBuZXcgVGdkR2VvbWV0cnlCb3goeyBzaXplWDogMC42LCBzaXplWTogMC42LCBzaXplWjogMC42IH0pXFxuICAgIGNvbnN0IHNwaGVyZSA9IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC40LCBzdWJkaXZpc2lvbnM6IDIgfSlcXG4gICAgY29uc3Qgc3V6YW5uZSA9IG5ldyBUZ2RHZW9tZXRyeUdsdGYoeyBkYXRhOiBhc3NldHMuZ2xiLnN1emFubmUgfSlcXG4gICAgLy8gV2UgYWx0ZXJuYXRlOiBib3ggPiBzcGhlcmUgPiBzdXphbm5lID4gYm94ID4gLi4uXFxuICAgIGNvbnN0IGdlb21ldHJpZXMgPSBbYm94LCBzcGhlcmUsIHN1emFubmVdXFxuICAgIC8vIFN1emFubmUgaXMgYWJvdXQgMiB1bml0cyB3aWRlOiB3ZSBzY2FsZSBpdCBkb3duIHRvIHRoZSBzaXplIG9mIHRoZSBvdGhlcnMuXFxuICAgIGNvbnN0IHNjYWxlcyA9IFsxLCAxLCAwLjM1XVxcbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgQ09VTlQ7IGluZGV4KyspIHtcXG4gICAgICAgIGNvbnN0IGFuZ2xlID0gKDIgKiBNYXRoLlBJICogaW5kZXgpIC8gQ09VTlRcXG4gICAgICAgIGNvbnN0IGNvbG9yID0gVGdkQ29sb3IuZnJvbUhTTChpbmRleCAvIENPVU5ULCAwLjgsIDAuNSkudG9WZWM0KClcXG4gICAgICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsVG9vbih7IGNvbG9yLCBzaGFkZXM6IDQsIHNwZWN1bGFyU2hhcnBuZXNzOiAwLjUgfSlcXG4gICAgICAgIGNvbnN0IHNjYWxlID0gc2NhbGVzW2luZGV4ICUgc2NhbGVzLmxlbmd0aF1cXG4gICAgICAgIGNvbG9ycy5wdXNoKGNvbG9yKVxcbiAgICAgICAgbWF0ZXJpYWxzLnB1c2gobWF0ZXJpYWwpXFxuICAgICAgICBjaGlsZHJlbi5wdXNoKHtcXG4gICAgICAgICAgICBpZDogaW5kZXggKyAxLFxcbiAgICAgICAgICAgIGdlb21ldHJ5OiBnZW9tZXRyaWVzW2luZGV4ICUgZ2VvbWV0cmllcy5sZW5ndGhdLFxcbiAgICAgICAgICAgIG1hdGVyaWFsLFxcbiAgICAgICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHtcXG4gICAgICAgICAgICAgICAgcG9zaXRpb246IFsyICogTWF0aC5jb3MoYW5nbGUpLCAwLCAyICogTWF0aC5zaW4oYW5nbGUpXSxcXG4gICAgICAgICAgICAgICAgc2NhbGU6IFtzY2FsZSwgc2NhbGUsIHNjYWxlXSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgfSlcXG4gICAgfVxcbiAgICBjb25zdCByb290OiBUZ2RNZXNoID0geyB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLCB2aXNpYmxlOiB0cnVlLCBjaGlsZHJlbiB9XFxuICAgIC8vIFRoaXMgbWVzaCBoYXMgbm8gaWQ6IGl0IGNhbm5vdCBiZSBwaWNrZWQsIGJ1dCBpdCBoaWRlcyB0aGUgb2JqZWN0cyBiZWhpbmQgaXQuXFxuICAgIC8vIEl0IGRvZXMgbm90IGJlbG9uZyB0byB0aGUgcm90YXRpbmcgcm9vdCwgc28gaXQga2VlcHMgZmFjaW5nIHRoZSBpbml0aWFsIGNhbWVyYS5cXG4gICAgY29uc3QgcGxhbmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMi40LCBzaXplWTogMi40IH0pLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHsgdGV4dHVyZTogdGV4dHVyZUJhY2tncm91bmQgfSksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgIG1lc2hlczogW3Jvb3QsIHBsYW5lXSxcXG4gICAgICAgIGVuYWJsZUlEczogdHJ1ZSxcXG4gICAgfSlcXG4gICAgY29uc3QgYW5pbWF0aW9ucyA9IG5ldyBBbmltYXRpb25zKGNvbnRleHQsIGNoaWxkcmVuKVxcbiAgICAvLyBMYXN0IHBvc2l0aW9uIG9mIHRoZSBwb2ludGVyLCBpbiBzY3JlZW4gc3BhY2UgKGJldHdlZW4gLTEgYW5kICsxKS5cXG4gICAgY29uc3QgcG9pbnRlciA9IHsgeDogMCwgeTogMCB9XFxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRIb3Zlci5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcXG4gICAgICAgIHBvaW50ZXIueCA9IGV2ZW50LmN1cnJlbnQueFxcbiAgICAgICAgcG9pbnRlci55ID0gZXZlbnQuY3VycmVudC55XFxuICAgIH0pXFxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuICAgICAgICBjb25zdCBpZCA9IGRlZmVycmVkLnJlYWRJRChldmVudC54LCBldmVudC55KVxcbiAgICAgICAgaWYgKGlkID4gMCkge1xcbiAgICAgICAgICAgIGNvbnN0IGluZGV4ID0gaWQgLSAxXFxuICAgICAgICAgICAgY29sb3JzW2luZGV4XSA9IFRnZENvbG9yLmZyb21IU0woTWF0aC5yYW5kb20oKSwgMSwgMC41KS50b1ZlYzQoKVxcbiAgICAgICAgfVxcbiAgICB9KVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIChfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKSA9PiB7XFxuICAgICAgICAgICAgcm9vdC50cmFuc2ZvLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuMilcXG4gICAgICAgIH0sXFxuICAgICAgICBkZWZlcnJlZCxcXG4gICAgICAgIC8vIFRoZSBvYmplY3RzIG1vdmUsIHNvIHdlIHBpY2sgYXQgZXZlcnkgZnJhbWUsIGV2ZW4gaWYgdGhlIHBvaW50ZXIgZG9lcyBub3QgbW92ZS5cXG4gICAgICAgICgpID0+IHtcXG4gICAgICAgICAgICBjb25zdCBpbmRleCA9IGRlZmVycmVkLnJlYWRJRChwb2ludGVyLngsIHBvaW50ZXIueSlcXG4gICAgICAgICAgICBhbmltYXRpb25zLmhvdmVyKGluZGV4KVxcbiAgICAgICAgICAgIG9uSG92ZXIoaW5kZXgpXFxuICAgICAgICB9LFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiB0ZXh0dXJlQmFja2dyb3VuZCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICAgICAgZGVwdGg6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGN1bGw6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuICAgICAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbXFxuICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC4uLmRlZmVycmVkLFxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXZpdHk6IHt9LFxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzaGFkaW5nOiBmYWxzZSxcXG4gICAgICAgICAgICAgICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICAgICAgICAgIF0sXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIF0sXFxuICAgICAgICAgICAgLy8gY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwgeyB0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLCBzY2FsZVk6IC0xIH0pXSxcXG4gICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JiaXRBcm91bmRYKC0wLjQpXFxuICAgIHBsYW5lLnRyYW5zZm8ub3JpZW50YXRpb24gPSBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNS41LCA1LjUpXFxuICAgIGNvbnRleHQucGxheSgpXCIsXCJoaWdobGlnaHQoKVwiOlwiLyoqXFxuICogVGhlIGhvdmVyZWQgb2JqZWN0IGlzIHBhaW50ZWQgaW4gd2hpdGUsIHRoZSBvdGhlcnMgd2l0aCB0aGVpciBvd24gY29sb3IuXFxuICovXFxuZnVuY3Rpb24gaGlnaGxpZ2h0KG1hdGVyaWFsczogVGdkTWF0ZXJpYWxUb29uW10sIGNvbG9yczogVGdkVmVjNFtdLCBoaWdobGlnaHRzOiBUZ2RWZWM0W10sIGlkOiBudW1iZXIpIHtcXG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IG1hdGVyaWFscy5sZW5ndGg7IGluZGV4KyspIHtcXG4gICAgICAgIG1hdGVyaWFsc1tpbmRleF0uY29sb3IgPSBpbmRleCArIDEgPT09IGlkID8gaGlnaGxpZ2h0c1tpbmRleF0gOiBjb2xvcnNbaW5kZXhdXFxuICAgIH1cXG59XFxuXFxuZnVuY3Rpb24gaGlnaGxpZ2h0Q29sb3IoaW5wdXQ6IFRnZFZlYzQpOiBUZ2RWZWM0IHtcXG4gICAgY29uc3QgY29sb3IgPSBuZXcgVGdkQ29sb3IoaW5wdXQpXFxuICAgIC8vIGNvbG9yLlIgKz0gMC41ICogKDEgLSBjb2xvci5SKVxcbiAgICAvLyBjb2xvci5HICs9IDAuNSAqICgxIC0gY29sb3IuRylcXG4gICAgLy8gY29sb3IuQiArPSAwLjUgKiAoMSAtIGNvbG9yLkIpXFxuICAgIGNvbG9yLlIgKj0gMC41XFxuICAgIGNvbG9yLkcgKj0gMC41XFxuICAgIGNvbG9yLkIgKj0gMC41XFxuICAgIHJldHVybiBjb2xvci50b1ZlYzQoKVxcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuICAgIFRnZEFuaW1hdGlvbixcXG4gICAgdGdkQ2FsY01peCxcXG4gICAgdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCxcXG4gICAgVGdkQ29sb3IsXFxuICAgIHR5cGUgVGdkQ29udGV4dCxcXG4gICAgVGdkRmlsdGVyLFxcbiAgICBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZEZpbHRlclZlcmJhdGltLFxcbiAgICBUZ2RHZW9tZXRyeUJveCxcXG4gICAgVGdkR2VvbWV0cnlHbHRmLFxcbiAgICBUZ2RHZW9tZXRyeVBsYW5lLFxcbiAgICBUZ2RHZW9tZXRyeVNwaGVyZUljbyxcXG4gICAgVGdkTWF0ZXJpYWwsXFxuICAgIFRnZE1hdGVyaWFsRGlmZnVzZSxcXG4gICAgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSxcXG4gICAgVGdkTWF0ZXJpYWxUb29uLFxcbiAgICB0eXBlIFRnZE1lc2gsXFxuICAgIFRnZFBhaW50ZXJCYWNrZ3JvdW5kLFxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcXG4gICAgVGdkVGV4dHVyZTJELFxcbiAgICBUZ2RUcmFuc2ZvLFxcbiAgICBUZ2RWZWM0LFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IHsgVmlld09wdGlvbnMsIFZpZXdQYW5lbCwgVmlld1N3aXRjaCB9IGZyb20gXFxcIkB0b2xva29iYW4vdWlcXFwiXFxuaW1wb3J0IFJlYWN0IGZyb20gXFxcInJlYWN0XFxcIlxcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcXFwiXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxudHlwZSBSZXNvbHV0aW9uID0gXFxcIjFcXFwiIHwgXFxcIjEvMlxcXCIgfCBcXFwiMS80XFxcIiB8IFxcXCIxLzhcXFwiXFxuXFxuY29uc3QgUkVTT0xVVElPTlM6IFJlY29yZDxSZXNvbHV0aW9uLCBudW1iZXI+ID0ge1xcbiAgICBcXFwiMVxcXCI6IDEsXFxuICAgIFxcXCIxLzJcXFwiOiAxIC8gMixcXG4gICAgXFxcIjEvNFxcXCI6IDEgLyA0LFxcbiAgICBcXFwiMS84XFxcIjogMSAvIDgsXFxufVxcblxcbmNvbnN0IENPVU5UID0gMTJcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzLCBvbkhvdmVyOiAoaWQ6IG51bWJlcikgPT4gdm9pZCk6IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcge1xcbiAgICBjb25zdCB0ZXh0dXJlQmFja2dyb3VuZCA9IG1ha2VCYWNrZ3JvdW5kVGV4dHVyZShjb250ZXh0KVxcbiAgICAvLyBBIHJpbmcgb2Ygb2JqZWN0cywgd2l0aCBhbiBpZCBmcm9tIDEgdG8gQ09VTlQuXFxuICAgIGNvbnN0IGNvbG9yczogVGdkVmVjNFtdID0gW11cXG4gICAgY29uc3QgbWF0ZXJpYWxzOiBUZ2RNYXRlcmlhbFRvb25bXSA9IFtdXFxuICAgIGNvbnN0IGNoaWxkcmVuOiBUZ2RNZXNoW10gPSBbXVxcbiAgICBjb25zdCBib3ggPSBuZXcgVGdkR2VvbWV0cnlCb3goeyBzaXplWDogMC42LCBzaXplWTogMC42LCBzaXplWjogMC42IH0pXFxuICAgIGNvbnN0IHNwaGVyZSA9IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC40LCBzdWJkaXZpc2lvbnM6IDIgfSlcXG4gICAgY29uc3Qgc3V6YW5uZSA9IG5ldyBUZ2RHZW9tZXRyeUdsdGYoeyBkYXRhOiBhc3NldHMuZ2xiLnN1emFubmUgfSlcXG4gICAgLy8gV2UgYWx0ZXJuYXRlOiBib3ggPiBzcGhlcmUgPiBzdXphbm5lID4gYm94ID4gLi4uXFxuICAgIGNvbnN0IGdlb21ldHJpZXMgPSBbYm94LCBzcGhlcmUsIHN1emFubmVdXFxuICAgIC8vIFN1emFubmUgaXMgYWJvdXQgMiB1bml0cyB3aWRlOiB3ZSBzY2FsZSBpdCBkb3duIHRvIHRoZSBzaXplIG9mIHRoZSBvdGhlcnMuXFxuICAgIGNvbnN0IHNjYWxlcyA9IFsxLCAxLCAwLjM1XVxcbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgQ09VTlQ7IGluZGV4KyspIHtcXG4gICAgICAgIGNvbnN0IGFuZ2xlID0gKDIgKiBNYXRoLlBJICogaW5kZXgpIC8gQ09VTlRcXG4gICAgICAgIGNvbnN0IGNvbG9yID0gVGdkQ29sb3IuZnJvbUhTTChpbmRleCAvIENPVU5ULCAwLjgsIDAuNSkudG9WZWM0KClcXG4gICAgICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsVG9vbih7IGNvbG9yLCBzaGFkZXM6IDQsIHNwZWN1bGFyU2hhcnBuZXNzOiAwLjUgfSlcXG4gICAgICAgIGNvbnN0IHNjYWxlID0gc2NhbGVzW2luZGV4ICUgc2NhbGVzLmxlbmd0aF1cXG4gICAgICAgIGNvbG9ycy5wdXNoKGNvbG9yKVxcbiAgICAgICAgbWF0ZXJpYWxzLnB1c2gobWF0ZXJpYWwpXFxuICAgICAgICBjaGlsZHJlbi5wdXNoKHtcXG4gICAgICAgICAgICBpZDogaW5kZXggKyAxLFxcbiAgICAgICAgICAgIGdlb21ldHJ5OiBnZW9tZXRyaWVzW2luZGV4ICUgZ2VvbWV0cmllcy5sZW5ndGhdLFxcbiAgICAgICAgICAgIG1hdGVyaWFsLFxcbiAgICAgICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHtcXG4gICAgICAgICAgICAgICAgcG9zaXRpb246IFsyICogTWF0aC5jb3MoYW5nbGUpLCAwLCAyICogTWF0aC5zaW4oYW5nbGUpXSxcXG4gICAgICAgICAgICAgICAgc2NhbGU6IFtzY2FsZSwgc2NhbGUsIHNjYWxlXSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgfSlcXG4gICAgfVxcbiAgICBjb25zdCByb290OiBUZ2RNZXNoID0geyB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLCB2aXNpYmxlOiB0cnVlLCBjaGlsZHJlbiB9XFxuICAgIC8vIFRoaXMgbWVzaCBoYXMgbm8gaWQ6IGl0IGNhbm5vdCBiZSBwaWNrZWQsIGJ1dCBpdCBoaWRlcyB0aGUgb2JqZWN0cyBiZWhpbmQgaXQuXFxuICAgIC8vIEl0IGRvZXMgbm90IGJlbG9uZyB0byB0aGUgcm90YXRpbmcgcm9vdCwgc28gaXQga2VlcHMgZmFjaW5nIHRoZSBpbml0aWFsIGNhbWVyYS5cXG4gICAgY29uc3QgcGxhbmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMi40LCBzaXplWTogMi40IH0pLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHsgdGV4dHVyZTogdGV4dHVyZUJhY2tncm91bmQgfSksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgIG1lc2hlczogW3Jvb3QsIHBsYW5lXSxcXG4gICAgICAgIGVuYWJsZUlEczogdHJ1ZSxcXG4gICAgfSlcXG4gICAgY29uc3QgYW5pbWF0aW9ucyA9IG5ldyBBbmltYXRpb25zKGNvbnRleHQsIGNoaWxkcmVuKVxcbiAgICAvLyBMYXN0IHBvc2l0aW9uIG9mIHRoZSBwb2ludGVyLCBpbiBzY3JlZW4gc3BhY2UgKGJldHdlZW4gLTEgYW5kICsxKS5cXG4gICAgY29uc3QgcG9pbnRlciA9IHsgeDogMCwgeTogMCB9XFxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRIb3Zlci5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcXG4gICAgICAgIHBvaW50ZXIueCA9IGV2ZW50LmN1cnJlbnQueFxcbiAgICAgICAgcG9pbnRlci55ID0gZXZlbnQuY3VycmVudC55XFxuICAgIH0pXFxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuICAgICAgICBjb25zdCBpZCA9IGRlZmVycmVkLnJlYWRJRChldmVudC54LCBldmVudC55KVxcbiAgICAgICAgaWYgKGlkID4gMCkge1xcbiAgICAgICAgICAgIGNvbnN0IGluZGV4ID0gaWQgLSAxXFxuICAgICAgICAgICAgY29sb3JzW2luZGV4XSA9IFRnZENvbG9yLmZyb21IU0woTWF0aC5yYW5kb20oKSwgMSwgMC41KS50b1ZlYzQoKVxcbiAgICAgICAgfVxcbiAgICB9KVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIChfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKSA9PiB7XFxuICAgICAgICAgICAgcm9vdC50cmFuc2ZvLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuMilcXG4gICAgICAgIH0sXFxuICAgICAgICBkZWZlcnJlZCxcXG4gICAgICAgIC8vIFRoZSBvYmplY3RzIG1vdmUsIHNvIHdlIHBpY2sgYXQgZXZlcnkgZnJhbWUsIGV2ZW4gaWYgdGhlIHBvaW50ZXIgZG9lcyBub3QgbW92ZS5cXG4gICAgICAgICgpID0+IHtcXG4gICAgICAgICAgICBjb25zdCBpbmRleCA9IGRlZmVycmVkLnJlYWRJRChwb2ludGVyLngsIHBvaW50ZXIueSlcXG4gICAgICAgICAgICBhbmltYXRpb25zLmhvdmVyKGluZGV4KVxcbiAgICAgICAgICAgIG9uSG92ZXIoaW5kZXgpXFxuICAgICAgICB9LFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiB0ZXh0dXJlQmFja2dyb3VuZCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICAgICAgZGVwdGg6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGN1bGw6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuICAgICAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbXFxuICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC4uLmRlZmVycmVkLFxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXZpdHk6IHt9LFxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzaGFkaW5nOiBmYWxzZSxcXG4gICAgICAgICAgICAgICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICAgICAgICAgIF0sXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIF0sXFxuICAgICAgICAgICAgLy8gY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwgeyB0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLCBzY2FsZVk6IC0xIH0pXSxcXG4gICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JiaXRBcm91bmRYKC0wLjQpXFxuICAgIHBsYW5lLnRyYW5zZm8ub3JpZW50YXRpb24gPSBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNS41LCA1LjUpXFxuICAgIGNvbnRleHQucGxheSgpXFxuICAgIHJldHVybiBkZWZlcnJlZFxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcbiAgICBjb25zdCByZWZEZWZlcnJlZCA9IFJlYWN0LnVzZVJlZjxUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgW2hvdmVyZWQsIHNldEhvdmVyZWRdID0gUmVhY3QudXNlU3RhdGUoMClcXG4gICAgY29uc3QgW2VuYWJsZUlEcywgc2V0RW5hYmxlSURzXSA9IFJlYWN0LnVzZVN0YXRlKHRydWUpXFxuICAgIGNvbnN0IFtyZXNvbHV0aW9uLCBzZXRSZXNvbHV0aW9uXSA9IFJlYWN0LnVzZVN0YXRlPFJlc29sdXRpb24+KFxcXCIxXFxcIilcXG4gICAgY29uc3QgaGFuZGxlRW5hYmxlSURzQ2hhbmdlID0gKHZhbHVlOiBib29sZWFuKSA9PiB7XFxuICAgICAgICBzZXRFbmFibGVJRHModmFsdWUpXFxuICAgICAgICBjb25zdCBkZWZlcnJlZCA9IHJlZkRlZmVycmVkLmN1cnJlbnRcXG4gICAgICAgIGlmIChkZWZlcnJlZCkgZGVmZXJyZWQuZW5hYmxlSURzID0gdmFsdWVcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVSZXNvbHV0aW9uQ2hhbmdlID0gKHZhbHVlOiBSZXNvbHV0aW9uKSA9PiB7XFxuICAgICAgICBzZXRSZXNvbHV0aW9uKHZhbHVlKVxcbiAgICAgICAgY29uc3QgZGVmZXJyZWQgPSByZWZEZWZlcnJlZC5jdXJyZW50XFxuICAgICAgICBpZiAoZGVmZXJyZWQpIGRlZmVycmVkLnJlc29sdXRpb25JRHMgPSBSRVNPTFVUSU9OU1t2YWx1ZV1cXG4gICAgfVxcbiAgICByZXR1cm4gKFxcbiAgICAgICAgPFZpZXdcXG4gICAgICAgICAgICBvblJlYWR5PXsoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpID0+IHtcXG4gICAgICAgICAgICAgICAgcmVmRGVmZXJyZWQuY3VycmVudCA9IGluaXQoY29udGV4dCwgYXNzZXRzLCBzZXRIb3ZlcmVkKVxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgYXNzZXRzPXt7IGdsYjogeyBzdXphbm5lOiBTdXphbm5lVVJMIH0gfX1cXG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxcbiAgICAgICAgICAgIGdpem1vPlxcbiAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cXFwiZmxleFxcXCIganVzdGlmeUNvbnRlbnQ9XFxcInNwYWNlLWFyb3VuZFxcXCIgYWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIiBmbGV4V3JhcD1cXFwid3JhcFxcXCIgZ2FwPVxcXCJTXFxcIj5cXG4gICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e2VuYWJsZUlEc30gb25DaGFuZ2U9e2hhbmRsZUVuYWJsZUlEc0NoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICBlbmFibGVJRHNcXG4gICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxcbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgdmFsdWU9e3Jlc29sdXRpb259IG9uQ2hhbmdlPXtoYW5kbGVSZXNvbHV0aW9uQ2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCIxXFxcIj4xPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiMS8yXFxcIj4xLzI8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCIxLzRcXFwiPjEvNDwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIjEvOFxcXCI+MS84PC9kaXY+XFxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgICAgIDxkaXY+e2hvdmVyZWQgPiAwID8gYEhvdmVyZWQgaWQ6ICR7aG92ZXJlZH1gIDogXFxcIk5vdGhpbmcgaG92ZXJlZFxcXCJ9PC9kaXY+XFxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XFxuICAgICAgICA8L1ZpZXc+XFxuICAgIClcXG59XFxuXFxuLyoqXFxuICogVGhlIGhvdmVyZWQgb2JqZWN0IGlzIHBhaW50ZWQgaW4gd2hpdGUsIHRoZSBvdGhlcnMgd2l0aCB0aGVpciBvd24gY29sb3IuXFxuICovXFxuZnVuY3Rpb24gaGlnaGxpZ2h0KG1hdGVyaWFsczogVGdkTWF0ZXJpYWxUb29uW10sIGNvbG9yczogVGdkVmVjNFtdLCBoaWdobGlnaHRzOiBUZ2RWZWM0W10sIGlkOiBudW1iZXIpIHtcXG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IG1hdGVyaWFscy5sZW5ndGg7IGluZGV4KyspIHtcXG4gICAgICAgIG1hdGVyaWFsc1tpbmRleF0uY29sb3IgPSBpbmRleCArIDEgPT09IGlkID8gaGlnaGxpZ2h0c1tpbmRleF0gOiBjb2xvcnNbaW5kZXhdXFxuICAgIH1cXG59XFxuXFxuZnVuY3Rpb24gaGlnaGxpZ2h0Q29sb3IoaW5wdXQ6IFRnZFZlYzQpOiBUZ2RWZWM0IHtcXG4gICAgY29uc3QgY29sb3IgPSBuZXcgVGdkQ29sb3IoaW5wdXQpXFxuICAgIC8vIGNvbG9yLlIgKz0gMC41ICogKDEgLSBjb2xvci5SKVxcbiAgICAvLyBjb2xvci5HICs9IDAuNSAqICgxIC0gY29sb3IuRylcXG4gICAgLy8gY29sb3IuQiArPSAwLjUgKiAoMSAtIGNvbG9yLkIpXFxuICAgIGNvbG9yLlIgKj0gMC41XFxuICAgIGNvbG9yLkcgKj0gMC41XFxuICAgIGNvbG9yLkIgKj0gMC41XFxuICAgIHJldHVybiBjb2xvci50b1ZlYzQoKVxcbn1cXG5cXG5mdW5jdGlvbiBtYWtlQmFja2dyb3VuZFRleHR1cmUoY29udGV4dDogVGdkQ29udGV4dCk6IFRnZFRleHR1cmUyRCB7XFxuICAgIGNvbnN0IFcgPSAyMDQ4XFxuICAgIGNvbnN0IEggPSAyMDQ4XFxuICAgIGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQoVywgSClcXG5cXG4gICAgY3R4LmZpbGxTdHlsZSA9IG5ldyBUZ2RDb2xvcigwLjIsIDAuMywgMC40LCAxKS50b1N0cmluZygpXFxuICAgIGN0eC5maWxsUmVjdCgwLCAwLCBXLCBIKVxcbiAgICBjdHguZm9udCA9IGAke01hdGgubWluKFcsIEgpIC8gMTB9cHggc2VyaWZgXFxuICAgIGN0eC5maWxsU3R5bGUgPSBuZXcgVGdkQ29sb3IoMC44LCAwLjYsIDAuNCwgMSkudG9TdHJpbmcoKVxcbiAgICBjdHguZmlsbFRleHQoXFxcIlBpY2sgYW4gb2JqZWN0XFxcIiwgVyAvIDYsIEggLyA0KVxcbiAgICBjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGNhbnZhcylcXG4gICAgcmV0dXJuIHRleHR1cmVcXG59XFxuXFxuY2xhc3MgQW5pbWF0aW9ucyB7XFxuICAgIHByaXZhdGUgcmVhZG9ubHkgYW5pbWF0aW9ucyA9IG5ldyBNYXA8XFxuICAgICAgICBudW1iZXIsXFxuICAgICAgICB7XFxuICAgICAgICAgICAgaW5kZXg6IG51bWJlclxcbiAgICAgICAgICAgIHRpbWU6IG51bWJlclxcbiAgICAgICAgICAgIGFuaW06IFRnZEFuaW1hdGlvbiB8IG51bGxcXG4gICAgICAgIH1cXG4gICAgPigpXFxuXFxuICAgIGNvbnN0cnVjdG9yKFxcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBtZXNoZXM6IFRnZE1lc2hbXSxcXG4gICAgKSB7fVxcblxcbiAgICBob3ZlcihpbmRleDogbnVtYmVyKSB7XFxuICAgICAgICBjb25zdCBEVVJBVElPTiA9IDUwMFxcbiAgICAgICAgY29uc3QgdGltZSA9IERhdGUubm93KClcXG4gICAgICAgIGZvciAoY29uc3QgW2tleSwgdmFsXSBvZiB0aGlzLmFuaW1hdGlvbnMuZW50cmllcygpKSB7XFxuICAgICAgICAgICAgaWYgKGtleSA9PT0gaW5kZXgpIGNvbnRpbnVlXFxuXFxuICAgICAgICAgICAgaWYgKHZhbC5hbmltKSB7XFxuICAgICAgICAgICAgICAgIGNvbnN0IG1lc2ggPSB0aGlzLm1lc2hlc1t2YWwuaW5kZXhdXFxuICAgICAgICAgICAgICAgIGlmICghbWVzaCkgY29udGludWVcXG5cXG4gICAgICAgICAgICAgICAgdGhpcy5jb250ZXh0LmFuaW1DYW5jZWwodmFsLmFuaW0pXFxuICAgICAgICAgICAgICAgIHZhbC5hbmltID0gbnVsbFxcbiAgICAgICAgICAgICAgICBjb25zdCBkdXJhdGlvbiA9IE1hdGgubWluKERVUkFUSU9OLCBNYXRoLmFicyh2YWwudGltZSAtIHRpbWUpKVxcbiAgICAgICAgICAgICAgICBjb25zdCBzY2FsZSA9IG1lc2gudHJhbnNmby5zY2FsZS54XFxuICAgICAgICAgICAgICAgIHRoaXMuY29udGV4dC5hbmltU2NoZWR1bGUoe1xcbiAgICAgICAgICAgICAgICAgICAgZHVyYXRpb24sXFxuICAgICAgICAgICAgICAgICAgICBhY3Rpb246IChhbHBoYSkgPT4ge1xcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHMgPSB0Z2RDYWxjTWl4KHNjYWxlLCAxLCBhbHBoYSlcXG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNoLnRyYW5zZm8uc2NhbGUuc2V0KFtzLCBzLCBzXSlcXG4gICAgICAgICAgICAgICAgICAgIH0sXFxuICAgICAgICAgICAgICAgIH0pXFxuICAgICAgICAgICAgfVxcbiAgICAgICAgfVxcbiAgICAgICAgaWYgKCF0aGlzLmFuaW1hdGlvbnMuaGFzKGluZGV4KSkge1xcbiAgICAgICAgICAgIGNvbnN0IG1lc2ggPSB0aGlzLm1lc2hlc1tpbmRleF1cXG4gICAgICAgICAgICBpZiAobWVzaCkge1xcbiAgICAgICAgICAgICAgICBjb25zdCBhbmltOiBUZ2RBbmltYXRpb24gPSB7XFxuICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbjogRFVSQVRJT04sXFxuICAgICAgICAgICAgICAgICAgICBhY3Rpb246IChhbHBoYSkgPT4ge1xcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHMgPSB0Z2RDYWxjTWl4KDEsIDIsIGFscGhhKVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc2gudHJhbnNmby5zY2FsZS5zZXQoW3MsIHMsIHNdKVxcbiAgICAgICAgICAgICAgICAgICAgfSxcXG4gICAgICAgICAgICAgICAgfVxcbiAgICAgICAgICAgICAgICB0aGlzLmNvbnRleHQuYW5pbVNjaGVkdWxlKGFuaW0pXFxuICAgICAgICAgICAgICAgIHRoaXMuYW5pbWF0aW9ucy5kZWxldGUoaW5kZXgpXFxuICAgICAgICAgICAgICAgIHRoaXMuYW5pbWF0aW9ucy5zZXQoaW5kZXgsIHtcXG4gICAgICAgICAgICAgICAgICAgIGFuaW0sXFxuICAgICAgICAgICAgICAgICAgICBpbmRleCxcXG4gICAgICAgICAgICAgICAgICAgIHRpbWU6IERhdGUubm93KCksXFxuICAgICAgICAgICAgICAgIH0pXFxuICAgICAgICAgICAgfVxcbiAgICAgICAgfVxcbiAgICB9XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuICAgIFRnZEFuaW1hdGlvbixcbiAgICB0Z2RDYWxjTWl4LFxuICAgIHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQsXG4gICAgVGdkQ29sb3IsXG4gICAgdHlwZSBUZ2RDb250ZXh0LFxuICAgIFRnZEZpbHRlcixcbiAgICBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXG4gICAgVGdkRmlsdGVyVmVyYmF0aW0sXG4gICAgVGdkR2VvbWV0cnlCb3gsXG4gICAgVGdkR2VvbWV0cnlHbHRmLFxuICAgIFRnZEdlb21ldHJ5UGxhbmUsXG4gICAgVGdkR2VvbWV0cnlTcGhlcmVJY28sXG4gICAgVGdkTWF0ZXJpYWwsXG4gICAgVGdkTWF0ZXJpYWxEaWZmdXNlLFxuICAgIFRnZE1hdGVyaWFsRmxhdFRleHR1cmUsXG4gICAgVGdkTWF0ZXJpYWxUb29uLFxuICAgIHR5cGUgVGdkTWVzaCxcbiAgICBUZ2RQYWludGVyQmFja2dyb3VuZCxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXG4gICAgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyxcbiAgICBUZ2RQYWludGVyRmlsdGVyLFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RUZXh0dXJlMkQsXG4gICAgVGdkVHJhbnNmbyxcbiAgICBUZ2RWZWM0LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHsgVmlld09wdGlvbnMsIFZpZXdQYW5lbCwgVmlld1N3aXRjaCB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcIlxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcblxudHlwZSBSZXNvbHV0aW9uID0gXCIxXCIgfCBcIjEvMlwiIHwgXCIxLzRcIiB8IFwiMS84XCJcblxuY29uc3QgUkVTT0xVVElPTlM6IFJlY29yZDxSZXNvbHV0aW9uLCBudW1iZXI+ID0ge1xuICAgIFwiMVwiOiAxLFxuICAgIFwiMS8yXCI6IDEgLyAyLFxuICAgIFwiMS80XCI6IDEgLyA0LFxuICAgIFwiMS84XCI6IDEgLyA4LFxufVxuXG5jb25zdCBDT1VOVCA9IDEyXG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIG9uSG92ZXI6IChpZDogbnVtYmVyKSA9PiB2b2lkKTogVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyB7XG4gICAgLy8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuICAgIGNvbnN0IHRleHR1cmVCYWNrZ3JvdW5kID0gbWFrZUJhY2tncm91bmRUZXh0dXJlKGNvbnRleHQpXG4gICAgLy8gQSByaW5nIG9mIG9iamVjdHMsIHdpdGggYW4gaWQgZnJvbSAxIHRvIENPVU5ULlxuICAgIGNvbnN0IGNvbG9yczogVGdkVmVjNFtdID0gW11cbiAgICBjb25zdCBtYXRlcmlhbHM6IFRnZE1hdGVyaWFsVG9vbltdID0gW11cbiAgICBjb25zdCBjaGlsZHJlbjogVGdkTWVzaFtdID0gW11cbiAgICBjb25zdCBib3ggPSBuZXcgVGdkR2VvbWV0cnlCb3goeyBzaXplWDogMC42LCBzaXplWTogMC42LCBzaXplWjogMC42IH0pXG4gICAgY29uc3Qgc3BoZXJlID0gbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAwLjQsIHN1YmRpdmlzaW9uczogMiB9KVxuICAgIGNvbnN0IHN1emFubmUgPSBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5zdXphbm5lIH0pXG4gICAgLy8gV2UgYWx0ZXJuYXRlOiBib3ggPiBzcGhlcmUgPiBzdXphbm5lID4gYm94ID4gLi4uXG4gICAgY29uc3QgZ2VvbWV0cmllcyA9IFtib3gsIHNwaGVyZSwgc3V6YW5uZV1cbiAgICAvLyBTdXphbm5lIGlzIGFib3V0IDIgdW5pdHMgd2lkZTogd2Ugc2NhbGUgaXQgZG93biB0byB0aGUgc2l6ZSBvZiB0aGUgb3RoZXJzLlxuICAgIGNvbnN0IHNjYWxlcyA9IFsxLCAxLCAwLjM1XVxuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBDT1VOVDsgaW5kZXgrKykge1xuICAgICAgICBjb25zdCBhbmdsZSA9ICgyICogTWF0aC5QSSAqIGluZGV4KSAvIENPVU5UXG4gICAgICAgIGNvbnN0IGNvbG9yID0gVGdkQ29sb3IuZnJvbUhTTChpbmRleCAvIENPVU5ULCAwLjgsIDAuNSkudG9WZWM0KClcbiAgICAgICAgY29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxUb29uKHsgY29sb3IsIHNoYWRlczogNCwgc3BlY3VsYXJTaGFycG5lc3M6IDAuNSB9KVxuICAgICAgICBjb25zdCBzY2FsZSA9IHNjYWxlc1tpbmRleCAlIHNjYWxlcy5sZW5ndGhdXG4gICAgICAgIGNvbG9ycy5wdXNoKGNvbG9yKVxuICAgICAgICBtYXRlcmlhbHMucHVzaChtYXRlcmlhbClcbiAgICAgICAgY2hpbGRyZW4ucHVzaCh7XG4gICAgICAgICAgICBpZDogaW5kZXggKyAxLFxuICAgICAgICAgICAgZ2VvbWV0cnk6IGdlb21ldHJpZXNbaW5kZXggJSBnZW9tZXRyaWVzLmxlbmd0aF0sXG4gICAgICAgICAgICBtYXRlcmlhbCxcbiAgICAgICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHtcbiAgICAgICAgICAgICAgICBwb3NpdGlvbjogWzIgKiBNYXRoLmNvcyhhbmdsZSksIDAsIDIgKiBNYXRoLnNpbihhbmdsZSldLFxuICAgICAgICAgICAgICAgIHNjYWxlOiBbc2NhbGUsIHNjYWxlLCBzY2FsZV0sXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIH0pXG4gICAgfVxuICAgIGNvbnN0IHJvb3Q6IFRnZE1lc2ggPSB7IHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksIHZpc2libGU6IHRydWUsIGNoaWxkcmVuIH1cbiAgICAvLyBUaGlzIG1lc2ggaGFzIG5vIGlkOiBpdCBjYW5ub3QgYmUgcGlja2VkLCBidXQgaXQgaGlkZXMgdGhlIG9iamVjdHMgYmVoaW5kIGl0LlxuICAgIC8vIEl0IGRvZXMgbm90IGJlbG9uZyB0byB0aGUgcm90YXRpbmcgcm9vdCwgc28gaXQga2VlcHMgZmFjaW5nIHRoZSBpbml0aWFsIGNhbWVyYS5cbiAgICBjb25zdCBwbGFuZTogVGdkTWVzaCA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHsgc2l6ZVg6IDIuNCwgc2l6ZVk6IDIuNCB9KSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHsgdGV4dHVyZTogdGV4dHVyZUJhY2tncm91bmQgfSksXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgfVxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xuICAgICAgICBtZXNoZXM6IFtyb290LCBwbGFuZV0sXG4gICAgICAgIGVuYWJsZUlEczogdHJ1ZSxcbiAgICB9KVxuICAgIGNvbnN0IGFuaW1hdGlvbnMgPSBuZXcgQW5pbWF0aW9ucyhjb250ZXh0LCBjaGlsZHJlbilcbiAgICAvLyBMYXN0IHBvc2l0aW9uIG9mIHRoZSBwb2ludGVyLCBpbiBzY3JlZW4gc3BhY2UgKGJldHdlZW4gLTEgYW5kICsxKS5cbiAgICBjb25zdCBwb2ludGVyID0geyB4OiAwLCB5OiAwIH1cbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50SG92ZXIuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XG4gICAgICAgIHBvaW50ZXIueCA9IGV2ZW50LmN1cnJlbnQueFxuICAgICAgICBwb2ludGVyLnkgPSBldmVudC5jdXJyZW50LnlcbiAgICB9KVxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gZGVmZXJyZWQucmVhZElEKGV2ZW50LngsIGV2ZW50LnkpXG4gICAgICAgIGlmIChpZCA+IDApIHtcbiAgICAgICAgICAgIGNvbnN0IGluZGV4ID0gaWQgLSAxXG4gICAgICAgICAgICBjb2xvcnNbaW5kZXhdID0gVGdkQ29sb3IuZnJvbUhTTChNYXRoLnJhbmRvbSgpLCAxLCAwLjUpLnRvVmVjNCgpXG4gICAgICAgIH1cbiAgICB9KVxuICAgIGNvbnRleHQuYWRkKFxuICAgICAgICAoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcikgPT4ge1xuICAgICAgICAgICAgcm9vdC50cmFuc2ZvLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuMilcbiAgICAgICAgfSxcbiAgICAgICAgZGVmZXJyZWQsXG4gICAgICAgIC8vIFRoZSBvYmplY3RzIG1vdmUsIHNvIHdlIHBpY2sgYXQgZXZlcnkgZnJhbWUsIGV2ZW4gaWYgdGhlIHBvaW50ZXIgZG9lcyBub3QgbW92ZS5cbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgaW5kZXggPSBkZWZlcnJlZC5yZWFkSUQocG9pbnRlci54LCBwb2ludGVyLnkpXG4gICAgICAgICAgICBhbmltYXRpb25zLmhvdmVyKGluZGV4KVxuICAgICAgICAgICAgb25Ib3ZlcihpbmRleClcbiAgICAgICAgfSxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxuICAgICAgICBuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwge1xuICAgICAgICAgICAgdGV4dHVyZTogdGV4dHVyZUJhY2tncm91bmQsXG4gICAgICAgIH0pLFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcbiAgICAgICAgICAgIGRlcHRoOiBcIm9mZlwiLFxuICAgICAgICAgICAgY3VsbDogXCJvZmZcIixcbiAgICAgICAgICAgIGJsZW5kOiBcImFscGhhXCIsXG4gICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcbiAgICAgICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcbiAgICAgICAgICAgICAgICAgICAgZmlsdGVyczogW1xuICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uZGVmZXJyZWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2F2aXR5OiB7fSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzaGFkaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8vIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHsgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbywgc2NhbGVZOiAtMSB9KV0sXG4gICAgICAgIH0pLFxuICAgIClcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yYml0QXJvdW5kWCgtMC40KVxuICAgIHBsYW5lLnRyYW5zZm8ub3JpZW50YXRpb24gPSBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg1LjUsIDUuNSlcbiAgICBjb250ZXh0LnBsYXkoKVxuICAgIC8vICNlbmRcbiAgICByZXR1cm4gZGVmZXJyZWRcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcbiAgICBjb25zdCByZWZEZWZlcnJlZCA9IFJlYWN0LnVzZVJlZjxUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBbaG92ZXJlZCwgc2V0SG92ZXJlZF0gPSBSZWFjdC51c2VTdGF0ZSgwKVxuICAgIGNvbnN0IFtlbmFibGVJRHMsIHNldEVuYWJsZUlEc10gPSBSZWFjdC51c2VTdGF0ZSh0cnVlKVxuICAgIGNvbnN0IFtyZXNvbHV0aW9uLCBzZXRSZXNvbHV0aW9uXSA9IFJlYWN0LnVzZVN0YXRlPFJlc29sdXRpb24+KFwiMVwiKVxuICAgIGNvbnN0IGhhbmRsZUVuYWJsZUlEc0NoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xuICAgICAgICBzZXRFbmFibGVJRHModmFsdWUpXG4gICAgICAgIGNvbnN0IGRlZmVycmVkID0gcmVmRGVmZXJyZWQuY3VycmVudFxuICAgICAgICBpZiAoZGVmZXJyZWQpIGRlZmVycmVkLmVuYWJsZUlEcyA9IHZhbHVlXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVJlc29sdXRpb25DaGFuZ2UgPSAodmFsdWU6IFJlc29sdXRpb24pID0+IHtcbiAgICAgICAgc2V0UmVzb2x1dGlvbih2YWx1ZSlcbiAgICAgICAgY29uc3QgZGVmZXJyZWQgPSByZWZEZWZlcnJlZC5jdXJyZW50XG4gICAgICAgIGlmIChkZWZlcnJlZCkgZGVmZXJyZWQucmVzb2x1dGlvbklEcyA9IFJFU09MVVRJT05TW3ZhbHVlXVxuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICA8Vmlld1xuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVmRGVmZXJyZWQuY3VycmVudCA9IGluaXQoY29udGV4dCwgYXNzZXRzLCBzZXRIb3ZlcmVkKVxuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuICAgICAgICAgICAgZ2l6bW8+XG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XCJmbGV4XCIganVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIiBhbGlnbkl0ZW1zPVwiY2VudGVyXCIgZmxleFdyYXA9XCJ3cmFwXCIgZ2FwPVwiU1wiPlxuICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXtlbmFibGVJRHN9IG9uQ2hhbmdlPXtoYW5kbGVFbmFibGVJRHNDaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICBlbmFibGVJRHNcbiAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXtyZXNvbHV0aW9ufSBvbkNoYW5nZT17aGFuZGxlUmVzb2x1dGlvbkNoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiMVwiPjE8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCIxLzJcIj4xLzI8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCIxLzRcIj4xLzQ8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCIxLzhcIj4xLzg8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxuICAgICAgICAgICAgICAgIDxkaXY+e2hvdmVyZWQgPiAwID8gYEhvdmVyZWQgaWQ6ICR7aG92ZXJlZH1gIDogXCJOb3RoaW5nIGhvdmVyZWRcIn08L2Rpdj5cbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICA8L1ZpZXc+XG4gICAgKVxufVxuXG4vLyAjYmVnaW4gaGlnaGxpZ2h0KClcbi8qKlxuICogVGhlIGhvdmVyZWQgb2JqZWN0IGlzIHBhaW50ZWQgaW4gd2hpdGUsIHRoZSBvdGhlcnMgd2l0aCB0aGVpciBvd24gY29sb3IuXG4gKi9cbmZ1bmN0aW9uIGhpZ2hsaWdodChtYXRlcmlhbHM6IFRnZE1hdGVyaWFsVG9vbltdLCBjb2xvcnM6IFRnZFZlYzRbXSwgaGlnaGxpZ2h0czogVGdkVmVjNFtdLCBpZDogbnVtYmVyKSB7XG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IG1hdGVyaWFscy5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgbWF0ZXJpYWxzW2luZGV4XS5jb2xvciA9IGluZGV4ICsgMSA9PT0gaWQgPyBoaWdobGlnaHRzW2luZGV4XSA6IGNvbG9yc1tpbmRleF1cbiAgICB9XG59XG5cbmZ1bmN0aW9uIGhpZ2hsaWdodENvbG9yKGlucHV0OiBUZ2RWZWM0KTogVGdkVmVjNCB7XG4gICAgY29uc3QgY29sb3IgPSBuZXcgVGdkQ29sb3IoaW5wdXQpXG4gICAgLy8gY29sb3IuUiArPSAwLjUgKiAoMSAtIGNvbG9yLlIpXG4gICAgLy8gY29sb3IuRyArPSAwLjUgKiAoMSAtIGNvbG9yLkcpXG4gICAgLy8gY29sb3IuQiArPSAwLjUgKiAoMSAtIGNvbG9yLkIpXG4gICAgY29sb3IuUiAqPSAwLjVcbiAgICBjb2xvci5HICo9IDAuNVxuICAgIGNvbG9yLkIgKj0gMC41XG4gICAgcmV0dXJuIGNvbG9yLnRvVmVjNCgpXG59XG4vLyAjZW5kXG5cbmZ1bmN0aW9uIG1ha2VCYWNrZ3JvdW5kVGV4dHVyZShjb250ZXh0OiBUZ2RDb250ZXh0KTogVGdkVGV4dHVyZTJEIHtcbiAgICBjb25zdCBXID0gMjA0OFxuICAgIGNvbnN0IEggPSAyMDQ4XG4gICAgY29uc3QgeyBjYW52YXMsIGN0eCB9ID0gdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRChXLCBIKVxuXG4gICAgY3R4LmZpbGxTdHlsZSA9IG5ldyBUZ2RDb2xvcigwLjIsIDAuMywgMC40LCAxKS50b1N0cmluZygpXG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIFcsIEgpXG4gICAgY3R4LmZvbnQgPSBgJHtNYXRoLm1pbihXLCBIKSAvIDEwfXB4IHNlcmlmYFxuICAgIGN0eC5maWxsU3R5bGUgPSBuZXcgVGdkQ29sb3IoMC44LCAwLjYsIDAuNCwgMSkudG9TdHJpbmcoKVxuICAgIGN0eC5maWxsVGV4dChcIlBpY2sgYW4gb2JqZWN0XCIsIFcgLyA2LCBIIC8gNClcbiAgICBjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGNhbnZhcylcbiAgICByZXR1cm4gdGV4dHVyZVxufVxuXG5jbGFzcyBBbmltYXRpb25zIHtcbiAgICBwcml2YXRlIHJlYWRvbmx5IGFuaW1hdGlvbnMgPSBuZXcgTWFwPFxuICAgICAgICBudW1iZXIsXG4gICAgICAgIHtcbiAgICAgICAgICAgIGluZGV4OiBudW1iZXJcbiAgICAgICAgICAgIHRpbWU6IG51bWJlclxuICAgICAgICAgICAgYW5pbTogVGdkQW5pbWF0aW9uIHwgbnVsbFxuICAgICAgICB9XG4gICAgPigpXG5cbiAgICBjb25zdHJ1Y3RvcihcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0LFxuICAgICAgICBwcml2YXRlIHJlYWRvbmx5IG1lc2hlczogVGdkTWVzaFtdLFxuICAgICkge31cblxuICAgIGhvdmVyKGluZGV4OiBudW1iZXIpIHtcbiAgICAgICAgY29uc3QgRFVSQVRJT04gPSA1MDBcbiAgICAgICAgY29uc3QgdGltZSA9IERhdGUubm93KClcbiAgICAgICAgZm9yIChjb25zdCBba2V5LCB2YWxdIG9mIHRoaXMuYW5pbWF0aW9ucy5lbnRyaWVzKCkpIHtcbiAgICAgICAgICAgIGlmIChrZXkgPT09IGluZGV4KSBjb250aW51ZVxuXG4gICAgICAgICAgICBpZiAodmFsLmFuaW0pIHtcbiAgICAgICAgICAgICAgICBjb25zdCBtZXNoID0gdGhpcy5tZXNoZXNbdmFsLmluZGV4XVxuICAgICAgICAgICAgICAgIGlmICghbWVzaCkgY29udGludWVcblxuICAgICAgICAgICAgICAgIHRoaXMuY29udGV4dC5hbmltQ2FuY2VsKHZhbC5hbmltKVxuICAgICAgICAgICAgICAgIHZhbC5hbmltID0gbnVsbFxuICAgICAgICAgICAgICAgIGNvbnN0IGR1cmF0aW9uID0gTWF0aC5taW4oRFVSQVRJT04sIE1hdGguYWJzKHZhbC50aW1lIC0gdGltZSkpXG4gICAgICAgICAgICAgICAgY29uc3Qgc2NhbGUgPSBtZXNoLnRyYW5zZm8uc2NhbGUueFxuICAgICAgICAgICAgICAgIHRoaXMuY29udGV4dC5hbmltU2NoZWR1bGUoe1xuICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbixcbiAgICAgICAgICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGEpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHMgPSB0Z2RDYWxjTWl4KHNjYWxlLCAxLCBhbHBoYSlcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc2gudHJhbnNmby5zY2FsZS5zZXQoW3MsIHMsIHNdKVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLmFuaW1hdGlvbnMuaGFzKGluZGV4KSkge1xuICAgICAgICAgICAgY29uc3QgbWVzaCA9IHRoaXMubWVzaGVzW2luZGV4XVxuICAgICAgICAgICAgaWYgKG1lc2gpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBhbmltOiBUZ2RBbmltYXRpb24gPSB7XG4gICAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBEVVJBVElPTixcbiAgICAgICAgICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGEpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHMgPSB0Z2RDYWxjTWl4KDEsIDIsIGFscGhhKVxuICAgICAgICAgICAgICAgICAgICAgICAgbWVzaC50cmFuc2ZvLnNjYWxlLnNldChbcywgcywgc10pXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuY29udGV4dC5hbmltU2NoZWR1bGUoYW5pbSlcbiAgICAgICAgICAgICAgICB0aGlzLmFuaW1hdGlvbnMuZGVsZXRlKGluZGV4KVxuICAgICAgICAgICAgICAgIHRoaXMuYW5pbWF0aW9ucy5zZXQoaW5kZXgsIHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbSxcbiAgICAgICAgICAgICAgICAgICAgaW5kZXgsXG4gICAgICAgICAgICAgICAgICAgIHRpbWU6IERhdGUubm93KCksXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwidGdkQ2FsY01peCIsInRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJUZ2RDb2xvciIsIlRnZEZpbHRlckRlZmVycmVkU2hhZGluZyIsIlRnZEdlb21ldHJ5Qm94IiwiVGdkR2VvbWV0cnlHbHRmIiwiVGdkR2VvbWV0cnlQbGFuZSIsIlRnZEdlb21ldHJ5U3BoZXJlSWNvIiwiVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSIsIlRnZE1hdGVyaWFsVG9vbiIsIlRnZFBhaW50ZXJCYWNrZ3JvdW5kIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyIsIlRnZFBhaW50ZXJGaWx0ZXIiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RUcmFuc2ZvIiwiVmlld09wdGlvbnMiLCJWaWV3UGFuZWwiLCJWaWV3U3dpdGNoIiwiUmVhY3QiLCJTdXphbm5lVVJMIiwiVmlldyIsIlJFU09MVVRJT05TIiwiQ09VTlQiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsIm9uSG92ZXIiLCJ0ZXh0dXJlQmFja2dyb3VuZCIsIm1ha2VCYWNrZ3JvdW5kVGV4dHVyZSIsImNvbG9ycyIsIm1hdGVyaWFscyIsImNoaWxkcmVuIiwiYm94Iiwic3BoZXJlIiwic3V6YW5uZSIsImdlb21ldHJpZXMiLCJzY2FsZXMiLCJpbmRleCIsImFuZ2xlIiwiTWF0aCIsImNvbG9yIiwibWF0ZXJpYWwiLCJzY2FsZSIsInJvb3QiLCJwbGFuZSIsImRlZmVycmVkIiwiYW5pbWF0aW9ucyIsIkFuaW1hdGlvbnMiLCJwb2ludGVyIiwiZXZlbnQiLCJpZCIsIl90aW1lIiwiZGVsdGEiLCJyZWZEZWZlcnJlZCIsIl9SZWFjdF91c2VTdGF0ZSIsImhvdmVyZWQiLCJzZXRIb3ZlcmVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsImVuYWJsZUlEcyIsInNldEVuYWJsZUlEcyIsIl9SZWFjdF91c2VTdGF0ZTIiLCJyZXNvbHV0aW9uIiwic2V0UmVzb2x1dGlvbiIsImhhbmRsZUVuYWJsZUlEc0NoYW5nZSIsInZhbHVlIiwiaGFuZGxlUmVzb2x1dGlvbkNoYW5nZSIsIm9uUmVhZHkiLCJoaWdobGlnaHQiLCJoaWdobGlnaHRzIiwiaGlnaGxpZ2h0Q29sb3IiLCJpbnB1dCIsIlciLCJIIiwiX3RnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJjYW52YXMiLCJjdHgiLCJ0ZXh0dXJlIiwibWVzaGVzIiwiTWFwIiwiaG92ZXIiLCJEVVJBVElPTiIsInRpbWUiLCJEYXRlIiwiX2l0ZXJhdG9yRXJyb3IiLCJrZXkiLCJ2YWwiLCJtZXNoIiwiZHVyYXRpb24iLCJhY3Rpb24iLCJhbHBoYSIsInMiLCJhbmltIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ2hCO0FBRWpDLElBQU1FLFFBQVE7SUFBQyxzQkFBcUI7SUFBMitILGVBQWM7QUFBNG9CO0FBQ3pxSixJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHlDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDWXVCO0FBQzJDO0FBQ3pDO0FBQ3lCO0FBQ087QUFJekQsSUFBTXlCLGNBQTBDO0lBQzVDLEtBQUs7SUFDTCxPQUFPLElBQUk7SUFDWCxPQUFPLElBQUk7SUFDWCxPQUFPLElBQUk7QUFDZjtBQUVBLElBQU1DLFFBQVE7QUFFZCxTQUFTQyxLQUFLQyxPQUFtQixFQUFFQyxNQUFjLEVBQUVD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