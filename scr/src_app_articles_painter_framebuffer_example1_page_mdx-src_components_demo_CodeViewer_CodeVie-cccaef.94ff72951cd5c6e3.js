"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_framebuffer_example1_page_mdx-src_components_demo_CodeViewer_CodeVie-cccaef"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
44859(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/dino.5737266deb4973e5.webp";

},
35345(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/logo.8161e4d2b18544f6.glb";

},
51177(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_mesh_logo_glb__rspack_import_3 = __webpack_require__(35345);
/* import */ var _assets_image_dino_webp__rspack_import_4 = __webpack_require__(44859);





function init(context, assets) {
    var _framebuffer2_textureColor0, _framebuffer1_textureColor0, _framebuffer1_textureColor01;
    // #begin
    var defaultTexture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context);
    context.camera = new _tolokoban_tgd__rspack_import_1.TgdCameraPerspective({
        transfo: {
            distance: 6
        },
        far: 100,
        near: 0.01,
        fovy: Math.PI / 4,
        zoom: 1
    });
    var framebuffer1 = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        textureColor0: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context)
    });
    var framebuffer2 = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        textureColor0: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context)
    });
    var background = new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
        texture: (_framebuffer2_textureColor0 = framebuffer2.textureColor0) !== null && _framebuffer2_textureColor0 !== void 0 ? _framebuffer2_textureColor0 : defaultTexture,
        filters: [
            new _tolokoban_tgd__rspack_import_1.TgdFilterZoom()
        ],
        flipY: true
    });
    var painter = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        cull: _tolokoban_tgd__rspack_import_1.webglPresetCull.back,
        children: [
            background,
            new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
                depth: 1
            }),
            new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
                asset: assets.glb.mesh,
                material: function material() {
                    return new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
                        color: new _tolokoban_tgd__rspack_import_1.TgdVec4(1, 0.666, 0),
                        specularExponent: 5,
                        specularIntensity: 2.5,
                        light: new _tolokoban_tgd__rspack_import_1.TgdLight({
                            color: new _tolokoban_tgd__rspack_import_1.TgdVec4(1, 1, 1, 1),
                            direction: new _tolokoban_tgd__rspack_import_1.TgdVec3(1, 0, 0)
                        }),
                        ambient: new _tolokoban_tgd__rspack_import_1.TgdLight({
                            color: new _tolokoban_tgd__rspack_import_1.TgdVec4(0.111, 0.333, 0.999, 4)
                        })
                    });
                }
            })
        ]
    });
    framebuffer1.add(painter);
    var filterHue = new _tolokoban_tgd__rspack_import_1.TgdFilterHueRotation({
        hueShiftInDegrees: 2
    });
    var filterZoom = new _tolokoban_tgd__rspack_import_1.TgdFilterZoom({
        zoom: 1.007
    });
    var filters = new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
        texture: (_framebuffer1_textureColor0 = framebuffer1.textureColor0) !== null && _framebuffer1_textureColor0 !== void 0 ? _framebuffer1_textureColor0 : defaultTexture,
        filters: [
            filterHue,
            filterZoom
        ],
        flipY: true
    });
    framebuffer2.add(filters);
    var screen = new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
        texture: (_framebuffer1_textureColor01 = framebuffer1.textureColor0) !== null && _framebuffer1_textureColor01 !== void 0 ? _framebuffer1_textureColor01 : defaultTexture,
        filters: [
            new _tolokoban_tgd__rspack_import_1.TgdFilterZoom()
        ],
        flipY: true
    });
    context.add(framebuffer1, framebuffer2, screen, new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time) {
        var camera = context.camera;
        camera.transfo.orbitAroundX(Math.sin(time * 0.005045) * 0.03);
        camera.transfo.orbitAroundY(Math.sin(time * 0.001751) * 0.02);
        filterZoom.translation.x = 0.005 * Math.sin(time * 0.0024581);
        filterZoom.translation.y = 0.005 * Math.sin(time * 0.0037151);
    }));
    context.play();
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            glb: {
                mesh: _assets_mesh_logo_glb__rspack_import_3
            },
            image: {
                background: _assets_image_dino_webp__rspack_import_4
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/_/framebuffer.demo/framebuffer.demo.tsx",
        lineNumber: 105,
        columnNumber: 3
    }, this);
}


},
28537(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _framebuffer_demo__rspack_import_2 = __webpack_require__(51177);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tconst defaultTexture = new TgdTexture2D(context);\n\tcontext.camera = new TgdCameraPerspective({\n\t\ttransfo: { distance: 6 },\n\t\tfar: 100,\n\t\tnear: 0.01,\n\t\tfovy: Math.PI / 4,\n\t\tzoom: 1,\n\t});\n\tconst framebuffer1 = new TgdPainterFramebuffer(context, {\n\t\ttextureColor0: new TgdTexture2D(context),\n\t});\n\tconst framebuffer2 = new TgdPainterFramebuffer(context, {\n\t\ttextureColor0: new TgdTexture2D(context),\n\t});\n\tconst background = new TgdPainterFilter(context, {\n\t\ttexture: framebuffer2.textureColor0 ?? defaultTexture,\n\t\tfilters: [new TgdFilterZoom()],\n\t\tflipY: true,\n\t});\n\tconst painter = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tcull: webglPresetCull.back,\n\t\tchildren: [\n\t\t\tbackground,\n\t\t\tnew TgdPainterClear(context, {\n\t\t\t\tdepth: 1,\n\t\t\t}),\n\t\t\tnew TgdPainterMeshGltf(context, {\n\t\t\t\tasset: assets.glb.mesh,\n\t\t\t\tmaterial: () =>\n\t\t\t\t\tnew TgdMaterialDiffuse({\n\t\t\t\t\t\tcolor: new TgdVec4(1, 0.666, 0),\n\t\t\t\t\t\tspecularExponent: 5,\n\t\t\t\t\t\tspecularIntensity: 2.5,\n\t\t\t\t\t\tlight: new TgdLight({\n\t\t\t\t\t\t\tcolor: new TgdVec4(1, 1, 1, 1),\n\t\t\t\t\t\t\tdirection: new TgdVec3(1, 0, 0),\n\t\t\t\t\t\t}),\n\t\t\t\t\t\tambient: new TgdLight({\n\t\t\t\t\t\t\tcolor: new TgdVec4(0.111, 0.333, 0.999, 4),\n\t\t\t\t\t\t}),\n\t\t\t\t\t}),\n\t\t\t\t// new TgdMaterialNormals(),\n\t\t\t}),\n\t\t],\n\t});\n\tframebuffer1.add(painter);\n\tconst filterHue = new TgdFilterHueRotation({ hueShiftInDegrees: 2 });\n\tconst filterZoom = new TgdFilterZoom({ zoom: 1.007 });\n\tconst filters = new TgdPainterFilter(context, {\n\t\ttexture: framebuffer1.textureColor0 ?? defaultTexture,\n\t\tfilters: [filterHue, filterZoom],\n\t\tflipY: true,\n\t});\n\tframebuffer2.add(filters);\n\tconst screen = new TgdPainterFilter(context, {\n\t\ttexture: framebuffer1.textureColor0 ?? defaultTexture,\n\t\tfilters: [new TgdFilterZoom()],\n\t\tflipY: true,\n\t});\n\tcontext.add(\n\t\tframebuffer1,\n\t\tframebuffer2,\n\t\tscreen,\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tconst { camera } = context;\n\t\t\tcamera.transfo.orbitAroundX(Math.sin(time * 0.005045) * 0.03);\n\t\t\tcamera.transfo.orbitAroundY(Math.sin(time * 0.001751) * 0.02);\n\t\t\tfilterZoom.translation.x = 0.005 * Math.sin(time * 0.0024581);\n\t\t\tfilterZoom.translation.y = 0.005 * Math.sin(time * 0.0037151);\n\t\t}),\n\t);\n\tcontext.play();"
};
var FULL = "import {\n\tTgdCameraPerspective,\n\ttype TgdContext,\n\tTgdFilterHueRotation,\n\tTgdFilterZoom,\n\tTgdLight,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterFilter,\n\tTgdPainterFramebuffer,\n\tTgdPainterLogic,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\tTgdTexture2D,\n\tTgdVec3,\n\tTgdVec4,\n\twebglPresetCull,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport SuzanneURL from \"@/assets/mesh/logo.glb\";\nimport BackgroundURL from \"@/assets/image/dino.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst defaultTexture = new TgdTexture2D(context);\n\tcontext.camera = new TgdCameraPerspective({\n\t\ttransfo: { distance: 6 },\n\t\tfar: 100,\n\t\tnear: 0.01,\n\t\tfovy: Math.PI / 4,\n\t\tzoom: 1,\n\t});\n\tconst framebuffer1 = new TgdPainterFramebuffer(context, {\n\t\ttextureColor0: new TgdTexture2D(context),\n\t});\n\tconst framebuffer2 = new TgdPainterFramebuffer(context, {\n\t\ttextureColor0: new TgdTexture2D(context),\n\t});\n\tconst background = new TgdPainterFilter(context, {\n\t\ttexture: framebuffer2.textureColor0 ?? defaultTexture,\n\t\tfilters: [new TgdFilterZoom()],\n\t\tflipY: true,\n\t});\n\tconst painter = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tcull: webglPresetCull.back,\n\t\tchildren: [\n\t\t\tbackground,\n\t\t\tnew TgdPainterClear(context, {\n\t\t\t\tdepth: 1,\n\t\t\t}),\n\t\t\tnew TgdPainterMeshGltf(context, {\n\t\t\t\tasset: assets.glb.mesh,\n\t\t\t\tmaterial: () =>\n\t\t\t\t\tnew TgdMaterialDiffuse({\n\t\t\t\t\t\tcolor: new TgdVec4(1, 0.666, 0),\n\t\t\t\t\t\tspecularExponent: 5,\n\t\t\t\t\t\tspecularIntensity: 2.5,\n\t\t\t\t\t\tlight: new TgdLight({\n\t\t\t\t\t\t\tcolor: new TgdVec4(1, 1, 1, 1),\n\t\t\t\t\t\t\tdirection: new TgdVec3(1, 0, 0),\n\t\t\t\t\t\t}),\n\t\t\t\t\t\tambient: new TgdLight({\n\t\t\t\t\t\t\tcolor: new TgdVec4(0.111, 0.333, 0.999, 4),\n\t\t\t\t\t\t}),\n\t\t\t\t\t}),\n\t\t\t\t// new TgdMaterialNormals(),\n\t\t\t}),\n\t\t],\n\t});\n\tframebuffer1.add(painter);\n\tconst filterHue = new TgdFilterHueRotation({ hueShiftInDegrees: 2 });\n\tconst filterZoom = new TgdFilterZoom({ zoom: 1.007 });\n\tconst filters = new TgdPainterFilter(context, {\n\t\ttexture: framebuffer1.textureColor0 ?? defaultTexture,\n\t\tfilters: [filterHue, filterZoom],\n\t\tflipY: true,\n\t});\n\tframebuffer2.add(filters);\n\tconst screen = new TgdPainterFilter(context, {\n\t\ttexture: framebuffer1.textureColor0 ?? defaultTexture,\n\t\tfilters: [new TgdFilterZoom()],\n\t\tflipY: true,\n\t});\n\tcontext.add(\n\t\tframebuffer1,\n\t\tframebuffer2,\n\t\tscreen,\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tconst { camera } = context;\n\t\t\tcamera.transfo.orbitAroundX(Math.sin(time * 0.005045) * 0.03);\n\t\t\tcamera.transfo.orbitAroundY(Math.sin(time * 0.001751) * 0.02);\n\t\t\tfilterZoom.translation.x = 0.005 * Math.sin(time * 0.0024581);\n\t\t\tfilterZoom.translation.y = 0.005 * Math.sin(time * 0.0037151);\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\tglb: {\n\t\t\t\t\tmesh: SuzanneURL,\n\t\t\t\t},\n\t\t\t\timage: {\n\t\t\t\t\tbackground: BackgroundURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_framebuffer_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/_/framebuffer.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/_/framebuffer.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/_/framebuffer.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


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
12926(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _framebuffer_demo__rspack_import_1 = __webpack_require__(28537);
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
        h1: "h1"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdPainterFramebuffer.html",
                        children: "TgdPainterFramebuffer"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/page.mdx",
                        lineNumber: 3,
                        columnNumber: 3
                    }, this),
                    " - Example 1"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_framebuffer_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/framebuffer/example1/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9mcmFtZWJ1ZmZlcl9leGFtcGxlMV9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZS1jY2NhZWYuOTRmZjcyOTUxY2Q1YzZlMy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZnJhbWVidWZmZXIvZXhhbXBsZTEvXy9mcmFtZWJ1ZmZlci5kZW1vL2ZyYW1lYnVmZmVyLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2ZyYW1lYnVmZmVyL2V4YW1wbGUxL18vZnJhbWVidWZmZXIuZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZnJhbWVidWZmZXIvZXhhbXBsZTEvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG5cdFRnZENhbWVyYVBlcnNwZWN0aXZlLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZEZpbHRlckh1ZVJvdGF0aW9uLFxuXHRUZ2RGaWx0ZXJab29tLFxuXHRUZ2RMaWdodCxcblx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJGaWx0ZXIsXG5cdFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcixcblx0VGdkUGFpbnRlckxvZ2ljLFxuXHRUZ2RQYWludGVyTWVzaEdsdGYsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGV4dHVyZTJELFxuXHRUZ2RWZWMzLFxuXHRUZ2RWZWM0LFxuXHR3ZWJnbFByZXNldEN1bGwsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL2xvZ28uZ2xiXCI7XG5pbXBvcnQgQmFja2dyb3VuZFVSTCBmcm9tIFwiQC9hc3NldHMvaW1hZ2UvZGluby53ZWJwXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Ly8gI2JlZ2luXG5cdGNvbnN0IGRlZmF1bHRUZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KTtcblx0Y29udGV4dC5jYW1lcmEgPSBuZXcgVGdkQ2FtZXJhUGVyc3BlY3RpdmUoe1xuXHRcdHRyYW5zZm86IHsgZGlzdGFuY2U6IDYgfSxcblx0XHRmYXI6IDEwMCxcblx0XHRuZWFyOiAwLjAxLFxuXHRcdGZvdnk6IE1hdGguUEkgLyA0LFxuXHRcdHpvb206IDEsXG5cdH0pO1xuXHRjb25zdCBmcmFtZWJ1ZmZlcjEgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcblx0XHR0ZXh0dXJlQ29sb3IwOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLFxuXHR9KTtcblx0Y29uc3QgZnJhbWVidWZmZXIyID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XG5cdFx0dGV4dHVyZUNvbG9yMDogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KSxcblx0fSk7XG5cdGNvbnN0IGJhY2tncm91bmQgPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG5cdFx0dGV4dHVyZTogZnJhbWVidWZmZXIyLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXG5cdFx0ZmlsdGVyczogW25ldyBUZ2RGaWx0ZXJab29tKCldLFxuXHRcdGZsaXBZOiB0cnVlLFxuXHR9KTtcblx0Y29uc3QgcGFpbnRlciA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0Y3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXG5cdFx0Y2hpbGRyZW46IFtcblx0XHRcdGJhY2tncm91bmQsXG5cdFx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRcdFx0ZGVwdGg6IDEsXG5cdFx0XHR9KSxcblx0XHRcdG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xuXHRcdFx0XHRhc3NldDogYXNzZXRzLmdsYi5tZXNoLFxuXHRcdFx0XHRtYXRlcmlhbDogKCkgPT5cblx0XHRcdFx0XHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcblx0XHRcdFx0XHRcdGNvbG9yOiBuZXcgVGdkVmVjNCgxLCAwLjY2NiwgMCksXG5cdFx0XHRcdFx0XHRzcGVjdWxhckV4cG9uZW50OiA1LFxuXHRcdFx0XHRcdFx0c3BlY3VsYXJJbnRlbnNpdHk6IDIuNSxcblx0XHRcdFx0XHRcdGxpZ2h0OiBuZXcgVGdkTGlnaHQoe1xuXHRcdFx0XHRcdFx0XHRjb2xvcjogbmV3IFRnZFZlYzQoMSwgMSwgMSwgMSksXG5cdFx0XHRcdFx0XHRcdGRpcmVjdGlvbjogbmV3IFRnZFZlYzMoMSwgMCwgMCksXG5cdFx0XHRcdFx0XHR9KSxcblx0XHRcdFx0XHRcdGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XG5cdFx0XHRcdFx0XHRcdGNvbG9yOiBuZXcgVGdkVmVjNCgwLjExMSwgMC4zMzMsIDAuOTk5LCA0KSxcblx0XHRcdFx0XHRcdH0pLFxuXHRcdFx0XHRcdH0pLFxuXHRcdFx0XHQvLyBuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXG5cdFx0XHR9KSxcblx0XHRdLFxuXHR9KTtcblx0ZnJhbWVidWZmZXIxLmFkZChwYWludGVyKTtcblx0Y29uc3QgZmlsdGVySHVlID0gbmV3IFRnZEZpbHRlckh1ZVJvdGF0aW9uKHsgaHVlU2hpZnRJbkRlZ3JlZXM6IDIgfSk7XG5cdGNvbnN0IGZpbHRlclpvb20gPSBuZXcgVGdkRmlsdGVyWm9vbSh7IHpvb206IDEuMDA3IH0pO1xuXHRjb25zdCBmaWx0ZXJzID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xuXHRcdHRleHR1cmU6IGZyYW1lYnVmZmVyMS50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxuXHRcdGZpbHRlcnM6IFtmaWx0ZXJIdWUsIGZpbHRlclpvb21dLFxuXHRcdGZsaXBZOiB0cnVlLFxuXHR9KTtcblx0ZnJhbWVidWZmZXIyLmFkZChmaWx0ZXJzKTtcblx0Y29uc3Qgc2NyZWVuID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xuXHRcdHRleHR1cmU6IGZyYW1lYnVmZmVyMS50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxuXHRcdGZpbHRlcnM6IFtuZXcgVGdkRmlsdGVyWm9vbSgpXSxcblx0XHRmbGlwWTogdHJ1ZSxcblx0fSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdGZyYW1lYnVmZmVyMSxcblx0XHRmcmFtZWJ1ZmZlcjIsXG5cdFx0c2NyZWVuLFxuXHRcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcblx0XHRcdGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0O1xuXHRcdFx0Y2FtZXJhLnRyYW5zZm8ub3JiaXRBcm91bmRYKE1hdGguc2luKHRpbWUgKiAwLjAwNTA0NSkgKiAwLjAzKTtcblx0XHRcdGNhbWVyYS50cmFuc2ZvLm9yYml0QXJvdW5kWShNYXRoLnNpbih0aW1lICogMC4wMDE3NTEpICogMC4wMik7XG5cdFx0XHRmaWx0ZXJab29tLnRyYW5zbGF0aW9uLnggPSAwLjAwNSAqIE1hdGguc2luKHRpbWUgKiAwLjAwMjQ1ODEpO1xuXHRcdFx0ZmlsdGVyWm9vbS50cmFuc2xhdGlvbi55ID0gMC4wMDUgKiBNYXRoLnNpbih0aW1lICogMC4wMDM3MTUxKTtcblx0XHR9KSxcblx0KTtcblx0Y29udGV4dC5wbGF5KCk7XG5cdC8vICNlbmRcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRnbGI6IHtcblx0XHRcdFx0XHRtZXNoOiBTdXphbm5lVVJMLFxuXHRcdFx0XHR9LFxuXHRcdFx0XHRpbWFnZToge1xuXHRcdFx0XHRcdGJhY2tncm91bmQ6IEJhY2tncm91bmRVUkwsXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9mcmFtZWJ1ZmZlci5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcIlxcdGNvbnN0IGRlZmF1bHRUZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KTtcXG5cXHRjb250ZXh0LmNhbWVyYSA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7XFxuXFx0XFx0dHJhbnNmbzogeyBkaXN0YW5jZTogNiB9LFxcblxcdFxcdGZhcjogMTAwLFxcblxcdFxcdG5lYXI6IDAuMDEsXFxuXFx0XFx0Zm92eTogTWF0aC5QSSAvIDQsXFxuXFx0XFx0em9vbTogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBmcmFtZWJ1ZmZlcjEgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlQ29sb3IwOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLFxcblxcdH0pO1xcblxcdGNvbnN0IGZyYW1lYnVmZmVyMiA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmVDb2xvcjA6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCksXFxuXFx0fSk7XFxuXFx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlOiBmcmFtZWJ1ZmZlcjIudGV4dHVyZUNvbG9yMCA/PyBkZWZhdWx0VGV4dHVyZSxcXG5cXHRcXHRmaWx0ZXJzOiBbbmV3IFRnZEZpbHRlclpvb20oKV0sXFxuXFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0fSk7XFxuXFx0Y29uc3QgcGFpbnRlciA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0Y3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRiYWNrZ3JvdW5kLFxcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGRlcHRoOiAxLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLm1lc2gsXFxuXFx0XFx0XFx0XFx0bWF0ZXJpYWw6ICgpID0+XFxuXFx0XFx0XFx0XFx0XFx0bmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDEsIDAuNjY2LCAwKSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRzcGVjdWxhckV4cG9uZW50OiA1LFxcblxcdFxcdFxcdFxcdFxcdFxcdHNwZWN1bGFySW50ZW5zaXR5OiAyLjUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDEsIDEsIDEsIDEpLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdGRpcmVjdGlvbjogbmV3IFRnZFZlYzMoMSwgMCwgMCksXFxuXFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0XFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMC4xMTEsIDAuMzMzLCAwLjk5OSwgNCksXFxuXFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0Ly8gbmV3IFRnZE1hdGVyaWFsTm9ybWFscygpLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdF0sXFxuXFx0fSk7XFxuXFx0ZnJhbWVidWZmZXIxLmFkZChwYWludGVyKTtcXG5cXHRjb25zdCBmaWx0ZXJIdWUgPSBuZXcgVGdkRmlsdGVySHVlUm90YXRpb24oeyBodWVTaGlmdEluRGVncmVlczogMiB9KTtcXG5cXHRjb25zdCBmaWx0ZXJab29tID0gbmV3IFRnZEZpbHRlclpvb20oeyB6b29tOiAxLjAwNyB9KTtcXG5cXHRjb25zdCBmaWx0ZXJzID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyMS50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxcblxcdFxcdGZpbHRlcnM6IFtmaWx0ZXJIdWUsIGZpbHRlclpvb21dLFxcblxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdH0pO1xcblxcdGZyYW1lYnVmZmVyMi5hZGQoZmlsdGVycyk7XFxuXFx0Y29uc3Qgc2NyZWVuID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyMS50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxcblxcdFxcdGZpbHRlcnM6IFtuZXcgVGdkRmlsdGVyWm9vbSgpXSxcXG5cXHRcXHRmbGlwWTogdHJ1ZSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRmcmFtZWJ1ZmZlcjEsXFxuXFx0XFx0ZnJhbWVidWZmZXIyLFxcblxcdFxcdHNjcmVlbixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XFxuXFx0XFx0XFx0Y2FtZXJhLnRyYW5zZm8ub3JiaXRBcm91bmRYKE1hdGguc2luKHRpbWUgKiAwLjAwNTA0NSkgKiAwLjAzKTtcXG5cXHRcXHRcXHRjYW1lcmEudHJhbnNmby5vcmJpdEFyb3VuZFkoTWF0aC5zaW4odGltZSAqIDAuMDAxNzUxKSAqIDAuMDIpO1xcblxcdFxcdFxcdGZpbHRlclpvb20udHJhbnNsYXRpb24ueCA9IDAuMDA1ICogTWF0aC5zaW4odGltZSAqIDAuMDAyNDU4MSk7XFxuXFx0XFx0XFx0ZmlsdGVyWm9vbS50cmFuc2xhdGlvbi55ID0gMC4wMDUgKiBNYXRoLnNpbih0aW1lICogMC4wMDM3MTUxKTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHRUZ2RDYW1lcmFQZXJzcGVjdGl2ZSxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkRmlsdGVySHVlUm90YXRpb24sXFxuXFx0VGdkRmlsdGVyWm9vbSxcXG5cXHRUZ2RMaWdodCxcXG5cXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJGaWx0ZXIsXFxuXFx0VGdkUGFpbnRlckZyYW1lYnVmZmVyLFxcblxcdFRnZFBhaW50ZXJMb2dpYyxcXG5cXHRUZ2RQYWludGVyTWVzaEdsdGYsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHRUZ2RWZWMzLFxcblxcdFRnZFZlYzQsXFxuXFx0d2ViZ2xQcmVzZXRDdWxsLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvbG9nby5nbGJcXFwiO1xcbmltcG9ydCBCYWNrZ3JvdW5kVVJMIGZyb20gXFxcIkAvYXNzZXRzL2ltYWdlL2Rpbm8ud2VicFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGRlZmF1bHRUZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KTtcXG5cXHRjb250ZXh0LmNhbWVyYSA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7XFxuXFx0XFx0dHJhbnNmbzogeyBkaXN0YW5jZTogNiB9LFxcblxcdFxcdGZhcjogMTAwLFxcblxcdFxcdG5lYXI6IDAuMDEsXFxuXFx0XFx0Zm92eTogTWF0aC5QSSAvIDQsXFxuXFx0XFx0em9vbTogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBmcmFtZWJ1ZmZlcjEgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlQ29sb3IwOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLFxcblxcdH0pO1xcblxcdGNvbnN0IGZyYW1lYnVmZmVyMiA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmVDb2xvcjA6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCksXFxuXFx0fSk7XFxuXFx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlOiBmcmFtZWJ1ZmZlcjIudGV4dHVyZUNvbG9yMCA/PyBkZWZhdWx0VGV4dHVyZSxcXG5cXHRcXHRmaWx0ZXJzOiBbbmV3IFRnZEZpbHRlclpvb20oKV0sXFxuXFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0fSk7XFxuXFx0Y29uc3QgcGFpbnRlciA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0Y3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRiYWNrZ3JvdW5kLFxcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGRlcHRoOiAxLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLm1lc2gsXFxuXFx0XFx0XFx0XFx0bWF0ZXJpYWw6ICgpID0+XFxuXFx0XFx0XFx0XFx0XFx0bmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDEsIDAuNjY2LCAwKSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRzcGVjdWxhckV4cG9uZW50OiA1LFxcblxcdFxcdFxcdFxcdFxcdFxcdHNwZWN1bGFySW50ZW5zaXR5OiAyLjUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDEsIDEsIDEsIDEpLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdGRpcmVjdGlvbjogbmV3IFRnZFZlYzMoMSwgMCwgMCksXFxuXFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0XFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMC4xMTEsIDAuMzMzLCAwLjk5OSwgNCksXFxuXFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0Ly8gbmV3IFRnZE1hdGVyaWFsTm9ybWFscygpLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdF0sXFxuXFx0fSk7XFxuXFx0ZnJhbWVidWZmZXIxLmFkZChwYWludGVyKTtcXG5cXHRjb25zdCBmaWx0ZXJIdWUgPSBuZXcgVGdkRmlsdGVySHVlUm90YXRpb24oeyBodWVTaGlmdEluRGVncmVlczogMiB9KTtcXG5cXHRjb25zdCBmaWx0ZXJab29tID0gbmV3IFRnZEZpbHRlclpvb20oeyB6b29tOiAxLjAwNyB9KTtcXG5cXHRjb25zdCBmaWx0ZXJzID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyMS50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxcblxcdFxcdGZpbHRlcnM6IFtmaWx0ZXJIdWUsIGZpbHRlclpvb21dLFxcblxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdH0pO1xcblxcdGZyYW1lYnVmZmVyMi5hZGQoZmlsdGVycyk7XFxuXFx0Y29uc3Qgc2NyZWVuID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyMS50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxcblxcdFxcdGZpbHRlcnM6IFtuZXcgVGdkRmlsdGVyWm9vbSgpXSxcXG5cXHRcXHRmbGlwWTogdHJ1ZSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRmcmFtZWJ1ZmZlcjEsXFxuXFx0XFx0ZnJhbWVidWZmZXIyLFxcblxcdFxcdHNjcmVlbixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XFxuXFx0XFx0XFx0Y2FtZXJhLnRyYW5zZm8ub3JiaXRBcm91bmRYKE1hdGguc2luKHRpbWUgKiAwLjAwNTA0NSkgKiAwLjAzKTtcXG5cXHRcXHRcXHRjYW1lcmEudHJhbnNmby5vcmJpdEFyb3VuZFkoTWF0aC5zaW4odGltZSAqIDAuMDAxNzUxKSAqIDAuMDIpO1xcblxcdFxcdFxcdGZpbHRlclpvb20udHJhbnNsYXRpb24ueCA9IDAuMDA1ICogTWF0aC5zaW4odGltZSAqIDAuMDAyNDU4MSk7XFxuXFx0XFx0XFx0ZmlsdGVyWm9vbS50cmFuc2xhdGlvbi55ID0gMC4wMDUgKiBNYXRoLnNpbih0aW1lICogMC4wMDM3MTUxKTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGFzc2V0cz17e1xcblxcdFxcdFxcdFxcdGdsYjoge1xcblxcdFxcdFxcdFxcdFxcdG1lc2g6IFN1emFubmVVUkwsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRpbWFnZToge1xcblxcdFxcdFxcdFxcdFxcdGJhY2tncm91bmQ6IEJhY2tncm91bmRVUkwsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJUZ2RDYW1lcmFQZXJzcGVjdGl2ZSIsIlRnZEZpbHRlckh1ZVJvdGF0aW9uIiwiVGdkRmlsdGVyWm9vbSIsIlRnZExpZ2h0IiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJGcmFtZWJ1ZmZlciIsIlRnZFBhaW50ZXJMb2dpYyIsIlRnZFBhaW50ZXJNZXNoR2x0ZiIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIlRnZFZlYzMiLCJUZ2RWZWM0Iiwid2ViZ2xQcmVzZXRDdWxsIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJTdXphbm5lVVJMIiwiQmFja2dyb3VuZFVSTCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiX2ZyYW1lYnVmZmVyMl90ZXh0dXJlQ29sb3IwIiwiX2ZyYW1lYnVmZmVyMV90ZXh0dXJlQ29sb3IwIiwiX2ZyYW1lYnVmZmVyMV90ZXh0dXJlQ29sb3IwMSIsImRlZmF1bHRUZXh0dXJlIiwiTWF0aCIsImZyYW1lYnVmZmVyMSIsImZyYW1lYnVmZmVyMiIsImJhY2tncm91bmQiLCJwYWludGVyIiwibWF0ZXJpYWwiLCJmaWx0ZXJIdWUiLCJmaWx0ZXJab29tIiwiZmlsdGVycyIsInNjcmVlbiIsInRpbWUiLCJjYW1lcmEiLCJEZW1vIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDaUIxSTtBQUNrQztBQUVWO0FBQ0s7QUFFckQsU0FBU21CLEtBQUtDLE9BQW1CLEVBQUVDLE1BQWM7UUFpQnRDQyw2QkFtQ0FDLDZCQU1BQztJQXpEVixTQUFTO0lBQ1QsSUFBTUMsaUJBQWlCLElBQUlkLDRDQUFZQSxDQUFDUztJQUN4Q0EsUUFBUSxNQUFNLEdBQUcsSUFBSXBCLG9EQUFvQkEsQ0FBQztRQUN6QyxTQUFTO1lBQUUsVUFBVTtRQUFFO1FBQ3ZCLEtBQUs7UUFDTCxNQUFNO1FBQ04sTUFBTTBCLEtBQUssRUFBRSxHQUFHO1FBQ2hCLE1BQU07SUFDUDtJQUNBLElBQU1DLGVBQWUsSUFBSXBCLHFEQUFxQkEsQ0FBQ2EsU0FBUztRQUN2RCxlQUFlLElBQUlULDRDQUFZQSxDQUFDUztJQUNqQztJQUNBLElBQU1RLGVBQWUsSUFBSXJCLHFEQUFxQkEsQ0FBQ2EsU0FBUztRQUN2RCxlQUFlLElBQUlULDRDQUFZQSxDQUFDUztJQUNqQztJQUNBLElBQU1TLGFBQWEsSUFBSXZCLGdEQUFnQkEsQ0FBQ2MsU0FBUztRQUNoRCxPQUFPLEdBQUVFLDhCQUFBQSxhQUFhLGFBQWEsY0FBMUJBLHlDQUFBQSw4QkFBOEJHO1FBQ3ZDLFNBQVM7WUFBQyxJQUFJdkIsNkNBQWFBO1NBQUc7UUFDOUIsT0FBTztJQUNSO0lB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