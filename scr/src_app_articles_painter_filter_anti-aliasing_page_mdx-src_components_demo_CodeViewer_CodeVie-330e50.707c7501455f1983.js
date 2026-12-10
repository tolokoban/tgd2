"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_filter_anti-aliasing_page_mdx-src_components_demo_CodeViewer_CodeVie-330e50"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
98771(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne-low.9e07f8932ceaa6ca.glb";

},
78832(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_mesh_suzanne_low_glb__rspack_import_3 = __webpack_require__(98771);
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
}




var BACKGROUND = [
    0.9,
    0.92,
    0.95,
    1
];
function init(context, assets) {
    // Low resolution and pixelated canvas, to see the pixels.
    context.resolution = 0.5;
    if (_instanceof(context.canvas, HTMLCanvasElement)) context.canvas.style.imageRendering = "pixelated";
    context.camera.fitSpaceAtTarget(2.5, 2.5);
    // #begin
    // The flat faces of a low poly mesh give sharp creases to the cavity.
    var suzanne = {
        geometry: assets.glb.suzanne.makeGeometry(),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo(),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
            color: [
                0.9,
                0.5,
                0.2,
                1
            ]
        })
    };
    var box = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox({
            sizeX: 0.5,
            sizeY: 0.5,
            sizeZ: 0.5
        }),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                0,
                0
            ],
            distance: 1.3
        }),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
            color: [
                0.2,
                0.5,
                0.9,
                1
            ]
        })
    };
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: [
            suzanne,
            box
        ]
    });
    var shading = new _tolokoban_tgd__rspack_import_1.TgdFilterDeferredShading(context, {
        textureNormals: deferred.textureNormals,
        textureDepth: deferred.textureDepth,
        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
        skyboxTexture: "#bcd",
        light: new _tolokoban_tgd__rspack_import_1.TgdLight({
            color: [
                1,
                0.95,
                0.9,
                1
            ],
            direction: [
                -1,
                -1,
                -1
            ]
        }),
        // Thin bright and dark lines on the edges: the worst case for aliasing.
        cavity: {
            ridge: 2,
            valley: 2
        }
    });
    // The deferred shading has no anti-aliasing, and the background is transparent.
    var filterAA = new _tolokoban_tgd__rspack_import_1.TgdFilterAntiAliasing({
        alpha: true
    });
    context.add(deferred, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: BACKGROUND,
        depth: 1
    }), // Nothing is painted (alpha = 0) where there is no mesh.
    new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "alpha",
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: deferred.textureAlbedo,
                filters: [
                    shading,
                    filterAA
                ],
                flipY: true
            })
        ]
    }), function(_time, delta) {
        suzanne.transfo.orbitAroundY(delta * 0.2);
        box.transfo.orbitAroundY(-delta * 0.3).orbitAroundX(delta * 0.17);
    });
    context.play();
    // #end
    return function(param) {
        var fxaa = param.fxaa, subpixel = param.subpixel, edgeThreshold = param.edgeThreshold;
        filterAA.strength = fxaa;
        filterAA.subpixel = subpixel;
        filterAA.edgeThreshold = edgeThreshold;
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        controller: {
            inertiaOrbit: 1000
        },
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_low_glb__rspack_import_3
            }
        },
        settings: {
            fxaa: {
                label: "FXAA",
                value: 1,
                step: [
                    "off",
                    "on"
                ]
            },
            subpixel: {
                label: "subpixel",
                value: 0.75,
                min: 0,
                max: 1
            },
            edgeThreshold: {
                label: "edgeThreshold",
                value: 0.166,
                min: 0.063,
                max: 0.333
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/_/anti-aliasing.demo/anti-aliasing.demo.tsx",
        lineNumber: 83,
        columnNumber: 9
    }, this);
}


},
48662(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _anti_aliasing_demo__rspack_import_2 = __webpack_require__(78832);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "    // The flat faces of a low poly mesh give sharp creases to the cavity.\n    const suzanne: TgdMeshWithTextures = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        transfo: new TgdTransfo(),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [0.9, 0.5, 0.2, 1] }),\n    }\n    const box: TgdMeshWithTextures = {\n        geometry: new TgdGeometryBox({ sizeX: 0.5, sizeY: 0.5, sizeZ: 0.5 }),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 1.3 }),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [0.2, 0.5, 0.9, 1] }),\n    }\n    const deferred = new TgdPainterDeferredShading(context, { meshes: [suzanne, box] })\n    const shading = new TgdFilterDeferredShading(context, {\n        textureNormals: deferred.textureNormals,\n        textureDepth: deferred.textureDepth,\n        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n        skyboxTexture: \"#bcd\",\n        light: new TgdLight({ color: [1, 0.95, 0.9, 1], direction: [-1, -1, -1] }),\n        // Thin bright and dark lines on the edges: the worst case for aliasing.\n        cavity: { ridge: 2, valley: 2 },\n    })\n    // The deferred shading has no anti-aliasing, and the background is transparent.\n    const filterAA = new TgdFilterAntiAliasing({ alpha: true })\n    context.add(\n        deferred,\n        new TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n        // Nothing is painted (alpha = 0) where there is no mesh.\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [\n                new TgdPainterFilter(context, {\n                    texture: deferred.textureAlbedo,\n                    filters: [shading, filterAA],\n                    flipY: true,\n                }),\n            ],\n        }),\n        (_time, delta) => {\n            suzanne.transfo.orbitAroundY(delta * 0.2)\n            box.transfo.orbitAroundY(-delta * 0.3).orbitAroundX(delta * 0.17)\n        },\n    )\n    context.play()"
};
var FULL = "import {\n    type TgdContext,\n    TgdFilterAntiAliasing,\n    TgdFilterDeferredShading,\n    TgdGeometryBox,\n    TgdLight,\n    TgdMaterialFlat,\n    type TgdMeshWithTextures,\n    TgdPainterClear,\n    TgdPainterDeferredShading,\n    TgdPainterFilter,\n    TgdPainterState,\n    TgdTransfo,\n} from \"@tolokoban/tgd\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport SuzanneURL from \"@/assets/mesh/suzanne-low.glb\"\n\nconst BACKGROUND: [number, number, number, number] = [0.9, 0.92, 0.95, 1]\n\nfunction init(context: TgdContext, assets: Assets) {\n    // Low resolution and pixelated canvas, to see the pixels.\n    context.resolution = 0.5\n    if (context.canvas instanceof HTMLCanvasElement) context.canvas.style.imageRendering = \"pixelated\"\n    context.camera.fitSpaceAtTarget(2.5, 2.5)\n    // The flat faces of a low poly mesh give sharp creases to the cavity.\n    const suzanne: TgdMeshWithTextures = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        transfo: new TgdTransfo(),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [0.9, 0.5, 0.2, 1] }),\n    }\n    const box: TgdMeshWithTextures = {\n        geometry: new TgdGeometryBox({ sizeX: 0.5, sizeY: 0.5, sizeZ: 0.5 }),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 1.3 }),\n        visible: true,\n        material: new TgdMaterialFlat({ color: [0.2, 0.5, 0.9, 1] }),\n    }\n    const deferred = new TgdPainterDeferredShading(context, { meshes: [suzanne, box] })\n    const shading = new TgdFilterDeferredShading(context, {\n        textureNormals: deferred.textureNormals,\n        textureDepth: deferred.textureDepth,\n        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n        skyboxTexture: \"#bcd\",\n        light: new TgdLight({ color: [1, 0.95, 0.9, 1], direction: [-1, -1, -1] }),\n        // Thin bright and dark lines on the edges: the worst case for aliasing.\n        cavity: { ridge: 2, valley: 2 },\n    })\n    // The deferred shading has no anti-aliasing, and the background is transparent.\n    const filterAA = new TgdFilterAntiAliasing({ alpha: true })\n    context.add(\n        deferred,\n        new TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n        // Nothing is painted (alpha = 0) where there is no mesh.\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [\n                new TgdPainterFilter(context, {\n                    texture: deferred.textureAlbedo,\n                    filters: [shading, filterAA],\n                    flipY: true,\n                }),\n            ],\n        }),\n        (_time, delta) => {\n            suzanne.transfo.orbitAroundY(delta * 0.2)\n            box.transfo.orbitAroundY(-delta * 0.3).orbitAroundX(delta * 0.17)\n        },\n    )\n    context.play()\n    return ({ fxaa, subpixel, edgeThreshold }: { fxaa: number; subpixel: number; edgeThreshold: number }) => {\n        filterAA.strength = fxaa\n        filterAA.subpixel = subpixel\n        filterAA.edgeThreshold = edgeThreshold\n    }\n}\n\nexport default function Demo() {\n    return (\n        <View\n            onReady={init}\n            controller={{ inertiaOrbit: 1000 }}\n            assets={{ glb: { suzanne: SuzanneURL } }}\n            settings={{\n                fxaa: { label: \"FXAA\", value: 1, step: [\"off\", \"on\"] },\n                subpixel: { label: \"subpixel\", value: 0.75, min: 0, max: 1 },\n                edgeThreshold: { label: \"edgeThreshold\", value: 0.166, min: 0.063, max: 0.333 },\n            }}\n        />\n    )\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_anti_aliasing_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/_/anti-aliasing.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/_/anti-aliasing.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/_/anti-aliasing.demo/index.tsx",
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
40873(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _anti_aliasing_demo__rspack_import_1 = __webpack_require__(48662);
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
        h2: "h2",
        li: "li",
        p: "p",
        pre: "pre",
        span: "span",
        strong: "strong",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterFilter.html",
                    children: "TgdPainterFilter"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#..",
                    children: "Back to the list of available filters"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                    lineNumber: 5,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdFilterAntiAliasing.html",
                    children: "TgdFilterAntiAliasing"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                    lineNumber: 7,
                    columnNumber: 4
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_anti_aliasing_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "This demo uses deferred shading with a strong ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavity"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 11,
                        columnNumber: 47
                    }, this),
                    ": it draws thin bright and dark lines\non the creases of the meshes, which are very aliased without anti-aliasing.\nThe canvas has half the resolution of the screen, to make the pixels visible.\nSwitch ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "FXAA"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 14,
                        columnNumber: 8
                    }, this),
                    " off and on to see the difference."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Fast Approximate Anti-Aliasing (FXAA). Only the pixels on an edge are processed:\nthe filter finds the direction and the ends of the edge, then blends the pixel with its neighbour\nacross the edge. The rest of the image stays sharp."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 16,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Framebuffers have no anti-aliasing, and MSAA cannot be used for deferred shading.\nIn these cases, add this filter at the end of the chain, after the lighting:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 20,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdPainterFilter"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        "(context, {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "texture"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        ": deferred.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "textureAlbedo"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "filters"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        ": [shading, ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdFilterAntiAliasing"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        "({ ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "alpha"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-literal",
                            children: "true"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
                        }, this),
                        " })],\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                    lineNumber: 23,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 23,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "strength"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 30,
                                columnNumber: 3
                            }, this),
                            " (default 1): mix between the input (0) and the anti-aliased image (1)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 30,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "subpixel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 31,
                                columnNumber: 3
                            }, this),
                            " (default 0.75): smoothing of the details smaller than a pixel."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 31,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "edgeThreshold"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 32,
                                columnNumber: 3
                            }, this),
                            " (default 0.166) and ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "edgeThresholdMin"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 32,
                                columnNumber: 39
                            }, this),
                            " (default 0.0833): minimal contrast of an edge."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 32,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "alpha"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 33,
                                columnNumber: 3
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "false"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 33,
                                columnNumber: 20
                            }, this),
                            "): set it to ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "true"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 33,
                                columnNumber: 40
                            }, this),
                            " if the image has transparent parts, to smooth their edges too."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 33,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 30,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "They are public fields, so you can change them at any time.\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: [
                            "The input texture must use ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "LINEAR"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                                lineNumber: 36,
                                columnNumber: 30
                            }, this),
                            " filtering."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 36,
                        columnNumber: 1
                    }, this),
                    " FXAA blends a pixel with its neighbour by reading\nthe texture between two texels, so with ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "NEAREST"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 37,
                        columnNumber: 41
                    }, this),
                    " the filter has almost no effect.\nThe intermediate textures of ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterFilter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 38,
                        columnNumber: 30
                    }, this),
                    " already use ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "LINEAR"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 38,
                        columnNumber: 61
                    }, this),
                    ", so this only matters\nwhen ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdFilterAntiAliasing"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                        lineNumber: 39,
                        columnNumber: 6
                    }, this),
                    " is the first filter of the chain."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
                lineNumber: 35,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/anti-aliasing/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9maWx0ZXJfYW50aS1hbGlhc2luZ19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZS0zMzBlNTAuNzA3Yzc1MDE0NTVmMTk4My5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9maWx0ZXIvYW50aS1hbGlhc2luZy9fL2FudGktYWxpYXNpbmcuZGVtby9hbnRpLWFsaWFzaW5nLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2ZpbHRlci9hbnRpLWFsaWFzaW5nL18vYW50aS1hbGlhc2luZy5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9maWx0ZXIvYW50aS1hbGlhc2luZy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkRmlsdGVyQW50aUFsaWFzaW5nLFxuICAgIFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyxcbiAgICBUZ2RHZW9tZXRyeUJveCxcbiAgICBUZ2RMaWdodCxcbiAgICBUZ2RNYXRlcmlhbEZsYXQsXG4gICAgdHlwZSBUZ2RNZXNoV2l0aFRleHR1cmVzLFxuICAgIFRnZFBhaW50ZXJDbGVhcixcbiAgICBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXG4gICAgVGdkUGFpbnRlclN0YXRlLFxuICAgIFRnZFRyYW5zZm8sXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS1sb3cuZ2xiXCJcblxuY29uc3QgQkFDS0dST1VORDogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl0gPSBbMC45LCAwLjkyLCAwLjk1LCAxXVxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG4gICAgLy8gTG93IHJlc29sdXRpb24gYW5kIHBpeGVsYXRlZCBjYW52YXMsIHRvIHNlZSB0aGUgcGl4ZWxzLlxuICAgIGNvbnRleHQucmVzb2x1dGlvbiA9IDAuNVxuICAgIGlmIChjb250ZXh0LmNhbnZhcyBpbnN0YW5jZW9mIEhUTUxDYW52YXNFbGVtZW50KSBjb250ZXh0LmNhbnZhcy5zdHlsZS5pbWFnZVJlbmRlcmluZyA9IFwicGl4ZWxhdGVkXCJcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuNSwgMi41KVxuICAgIC8vICNiZWdpblxuICAgIC8vIFRoZSBmbGF0IGZhY2VzIG9mIGEgbG93IHBvbHkgbWVzaCBnaXZlIHNoYXJwIGNyZWFzZXMgdG8gdGhlIGNhdml0eS5cbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMC45LCAwLjUsIDAuMiwgMV0gfSksXG4gICAgfVxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCh7IHNpemVYOiAwLjUsIHNpemVZOiAwLjUsIHNpemVaOiAwLjUgfSksXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDEuMyB9KSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuMiwgMC41LCAwLjksIDFdIH0pLFxuICAgIH1cbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzOiBbc3V6YW5uZSwgYm94XSB9KVxuICAgIGNvbnN0IHNoYWRpbmcgPSBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcbiAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxuICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcbiAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXG4gICAgICAgIHNreWJveFRleHR1cmU6IFwiI2JjZFwiLFxuICAgICAgICBsaWdodDogbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAwLjk1LCAwLjksIDFdLCBkaXJlY3Rpb246IFstMSwgLTEsIC0xXSB9KSxcbiAgICAgICAgLy8gVGhpbiBicmlnaHQgYW5kIGRhcmsgbGluZXMgb24gdGhlIGVkZ2VzOiB0aGUgd29yc3QgY2FzZSBmb3IgYWxpYXNpbmcuXG4gICAgICAgIGNhdml0eTogeyByaWRnZTogMiwgdmFsbGV5OiAyIH0sXG4gICAgfSlcbiAgICAvLyBUaGUgZGVmZXJyZWQgc2hhZGluZyBoYXMgbm8gYW50aS1hbGlhc2luZywgYW5kIHRoZSBiYWNrZ3JvdW5kIGlzIHRyYW5zcGFyZW50LlxuICAgIGNvbnN0IGZpbHRlckFBID0gbmV3IFRnZEZpbHRlckFudGlBbGlhc2luZyh7IGFscGhhOiB0cnVlIH0pXG4gICAgY29udGV4dC5hZGQoXG4gICAgICAgIGRlZmVycmVkLFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxuICAgICAgICAvLyBOb3RoaW5nIGlzIHBhaW50ZWQgKGFscGhhID0gMCkgd2hlcmUgdGhlcmUgaXMgbm8gbWVzaC5cbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgICAgICBkZXB0aDogXCJvZmZcIixcbiAgICAgICAgICAgIGN1bGw6IFwib2ZmXCIsXG4gICAgICAgICAgICBibGVuZDogXCJhbHBoYVwiLFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcnM6IFtzaGFkaW5nLCBmaWx0ZXJBQV0sXG4gICAgICAgICAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxuICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgfSksXG4gICAgICAgIChfdGltZSwgZGVsdGEpID0+IHtcbiAgICAgICAgICAgIHN1emFubmUudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjIpXG4gICAgICAgICAgICBib3gudHJhbnNmby5vcmJpdEFyb3VuZFkoLWRlbHRhICogMC4zKS5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjE3KVxuICAgICAgICB9LFxuICAgIClcbiAgICBjb250ZXh0LnBsYXkoKVxuICAgIC8vICNlbmRcbiAgICByZXR1cm4gKHsgZnhhYSwgc3VicGl4ZWwsIGVkZ2VUaHJlc2hvbGQgfTogeyBmeGFhOiBudW1iZXI7IHN1YnBpeGVsOiBudW1iZXI7IGVkZ2VUaHJlc2hvbGQ6IG51bWJlciB9KSA9PiB7XG4gICAgICAgIGZpbHRlckFBLnN0cmVuZ3RoID0gZnhhYVxuICAgICAgICBmaWx0ZXJBQS5zdWJwaXhlbCA9IHN1YnBpeGVsXG4gICAgICAgIGZpbHRlckFBLmVkZ2VUaHJlc2hvbGQgPSBlZGdlVGhyZXNob2xkXG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIHJldHVybiAoXG4gICAgICAgIDxWaWV3XG4gICAgICAgICAgICBvblJlYWR5PXtpbml0fVxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XG4gICAgICAgICAgICBzZXR0aW5ncz17e1xuICAgICAgICAgICAgICAgIGZ4YWE6IHsgbGFiZWw6IFwiRlhBQVwiLCB2YWx1ZTogMSwgc3RlcDogW1wib2ZmXCIsIFwib25cIl0gfSxcbiAgICAgICAgICAgICAgICBzdWJwaXhlbDogeyBsYWJlbDogXCJzdWJwaXhlbFwiLCB2YWx1ZTogMC43NSwgbWluOiAwLCBtYXg6IDEgfSxcbiAgICAgICAgICAgICAgICBlZGdlVGhyZXNob2xkOiB7IGxhYmVsOiBcImVkZ2VUaHJlc2hvbGRcIiwgdmFsdWU6IDAuMTY2LCBtaW46IDAuMDYzLCBtYXg6IDAuMzMzIH0sXG4gICAgICAgICAgICB9fVxuICAgICAgICAvPlxuICAgIClcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2FudGktYWxpYXNpbmcuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCIgICAgLy8gVGhlIGZsYXQgZmFjZXMgb2YgYSBsb3cgcG9seSBtZXNoIGdpdmUgc2hhcnAgY3JlYXNlcyB0byB0aGUgY2F2aXR5LlxcbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuOSwgMC41LCAwLjIsIDFdIH0pLFxcbiAgICB9XFxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goeyBzaXplWDogMC41LCBzaXplWTogMC41LCBzaXplWjogMC41IH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDAsIDBdLCBkaXN0YW5jZTogMS4zIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjIsIDAuNSwgMC45LCAxXSB9KSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzOiBbc3V6YW5uZSwgYm94XSB9KVxcbiAgICBjb25zdCBzaGFkaW5nID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG4gICAgICAgIHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzogZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxcbiAgICAgICAgc2t5Ym94VGV4dHVyZTogXFxcIiNiY2RcXFwiLFxcbiAgICAgICAgbGlnaHQ6IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMC45NSwgMC45LCAxXSwgZGlyZWN0aW9uOiBbLTEsIC0xLCAtMV0gfSksXFxuICAgICAgICAvLyBUaGluIGJyaWdodCBhbmQgZGFyayBsaW5lcyBvbiB0aGUgZWRnZXM6IHRoZSB3b3JzdCBjYXNlIGZvciBhbGlhc2luZy5cXG4gICAgICAgIGNhdml0eTogeyByaWRnZTogMiwgdmFsbGV5OiAyIH0sXFxuICAgIH0pXFxuICAgIC8vIFRoZSBkZWZlcnJlZCBzaGFkaW5nIGhhcyBubyBhbnRpLWFsaWFzaW5nLCBhbmQgdGhlIGJhY2tncm91bmQgaXMgdHJhbnNwYXJlbnQuXFxuICAgIGNvbnN0IGZpbHRlckFBID0gbmV3IFRnZEZpbHRlckFudGlBbGlhc2luZyh7IGFscGhhOiB0cnVlIH0pXFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxcbiAgICAgICAgLy8gTm90aGluZyBpcyBwYWludGVkIChhbHBoYSA9IDApIHdoZXJlIHRoZXJlIGlzIG5vIG1lc2guXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcXG4gICAgICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcnM6IFtzaGFkaW5nLCBmaWx0ZXJBQV0sXFxuICAgICAgICAgICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgXSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgKF90aW1lLCBkZWx0YSkgPT4ge1xcbiAgICAgICAgICAgIHN1emFubmUudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjIpXFxuICAgICAgICAgICAgYm94LnRyYW5zZm8ub3JiaXRBcm91bmRZKC1kZWx0YSAqIDAuMykub3JiaXRBcm91bmRYKGRlbHRhICogMC4xNylcXG4gICAgICAgIH0sXFxuICAgIClcXG4gICAgY29udGV4dC5wbGF5KClcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuICAgIHR5cGUgVGdkQ29udGV4dCxcXG4gICAgVGdkRmlsdGVyQW50aUFsaWFzaW5nLFxcbiAgICBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZEdlb21ldHJ5Qm94LFxcbiAgICBUZ2RMaWdodCxcXG4gICAgVGdkTWF0ZXJpYWxGbGF0LFxcbiAgICB0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXFxuICAgIFRnZFBhaW50ZXJDbGVhcixcXG4gICAgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyxcXG4gICAgVGdkUGFpbnRlckZpbHRlcixcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RUcmFuc2ZvLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLWxvdy5nbGJcXFwiXFxuXFxuY29uc3QgQkFDS0dST1VORDogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl0gPSBbMC45LCAwLjkyLCAwLjk1LCAxXVxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG4gICAgLy8gTG93IHJlc29sdXRpb24gYW5kIHBpeGVsYXRlZCBjYW52YXMsIHRvIHNlZSB0aGUgcGl4ZWxzLlxcbiAgICBjb250ZXh0LnJlc29sdXRpb24gPSAwLjVcXG4gICAgaWYgKGNvbnRleHQuY2FudmFzIGluc3RhbmNlb2YgSFRNTENhbnZhc0VsZW1lbnQpIGNvbnRleHQuY2FudmFzLnN0eWxlLmltYWdlUmVuZGVyaW5nID0gXFxcInBpeGVsYXRlZFxcXCJcXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLjUsIDIuNSlcXG4gICAgLy8gVGhlIGZsYXQgZmFjZXMgb2YgYSBsb3cgcG9seSBtZXNoIGdpdmUgc2hhcnAgY3JlYXNlcyB0byB0aGUgY2F2aXR5LlxcbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuOSwgMC41LCAwLjIsIDFdIH0pLFxcbiAgICB9XFxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goeyBzaXplWDogMC41LCBzaXplWTogMC41LCBzaXplWjogMC41IH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDAsIDBdLCBkaXN0YW5jZTogMS4zIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjIsIDAuNSwgMC45LCAxXSB9KSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzOiBbc3V6YW5uZSwgYm94XSB9KVxcbiAgICBjb25zdCBzaGFkaW5nID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG4gICAgICAgIHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzogZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxcbiAgICAgICAgc2t5Ym94VGV4dHVyZTogXFxcIiNiY2RcXFwiLFxcbiAgICAgICAgbGlnaHQ6IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMC45NSwgMC45LCAxXSwgZGlyZWN0aW9uOiBbLTEsIC0xLCAtMV0gfSksXFxuICAgICAgICAvLyBUaGluIGJyaWdodCBhbmQgZGFyayBsaW5lcyBvbiB0aGUgZWRnZXM6IHRoZSB3b3JzdCBjYXNlIGZvciBhbGlhc2luZy5cXG4gICAgICAgIGNhdml0eTogeyByaWRnZTogMiwgdmFsbGV5OiAyIH0sXFxuICAgIH0pXFxuICAgIC8vIFRoZSBkZWZlcnJlZCBzaGFkaW5nIGhhcyBubyBhbnRpLWFsaWFzaW5nLCBhbmQgdGhlIGJhY2tncm91bmQgaXMgdHJhbnNwYXJlbnQuXFxuICAgIGNvbnN0IGZpbHRlckFBID0gbmV3IFRnZEZpbHRlckFudGlBbGlhc2luZyh7IGFscGhhOiB0cnVlIH0pXFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxcbiAgICAgICAgLy8gTm90aGluZyBpcyBwYWludGVkIChhbHBoYSA9IDApIHdoZXJlIHRoZXJlIGlzIG5vIG1lc2guXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcXG4gICAgICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcnM6IFtzaGFkaW5nLCBmaWx0ZXJBQV0sXFxuICAgICAgICAgICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgXSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgKF90aW1lLCBkZWx0YSkgPT4ge1xcbiAgICAgICAgICAgIHN1emFubmUudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjIpXFxuICAgICAgICAgICAgYm94LnRyYW5zZm8ub3JiaXRBcm91bmRZKC1kZWx0YSAqIDAuMykub3JiaXRBcm91bmRYKGRlbHRhICogMC4xNylcXG4gICAgICAgIH0sXFxuICAgIClcXG4gICAgY29udGV4dC5wbGF5KClcXG4gICAgcmV0dXJuICh7IGZ4YWEsIHN1YnBpeGVsLCBlZGdlVGhyZXNob2xkIH06IHsgZnhhYTogbnVtYmVyOyBzdWJwaXhlbDogbnVtYmVyOyBlZGdlVGhyZXNob2xkOiBudW1iZXIgfSkgPT4ge1xcbiAgICAgICAgZmlsdGVyQUEuc3RyZW5ndGggPSBmeGFhXFxuICAgICAgICBmaWx0ZXJBQS5zdWJwaXhlbCA9IHN1YnBpeGVsXFxuICAgICAgICBmaWx0ZXJBQS5lZGdlVGhyZXNob2xkID0gZWRnZVRocmVzaG9sZFxcbiAgICB9XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIHJldHVybiAoXFxuICAgICAgICA8Vmlld1xcbiAgICAgICAgICAgIG9uUmVhZHk9e2luaXR9XFxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG4gICAgICAgICAgICBhc3NldHM9e3sgZ2xiOiB7IHN1emFubmU6IFN1emFubmVVUkwgfSB9fVxcbiAgICAgICAgICAgIHNldHRpbmdzPXt7XFxuICAgICAgICAgICAgICAgIGZ4YWE6IHsgbGFiZWw6IFxcXCJGWEFBXFxcIiwgdmFsdWU6IDEsIHN0ZXA6IFtcXFwib2ZmXFxcIiwgXFxcIm9uXFxcIl0gfSxcXG4gICAgICAgICAgICAgICAgc3VicGl4ZWw6IHsgbGFiZWw6IFxcXCJzdWJwaXhlbFxcXCIsIHZhbHVlOiAwLjc1LCBtaW46IDAsIG1heDogMSB9LFxcbiAgICAgICAgICAgICAgICBlZGdlVGhyZXNob2xkOiB7IGxhYmVsOiBcXFwiZWRnZVRocmVzaG9sZFxcXCIsIHZhbHVlOiAwLjE2NiwgbWluOiAwLjA2MywgbWF4OiAwLjMzMyB9LFxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAvPlxcbiAgICApXFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiVGdkRmlsdGVyQW50aUFsaWFzaW5nIiwiVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkR2VvbWV0cnlCb3giLCJUZ2RMaWdodCIsIlRnZE1hdGVyaWFsRmxhdCIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmciLCJUZ2RQYWludGVyRmlsdGVyIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVHJhbnNmbyIsIlZpZXciLCJTdXphbm5lVVJMIiwiQkFDS0dST1VORCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiX2luc3RhbmNlb2YiLCJIVE1MQ2FudmFzRWxlbWVudCIsInN1emFubmUiLCJib3giLCJkZWZlcnJlZCIsInNoYWRpbmciLCJmaWx0ZXJBQSIsIl90aW1lIiwiZGVsdGEiLCJmeGFhIiwic3VicGl4ZWwiLCJlZGdlVGhyZXNob2xkIiwiRGVtbyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1kzSTtBQUNrQztBQUNIO0FBRXRELElBQU1ZLGFBQStDO0lBQUM7SUFBSztJQUFNO0lBQU07Q0FBRTtBQUV6RSxTQUFTQyxLQUFLQyxPQUFtQixFQUFFQyxNQUFjO0lBQzdDLDBEQUEwRDtJQUMxREQsUUFBUSxVQUFVLEdBQUc7SUFDckIsSUFBa0JFLFlBQWRGLFFBQVEsTUFBTUUsRUFBWUMsb0JBQW1CSCxRQUFRLE1BQU0sQ0FBQyxLQUFLLENBQUMsY0FBYyxHQUFHO0lBQ3ZGQSxRQUFRLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxLQUFLO0lBQ3JDLFNBQVM7SUFDVCxzRUFBc0U7SUFDdEUsSUFBTUksVUFBK0I7UUFDakMsVUFBVUgsT0FBTyxHQUFHLENBQUMsT0FBTyxDQUFDLFlBQVk7UUFDekMsU0FBUyxJQUFJTiwwQ0FBVUE7UUFDdkIsU0FBUztRQUNULFVBQVUsSUFBSUwsK0NBQWVBLENBQUM7WUFBRSxPQUFPO2dCQUFDO2dCQUFLO2dCQUFLO2dCQUFLO2FBQUU7UUFBQztJQUM5RDtJQUNBLElBQU1lLE1BQTJCO1FBQzdCLFVBQVUsSUFBSWpCLDhDQUFjQSxDQUFDO1lBQUUsT0FBTztZQUFLLE9BQU87WUFBSyxPQUFPO1FBQUk7UUFDbEUsU0FBUyxJQUFJTywwQ0FBVUEsQ0FBQztZQUFFLFVBQVU7Z0JBQUM7Z0JBQUc7Z0JBQUc7YUFBRTtZQUFFLFVBQVU7UUFBSTtRQUM3RCxTQUFTO1FBQ1Qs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