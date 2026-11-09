"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_tricks_color-mask_2_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-src-f3f011"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
39816(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/background.49be5e8ef07a359b.glb";

},
1916(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/background.94860ce4a0297491.webp";

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
23686(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _tolokoban_tgd__rspack_import_2 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_3 = __webpack_require__(43475);
/* import */ var _background_webp__rspack_import_4 = __webpack_require__(1916);
/* import */ var _background_glb__rspack_import_5 = __webpack_require__(39816);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_6 = __webpack_require__(21278);







function init(context, assets) {
    // #begin
    context.camera = assets.glb.scene.createCameraByName("Camera");
    console.log(context.camera.toCode());
    // new TgdControllerCameraOrbit(context)
    var clear = new _tolokoban_tgd__rspack_import_2.TgdPainterClear(context, {
        depth: 1
    });
    var cube = new _tolokoban_tgd__rspack_import_2.TgdPainterMesh(context);
    cube.transfo.setPosition(11.02, 0, -8.75).setScale(3);
    var background = new _tolokoban_tgd__rspack_import_2.TgdPainterBackground(context, {
        texture: new _tolokoban_tgd__rspack_import_2.TgdTexture2D(context).loadBitmap(_background_webp__rspack_import_4)
    });
    var painter = (0,_tolokoban_tgd__rspack_import_2.tgdMakeMeshGlbPainter)({
        context: context,
        data: assets.glb.scene,
        node: "Building",
        overrideMaterial: function overrideMaterial() {
            return function() {
                return new _tolokoban_tgd__rspack_import_2.TgdMaterialFlat({
                    color: [
                        1,
                        0,
                        1,
                        1
                    ]
                });
            };
        }
    }).painter;
    var mask = new _tolokoban_tgd__rspack_import_2.TgdPainterState(context, {
        color: false,
        cull: _tolokoban_tgd__rspack_import_2.webglPresetCull.back,
        children: [
            painter
        ]
    });
    context.add(clear, background, new _tolokoban_tgd__rspack_import_2.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_2.webglPresetDepth.lessOrEqual,
        children: [
            mask,
            cube
        ]
    }), new _tolokoban_tgd__rspack_import_2.TgdPainterLogic(function(time) {
        var mod = (0,_tolokoban_tgd__rspack_import_2.tgdCalcModulo)(time * 0.1, 0, 2);
        var y = 0;
        if (mod < 1) y = mod * 25;
        else y = 25 * (2 - mod);
        var _cube_transfo_position = cube.transfo.position, x = _cube_transfo_position.x, z = _cube_transfo_position.z;
        cube.transfo.setPosition(x, y, z);
        cube.transfo.setEulerRotation(time, time * 47, -time * 120);
    }));
    context.play();
// #end
}
function Demo() {
    var handleInit = function handleInit(context, assets) {
        init(context, assets);
    };
    var size = 500;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_3["default"], {
        onReady: handleInit,
        width: "".concat(size * 1.7777777777777, "px"),
        height: "".concat(size, "px"),
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_glb__rspack_import_6,
                scene: _background_glb__rspack_import_5
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/_/color-mask.demo/color-mask.demo.tsx",
        lineNumber: 75,
        columnNumber: 3
    }, this);
}


},
54603(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _color_mask_demo__rspack_import_2 = __webpack_require__(23686);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tcontext.camera = assets.glb.scene.createCameraByName(\"Camera\");\n\tconsole.log(context.camera.toCode());\n\t// new TgdControllerCameraOrbit(context)\n\tconst clear = new TgdPainterClear(context, {\n\t\tdepth: 1,\n\t});\n\tconst cube = new TgdPainterMesh(context);\n\tcube.transfo.setPosition(11.02, 0, -8.75).setScale(3);\n\tconst background = new TgdPainterBackground(context, {\n\t\ttexture: new TgdTexture2D(context).loadBitmap(BackgroundURL),\n\t});\n\tconst { painter } = tgdMakeMeshGlbPainter({\n\t\tcontext,\n\t\tdata: assets.glb.scene,\n\t\tnode: \"Building\",\n\t\toverrideMaterial: () => () => new TgdMaterialFlat({ color: [1, 0, 1, 1] }),\n\t});\n\tconst mask = new TgdPainterState(context, {\n\t\tcolor: false,\n\t\tcull: webglPresetCull.back,\n\t\tchildren: [painter],\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tbackground,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.lessOrEqual,\n\t\t\tchildren: [mask, cube],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tconst mod = tgdCalcModulo(time * 0.1, 0, 2);\n\t\t\tlet y = 0;\n\t\t\tif (mod < 1) y = mod * 25;\n\t\t\telse y = 25 * (2 - mod);\n\t\t\tconst { x, z } = cube.transfo.position;\n\t\t\tcube.transfo.setPosition(x, y, z);\n\t\t\tcube.transfo.setEulerRotation(time, time * 47, -time * 120);\n\t\t}),\n\t);\n\tcontext.play();"
};
var FULL = "import React from \"react\";\nimport {\n\ttgdCalcModulo,\n\ttype TgdContext,\n\ttgdMakeMeshGlbPainter,\n\tTgdMaterialFlat,\n\tTgdPainterBackground,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetCull,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport BackgroundURL from \"./background.webp\";\nimport BackgroundGLB from \"./background.glb\";\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera = assets.glb.scene.createCameraByName(\"Camera\");\n\tconsole.log(context.camera.toCode());\n\t// new TgdControllerCameraOrbit(context)\n\tconst clear = new TgdPainterClear(context, {\n\t\tdepth: 1,\n\t});\n\tconst cube = new TgdPainterMesh(context);\n\tcube.transfo.setPosition(11.02, 0, -8.75).setScale(3);\n\tconst background = new TgdPainterBackground(context, {\n\t\ttexture: new TgdTexture2D(context).loadBitmap(BackgroundURL),\n\t});\n\tconst { painter } = tgdMakeMeshGlbPainter({\n\t\tcontext,\n\t\tdata: assets.glb.scene,\n\t\tnode: \"Building\",\n\t\toverrideMaterial: () => () => new TgdMaterialFlat({ color: [1, 0, 1, 1] }),\n\t});\n\tconst mask = new TgdPainterState(context, {\n\t\tcolor: false,\n\t\tcull: webglPresetCull.back,\n\t\tchildren: [painter],\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tbackground,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.lessOrEqual,\n\t\t\tchildren: [mask, cube],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tconst mod = tgdCalcModulo(time * 0.1, 0, 2);\n\t\t\tlet y = 0;\n\t\t\tif (mod < 1) y = mod * 25;\n\t\t\telse y = 25 * (2 - mod);\n\t\t\tconst { x, z } = cube.transfo.position;\n\t\t\tcube.transfo.setPosition(x, y, z);\n\t\t\tcube.transfo.setEulerRotation(time, time * 47, -time * 120);\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\tconst handleInit = (context: TgdContext, assets: Assets) => {\n\t\tinit(context, assets);\n\t};\n\tconst size = 500;\n\n\treturn (\n\t\t<View\n\t\t\tonReady={handleInit}\n\t\t\twidth={`${size * 1.7777777777777}px`}\n\t\t\theight={`${size}px`}\n\t\t\tassets={{\n\t\t\t\tglb: {\n\t\t\t\t\tsuzanne: SuzanneURL,\n\t\t\t\t\tscene: BackgroundGLB,\n\t\t\t\t},\n\t\t\t}}\n\t\t></View>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_color_mask_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/_/color-mask.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/_/color-mask.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/_/color-mask.demo/index.tsx",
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
4497(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _color_mask_demo__rspack_import_1 = __webpack_require__(54603);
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
        h1: "h1"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Color Masking for rich backgrounds"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_color_mask_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/color-mask/2/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfdHJpY2tzX2NvbG9yLW1hc2tfMl9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfY3NzLXNyYy1mM2YwMTEuZjM1YWU2NjU3MDc5ZjM5MS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3RyaWNrcy9jb2xvci1tYXNrLzIvXy9jb2xvci1tYXNrLmRlbW8vY29sb3ItbWFzay5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvdHJpY2tzL2NvbG9yLW1hc2svMi9fL2NvbG9yLW1hc2suZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3RyaWNrcy9jb2xvci1tYXNrLzIvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7XG5cdHRnZENhbGNNb2R1bG8sXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0dGdkTWFrZU1lc2hHbGJQYWludGVyLFxuXHRUZ2RNYXRlcmlhbEZsYXQsXG5cdFRnZFBhaW50ZXJCYWNrZ3JvdW5kLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJMb2dpYyxcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGV4dHVyZTJELFxuXHR3ZWJnbFByZXNldEN1bGwsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IEJhY2tncm91bmRVUkwgZnJvbSBcIi4vYmFja2dyb3VuZC53ZWJwXCI7XG5pbXBvcnQgQmFja2dyb3VuZEdMQiBmcm9tIFwiLi9iYWNrZ3JvdW5kLmdsYlwiO1xuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW5cblx0Y29udGV4dC5jYW1lcmEgPSBhc3NldHMuZ2xiLnNjZW5lLmNyZWF0ZUNhbWVyYUJ5TmFtZShcIkNhbWVyYVwiKTtcblx0Y29uc29sZS5sb2coY29udGV4dC5jYW1lcmEudG9Db2RlKCkpO1xuXHQvLyBuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQpXG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xuXHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oMTEuMDIsIDAsIC04Ljc1KS5zZXRTY2FsZSgzKTtcblx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XG5cdFx0dGV4dHVyZTogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKEJhY2tncm91bmRVUkwpLFxuXHR9KTtcblx0Y29uc3QgeyBwYWludGVyIH0gPSB0Z2RNYWtlTWVzaEdsYlBhaW50ZXIoe1xuXHRcdGNvbnRleHQsXG5cdFx0ZGF0YTogYXNzZXRzLmdsYi5zY2VuZSxcblx0XHRub2RlOiBcIkJ1aWxkaW5nXCIsXG5cdFx0b3ZlcnJpZGVNYXRlcmlhbDogKCkgPT4gKCkgPT4gbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMSwgMCwgMSwgMV0gfSksXG5cdH0pO1xuXHRjb25zdCBtYXNrID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0Y29sb3I6IGZhbHNlLFxuXHRcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxuXHRcdGNoaWxkcmVuOiBbcGFpbnRlcl0sXG5cdH0pO1xuXHRjb250ZXh0LmFkZChcblx0XHRjbGVhcixcblx0XHRiYWNrZ3JvdW5kLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzc09yRXF1YWwsXG5cdFx0XHRjaGlsZHJlbjogW21hc2ssIGN1YmVdLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcblx0XHRcdGNvbnN0IG1vZCA9IHRnZENhbGNNb2R1bG8odGltZSAqIDAuMSwgMCwgMik7XG5cdFx0XHRsZXQgeSA9IDA7XG5cdFx0XHRpZiAobW9kIDwgMSkgeSA9IG1vZCAqIDI1O1xuXHRcdFx0ZWxzZSB5ID0gMjUgKiAoMiAtIG1vZCk7XG5cdFx0XHRjb25zdCB7IHgsIHogfSA9IGN1YmUudHJhbnNmby5wb3NpdGlvbjtcblx0XHRcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbih4LCB5LCB6KTtcblx0XHRcdGN1YmUudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKHRpbWUsIHRpbWUgKiA0NywgLXRpbWUgKiAxMjApO1xuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBsYXkoKTtcblx0Ly8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRjb25zdCBoYW5kbGVJbml0ID0gKGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG5cdFx0aW5pdChjb250ZXh0LCBhc3NldHMpO1xuXHR9O1xuXHRjb25zdCBzaXplID0gNTAwO1xuXG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2hhbmRsZUluaXR9XG5cdFx0XHR3aWR0aD17YCR7c2l6ZSAqIDEuNzc3Nzc3Nzc3Nzc3N31weGB9XG5cdFx0XHRoZWlnaHQ9e2Ake3NpemV9cHhgfVxuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGdsYjoge1xuXHRcdFx0XHRcdHN1emFubmU6IFN1emFubmVVUkwsXG5cdFx0XHRcdFx0c2NlbmU6IEJhY2tncm91bmRHTEIsXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdD48L1ZpZXc+XG5cdCk7XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9jb2xvci1tYXNrLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0Y29udGV4dC5jYW1lcmEgPSBhc3NldHMuZ2xiLnNjZW5lLmNyZWF0ZUNhbWVyYUJ5TmFtZShcXFwiQ2FtZXJhXFxcIik7XFxuXFx0Y29uc29sZS5sb2coY29udGV4dC5jYW1lcmEudG9Db2RlKCkpO1xcblxcdC8vIG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dClcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XFxuXFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKDExLjAyLCAwLCAtOC43NSkuc2V0U2NhbGUoMyk7XFxuXFx0Y29uc3QgYmFja2dyb3VuZCA9IG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZTogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKEJhY2tncm91bmRVUkwpLFxcblxcdH0pO1xcblxcdGNvbnN0IHsgcGFpbnRlciB9ID0gdGdkTWFrZU1lc2hHbGJQYWludGVyKHtcXG5cXHRcXHRjb250ZXh0LFxcblxcdFxcdGRhdGE6IGFzc2V0cy5nbGIuc2NlbmUsXFxuXFx0XFx0bm9kZTogXFxcIkJ1aWxkaW5nXFxcIixcXG5cXHRcXHRvdmVycmlkZU1hdGVyaWFsOiAoKSA9PiAoKSA9PiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFsxLCAwLCAxLCAxXSB9KSxcXG5cXHR9KTtcXG5cXHRjb25zdCBtYXNrID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IGZhbHNlLFxcblxcdFxcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxcblxcdFxcdGNoaWxkcmVuOiBbcGFpbnRlcl0sXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0YmFja2dyb3VuZCxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzT3JFcXVhbCxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW21hc2ssIGN1YmVdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCBtb2QgPSB0Z2RDYWxjTW9kdWxvKHRpbWUgKiAwLjEsIDAsIDIpO1xcblxcdFxcdFxcdGxldCB5ID0gMDtcXG5cXHRcXHRcXHRpZiAobW9kIDwgMSkgeSA9IG1vZCAqIDI1O1xcblxcdFxcdFxcdGVsc2UgeSA9IDI1ICogKDIgLSBtb2QpO1xcblxcdFxcdFxcdGNvbnN0IHsgeCwgeiB9ID0gY3ViZS50cmFuc2ZvLnBvc2l0aW9uO1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbih4LCB5LCB6KTtcXG5cXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbih0aW1lLCB0aW1lICogNDcsIC10aW1lICogMTIwKTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IFJlYWN0IGZyb20gXFxcInJlYWN0XFxcIjtcXG5pbXBvcnQge1xcblxcdHRnZENhbGNNb2R1bG8sXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdHRnZE1ha2VNZXNoR2xiUGFpbnRlcixcXG5cXHRUZ2RNYXRlcmlhbEZsYXQsXFxuXFx0VGdkUGFpbnRlckJhY2tncm91bmQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJMb2dpYyxcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHdlYmdsUHJlc2V0Q3VsbCxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgQmFja2dyb3VuZFVSTCBmcm9tIFxcXCIuL2JhY2tncm91bmQud2VicFxcXCI7XFxuaW1wb3J0IEJhY2tncm91bmRHTEIgZnJvbSBcXFwiLi9iYWNrZ3JvdW5kLmdsYlxcXCI7XFxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLmdsYlxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnRleHQuY2FtZXJhID0gYXNzZXRzLmdsYi5zY2VuZS5jcmVhdGVDYW1lcmFCeU5hbWUoXFxcIkNhbWVyYVxcXCIpO1xcblxcdGNvbnNvbGUubG9nKGNvbnRleHQuY2FtZXJhLnRvQ29kZSgpKTtcXG5cXHQvLyBuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQpXFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xcblxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigxMS4wMiwgMCwgLTguNzUpLnNldFNjYWxlKDMpO1xcblxcdGNvbnN0IGJhY2tncm91bmQgPSBuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmU6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChCYWNrZ3JvdW5kVVJMKSxcXG5cXHR9KTtcXG5cXHRjb25zdCB7IHBhaW50ZXIgfSA9IHRnZE1ha2VNZXNoR2xiUGFpbnRlcih7XFxuXFx0XFx0Y29udGV4dCxcXG5cXHRcXHRkYXRhOiBhc3NldHMuZ2xiLnNjZW5lLFxcblxcdFxcdG5vZGU6IFxcXCJCdWlsZGluZ1xcXCIsXFxuXFx0XFx0b3ZlcnJpZGVNYXRlcmlhbDogKCkgPT4gKCkgPT4gbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMSwgMCwgMSwgMV0gfSksXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWFzayA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBmYWxzZSxcXG5cXHRcXHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcXG5cXHRcXHRjaGlsZHJlbjogW3BhaW50ZXJdLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdGJhY2tncm91bmQsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzc09yRXF1YWwsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFttYXNrLCBjdWJlXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgbW9kID0gdGdkQ2FsY01vZHVsbyh0aW1lICogMC4xLCAwLCAyKTtcXG5cXHRcXHRcXHRsZXQgeSA9IDA7XFxuXFx0XFx0XFx0aWYgKG1vZCA8IDEpIHkgPSBtb2QgKiAyNTtcXG5cXHRcXHRcXHRlbHNlIHkgPSAyNSAqICgyIC0gbW9kKTtcXG5cXHRcXHRcXHRjb25zdCB7IHgsIHogfSA9IGN1YmUudHJhbnNmby5wb3NpdGlvbjtcXG5cXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oeCwgeSwgeik7XFxuXFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24odGltZSwgdGltZSAqIDQ3LCAtdGltZSAqIDEyMCk7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRjb25zdCBoYW5kbGVJbml0ID0gKGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuXFx0XFx0aW5pdChjb250ZXh0LCBhc3NldHMpO1xcblxcdH07XFxuXFx0Y29uc3Qgc2l6ZSA9IDUwMDtcXG5cXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aGFuZGxlSW5pdH1cXG5cXHRcXHRcXHR3aWR0aD17YCR7c2l6ZSAqIDEuNzc3Nzc3Nzc3Nzc3N31weGB9XFxuXFx0XFx0XFx0aGVpZ2h0PXtgJHtzaXplfXB4YH1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRnbGI6IHtcXG5cXHRcXHRcXHRcXHRcXHRzdXphbm5lOiBTdXphbm5lVVJMLFxcblxcdFxcdFxcdFxcdFxcdHNjZW5lOiBCYWNrZ3JvdW5kR0xCLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQ+PC9WaWV3PlxcblxcdCk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiUmVhY3QiLCJ0Z2RDYWxjTW9kdWxvIiwidGdkTWFrZU1lc2hHbGJQYWludGVyIiwiVGdkTWF0ZXJpYWxGbGF0IiwiVGdkUGFpbnRlckJhY2tncm91bmQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTG9naWMiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIndlYmdsUHJlc2V0Q3VsbCIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiQmFja2dyb3VuZFVSTCIsIkJhY2tncm91bmRHTEIiLCJTdXphbm5lVVJMIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJjb25zb2xlIiwiY2xlYXIiLCJjdWJlIiwiYmFja2dyb3VuZCIsInBhaW50ZXIiLCJvdmVycmlkZU1hdGVyaWFsIiwibWFzayIsInRpbWUiLCJtb2QiLCJ5IiwiX2N1YmVfdHJhbnNmb19wb3NpdGlvbiIsIngiLCJ6IiwiRGVtbyIsImhhbmRsZUluaXQiLCJzaXplIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEeEk7QUFjRjtBQUVrQztBQUVaO0FBQ0Q7QUFDTTtBQUVuRCxTQUFTZ0IsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztJQUNoRCxTQUFTO0lBQ1RELFFBQVEsTUFBTSxHQUFHQyxPQUFPLEdBQUcsQ0FBQyxLQUFLLENBQUMsa0JBQWtCLENBQUM7SUFDckRDLFFBQVEsR0FBRyxDQUFDRixRQUFRLE1BQU0sQ0FBQyxNQUFNO0lBQ2pDLHdDQUF3QztJQUN4QyxJQUFNRyxRQUFRLElBQUlmLCtDQUFlQSxDQUFDWSxTQUFTO1FBQzFDLE9BQU87SUFDUjtJQUNBLElBQU1JLE9BQU8sSUFBSWQsOENBQWNBLENBQUNVO0lBQ2hDSSxLQUFLLE9BQU8sQ0FBQyxXQUFXLENBQUMsT0FBTyxHQUFHLENBQUMsTUFBTSxRQUFRLENBQUM7SUFDbkQsSUFBTUMsYUFBYSxJQUFJbEIsb0RBQW9CQSxDQUFDYSxTQUFTO1FBQ3BELFNBQVMsSUFBSVIsNENBQVlBLENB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