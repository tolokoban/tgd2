"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_background-with-depth_page_mdx-src_components_demo_CodeViewer_CodeVi-cd3a45"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9iYWNrZ3JvdW5kLXdpdGgtZGVwdGhfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaS1jZDNhNDUuOWMyZjllNTFkMmY5YTJjZC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvYmFja2dyb3VuZC13aXRoLWRlcHRoL19iYWNrZ3JvdW5kLXdpdGgtZGVwdGgvYmFja2dyb3VuZC13aXRoLWRlcHRoLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2JhY2tncm91bmQtd2l0aC1kZXB0aC9fYmFja2dyb3VuZC13aXRoLWRlcHRoL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9iYWNrZ3JvdW5kLXdpdGgtZGVwdGgvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IHVzZURlYm91bmNlZEVmZmVjdCwgVmlld0lucHV0TnVtYmVyIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIjtcbmltcG9ydCB7XG5cdHRnZENhbGNNb2R1bG8sXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0dGdkTWFrZU1lc2hHbGJQYWludGVyLFxuXHRUZ2RNYXRlcmlhbERlcHRoLFxuXHRUZ2RQYWludGVyQmFja2dyb3VuZFdpdGhEZXB0aCxcblx0VGdkUGFpbnRlckxvZ2ljLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHdlYmdsUHJlc2V0Q3VsbCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgQmFja2dyb3VuZElNRyBmcm9tIFwiLi9iYWNrZ3JvdW5kLndlYnBcIjtcbmltcG9ydCBCYWNrZ3JvdW5kR0xCIGZyb20gXCIuL2JhY2tncm91bmQuZ2xiXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Ly8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuXHRjb250ZXh0LmNhbWVyYSA9IGFzc2V0cy5nbGIuYmFja2dyb3VuZC5jcmVhdGVDYW1lcmFCeU5hbWUoXCJDYW1lcmFcIik7XG5cdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMDtcblx0Y29uc3QgZGVwdGhNYWtlciA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxuXHRcdGNoaWxkcmVuOiBbXG5cdFx0XHR0Z2RNYWtlTWVzaEdsYlBhaW50ZXIoe1xuXHRcdFx0XHRjb250ZXh0LFxuXHRcdFx0XHRkYXRhOiBhc3NldHMuZ2xiLmJhY2tncm91bmQsXG5cdFx0XHRcdG5vZGU6IFwiQnVpbGRpbmdcIixcblx0XHRcdFx0b3ZlcnJpZGVNYXRlcmlhbDogKCkgPT4gKCkgPT4gbmV3IFRnZE1hdGVyaWFsRGVwdGgoKSxcblx0XHRcdH0pLnBhaW50ZXIsXG5cdFx0XSxcblx0fSk7XG5cdGNvbnN0IGJhY2tncm91bmQgPSBuZXcgVGdkUGFpbnRlckJhY2tncm91bmRXaXRoRGVwdGgoY29udGV4dCwge1xuXHRcdGJhY2tncm91bmQ6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UuYmFja2dyb3VuZCksXG5cdFx0Y2hpbGRyZW46IFtkZXB0aE1ha2VyXSxcblx0fSk7XG5cdGNvbnN0IGN1YmUxID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xuXHRjdWJlMS50cmFuc2ZvLnNldFBvc2l0aW9uKDExLjAyLCAwLCAtOC43NSkuc2V0U2NhbGUoNCk7XG5cdGNvbnN0IGN1YmUyID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xuXHRjdWJlMi50cmFuc2ZvLnNldFBvc2l0aW9uKDAuMDIsIDAsIC00KS5zZXRTY2FsZSg0KTtcblx0Y29udGV4dC5hZGQoXG5cdFx0YmFja2dyb3VuZCxcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRjaGlsZHJlbjogW2N1YmUxLCBjdWJlMl0sXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xuXHRcdFx0Y29uc3QgbW9kID0gdGdkQ2FsY01vZHVsbyh0aW1lICogMC4xLCAwLCAyKTtcblx0XHRcdGxldCB5MSA9IDA7XG5cdFx0XHRpZiAobW9kIDwgMSkgeTEgPSBtb2QgKiAyNTtcblx0XHRcdGVsc2UgeTEgPSAyNSAqICgyIC0gbW9kKTtcblx0XHRcdGNvbnN0IHsgeDogeDEsIHo6IHoxIH0gPSBjdWJlMS50cmFuc2ZvLnBvc2l0aW9uO1xuXHRcdFx0Y3ViZTEudHJhbnNmby5zZXRQb3NpdGlvbih4MSwgeTEsIHoxKTtcblx0XHRcdGN1YmUxLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbih0aW1lLCB0aW1lICogNDcsIC10aW1lICogMTIwKTtcblx0XHRcdGxldCB5MiA9IDA7XG5cdFx0XHRpZiAobW9kIDwgMSkgeTIgPSBtb2QgKiAzMDtcblx0XHRcdGVsc2UgeTIgPSAzMCAqICgyIC0gbW9kKTtcblx0XHRcdGNvbnN0IHsgeDogeDIsIHo6IHoyIH0gPSBjdWJlMi50cmFuc2ZvLnBvc2l0aW9uO1xuXHRcdFx0Y3ViZTIudHJhbnNmby5zZXRQb3NpdGlvbih4MiwgeTIsIHoyKTtcblx0XHRcdGN1YmUyLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbih0aW1lLCB0aW1lICogNTcsIC10aW1lICogMTAzKTtcblx0XHR9KSxcblx0KTtcblx0Y29udGV4dC5wbGF5KCk7XG5cdC8vICNlbmRcblx0cmV0dXJuIGJhY2tncm91bmQ7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdC8vICAgY29uc3QgW21hdGVyaWFsLCBzZXRNYXRlcmlhbF0gPSB1c2VNYXRlcmlhbCgpO1xuXHQvLyAgIGNvbnN0IFttaW4sIHNldE1pbl0gPSBSZWFjdC51c2VTdGF0ZShtYXRlcmlhbC5taW4pO1xuXHQvLyAgIGNvbnN0IFttYXgsIHNldE1heF0gPSBSZWFjdC51c2VTdGF0ZShtYXRlcmlhbC5tYXgpO1xuXHQvLyAgIHVzZURlYm91bmNlZEVmZmVjdChcblx0Ly8gICAgICgpID0+IHtcblx0Ly8gICAgICAgbWF0ZXJpYWwubWluID0gbWluO1xuXHQvLyAgICAgICBtYXRlcmlhbC5tYXggPSBtYXg7XG5cdC8vICAgICB9LFxuXHQvLyAgICAgW21pbiwgbWF4XSxcblx0Ly8gICAgIDQwMFxuXHQvLyAgICk7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9eyhjb250ZXh0LCBhc3NldHMpID0+IHtcblx0XHRcdFx0aW5pdChjb250ZXh0LCBhc3NldHMpO1xuXHRcdFx0XHQvLyBzZXRNYXRlcmlhbChpbml0KGNvbnRleHQsIGFzc2V0cykpO1xuXHRcdFx0fX1cblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0YW50aWFsaWFzOiBmYWxzZSxcblx0XHRcdH19XG5cdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0Z2xiOiB7IGJhY2tncm91bmQ6IEJhY2tncm91bmRHTEIgfSxcblx0XHRcdFx0aW1hZ2U6IHsgYmFja2dyb3VuZDogQmFja2dyb3VuZElNRyB9LFxuXHRcdFx0fX1cblx0XHQ+PC9WaWV3PlxuXHQpO1xufVxuXG5mdW5jdGlvbiB1c2VNYXRlcmlhbCgpOiBbXG5cdHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0sXG5cdChtYXQ6IHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0pID0+IHZvaWQsXG5dIHtcblx0Y29uc3QgcmVmTWF0ZXJpYWwgPSBSZWFjdC51c2VSZWY8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfSB8IG51bGw+KG51bGwpO1xuXHRpZiAoIXJlZk1hdGVyaWFsLmN1cnJlbnQpIHJlZk1hdGVyaWFsLmN1cnJlbnQgPSB7IG1pbjogMC45OTIsIG1heDogMSB9O1xuXG5cdHJldHVybiBbXG5cdFx0cmVmTWF0ZXJpYWwuY3VycmVudCxcblx0XHQobWF0OiB7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9KSA9PiAocmVmTWF0ZXJpYWwuY3VycmVudCA9IG1hdCksXG5cdF07XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9iYWNrZ3JvdW5kLXdpdGgtZGVwdGguZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCJcXHRjb250ZXh0LmNhbWVyYSA9IGFzc2V0cy5nbGIuYmFja2dyb3VuZC5jcmVhdGVDYW1lcmFCeU5hbWUoXFxcIkNhbWVyYVxcXCIpO1xcblxcdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMDtcXG5cXHRjb25zdCBkZXB0aE1ha2VyID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0Y3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHR0Z2RNYWtlTWVzaEdsYlBhaW50ZXIoe1xcblxcdFxcdFxcdFxcdGNvbnRleHQsXFxuXFx0XFx0XFx0XFx0ZGF0YTogYXNzZXRzLmdsYi5iYWNrZ3JvdW5kLFxcblxcdFxcdFxcdFxcdG5vZGU6IFxcXCJCdWlsZGluZ1xcXCIsXFxuXFx0XFx0XFx0XFx0b3ZlcnJpZGVNYXRlcmlhbDogKCkgPT4gKCkgPT4gbmV3IFRnZE1hdGVyaWFsRGVwdGgoKSxcXG5cXHRcXHRcXHR9KS5wYWludGVyLFxcblxcdFxcdF0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZFdpdGhEZXB0aChjb250ZXh0LCB7XFxuXFx0XFx0YmFja2dyb3VuZDogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGFzc2V0cy5pbWFnZS5iYWNrZ3JvdW5kKSxcXG5cXHRcXHRjaGlsZHJlbjogW2RlcHRoTWFrZXJdLFxcblxcdH0pO1xcblxcdGNvbnN0IGN1YmUxID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xcblxcdGN1YmUxLnRyYW5zZm8uc2V0UG9zaXRpb24oMTEuMDIsIDAsIC04Ljc1KS5zZXRTY2FsZSg0KTtcXG5cXHRjb25zdCBjdWJlMiA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0KTtcXG5cXHRjdWJlMi50cmFuc2ZvLnNldFBvc2l0aW9uKDAuMDIsIDAsIC00KS5zZXRTY2FsZSg0KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRiYWNrZ3JvdW5kLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjdWJlMSwgY3ViZTJdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCBtb2QgPSB0Z2RDYWxjTW9kdWxvKHRpbWUgKiAwLjEsIDAsIDIpO1xcblxcdFxcdFxcdGxldCB5MSA9IDA7XFxuXFx0XFx0XFx0aWYgKG1vZCA8IDEpIHkxID0gbW9kICogMjU7XFxuXFx0XFx0XFx0ZWxzZSB5MSA9IDI1ICogKDIgLSBtb2QpO1xcblxcdFxcdFxcdGNvbnN0IHsgeDogeDEsIHo6IHoxIH0gPSBjdWJlMS50cmFuc2ZvLnBvc2l0aW9uO1xcblxcdFxcdFxcdGN1YmUxLnRyYW5zZm8uc2V0UG9zaXRpb24oeDEsIHkxLCB6MSk7XFxuXFx0XFx0XFx0Y3ViZTEudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA0NywgLXRpbWUgKiAxMjApO1xcblxcdFxcdFxcdGxldCB5MiA9IDA7XFxuXFx0XFx0XFx0aWYgKG1vZCA8IDEpIHkyID0gbW9kICogMzA7XFxuXFx0XFx0XFx0ZWxzZSB5MiA9IDMwICogKDIgLSBtb2QpO1xcblxcdFxcdFxcdGNvbnN0IHsgeDogeDIsIHo6IHoyIH0gPSBjdWJlMi50cmFuc2ZvLnBvc2l0aW9uO1xcblxcdFxcdFxcdGN1YmUyLnRyYW5zZm8uc2V0UG9zaXRpb24oeDIsIHkyLCB6Mik7XFxuXFx0XFx0XFx0Y3ViZTIudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA1NywgLXRpbWUgKiAxMDMpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiO1xcbmltcG9ydCB7IHVzZURlYm91bmNlZEVmZmVjdCwgVmlld0lucHV0TnVtYmVyIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCI7XFxuaW1wb3J0IHtcXG5cXHR0Z2RDYWxjTW9kdWxvLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHR0Z2RNYWtlTWVzaEdsYlBhaW50ZXIsXFxuXFx0VGdkTWF0ZXJpYWxEZXB0aCxcXG5cXHRUZ2RQYWludGVyQmFja2dyb3VuZFdpdGhEZXB0aCxcXG5cXHRUZ2RQYWludGVyTG9naWMsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHR3ZWJnbFByZXNldEN1bGwsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuaW1wb3J0IEJhY2tncm91bmRJTUcgZnJvbSBcXFwiLi9iYWNrZ3JvdW5kLndlYnBcXFwiO1xcbmltcG9ydCBCYWNrZ3JvdW5kR0xCIGZyb20gXFxcIi4vYmFja2dyb3VuZC5nbGJcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYSA9IGFzc2V0cy5nbGIuYmFja2dyb3VuZC5jcmVhdGVDYW1lcmFCeU5hbWUoXFxcIkNhbWVyYVxcXCIpO1xcblxcdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMDtcXG5cXHRjb25zdCBkZXB0aE1ha2VyID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0Y3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHR0Z2RNYWtlTWVzaEdsYlBhaW50ZXIoe1xcblxcdFxcdFxcdFxcdGNvbnRleHQsXFxuXFx0XFx0XFx0XFx0ZGF0YTogYXNzZXRzLmdsYi5iYWNrZ3JvdW5kLFxcblxcdFxcdFxcdFxcdG5vZGU6IFxcXCJCdWlsZGluZ1xcXCIsXFxuXFx0XFx0XFx0XFx0b3ZlcnJpZGVNYXRlcmlhbDogKCkgPT4gKCkgPT4gbmV3IFRnZE1hdGVyaWFsRGVwdGgoKSxcXG5cXHRcXHRcXHR9KS5wYWludGVyLFxcblxcdFxcdF0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZFdpdGhEZXB0aChjb250ZXh0LCB7XFxuXFx0XFx0YmFja2dyb3VuZDogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGFzc2V0cy5pbWFnZS5iYWNrZ3JvdW5kKSxcXG5cXHRcXHRjaGlsZHJlbjogW2RlcHRoTWFrZXJdLFxcblxcdH0pO1xcblxcdGNvbnN0IGN1YmUxID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xcblxcdGN1YmUxLnRyYW5zZm8uc2V0UG9zaXRpb24oMTEuMDIsIDAsIC04Ljc1KS5zZXRTY2FsZSg0KTtcXG5cXHRjb25zdCBjdWJlMiA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0KTtcXG5cXHRjdWJlMi50cmFuc2ZvLnNldFBvc2l0aW9uKDAuMDIsIDAsIC00KS5zZXRTY2FsZSg0KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRiYWNrZ3JvdW5kLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjdWJlMSwgY3ViZTJdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCBtb2QgPSB0Z2RDYWxjTW9kdWxvKHRpbWUgKiAwLjEsIDAsIDIpO1xcblxcdFxcdFxcdGxldCB5MSA9IDA7XFxuXFx0XFx0XFx0aWYgKG1vZCA8IDEpIHkxID0gbW9kICogMjU7XFxuXFx0XFx0XFx0ZWxzZSB5MSA9IDI1ICogKDIgLSBtb2QpO1xcblxcdFxcdFxcdGNvbnN0IHsgeDogeDEsIHo6IHoxIH0gPSBjdWJlMS50cmFuc2ZvLnBvc2l0aW9uO1xcblxcdFxcdFxcdGN1YmUxLnRyYW5zZm8uc2V0UG9zaXRpb24oeDEsIHkxLCB6MSk7XFxuXFx0XFx0XFx0Y3ViZTEudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA0NywgLXRpbWUgKiAxMjApO1xcblxcdFxcdFxcdGxldCB5MiA9IDA7XFxuXFx0XFx0XFx0aWYgKG1vZCA8IDEpIHkyID0gbW9kICogMzA7XFxuXFx0XFx0XFx0ZWxzZSB5MiA9IDMwICogKDIgLSBtb2QpO1xcblxcdFxcdFxcdGNvbnN0IHsgeDogeDIsIHo6IHoyIH0gPSBjdWJlMi50cmFuc2ZvLnBvc2l0aW9uO1xcblxcdFxcdFxcdGN1YmUyLnRyYW5zZm8uc2V0UG9zaXRpb24oeDIsIHkyLCB6Mik7XFxuXFx0XFx0XFx0Y3ViZTIudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA1NywgLXRpbWUgKiAxMDMpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxuXFx0cmV0dXJuIGJhY2tncm91bmQ7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0Ly8gICBjb25zdCBbbWF0ZXJpYWwsIHNldE1hdGVyaWFsXSA9IHVzZU1hdGVyaWFsKCk7XFxuXFx0Ly8gICBjb25zdCBbbWluLCBzZXRNaW5dID0gUmVhY3QudXNlU3RhdGUobWF0ZXJpYWwubWluKTtcXG5cXHQvLyAgIGNvbnN0IFttYXgsIHNldE1heF0gPSBSZWFjdC51c2VTdGF0ZShtYXRlcmlhbC5tYXgpO1xcblxcdC8vICAgdXNlRGVib3VuY2VkRWZmZWN0KFxcblxcdC8vICAgICAoKSA9PiB7XFxuXFx0Ly8gICAgICAgbWF0ZXJpYWwubWluID0gbWluO1xcblxcdC8vICAgICAgIG1hdGVyaWFsLm1heCA9IG1heDtcXG5cXHQvLyAgICAgfSxcXG5cXHQvLyAgICAgW21pbiwgbWF4XSxcXG5cXHQvLyAgICAgNDAwXFxuXFx0Ly8gICApO1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXsoY29udGV4dCwgYXNzZXRzKSA9PiB7XFxuXFx0XFx0XFx0XFx0aW5pdChjb250ZXh0LCBhc3NldHMpO1xcblxcdFxcdFxcdFxcdC8vIHNldE1hdGVyaWFsKGluaXQoY29udGV4dCwgYXNzZXRzKSk7XFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0YW50aWFsaWFzOiBmYWxzZSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdGFzc2V0cz17e1xcblxcdFxcdFxcdFxcdGdsYjogeyBiYWNrZ3JvdW5kOiBCYWNrZ3JvdW5kR0xCIH0sXFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHsgYmFja2dyb3VuZDogQmFja2dyb3VuZElNRyB9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0PjwvVmlldz5cXG5cXHQpO1xcbn1cXG5cXG5mdW5jdGlvbiB1c2VNYXRlcmlhbCgpOiBbXFxuXFx0eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfSxcXG5cXHQobWF0OiB7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9KSA9PiB2b2lkLFxcbl0ge1xcblxcdGNvbnN0IHJlZk1hdGVyaWFsID0gUmVhY3QudXNlUmVmPHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0gfCBudWxsPihudWxsKTtcXG5cXHRpZiAoIXJlZk1hdGVyaWFsLmN1cnJlbnQpIHJlZk1hdGVyaWFsLmN1cnJlbnQgPSB7IG1pbjogMC45OTIsIG1heDogMSB9O1xcblxcblxcdHJldHVybiBbXFxuXFx0XFx0cmVmTWF0ZXJpYWwuY3VycmVudCxcXG5cXHRcXHQobWF0OiB7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9KSA9PiAocmVmTWF0ZXJpYWwuY3VycmVudCA9IG1hdCksXFxuXFx0XTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJSZWFjdCIsInRnZENhbGNNb2R1bG8iLCJ0Z2RNYWtlTWVzaEdsYlBhaW50ZXIiLCJUZ2RNYXRlcmlhbERlcHRoIiwiVGdkUGFpbnRlckJhY2tncm91bmRXaXRoRGVwdGgiLCJUZ2RQYWludGVyTG9naWMiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIndlYmdsUHJlc2V0Q3VsbCIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiQmFja2dyb3VuZElNRyIsIkJhY2tncm91bmRHTEIiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImRlcHRoTWFrZXIiLCJvdmVycmlkZU1hdGVyaWFsIiwiYmFja2dyb3VuZCIsImN1YmUxIiwiY3ViZTIiLCJ0aW1lIiwibW9kIiwieTEiLCJfY3ViZTFfdHJhbnNmb19wb3NpdGlvbiIsIngxIiwiejEiLCJ5MiIsIl9jdWJlMl90cmFuc2ZvX3Bvc2l0aW9uIiwieDIiLCJ6MiIsIkRlbW8iLCJvblJlYWR5IiwidXNlTWF0ZXJpYWwiLCJyZWZNYXRlcmlhbCIsIm1hdCIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0R4STtBQWNGO0FBRWtDO0FBRVo7QUFDRDtBQUU3QyxTQUFTYyxLQUFLQyxPQUFtQixFQUFFQyxNQUFjO0lBQ2hELDRCQUE0QjtJQUM1QkQsUUFBUSxNQUFNLEdBQUdDLE9BQU8sR0FBRyxDQUFDLFVBQVUsQ0FBQyxrQkFBa0IsQ0FBQztJQUMxREQsUUFBUSxNQUFNLENBQUMsR0FBRyxHQUFHO0lBQ3JCLElBQU1FLGFBQWEsSUFBSVYsK0NBQWVBLENBQUNRLFNBQVM7UUFDL0MsTUFBTU4sb0RBQW9CO1FBQzFCLFVBQVU7WUFDVFAseURBQXFCQSxDQUFDO2dCQUNyQmEsU0FBQUE7Z0JBQ0EsTUFBTUMsT0FBTyxHQUFHLENBQUMsVUFBVTtnQkFDM0IsTUFBTTtnQkFDTkUsa0JBQWtCLFNBQWxCQTsyQkFBd0I7K0JBQU0sSUFBSWYsZ0RBQWdCQTs7O1lBQ25ELEdBQUcsT0FBTztTQUNWO0lBQ0Y7SUFDQSxJQUFNZ0IsYUFBYSxJQUFJZiw2REFBNkJBLENBQUNXLFNBQVM7UUFDN0QsWUFBWSxJQUFJUCw0Q0FBWUEsQ0FBQ08sU0FBUyxVQUFVLENBQUNDLE9BQU8sS0FBSyxDQUFDLFVBQVU7UUFDeEUsVUFBVTtZQUFDQztTQUFXO0lBQ3ZCO0lBQ0EsSUFBTUcsUUFBUSxJQUFJZCw4Q0FBY0EsQ0FBQ1M7SUFDakNLLE1BQU0sT0FBTyxDQUFDLFdBQVcsQ0FBQyxPQUFPLEdBQUcsQ0FBQyxNQUFNLFFBQVEsQ0FBQztJQUNwRCxJQUFNQyxRQUFRLElBQUlmLDhDQUFjQSxDQUFDUztJQUNqQ00sTUFBTSxPQUFPLENBQUMsV0FBVyxDQUFDLE1BQU0sR0FBRyxDQUFDLEdBQUcsUUFBUSxDQUFDO0lBQ2hETixRQUFRLEdBQUcsQ0FDVkksWUFDQSxJQUFJWiwrQ0FBZUEsQ0FBQ1EsU0FBUztRQUM1QixPQUFPTCxxREFBcUI7UUFDNUIsVUFBVTtZQUFDVTtZQUFPQztTQUFNO0lBQ3pCLElBQ0EsSUFBSWhCLCtDQUFlQSxDQUFDLFNBQUNpQjtRQUNwQixJQUFNQyxNQUFNdEIsaURBQWFBLENBQUNxQixPQUFPLEtBQUssR0FBRztRQUN6QyxJQUFJRSxLQUFLO1FBQ1QsSUFBSUQsTUFBTSxHQUFHQyxLQUFLRCxNQUFNO2FBQ25CQyxLQUFLLEtBQU0sS0FBSUQsR0FBRTtRQUN0QixJQUF5QkUsMEJBQUFBLE1BQU0sT0FBTyxDQUFDLFFBQVEsRUFBcENDLEtBQWNELHdCQUFqQixHQUFVRSxLQUFPRix3QkFBVjtRQUNmTCxNQUFNLE9BQU8sQ0FBQyxXQUFXLENBQUNNLElBQUlGLElBQUlHO1FBQ2xDUCxNQUFNLE9BQU8sQ0FBQyxnQkFBZ0IsQ0FBQ0UsTUFBTUEsT0FBTyxJQUFJLENBQUNBLE9BQU87UUFDeEQsSUFBSU0sS0FBSztRQUNULElBQUlMLE1BQU0sR0FBR0ssS0FBS0wsTUFBTTthQUNuQkssS0FBSyxLQUFNLEtBQUlMLEdBQUU7UUFDdEIsSUFBeUJNLDBCQUFBQSxNQUFNLE9BQU8sQ0FBQyxRQUFRLEVBQXBDQyxLQUFjRCx3QkFBakIsR0FBVUUsS0FBT0Ysd0JBQVY7UUFDZlIsTUFBTSxPQUFPLENBQUMsV0FBVyxDQUFDUyxJQUFJRixJQUFJRztRQUNsQ1YsTUFBTSxPQUFPLENBQUMsZ0JBQWdCLENBQUNDLE1BQU1BLE9BQU8sSUFBSSxDQUFDQSxPQUFPO0lBQ3pEO0lBRURQLFFBQVEsSUFBSTtJQUNaLE9BQU87SUFDUCxPQUFPSTtBQUNSO0FBRWUsU0FBU2E7SUFDdkIsbURBQW1EO0lBQ25ELHdEQUF3RDtJQUN4RCx3REFBd0Q7SUFDeEQsd0JBQXdCO0lBQ3hCLGNBQWM7SUFDZCw0QkFBNEI7SUFDNUIsNEJBQTRCO0lBQzVCLFNBQVM7SUFDVCxrQkFBa0I7SUFDbEIsVUFBVTtJQUNWLE9BQU87SUFDUCxxQkFDQyxrREFBQ3JCLGdEQUFJQTtRQUNKc0IsU0FBUyxTQUFUQSxRQUFVbEIsU0FBU0M7WUFDbEJGLEtBQUtDLFNBQVNDO1FBQ2Qsc0NBQXNDO1FBQ3ZDO1FBQ0EsU0FBUztZQUNSLFdBQVc7UUFDWjtRQUNBLFFBQVE7WUFDUCxLQUFLO2dCQUFFLFlBQVlILGdDQUFhQTtZQUFDO1lBQ2pDLE9BQU87Z0JBQUUsWUFBWUQsaUNBQWFBO1lBQUM7UUFDcEM7Ozs7OztBQUdIO0FBRUEsU0FBU3NCO0lBSVIsSUFBTUMsY0FBY25DLHVDQUFZLENBQXNDO0lBQ3RFLElBQUksQ0FBQ21DLFlBQVksT0FBTyxFQUFFQSxZQUFZLE9BQU8sR0FBRztRQUFFLEtBQUs7UUFBTyxLQUFLO0lBQUU7SUFFckUsT0FBTztRQUNOQSxZQUFZLE9BQU87UUFDbkIsU0FBQ0M7bUJBQXVDRCxZQUFZLE9BQU8sR0FBR0M7O0tBQzlEO0FBQ0Y7Ozs7Ozs7Ozs7Ozs7QUMvR0E7O0NBRUMsR0FDZ0Q7QUFDRjtBQUUvQyxJQUFNRSxRQUFRO0lBQUMsc0JBQXFCO0FBQTJqRDtBQUMvbEQsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDUix1REFBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDSyxxREFBUUE7Z0JBQUMsT0FBT0M7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2QwQztBQUNqQjtBQUNhO0FBQ0c7QUFFekM7O0NBRUMsR0FDRCxJQUFNSyxlQUFlO0FBU3JCOzs7O0NBSUMsR0FDYyxTQUFTUCxTQUFTUSxLQUE4QjtRQUE1QkMsUUFBRkQsTUFBRUMsT0FBT0MsT0FBVEYsTUFBU0U7SUFDekMsSUFBTUMsUUFBUUMsY0FBY0w7SUFDNUIsSUFBZ0NNLG1DQUFBQSx5Q0FBYyxDQUFDO2VBQU0sQ0FBQ0MsUUFBUVA7WUFBdkRRLFdBQXlCRixvQkFBZkcsY0FBZUg7SUFDaEMsSUFBZ0NJLG9DQUFBQSx5Q0FBYyxDQUFDLFlBQXhDQyxXQUF5QkQscUJBQWZFLGNBQWVGO0lBQ2hDLElBQU1HLFVBQVVMLFlBQVksQ0FBQ0o7SUFDN0IscUJBQ0Msa0RBQUM7UUFBSSxXQUFZLGNBQTRCLE9BQWZMLHlEQUFjOzswQkFDM0Msa0RBQUM7Z0JBQUksV0FBV0Esd0RBQWE7O29CQUMzQkssdUJBQ0Esa0RBQUNQLHlDQUFVQTt3QkFBQyxTQUFRO3dCQUFXaUIsU0FBUyxTQUFUQTttQ0FBZUwsWUFBWSxDQUFDRDs7a0NBQ3pEQSxXQUFXLGNBQWM7Ozs7OztvQkFHM0JLLHlCQUNBLGtEQUFDaEIseUNBQVVBO3dCQUFDLFNBQVE7d0JBQVdpQixTQUFTLFNBQVRBO21DQUFlRixZQUFZLENBQUNEOztrQ0FDekRBLFdBQVcsc0JBQXNCOzs7Ozs7Ozs7Ozs7WUFJcENFLHlCQUFXLGtEQUFDZix1Q0FBVUE7Z0JBQUMsVUFBUztnQkFBTSxPQUFPYSxXQUFXUixPQUFPRDs7Ozs7Ozs7Ozs7O0FBR25FO0FBRUEsU0FBU0ssUUFBUVEsS0FBYTtJQUM3QixPQUFPLE9BQU9DLFdBQVcsZUFBZUEsT0FBTyxVQUFVLENBQUNELE9BQU8sT0FBTztBQUN6RTtBQUVBLFNBQVNWLGNBQWNVLEtBQWE7SUFDbkMsT0FBTzNELHFEQUEwQixDQUNoQyxTQUFDNkQ7UUFDQSxJQUFNQyxRQUFRRixPQUFPLFVBQVUsQ0FBQ0Q7UUFDaENHLE1BQU0sZ0JBQWdCLENBQUMsVUFBVUQ7UUFDakMsT0FBTzttQkFBTUMsTUFBTSxtQkFBbUIsQ0FBQyxVQUFVRDs7SUFDbEQsR0FDQTtlQUFNVixRQUFRUTs7QUFFaEI7Ozs7Ozs7Ozs7QUMzRG9DOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNBbkI7Ozs7Ozs7Ozs7Ozs7OEJBRWQ7Ozs7Ozs7Ozs7Ozs7MEJBRUg7Ozs7Ozs7OzBCQUdBOzs7Ozs7OzswQkFJQTs7Ozs7Ozs7MEJBR0E7Ozs7Ozs7OzBCQUdHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDakJIO0FBQ0EsWUFBWSxlQUFlO0FBQzNCLFlBQVksb0NBQW9DO0FBQ2hEOztBQUVBO0FBQ0E7QUFDQTtBQUNBLFdBQVcseUJBQXlCO0FBQ3BDO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyw4QkFBOEI7QUFDNUM7QUFDQSxjQUFjLDhEQUE4RDtBQUM1RTtBQUNBLGNBQWMsNEJBQTRCO0FBQzFDO0FBQ0E7O0FBRXlCOztBQUV6QixXQUFXLHlCQUF5QjtBQUNwQzs7QUFFQSxtQkFBbUIsb0NBQW1COztBQUV0QztBQUNBO0FBQ0E7QUFDQSxXQUFXLDhEQUE4RDtBQUN6RTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ087QUFDUCw0QkFBNEIsaUNBQWdCOztBQUU1QztBQUNBLFNBQVMsOEJBQWE7QUFDdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxjQUFjO0FBQ2QsS0FBSztBQUNMO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxXQUFXLGlCQUFpQjtBQUM1QjtBQUNBLGFBQWE7QUFDYjtBQUNBLGVBQWU7QUFDZjtBQUNPO0FBQ1AsYUFBYSx5QkFBeUI7QUFDdEM7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBOztBQUVBLFNBQVMsb0NBQW1CO0FBQzVCO0FBQ0EsS0FBSyxxQkFBcUI7QUFDMUI7QUFDQTtBQUNBIn0=