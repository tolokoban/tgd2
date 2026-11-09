"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_shadow_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-5ca736"], {
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
35033(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _shadow_demo__rspack_import_2 = __webpack_require__(42066);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    // The lights orbit around (0,0,0) at a distance of 8.\n    // Their Y coordinates can be changed with the sliders.\n    let light1Y = INITIAL_LIGHT_Y\n    let light2Y = INITIAL_LIGHT_Y\n    const makeLight = () => {\n        const light = new TgdCameraOrthographic({\n            transfo: new TgdTransfo({ distance: 0 }),\n            // Half of the height of the visible area.\n            spaceHeight: 4,\n            near: 0.1,\n            far: 30,\n        })\n        // Square shadow texture.\n        light.screenWidth = 1\n        light.screenHeight = 1\n        return light\n    }\n    const light1 = makeLight()\n    const light2 = makeLight()\n    const texture = assets.glb.suzanne.createTexture2D(context, 0)\n    const bouncingMonkey: TgdMesh = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        material: new TgdMaterialFlatTexture({ texture }),\n        transfo: new TgdTransfo({ position: [+2, +1, +1] }),\n        visible: true,\n    }\n    const spinningMonkey: TgdMesh = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        material: new TgdMaterialFlatTexture({ texture }),\n        transfo: new TgdTransfo({ position: [-2, +1, +1] }),\n        visible: true,\n    }\n    const ball: TgdMesh = {\n        geometry: new TgdGeometrySphereIco({ radius: 2 }),\n        // The material is set once the shadow textures are available.\n        transfo: new TgdTransfo({ position: [0, 0, -3] }),\n        visible: true,\n    }\n    const shadow1 = new TgdPainterShadow(context, {\n        camera: light1,\n        meshes: [bouncingMonkey, spinningMonkey, ball],\n    })\n    const shadow2 = new TgdPainterShadow(context, {\n        camera: light2,\n        meshes: [bouncingMonkey, spinningMonkey, ball],\n    })\n    // The ground and the ball share the same material to catch the shadows.\n    // A TgdMaterialShadow can wrap another one to catch the shadows of several lights.\n    const material2 = new TgdMaterialShadow({\n        camera: light2,\n        texture: shadow2.texture,\n        material: new TgdMaterialDiffuse({\n            color: new TgdColor(\"#ddd\").toArrayNumber4(),\n        }),\n        color: INITIAL_COLOR2,\n    })\n    const material1 = new TgdMaterialShadow({\n        camera: light1,\n        texture: shadow1.texture,\n        material: material2,\n        color: INITIAL_COLOR1,\n    })\n    // The ball casts a shadow, but it also catches the shadows.\n    ball.material = material1\n    const ground: TgdMesh = {\n        // Normal is +Y = X ^ -Z\n        geometry: new TgdGeometryPlane({\n            sizeX: 100,\n            sizeY: 100,\n            vecX: [1, 0, 0],\n            vecY: [0, 0, -1],\n        }),\n        material: material1,\n        transfo: new TgdTransfo(),\n        visible: true,\n    }\n    // Show where the lights are. They do not cast any shadow.\n    const sunMaterial1 = new TgdMaterialDiffuse({ color: new TgdColor(INITIAL_COLOR1).toArrayNumber4() })\n    const sunMaterial2 = new TgdMaterialDiffuse({ color: new TgdColor(INITIAL_COLOR2).toArrayNumber4() })\n    const sun1: TgdMesh = {\n        geometry: new TgdGeometrySphereIco({ radius: 0.5 }),\n        material: sunMaterial1,\n        transfo: new TgdTransfo({ position: light1.transfo.actualPosition }),\n        visible: true,\n    }\n    const sun2: TgdMesh = {\n        geometry: new TgdGeometrySphereIco({ radius: 0.5 }),\n        material: sunMaterial2,\n        transfo: new TgdTransfo({ position: light2.transfo.actualPosition }),\n        visible: true,\n    }\n    context.add(\n        shadow1,\n        shadow2,\n        new TgdPainterClear(context, { color: [0.1, 0.1, 0.1, 1], depth: 1 }),\n        new TgdPainterState(context, {\n            depth: \"less\",\n            cull: \"back\",\n            children: [\n                new TgdPainterMeshes(context, {\n                    meshes: [ground, bouncingMonkey, spinningMonkey, ball, sun1, sun2],\n                }),\n            ],\n        }),\n        new TgdPainterLogic((time, delta) => {\n            const a1 = time * 0.207\n            const a2 = time * 0.371\n            const r = 8\n            light1.transfo.setPosition(r * Math.cos(a1), light1Y, r * Math.sin(a1)).lookAt([0, 0, 0])\n            sun1.transfo.setPosition(light1.transfo.actualPosition)\n            // The second light is on the opposite side.\n            light2.transfo.setPosition(-r * Math.cos(a2), light2Y, -r * Math.sin(a2)).lookAt([0, 0, 0])\n            sun2.transfo.setPosition(light2.transfo.actualPosition)\n            // One bounce per second, between Y = +1 and Y = +2.\n            bouncingMonkey.transfo.setPosition(+2, 1 + Math.abs(Math.sin(time * Math.PI)), 0)\n            // One turn every 2 seconds.\n            spinningMonkey.transfo.orbitAroundY((-delta * 2 * Math.PI) / 2)\n        }),\n    )\n    context.camera.transfo.setEulerRotation(-30, 0, 0)\n    context.camera.fitSpaceAtTarget(12, 12)\n    context.play()"
};
var FULL = "import {\n    TgdCameraOrthographic,\n    TgdColor,\n    type TgdContext,\n    TgdGeometryPlane,\n    TgdGeometrySphereIco,\n    TgdMaterialDiffuse,\n    TgdMaterialFlatTexture,\n    TgdMaterialShadow,\n    type TgdMesh,\n    TgdPainterClear,\n    TgdPainterLogic,\n    TgdPainterMeshes,\n    TgdPainterShadow,\n    TgdPainterState,\n    TgdTransfo,\n} from \"@tolokoban/tgd\"\nimport { ViewInputColor, ViewSlider } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport { useFloat } from \"@/utils/hooks/float\"\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\"\n\nconst INITIAL_BIAS = 0.1\nconst BIAS_MIN = -0.3\nconst BIAS_MAX = 1\nconst INITIAL_LIGHT_Y = 2\nconst INITIAL_COLOR1 = \"#ffaa1a\"\nconst INITIAL_COLOR2 = \"#1aaaff\"\nconst STORAGE_KEY_BIAS = \"tgd/demo/painter/shadow/bias\"\n\nfunction loadBias(): number {\n    try {\n        const item = window.localStorage.getItem(STORAGE_KEY_BIAS)\n        if (item === null) return INITIAL_BIAS\n\n        const bias = Number(item)\n        if (!Number.isFinite(bias)) return INITIAL_BIAS\n\n        return Math.max(BIAS_MIN, Math.min(BIAS_MAX, bias))\n    } catch {\n        return INITIAL_BIAS\n    }\n}\n\nfunction saveBias(bias: number) {\n    try {\n        window.localStorage.setItem(STORAGE_KEY_BIAS, `${bias}`)\n    } catch {\n        // Storage can be unavailable (private mode, blocked site data, ...).\n    }\n}\n\nfunction init(context: TgdContext, assets: Assets) {\n    // The lights orbit around (0,0,0) at a distance of 8.\n    // Their Y coordinates can be changed with the sliders.\n    let light1Y = INITIAL_LIGHT_Y\n    let light2Y = INITIAL_LIGHT_Y\n    const makeLight = () => {\n        const light = new TgdCameraOrthographic({\n            transfo: new TgdTransfo({ distance: 0 }),\n            // Half of the height of the visible area.\n            spaceHeight: 4,\n            near: 0.1,\n            far: 30,\n        })\n        // Square shadow texture.\n        light.screenWidth = 1\n        light.screenHeight = 1\n        return light\n    }\n    const light1 = makeLight()\n    const light2 = makeLight()\n    const texture = assets.glb.suzanne.createTexture2D(context, 0)\n    const bouncingMonkey: TgdMesh = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        material: new TgdMaterialFlatTexture({ texture }),\n        transfo: new TgdTransfo({ position: [+2, +1, +1] }),\n        visible: true,\n    }\n    const spinningMonkey: TgdMesh = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        material: new TgdMaterialFlatTexture({ texture }),\n        transfo: new TgdTransfo({ position: [-2, +1, +1] }),\n        visible: true,\n    }\n    const ball: TgdMesh = {\n        geometry: new TgdGeometrySphereIco({ radius: 2 }),\n        // The material is set once the shadow textures are available.\n        transfo: new TgdTransfo({ position: [0, 0, -3] }),\n        visible: true,\n    }\n    const shadow1 = new TgdPainterShadow(context, {\n        camera: light1,\n        meshes: [bouncingMonkey, spinningMonkey, ball],\n    })\n    const shadow2 = new TgdPainterShadow(context, {\n        camera: light2,\n        meshes: [bouncingMonkey, spinningMonkey, ball],\n    })\n    // The ground and the ball share the same material to catch the shadows.\n    // A TgdMaterialShadow can wrap another one to catch the shadows of several lights.\n    const material2 = new TgdMaterialShadow({\n        camera: light2,\n        texture: shadow2.texture,\n        material: new TgdMaterialDiffuse({\n            color: new TgdColor(\"#ddd\").toArrayNumber4(),\n        }),\n        color: INITIAL_COLOR2,\n    })\n    const material1 = new TgdMaterialShadow({\n        camera: light1,\n        texture: shadow1.texture,\n        material: material2,\n        color: INITIAL_COLOR1,\n    })\n    // The ball casts a shadow, but it also catches the shadows.\n    ball.material = material1\n    const ground: TgdMesh = {\n        // Normal is +Y = X ^ -Z\n        geometry: new TgdGeometryPlane({\n            sizeX: 100,\n            sizeY: 100,\n            vecX: [1, 0, 0],\n            vecY: [0, 0, -1],\n        }),\n        material: material1,\n        transfo: new TgdTransfo(),\n        visible: true,\n    }\n    // Show where the lights are. They do not cast any shadow.\n    const sunMaterial1 = new TgdMaterialDiffuse({ color: new TgdColor(INITIAL_COLOR1).toArrayNumber4() })\n    const sunMaterial2 = new TgdMaterialDiffuse({ color: new TgdColor(INITIAL_COLOR2).toArrayNumber4() })\n    const sun1: TgdMesh = {\n        geometry: new TgdGeometrySphereIco({ radius: 0.5 }),\n        material: sunMaterial1,\n        transfo: new TgdTransfo({ position: light1.transfo.actualPosition }),\n        visible: true,\n    }\n    const sun2: TgdMesh = {\n        geometry: new TgdGeometrySphereIco({ radius: 0.5 }),\n        material: sunMaterial2,\n        transfo: new TgdTransfo({ position: light2.transfo.actualPosition }),\n        visible: true,\n    }\n    context.add(\n        shadow1,\n        shadow2,\n        new TgdPainterClear(context, { color: [0.1, 0.1, 0.1, 1], depth: 1 }),\n        new TgdPainterState(context, {\n            depth: \"less\",\n            cull: \"back\",\n            children: [\n                new TgdPainterMeshes(context, {\n                    meshes: [ground, bouncingMonkey, spinningMonkey, ball, sun1, sun2],\n                }),\n            ],\n        }),\n        new TgdPainterLogic((time, delta) => {\n            const a1 = time * 0.207\n            const a2 = time * 0.371\n            const r = 8\n            light1.transfo.setPosition(r * Math.cos(a1), light1Y, r * Math.sin(a1)).lookAt([0, 0, 0])\n            sun1.transfo.setPosition(light1.transfo.actualPosition)\n            // The second light is on the opposite side.\n            light2.transfo.setPosition(-r * Math.cos(a2), light2Y, -r * Math.sin(a2)).lookAt([0, 0, 0])\n            sun2.transfo.setPosition(light2.transfo.actualPosition)\n            // One bounce per second, between Y = +1 and Y = +2.\n            bouncingMonkey.transfo.setPosition(+2, 1 + Math.abs(Math.sin(time * Math.PI)), 0)\n            // One turn every 2 seconds.\n            spinningMonkey.transfo.orbitAroundY((-delta * 2 * Math.PI) / 2)\n        }),\n    )\n    context.camera.transfo.setEulerRotation(-30, 0, 0)\n    context.camera.fitSpaceAtTarget(12, 12)\n    context.play()\n    return {\n        setBias(bias: number) {\n            material1.bias = bias\n            material2.bias = bias\n            context.paint()\n        },\n        setLight1Y(y: number) {\n            light1Y = y\n            context.paint()\n        },\n        setLight2Y(y: number) {\n            light2Y = y\n            context.paint()\n        },\n        setColor1(color: string) {\n            material1.tint = color\n            sunMaterial1.color = color\n            context.paint()\n        },\n        setColor2(color: string) {\n            material2.tint = color\n            sunMaterial2.color = color\n            context.paint()\n        },\n    }\n}\n\nexport default function Demo() {\n    const ref = React.useRef<ReturnType<typeof init> | null>(null)\n    const initialBias = React.useMemo(loadBias, [])\n    const [bias, setBias] = useFloat(initialBias, ref.current?.setBias)\n    const [light1Y, setLight1Y] = useFloat(INITIAL_LIGHT_Y, ref.current?.setLight1Y)\n    const [light2Y, setLight2Y] = useFloat(INITIAL_LIGHT_Y, ref.current?.setLight2Y)\n    const [color1, setColor1] = React.useState(INITIAL_COLOR1)\n    const [color2, setColor2] = React.useState(INITIAL_COLOR2)\n    const handleColor1Change = (value: string) => {\n        setColor1(value)\n        ref.current?.setColor1(value)\n    }\n    const handleColor2Change = (value: string) => {\n        setColor2(value)\n        ref.current?.setColor2(value)\n    }\n    const handleBiasChange = (value: number) => {\n        setBias(value)\n        saveBias(value)\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                const demo = init(context, assets)\n                ref.current = demo\n                // The sliders may have changed before WebGL was ready.\n                demo.setBias(bias)\n                demo.setLight1Y(light1Y)\n                demo.setLight2Y(light2Y)\n                demo.setColor1(color1)\n                demo.setColor2(color2)\n            }}\n            assets={{ glb: { suzanne: SuzanneURL } }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewSlider\n                value={bias}\n                onChange={handleBiasChange}\n                min={BIAS_MIN}\n                max={BIAS_MAX}\n                step={0.05}\n                text={(value) => `bias: ${value.toFixed(2)}`}\n                wide\n            />\n            <ViewSlider\n                value={light1Y}\n                onChange={setLight1Y}\n                min={0}\n                max={20}\n                step={0.1}\n                text={(value) => `light1.y: ${value.toFixed(1)}`}\n                wide\n            />\n            <ViewSlider\n                value={light2Y}\n                onChange={setLight2Y}\n                min={0}\n                max={20}\n                step={0.1}\n                text={(value) => `light2.y: ${value.toFixed(1)}`}\n                wide\n            />\n            <ViewInputColor label=\"light1 color\" value={color1} onChange={handleColor1Change} />\n            <ViewInputColor label=\"light2 color\" value={color2} onChange={handleColor2Change} />\n        </View>\n    )\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_shadow_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
42066(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
/* import */ var _utils_hooks_float__rspack_import_5 = __webpack_require__(24429);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_6 = __webpack_require__(21278);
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







var INITIAL_BIAS = 0.1;
var BIAS_MIN = -0.3;
var BIAS_MAX = 1;
var INITIAL_LIGHT_Y = 2;
var INITIAL_COLOR1 = "#ffaa1a";
var INITIAL_COLOR2 = "#1aaaff";
var STORAGE_KEY_BIAS = "tgd/demo/painter/shadow/bias";
function loadBias() {
    try {
        var item = window.localStorage.getItem(STORAGE_KEY_BIAS);
        if (item === null) return INITIAL_BIAS;
        var bias = Number(item);
        if (!Number.isFinite(bias)) return INITIAL_BIAS;
        return Math.max(BIAS_MIN, Math.min(BIAS_MAX, bias));
    } catch (unused) {
        return INITIAL_BIAS;
    }
}
function saveBias(bias) {
    try {
        window.localStorage.setItem(STORAGE_KEY_BIAS, "".concat(bias));
    } catch (unused) {
    // Storage can be unavailable (private mode, blocked site data, ...).
    }
}
function init(context, assets) {
    // #begin Initializing WebGL
    // The lights orbit around (0,0,0) at a distance of 8.
    // Their Y coordinates can be changed with the sliders.
    var light1Y = INITIAL_LIGHT_Y;
    var light2Y = INITIAL_LIGHT_Y;
    var makeLight = function makeLight() {
        var light = new _tolokoban_tgd__rspack_import_1.TgdCameraOrthographic({
            transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
                distance: 0
            }),
            // Half of the height of the visible area.
            spaceHeight: 4,
            near: 0.1,
            far: 30
        });
        // Square shadow texture.
        light.screenWidth = 1;
        light.screenHeight = 1;
        return light;
    };
    var light1 = makeLight();
    var light2 = makeLight();
    var texture = assets.glb.suzanne.createTexture2D(context, 0);
    var bouncingMonkey = {
        geometry: assets.glb.suzanne.makeGeometry(),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlatTexture({
            texture: texture
        }),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                +2,
                +1,
                +1
            ]
        }),
        visible: true
    };
    var spinningMonkey = {
        geometry: assets.glb.suzanne.makeGeometry(),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlatTexture({
            texture: texture
        }),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                -2,
                +1,
                +1
            ]
        }),
        visible: true
    };
    var ball = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometrySphereIco({
            radius: 2
        }),
        // The material is set once the shadow textures are available.
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                0,
                -3
            ]
        }),
        visible: true
    };
    var shadow1 = new _tolokoban_tgd__rspack_import_1.TgdPainterShadow(context, {
        camera: light1,
        meshes: [
            bouncingMonkey,
            spinningMonkey,
            ball
        ]
    });
    var shadow2 = new _tolokoban_tgd__rspack_import_1.TgdPainterShadow(context, {
        camera: light2,
        meshes: [
            bouncingMonkey,
            spinningMonkey,
            ball
        ]
    });
    // The ground and the ball share the same material to catch the shadows.
    // A TgdMaterialShadow can wrap another one to catch the shadows of several lights.
    var material2 = new _tolokoban_tgd__rspack_import_1.TgdMaterialShadow({
        camera: light2,
        texture: shadow2.texture,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: new _tolokoban_tgd__rspack_import_1.TgdColor("#ddd").toArrayNumber4()
        }),
        color: INITIAL_COLOR2
    });
    var material1 = new _tolokoban_tgd__rspack_import_1.TgdMaterialShadow({
        camera: light1,
        texture: shadow1.texture,
        material: material2,
        color: INITIAL_COLOR1
    });
    // The ball casts a shadow, but it also catches the shadows.
    ball.material = material1;
    var ground = {
        // Normal is +Y = X ^ -Z
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryPlane({
            sizeX: 100,
            sizeY: 100,
            vecX: [
                1,
                0,
                0
            ],
            vecY: [
                0,
                0,
                -1
            ]
        }),
        material: material1,
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo(),
        visible: true
    };
    // Show where the lights are. They do not cast any shadow.
    var sunMaterial1 = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
        color: new _tolokoban_tgd__rspack_import_1.TgdColor(INITIAL_COLOR1).toArrayNumber4()
    });
    var sunMaterial2 = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
        color: new _tolokoban_tgd__rspack_import_1.TgdColor(INITIAL_COLOR2).toArrayNumber4()
    });
    var sun1 = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometrySphereIco({
            radius: 0.5
        }),
        material: sunMaterial1,
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: light1.transfo.actualPosition
        }),
        visible: true
    };
    var sun2 = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometrySphereIco({
            radius: 0.5
        }),
        material: sunMaterial2,
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: light2.transfo.actualPosition
        }),
        visible: true
    };
    context.add(shadow1, shadow2, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.1,
            0.1,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterMeshes(context, {
                meshes: [
                    ground,
                    bouncingMonkey,
                    spinningMonkey,
                    ball,
                    sun1,
                    sun2
                ]
            })
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time, delta) {
        var a1 = time * 0.207;
        var a2 = time * 0.371;
        var r = 8;
        light1.transfo.setPosition(r * Math.cos(a1), light1Y, r * Math.sin(a1)).lookAt([
            0,
            0,
            0
        ]);
        sun1.transfo.setPosition(light1.transfo.actualPosition);
        // The second light is on the opposite side.
        light2.transfo.setPosition(-r * Math.cos(a2), light2Y, -r * Math.sin(a2)).lookAt([
            0,
            0,
            0
        ]);
        sun2.transfo.setPosition(light2.transfo.actualPosition);
        // One bounce per second, between Y = +1 and Y = +2.
        bouncingMonkey.transfo.setPosition(+2, 1 + Math.abs(Math.sin(time * Math.PI)), 0);
        // One turn every 2 seconds.
        spinningMonkey.transfo.orbitAroundY(-delta * 2 * Math.PI / 2);
    }));
    context.camera.transfo.setEulerRotation(-30, 0, 0);
    context.camera.fitSpaceAtTarget(12, 12);
    context.play();
    // #end
    return {
        setBias: function setBias(bias) {
            material1.bias = bias;
            material2.bias = bias;
            context.paint();
        },
        setLight1Y: function setLight1Y(y) {
            light1Y = y;
            context.paint();
        },
        setLight2Y: function setLight2Y(y) {
            light2Y = y;
            context.paint();
        },
        setColor1: function setColor1(color) {
            material1.tint = color;
            sunMaterial1.color = color;
            context.paint();
        },
        setColor2: function setColor2(color) {
            material2.tint = color;
            sunMaterial2.color = color;
            context.paint();
        }
    };
}
function Demo() {
    var _ref_current, _ref_current1, _ref_current2;
    var ref = react__rspack_import_3_default().useRef(null);
    var initialBias = react__rspack_import_3_default().useMemo(loadBias, []);
    var _useFloat = _sliced_to_array((0,_utils_hooks_float__rspack_import_5.useFloat)(initialBias, (_ref_current = ref.current) === null || _ref_current === void 0 ? void 0 : _ref_current.setBias), 2), bias = _useFloat[0], setBias = _useFloat[1];
    var _useFloat1 = _sliced_to_array((0,_utils_hooks_float__rspack_import_5.useFloat)(INITIAL_LIGHT_Y, (_ref_current1 = ref.current) === null || _ref_current1 === void 0 ? void 0 : _ref_current1.setLight1Y), 2), light1Y = _useFloat1[0], setLight1Y = _useFloat1[1];
    var _useFloat2 = _sliced_to_array((0,_utils_hooks_float__rspack_import_5.useFloat)(INITIAL_LIGHT_Y, (_ref_current2 = ref.current) === null || _ref_current2 === void 0 ? void 0 : _ref_current2.setLight2Y), 2), light2Y = _useFloat2[0], setLight2Y = _useFloat2[1];
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(INITIAL_COLOR1), 2), color1 = _React_useState[0], setColor1 = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(INITIAL_COLOR2), 2), color2 = _React_useState1[0], setColor2 = _React_useState1[1];
    var handleColor1Change = function handleColor1Change(value) {
        var _ref_current;
        setColor1(value);
        (_ref_current = ref.current) === null || _ref_current === void 0 ? void 0 : _ref_current.setColor1(value);
    };
    var handleColor2Change = function handleColor2Change(value) {
        var _ref_current;
        setColor2(value);
        (_ref_current = ref.current) === null || _ref_current === void 0 ? void 0 : _ref_current.setColor2(value);
    };
    var handleBiasChange = function handleBiasChange(value) {
        setBias(value);
        saveBias(value);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            var demo = init(context, assets);
            ref.current = demo;
            // The sliders may have changed before WebGL was ready.
            demo.setBias(bias);
            demo.setLight1Y(light1Y);
            demo.setLight2Y(light2Y);
            demo.setColor1(color1);
            demo.setColor2(color2);
        },
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_glb__rspack_import_6
            }
        },
        controller: {
            inertiaOrbit: 1000
        },
        gizmo: true,
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                value: bias,
                onChange: handleBiasChange,
                min: BIAS_MIN,
                max: BIAS_MAX,
                step: 0.05,
                text: function text(value) {
                    return "bias: ".concat(value.toFixed(2));
                },
                wide: true
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/shadow.demo.tsx",
                lineNumber: 241,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                value: light1Y,
                onChange: setLight1Y,
                min: 0,
                max: 20,
                step: 0.1,
                text: function text(value) {
                    return "light1.y: ".concat(value.toFixed(1));
                },
                wide: true
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/shadow.demo.tsx",
                lineNumber: 250,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                value: light2Y,
                onChange: setLight2Y,
                min: 0,
                max: 20,
                step: 0.1,
                text: function text(value) {
                    return "light2.y: ".concat(value.toFixed(1));
                },
                wide: true
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/shadow.demo.tsx",
                lineNumber: 259,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputColor, {
                label: "light1 color",
                value: color1,
                onChange: handleColor1Change
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/shadow.demo.tsx",
                lineNumber: 268,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputColor, {
                label: "light2 color",
                value: color2,
                onChange: handleColor2Change
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/shadow.demo.tsx",
                lineNumber: 269,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/_shadow/shadow.demo.tsx",
        lineNumber: 227,
        columnNumber: 9
    }, this);
}


},
56367(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _shadow__rspack_import_1 = __webpack_require__(35033);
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
        br: "br",
        code: "code",
        h1: "h1",
        hr: "hr",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterShadow.html",
                    children: "TgdPainterShadow"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Framebuffer that holds the distance of a fragment from a light.\nIt is used to compute the shadows cast by a set of meshes."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_shadow__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "You can see artefacts on the hemi-sphere's shadow.",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.br, {}, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                        lineNumber: 10,
                        columnNumber: 51
                    }, this),
                    "\n",
                    "Increase the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "bias"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                        lineNumber: 11,
                        columnNumber: 14
                    }, this),
                    " to fix the issue."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                    lineNumber: 15,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/shadow/page.mdx"
    }, this) : _createMdxContent(props);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zaGFkb3dfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlX2Nzcy01Y2E3MzYuNzQ2NWZkMGI4MTI2Yjk5Yy5qcyIsInNvdXJjZXMiOlsiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3NoYWRvdy9fc2hhZG93L2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zaGFkb3cvX3NoYWRvdy9zaGFkb3cuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2hhZG93L3BhZ2UubWR4Il0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3NoYWRvdy5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIiAgICAvLyBUaGUgbGlnaHRzIG9yYml0IGFyb3VuZCAoMCwwLDApIGF0IGEgZGlzdGFuY2Ugb2YgOC5cXG4gICAgLy8gVGhlaXIgWSBjb29yZGluYXRlcyBjYW4gYmUgY2hhbmdlZCB3aXRoIHRoZSBzbGlkZXJzLlxcbiAgICBsZXQgbGlnaHQxWSA9IElOSVRJQUxfTElHSFRfWVxcbiAgICBsZXQgbGlnaHQyWSA9IElOSVRJQUxfTElHSFRfWVxcbiAgICBjb25zdCBtYWtlTGlnaHQgPSAoKSA9PiB7XFxuICAgICAgICBjb25zdCBsaWdodCA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoe1xcbiAgICAgICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAgfSksXFxuICAgICAgICAgICAgLy8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuICAgICAgICAgICAgc3BhY2VIZWlnaHQ6IDQsXFxuICAgICAgICAgICAgbmVhcjogMC4xLFxcbiAgICAgICAgICAgIGZhcjogMzAsXFxuICAgICAgICB9KVxcbiAgICAgICAgLy8gU3F1YXJlIHNoYWRvdyB0ZXh0dXJlLlxcbiAgICAgICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuICAgICAgICBsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuICAgICAgICByZXR1cm4gbGlnaHRcXG4gICAgfVxcbiAgICBjb25zdCBsaWdodDEgPSBtYWtlTGlnaHQoKVxcbiAgICBjb25zdCBsaWdodDIgPSBtYWtlTGlnaHQoKVxcbiAgICBjb25zdCB0ZXh0dXJlID0gYXNzZXRzLmdsYi5zdXphbm5lLmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCAwKVxcbiAgICBjb25zdCBib3VuY2luZ01vbmtleTogVGdkTWVzaCA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoeyB0ZXh0dXJlIH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWysyLCArMSwgKzFdIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgfVxcbiAgICBjb25zdCBzcGlubmluZ01vbmtleTogVGdkTWVzaCA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoeyB0ZXh0dXJlIH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWy0yLCArMSwgKzFdIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgfVxcbiAgICBjb25zdCBiYWxsOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMiB9KSxcXG4gICAgICAgIC8vIFRoZSBtYXRlcmlhbCBpcyBzZXQgb25jZSB0aGUgc2hhZG93IHRleHR1cmVzIGFyZSBhdmFpbGFibGUuXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMCwgLTNdIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgfVxcbiAgICBjb25zdCBzaGFkb3cxID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xcbiAgICAgICAgY2FtZXJhOiBsaWdodDEsXFxuICAgICAgICBtZXNoZXM6IFtib3VuY2luZ01vbmtleSwgc3Bpbm5pbmdNb25rZXksIGJhbGxdLFxcbiAgICB9KVxcbiAgICBjb25zdCBzaGFkb3cyID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xcbiAgICAgICAgY2FtZXJhOiBsaWdodDIsXFxuICAgICAgICBtZXNoZXM6IFtib3VuY2luZ01vbmtleSwgc3Bpbm5pbmdNb25rZXksIGJhbGxdLFxcbiAgICB9KVxcbiAgICAvLyBUaGUgZ3JvdW5kIGFuZCB0aGUgYmFsbCBzaGFyZSB0aGUgc2FtZSBtYXRlcmlhbCB0byBjYXRjaCB0aGUgc2hhZG93cy5cXG4gICAgLy8gQSBUZ2RNYXRlcmlhbFNoYWRvdyBjYW4gd3JhcCBhbm90aGVyIG9uZSB0byBjYXRjaCB0aGUgc2hhZG93cyBvZiBzZXZlcmFsIGxpZ2h0cy5cXG4gICAgY29uc3QgbWF0ZXJpYWwyID0gbmV3IFRnZE1hdGVyaWFsU2hhZG93KHtcXG4gICAgICAgIGNhbWVyYTogbGlnaHQyLFxcbiAgICAgICAgdGV4dHVyZTogc2hhZG93Mi50ZXh0dXJlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcbiAgICAgICAgICAgIGNvbG9yOiBuZXcgVGdkQ29sb3IoXFxcIiNkZGRcXFwiKS50b0FycmF5TnVtYmVyNCgpLFxcbiAgICAgICAgfSksXFxuICAgICAgICBjb2xvcjogSU5JVElBTF9DT0xPUjIsXFxuICAgIH0pXFxuICAgIGNvbnN0IG1hdGVyaWFsMSA9IG5ldyBUZ2RNYXRlcmlhbFNoYWRvdyh7XFxuICAgICAgICBjYW1lcmE6IGxpZ2h0MSxcXG4gICAgICAgIHRleHR1cmU6IHNoYWRvdzEudGV4dHVyZSxcXG4gICAgICAgIG1hdGVyaWFsOiBtYXRlcmlhbDIsXFxuICAgICAgICBjb2xvcjogSU5JVElBTF9DT0xPUjEsXFxuICAgIH0pXFxuICAgIC8vIFRoZSBiYWxsIGNhc3RzIGEgc2hhZG93LCBidXQgaXQgYWxzbyBjYXRjaGVzIHRoZSBzaGFkb3dzLlxcbiAgICBiYWxsLm1hdGVyaWFsID0gbWF0ZXJpYWwxXFxuICAgIGNvbnN0IGdyb3VuZDogVGdkTWVzaCA9IHtcXG4gICAgICAgIC8vIE5vcm1hbCBpcyArWSA9IFggXiAtWlxcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHtcXG4gICAgICAgICAgICBzaXplWDogMTAwLFxcbiAgICAgICAgICAgIHNpemVZOiAxMDAsXFxuICAgICAgICAgICAgdmVjWDogWzEsIDAsIDBdLFxcbiAgICAgICAgICAgIHZlY1k6IFswLCAwLCAtMV0sXFxuICAgICAgICB9KSxcXG4gICAgICAgIG1hdGVyaWFsOiBtYXRlcmlhbDEsXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgfVxcbiAgICAvLyBTaG93IHdoZXJlIHRoZSBsaWdodHMgYXJlLiBUaGV5IGRvIG5vdCBjYXN0IGFueSBzaGFkb3cuXFxuICAgIGNvbnN0IHN1bk1hdGVyaWFsMSA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoeyBjb2xvcjogbmV3IFRnZENvbG9yKElOSVRJQUxfQ09MT1IxKS50b0FycmF5TnVtYmVyNCgpIH0pXFxuICAgIGNvbnN0IHN1bk1hdGVyaWFsMiA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoeyBjb2xvcjogbmV3IFRnZENvbG9yKElOSVRJQUxfQ09MT1IyKS50b0FycmF5TnVtYmVyNCgpIH0pXFxuICAgIGNvbnN0IHN1bjE6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAwLjUgfSksXFxuICAgICAgICBtYXRlcmlhbDogc3VuTWF0ZXJpYWwxLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogbGlnaHQxLnRyYW5zZm8uYWN0dWFsUG9zaXRpb24gfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICB9XFxuICAgIGNvbnN0IHN1bjI6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAwLjUgfSksXFxuICAgICAgICBtYXRlcmlhbDogc3VuTWF0ZXJpYWwyLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogbGlnaHQyLnRyYW5zZm8uYWN0dWFsUG9zaXRpb24gfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICB9XFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgc2hhZG93MSxcXG4gICAgICAgIHNoYWRvdzIsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSwgZGVwdGg6IDEgfSksXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcImxlc3NcXFwiLFxcbiAgICAgICAgICAgIGN1bGw6IFxcXCJiYWNrXFxcIixcXG4gICAgICAgICAgICBjaGlsZHJlbjogW1xcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlck1lc2hlcyhjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgICAgICBtZXNoZXM6IFtncm91bmQsIGJvdW5jaW5nTW9ua2V5LCBzcGlubmluZ01vbmtleSwgYmFsbCwgc3VuMSwgc3VuMl0sXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIF0sXFxuICAgICAgICB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUsIGRlbHRhKSA9PiB7XFxuICAgICAgICAgICAgY29uc3QgYTEgPSB0aW1lICogMC4yMDdcXG4gICAgICAgICAgICBjb25zdCBhMiA9IHRpbWUgKiAwLjM3MVxcbiAgICAgICAgICAgIGNvbnN0IHIgPSA4XFxuICAgICAgICAgICAgbGlnaHQxLnRyYW5zZm8uc2V0UG9zaXRpb24ociAqIE1hdGguY29zKGExKSwgbGlnaHQxWSwgciAqIE1hdGguc2luKGExKSkubG9va0F0KFswLCAwLCAwXSlcXG4gICAgICAgICAgICBzdW4xLnRyYW5zZm8uc2V0UG9zaXRpb24obGlnaHQxLnRyYW5zZm8uYWN0dWFsUG9zaXRpb24pXFxuICAgICAgICAgICAgLy8gVGhlIHNlY29uZCBsaWdodCBpcyBvbiB0aGUgb3Bwb3NpdGUgc2lkZS5cXG4gICAgICAgICAgICBsaWdodDIudHJhbnNmby5zZXRQb3NpdGlvbigtciAqIE1hdGguY29zKGEyKSwgbGlnaHQyWSwgLXIgKiBNYXRoLnNpbihhMikpLmxvb2tBdChbMCwgMCwgMF0pXFxuICAgICAgICAgICAgc3VuMi50cmFuc2ZvLnNldFBvc2l0aW9uKGxpZ2h0Mi50cmFuc2ZvLmFjdHVhbFBvc2l0aW9uKVxcbiAgICAgICAgICAgIC8vIE9uZSBib3VuY2UgcGVyIHNlY29uZCwgYmV0d2VlbiBZID0gKzEgYW5kIFkgPSArMi5cXG4gICAgICAgICAgICBib3VuY2luZ01vbmtleS50cmFuc2ZvLnNldFBvc2l0aW9uKCsyLCAxICsgTWF0aC5hYnMoTWF0aC5zaW4odGltZSAqIE1hdGguUEkpKSwgMClcXG4gICAgICAgICAgICAvLyBPbmUgdHVybiBldmVyeSAyIHNlY29uZHMuXFxuICAgICAgICAgICAgc3Bpbm5pbmdNb25rZXkudHJhbnNmby5vcmJpdEFyb3VuZFkoKC1kZWx0YSAqIDIgKiBNYXRoLlBJKSAvIDIpXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oLTMwLCAwLCAwKVxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEyLCAxMilcXG4gICAgY29udGV4dC5wbGF5KClcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuICAgIFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcXG4gICAgVGdkQ29sb3IsXFxuICAgIHR5cGUgVGdkQ29udGV4dCxcXG4gICAgVGdkR2VvbWV0cnlQbGFuZSxcXG4gICAgVGdkR2VvbWV0cnlTcGhlcmVJY28sXFxuICAgIFRnZE1hdGVyaWFsRGlmZnVzZSxcXG4gICAgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSxcXG4gICAgVGdkTWF0ZXJpYWxTaGFkb3csXFxuICAgIHR5cGUgVGdkTWVzaCxcXG4gICAgVGdkUGFpbnRlckNsZWFyLFxcbiAgICBUZ2RQYWludGVyTG9naWMsXFxuICAgIFRnZFBhaW50ZXJNZXNoZXMsXFxuICAgIFRnZFBhaW50ZXJTaGFkb3csXFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcXG4gICAgVGdkVHJhbnNmbyxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdJbnB1dENvbG9yLCBWaWV3U2xpZGVyIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuaW1wb3J0IHsgdXNlRmxvYXQgfSBmcm9tIFxcXCJAL3V0aWxzL2hvb2tzL2Zsb2F0XFxcIlxcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcXFwiXFxuXFxuY29uc3QgSU5JVElBTF9CSUFTID0gMC4xXFxuY29uc3QgQklBU19NSU4gPSAtMC4zXFxuY29uc3QgQklBU19NQVggPSAxXFxuY29uc3QgSU5JVElBTF9MSUdIVF9ZID0gMlxcbmNvbnN0IElOSVRJQUxfQ09MT1IxID0gXFxcIiNmZmFhMWFcXFwiXFxuY29uc3QgSU5JVElBTF9DT0xPUjIgPSBcXFwiIzFhYWFmZlxcXCJcXG5jb25zdCBTVE9SQUdFX0tFWV9CSUFTID0gXFxcInRnZC9kZW1vL3BhaW50ZXIvc2hhZG93L2JpYXNcXFwiXFxuXFxuZnVuY3Rpb24gbG9hZEJpYXMoKTogbnVtYmVyIHtcXG4gICAgdHJ5IHtcXG4gICAgICAgIGNvbnN0IGl0ZW0gPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oU1RPUkFHRV9LRVlfQklBUylcXG4gICAgICAgIGlmIChpdGVtID09PSBudWxsKSByZXR1cm4gSU5JVElBTF9CSUFTXFxuXFxuICAgICAgICBjb25zdCBiaWFzID0gTnVtYmVyKGl0ZW0pXFxuICAgICAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShiaWFzKSkgcmV0dXJuIElOSVRJQUxfQklBU1xcblxcbiAgICAgICAgcmV0dXJuIE1hdGgubWF4KEJJQVNfTUlOLCBNYXRoLm1pbihCSUFTX01BWCwgYmlhcykpXFxuICAgIH0gY2F0Y2gge1xcbiAgICAgICAgcmV0dXJuIElOSVRJQUxfQklBU1xcbiAgICB9XFxufVxcblxcbmZ1bmN0aW9uIHNhdmVCaWFzKGJpYXM6IG51bWJlcikge1xcbiAgICB0cnkge1xcbiAgICAgICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKFNUT1JBR0VfS0VZX0JJQVMsIGAke2JpYXN9YClcXG4gICAgfSBjYXRjaCB7XFxuICAgICAgICAvLyBTdG9yYWdlIGNhbiBiZSB1bmF2YWlsYWJsZSAocHJpdmF0ZSBtb2RlLCBibG9ja2VkIHNpdGUgZGF0YSwgLi4uKS5cXG4gICAgfVxcbn1cXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuICAgIC8vIFRoZSBsaWdodHMgb3JiaXQgYXJvdW5kICgwLDAsMCkgYXQgYSBkaXN0YW5jZSBvZiA4LlxcbiAgICAvLyBUaGVpciBZIGNvb3JkaW5hdGVzIGNhbiBiZSBjaGFuZ2VkIHdpdGggdGhlIHNsaWRlcnMuXFxuICAgIGxldCBsaWdodDFZID0gSU5JVElBTF9MSUdIVF9ZXFxuICAgIGxldCBsaWdodDJZID0gSU5JVElBTF9MSUdIVF9ZXFxuICAgIGNvbnN0IG1ha2VMaWdodCA9ICgpID0+IHtcXG4gICAgICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuICAgICAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCB9KSxcXG4gICAgICAgICAgICAvLyBIYWxmIG9mIHRoZSBoZWlnaHQgb2YgdGhlIHZpc2libGUgYXJlYS5cXG4gICAgICAgICAgICBzcGFjZUhlaWdodDogNCxcXG4gICAgICAgICAgICBuZWFyOiAwLjEsXFxuICAgICAgICAgICAgZmFyOiAzMCxcXG4gICAgICAgIH0pXFxuICAgICAgICAvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXFxuICAgICAgICBsaWdodC5zY3JlZW5XaWR0aCA9IDFcXG4gICAgICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG4gICAgICAgIHJldHVybiBsaWdodFxcbiAgICB9XFxuICAgIGNvbnN0IGxpZ2h0MSA9IG1ha2VMaWdodCgpXFxuICAgIGNvbnN0IGxpZ2h0MiA9IG1ha2VMaWdodCgpXFxuICAgIGNvbnN0IHRleHR1cmUgPSBhc3NldHMuZ2xiLnN1emFubmUuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIDApXFxuICAgIGNvbnN0IGJvdW5jaW5nTW9ua2V5OiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7IHRleHR1cmUgfSksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbKzIsICsxLCArMV0gfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICB9XFxuICAgIGNvbnN0IHNwaW5uaW5nTW9ua2V5OiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7IHRleHR1cmUgfSksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbLTIsICsxLCArMV0gfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICB9XFxuICAgIGNvbnN0IGJhbGw6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAyIH0pLFxcbiAgICAgICAgLy8gVGhlIG1hdGVyaWFsIGlzIHNldCBvbmNlIHRoZSBzaGFkb3cgdGV4dHVyZXMgYXJlIGF2YWlsYWJsZS5cXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAtM10gfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICB9XFxuICAgIGNvbnN0IHNoYWRvdzEgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XFxuICAgICAgICBjYW1lcmE6IGxpZ2h0MSxcXG4gICAgICAgIG1lc2hlczogW2JvdW5jaW5nTW9ua2V5LCBzcGlubmluZ01vbmtleSwgYmFsbF0sXFxuICAgIH0pXFxuICAgIGNvbnN0IHNoYWRvdzIgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XFxuICAgICAgICBjYW1lcmE6IGxpZ2h0MixcXG4gICAgICAgIG1lc2hlczogW2JvdW5jaW5nTW9ua2V5LCBzcGlubmluZ01vbmtleSwgYmFsbF0sXFxuICAgIH0pXFxuICAgIC8vIFRoZSBncm91bmQgYW5kIHRoZSBiYWxsIHNoYXJlIHRoZSBzYW1lIG1hdGVyaWFsIHRvIGNhdGNoIHRoZSBzaGFkb3dzLlxcbiAgICAvLyBBIFRnZE1hdGVyaWFsU2hhZG93IGNhbiB3cmFwIGFub3RoZXIgb25lIHRvIGNhdGNoIHRoZSBzaGFkb3dzIG9mIHNldmVyYWwgbGlnaHRzLlxcbiAgICBjb25zdCBtYXRlcmlhbDIgPSBuZXcgVGdkTWF0ZXJpYWxTaGFkb3coe1xcbiAgICAgICAgY2FtZXJhOiBsaWdodDIsXFxuICAgICAgICB0ZXh0dXJlOiBzaGFkb3cyLnRleHR1cmUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICAgICAgY29sb3I6IG5ldyBUZ2RDb2xvcihcXFwiI2RkZFxcXCIpLnRvQXJyYXlOdW1iZXI0KCksXFxuICAgICAgICB9KSxcXG4gICAgICAgIGNvbG9yOiBJTklUSUFMX0NPTE9SMixcXG4gICAgfSlcXG4gICAgY29uc3QgbWF0ZXJpYWwxID0gbmV3IFRnZE1hdGVyaWFsU2hhZG93KHtcXG4gICAgICAgIGNhbWVyYTogbGlnaHQxLFxcbiAgICAgICAgdGV4dHVyZTogc2hhZG93MS50ZXh0dXJlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG1hdGVyaWFsMixcXG4gICAgICAgIGNvbG9yOiBJTklUSUFMX0NPTE9SMSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIGJhbGwgY2FzdHMgYSBzaGFkb3csIGJ1dCBpdCBhbHNvIGNhdGNoZXMgdGhlIHNoYWRvd3MuXFxuICAgIGJhbGwubWF0ZXJpYWwgPSBtYXRlcmlhbDFcXG4gICAgY29uc3QgZ3JvdW5kOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgLy8gTm9ybWFsIGlzICtZID0gWCBeIC1aXFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoe1xcbiAgICAgICAgICAgIHNpemVYOiAxMDAsXFxuICAgICAgICAgICAgc2l6ZVk6IDEwMCxcXG4gICAgICAgICAgICB2ZWNYOiBbMSwgMCwgMF0sXFxuICAgICAgICAgICAgdmVjWTogWzAsIDAsIC0xXSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgbWF0ZXJpYWw6IG1hdGVyaWFsMSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICB9XFxuICAgIC8vIFNob3cgd2hlcmUgdGhlIGxpZ2h0cyBhcmUuIFRoZXkgZG8gbm90IGNhc3QgYW55IHNoYWRvdy5cXG4gICAgY29uc3Qgc3VuTWF0ZXJpYWwxID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7IGNvbG9yOiBuZXcgVGdkQ29sb3IoSU5JVElBTF9DT0xPUjEpLnRvQXJyYXlOdW1iZXI0KCkgfSlcXG4gICAgY29uc3Qgc3VuTWF0ZXJpYWwyID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7IGNvbG9yOiBuZXcgVGdkQ29sb3IoSU5JVElBTF9DT0xPUjIpLnRvQXJyYXlOdW1iZXI0KCkgfSlcXG4gICAgY29uc3Qgc3VuMTogVGdkTWVzaCA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlTcGhlcmVJY28oeyByYWRpdXM6IDAuNSB9KSxcXG4gICAgICAgIG1hdGVyaWFsOiBzdW5NYXRlcmlhbDEsXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBsaWdodDEudHJhbnNmby5hY3R1YWxQb3NpdGlvbiB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG4gICAgY29uc3Qgc3VuMjogVGdkTWVzaCA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlTcGhlcmVJY28oeyByYWRpdXM6IDAuNSB9KSxcXG4gICAgICAgIG1hdGVyaWFsOiBzdW5NYXRlcmlhbDIsXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBsaWdodDIudHJhbnNmby5hY3R1YWxQb3NpdGlvbiB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG4gICAgY29udGV4dC5hZGQoXFxuICAgICAgICBzaGFkb3cxLFxcbiAgICAgICAgc2hhZG93MixcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcImJhY2tcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyTWVzaGVzKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgICAgIG1lc2hlczogW2dyb3VuZCwgYm91bmNpbmdNb25rZXksIHNwaW5uaW5nTW9ua2V5LCBiYWxsLCBzdW4xLCBzdW4yXSxcXG4gICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgXSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSwgZGVsdGEpID0+IHtcXG4gICAgICAgICAgICBjb25zdCBhMSA9IHRpbWUgKiAwLjIwN1xcbiAgICAgICAgICAgIGNvbnN0IGEyID0gdGltZSAqIDAuMzcxXFxuICAgICAgICAgICAgY29uc3QgciA9IDhcXG4gICAgICAgICAgICBsaWdodDEudHJhbnNmby5zZXRQb3NpdGlvbihyICogTWF0aC5jb3MoYTEpLCBsaWdodDFZLCByICogTWF0aC5zaW4oYTEpKS5sb29rQXQoWzAsIDAsIDBdKVxcbiAgICAgICAgICAgIHN1bjEudHJhbnNmby5zZXRQb3NpdGlvbihsaWdodDEudHJhbnNmby5hY3R1YWxQb3NpdGlvbilcXG4gICAgICAgICAgICAvLyBUaGUgc2Vjb25kIGxpZ2h0IGlzIG9uIHRoZSBvcHBvc2l0ZSBzaWRlLlxcbiAgICAgICAgICAgIGxpZ2h0Mi50cmFuc2ZvLnNldFBvc2l0aW9uKC1yICogTWF0aC5jb3MoYTIpLCBsaWdodDJZLCAtciAqIE1hdGguc2luKGEyKSkubG9va0F0KFswLCAwLCAwXSlcXG4gICAgICAgICAgICBzdW4yLnRyYW5zZm8uc2V0UG9zaXRpb24obGlnaHQyLnRyYW5zZm8uYWN0dWFsUG9zaXRpb24pXFxuICAgICAgICAgICAgLy8gT25lIGJvdW5jZSBwZXIgc2Vjb25kLCBiZXR3ZWVuIFkgPSArMSBhbmQgWSA9ICsyLlxcbiAgICAgICAgICAgIGJvdW5jaW5nTW9ua2V5LnRyYW5zZm8uc2V0UG9zaXRpb24oKzIsIDEgKyBNYXRoLmFicyhNYXRoLnNpbih0aW1lICogTWF0aC5QSSkpLCAwKVxcbiAgICAgICAgICAgIC8vIE9uZSB0dXJuIGV2ZXJ5IDIgc2Vjb25kcy5cXG4gICAgICAgICAgICBzcGlubmluZ01vbmtleS50cmFuc2ZvLm9yYml0QXJvdW5kWSgoLWRlbHRhICogMiAqIE1hdGguUEkpIC8gMilcXG4gICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigtMzAsIDAsIDApXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMTIsIDEyKVxcbiAgICBjb250ZXh0LnBsYXkoKVxcbiAgICByZXR1cm4ge1xcbiAgICAgICAgc2V0QmlhcyhiaWFzOiBudW1iZXIpIHtcXG4gICAgICAgICAgICBtYXRlcmlhbDEuYmlhcyA9IGJpYXNcXG4gICAgICAgICAgICBtYXRlcmlhbDIuYmlhcyA9IGJpYXNcXG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgICAgIH0sXFxuICAgICAgICBzZXRMaWdodDFZKHk6IG51bWJlcikge1xcbiAgICAgICAgICAgIGxpZ2h0MVkgPSB5XFxuICAgICAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgICAgICB9LFxcbiAgICAgICAgc2V0TGlnaHQyWSh5OiBudW1iZXIpIHtcXG4gICAgICAgICAgICBsaWdodDJZID0geVxcbiAgICAgICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICAgICAgfSxcXG4gICAgICAgIHNldENvbG9yMShjb2xvcjogc3RyaW5nKSB7XFxuICAgICAgICAgICAgbWF0ZXJpYWwxLnRpbnQgPSBjb2xvclxcbiAgICAgICAgICAgIHN1bk1hdGVyaWFsMS5jb2xvciA9IGNvbG9yXFxuICAgICAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgICAgICB9LFxcbiAgICAgICAgc2V0Q29sb3IyKGNvbG9yOiBzdHJpbmcpIHtcXG4gICAgICAgICAgICBtYXRlcmlhbDIudGludCA9IGNvbG9yXFxuICAgICAgICAgICAgc3VuTWF0ZXJpYWwyLmNvbG9yID0gY29sb3JcXG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgICAgIH0sXFxuICAgIH1cXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgcmVmID0gUmVhY3QudXNlUmVmPFJldHVyblR5cGU8dHlwZW9mIGluaXQ+IHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgaW5pdGlhbEJpYXMgPSBSZWFjdC51c2VNZW1vKGxvYWRCaWFzLCBbXSlcXG4gICAgY29uc3QgW2JpYXMsIHNldEJpYXNdID0gdXNlRmxvYXQoaW5pdGlhbEJpYXMsIHJlZi5jdXJyZW50Py5zZXRCaWFzKVxcbiAgICBjb25zdCBbbGlnaHQxWSwgc2V0TGlnaHQxWV0gPSB1c2VGbG9hdChJTklUSUFMX0xJR0hUX1ksIHJlZi5jdXJyZW50Py5zZXRMaWdodDFZKVxcbiAgICBjb25zdCBbbGlnaHQyWSwgc2V0TGlnaHQyWV0gPSB1c2VGbG9hdChJTklUSUFMX0xJR0hUX1ksIHJlZi5jdXJyZW50Py5zZXRMaWdodDJZKVxcbiAgICBjb25zdCBbY29sb3IxLCBzZXRDb2xvcjFdID0gUmVhY3QudXNlU3RhdGUoSU5JVElBTF9DT0xPUjEpXFxuICAgIGNvbnN0IFtjb2xvcjIsIHNldENvbG9yMl0gPSBSZWFjdC51c2VTdGF0ZShJTklUSUFMX0NPTE9SMilcXG4gICAgY29uc3QgaGFuZGxlQ29sb3IxQ2hhbmdlID0gKHZhbHVlOiBzdHJpbmcpID0+IHtcXG4gICAgICAgIHNldENvbG9yMSh2YWx1ZSlcXG4gICAgICAgIHJlZi5jdXJyZW50Py5zZXRDb2xvcjEodmFsdWUpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlQ29sb3IyQ2hhbmdlID0gKHZhbHVlOiBzdHJpbmcpID0+IHtcXG4gICAgICAgIHNldENvbG9yMih2YWx1ZSlcXG4gICAgICAgIHJlZi5jdXJyZW50Py5zZXRDb2xvcjIodmFsdWUpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlQmlhc0NoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBzZXRCaWFzKHZhbHVlKVxcbiAgICAgICAgc2F2ZUJpYXModmFsdWUpXFxuICAgIH1cXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuICAgICAgICAgICAgICAgIGNvbnN0IGRlbW8gPSBpbml0KGNvbnRleHQsIGFzc2V0cylcXG4gICAgICAgICAgICAgICAgcmVmLmN1cnJlbnQgPSBkZW1vXFxuICAgICAgICAgICAgICAgIC8vIFRoZSBzbGlkZXJzIG1heSBoYXZlIGNoYW5nZWQgYmVmb3JlIFdlYkdMIHdhcyByZWFkeS5cXG4gICAgICAgICAgICAgICAgZGVtby5zZXRCaWFzKGJpYXMpXFxuICAgICAgICAgICAgICAgIGRlbW8uc2V0TGlnaHQxWShsaWdodDFZKVxcbiAgICAgICAgICAgICAgICBkZW1vLnNldExpZ2h0MlkobGlnaHQyWSlcXG4gICAgICAgICAgICAgICAgZGVtby5zZXRDb2xvcjEoY29sb3IxKVxcbiAgICAgICAgICAgICAgICBkZW1vLnNldENvbG9yMihjb2xvcjIpXFxuICAgICAgICAgICAgfX1cXG4gICAgICAgICAgICBhc3NldHM9e3sgZ2xiOiB7IHN1emFubmU6IFN1emFubmVVUkwgfSB9fVxcbiAgICAgICAgICAgIGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XFxuICAgICAgICAgICAgZ2l6bW8+XFxuICAgICAgICAgICAgPFZpZXdTbGlkZXJcXG4gICAgICAgICAgICAgICAgdmFsdWU9e2JpYXN9XFxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVCaWFzQ2hhbmdlfVxcbiAgICAgICAgICAgICAgICBtaW49e0JJQVNfTUlOfVxcbiAgICAgICAgICAgICAgICBtYXg9e0JJQVNfTUFYfVxcbiAgICAgICAgICAgICAgICBzdGVwPXswLjA1fVxcbiAgICAgICAgICAgICAgICB0ZXh0PXsodmFsdWUpID0+IGBiaWFzOiAke3ZhbHVlLnRvRml4ZWQoMil9YH1cXG4gICAgICAgICAgICAgICAgd2lkZVxcbiAgICAgICAgICAgIC8+XFxuICAgICAgICAgICAgPFZpZXdTbGlkZXJcXG4gICAgICAgICAgICAgICAgdmFsdWU9e2xpZ2h0MVl9XFxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtzZXRMaWdodDFZfVxcbiAgICAgICAgICAgICAgICBtaW49ezB9XFxuICAgICAgICAgICAgICAgIG1heD17MjB9XFxuICAgICAgICAgICAgICAgIHN0ZXA9ezAuMX1cXG4gICAgICAgICAgICAgICAgdGV4dD17KHZhbHVlKSA9PiBgbGlnaHQxLnk6ICR7dmFsdWUudG9GaXhlZCgxKX1gfVxcbiAgICAgICAgICAgICAgICB3aWRlXFxuICAgICAgICAgICAgLz5cXG4gICAgICAgICAgICA8Vmlld1NsaWRlclxcbiAgICAgICAgICAgICAgICB2YWx1ZT17bGlnaHQyWX1cXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9e3NldExpZ2h0Mll9XFxuICAgICAgICAgICAgICAgIG1pbj17MH1cXG4gICAgICAgICAgICAgICAgbWF4PXsyMH1cXG4gICAgICAgICAgICAgICAgc3RlcD17MC4xfVxcbiAgICAgICAgICAgICAgICB0ZXh0PXsodmFsdWUpID0+IGBsaWdodDIueTogJHt2YWx1ZS50b0ZpeGVkKDEpfWB9XFxuICAgICAgICAgICAgICAgIHdpZGVcXG4gICAgICAgICAgICAvPlxcbiAgICAgICAgICAgIDxWaWV3SW5wdXRDb2xvciBsYWJlbD1cXFwibGlnaHQxIGNvbG9yXFxcIiB2YWx1ZT17Y29sb3IxfSBvbkNoYW5nZT17aGFuZGxlQ29sb3IxQ2hhbmdlfSAvPlxcbiAgICAgICAgICAgIDxWaWV3SW5wdXRDb2xvciBsYWJlbD1cXFwibGlnaHQyIGNvbG9yXFxcIiB2YWx1ZT17Y29sb3IyfSBvbkNoYW5nZT17aGFuZGxlQ29sb3IyQ2hhbmdlfSAvPlxcbiAgICAgICAgPC9WaWV3PlxcbiAgICApXFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuICAgIFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcbiAgICBUZ2RDb2xvcixcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkR2VvbWV0cnlQbGFuZSxcbiAgICBUZ2RHZW9tZXRyeVNwaGVyZUljbyxcbiAgICBUZ2RNYXRlcmlhbERpZmZ1c2UsXG4gICAgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSxcbiAgICBUZ2RNYXRlcmlhbFNoYWRvdyxcbiAgICB0eXBlIFRnZE1lc2gsXG4gICAgVGdkUGFpbnRlckNsZWFyLFxuICAgIFRnZFBhaW50ZXJMb2dpYyxcbiAgICBUZ2RQYWludGVyTWVzaGVzLFxuICAgIFRnZFBhaW50ZXJTaGFkb3csXG4gICAgVGdkUGFpbnRlclN0YXRlLFxuICAgIFRnZFRyYW5zZm8sXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgeyBWaWV3SW5wdXRDb2xvciwgVmlld1NsaWRlciB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcbmltcG9ydCB7IHVzZUZsb2F0IH0gZnJvbSBcIkAvdXRpbHMvaG9va3MvZmxvYXRcIlxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcIlxuXG5jb25zdCBJTklUSUFMX0JJQVMgPSAwLjFcbmNvbnN0IEJJQVNfTUlOID0gLTAuM1xuY29uc3QgQklBU19NQVggPSAxXG5jb25zdCBJTklUSUFMX0xJR0hUX1kgPSAyXG5jb25zdCBJTklUSUFMX0NPTE9SMSA9IFwiI2ZmYWExYVwiXG5jb25zdCBJTklUSUFMX0NPTE9SMiA9IFwiIzFhYWFmZlwiXG5jb25zdCBTVE9SQUdFX0tFWV9CSUFTID0gXCJ0Z2QvZGVtby9wYWludGVyL3NoYWRvdy9iaWFzXCJcblxuZnVuY3Rpb24gbG9hZEJpYXMoKTogbnVtYmVyIHtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBpdGVtID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKFNUT1JBR0VfS0VZX0JJQVMpXG4gICAgICAgIGlmIChpdGVtID09PSBudWxsKSByZXR1cm4gSU5JVElBTF9CSUFTXG5cbiAgICAgICAgY29uc3QgYmlhcyA9IE51bWJlcihpdGVtKVxuICAgICAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShiaWFzKSkgcmV0dXJuIElOSVRJQUxfQklBU1xuXG4gICAgICAgIHJldHVybiBNYXRoLm1heChCSUFTX01JTiwgTWF0aC5taW4oQklBU19NQVgsIGJpYXMpKVxuICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gSU5JVElBTF9CSUFTXG4gICAgfVxufVxuXG5mdW5jdGlvbiBzYXZlQmlhcyhiaWFzOiBudW1iZXIpIHtcbiAgICB0cnkge1xuICAgICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oU1RPUkFHRV9LRVlfQklBUywgYCR7Ymlhc31gKVxuICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBTdG9yYWdlIGNhbiBiZSB1bmF2YWlsYWJsZSAocHJpdmF0ZSBtb2RlLCBibG9ja2VkIHNpdGUgZGF0YSwgLi4uKS5cbiAgICB9XG59XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcbiAgICAvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG4gICAgLy8gVGhlIGxpZ2h0cyBvcmJpdCBhcm91bmQgKDAsMCwwKSBhdCBhIGRpc3RhbmNlIG9mIDguXG4gICAgLy8gVGhlaXIgWSBjb29yZGluYXRlcyBjYW4gYmUgY2hhbmdlZCB3aXRoIHRoZSBzbGlkZXJzLlxuICAgIGxldCBsaWdodDFZID0gSU5JVElBTF9MSUdIVF9ZXG4gICAgbGV0IGxpZ2h0MlkgPSBJTklUSUFMX0xJR0hUX1lcbiAgICBjb25zdCBtYWtlTGlnaHQgPSAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XG4gICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwIH0pLFxuICAgICAgICAgICAgLy8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXG4gICAgICAgICAgICBzcGFjZUhlaWdodDogNCxcbiAgICAgICAgICAgIG5lYXI6IDAuMSxcbiAgICAgICAgICAgIGZhcjogMzAsXG4gICAgICAgIH0pXG4gICAgICAgIC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cbiAgICAgICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXG4gICAgICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcbiAgICAgICAgcmV0dXJuIGxpZ2h0XG4gICAgfVxuICAgIGNvbnN0IGxpZ2h0MSA9IG1ha2VMaWdodCgpXG4gICAgY29uc3QgbGlnaHQyID0gbWFrZUxpZ2h0KClcbiAgICBjb25zdCB0ZXh0dXJlID0gYXNzZXRzLmdsYi5zdXphbm5lLmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCAwKVxuICAgIGNvbnN0IGJvdW5jaW5nTW9ua2V5OiBUZ2RNZXNoID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoeyB0ZXh0dXJlIH0pLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbKzIsICsxLCArMV0gfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgfVxuICAgIGNvbnN0IHNwaW5uaW5nTW9ua2V5OiBUZ2RNZXNoID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoeyB0ZXh0dXJlIH0pLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbLTIsICsxLCArMV0gfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgfVxuICAgIGNvbnN0IGJhbGw6IFRnZE1lc2ggPSB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlTcGhlcmVJY28oeyByYWRpdXM6IDIgfSksXG4gICAgICAgIC8vIFRoZSBtYXRlcmlhbCBpcyBzZXQgb25jZSB0aGUgc2hhZG93IHRleHR1cmVzIGFyZSBhdmFpbGFibGUuXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAtM10gfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgfVxuICAgIGNvbnN0IHNoYWRvdzEgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XG4gICAgICAgIGNhbWVyYTogbGlnaHQxLFxuICAgICAgICBtZXNoZXM6IFtib3VuY2luZ01vbmtleSwgc3Bpbm5pbmdNb25rZXksIGJhbGxdLFxuICAgIH0pXG4gICAgY29uc3Qgc2hhZG93MiA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcbiAgICAgICAgY2FtZXJhOiBsaWdodDIsXG4gICAgICAgIG1lc2hlczogW2JvdW5jaW5nTW9ua2V5LCBzcGlubmluZ01vbmtleSwgYmFsbF0sXG4gICAgfSlcbiAgICAvLyBUaGUgZ3JvdW5kIGFuZCB0aGUgYmFsbCBzaGFyZSB0aGUgc2FtZSBtYXRlcmlhbCB0byBjYXRjaCB0aGUgc2hhZG93cy5cbiAgICAvLyBBIFRnZE1hdGVyaWFsU2hhZG93IGNhbiB3cmFwIGFub3RoZXIgb25lIHRvIGNhdGNoIHRoZSBzaGFkb3dzIG9mIHNldmVyYWwgbGlnaHRzLlxuICAgIGNvbnN0IG1hdGVyaWFsMiA9IG5ldyBUZ2RNYXRlcmlhbFNoYWRvdyh7XG4gICAgICAgIGNhbWVyYTogbGlnaHQyLFxuICAgICAgICB0ZXh0dXJlOiBzaGFkb3cyLnRleHR1cmUsXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcbiAgICAgICAgICAgIGNvbG9yOiBuZXcgVGdkQ29sb3IoXCIjZGRkXCIpLnRvQXJyYXlOdW1iZXI0KCksXG4gICAgICAgIH0pLFxuICAgICAgICBjb2xvcjogSU5JVElBTF9DT0xPUjIsXG4gICAgfSlcbiAgICBjb25zdCBtYXRlcmlhbDEgPSBuZXcgVGdkTWF0ZXJpYWxTaGFkb3coe1xuICAgICAgICBjYW1lcmE6IGxpZ2h0MSxcbiAgICAgICAgdGV4dHVyZTogc2hhZG93MS50ZXh0dXJlLFxuICAgICAgICBtYXRlcmlhbDogbWF0ZXJpYWwyLFxuICAgICAgICBjb2xvcjogSU5JVElBTF9DT0xPUjEsXG4gICAgfSlcbiAgICAvLyBUaGUgYmFsbCBjYXN0cyBhIHNoYWRvdywgYnV0IGl0IGFsc28gY2F0Y2hlcyB0aGUgc2hhZG93cy5cbiAgICBiYWxsLm1hdGVyaWFsID0gbWF0ZXJpYWwxXG4gICAgY29uc3QgZ3JvdW5kOiBUZ2RNZXNoID0ge1xuICAgICAgICAvLyBOb3JtYWwgaXMgK1kgPSBYIF4gLVpcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHtcbiAgICAgICAgICAgIHNpemVYOiAxMDAsXG4gICAgICAgICAgICBzaXplWTogMTAwLFxuICAgICAgICAgICAgdmVjWDogWzEsIDAsIDBdLFxuICAgICAgICAgICAgdmVjWTogWzAsIDAsIC0xXSxcbiAgICAgICAgfSksXG4gICAgICAgIG1hdGVyaWFsOiBtYXRlcmlhbDEsXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgfVxuICAgIC8vIFNob3cgd2hlcmUgdGhlIGxpZ2h0cyBhcmUuIFRoZXkgZG8gbm90IGNhc3QgYW55IHNoYWRvdy5cbiAgICBjb25zdCBzdW5NYXRlcmlhbDEgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHsgY29sb3I6IG5ldyBUZ2RDb2xvcihJTklUSUFMX0NPTE9SMSkudG9BcnJheU51bWJlcjQoKSB9KVxuICAgIGNvbnN0IHN1bk1hdGVyaWFsMiA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoeyBjb2xvcjogbmV3IFRnZENvbG9yKElOSVRJQUxfQ09MT1IyKS50b0FycmF5TnVtYmVyNCgpIH0pXG4gICAgY29uc3Qgc3VuMTogVGdkTWVzaCA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC41IH0pLFxuICAgICAgICBtYXRlcmlhbDogc3VuTWF0ZXJpYWwxLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBsaWdodDEudHJhbnNmby5hY3R1YWxQb3NpdGlvbiB9KSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICB9XG4gICAgY29uc3Qgc3VuMjogVGdkTWVzaCA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC41IH0pLFxuICAgICAgICBtYXRlcmlhbDogc3VuTWF0ZXJpYWwyLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBsaWdodDIudHJhbnNmby5hY3R1YWxQb3NpdGlvbiB9KSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICB9XG4gICAgY29udGV4dC5hZGQoXG4gICAgICAgIHNoYWRvdzEsXG4gICAgICAgIHNoYWRvdzIsXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLCBkZXB0aDogMSB9KSxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgICAgICBkZXB0aDogXCJsZXNzXCIsXG4gICAgICAgICAgICBjdWxsOiBcImJhY2tcIixcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJNZXNoZXMoY29udGV4dCwge1xuICAgICAgICAgICAgICAgICAgICBtZXNoZXM6IFtncm91bmQsIGJvdW5jaW5nTW9ua2V5LCBzcGlubmluZ01vbmtleSwgYmFsbCwgc3VuMSwgc3VuMl0sXG4gICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSwgZGVsdGEpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGExID0gdGltZSAqIDAuMjA3XG4gICAgICAgICAgICBjb25zdCBhMiA9IHRpbWUgKiAwLjM3MVxuICAgICAgICAgICAgY29uc3QgciA9IDhcbiAgICAgICAgICAgIGxpZ2h0MS50cmFuc2ZvLnNldFBvc2l0aW9uKHIgKiBNYXRoLmNvcyhhMSksIGxpZ2h0MVksIHIgKiBNYXRoLnNpbihhMSkpLmxvb2tBdChbMCwgMCwgMF0pXG4gICAgICAgICAgICBzdW4xLnRyYW5zZm8uc2V0UG9zaXRpb24obGlnaHQxLnRyYW5zZm8uYWN0dWFsUG9zaXRpb24pXG4gICAgICAgICAgICAvLyBUaGUgc2Vjb25kIGxpZ2h0IGlzIG9uIHRoZSBvcHBvc2l0ZSBzaWRlLlxuICAgICAgICAgICAgbGlnaHQyLnRyYW5zZm8uc2V0UG9zaXRpb24oLXIgKiBNYXRoLmNvcyhhMiksIGxpZ2h0MlksIC1yICogTWF0aC5zaW4oYTIpKS5sb29rQXQoWzAsIDAsIDBdKVxuICAgICAgICAgICAgc3VuMi50cmFuc2ZvLnNldFBvc2l0aW9uKGxpZ2h0Mi50cmFuc2ZvLmFjdHVhbFBvc2l0aW9uKVxuICAgICAgICAgICAgLy8gT25lIGJvdW5jZSBwZXIgc2Vjb25kLCBiZXR3ZWVuIFkgPSArMSBhbmQgWSA9ICsyLlxuICAgICAgICAgICAgYm91bmNpbmdNb25rZXkudHJhbnNmby5zZXRQb3NpdGlvbigrMiwgMSArIE1hdGguYWJzKE1hdGguc2luKHRpbWUgKiBNYXRoLlBJKSksIDApXG4gICAgICAgICAgICAvLyBPbmUgdHVybiBldmVyeSAyIHNlY29uZHMuXG4gICAgICAgICAgICBzcGlubmluZ01vbmtleS50cmFuc2ZvLm9yYml0QXJvdW5kWSgoLWRlbHRhICogMiAqIE1hdGguUEkpIC8gMilcbiAgICAgICAgfSksXG4gICAgKVxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigtMzAsIDAsIDApXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgxMiwgMTIpXG4gICAgY29udGV4dC5wbGF5KClcbiAgICAvLyAjZW5kXG4gICAgcmV0dXJuIHtcbiAgICAgICAgc2V0QmlhcyhiaWFzOiBudW1iZXIpIHtcbiAgICAgICAgICAgIG1hdGVyaWFsMS5iaWFzID0gYmlhc1xuICAgICAgICAgICAgbWF0ZXJpYWwyLmJpYXMgPSBiaWFzXG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICAgICAgfSxcbiAgICAgICAgc2V0TGlnaHQxWSh5OiBudW1iZXIpIHtcbiAgICAgICAgICAgIGxpZ2h0MVkgPSB5XG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICAgICAgfSxcbiAgICAgICAgc2V0TGlnaHQyWSh5OiBudW1iZXIpIHtcbiAgICAgICAgICAgIGxpZ2h0MlkgPSB5XG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICAgICAgfSxcbiAgICAgICAgc2V0Q29sb3IxKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgICAgICAgIG1hdGVyaWFsMS50aW50ID0gY29sb3JcbiAgICAgICAgICAgIHN1bk1hdGVyaWFsMS5jb2xvciA9IGNvbG9yXG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICAgICAgfSxcbiAgICAgICAgc2V0Q29sb3IyKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgICAgICAgIG1hdGVyaWFsMi50aW50ID0gY29sb3JcbiAgICAgICAgICAgIHN1bk1hdGVyaWFsMi5jb2xvciA9IGNvbG9yXG4gICAgICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICAgICAgfSxcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG4gICAgY29uc3QgcmVmID0gUmVhY3QudXNlUmVmPFJldHVyblR5cGU8dHlwZW9mIGluaXQ+IHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBpbml0aWFsQmlhcyA9IFJlYWN0LnVzZU1lbW8obG9hZEJpYXMsIFtdKVxuICAgIGNvbnN0IFtiaWFzLCBzZXRCaWFzXSA9IHVzZUZsb2F0KGluaXRpYWxCaWFzLCByZWYuY3VycmVudD8uc2V0QmlhcylcbiAgICBjb25zdCBbbGlnaHQxWSwgc2V0TGlnaHQxWV0gPSB1c2VGbG9hdChJTklUSUFMX0xJR0hUX1ksIHJlZi5jdXJyZW50Py5zZXRMaWdodDFZKVxuICAgIGNvbnN0IFtsaWdodDJZLCBzZXRMaWdodDJZXSA9IHVzZUZsb2F0KElOSVRJQUxfTElHSFRfWSwgcmVmLmN1cnJlbnQ/LnNldExpZ2h0MlkpXG4gICAgY29uc3QgW2NvbG9yMSwgc2V0Q29sb3IxXSA9IFJlYWN0LnVzZVN0YXRlKElOSVRJQUxfQ09MT1IxKVxuICAgIGNvbnN0IFtjb2xvcjIsIHNldENvbG9yMl0gPSBSZWFjdC51c2VTdGF0ZShJTklUSUFMX0NPTE9SMilcbiAgICBjb25zdCBoYW5kbGVDb2xvcjFDaGFuZ2UgPSAodmFsdWU6IHN0cmluZykgPT4ge1xuICAgICAgICBzZXRDb2xvcjEodmFsdWUpXG4gICAgICAgIHJlZi5jdXJyZW50Py5zZXRDb2xvcjEodmFsdWUpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZUNvbG9yMkNoYW5nZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiB7XG4gICAgICAgIHNldENvbG9yMih2YWx1ZSlcbiAgICAgICAgcmVmLmN1cnJlbnQ/LnNldENvbG9yMih2YWx1ZSlcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQmlhc0NoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIHNldEJpYXModmFsdWUpXG4gICAgICAgIHNhdmVCaWFzKHZhbHVlKVxuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICA8Vmlld1xuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgZGVtbyA9IGluaXQoY29udGV4dCwgYXNzZXRzKVxuICAgICAgICAgICAgICAgIHJlZi5jdXJyZW50ID0gZGVtb1xuICAgICAgICAgICAgICAgIC8vIFRoZSBzbGlkZXJzIG1heSBoYXZlIGNoYW5nZWQgYmVmb3JlIFdlYkdMIHdhcyByZWFkeS5cbiAgICAgICAgICAgICAgICBkZW1vLnNldEJpYXMoYmlhcylcbiAgICAgICAgICAgICAgICBkZW1vLnNldExpZ2h0MVkobGlnaHQxWSlcbiAgICAgICAgICAgICAgICBkZW1vLnNldExpZ2h0MlkobGlnaHQyWSlcbiAgICAgICAgICAgICAgICBkZW1vLnNldENvbG9yMShjb2xvcjEpXG4gICAgICAgICAgICAgICAgZGVtby5zZXRDb2xvcjIoY29sb3IyKVxuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuICAgICAgICAgICAgZ2l6bW8+XG4gICAgICAgICAgICA8Vmlld1NsaWRlclxuICAgICAgICAgICAgICAgIHZhbHVlPXtiaWFzfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVCaWFzQ2hhbmdlfVxuICAgICAgICAgICAgICAgIG1pbj17QklBU19NSU59XG4gICAgICAgICAgICAgICAgbWF4PXtCSUFTX01BWH1cbiAgICAgICAgICAgICAgICBzdGVwPXswLjA1fVxuICAgICAgICAgICAgICAgIHRleHQ9eyh2YWx1ZSkgPT4gYGJpYXM6ICR7dmFsdWUudG9GaXhlZCgyKX1gfVxuICAgICAgICAgICAgICAgIHdpZGVcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8Vmlld1NsaWRlclxuICAgICAgICAgICAgICAgIHZhbHVlPXtsaWdodDFZfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtzZXRMaWdodDFZfVxuICAgICAgICAgICAgICAgIG1pbj17MH1cbiAgICAgICAgICAgICAgICBtYXg9ezIwfVxuICAgICAgICAgICAgICAgIHN0ZXA9ezAuMX1cbiAgICAgICAgICAgICAgICB0ZXh0PXsodmFsdWUpID0+IGBsaWdodDEueTogJHt2YWx1ZS50b0ZpeGVkKDEpfWB9XG4gICAgICAgICAgICAgICAgd2lkZVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxWaWV3U2xpZGVyXG4gICAgICAgICAgICAgICAgdmFsdWU9e2xpZ2h0Mll9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9e3NldExpZ2h0Mll9XG4gICAgICAgICAgICAgICAgbWluPXswfVxuICAgICAgICAgICAgICAgIG1heD17MjB9XG4gICAgICAgICAgICAgICAgc3RlcD17MC4xfVxuICAgICAgICAgICAgICAgIHRleHQ9eyh2YWx1ZSkgPT4gYGxpZ2h0Mi55OiAke3ZhbHVlLnRvRml4ZWQoMSl9YH1cbiAgICAgICAgICAgICAgICB3aWRlXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPFZpZXdJbnB1dENvbG9yIGxhYmVsPVwibGlnaHQxIGNvbG9yXCIgdmFsdWU9e2NvbG9yMX0gb25DaGFuZ2U9e2hhbmRsZUNvbG9yMUNoYW5nZX0gLz5cbiAgICAgICAgICAgIDxWaWV3SW5wdXRDb2xvciBsYWJlbD1cImxpZ2h0MiBjb2xvclwiIHZhbHVlPXtjb2xvcjJ9IG9uQ2hhbmdlPXtoYW5kbGVDb2xvcjJDaGFuZ2V9IC8+XG4gICAgICAgIDwvVmlldz5cbiAgICApXG59XG4iLCIiXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENhbWVyYU9ydGhvZ3JhcGhpYyIsIlRnZENvbG9yIiwiVGdkR2VvbWV0cnlQbGFuZSIsIlRnZEdlb21ldHJ5U3BoZXJlSWNvIiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSIsIlRnZE1hdGVyaWFsU2hhZG93IiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckxvZ2ljIiwiVGdkUGFpbnRlck1lc2hlcyIsIlRnZFBhaW50ZXJTaGFkb3ciLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUcmFuc2ZvIiwiVmlld0lucHV0Q29sb3IiLCJWaWV3U2xpZGVyIiwiUmVhY3QiLCJWaWV3IiwidXNlRmxvYXQiLCJTdXphbm5lVVJMIiwiSU5JVElBTF9CSUFTIiwiQklBU19NSU4iLCJCSUFTX01BWCIsIklOSVRJQUxfTElHSFRfWSIsIklOSVRJQUxfQ09MT1IxIiwiSU5JVElBTF9DT0xPUjIiLCJTVE9SQUdFX0tFWV9CSUFTIiwibG9hZEJpYXMiLCJpdGVtIiwid2luZG93IiwiYmlhcyIsIk51bWJlciIsIk1hdGgiLCJzYXZlQmlhcyIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwibGlnaHQxWSIsImxpZ2h0MlkiLCJtYWtlTGlnaHQiLCJsaWdodCIsImxpZ2h0MSIsImxpZ2h0MiIsInRleHR1cmUiLCJib3VuY2luZ01vbmtleSIsInNwaW5uaW5nTW9ua2V5IiwiYmFsbCIsInNoYWRvdzEiLCJzaGFkb3cyIiwibWF0ZXJpYWwyIiwibWF0ZXJpYWwxIiwiZ3JvdW5kIiwic3VuTWF0ZXJpYWwxIiwic3VuTWF0ZXJpYWwyIiwic3VuMSIsInN1bjIiLCJ0aW1lIiwiZGVsdGEiLCJhMSIsImEyIiwiciIsInNldEJpYXMiLCJzZXRMaWdodDFZIiwieSIsInNldExpZ2h0MlkiLCJzZXRDb2xvcjEiLCJjb2xvciIsInNldENvbG9yMiIsIl9yZWZfY3VycmVudCIsIl9yZWZfY3VycmVudDEiLCJfcmVmX2N1cnJlbnQyIiwicmVmIiwiaW5pdGlhbEJpYXMiLCJfdXNlRmxvYXQiLCJfdXNlRmxvYXQxIiwiX3VzZUZsb2F0MiIsIl9SZWFjdF91c2VTdGF0ZSIsImNvbG9yMSIsIl9SZWFjdF91c2VTdGF0ZTEiLCJjb2xvcjIiLCJoYW5kbGVDb2xvcjFDaGFuZ2UiLCJ2YWx1ZSIsImhhbmRsZUNvbG9yMkNoYW5nZSIsImhhbmRsZUJpYXNDaGFuZ2UiLCJvblJlYWR5IiwiZGVtbyIsInRleHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFBOztDQUVDLEdBQ2dEO0FBQ2pCO0FBRWhDLElBQU1FLFFBQVE7SUFBQyxzQkFBcUI7QUFBODFKO0FBQ2w0SixJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dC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S0MsU0FBU0M7WUFDM0JtQyxJQUFJLE9BQU8sR0FBR2M7WUFDZCx1REFBdUQ7WUFDdkRBLEtBQUssT0FBTyxDQUFDdkQ7WUFDYnVELEtBQUssVUFBVSxDQUFDaEQ7WUFDaEJnRCxLQUFLLFVBQVUsQ0FBQy9DO1lBQ2hCK0MsS0FBSyxTQUFTLENBQUNSO1lBQ2ZRLEtBQUssU0FBUyxDQUFDTjtRQUNuQjtRQUNBLFFBQVE7WUFBRSxLQUFLO2dCQUFFLFNBQVM1RCx5Q0FBVUE7WUFBQztRQUFFO1FBQ3ZDLFlBQVk7WUFBRSxjQUFjO1FBQUs7UUFDakMsS0FBSzs7MEJBQ0wsa0RBQUNKLHlDQUFVQTtnQkFDUCxPQUFPZTtnQkFDUCxVQUFVcUQ7Z0JBQ1YsS0FBSzlEO2dCQUNMLEtBQUtDO2dCQUNMLE1BQU07Z0JBQ05nRSxNQUFNLFNBQU5BLEtBQU9MOzJCQUFXLFNBQXlCLE9BQWpCQSxNQUFNLE9BQU8sQ0FBQzs7Z0JBQ3hDLElBQUk7Ozs7OzswQkFFUixrREFBQ2xFLHlDQUFVQTtnQkFDUCxPQUFPc0I7Z0JBQ1AsVUFBVXlCO2dCQUNWLEtBQUs7Z0JBQ0wsS0FBSztnQkFDTCxNQUFNO2dCQUNOd0IsTUFBTSxTQUFOQSxLQUFPTDsyQkFBVyxhQUE2QixPQUFqQkEsTUFBTSxPQUFPLENBQUM7O2dCQUM1QyxJQUFJOzs7Ozs7MEJBRVIsa0RBQUNsRSx5Q0FBVUE7Z0JBQ1AsT0FBT3VCO2dCQUNQLFVBQVUwQjtnQkFDVixLQUFLO2dCQUNMLEtBQUs7Z0JBQ0wsTUFBTTtnQkFDTnNCLE1BQU0sU0FBTkEsS0FBT0w7MkJBQVcsYUFBNkIsT0FBakJBLE1BQU0sT0FBTyxDQUFDOztnQkFDNUMsSUFBSTs7Ozs7OzBCQUVSLGtEQUFDbkUsNkNBQWNBO2dCQUFDLE9BQU07Z0JBQWUsT0FBTytEO2dCQUFRLFVBQVVHOzs7Ozs7MEJBQzlELGtEQUFDbEUsNkNBQWNBO2dCQUFDLE9BQU07Z0JBQWUsT0FBT2lFO2dCQUFRLFVBQVVHOzs7Ozs7Ozs7Ozs7QUFHMUU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQy9RaUI7Ozs7Ozs7Ozs7Ozs7Ozs4QkFFZDs7Ozs7Ozs7Ozs7OzswQkFFSDs7Ozs7Ozs7Ozs7Ozs7O29CQUtBO29CQUFBOzs7Ozs7b0JBQ0E7b0JBQUE7a0NBQWE7Ozs7OztvQkFBTTtpQkFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs4QkFJbEIifQ==