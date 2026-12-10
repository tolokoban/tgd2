"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_framebuffer_example1_page_mdx-src_components_demo_CodeViewer_CodeVie-cccaef"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9mcmFtZWJ1ZmZlcl9leGFtcGxlMV9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZS1jY2NhZWYuMWY0OTIzODhlZTU3MzM4Ny5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9mcmFtZWJ1ZmZlci9leGFtcGxlMS9fL2ZyYW1lYnVmZmVyLmRlbW8vZnJhbWVidWZmZXIuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZnJhbWVidWZmZXIvZXhhbXBsZTEvXy9mcmFtZWJ1ZmZlci5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9mcmFtZWJ1ZmZlci9leGFtcGxlMS9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcblx0VGdkQ2FtZXJhUGVyc3BlY3RpdmUsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRmlsdGVySHVlUm90YXRpb24sXG5cdFRnZEZpbHRlclpvb20sXG5cdFRnZExpZ2h0LFxuXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlckZpbHRlcixcblx0VGdkUGFpbnRlckZyYW1lYnVmZmVyLFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJNZXNoR2x0Zixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdFRnZFZlYzMsXG5cdFRnZFZlYzQsXG5cdHdlYmdsUHJlc2V0Q3VsbCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvbG9nby5nbGJcIjtcbmltcG9ydCBCYWNrZ3JvdW5kVVJMIGZyb20gXCJAL2Fzc2V0cy9pbWFnZS9kaW5vLndlYnBcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW5cblx0Y29uc3QgZGVmYXVsdFRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpO1xuXHRjb250ZXh0LmNhbWVyYSA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7XG5cdFx0dHJhbnNmbzogeyBkaXN0YW5jZTogNiB9LFxuXHRcdGZhcjogMTAwLFxuXHRcdG5lYXI6IDAuMDEsXG5cdFx0Zm92eTogTWF0aC5QSSAvIDQsXG5cdFx0em9vbTogMSxcblx0fSk7XG5cdGNvbnN0IGZyYW1lYnVmZmVyMSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xuXHRcdHRleHR1cmVDb2xvcjA6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCksXG5cdH0pO1xuXHRjb25zdCBmcmFtZWJ1ZmZlcjIgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcblx0XHR0ZXh0dXJlQ29sb3IwOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLFxuXHR9KTtcblx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcblx0XHR0ZXh0dXJlOiBmcmFtZWJ1ZmZlcjIudGV4dHVyZUNvbG9yMCA/PyBkZWZhdWx0VGV4dHVyZSxcblx0XHRmaWx0ZXJzOiBbbmV3IFRnZEZpbHRlclpvb20oKV0sXG5cdFx0ZmxpcFk6IHRydWUsXG5cdH0pO1xuXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcblx0XHRjaGlsZHJlbjogW1xuXHRcdFx0YmFja2dyb3VuZCxcblx0XHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdFx0XHRkZXB0aDogMSxcblx0XHRcdH0pLFxuXHRcdFx0bmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XG5cdFx0XHRcdGFzc2V0OiBhc3NldHMuZ2xiLm1lc2gsXG5cdFx0XHRcdG1hdGVyaWFsOiAoKSA9PlxuXHRcdFx0XHRcdG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuXHRcdFx0XHRcdFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDEsIDAuNjY2LCAwKSxcblx0XHRcdFx0XHRcdHNwZWN1bGFyRXhwb25lbnQ6IDUsXG5cdFx0XHRcdFx0XHRzcGVjdWxhckludGVuc2l0eTogMi41LFxuXHRcdFx0XHRcdFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7XG5cdFx0XHRcdFx0XHRcdGNvbG9yOiBuZXcgVGdkVmVjNCgxLCAxLCAxLCAxKSxcblx0XHRcdFx0XHRcdFx0ZGlyZWN0aW9uOiBuZXcgVGdkVmVjMygxLCAwLCAwKSxcblx0XHRcdFx0XHRcdH0pLFxuXHRcdFx0XHRcdFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcblx0XHRcdFx0XHRcdFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDAuMTExLCAwLjMzMywgMC45OTksIDQpLFxuXHRcdFx0XHRcdFx0fSksXG5cdFx0XHRcdFx0fSksXG5cdFx0XHRcdC8vIG5ldyBUZ2RNYXRlcmlhbE5vcm1hbHMoKSxcblx0XHRcdH0pLFxuXHRcdF0sXG5cdH0pO1xuXHRmcmFtZWJ1ZmZlcjEuYWRkKHBhaW50ZXIpO1xuXHRjb25zdCBmaWx0ZXJIdWUgPSBuZXcgVGdkRmlsdGVySHVlUm90YXRpb24oeyBodWVTaGlmdEluRGVncmVlczogMiB9KTtcblx0Y29uc3QgZmlsdGVyWm9vbSA9IG5ldyBUZ2RGaWx0ZXJab29tKHsgem9vbTogMS4wMDcgfSk7XG5cdGNvbnN0IGZpbHRlcnMgPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG5cdFx0dGV4dHVyZTogZnJhbWVidWZmZXIxLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXG5cdFx0ZmlsdGVyczogW2ZpbHRlckh1ZSwgZmlsdGVyWm9vbV0sXG5cdFx0ZmxpcFk6IHRydWUsXG5cdH0pO1xuXHRmcmFtZWJ1ZmZlcjIuYWRkKGZpbHRlcnMpO1xuXHRjb25zdCBzY3JlZW4gPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG5cdFx0dGV4dHVyZTogZnJhbWVidWZmZXIxLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXG5cdFx0ZmlsdGVyczogW25ldyBUZ2RGaWx0ZXJab29tKCldLFxuXHRcdGZsaXBZOiB0cnVlLFxuXHR9KTtcblx0Y29udGV4dC5hZGQoXG5cdFx0ZnJhbWVidWZmZXIxLFxuXHRcdGZyYW1lYnVmZmVyMixcblx0XHRzY3JlZW4sXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xuXHRcdFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XG5cdFx0XHRjYW1lcmEudHJhbnNmby5vcmJpdEFyb3VuZFgoTWF0aC5zaW4odGltZSAqIDAuMDA1MDQ1KSAqIDAuMDMpO1xuXHRcdFx0Y2FtZXJhLnRyYW5zZm8ub3JiaXRBcm91bmRZKE1hdGguc2luKHRpbWUgKiAwLjAwMTc1MSkgKiAwLjAyKTtcblx0XHRcdGZpbHRlclpvb20udHJhbnNsYXRpb24ueCA9IDAuMDA1ICogTWF0aC5zaW4odGltZSAqIDAuMDAyNDU4MSk7XG5cdFx0XHRmaWx0ZXJab29tLnRyYW5zbGF0aW9uLnkgPSAwLjAwNSAqIE1hdGguc2luKHRpbWUgKiAwLjAwMzcxNTEpO1xuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBsYXkoKTtcblx0Ly8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGdsYjoge1xuXHRcdFx0XHRcdG1lc2g6IFN1emFubmVVUkwsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdGltYWdlOiB7XG5cdFx0XHRcdFx0YmFja2dyb3VuZDogQmFja2dyb3VuZFVSTCxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2ZyYW1lYnVmZmVyLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0Y29uc3QgZGVmYXVsdFRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpO1xcblxcdGNvbnRleHQuY2FtZXJhID0gbmV3IFRnZENhbWVyYVBlcnNwZWN0aXZlKHtcXG5cXHRcXHR0cmFuc2ZvOiB7IGRpc3RhbmNlOiA2IH0sXFxuXFx0XFx0ZmFyOiAxMDAsXFxuXFx0XFx0bmVhcjogMC4wMSxcXG5cXHRcXHRmb3Z5OiBNYXRoLlBJIC8gNCxcXG5cXHRcXHR6b29tOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IGZyYW1lYnVmZmVyMSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmVDb2xvcjA6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCksXFxuXFx0fSk7XFxuXFx0Y29uc3QgZnJhbWVidWZmZXIyID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZUNvbG9yMDogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KSxcXG5cXHR9KTtcXG5cXHRjb25zdCBiYWNrZ3JvdW5kID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyMi50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxcblxcdFxcdGZpbHRlcnM6IFtuZXcgVGdkRmlsdGVyWm9vbSgpXSxcXG5cXHRcXHRmbGlwWTogdHJ1ZSxcXG5cXHR9KTtcXG5cXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcXG5cXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdGJhY2tncm91bmQsXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0ZGVwdGg6IDEsXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0YXNzZXQ6IGFzc2V0cy5nbGIubWVzaCxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDogKCkgPT5cXG5cXHRcXHRcXHRcXHRcXHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMSwgMC42NjYsIDApLFxcblxcdFxcdFxcdFxcdFxcdFxcdHNwZWN1bGFyRXhwb25lbnQ6IDUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0c3BlY3VsYXJJbnRlbnNpdHk6IDIuNSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRsaWdodDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMSwgMSwgMSwgMSksXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0ZGlyZWN0aW9uOiBuZXcgVGdkVmVjMygxLCAwLCAwKSxcXG5cXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yOiBuZXcgVGdkVmVjNCgwLjExMSwgMC4zMzMsIDAuOTk5LCA0KSxcXG5cXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHQvLyBuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRmcmFtZWJ1ZmZlcjEuYWRkKHBhaW50ZXIpO1xcblxcdGNvbnN0IGZpbHRlckh1ZSA9IG5ldyBUZ2RGaWx0ZXJIdWVSb3RhdGlvbih7IGh1ZVNoaWZ0SW5EZWdyZWVzOiAyIH0pO1xcblxcdGNvbnN0IGZpbHRlclpvb20gPSBuZXcgVGdkRmlsdGVyWm9vbSh7IHpvb206IDEuMDA3IH0pO1xcblxcdGNvbnN0IGZpbHRlcnMgPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZTogZnJhbWVidWZmZXIxLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXFxuXFx0XFx0ZmlsdGVyczogW2ZpbHRlckh1ZSwgZmlsdGVyWm9vbV0sXFxuXFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0fSk7XFxuXFx0ZnJhbWVidWZmZXIyLmFkZChmaWx0ZXJzKTtcXG5cXHRjb25zdCBzY3JlZW4gPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZTogZnJhbWVidWZmZXIxLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXFxuXFx0XFx0ZmlsdGVyczogW25ldyBUZ2RGaWx0ZXJab29tKCldLFxcblxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGZyYW1lYnVmZmVyMSxcXG5cXHRcXHRmcmFtZWJ1ZmZlcjIsXFxuXFx0XFx0c2NyZWVuLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRcXHRcXHRjYW1lcmEudHJhbnNmby5vcmJpdEFyb3VuZFgoTWF0aC5zaW4odGltZSAqIDAuMDA1MDQ1KSAqIDAuMDMpO1xcblxcdFxcdFxcdGNhbWVyYS50cmFuc2ZvLm9yYml0QXJvdW5kWShNYXRoLnNpbih0aW1lICogMC4wMDE3NTEpICogMC4wMik7XFxuXFx0XFx0XFx0ZmlsdGVyWm9vbS50cmFuc2xhdGlvbi54ID0gMC4wMDUgKiBNYXRoLnNpbih0aW1lICogMC4wMDI0NTgxKTtcXG5cXHRcXHRcXHRmaWx0ZXJab29tLnRyYW5zbGF0aW9uLnkgPSAwLjAwNSAqIE1hdGguc2luKHRpbWUgKiAwLjAwMzcxNTEpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdFRnZENhbWVyYVBlcnNwZWN0aXZlLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RGaWx0ZXJIdWVSb3RhdGlvbixcXG5cXHRUZ2RGaWx0ZXJab29tLFxcblxcdFRnZExpZ2h0LFxcblxcdFRnZE1hdGVyaWFsRGlmZnVzZSxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckZpbHRlcixcXG5cXHRUZ2RQYWludGVyRnJhbWVidWZmZXIsXFxuXFx0VGdkUGFpbnRlckxvZ2ljLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdFRnZFZlYzMsXFxuXFx0VGdkVmVjNCxcXG5cXHR3ZWJnbFByZXNldEN1bGwsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9sb2dvLmdsYlxcXCI7XFxuaW1wb3J0IEJhY2tncm91bmRVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvZGluby53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgZGVmYXVsdFRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpO1xcblxcdGNvbnRleHQuY2FtZXJhID0gbmV3IFRnZENhbWVyYVBlcnNwZWN0aXZlKHtcXG5cXHRcXHR0cmFuc2ZvOiB7IGRpc3RhbmNlOiA2IH0sXFxuXFx0XFx0ZmFyOiAxMDAsXFxuXFx0XFx0bmVhcjogMC4wMSxcXG5cXHRcXHRmb3Z5OiBNYXRoLlBJIC8gNCxcXG5cXHRcXHR6b29tOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IGZyYW1lYnVmZmVyMSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmVDb2xvcjA6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCksXFxuXFx0fSk7XFxuXFx0Y29uc3QgZnJhbWVidWZmZXIyID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZUNvbG9yMDogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KSxcXG5cXHR9KTtcXG5cXHRjb25zdCBiYWNrZ3JvdW5kID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyMi50ZXh0dXJlQ29sb3IwID8/IGRlZmF1bHRUZXh0dXJlLFxcblxcdFxcdGZpbHRlcnM6IFtuZXcgVGdkRmlsdGVyWm9vbSgpXSxcXG5cXHRcXHRmbGlwWTogdHJ1ZSxcXG5cXHR9KTtcXG5cXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcXG5cXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdGJhY2tncm91bmQsXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0ZGVwdGg6IDEsXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0YXNzZXQ6IGFzc2V0cy5nbGIubWVzaCxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDogKCkgPT5cXG5cXHRcXHRcXHRcXHRcXHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMSwgMC42NjYsIDApLFxcblxcdFxcdFxcdFxcdFxcdFxcdHNwZWN1bGFyRXhwb25lbnQ6IDUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0c3BlY3VsYXJJbnRlbnNpdHk6IDIuNSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRsaWdodDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMSwgMSwgMSwgMSksXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0ZGlyZWN0aW9uOiBuZXcgVGdkVmVjMygxLCAwLCAwKSxcXG5cXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yOiBuZXcgVGdkVmVjNCgwLjExMSwgMC4zMzMsIDAuOTk5LCA0KSxcXG5cXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHQvLyBuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRmcmFtZWJ1ZmZlcjEuYWRkKHBhaW50ZXIpO1xcblxcdGNvbnN0IGZpbHRlckh1ZSA9IG5ldyBUZ2RGaWx0ZXJIdWVSb3RhdGlvbih7IGh1ZVNoaWZ0SW5EZWdyZWVzOiAyIH0pO1xcblxcdGNvbnN0IGZpbHRlclpvb20gPSBuZXcgVGdkRmlsdGVyWm9vbSh7IHpvb206IDEuMDA3IH0pO1xcblxcdGNvbnN0IGZpbHRlcnMgPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZTogZnJhbWVidWZmZXIxLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXFxuXFx0XFx0ZmlsdGVyczogW2ZpbHRlckh1ZSwgZmlsdGVyWm9vbV0sXFxuXFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0fSk7XFxuXFx0ZnJhbWVidWZmZXIyLmFkZChmaWx0ZXJzKTtcXG5cXHRjb25zdCBzY3JlZW4gPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZTogZnJhbWVidWZmZXIxLnRleHR1cmVDb2xvcjAgPz8gZGVmYXVsdFRleHR1cmUsXFxuXFx0XFx0ZmlsdGVyczogW25ldyBUZ2RGaWx0ZXJab29tKCldLFxcblxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGZyYW1lYnVmZmVyMSxcXG5cXHRcXHRmcmFtZWJ1ZmZlcjIsXFxuXFx0XFx0c2NyZWVuLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRcXHRcXHRjYW1lcmEudHJhbnNmby5vcmJpdEFyb3VuZFgoTWF0aC5zaW4odGltZSAqIDAuMDA1MDQ1KSAqIDAuMDMpO1xcblxcdFxcdFxcdGNhbWVyYS50cmFuc2ZvLm9yYml0QXJvdW5kWShNYXRoLnNpbih0aW1lICogMC4wMDE3NTEpICogMC4wMik7XFxuXFx0XFx0XFx0ZmlsdGVyWm9vbS50cmFuc2xhdGlvbi54ID0gMC4wMDUgKiBNYXRoLnNpbih0aW1lICogMC4wMDI0NTgxKTtcXG5cXHRcXHRcXHRmaWx0ZXJab29tLnRyYW5zbGF0aW9uLnkgPSAwLjAwNSAqIE1hdGguc2luKHRpbWUgKiAwLjAwMzcxNTEpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0Z2xiOiB7XFxuXFx0XFx0XFx0XFx0XFx0bWVzaDogU3V6YW5uZVVSTCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdGltYWdlOiB7XFxuXFx0XFx0XFx0XFx0XFx0YmFja2dyb3VuZDogQmFja2dyb3VuZFVSTCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIlRnZENhbWVyYVBlcnNwZWN0aXZlIiwiVGdkRmlsdGVySHVlUm90YXRpb24iLCJUZ2RGaWx0ZXJab29tIiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyRmlsdGVyIiwiVGdkUGFpbnRlckZyYW1lYnVmZmVyIiwiVGdkUGFpbnRlckxvZ2ljIiwiVGdkUGFpbnRlck1lc2hHbHRmIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVmVjMyIsIlRnZFZlYzQiLCJ3ZWJnbFByZXNldEN1bGwiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsIlN1emFubmVVUkwiLCJCYWNrZ3JvdW5kVVJMIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJfZnJhbWVidWZmZXIyX3RleHR1cmVDb2xvcjAiLCJfZnJhbWVidWZmZXIxX3RleHR1cmVDb2xvcjAiLCJfZnJhbWVidWZmZXIxX3RleHR1cmVDb2xvcjAxIiwiZGVmYXVsdFRleHR1cmUiLCJNYXRoIiwiZnJhbWVidWZmZXIxIiwiZnJhbWVidWZmZXIyIiwiYmFja2dyb3VuZCIsInBhaW50ZXIiLCJtYXRlcmlhbCIsImZpbHRlckh1ZSIsImZpbHRlclpvb20iLCJmaWx0ZXJzIiwic2NyZWVuIiwidGltZSIsImNhbWVyYSIsIkRlbW8iLCJEZW1vQ29kZSIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNpQjFJO0FBQ2tDO0FBRVY7QUFDSztBQUVyRCxTQUFTbUIsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztRQWlCdENDLDZCQW1DQUMsNkJBTUFDO0lBekRWLFNBQVM7SUFDVCxJQUFNQyxpQkFBaUIsSUFBSWQsNENBQVlBLENBQUNTO0lBQ3hDQSxRQUFRLE1BQU0sR0FBRyxJQUFJcEIsb0RBQW9CQSxDQUFDO1FBQ3pDLFNBQVM7WUFBRSxVQUFVO1FBQUU7UUFDdkIsS0FBSztRQUNMLE1BQU07UUFDTixNQUFNMEIsS0FBSyxFQUFFLEdBQUc7UUFDaEIsTUFBTTtJQUNQO0lBQ0EsSUFBTUMsZUFBZSxJQUFJcEIscURBQXFCQSxDQUFDYSxTQUFTO1FBQ3ZELGVBQWUsSUFBSVQsNENBQVlBLENBQUNTO0lBQ2pDO0lBQ0EsSUFBTVEsZUFBZSxJQUFJckIscURBQXFCQSxDQUFDYSxTQUFTO1FBQ3ZELGVBQWUsSUFBSVQsNENBQVlBLENBQUNTO0lBQ2pDO0lBQ0EsSUFBTVMsYUFBYSxJQUFJdkIsZ0RBQWdCQSxDQUFDYyxTQUFTO1FBQ2hELE9BQU8sR0FBRUUsOEJBQUFBLGFBQWEsYUFBYSxjQUExQkEseUNBQUFBLDhCQUE4Qkc7UUFDdkMsU0FBUztZQUFDLElBQUl2Qiw2Q0FBYUE7U0FBRztRQUM5QixPQUFPO0lBQ1I7SUFDQSxJQUFNNEIsVUFBVSxJQUFJcEIsK0NBQWVBLENBQUNVLFNBQVM7UUFDNUMsT0FBT0wscURBQXFCO1FBQzVCLE1BQU1ELG9EQUFvQjtRQUMxQixVQUFVO1lBQ1RlO1lBQ0EsSUFBSXhCLCtDQUFlQSxDQUFDZSxTQUFTO2dCQUM1QixPQUFPO1lBQ1I7WUFDQSxJQUFJWCxrREFBa0JBLENBQUNXLFNBQVM7Z0JBQy9CLE9BQU9DLE9BQU8sR0FBRyxDQUFDLElBQUk7Z0JBQ3RCVSxVQUFVLFNBQVZBOzJCQUNDLElBQUkzQixrREFBa0JBLENBQUM7d0JBQ3RCLE9BQU8sSUFBSVMsdUNBQU9BLENBQUMsR0FBRyxPQUFPO3dCQUM3QixrQkFBa0I7d0JBQ2xCLG1CQUFtQjt3QkFDbkIsT0FBTyxJQUFJVix3Q0FBUUEsQ0FBQzs0QkFDbkIsT0FBTyxJQUFJVSx1Q0FBT0EsQ0FBQyxHQUFHLEdBQUcsR0FBRzs0QkFDNUIsV0FBVyxJQUFJRCx1Q0FBT0EsQ0FBQyxHQUFHLEdBQUc7d0JBQzlCO3dCQUNBLFNBQVMsSUFBSVQsd0NBQVFBLENBQUM7NEJBQ3JCLE9BQU8sSUFBSVUsdUNBQU9BLENBQUMsT0FBTyxPQUFPLE9BQU87d0JBQ3pDO29CQUNEOztZQUVGO1NBQ0E7SUFDRjtJQUNBYyxhQUFhLEdBQUcsQ0FBQ0c7SUFDakIsSUFBTUUsWUFBWSxJQUFJL0Isb0RBQW9CQSxDQUFDO1FBQUUsbUJBQW1CO0lBQUU7SUFDbEUsSUFBTWdDLGFBQWEsSUFBSS9CLDZDQUFhQSxDQUFDO1FBQUUsTUFBTTtJQUFNO0lBQ25ELElBQU1nQyxVQUFVLElBQUk1QixnREFBZ0JBLENBQUNjLFNBQVM7UUFDN0MsT0FBTyxHQUFFRyw4QkFBQUEsYUFBYSxhQUFhLGNBQTFCQSx5Q0FBQUEsOEJBQThCRTtRQUN2QyxTQUFTO1lBQUNPO1lBQVdDO1NBQVc7UUFDaEMsT0FBTztJQUNSO0lBQ0FMLGFBQWEsR0FBRyxDQUFDTTtJQUNqQixJQUFNQyxTQUFTLElBQUk3QixnREFBZ0JBLENBQUNjLFNBQVM7UUFDNUMsT0FBTyxHQUFFSSwrQkFBQUEsYUFBYSxhQUFhLGNBQTFCQSwwQ0FBQUEsK0JBQThCQztRQUN2QyxTQUFTO1lBQUMsSUFBSXZCLDZDQUFhQTtTQUFHO1FBQzlCLE9BQU87SUFDUjtJQUNBa0IsUUFBUSxHQUFHLENBQ1ZPLGNBQ0FDLGNBQ0FPLFFBQ0EsSUFBSTNCLCtDQUFlQSxDQUFDLFNBQUM0QjtRQUNwQixJQUFRQyxTQUFXakIsUUFBWGlCO1FBQ1JBLE9BQU8sT0FBTyxDQUFDLFlBQVksQ0FBQ1gsS0FBSyxHQUFHLENBQUNVLE9BQU8sWUFBWTtRQUN4REMsT0FBTyxPQUFPLENBQUMsWUFBWSxDQUFDWCxLQUFLLEdBQUcsQ0FBQ1UsT0FBTyxZQUFZO1FBQ3hESCxXQUFXLFdBQVcsQ0FBQyxDQUFDLEdBQUcsUUFBUVAsS0FBSyxHQUFHLENBQUNVLE9BQU87UUFDbkRILFdBQVcsV0FBVyxDQUFDLENBQUMsR0FBRyxRQUFRUCxLQUFLLEdBQUcsQ0FBQ1UsT0FBTztJQUNwRDtJQUVEaEIsUUFBUSxJQUFJO0FBQ1osT0FBTztBQUNSO0FBRWUsU0FBU2tCO0lBQ3ZCLHFCQUNDLGtEQUFDdEIsZ0RBQUlBO1FBQ0osU0FBU0c7UUFDVCxRQUFRO1lBQ1AsS0FBSztnQkFDSixNQUFNRixzQ0FBVUE7WUFDakI7WUFDQSxPQUFPO2dCQUNOLFlBQVlDLHdDQUFhQTtZQUMxQjtRQUNEOzs7Ozs7QUFHSDs7Ozs7Ozs7Ozs7OztBQ3BIQTs7Q0FFQyxHQUNnRDtBQUNaO0FBRXJDLElBQU1zQixRQUFRO0lBQUMsYUFBWTtBQUFrM0U7QUFDNzRFLElBQU1DLE9BQU87QUFFRSxTQUFTQztJQUNwQixxQkFBTzs7MEJBQ0gsa0RBQUM7Z0JBQUksV0FBVTswQkFBWSxnRUFBQ0osNkNBQUlBOzs7Ozs7Ozs7OzBCQUNoQyxrREFBQ0MscURBQVFBO2dCQUFDLE9BQU9DO2dCQUFPLE1BQU1DOzs7Ozs7OztBQUV0Qzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNkMEM7QUFDakI7QUFDYTtBQUNHO0FBRXpDOztDQUVDLEdBQ0QsSUFBTU0sZUFBZTtBQVNyQjs7OztDQUlDLEdBQ2MsU0FBU1IsU0FBU1MsS0FBOEI7UUFBNUJDLFFBQUZELE1BQUVDLE9BQU9DLE9BQVRGLE1BQVNFO0lBQ3pDLElBQU1DLFFBQVFDLGNBQWNMO0lBQzVCLElBQWdDTSxtQ0FBQUEseUNBQWMsQ0FBQztlQUFNLENBQUNDLFFBQVFQO1lBQXZEUSxXQUF5QkYsb0JBQWZHLGNBQWVIO0lBQ2hDLElBQWdDSSxvQ0FBQUEseUNBQWMsQ0FBQyxZQUF4Q0MsV0FBeUJELHFCQUFmRSxjQUFlRjtJQUNoQyxJQUFNRyxVQUFVTCxZQUFZLENBQUNKO0lBQzdCLHFCQUNDLGtEQUFDO1FBQUksV0FBWSxjQUE0QixPQUFmTCx5REFBYzs7MEJBQzNDLGtEQUFDO2dCQUFJLFdBQVdBLHdEQUFhOztvQkFDM0JLLHVCQUNBLGtEQUFDUix5Q0FBVUE7d0JBQUMsU0FBUTt3QkFBV2tCLFNBQVMsU0FBVEE7bUNBQWVMLFlBQVksQ0FBQ0Q7O2tDQUN6REEsV0FBVyxjQUFjOzs7Ozs7b0JBRzNCSyx5QkFDQSxrREFBQ2pCLHlDQUFVQTt3QkFBQyxTQUFRO3dCQUFXa0IsU0FBUyxTQUFUQTttQ0FBZUYsWUFBWSxDQUFDRDs7a0NBQ3pEQSxXQUFXLHNCQUFzQjs7Ozs7Ozs7Ozs7O1lBSXBDRSx5QkFBVyxrREFBQ2YsdUNBQVVBO2dCQUFDLFVBQVM7Z0JBQU0sT0FBT2EsV0FBV1IsT0FBT0Q7Ozs7Ozs7Ozs7OztBQUduRTtBQUVBLFNBQVNLLFFBQVFRLEtBQWE7SUFDN0IsT0FBTyxPQUFPQyxXQUFXLGVBQWVBLE9BQU8sVUFBVSxDQUFDRCxPQUFPLE9BQU87QUFDekU7QUFFQSxTQUFTVixjQUFjVSxLQUFhO0lBQ25DLE9BQU9sQixxREFBMEIsQ0FDaEMsU0FBQ29CO1FBQ0EsSUFBTUMsUUFBUUYsT0FBTyxVQUFVLENBQUNEO1FBQ2hDRyxNQUFNLGdCQUFnQixDQUFDLFVBQVVEO1FBQ2pDLE9BQU87bUJBQU1DLE1BQU0sbUJBQW1CLENBQUMsVUFBVUQ7O0lBQ2xELEdBQ0E7ZUFBTVYsUUFBUVE7O0FBRWhCOzs7Ozs7Ozs7O0FDM0RvQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDQW5COzs7Ozs7Ozs7Ozs7a0NBRWQ7Ozs7OztvQkFBK0Q7aUJBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNGbEU7QUFDQSxZQUFZLGVBQWU7QUFDM0IsWUFBWSxvQ0FBb0M7QUFDaEQ7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsV0FBVyx5QkFBeUI7QUFDcEM7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjLDhCQUE4QjtBQUM1QztBQUNBLGNBQWMsOERBQThEO0FBQzVFO0FBQ0EsY0FBYyw0QkFBNEI7QUFDMUM7QUFDQTs7QUFFeUI7O0FBRXpCLFdBQVcseUJBQXlCO0FBQ3BDOztBQUVBLG1CQUFtQixvQ0FBbUI7O0FBRXRDO0FBQ0E7QUFDQTtBQUNBLFdBQVcsOERBQThEO0FBQ3pFO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDTztBQUNQLDRCQUE0QixpQ0FBZ0I7O0FBRTVDO0FBQ0EsU0FBUyw4QkFBYTtBQUN0QjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLGNBQWM7QUFDZCxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLFdBQVcsaUJBQWlCO0FBQzVCO0FBQ0EsYUFBYTtBQUNiO0FBQ0EsZUFBZTtBQUNmO0FBQ087QUFDUCxhQUFhLHlCQUF5QjtBQUN0Qzs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7O0FBRUEsU0FBUyxvQ0FBbUI7QUFDNUI7QUFDQSxLQUFLLHFCQUFxQjtBQUMxQjtBQUNBO0FBQ0EifQ==