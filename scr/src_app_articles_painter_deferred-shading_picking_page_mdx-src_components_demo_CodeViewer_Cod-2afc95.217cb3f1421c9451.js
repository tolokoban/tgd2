"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_deferred-shading_picking_page_mdx-src_components_demo_CodeViewer_Cod-2afc95"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9kZWZlcnJlZC1zaGFkaW5nX3BpY2tpbmdfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZC0yYWZjOTUuMjE3Y2IzZjE0MjFjOTQ1MS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZGVmZXJyZWQtc2hhZGluZy9waWNraW5nL19waWNraW5nL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9kZWZlcnJlZC1zaGFkaW5nL3BpY2tpbmcvX3BpY2tpbmcvcGlja2luZy5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9kZWZlcnJlZC1zaGFkaW5nL3BpY2tpbmcvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3BpY2tpbmcuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCIgICAgY29uc3QgdGV4dHVyZUJhY2tncm91bmQgPSBtYWtlQmFja2dyb3VuZFRleHR1cmUoY29udGV4dClcXG4gICAgLy8gQSByaW5nIG9mIG9iamVjdHMsIHdpdGggYW4gaWQgZnJvbSAxIHRvIENPVU5ULlxcbiAgICBjb25zdCBjb2xvcnM6IFRnZFZlYzRbXSA9IFtdXFxuICAgIGNvbnN0IG1hdGVyaWFsczogVGdkTWF0ZXJpYWxUb29uW10gPSBbXVxcbiAgICBjb25zdCBjaGlsZHJlbjogVGdkTWVzaFtdID0gW11cXG4gICAgY29uc3QgYm94ID0gbmV3IFRnZEdlb21ldHJ5Qm94KHsgc2l6ZVg6IDAuNiwgc2l6ZVk6IDAuNiwgc2l6ZVo6IDAuNiB9KVxcbiAgICBjb25zdCBzcGhlcmUgPSBuZXcgVGdkR2VvbWV0cnlTcGhlcmVJY28oeyByYWRpdXM6IDAuNCwgc3ViZGl2aXNpb25zOiAyIH0pXFxuICAgIGNvbnN0IHN1emFubmUgPSBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5zdXphbm5lIH0pXFxuICAgIC8vIFdlIGFsdGVybmF0ZTogYm94ID4gc3BoZXJlID4gc3V6YW5uZSA+IGJveCA+IC4uLlxcbiAgICBjb25zdCBnZW9tZXRyaWVzID0gW2JveCwgc3BoZXJlLCBzdXphbm5lXVxcbiAgICAvLyBTdXphbm5lIGlzIGFib3V0IDIgdW5pdHMgd2lkZTogd2Ugc2NhbGUgaXQgZG93biB0byB0aGUgc2l6ZSBvZiB0aGUgb3RoZXJzLlxcbiAgICBjb25zdCBzY2FsZXMgPSBbMSwgMSwgMC4zNV1cXG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IENPVU5UOyBpbmRleCsrKSB7XFxuICAgICAgICBjb25zdCBhbmdsZSA9ICgyICogTWF0aC5QSSAqIGluZGV4KSAvIENPVU5UXFxuICAgICAgICBjb25zdCBjb2xvciA9IFRnZENvbG9yLmZyb21IU0woaW5kZXggLyBDT1VOVCwgMC44LCAwLjUpLnRvVmVjNCgpXFxuICAgICAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbFRvb24oeyBjb2xvciwgc2hhZGVzOiA0LCBzcGVjdWxhclNoYXJwbmVzczogMC41IH0pXFxuICAgICAgICBjb25zdCBzY2FsZSA9IHNjYWxlc1tpbmRleCAlIHNjYWxlcy5sZW5ndGhdXFxuICAgICAgICBjb2xvcnMucHVzaChjb2xvcilcXG4gICAgICAgIG1hdGVyaWFscy5wdXNoKG1hdGVyaWFsKVxcbiAgICAgICAgY2hpbGRyZW4ucHVzaCh7XFxuICAgICAgICAgICAgaWQ6IGluZGV4ICsgMSxcXG4gICAgICAgICAgICBnZW9tZXRyeTogZ2VvbWV0cmllc1tpbmRleCAlIGdlb21ldHJpZXMubGVuZ3RoXSxcXG4gICAgICAgICAgICBtYXRlcmlhbCxcXG4gICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7XFxuICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBbMiAqIE1hdGguY29zKGFuZ2xlKSwgMCwgMiAqIE1hdGguc2luKGFuZ2xlKV0sXFxuICAgICAgICAgICAgICAgIHNjYWxlOiBbc2NhbGUsIHNjYWxlLCBzY2FsZV0sXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIH0pXFxuICAgIH1cXG4gICAgY29uc3Qgcm9vdDogVGdkTWVzaCA9IHsgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSwgdmlzaWJsZTogdHJ1ZSwgY2hpbGRyZW4gfVxcbiAgICAvLyBUaGlzIG1lc2ggaGFzIG5vIGlkOiBpdCBjYW5ub3QgYmUgcGlja2VkLCBidXQgaXQgaGlkZXMgdGhlIG9iamVjdHMgYmVoaW5kIGl0LlxcbiAgICAvLyBJdCBkb2VzIG5vdCBiZWxvbmcgdG8gdGhlIHJvdGF0aW5nIHJvb3QsIHNvIGl0IGtlZXBzIGZhY2luZyB0aGUgaW5pdGlhbCBjYW1lcmEuXFxuICAgIGNvbnN0IHBsYW5lOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHsgc2l6ZVg6IDIuNCwgc2l6ZVk6IDIuNCB9KSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7IHRleHR1cmU6IHRleHR1cmVCYWNrZ3JvdW5kIH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICBtZXNoZXM6IFtyb290LCBwbGFuZV0sXFxuICAgICAgICBlbmFibGVJRHM6IHRydWUsXFxuICAgIH0pXFxuICAgIGNvbnN0IGFuaW1hdGlvbnMgPSBuZXcgQW5pbWF0aW9ucyhjb250ZXh0LCBjaGlsZHJlbilcXG4gICAgLy8gTGFzdCBwb3NpdGlvbiBvZiB0aGUgcG9pbnRlciwgaW4gc2NyZWVuIHNwYWNlIChiZXR3ZWVuIC0xIGFuZCArMSkuXFxuICAgIGNvbnN0IHBvaW50ZXIgPSB7IHg6IDAsIHk6IDAgfVxcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50SG92ZXIuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuICAgICAgICBwb2ludGVyLnggPSBldmVudC5jdXJyZW50LnhcXG4gICAgICAgIHBvaW50ZXIueSA9IGV2ZW50LmN1cnJlbnQueVxcbiAgICB9KVxcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcbiAgICAgICAgY29uc3QgaWQgPSBkZWZlcnJlZC5yZWFkSUQoZXZlbnQueCwgZXZlbnQueSlcXG4gICAgICAgIGlmIChpZCA+IDApIHtcXG4gICAgICAgICAgICBjb25zdCBpbmRleCA9IGlkIC0gMVxcbiAgICAgICAgICAgIGNvbG9yc1tpbmRleF0gPSBUZ2RDb2xvci5mcm9tSFNMKE1hdGgucmFuZG9tKCksIDEsIDAuNSkudG9WZWM0KClcXG4gICAgICAgIH1cXG4gICAgfSlcXG4gICAgY29udGV4dC5hZGQoXFxuICAgICAgICAoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcikgPT4ge1xcbiAgICAgICAgICAgIHJvb3QudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjIpXFxuICAgICAgICB9LFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICAvLyBUaGUgb2JqZWN0cyBtb3ZlLCBzbyB3ZSBwaWNrIGF0IGV2ZXJ5IGZyYW1lLCBldmVuIGlmIHRoZSBwb2ludGVyIGRvZXMgbm90IG1vdmUuXFxuICAgICAgICAoKSA9PiB7XFxuICAgICAgICAgICAgY29uc3QgaW5kZXggPSBkZWZlcnJlZC5yZWFkSUQocG9pbnRlci54LCBwb2ludGVyLnkpXFxuICAgICAgICAgICAgYW5pbWF0aW9ucy5ob3ZlcihpbmRleClcXG4gICAgICAgICAgICBvbkhvdmVyKGluZGV4KVxcbiAgICAgICAgfSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XFxuICAgICAgICAgICAgdGV4dHVyZTogdGV4dHVyZUJhY2tncm91bmQsXFxuICAgICAgICB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBjdWxsOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBibGVuZDogXFxcImFscGhhXFxcIixcXG4gICAgICAgICAgICBjaGlsZHJlbjogW1xcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgICAgICB0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxcbiAgICAgICAgICAgICAgICAgICAgZmlsdGVyczogW1xcbiAgICAgICAgICAgICAgICAgICAgICAgIG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5kZWZlcnJlZCxcXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2F2aXR5OiB7fSxcXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2hhZGluZzogZmFsc2UsXFxuICAgICAgICAgICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgICAgICAgICBdLFxcbiAgICAgICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICBdLFxcbiAgICAgICAgICAgIC8vIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHsgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbywgc2NhbGVZOiAtMSB9KV0sXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yYml0QXJvdW5kWCgtMC40KVxcbiAgICBwbGFuZS50cmFuc2ZvLm9yaWVudGF0aW9uID0gY29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvblxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDUuNSwgNS41KVxcbiAgICBjb250ZXh0LnBsYXkoKVwiLFwiaGlnaGxpZ2h0KClcIjpcIi8qKlxcbiAqIFRoZSBob3ZlcmVkIG9iamVjdCBpcyBwYWludGVkIGluIHdoaXRlLCB0aGUgb3RoZXJzIHdpdGggdGhlaXIgb3duIGNvbG9yLlxcbiAqL1xcbmZ1bmN0aW9uIGhpZ2hsaWdodChtYXRlcmlhbHM6IFRnZE1hdGVyaWFsVG9vbltdLCBjb2xvcnM6IFRnZFZlYzRbXSwgaGlnaGxpZ2h0czogVGdkVmVjNFtdLCBpZDogbnVtYmVyKSB7XFxuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBtYXRlcmlhbHMubGVuZ3RoOyBpbmRleCsrKSB7XFxuICAgICAgICBtYXRlcmlhbHNbaW5kZXhdLmNvbG9yID0gaW5kZXggKyAxID09PSBpZCA/IGhpZ2hsaWdodHNbaW5kZXhdIDogY29sb3JzW2luZGV4XVxcbiAgICB9XFxufVxcblxcbmZ1bmN0aW9uIGhpZ2hsaWdodENvbG9yKGlucHV0OiBUZ2RWZWM0KTogVGdkVmVjNCB7XFxuICAgIGNvbnN0IGNvbG9yID0gbmV3IFRnZENvbG9yKGlucHV0KVxcbiAgICAvLyBjb2xvci5SICs9IDAuNSAqICgxIC0gY29sb3IuUilcXG4gICAgLy8gY29sb3IuRyArPSAwLjUgKiAoMSAtIGNvbG9yLkcpXFxuICAgIC8vIGNvbG9yLkIgKz0gMC41ICogKDEgLSBjb2xvci5CKVxcbiAgICBjb2xvci5SICo9IDAuNVxcbiAgICBjb2xvci5HICo9IDAuNVxcbiAgICBjb2xvci5CICo9IDAuNVxcbiAgICByZXR1cm4gY29sb3IudG9WZWM0KClcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcbiAgICBUZ2RBbmltYXRpb24sXFxuICAgIHRnZENhbGNNaXgsXFxuICAgIHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQsXFxuICAgIFRnZENvbG9yLFxcbiAgICB0eXBlIFRnZENvbnRleHQsXFxuICAgIFRnZEZpbHRlcixcXG4gICAgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxcbiAgICBUZ2RGaWx0ZXJWZXJiYXRpbSxcXG4gICAgVGdkR2VvbWV0cnlCb3gsXFxuICAgIFRnZEdlb21ldHJ5R2x0ZixcXG4gICAgVGdkR2VvbWV0cnlQbGFuZSxcXG4gICAgVGdkR2VvbWV0cnlTcGhlcmVJY28sXFxuICAgIFRnZE1hdGVyaWFsLFxcbiAgICBUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuICAgIFRnZE1hdGVyaWFsRmxhdFRleHR1cmUsXFxuICAgIFRnZE1hdGVyaWFsVG9vbixcXG4gICAgdHlwZSBUZ2RNZXNoLFxcbiAgICBUZ2RQYWludGVyQmFja2dyb3VuZCxcXG4gICAgVGdkUGFpbnRlckNsZWFyLFxcbiAgICBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxcbiAgICBUZ2RQYWludGVyRmlsdGVyLFxcbiAgICBUZ2RQYWludGVyU3RhdGUsXFxuICAgIFRnZFRleHR1cmUyRCxcXG4gICAgVGdkVHJhbnNmbyxcXG4gICAgVGdkVmVjNCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTd2l0Y2ggfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5pbXBvcnQgU3V6YW5uZVVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXFxcIlxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcblxcbnR5cGUgUmVzb2x1dGlvbiA9IFxcXCIxXFxcIiB8IFxcXCIxLzJcXFwiIHwgXFxcIjEvNFxcXCIgfCBcXFwiMS84XFxcIlxcblxcbmNvbnN0IFJFU09MVVRJT05TOiBSZWNvcmQ8UmVzb2x1dGlvbiwgbnVtYmVyPiA9IHtcXG4gICAgXFxcIjFcXFwiOiAxLFxcbiAgICBcXFwiMS8yXFxcIjogMSAvIDIsXFxuICAgIFxcXCIxLzRcXFwiOiAxIC8gNCxcXG4gICAgXFxcIjEvOFxcXCI6IDEgLyA4LFxcbn1cXG5cXG5jb25zdCBDT1VOVCA9IDEyXFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cywgb25Ib3ZlcjogKGlkOiBudW1iZXIpID0+IHZvaWQpOiBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIHtcXG4gICAgY29uc3QgdGV4dHVyZUJhY2tncm91bmQgPSBtYWtlQmFja2dyb3VuZFRleHR1cmUoY29udGV4dClcXG4gICAgLy8gQSByaW5nIG9mIG9iamVjdHMsIHdpdGggYW4gaWQgZnJvbSAxIHRvIENPVU5ULlxcbiAgICBjb25zdCBjb2xvcnM6IFRnZFZlYzRbXSA9IFtdXFxuICAgIGNvbnN0IG1hdGVyaWFsczogVGdkTWF0ZXJpYWxUb29uW10gPSBbXVxcbiAgICBjb25zdCBjaGlsZHJlbjogVGdkTWVzaFtdID0gW11cXG4gICAgY29uc3QgYm94ID0gbmV3IFRnZEdlb21ldHJ5Qm94KHsgc2l6ZVg6IDAuNiwgc2l6ZVk6IDAuNiwgc2l6ZVo6IDAuNiB9KVxcbiAgICBjb25zdCBzcGhlcmUgPSBuZXcgVGdkR2VvbWV0cnlTcGhlcmVJY28oeyByYWRpdXM6IDAuNCwgc3ViZGl2aXNpb25zOiAyIH0pXFxuICAgIGNvbnN0IHN1emFubmUgPSBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5zdXphbm5lIH0pXFxuICAgIC8vIFdlIGFsdGVybmF0ZTogYm94ID4gc3BoZXJlID4gc3V6YW5uZSA+IGJveCA+IC4uLlxcbiAgICBjb25zdCBnZW9tZXRyaWVzID0gW2JveCwgc3BoZXJlLCBzdXphbm5lXVxcbiAgICAvLyBTdXphbm5lIGlzIGFib3V0IDIgdW5pdHMgd2lkZTogd2Ugc2NhbGUgaXQgZG93biB0byB0aGUgc2l6ZSBvZiB0aGUgb3RoZXJzLlxcbiAgICBjb25zdCBzY2FsZXMgPSBbMSwgMSwgMC4zNV1cXG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IENPVU5UOyBpbmRleCsrKSB7XFxuICAgICAgICBjb25zdCBhbmdsZSA9ICgyICogTWF0aC5QSSAqIGluZGV4KSAvIENPVU5UXFxuICAgICAgICBjb25zdCBjb2xvciA9IFRnZENvbG9yLmZyb21IU0woaW5kZXggLyBDT1VOVCwgMC44LCAwLjUpLnRvVmVjNCgpXFxuICAgICAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbFRvb24oeyBjb2xvciwgc2hhZGVzOiA0LCBzcGVjdWxhclNoYXJwbmVzczogMC41IH0pXFxuICAgICAgICBjb25zdCBzY2FsZSA9IHNjYWxlc1tpbmRleCAlIHNjYWxlcy5sZW5ndGhdXFxuICAgICAgICBjb2xvcnMucHVzaChjb2xvcilcXG4gICAgICAgIG1hdGVyaWFscy5wdXNoKG1hdGVyaWFsKVxcbiAgICAgICAgY2hpbGRyZW4ucHVzaCh7XFxuICAgICAgICAgICAgaWQ6IGluZGV4ICsgMSxcXG4gICAgICAgICAgICBnZW9tZXRyeTogZ2VvbWV0cmllc1tpbmRleCAlIGdlb21ldHJpZXMubGVuZ3RoXSxcXG4gICAgICAgICAgICBtYXRlcmlhbCxcXG4gICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7XFxuICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBbMiAqIE1hdGguY29zKGFuZ2xlKSwgMCwgMiAqIE1hdGguc2luKGFuZ2xlKV0sXFxuICAgICAgICAgICAgICAgIHNjYWxlOiBbc2NhbGUsIHNjYWxlLCBzY2FsZV0sXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIH0pXFxuICAgIH1cXG4gICAgY29uc3Qgcm9vdDogVGdkTWVzaCA9IHsgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSwgdmlzaWJsZTogdHJ1ZSwgY2hpbGRyZW4gfVxcbiAgICAvLyBUaGlzIG1lc2ggaGFzIG5vIGlkOiBpdCBjYW5ub3QgYmUgcGlja2VkLCBidXQgaXQgaGlkZXMgdGhlIG9iamVjdHMgYmVoaW5kIGl0LlxcbiAgICAvLyBJdCBkb2VzIG5vdCBiZWxvbmcgdG8gdGhlIHJvdGF0aW5nIHJvb3QsIHNvIGl0IGtlZXBzIGZhY2luZyB0aGUgaW5pdGlhbCBjYW1lcmEuXFxuICAgIGNvbnN0IHBsYW5lOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHsgc2l6ZVg6IDIuNCwgc2l6ZVk6IDIuNCB9KSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7IHRleHR1cmU6IHRleHR1cmVCYWNrZ3JvdW5kIH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICBtZXNoZXM6IFtyb290LCBwbGFuZV0sXFxuICAgICAgICBlbmFibGVJRHM6IHRydWUsXFxuICAgIH0pXFxuICAgIGNvbnN0IGFuaW1hdGlvbnMgPSBuZXcgQW5pbWF0aW9ucyhjb250ZXh0LCBjaGlsZHJlbilcXG4gICAgLy8gTGFzdCBwb3NpdGlvbiBvZiB0aGUgcG9pbnRlciwgaW4gc2NyZWVuIHNwYWNlIChiZXR3ZWVuIC0xIGFuZCArMSkuXFxuICAgIGNvbnN0IHBvaW50ZXIgPSB7IHg6IDAsIHk6IDAgfVxcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50SG92ZXIuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuICAgICAgICBwb2ludGVyLnggPSBldmVudC5jdXJyZW50LnhcXG4gICAgICAgIHBvaW50ZXIueSA9IGV2ZW50LmN1cnJlbnQueVxcbiAgICB9KVxcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcbiAgICAgICAgY29uc3QgaWQgPSBkZWZlcnJlZC5yZWFkSUQoZXZlbnQueCwgZXZlbnQueSlcXG4gICAgICAgIGlmIChpZCA+IDApIHtcXG4gICAgICAgICAgICBjb25zdCBpbmRleCA9IGlkIC0gMVxcbiAgICAgICAgICAgIGNvbG9yc1tpbmRleF0gPSBUZ2RDb2xvci5mcm9tSFNMKE1hdGgucmFuZG9tKCksIDEsIDAuNSkudG9WZWM0KClcXG4gICAgICAgIH1cXG4gICAgfSlcXG4gICAgY29udGV4dC5hZGQoXFxuICAgICAgICAoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcikgPT4ge1xcbiAgICAgICAgICAgIHJvb3QudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjIpXFxuICAgICAgICB9LFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICAvLyBUaGUgb2JqZWN0cyBtb3ZlLCBzbyB3ZSBwaWNrIGF0IGV2ZXJ5IGZyYW1lLCBldmVuIGlmIHRoZSBwb2ludGVyIGRvZXMgbm90IG1vdmUuXFxuICAgICAgICAoKSA9PiB7XFxuICAgICAgICAgICAgY29uc3QgaW5kZXggPSBkZWZlcnJlZC5yZWFkSUQocG9pbnRlci54LCBwb2ludGVyLnkpXFxuICAgICAgICAgICAgYW5pbWF0aW9ucy5ob3ZlcihpbmRleClcXG4gICAgICAgICAgICBvbkhvdmVyKGluZGV4KVxcbiAgICAgICAgfSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XFxuICAgICAgICAgICAgdGV4dHVyZTogdGV4dHVyZUJhY2tncm91bmQsXFxuICAgICAgICB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBjdWxsOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBibGVuZDogXFxcImFscGhhXFxcIixcXG4gICAgICAgICAgICBjaGlsZHJlbjogW1xcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgICAgICB0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxcbiAgICAgICAgICAgICAgICAgICAgZmlsdGVyczogW1xcbiAgICAgICAgICAgICAgICAgICAgICAgIG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5kZWZlcnJlZCxcXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2F2aXR5OiB7fSxcXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2hhZGluZzogZmFsc2UsXFxuICAgICAgICAgICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgICAgICAgICBdLFxcbiAgICAgICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICBdLFxcbiAgICAgICAgICAgIC8vIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHsgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbywgc2NhbGVZOiAtMSB9KV0sXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yYml0QXJvdW5kWCgtMC40KVxcbiAgICBwbGFuZS50cmFuc2ZvLm9yaWVudGF0aW9uID0gY29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvblxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDUuNSwgNS41KVxcbiAgICBjb250ZXh0LnBsYXkoKVxcbiAgICByZXR1cm4gZGVmZXJyZWRcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgcmVmRGVmZXJyZWQgPSBSZWFjdC51c2VSZWY8VGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IFtob3ZlcmVkLCBzZXRIb3ZlcmVkXSA9IFJlYWN0LnVzZVN0YXRlKDApXFxuICAgIGNvbnN0IFtlbmFibGVJRHMsIHNldEVuYWJsZUlEc10gPSBSZWFjdC51c2VTdGF0ZSh0cnVlKVxcbiAgICBjb25zdCBbcmVzb2x1dGlvbiwgc2V0UmVzb2x1dGlvbl0gPSBSZWFjdC51c2VTdGF0ZTxSZXNvbHV0aW9uPihcXFwiMVxcXCIpXFxuICAgIGNvbnN0IGhhbmRsZUVuYWJsZUlEc0NoYW5nZSA9ICh2YWx1ZTogYm9vbGVhbikgPT4ge1xcbiAgICAgICAgc2V0RW5hYmxlSURzKHZhbHVlKVxcbiAgICAgICAgY29uc3QgZGVmZXJyZWQgPSByZWZEZWZlcnJlZC5jdXJyZW50XFxuICAgICAgICBpZiAoZGVmZXJyZWQpIGRlZmVycmVkLmVuYWJsZUlEcyA9IHZhbHVlXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlUmVzb2x1dGlvbkNoYW5nZSA9ICh2YWx1ZTogUmVzb2x1dGlvbikgPT4ge1xcbiAgICAgICAgc2V0UmVzb2x1dGlvbih2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGRlZmVycmVkID0gcmVmRGVmZXJyZWQuY3VycmVudFxcbiAgICAgICAgaWYgKGRlZmVycmVkKSBkZWZlcnJlZC5yZXNvbHV0aW9uSURzID0gUkVTT0xVVElPTlNbdmFsdWVdXFxuICAgIH1cXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuICAgICAgICAgICAgICAgIHJlZkRlZmVycmVkLmN1cnJlbnQgPSBpbml0KGNvbnRleHQsIGFzc2V0cywgc2V0SG92ZXJlZClcXG4gICAgICAgICAgICB9fVxcbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XFxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG4gICAgICAgICAgICBnaXptbz5cXG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCIgZmxleFdyYXA9XFxcIndyYXBcXFwiIGdhcD1cXFwiU1xcXCI+XFxuICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXtlbmFibGVJRHN9IG9uQ2hhbmdlPXtoYW5kbGVFbmFibGVJRHNDaGFuZ2V9PlxcbiAgICAgICAgICAgICAgICAgICAgZW5hYmxlSURzXFxuICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cXG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXtyZXNvbHV0aW9ufSBvbkNoYW5nZT17aGFuZGxlUmVzb2x1dGlvbkNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiMVxcXCI+MTwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIjEvMlxcXCI+MS8yPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiMS80XFxcIj4xLzQ8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCIxLzhcXFwiPjEvODwvZGl2PlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxcbiAgICAgICAgICAgICAgICA8ZGl2Pntob3ZlcmVkID4gMCA/IGBIb3ZlcmVkIGlkOiAke2hvdmVyZWR9YCA6IFxcXCJOb3RoaW5nIGhvdmVyZWRcXFwifTwvZGl2PlxcbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgPC9WaWV3PlxcbiAgICApXFxufVxcblxcbi8qKlxcbiAqIFRoZSBob3ZlcmVkIG9iamVjdCBpcyBwYWludGVkIGluIHdoaXRlLCB0aGUgb3RoZXJzIHdpdGggdGhlaXIgb3duIGNvbG9yLlxcbiAqL1xcbmZ1bmN0aW9uIGhpZ2hsaWdodChtYXRlcmlhbHM6IFRnZE1hdGVyaWFsVG9vbltdLCBjb2xvcnM6IFRnZFZlYzRbXSwgaGlnaGxpZ2h0czogVGdkVmVjNFtdLCBpZDogbnVtYmVyKSB7XFxuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBtYXRlcmlhbHMubGVuZ3RoOyBpbmRleCsrKSB7XFxuICAgICAgICBtYXRlcmlhbHNbaW5kZXhdLmNvbG9yID0gaW5kZXggKyAxID09PSBpZCA/IGhpZ2hsaWdodHNbaW5kZXhdIDogY29sb3JzW2luZGV4XVxcbiAgICB9XFxufVxcblxcbmZ1bmN0aW9uIGhpZ2hsaWdodENvbG9yKGlucHV0OiBUZ2RWZWM0KTogVGdkVmVjNCB7XFxuICAgIGNvbnN0IGNvbG9yID0gbmV3IFRnZENvbG9yKGlucHV0KVxcbiAgICAvLyBjb2xvci5SICs9IDAuNSAqICgxIC0gY29sb3IuUilcXG4gICAgLy8gY29sb3IuRyArPSAwLjUgKiAoMSAtIGNvbG9yLkcpXFxuICAgIC8vIGNvbG9yLkIgKz0gMC41ICogKDEgLSBjb2xvci5CKVxcbiAgICBjb2xvci5SICo9IDAuNVxcbiAgICBjb2xvci5HICo9IDAuNVxcbiAgICBjb2xvci5CICo9IDAuNVxcbiAgICByZXR1cm4gY29sb3IudG9WZWM0KClcXG59XFxuXFxuZnVuY3Rpb24gbWFrZUJhY2tncm91bmRUZXh0dXJlKGNvbnRleHQ6IFRnZENvbnRleHQpOiBUZ2RUZXh0dXJlMkQge1xcbiAgICBjb25zdCBXID0gMjA0OFxcbiAgICBjb25zdCBIID0gMjA0OFxcbiAgICBjb25zdCB7IGNhbnZhcywgY3R4IH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKFcsIEgpXFxuXFxuICAgIGN0eC5maWxsU3R5bGUgPSBuZXcgVGdkQ29sb3IoMC4yLCAwLjMsIDAuNCwgMSkudG9TdHJpbmcoKVxcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgVywgSClcXG4gICAgY3R4LmZvbnQgPSBgJHtNYXRoLm1pbihXLCBIKSAvIDEwfXB4IHNlcmlmYFxcbiAgICBjdHguZmlsbFN0eWxlID0gbmV3IFRnZENvbG9yKDAuOCwgMC42LCAwLjQsIDEpLnRvU3RyaW5nKClcXG4gICAgY3R4LmZpbGxUZXh0KFxcXCJQaWNrIGFuIG9iamVjdFxcXCIsIFcgLyA2LCBIIC8gNClcXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChjYW52YXMpXFxuICAgIHJldHVybiB0ZXh0dXJlXFxufVxcblxcbmNsYXNzIEFuaW1hdGlvbnMge1xcbiAgICBwcml2YXRlIHJlYWRvbmx5IGFuaW1hdGlvbnMgPSBuZXcgTWFwPFxcbiAgICAgICAgbnVtYmVyLFxcbiAgICAgICAge1xcbiAgICAgICAgICAgIGluZGV4OiBudW1iZXJcXG4gICAgICAgICAgICB0aW1lOiBudW1iZXJcXG4gICAgICAgICAgICBhbmltOiBUZ2RBbmltYXRpb24gfCBudWxsXFxuICAgICAgICB9XFxuICAgID4oKVxcblxcbiAgICBjb25zdHJ1Y3RvcihcXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgY29udGV4dDogVGdkQ29udGV4dCxcXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgbWVzaGVzOiBUZ2RNZXNoW10sXFxuICAgICkge31cXG5cXG4gICAgaG92ZXIoaW5kZXg6IG51bWJlcikge1xcbiAgICAgICAgY29uc3QgRFVSQVRJT04gPSA1MDBcXG4gICAgICAgIGNvbnN0IHRpbWUgPSBEYXRlLm5vdygpXFxuICAgICAgICBmb3IgKGNvbnN0IFtrZXksIHZhbF0gb2YgdGhpcy5hbmltYXRpb25zLmVudHJpZXMoKSkge1xcbiAgICAgICAgICAgIGlmIChrZXkgPT09IGluZGV4KSBjb250aW51ZVxcblxcbiAgICAgICAgICAgIGlmICh2YWwuYW5pbSkge1xcbiAgICAgICAgICAgICAgICBjb25zdCBtZXNoID0gdGhpcy5tZXNoZXNbdmFsLmluZGV4XVxcbiAgICAgICAgICAgICAgICBpZiAoIW1lc2gpIGNvbnRpbnVlXFxuXFxuICAgICAgICAgICAgICAgIHRoaXMuY29udGV4dC5hbmltQ2FuY2VsKHZhbC5hbmltKVxcbiAgICAgICAgICAgICAgICB2YWwuYW5pbSA9IG51bGxcXG4gICAgICAgICAgICAgICAgY29uc3QgZHVyYXRpb24gPSBNYXRoLm1pbihEVVJBVElPTiwgTWF0aC5hYnModmFsLnRpbWUgLSB0aW1lKSlcXG4gICAgICAgICAgICAgICAgY29uc3Qgc2NhbGUgPSBtZXNoLnRyYW5zZm8uc2NhbGUueFxcbiAgICAgICAgICAgICAgICB0aGlzLmNvbnRleHQuYW5pbVNjaGVkdWxlKHtcXG4gICAgICAgICAgICAgICAgICAgIGR1cmF0aW9uLFxcbiAgICAgICAgICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGEpID0+IHtcXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBzID0gdGdkQ2FsY01peChzY2FsZSwgMSwgYWxwaGEpXFxuICAgICAgICAgICAgICAgICAgICAgICAgbWVzaC50cmFuc2ZvLnNjYWxlLnNldChbcywgcywgc10pXFxuICAgICAgICAgICAgICAgICAgICB9LFxcbiAgICAgICAgICAgICAgICB9KVxcbiAgICAgICAgICAgIH1cXG4gICAgICAgIH1cXG4gICAgICAgIGlmICghdGhpcy5hbmltYXRpb25zLmhhcyhpbmRleCkpIHtcXG4gICAgICAgICAgICBjb25zdCBtZXNoID0gdGhpcy5tZXNoZXNbaW5kZXhdXFxuICAgICAgICAgICAgaWYgKG1lc2gpIHtcXG4gICAgICAgICAgICAgICAgY29uc3QgYW5pbTogVGdkQW5pbWF0aW9uID0ge1xcbiAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IERVUkFUSU9OLFxcbiAgICAgICAgICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGEpID0+IHtcXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBzID0gdGdkQ2FsY01peCgxLCAyLCBhbHBoYSlcXG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNoLnRyYW5zZm8uc2NhbGUuc2V0KFtzLCBzLCBzXSlcXG4gICAgICAgICAgICAgICAgICAgIH0sXFxuICAgICAgICAgICAgICAgIH1cXG4gICAgICAgICAgICAgICAgdGhpcy5jb250ZXh0LmFuaW1TY2hlZHVsZShhbmltKVxcbiAgICAgICAgICAgICAgICB0aGlzLmFuaW1hdGlvbnMuZGVsZXRlKGluZGV4KVxcbiAgICAgICAgICAgICAgICB0aGlzLmFuaW1hdGlvbnMuc2V0KGluZGV4LCB7XFxuICAgICAgICAgICAgICAgICAgICBhbmltLFxcbiAgICAgICAgICAgICAgICAgICAgaW5kZXgsXFxuICAgICAgICAgICAgICAgICAgICB0aW1lOiBEYXRlLm5vdygpLFxcbiAgICAgICAgICAgICAgICB9KVxcbiAgICAgICAgICAgIH1cXG4gICAgICAgIH1cXG4gICAgfVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcbiAgICBUZ2RBbmltYXRpb24sXG4gICAgdGdkQ2FsY01peCxcbiAgICB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxuICAgIFRnZENvbG9yLFxuICAgIHR5cGUgVGdkQ29udGV4dCxcbiAgICBUZ2RGaWx0ZXIsXG4gICAgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZEZpbHRlclZlcmJhdGltLFxuICAgIFRnZEdlb21ldHJ5Qm94LFxuICAgIFRnZEdlb21ldHJ5R2x0ZixcbiAgICBUZ2RHZW9tZXRyeVBsYW5lLFxuICAgIFRnZEdlb21ldHJ5U3BoZXJlSWNvLFxuICAgIFRnZE1hdGVyaWFsLFxuICAgIFRnZE1hdGVyaWFsRGlmZnVzZSxcbiAgICBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxuICAgIFRnZE1hdGVyaWFsVG9vbixcbiAgICB0eXBlIFRnZE1lc2gsXG4gICAgVGdkUGFpbnRlckJhY2tncm91bmQsXG4gICAgVGdkUGFpbnRlckNsZWFyLFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXG4gICAgVGdkUGFpbnRlckZpbHRlcixcbiAgICBUZ2RQYWludGVyU3RhdGUsXG4gICAgVGdkVGV4dHVyZTJELFxuICAgIFRnZFRyYW5zZm8sXG4gICAgVGdkVmVjNCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTd2l0Y2ggfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXCJcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbnR5cGUgUmVzb2x1dGlvbiA9IFwiMVwiIHwgXCIxLzJcIiB8IFwiMS80XCIgfCBcIjEvOFwiXG5cbmNvbnN0IFJFU09MVVRJT05TOiBSZWNvcmQ8UmVzb2x1dGlvbiwgbnVtYmVyPiA9IHtcbiAgICBcIjFcIjogMSxcbiAgICBcIjEvMlwiOiAxIC8gMixcbiAgICBcIjEvNFwiOiAxIC8gNCxcbiAgICBcIjEvOFwiOiAxIC8gOCxcbn1cblxuY29uc3QgQ09VTlQgPSAxMlxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzLCBvbkhvdmVyOiAoaWQ6IG51bWJlcikgPT4gdm9pZCk6IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcge1xuICAgIC8vICNiZWdpbiBJbml0aWFsaXppbmcgV2ViR0xcbiAgICBjb25zdCB0ZXh0dXJlQmFja2dyb3VuZCA9IG1ha2VCYWNrZ3JvdW5kVGV4dHVyZShjb250ZXh0KVxuICAgIC8vIEEgcmluZyBvZiBvYmplY3RzLCB3aXRoIGFuIGlkIGZyb20gMSB0byBDT1VOVC5cbiAgICBjb25zdCBjb2xvcnM6IFRnZFZlYzRbXSA9IFtdXG4gICAgY29uc3QgbWF0ZXJpYWxzOiBUZ2RNYXRlcmlhbFRvb25bXSA9IFtdXG4gICAgY29uc3QgY2hpbGRyZW46IFRnZE1lc2hbXSA9IFtdXG4gICAgY29uc3QgYm94ID0gbmV3IFRnZEdlb21ldHJ5Qm94KHsgc2l6ZVg6IDAuNiwgc2l6ZVk6IDAuNiwgc2l6ZVo6IDAuNiB9KVxuICAgIGNvbnN0IHNwaGVyZSA9IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC40LCBzdWJkaXZpc2lvbnM6IDIgfSlcbiAgICBjb25zdCBzdXphbm5lID0gbmV3IFRnZEdlb21ldHJ5R2x0Zih7IGRhdGE6IGFzc2V0cy5nbGIuc3V6YW5uZSB9KVxuICAgIC8vIFdlIGFsdGVybmF0ZTogYm94ID4gc3BoZXJlID4gc3V6YW5uZSA+IGJveCA+IC4uLlxuICAgIGNvbnN0IGdlb21ldHJpZXMgPSBbYm94LCBzcGhlcmUsIHN1emFubmVdXG4gICAgLy8gU3V6YW5uZSBpcyBhYm91dCAyIHVuaXRzIHdpZGU6IHdlIHNjYWxlIGl0IGRvd24gdG8gdGhlIHNpemUgb2YgdGhlIG90aGVycy5cbiAgICBjb25zdCBzY2FsZXMgPSBbMSwgMSwgMC4zNV1cbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgQ09VTlQ7IGluZGV4KyspIHtcbiAgICAgICAgY29uc3QgYW5nbGUgPSAoMiAqIE1hdGguUEkgKiBpbmRleCkgLyBDT1VOVFxuICAgICAgICBjb25zdCBjb2xvciA9IFRnZENvbG9yLmZyb21IU0woaW5kZXggLyBDT1VOVCwgMC44LCAwLjUpLnRvVmVjNCgpXG4gICAgICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsVG9vbih7IGNvbG9yLCBzaGFkZXM6IDQsIHNwZWN1bGFyU2hhcnBuZXNzOiAwLjUgfSlcbiAgICAgICAgY29uc3Qgc2NhbGUgPSBzY2FsZXNbaW5kZXggJSBzY2FsZXMubGVuZ3RoXVxuICAgICAgICBjb2xvcnMucHVzaChjb2xvcilcbiAgICAgICAgbWF0ZXJpYWxzLnB1c2gobWF0ZXJpYWwpXG4gICAgICAgIGNoaWxkcmVuLnB1c2goe1xuICAgICAgICAgICAgaWQ6IGluZGV4ICsgMSxcbiAgICAgICAgICAgIGdlb21ldHJ5OiBnZW9tZXRyaWVzW2luZGV4ICUgZ2VvbWV0cmllcy5sZW5ndGhdLFxuICAgICAgICAgICAgbWF0ZXJpYWwsXG4gICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7XG4gICAgICAgICAgICAgICAgcG9zaXRpb246IFsyICogTWF0aC5jb3MoYW5nbGUpLCAwLCAyICogTWF0aC5zaW4oYW5nbGUpXSxcbiAgICAgICAgICAgICAgICBzY2FsZTogW3NjYWxlLCBzY2FsZSwgc2NhbGVdLFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICB9KVxuICAgIH1cbiAgICBjb25zdCByb290OiBUZ2RNZXNoID0geyB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLCB2aXNpYmxlOiB0cnVlLCBjaGlsZHJlbiB9XG4gICAgLy8gVGhpcyBtZXNoIGhhcyBubyBpZDogaXQgY2Fubm90IGJlIHBpY2tlZCwgYnV0IGl0IGhpZGVzIHRoZSBvYmplY3RzIGJlaGluZCBpdC5cbiAgICAvLyBJdCBkb2VzIG5vdCBiZWxvbmcgdG8gdGhlIHJvdGF0aW5nIHJvb3QsIHNvIGl0IGtlZXBzIGZhY2luZyB0aGUgaW5pdGlhbCBjYW1lcmEuXG4gICAgY29uc3QgcGxhbmU6IFRnZE1lc2ggPSB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiAyLjQsIHNpemVZOiAyLjQgfSksXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7IHRleHR1cmU6IHRleHR1cmVCYWNrZ3JvdW5kIH0pLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgIH1cbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcbiAgICAgICAgbWVzaGVzOiBbcm9vdCwgcGxhbmVdLFxuICAgICAgICBlbmFibGVJRHM6IHRydWUsXG4gICAgfSlcbiAgICBjb25zdCBhbmltYXRpb25zID0gbmV3IEFuaW1hdGlvbnMoY29udGV4dCwgY2hpbGRyZW4pXG4gICAgLy8gTGFzdCBwb3NpdGlvbiBvZiB0aGUgcG9pbnRlciwgaW4gc2NyZWVuIHNwYWNlIChiZXR3ZWVuIC0xIGFuZCArMSkuXG4gICAgY29uc3QgcG9pbnRlciA9IHsgeDogMCwgeTogMCB9XG4gICAgY29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudEhvdmVyLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xuICAgICAgICBwb2ludGVyLnggPSBldmVudC5jdXJyZW50LnhcbiAgICAgICAgcG9pbnRlci55ID0gZXZlbnQuY3VycmVudC55XG4gICAgfSlcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGRlZmVycmVkLnJlYWRJRChldmVudC54LCBldmVudC55KVxuICAgICAgICBpZiAoaWQgPiAwKSB7XG4gICAgICAgICAgICBjb25zdCBpbmRleCA9IGlkIC0gMVxuICAgICAgICAgICAgY29sb3JzW2luZGV4XSA9IFRnZENvbG9yLmZyb21IU0woTWF0aC5yYW5kb20oKSwgMSwgMC41KS50b1ZlYzQoKVxuICAgICAgICB9XG4gICAgfSlcbiAgICBjb250ZXh0LmFkZChcbiAgICAgICAgKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICAgICAgICAgIHJvb3QudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjIpXG4gICAgICAgIH0sXG4gICAgICAgIGRlZmVycmVkLFxuICAgICAgICAvLyBUaGUgb2JqZWN0cyBtb3ZlLCBzbyB3ZSBwaWNrIGF0IGV2ZXJ5IGZyYW1lLCBldmVuIGlmIHRoZSBwb2ludGVyIGRvZXMgbm90IG1vdmUuXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGluZGV4ID0gZGVmZXJyZWQucmVhZElEKHBvaW50ZXIueCwgcG9pbnRlci55KVxuICAgICAgICAgICAgYW5pbWF0aW9ucy5ob3ZlcihpbmRleClcbiAgICAgICAgICAgIG9uSG92ZXIoaW5kZXgpXG4gICAgICAgIH0sXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHtcbiAgICAgICAgICAgIHRleHR1cmU6IHRleHR1cmVCYWNrZ3JvdW5kLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgICAgICBkZXB0aDogXCJvZmZcIixcbiAgICAgICAgICAgIGN1bGw6IFwib2ZmXCIsXG4gICAgICAgICAgICBibGVuZDogXCJhbHBoYVwiLFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcnM6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC4uLmRlZmVycmVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhdml0eToge30sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2hhZGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvLyBjaGlsZHJlbjogW25ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7IHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sIHNjYWxlWTogLTEgfSldLFxuICAgICAgICB9KSxcbiAgICApXG4gICAgY29udGV4dC5jYW1lcmEudHJhbnNmby5vcmJpdEFyb3VuZFgoLTAuNClcbiAgICBwbGFuZS50cmFuc2ZvLm9yaWVudGF0aW9uID0gY29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvblxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNS41LCA1LjUpXG4gICAgY29udGV4dC5wbGF5KClcbiAgICAvLyAjZW5kXG4gICAgcmV0dXJuIGRlZmVycmVkXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG4gICAgY29uc3QgcmVmRGVmZXJyZWQgPSBSZWFjdC51c2VSZWY8VGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgW2hvdmVyZWQsIHNldEhvdmVyZWRdID0gUmVhY3QudXNlU3RhdGUoMClcbiAgICBjb25zdCBbZW5hYmxlSURzLCBzZXRFbmFibGVJRHNdID0gUmVhY3QudXNlU3RhdGUodHJ1ZSlcbiAgICBjb25zdCBbcmVzb2x1dGlvbiwgc2V0UmVzb2x1dGlvbl0gPSBSZWFjdC51c2VTdGF0ZTxSZXNvbHV0aW9uPihcIjFcIilcbiAgICBjb25zdCBoYW5kbGVFbmFibGVJRHNDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcbiAgICAgICAgc2V0RW5hYmxlSURzKHZhbHVlKVxuICAgICAgICBjb25zdCBkZWZlcnJlZCA9IHJlZkRlZmVycmVkLmN1cnJlbnRcbiAgICAgICAgaWYgKGRlZmVycmVkKSBkZWZlcnJlZC5lbmFibGVJRHMgPSB2YWx1ZVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVSZXNvbHV0aW9uQ2hhbmdlID0gKHZhbHVlOiBSZXNvbHV0aW9uKSA9PiB7XG4gICAgICAgIHNldFJlc29sdXRpb24odmFsdWUpXG4gICAgICAgIGNvbnN0IGRlZmVycmVkID0gcmVmRGVmZXJyZWQuY3VycmVudFxuICAgICAgICBpZiAoZGVmZXJyZWQpIGRlZmVycmVkLnJlc29sdXRpb25JRHMgPSBSRVNPTFVUSU9OU1t2YWx1ZV1cbiAgICB9XG4gICAgcmV0dXJuIChcbiAgICAgICAgPFZpZXdcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xuICAgICAgICAgICAgICAgIHJlZkRlZmVycmVkLmN1cnJlbnQgPSBpbml0KGNvbnRleHQsIGFzc2V0cywgc2V0SG92ZXJlZClcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBhc3NldHM9e3sgZ2xiOiB7IHN1emFubmU6IFN1emFubmVVUkwgfSB9fVxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cbiAgICAgICAgICAgIGdpem1vPlxuICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVwiZmxleFwiIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCIgYWxpZ25JdGVtcz1cImNlbnRlclwiIGZsZXhXcmFwPVwid3JhcFwiIGdhcD1cIlNcIj5cbiAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17ZW5hYmxlSURzfSBvbkNoYW5nZT17aGFuZGxlRW5hYmxlSURzQ2hhbmdlfT5cbiAgICAgICAgICAgICAgICAgICAgZW5hYmxlSURzXG4gICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyB2YWx1ZT17cmVzb2x1dGlvbn0gb25DaGFuZ2U9e2hhbmRsZVJlc29sdXRpb25DaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIjFcIj4xPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiMS8yXCI+MS8yPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiMS80XCI+MS80PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiMS84XCI+MS84PC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICA8ZGl2Pntob3ZlcmVkID4gMCA/IGBIb3ZlcmVkIGlkOiAke2hvdmVyZWR9YCA6IFwiTm90aGluZyBob3ZlcmVkXCJ9PC9kaXY+XG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cbiAgICAgICAgPC9WaWV3PlxuICAgIClcbn1cblxuLy8gI2JlZ2luIGhpZ2hsaWdodCgpXG4vKipcbiAqIFRoZSBob3ZlcmVkIG9iamVjdCBpcyBwYWludGVkIGluIHdoaXRlLCB0aGUgb3RoZXJzIHdpdGggdGhlaXIgb3duIGNvbG9yLlxuICovXG5mdW5jdGlvbiBoaWdobGlnaHQobWF0ZXJpYWxzOiBUZ2RNYXRlcmlhbFRvb25bXSwgY29sb3JzOiBUZ2RWZWM0W10sIGhpZ2hsaWdodHM6IFRnZFZlYzRbXSwgaWQ6IG51bWJlcikge1xuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBtYXRlcmlhbHMubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICAgIG1hdGVyaWFsc1tpbmRleF0uY29sb3IgPSBpbmRleCArIDEgPT09IGlkID8gaGlnaGxpZ2h0c1tpbmRleF0gOiBjb2xvcnNbaW5kZXhdXG4gICAgfVxufVxuXG5mdW5jdGlvbiBoaWdobGlnaHRDb2xvcihpbnB1dDogVGdkVmVjNCk6IFRnZFZlYzQge1xuICAgIGNvbnN0IGNvbG9yID0gbmV3IFRnZENvbG9yKGlucHV0KVxuICAgIC8vIGNvbG9yLlIgKz0gMC41ICogKDEgLSBjb2xvci5SKVxuICAgIC8vIGNvbG9yLkcgKz0gMC41ICogKDEgLSBjb2xvci5HKVxuICAgIC8vIGNvbG9yLkIgKz0gMC41ICogKDEgLSBjb2xvci5CKVxuICAgIGNvbG9yLlIgKj0gMC41XG4gICAgY29sb3IuRyAqPSAwLjVcbiAgICBjb2xvci5CICo9IDAuNVxuICAgIHJldHVybiBjb2xvci50b1ZlYzQoKVxufVxuLy8gI2VuZFxuXG5mdW5jdGlvbiBtYWtlQmFja2dyb3VuZFRleHR1cmUoY29udGV4dDogVGdkQ29udGV4dCk6IFRnZFRleHR1cmUyRCB7XG4gICAgY29uc3QgVyA9IDIwNDhcbiAgICBjb25zdCBIID0gMjA0OFxuICAgIGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQoVywgSClcblxuICAgIGN0eC5maWxsU3R5bGUgPSBuZXcgVGdkQ29sb3IoMC4yLCAwLjMsIDAuNCwgMSkudG9TdHJpbmcoKVxuICAgIGN0eC5maWxsUmVjdCgwLCAwLCBXLCBIKVxuICAgIGN0eC5mb250ID0gYCR7TWF0aC5taW4oVywgSCkgLyAxMH1weCBzZXJpZmBcbiAgICBjdHguZmlsbFN0eWxlID0gbmV3IFRnZENvbG9yKDAuOCwgMC42LCAwLjQsIDEpLnRvU3RyaW5nKClcbiAgICBjdHguZmlsbFRleHQoXCJQaWNrIGFuIG9iamVjdFwiLCBXIC8gNiwgSCAvIDQpXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChjYW52YXMpXG4gICAgcmV0dXJuIHRleHR1cmVcbn1cblxuY2xhc3MgQW5pbWF0aW9ucyB7XG4gICAgcHJpdmF0ZSByZWFkb25seSBhbmltYXRpb25zID0gbmV3IE1hcDxcbiAgICAgICAgbnVtYmVyLFxuICAgICAgICB7XG4gICAgICAgICAgICBpbmRleDogbnVtYmVyXG4gICAgICAgICAgICB0aW1lOiBudW1iZXJcbiAgICAgICAgICAgIGFuaW06IFRnZEFuaW1hdGlvbiB8IG51bGxcbiAgICAgICAgfVxuICAgID4oKVxuXG4gICAgY29uc3RydWN0b3IoXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgY29udGV4dDogVGdkQ29udGV4dCxcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBtZXNoZXM6IFRnZE1lc2hbXSxcbiAgICApIHt9XG5cbiAgICBob3ZlcihpbmRleDogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IERVUkFUSU9OID0gNTAwXG4gICAgICAgIGNvbnN0IHRpbWUgPSBEYXRlLm5vdygpXG4gICAgICAgIGZvciAoY29uc3QgW2tleSwgdmFsXSBvZiB0aGlzLmFuaW1hdGlvbnMuZW50cmllcygpKSB7XG4gICAgICAgICAgICBpZiAoa2V5ID09PSBpbmRleCkgY29udGludWVcblxuICAgICAgICAgICAgaWYgKHZhbC5hbmltKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgbWVzaCA9IHRoaXMubWVzaGVzW3ZhbC5pbmRleF1cbiAgICAgICAgICAgICAgICBpZiAoIW1lc2gpIGNvbnRpbnVlXG5cbiAgICAgICAgICAgICAgICB0aGlzLmNvbnRleHQuYW5pbUNhbmNlbCh2YWwuYW5pbSlcbiAgICAgICAgICAgICAgICB2YWwuYW5pbSA9IG51bGxcbiAgICAgICAgICAgICAgICBjb25zdCBkdXJhdGlvbiA9IE1hdGgubWluKERVUkFUSU9OLCBNYXRoLmFicyh2YWwudGltZSAtIHRpbWUpKVxuICAgICAgICAgICAgICAgIGNvbnN0IHNjYWxlID0gbWVzaC50cmFuc2ZvLnNjYWxlLnhcbiAgICAgICAgICAgICAgICB0aGlzLmNvbnRleHQuYW5pbVNjaGVkdWxlKHtcbiAgICAgICAgICAgICAgICAgICAgZHVyYXRpb24sXG4gICAgICAgICAgICAgICAgICAgIGFjdGlvbjogKGFscGhhKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBzID0gdGdkQ2FsY01peChzY2FsZSwgMSwgYWxwaGEpXG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNoLnRyYW5zZm8uc2NhbGUuc2V0KFtzLCBzLCBzXSlcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmICghdGhpcy5hbmltYXRpb25zLmhhcyhpbmRleCkpIHtcbiAgICAgICAgICAgIGNvbnN0IG1lc2ggPSB0aGlzLm1lc2hlc1tpbmRleF1cbiAgICAgICAgICAgIGlmIChtZXNoKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYW5pbTogVGdkQW5pbWF0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbjogRFVSQVRJT04sXG4gICAgICAgICAgICAgICAgICAgIGFjdGlvbjogKGFscGhhKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBzID0gdGdkQ2FsY01peCgxLCAyLCBhbHBoYSlcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc2gudHJhbnNmby5zY2FsZS5zZXQoW3MsIHMsIHNdKVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLmNvbnRleHQuYW5pbVNjaGVkdWxlKGFuaW0pXG4gICAgICAgICAgICAgICAgdGhpcy5hbmltYXRpb25zLmRlbGV0ZShpbmRleClcbiAgICAgICAgICAgICAgICB0aGlzLmFuaW1hdGlvbnMuc2V0KGluZGV4LCB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW0sXG4gICAgICAgICAgICAgICAgICAgIGluZGV4LFxuICAgICAgICAgICAgICAgICAgICB0aW1lOiBEYXRlLm5vdygpLFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsInRnZENhbGNNaXgiLCJ0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwiVGdkQ29sb3IiLCJUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmciLCJUZ2RHZW9tZXRyeUJveCIsIlRnZEdlb21ldHJ5R2x0ZiIsIlRnZEdlb21ldHJ5UGxhbmUiLCJUZ2RHZW9tZXRyeVNwaGVyZUljbyIsIlRnZE1hdGVyaWFsRmxhdFRleHR1cmUiLCJUZ2RNYXRlcmlhbFRvb24iLCJUZ2RQYWludGVyQmFja2dyb3VuZCIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmciLCJUZ2RQYWludGVyRmlsdGVyIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVHJhbnNmbyIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiVmlld1N3aXRjaCIsIlJlYWN0IiwiU3V6YW5uZVVSTCIsIlZpZXciLCJSRVNPTFVUSU9OUyIsIkNPVU5UIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJvbkhvdmVyIiwidGV4dHVyZUJhY2tncm91bmQiLCJtYWtlQmFja2dyb3VuZFRleHR1cmUiLCJjb2xvcnMiLCJtYXRlcmlhbHMiLCJjaGlsZHJlbiIsImJveCIsInNwaGVyZSIsInN1emFubmUiLCJnZW9tZXRyaWVzIiwic2NhbGVzIiwiaW5kZXgiLCJhbmdsZSIsIk1hdGgiLCJjb2xvciIsIm1hdGVyaWFsIiwic2NhbGUiLCJyb290IiwicGxhbmUiLCJkZWZlcnJlZCIsImFuaW1hdGlvbnMiLCJBbmltYXRpb25zIiwicG9pbnRlciIsImV2ZW50IiwiaWQiLCJfdGltZSIsImRlbHRhIiwicmVmRGVmZXJyZWQiLCJfUmVhY3RfdXNlU3RhdGUiLCJob3ZlcmVkIiwic2V0SG92ZXJlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJlbmFibGVJRHMiLCJzZXRFbmFibGVJRHMiLCJfUmVhY3RfdXNlU3RhdGUyIiwicmVzb2x1dGlvbiIsInNldFJlc29sdXRpb24iLCJoYW5kbGVFbmFibGVJRHNDaGFuZ2UiLCJ2YWx1ZSIsImhhbmRsZVJlc29sdXRpb25DaGFuZ2UiLCJvblJlYWR5IiwiaGlnaGxpZ2h0IiwiaGlnaGxpZ2h0cyIsImhpZ2hsaWdodENvbG9yIiwiaW5wdXQiLCJXIiwiSCIsIl90Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwiY2FudmFzIiwiY3R4IiwidGV4dHVyZSIsIm1lc2hlcyIsIk1hcCIsImhvdmVyIiwiRFVSQVRJT04iLCJ0aW1lIiwiRGF0ZSIsIl9pdGVyYXRvckVycm9yIiwia2V5IiwidmFsIiwibWVzaCIsImR1cmF0aW9uIiwiYWN0aW9uIiwiYWxwaGEiLCJzIiwiYW5pbSIsIlZpZXdCdXR0b24iLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNoQjtBQUVqQyxJQUFNRSxRQUFRO0lBQUMsc0JBQXFCO0lBQTIrSCxlQUFjO0FBQTRvQjtBQUN6cUosSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCx5Q0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1l1QjtBQUMyQztBQUN6QztBQUN5QjtBQUNPO0FBSXpELElBQU15QixjQUEwQztJQUM1QyxLQUFLO0lBQ0wsT0FBTyxJQUFJO0lBQ1gsT0FBTyxJQUFJO0lBQ1gsT0FBTyxJQUFJO0FBQ2Y7QUFFQSxJQUFNQyxRQUFRO0FBRWQsU0FBU0MsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYyxFQUFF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