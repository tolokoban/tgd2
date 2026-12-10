"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_background-with-depth_page_mdx-src_components_demo_CodeViewer_CodeVi-cd3a45"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
35875(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/background.49be5e8ef07a359b.glb";

},
14756(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/background.94860ce4a0297491.webp";

},
7195(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _tolokoban_tgd__rspack_import_2 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_3 = __webpack_require__(43475);
/* import */ var _background_webp__rspack_import_4 = __webpack_require__(14756);
/* import */ var _background_glb__rspack_import_5 = __webpack_require__(35875);






function init(context, assets) {
    // #begin Initializing WebGL
    context.camera = assets.glb.background.createCameraByName("Camera");
    context.camera.far = 100;
    var depthMaker = new _tolokoban_tgd__rspack_import_2.TgdPainterState(context, {
        cull: _tolokoban_tgd__rspack_import_2.webglPresetCull.back,
        children: [
            (0,_tolokoban_tgd__rspack_import_2.tgdMakeMeshGlbPainter)({
                context: context,
                data: assets.glb.background,
                node: "Building",
                overrideMaterial: function overrideMaterial() {
                    return function() {
                        return new _tolokoban_tgd__rspack_import_2.TgdMaterialDepth();
                    };
                }
            }).painter
        ]
    });
    var background = new _tolokoban_tgd__rspack_import_2.TgdPainterBackgroundWithDepth(context, {
        background: new _tolokoban_tgd__rspack_import_2.TgdTexture2D(context).loadBitmap(assets.image.background),
        children: [
            depthMaker
        ]
    });
    var cube1 = new _tolokoban_tgd__rspack_import_2.TgdPainterMesh(context);
    cube1.transfo.setPosition(11.02, 0, -8.75).setScale(4);
    var cube2 = new _tolokoban_tgd__rspack_import_2.TgdPainterMesh(context);
    cube2.transfo.setPosition(0.02, 0, -4).setScale(4);
    context.add(background, new _tolokoban_tgd__rspack_import_2.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_2.webglPresetDepth.less,
        children: [
            cube1,
            cube2
        ]
    }), new _tolokoban_tgd__rspack_import_2.TgdPainterLogic(function(time) {
        var mod = (0,_tolokoban_tgd__rspack_import_2.tgdCalcModulo)(time * 0.1, 0, 2);
        var y1 = 0;
        if (mod < 1) y1 = mod * 25;
        else y1 = 25 * (2 - mod);
        var _cube1_transfo_position = cube1.transfo.position, x1 = _cube1_transfo_position.x, z1 = _cube1_transfo_position.z;
        cube1.transfo.setPosition(x1, y1, z1);
        cube1.transfo.setEulerRotation(time, time * 47, -time * 120);
        var y2 = 0;
        if (mod < 1) y2 = mod * 30;
        else y2 = 30 * (2 - mod);
        var _cube2_transfo_position = cube2.transfo.position, x2 = _cube2_transfo_position.x, z2 = _cube2_transfo_position.z;
        cube2.transfo.setPosition(x2, y2, z2);
        cube2.transfo.setEulerRotation(time, time * 57, -time * 103);
    }));
    context.play();
    // #end
    return background;
}
function Demo() {
    //   const [material, setMaterial] = useMaterial();
    //   const [min, setMin] = React.useState(material.min);
    //   const [max, setMax] = React.useState(material.max);
    //   useDebouncedEffect(
    //     () => {
    //       material.min = min;
    //       material.max = max;
    //     },
    //     [min, max],
    //     400
    //   );
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_3["default"], {
        onReady: function onReady(context, assets) {
            init(context, assets);
        // setMaterial(init(context, assets));
        },
        options: {
            antialias: false
        },
        assets: {
            glb: {
                background: _background_glb__rspack_import_5
            },
            image: {
                background: _background_webp__rspack_import_4
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/_background-with-depth/background-with-depth.demo.tsx",
        lineNumber: 85,
        columnNumber: 3
    }, this);
}
function useMaterial() {
    var refMaterial = react__rspack_import_1_default().useRef(null);
    if (!refMaterial.current) refMaterial.current = {
        min: 0.992,
        max: 1
    };
    return [
        refMaterial.current,
        function(mat) {
            return refMaterial.current = mat;
        }
    ];
}


},
66979(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _background_with_depth_demo__rspack_import_2 = __webpack_require__(7195);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tcontext.camera = assets.glb.background.createCameraByName(\"Camera\");\n\tcontext.camera.far = 100;\n\tconst depthMaker = new TgdPainterState(context, {\n\t\tcull: webglPresetCull.back,\n\t\tchildren: [\n\t\t\ttgdMakeMeshGlbPainter({\n\t\t\t\tcontext,\n\t\t\t\tdata: assets.glb.background,\n\t\t\t\tnode: \"Building\",\n\t\t\t\toverrideMaterial: () => () => new TgdMaterialDepth(),\n\t\t\t}).painter,\n\t\t],\n\t});\n\tconst background = new TgdPainterBackgroundWithDepth(context, {\n\t\tbackground: new TgdTexture2D(context).loadBitmap(assets.image.background),\n\t\tchildren: [depthMaker],\n\t});\n\tconst cube1 = new TgdPainterMesh(context);\n\tcube1.transfo.setPosition(11.02, 0, -8.75).setScale(4);\n\tconst cube2 = new TgdPainterMesh(context);\n\tcube2.transfo.setPosition(0.02, 0, -4).setScale(4);\n\tcontext.add(\n\t\tbackground,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [cube1, cube2],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tconst mod = tgdCalcModulo(time * 0.1, 0, 2);\n\t\t\tlet y1 = 0;\n\t\t\tif (mod < 1) y1 = mod * 25;\n\t\t\telse y1 = 25 * (2 - mod);\n\t\t\tconst { x: x1, z: z1 } = cube1.transfo.position;\n\t\t\tcube1.transfo.setPosition(x1, y1, z1);\n\t\t\tcube1.transfo.setEulerRotation(time, time * 47, -time * 120);\n\t\t\tlet y2 = 0;\n\t\t\tif (mod < 1) y2 = mod * 30;\n\t\t\telse y2 = 30 * (2 - mod);\n\t\t\tconst { x: x2, z: z2 } = cube2.transfo.position;\n\t\t\tcube2.transfo.setPosition(x2, y2, z2);\n\t\t\tcube2.transfo.setEulerRotation(time, time * 57, -time * 103);\n\t\t}),\n\t);\n\tcontext.play();"
};
var FULL = "import React from \"react\";\nimport { useDebouncedEffect, ViewInputNumber } from \"@tolokoban/ui\";\nimport {\n\ttgdCalcModulo,\n\ttype TgdContext,\n\ttgdMakeMeshGlbPainter,\n\tTgdMaterialDepth,\n\tTgdPainterBackgroundWithDepth,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetCull,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport BackgroundIMG from \"./background.webp\";\nimport BackgroundGLB from \"./background.glb\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera = assets.glb.background.createCameraByName(\"Camera\");\n\tcontext.camera.far = 100;\n\tconst depthMaker = new TgdPainterState(context, {\n\t\tcull: webglPresetCull.back,\n\t\tchildren: [\n\t\t\ttgdMakeMeshGlbPainter({\n\t\t\t\tcontext,\n\t\t\t\tdata: assets.glb.background,\n\t\t\t\tnode: \"Building\",\n\t\t\t\toverrideMaterial: () => () => new TgdMaterialDepth(),\n\t\t\t}).painter,\n\t\t],\n\t});\n\tconst background = new TgdPainterBackgroundWithDepth(context, {\n\t\tbackground: new TgdTexture2D(context).loadBitmap(assets.image.background),\n\t\tchildren: [depthMaker],\n\t});\n\tconst cube1 = new TgdPainterMesh(context);\n\tcube1.transfo.setPosition(11.02, 0, -8.75).setScale(4);\n\tconst cube2 = new TgdPainterMesh(context);\n\tcube2.transfo.setPosition(0.02, 0, -4).setScale(4);\n\tcontext.add(\n\t\tbackground,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [cube1, cube2],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tconst mod = tgdCalcModulo(time * 0.1, 0, 2);\n\t\t\tlet y1 = 0;\n\t\t\tif (mod < 1) y1 = mod * 25;\n\t\t\telse y1 = 25 * (2 - mod);\n\t\t\tconst { x: x1, z: z1 } = cube1.transfo.position;\n\t\t\tcube1.transfo.setPosition(x1, y1, z1);\n\t\t\tcube1.transfo.setEulerRotation(time, time * 47, -time * 120);\n\t\t\tlet y2 = 0;\n\t\t\tif (mod < 1) y2 = mod * 30;\n\t\t\telse y2 = 30 * (2 - mod);\n\t\t\tconst { x: x2, z: z2 } = cube2.transfo.position;\n\t\t\tcube2.transfo.setPosition(x2, y2, z2);\n\t\t\tcube2.transfo.setEulerRotation(time, time * 57, -time * 103);\n\t\t}),\n\t);\n\tcontext.play();\n\treturn background;\n}\n\nexport default function Demo() {\n\t//   const [material, setMaterial] = useMaterial();\n\t//   const [min, setMin] = React.useState(material.min);\n\t//   const [max, setMax] = React.useState(material.max);\n\t//   useDebouncedEffect(\n\t//     () => {\n\t//       material.min = min;\n\t//       material.max = max;\n\t//     },\n\t//     [min, max],\n\t//     400\n\t//   );\n\treturn (\n\t\t<View\n\t\t\tonReady={(context, assets) => {\n\t\t\t\tinit(context, assets);\n\t\t\t\t// setMaterial(init(context, assets));\n\t\t\t}}\n\t\t\toptions={{\n\t\t\t\tantialias: false,\n\t\t\t}}\n\t\t\tassets={{\n\t\t\t\tglb: { background: BackgroundGLB },\n\t\t\t\timage: { background: BackgroundIMG },\n\t\t\t}}\n\t\t></View>\n\t);\n}\n\nfunction useMaterial(): [\n\t{ min: number; max: number },\n\t(mat: { min: number; max: number }) => void,\n] {\n\tconst refMaterial = React.useRef<{ min: number; max: number } | null>(null);\n\tif (!refMaterial.current) refMaterial.current = { min: 0.992, max: 1 };\n\n\treturn [\n\t\trefMaterial.current,\n\t\t(mat: { min: number; max: number }) => (refMaterial.current = mat),\n\t];\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_background_with_depth_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/_background-with-depth/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/_background-with-depth/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/_background-with-depth/index.tsx",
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
63799(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _background_with_depth__rspack_import_1 = __webpack_require__(66979);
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
        h1: "h1",
        h2: "h2",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterBackgroundWithDepth.html",
                    children: "TgdPainterBackgroundWithDepth"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "In case you have a fixed camera and a complex environment you can optimize the\npainting by pre-rendering it in Blender and generating the depth buffer with simple/fast material."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "TgdPainterBackgroundWithDepth will paint the high definition image and fill the\ndepth buffer with the meshes you give it as children. If the canvas size doesn't change, then the\nmeshes won't even been rendered. That's why you can use high poly meshes if you need accuracy."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "In the following example, we used a very low-poly mesh. You can see this when the left cube is on the top.\nThe hemi-sphere at the top of the tower is bulky, and the cube acts strange in this area."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "But if you know where your moving objects will be, then you can have high definition in these places\nand low poly everywhere else."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Example"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 18,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_background_with_depth__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
                lineNumber: 20,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/background-with-depth/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9iYWNrZ3JvdW5kLXdpdGgtZGVwdGhfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaS1jZDNhNDUuYzMzYTlhMjk5NjBmOGVjMi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9iYWNrZ3JvdW5kLXdpdGgtZGVwdGgvX2JhY2tncm91bmQtd2l0aC1kZXB0aC9iYWNrZ3JvdW5kLXdpdGgtZGVwdGguZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvYmFja2dyb3VuZC13aXRoLWRlcHRoL19iYWNrZ3JvdW5kLXdpdGgtZGVwdGgvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2JhY2tncm91bmQtd2l0aC1kZXB0aC9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgdXNlRGVib3VuY2VkRWZmZWN0LCBWaWV3SW5wdXROdW1iZXIgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiO1xuaW1wb3J0IHtcblx0dGdkQ2FsY01vZHVsbyxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHR0Z2RNYWtlTWVzaEdsYlBhaW50ZXIsXG5cdFRnZE1hdGVyaWFsRGVwdGgsXG5cdFRnZFBhaW50ZXJCYWNrZ3JvdW5kV2l0aERlcHRoLFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0d2ViZ2xQcmVzZXRDdWxsLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmltcG9ydCBCYWNrZ3JvdW5kSU1HIGZyb20gXCIuL2JhY2tncm91bmQud2VicFwiO1xuaW1wb3J0IEJhY2tncm91bmRHTEIgZnJvbSBcIi4vYmFja2dyb3VuZC5nbGJcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG5cdGNvbnRleHQuY2FtZXJhID0gYXNzZXRzLmdsYi5iYWNrZ3JvdW5kLmNyZWF0ZUNhbWVyYUJ5TmFtZShcIkNhbWVyYVwiKTtcblx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwO1xuXHRjb25zdCBkZXB0aE1ha2VyID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0Y3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXG5cdFx0Y2hpbGRyZW46IFtcblx0XHRcdHRnZE1ha2VNZXNoR2xiUGFpbnRlcih7XG5cdFx0XHRcdGNvbnRleHQsXG5cdFx0XHRcdGRhdGE6IGFzc2V0cy5nbGIuYmFja2dyb3VuZCxcblx0XHRcdFx0bm9kZTogXCJCdWlsZGluZ1wiLFxuXHRcdFx0XHRvdmVycmlkZU1hdGVyaWFsOiAoKSA9PiAoKSA9PiBuZXcgVGdkTWF0ZXJpYWxEZXB0aCgpLFxuXHRcdFx0fSkucGFpbnRlcixcblx0XHRdLFxuXHR9KTtcblx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZFdpdGhEZXB0aChjb250ZXh0LCB7XG5cdFx0YmFja2dyb3VuZDogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGFzc2V0cy5pbWFnZS5iYWNrZ3JvdW5kKSxcblx0XHRjaGlsZHJlbjogW2RlcHRoTWFrZXJdLFxuXHR9KTtcblx0Y29uc3QgY3ViZTEgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XG5cdGN1YmUxLnRyYW5zZm8uc2V0UG9zaXRpb24oMTEuMDIsIDAsIC04Ljc1KS5zZXRTY2FsZSg0KTtcblx0Y29uc3QgY3ViZTIgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XG5cdGN1YmUyLnRyYW5zZm8uc2V0UG9zaXRpb24oMC4wMiwgMCwgLTQpLnNldFNjYWxlKDQpO1xuXHRjb250ZXh0LmFkZChcblx0XHRiYWNrZ3JvdW5kLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGNoaWxkcmVuOiBbY3ViZTEsIGN1YmUyXSxcblx0XHR9KSxcblx0XHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lKSA9PiB7XG5cdFx0XHRjb25zdCBtb2QgPSB0Z2RDYWxjTW9kdWxvKHRpbWUgKiAwLjEsIDAsIDIpO1xuXHRcdFx0bGV0IHkxID0gMDtcblx0XHRcdGlmIChtb2QgPCAxKSB5MSA9IG1vZCAqIDI1O1xuXHRcdFx0ZWxzZSB5MSA9IDI1ICogKDIgLSBtb2QpO1xuXHRcdFx0Y29uc3QgeyB4OiB4MSwgejogejEgfSA9IGN1YmUxLnRyYW5zZm8ucG9zaXRpb247XG5cdFx0XHRjdWJlMS50cmFuc2ZvLnNldFBvc2l0aW9uKHgxLCB5MSwgejEpO1xuXHRcdFx0Y3ViZTEudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA0NywgLXRpbWUgKiAxMjApO1xuXHRcdFx0bGV0IHkyID0gMDtcblx0XHRcdGlmIChtb2QgPCAxKSB5MiA9IG1vZCAqIDMwO1xuXHRcdFx0ZWxzZSB5MiA9IDMwICogKDIgLSBtb2QpO1xuXHRcdFx0Y29uc3QgeyB4OiB4MiwgejogejIgfSA9IGN1YmUyLnRyYW5zZm8ucG9zaXRpb247XG5cdFx0XHRjdWJlMi50cmFuc2ZvLnNldFBvc2l0aW9uKHgyLCB5MiwgejIpO1xuXHRcdFx0Y3ViZTIudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA1NywgLXRpbWUgKiAxMDMpO1xuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBsYXkoKTtcblx0Ly8gI2VuZFxuXHRyZXR1cm4gYmFja2dyb3VuZDtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0Ly8gICBjb25zdCBbbWF0ZXJpYWwsIHNldE1hdGVyaWFsXSA9IHVzZU1hdGVyaWFsKCk7XG5cdC8vICAgY29uc3QgW21pbiwgc2V0TWluXSA9IFJlYWN0LnVzZVN0YXRlKG1hdGVyaWFsLm1pbik7XG5cdC8vICAgY29uc3QgW21heCwgc2V0TWF4XSA9IFJlYWN0LnVzZVN0YXRlKG1hdGVyaWFsLm1heCk7XG5cdC8vICAgdXNlRGVib3VuY2VkRWZmZWN0KFxuXHQvLyAgICAgKCkgPT4ge1xuXHQvLyAgICAgICBtYXRlcmlhbC5taW4gPSBtaW47XG5cdC8vICAgICAgIG1hdGVyaWFsLm1heCA9IG1heDtcblx0Ly8gICAgIH0sXG5cdC8vICAgICBbbWluLCBtYXhdLFxuXHQvLyAgICAgNDAwXG5cdC8vICAgKTtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17KGNvbnRleHQsIGFzc2V0cykgPT4ge1xuXHRcdFx0XHRpbml0KGNvbnRleHQsIGFzc2V0cyk7XG5cdFx0XHRcdC8vIHNldE1hdGVyaWFsKGluaXQoY29udGV4dCwgYXNzZXRzKSk7XG5cdFx0XHR9fVxuXHRcdFx0b3B0aW9ucz17e1xuXHRcdFx0XHRhbnRpYWxpYXM6IGZhbHNlLFxuXHRcdFx0fX1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRnbGI6IHsgYmFja2dyb3VuZDogQmFja2dyb3VuZEdMQiB9LFxuXHRcdFx0XHRpbWFnZTogeyBiYWNrZ3JvdW5kOiBCYWNrZ3JvdW5kSU1HIH0sXG5cdFx0XHR9fVxuXHRcdD48L1ZpZXc+XG5cdCk7XG59XG5cbmZ1bmN0aW9uIHVzZU1hdGVyaWFsKCk6IFtcblx0eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfSxcblx0KG1hdDogeyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfSkgPT4gdm9pZCxcbl0ge1xuXHRjb25zdCByZWZNYXRlcmlhbCA9IFJlYWN0LnVzZVJlZjx7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9IHwgbnVsbD4obnVsbCk7XG5cdGlmICghcmVmTWF0ZXJpYWwuY3VycmVudCkgcmVmTWF0ZXJpYWwuY3VycmVudCA9IHsgbWluOiAwLjk5MiwgbWF4OiAxIH07XG5cblx0cmV0dXJuIFtcblx0XHRyZWZNYXRlcmlhbC5jdXJyZW50LFxuXHRcdChtYXQ6IHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0pID0+IChyZWZNYXRlcmlhbC5jdXJyZW50ID0gbWF0KSxcblx0XTtcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2JhY2tncm91bmQtd2l0aC1kZXB0aC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnRleHQuY2FtZXJhID0gYXNzZXRzLmdsYi5iYWNrZ3JvdW5kLmNyZWF0ZUNhbWVyYUJ5TmFtZShcXFwiQ2FtZXJhXFxcIik7XFxuXFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwO1xcblxcdGNvbnN0IGRlcHRoTWFrZXIgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcXG5cXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdHRnZE1ha2VNZXNoR2xiUGFpbnRlcih7XFxuXFx0XFx0XFx0XFx0Y29udGV4dCxcXG5cXHRcXHRcXHRcXHRkYXRhOiBhc3NldHMuZ2xiLmJhY2tncm91bmQsXFxuXFx0XFx0XFx0XFx0bm9kZTogXFxcIkJ1aWxkaW5nXFxcIixcXG5cXHRcXHRcXHRcXHRvdmVycmlkZU1hdGVyaWFsOiAoKSA9PiAoKSA9PiBuZXcgVGdkTWF0ZXJpYWxEZXB0aCgpLFxcblxcdFxcdFxcdH0pLnBhaW50ZXIsXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb25zdCBiYWNrZ3JvdW5kID0gbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kV2l0aERlcHRoKGNvbnRleHQsIHtcXG5cXHRcXHRiYWNrZ3JvdW5kOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLmJhY2tncm91bmQpLFxcblxcdFxcdGNoaWxkcmVuOiBbZGVwdGhNYWtlcl0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgY3ViZTEgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XFxuXFx0Y3ViZTEudHJhbnNmby5zZXRQb3NpdGlvbigxMS4wMiwgMCwgLTguNzUpLnNldFNjYWxlKDQpO1xcblxcdGNvbnN0IGN1YmUyID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xcblxcdGN1YmUyLnRyYW5zZm8uc2V0UG9zaXRpb24oMC4wMiwgMCwgLTQpLnNldFNjYWxlKDQpO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGJhY2tncm91bmQsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW2N1YmUxLCBjdWJlMl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xcblxcdFxcdFxcdGNvbnN0IG1vZCA9IHRnZENhbGNNb2R1bG8odGltZSAqIDAuMSwgMCwgMik7XFxuXFx0XFx0XFx0bGV0IHkxID0gMDtcXG5cXHRcXHRcXHRpZiAobW9kIDwgMSkgeTEgPSBtb2QgKiAyNTtcXG5cXHRcXHRcXHRlbHNlIHkxID0gMjUgKiAoMiAtIG1vZCk7XFxuXFx0XFx0XFx0Y29uc3QgeyB4OiB4MSwgejogejEgfSA9IGN1YmUxLnRyYW5zZm8ucG9zaXRpb247XFxuXFx0XFx0XFx0Y3ViZTEudHJhbnNmby5zZXRQb3NpdGlvbih4MSwgeTEsIHoxKTtcXG5cXHRcXHRcXHRjdWJlMS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24odGltZSwgdGltZSAqIDQ3LCAtdGltZSAqIDEyMCk7XFxuXFx0XFx0XFx0bGV0IHkyID0gMDtcXG5cXHRcXHRcXHRpZiAobW9kIDwgMSkgeTIgPSBtb2QgKiAzMDtcXG5cXHRcXHRcXHRlbHNlIHkyID0gMzAgKiAoMiAtIG1vZCk7XFxuXFx0XFx0XFx0Y29uc3QgeyB4OiB4MiwgejogejIgfSA9IGN1YmUyLnRyYW5zZm8ucG9zaXRpb247XFxuXFx0XFx0XFx0Y3ViZTIudHJhbnNmby5zZXRQb3NpdGlvbih4MiwgeTIsIHoyKTtcXG5cXHRcXHRcXHRjdWJlMi50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24odGltZSwgdGltZSAqIDU3LCAtdGltZSAqIDEwMyk7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCI7XFxuaW1wb3J0IHsgdXNlRGVib3VuY2VkRWZmZWN0LCBWaWV3SW5wdXROdW1iZXIgfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIjtcXG5pbXBvcnQge1xcblxcdHRnZENhbGNNb2R1bG8sXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdHRnZE1ha2VNZXNoR2xiUGFpbnRlcixcXG5cXHRUZ2RNYXRlcmlhbERlcHRoLFxcblxcdFRnZFBhaW50ZXJCYWNrZ3JvdW5kV2l0aERlcHRoLFxcblxcdFRnZFBhaW50ZXJMb2dpYyxcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHdlYmdsUHJlc2V0Q3VsbCxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgQmFja2dyb3VuZElNRyBmcm9tIFxcXCIuL2JhY2tncm91bmQud2VicFxcXCI7XFxuaW1wb3J0IEJhY2tncm91bmRHTEIgZnJvbSBcXFwiLi9iYWNrZ3JvdW5kLmdsYlxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnRleHQuY2FtZXJhID0gYXNzZXRzLmdsYi5iYWNrZ3JvdW5kLmNyZWF0ZUNhbWVyYUJ5TmFtZShcXFwiQ2FtZXJhXFxcIik7XFxuXFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwO1xcblxcdGNvbnN0IGRlcHRoTWFrZXIgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcXG5cXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdHRnZE1ha2VNZXNoR2xiUGFpbnRlcih7XFxuXFx0XFx0XFx0XFx0Y29udGV4dCxcXG5cXHRcXHRcXHRcXHRkYXRhOiBhc3NldHMuZ2xiLmJhY2tncm91bmQsXFxuXFx0XFx0XFx0XFx0bm9kZTogXFxcIkJ1aWxkaW5nXFxcIixcXG5cXHRcXHRcXHRcXHRvdmVycmlkZU1hdGVyaWFsOiAoKSA9PiAoKSA9PiBuZXcgVGdkTWF0ZXJpYWxEZXB0aCgpLFxcblxcdFxcdFxcdH0pLnBhaW50ZXIsXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb25zdCBiYWNrZ3JvdW5kID0gbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kV2l0aERlcHRoKGNvbnRleHQsIHtcXG5cXHRcXHRiYWNrZ3JvdW5kOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLmJhY2tncm91bmQpLFxcblxcdFxcdGNoaWxkcmVuOiBbZGVwdGhNYWtlcl0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgY3ViZTEgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XFxuXFx0Y3ViZTEudHJhbnNmby5zZXRQb3NpdGlvbigxMS4wMiwgMCwgLTguNzUpLnNldFNjYWxlKDQpO1xcblxcdGNvbnN0IGN1YmUyID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xcblxcdGN1YmUyLnRyYW5zZm8uc2V0UG9zaXRpb24oMC4wMiwgMCwgLTQpLnNldFNjYWxlKDQpO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGJhY2tncm91bmQsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW2N1YmUxLCBjdWJlMl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xcblxcdFxcdFxcdGNvbnN0IG1vZCA9IHRnZENhbGNNb2R1bG8odGltZSAqIDAuMSwgMCwgMik7XFxuXFx0XFx0XFx0bGV0IHkxID0gMDtcXG5cXHRcXHRcXHRpZiAobW9kIDwgMSkgeTEgPSBtb2QgKiAyNTtcXG5cXHRcXHRcXHRlbHNlIHkxID0gMjUgKiAoMiAtIG1vZCk7XFxuXFx0XFx0XFx0Y29uc3QgeyB4OiB4MSwgejogejEgfSA9IGN1YmUxLnRyYW5zZm8ucG9zaXRpb247XFxuXFx0XFx0XFx0Y3ViZTEudHJhbnNmby5zZXRQb3NpdGlvbih4MSwgeTEsIHoxKTtcXG5cXHRcXHRcXHRjdWJlMS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24odGltZSwgdGltZSAqIDQ3LCAtdGltZSAqIDEyMCk7XFxuXFx0XFx0XFx0bGV0IHkyID0gMDtcXG5cXHRcXHRcXHRpZiAobW9kIDwgMSkgeTIgPSBtb2QgKiAzMDtcXG5cXHRcXHRcXHRlbHNlIHkyID0gMzAgKiAoMiAtIG1vZCk7XFxuXFx0XFx0XFx0Y29uc3QgeyB4OiB4MiwgejogejIgfSA9IGN1YmUyLnRyYW5zZm8ucG9zaXRpb247XFxuXFx0XFx0XFx0Y3ViZTIudHJhbnNmby5zZXRQb3NpdGlvbih4MiwgeTIsIHoyKTtcXG5cXHRcXHRcXHRjdWJlMi50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24odGltZSwgdGltZSAqIDU3LCAtdGltZSAqIDEwMyk7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcXG5cXHRyZXR1cm4gYmFja2dyb3VuZDtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHQvLyAgIGNvbnN0IFttYXRlcmlhbCwgc2V0TWF0ZXJpYWxdID0gdXNlTWF0ZXJpYWwoKTtcXG5cXHQvLyAgIGNvbnN0IFttaW4sIHNldE1pbl0gPSBSZWFjdC51c2VTdGF0ZShtYXRlcmlhbC5taW4pO1xcblxcdC8vICAgY29uc3QgW21heCwgc2V0TWF4XSA9IFJlYWN0LnVzZVN0YXRlKG1hdGVyaWFsLm1heCk7XFxuXFx0Ly8gICB1c2VEZWJvdW5jZWRFZmZlY3QoXFxuXFx0Ly8gICAgICgpID0+IHtcXG5cXHQvLyAgICAgICBtYXRlcmlhbC5taW4gPSBtaW47XFxuXFx0Ly8gICAgICAgbWF0ZXJpYWwubWF4ID0gbWF4O1xcblxcdC8vICAgICB9LFxcblxcdC8vICAgICBbbWluLCBtYXhdLFxcblxcdC8vICAgICA0MDBcXG5cXHQvLyAgICk7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9eyhjb250ZXh0LCBhc3NldHMpID0+IHtcXG5cXHRcXHRcXHRcXHRpbml0KGNvbnRleHQsIGFzc2V0cyk7XFxuXFx0XFx0XFx0XFx0Ly8gc2V0TWF0ZXJpYWwoaW5pdChjb250ZXh0LCBhc3NldHMpKTtcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdG9wdGlvbnM9e3tcXG5cXHRcXHRcXHRcXHRhbnRpYWxpYXM6IGZhbHNlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0Z2xiOiB7IGJhY2tncm91bmQ6IEJhY2tncm91bmRHTEIgfSxcXG5cXHRcXHRcXHRcXHRpbWFnZTogeyBiYWNrZ3JvdW5kOiBCYWNrZ3JvdW5kSU1HIH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQ+PC9WaWV3PlxcblxcdCk7XFxufVxcblxcbmZ1bmN0aW9uIHVzZU1hdGVyaWFsKCk6IFtcXG5cXHR7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9LFxcblxcdChtYXQ6IHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0pID0+IHZvaWQsXFxuXSB7XFxuXFx0Y29uc3QgcmVmTWF0ZXJpYWwgPSBSZWFjdC51c2VSZWY8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfSB8IG51bGw+KG51bGwpO1xcblxcdGlmICghcmVmTWF0ZXJpYWwuY3VycmVudCkgcmVmTWF0ZXJpYWwuY3VycmVudCA9IHsgbWluOiAwLjk5MiwgbWF4OiAxIH07XFxuXFxuXFx0cmV0dXJuIFtcXG5cXHRcXHRyZWZNYXRlcmlhbC5jdXJyZW50LFxcblxcdFxcdChtYXQ6IHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0pID0+IChyZWZNYXRlcmlhbC5jdXJyZW50ID0gbWF0KSxcXG5cXHRdO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIlJlYWN0IiwidGdkQ2FsY01vZHVsbyIsInRnZE1ha2VNZXNoR2xiUGFpbnRlciIsIlRnZE1hdGVyaWFsRGVwdGgiLCJUZ2RQYWludGVyQmFja2dyb3VuZFdpdGhEZXB0aCIsIlRnZFBhaW50ZXJMb2dpYyIsIlRnZFBhaW50ZXJNZXNoIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwid2ViZ2xQcmVzZXRDdWxsIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJCYWNrZ3JvdW5kSU1HIiwiQmFja2dyb3VuZEdMQiIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiZGVwdGhNYWtlciIsIm92ZXJyaWRlTWF0ZXJpYWwiLCJiYWNrZ3JvdW5kIiwiY3ViZTEiLCJjdWJlMiIsInRpbWUiLCJtb2QiLCJ5MSIsIl9jdWJlMV90cmFuc2ZvX3Bvc2l0aW9uIiwieDEiLCJ6MSIsInkyIiwiX2N1YmUyX3RyYW5zZm9fcG9zaXRpb24iLCJ4MiIsInoyIiwiRGVtbyIsIm9uUmVhZHkiLCJ1c2VNYXRlcmlhbCIsInJlZk1hdGVyaWFsIiwibWF0IiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRHhJO0FBY0Y7QUFFa0M7QUFFWjtBQUNEO0FBRTdDLFNBQVNjLEtBQUtDLE9BQW1CLEVBQUVDLE1BQWM7SUFDaEQsNEJBQTRCO0lBQzVCRCxRQUFRLE1BQU0sR0FBR0MsT0FBTyxHQUFHLENBQUMsVUFBVSxDQUFDLGtCQUFrQixDQUFDO0lBQzFERCxRQUFRLE1BQU0sQ0FBQyxHQUFHLEdBQUc7SUFDckIsSUFBTUUsYUFBYSxJQUFJViwrQ0FBZUEsQ0FBQ1EsU0FBUztRQUMvQyxNQUFNTixvREFBb0I7UUFDMUIsVUFBVTtZQUNUUCx5REFBcUJBLENBQUM7Z0JBQ3JCYSxTQUFBQTtnQkFDQSxNQUFNQyxPQUFPLEdBQUcsQ0FBQyxVQUFVO2dCQUMzQixNQUFNO2dCQUNORSxrQkFBa0IsU0FBbEJBOzJCQUF3QjsrQkFBTSxJQUFJZixnREFBZ0JBOzs7WUFDbkQsR0FBRyxPQUFPO1NBQ1Y7SUFDRjtJQUNBLElBQU1nQixhQUFhLElBQUlmLDZEQUE2QkEsQ0FBQ1csU0FBUztRQUM3RCxZQUFZLElBQUlQLDRDQUFZQSxDQUFDTyxTQUFTLFVBQVUsQ0FBQ0MsT0FBTyxLQUFLLENBQUMsVUFBVTtRQUN4RSxVQUFVO1lBQUNDO1NBQVc7SUFDdkI7SUFDQSxJQUFNRyxRQUFRLElBQUlkLDhDQUFjQSxDQUFDUztJQUNqQ0ssTUFBTSxPQUFPLENBQUMsV0FBVyxDQUFDLE9BQU8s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