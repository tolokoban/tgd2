"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_animation_chain_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-fc3d35"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
58357(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);



function init(ctx) {
    // #begin
    ctx.camera.transfo.distance = 10;
    var cube = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(ctx, {
        transfo: {
            position: [
                -1,
                -1,
                0
            ]
        }
    });
    ctx.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(ctx, {
        color: [
            0.4,
            0.2,
            0,
            1
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(ctx, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.lessOrEqual,
        children: [
            cube,
            new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(ctx, {
                material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
                    color: [
                        0.5,
                        0.5,
                        0.5,
                        1
                    ]
                }),
                transfo: {
                    position: [
                        0,
                        0,
                        -0.1
                    ]
                }
            })
        ]
    }));
    var anim1 = {
        duration: 1,
        easingFunction: _tolokoban_tgd__rspack_import_1.tgdEasingFunctionInOutCubic,
        action: function action(t) {
            cube.transfo.setPosition(-1, t * 2 - 1, 0);
        }
    };
    var anim2 = {
        duration: 1,
        easingFunction: _tolokoban_tgd__rspack_import_1.tgdEasingFunctionInOutCubic,
        action: function action(t) {
            cube.transfo.setPosition(t * 2 - 1, 1, 0);
        }
    };
    var anim3 = {
        duration: 1,
        easingFunction: _tolokoban_tgd__rspack_import_1.tgdEasingFunctionInOutCubic,
        action: function action(t) {
            cube.transfo.setPosition(+1, 1 - t * 2, 0);
        }
    };
    var anim4 = {
        duration: 1,
        easingFunction: _tolokoban_tgd__rspack_import_1.tgdEasingFunctionInOutCubic,
        action: function action(t) {
            cube.transfo.setPosition(1 - t * 2, -1, 0);
        }
    };
    ctx.animSchedule((0,_tolokoban_tgd__rspack_import_1.tgdAnimChain)([
        anim1,
        anim2,
        anim3,
        anim4
    ], {
        repeat: Infinity
    }));
    ctx.animSchedule((0,_tolokoban_tgd__rspack_import_1.tgdAnimChain)([
        {
            duration: 0.5,
            action: function action(t) {
                cube.transfo.setScale(1 - t * 0.5);
            }
        },
        {
            duration: 0.5,
            action: function action(t) {
                cube.transfo.setScale(1 - (1 - t) * 0.5);
            }
        }
    ], {
        repeat: Infinity
    }));
    ctx.paint();
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/_/chain.demo.tsx",
        lineNumber: 90,
        columnNumber: 9
    }, this);
}


},
21695(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _chain_demo__rspack_import_2 = __webpack_require__(58357);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tctx.camera.transfo.distance = 10;\n\tconst cube = new TgdPainterMesh(ctx, { transfo: { position: [-1, -1, 0] } });\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, { color: [0.4, 0.2, 0, 1] }),\n\t\tnew TgdPainterState(ctx, {\n\t\t\tdepth: webglPresetDepth.lessOrEqual,\n\t\t\tchildren: [\n\t\t\t\tcube,\n\t\t\t\tnew TgdPainterMesh(ctx, {\n\t\t\t\t\tmaterial: new TgdMaterialFlat({\n\t\t\t\t\t\tcolor: [0.5, 0.5, 0.5, 1],\n\t\t\t\t\t}),\n\t\t\t\t\ttransfo: { position: [0, 0, -0.1] },\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t);\n\tconst anim1: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(-1, t * 2 - 1, 0);\n\t\t},\n\t};\n\tconst anim2: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(t * 2 - 1, 1, 0);\n\t\t},\n\t};\n\tconst anim3: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(+1, 1 - t * 2, 0);\n\t\t},\n\t};\n\tconst anim4: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(1 - t * 2, -1, 0);\n\t\t},\n\t};\n\tctx.animSchedule(\n\t\ttgdAnimChain([anim1, anim2, anim3, anim4], {\n\t\t\trepeat: Infinity,\n\t\t}),\n\t);\n\tctx.animSchedule(\n\t\ttgdAnimChain(\n\t\t\t[\n\t\t\t\t{\n\t\t\t\t\tduration: 0.5,\n\t\t\t\t\taction(t) {\n\t\t\t\t\t\tcube.transfo.setScale(1 - t * 0.5);\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\tduration: 0.5,\n\t\t\t\t\taction(t) {\n\t\t\t\t\t\tcube.transfo.setScale(1 - (1 - t) * 0.5);\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t],\n\t\t\t{ repeat: Infinity },\n\t\t),\n\t);\n\tctx.paint();"
};
var FULL = "import {\n\ttype TgdAnimation,\n\ttgdAnimChain,\n\ttype TgdContext,\n\ttgdEasingFunctionInOutCubic,\n\tTgdMaterialFlat,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(ctx: TgdContext) {\n\tctx.camera.transfo.distance = 10;\n\tconst cube = new TgdPainterMesh(ctx, { transfo: { position: [-1, -1, 0] } });\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, { color: [0.4, 0.2, 0, 1] }),\n\t\tnew TgdPainterState(ctx, {\n\t\t\tdepth: webglPresetDepth.lessOrEqual,\n\t\t\tchildren: [\n\t\t\t\tcube,\n\t\t\t\tnew TgdPainterMesh(ctx, {\n\t\t\t\t\tmaterial: new TgdMaterialFlat({\n\t\t\t\t\t\tcolor: [0.5, 0.5, 0.5, 1],\n\t\t\t\t\t}),\n\t\t\t\t\ttransfo: { position: [0, 0, -0.1] },\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t);\n\tconst anim1: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(-1, t * 2 - 1, 0);\n\t\t},\n\t};\n\tconst anim2: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(t * 2 - 1, 1, 0);\n\t\t},\n\t};\n\tconst anim3: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(+1, 1 - t * 2, 0);\n\t\t},\n\t};\n\tconst anim4: TgdAnimation = {\n\t\tduration: 1,\n\t\teasingFunction: tgdEasingFunctionInOutCubic,\n\t\taction(t) {\n\t\t\tcube.transfo.setPosition(1 - t * 2, -1, 0);\n\t\t},\n\t};\n\tctx.animSchedule(\n\t\ttgdAnimChain([anim1, anim2, anim3, anim4], {\n\t\t\trepeat: Infinity,\n\t\t}),\n\t);\n\tctx.animSchedule(\n\t\ttgdAnimChain(\n\t\t\t[\n\t\t\t\t{\n\t\t\t\t\tduration: 0.5,\n\t\t\t\t\taction(t) {\n\t\t\t\t\t\tcube.transfo.setScale(1 - t * 0.5);\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\tduration: 0.5,\n\t\t\t\t\taction(t) {\n\t\t\t\t\t\tcube.transfo.setScale(1 - (1 - t) * 0.5);\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t],\n\t\t\t{ repeat: Infinity },\n\t\t),\n\t);\n\tctx.paint();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_chain_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/_/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/_/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/_/index.tsx",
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
32307(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var ___rspack_import_1 = __webpack_require__(21695);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "You can chain animations with this utility:\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/tgdAnimChain.html",
                        children: "tgdAnimChain"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx",
                        lineNumber: 4,
                        columnNumber: 1
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "In this example, we start two chains in parallel: one for the translations, one\nfor the scales."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(___rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/animation/chain/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfYW5pbWF0aW9uX2NoYWluX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy1mYzNkMzUuNjA3NDA3NzA5NmYzYzg3YS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL2FuaW1hdGlvbi9jaGFpbi9fL2NoYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9hbmltYXRpb24vY2hhaW4vXy9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL2FuaW1hdGlvbi9jaGFpbi9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcblx0dHlwZSBUZ2RBbmltYXRpb24sXG5cdHRnZEFuaW1DaGFpbixcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHR0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXG5cdFRnZE1hdGVyaWFsRmxhdCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuZnVuY3Rpb24gaW5pdChjdHg6IFRnZENvbnRleHQpIHtcblx0Ly8gI2JlZ2luXG5cdGN0eC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDEwO1xuXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwgeyB0cmFuc2ZvOiB7IHBvc2l0aW9uOiBbLTEsIC0xLCAwXSB9IH0pO1xuXHRjdHguYWRkKFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY3R4LCB7IGNvbG9yOiBbMC40LCAwLjIsIDAsIDFdIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY3R4LCB7XG5cdFx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzT3JFcXVhbCxcblx0XHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRcdGN1YmUsXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyTWVzaChjdHgsIHtcblx0XHRcdFx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7XG5cdFx0XHRcdFx0XHRjb2xvcjogWzAuNSwgMC41LCAwLjUsIDFdLFxuXHRcdFx0XHRcdH0pLFxuXHRcdFx0XHRcdHRyYW5zZm86IHsgcG9zaXRpb246IFswLCAwLCAtMC4xXSB9LFxuXHRcdFx0XHR9KSxcblx0XHRcdF0sXG5cdFx0fSksXG5cdCk7XG5cdGNvbnN0IGFuaW0xOiBUZ2RBbmltYXRpb24gPSB7XG5cdFx0ZHVyYXRpb246IDEsXG5cdFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcblx0XHRhY3Rpb24odCkge1xuXHRcdFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKC0xLCB0ICogMiAtIDEsIDApO1xuXHRcdH0sXG5cdH07XG5cdGNvbnN0IGFuaW0yOiBUZ2RBbmltYXRpb24gPSB7XG5cdFx0ZHVyYXRpb246IDEsXG5cdFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcblx0XHRhY3Rpb24odCkge1xuXHRcdFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKHQgKiAyIC0gMSwgMSwgMCk7XG5cdFx0fSxcblx0fTtcblx0Y29uc3QgYW5pbTM6IFRnZEFuaW1hdGlvbiA9IHtcblx0XHRkdXJhdGlvbjogMSxcblx0XHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxuXHRcdGFjdGlvbih0KSB7XG5cdFx0XHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oKzEsIDEgLSB0ICogMiwgMCk7XG5cdFx0fSxcblx0fTtcblx0Y29uc3QgYW5pbTQ6IFRnZEFuaW1hdGlvbiA9IHtcblx0XHRkdXJhdGlvbjogMSxcblx0XHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxuXHRcdGFjdGlvbih0KSB7XG5cdFx0XHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oMSAtIHQgKiAyLCAtMSwgMCk7XG5cdFx0fSxcblx0fTtcblx0Y3R4LmFuaW1TY2hlZHVsZShcblx0XHR0Z2RBbmltQ2hhaW4oW2FuaW0xLCBhbmltMiwgYW5pbTMsIGFuaW00XSwge1xuXHRcdFx0cmVwZWF0OiBJbmZpbml0eSxcblx0XHR9KSxcblx0KTtcblx0Y3R4LmFuaW1TY2hlZHVsZShcblx0XHR0Z2RBbmltQ2hhaW4oXG5cdFx0XHRbXG5cdFx0XHRcdHtcblx0XHRcdFx0XHRkdXJhdGlvbjogMC41LFxuXHRcdFx0XHRcdGFjdGlvbih0KSB7XG5cdFx0XHRcdFx0XHRjdWJlLnRyYW5zZm8uc2V0U2NhbGUoMSAtIHQgKiAwLjUpO1xuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdH0sXG5cdFx0XHRcdHtcblx0XHRcdFx0XHRkdXJhdGlvbjogMC41LFxuXHRcdFx0XHRcdGFjdGlvbih0KSB7XG5cdFx0XHRcdFx0XHRjdWJlLnRyYW5zZm8uc2V0U2NhbGUoMSAtICgxIC0gdCkgKiAwLjUpO1xuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdH0sXG5cdFx0XHRdLFxuXHRcdFx0eyByZXBlYXQ6IEluZmluaXR5IH0sXG5cdFx0KSxcblx0KTtcblx0Y3R4LnBhaW50KCk7XG5cdC8vICNlbmRcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IC8+O1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vY2hhaW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJcXHRjdHguY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAxMDtcXG5cXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwgeyB0cmFuc2ZvOiB7IHBvc2l0aW9uOiBbLTEsIC0xLCAwXSB9IH0pO1xcblxcdGN0eC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLjQsIDAuMiwgMCwgMV0gfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjdHgsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzT3JFcXVhbCxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdGN1YmUsXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwge1xcblxcdFxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogWzAuNSwgMC41LCAwLjUsIDFdLFxcblxcdFxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb246IFswLCAwLCAtMC4xXSB9LFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb25zdCBhbmltMTogVGdkQW5pbWF0aW9uID0ge1xcblxcdFxcdGR1cmF0aW9uOiAxLFxcblxcdFxcdGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXFxuXFx0XFx0YWN0aW9uKHQpIHtcXG5cXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oLTEsIHQgKiAyIC0gMSwgMCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcblxcdGNvbnN0IGFuaW0yOiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbih0ICogMiAtIDEsIDEsIDApO1xcblxcdFxcdH0sXFxuXFx0fTtcXG5cXHRjb25zdCBhbmltMzogVGdkQW5pbWF0aW9uID0ge1xcblxcdFxcdGR1cmF0aW9uOiAxLFxcblxcdFxcdGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXFxuXFx0XFx0YWN0aW9uKHQpIHtcXG5cXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oKzEsIDEgLSB0ICogMiwgMCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcblxcdGNvbnN0IGFuaW00OiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigxIC0gdCAqIDIsIC0xLCAwKTtcXG5cXHRcXHR9LFxcblxcdH07XFxuXFx0Y3R4LmFuaW1TY2hlZHVsZShcXG5cXHRcXHR0Z2RBbmltQ2hhaW4oW2FuaW0xLCBhbmltMiwgYW5pbTMsIGFuaW00XSwge1xcblxcdFxcdFxcdHJlcGVhdDogSW5maW5pdHksXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjdHguYW5pbVNjaGVkdWxlKFxcblxcdFxcdHRnZEFuaW1DaGFpbihcXG5cXHRcXHRcXHRbXFxuXFx0XFx0XFx0XFx0e1xcblxcdFxcdFxcdFxcdFxcdGR1cmF0aW9uOiAwLjUsXFxuXFx0XFx0XFx0XFx0XFx0YWN0aW9uKHQpIHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0U2NhbGUoMSAtIHQgKiAwLjUpO1xcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR7XFxuXFx0XFx0XFx0XFx0XFx0ZHVyYXRpb246IDAuNSxcXG5cXHRcXHRcXHRcXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdFxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRTY2FsZSgxIC0gKDEgLSB0KSAqIDAuNSk7XFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0eyByZXBlYXQ6IEluZmluaXR5IH0sXFxuXFx0XFx0KSxcXG5cXHQpO1xcblxcdGN0eC5wYWludCgpO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIFRnZEFuaW1hdGlvbixcXG5cXHR0Z2RBbmltQ2hhaW4sXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRUZ2RNYXRlcmlhbEZsYXQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCBWaWV3IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjdHg6IFRnZENvbnRleHQpIHtcXG5cXHRjdHguY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAxMDtcXG5cXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwgeyB0cmFuc2ZvOiB7IHBvc2l0aW9uOiBbLTEsIC0xLCAwXSB9IH0pO1xcblxcdGN0eC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLjQsIDAuMiwgMCwgMV0gfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjdHgsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzT3JFcXVhbCxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdGN1YmUsXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwge1xcblxcdFxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcjogWzAuNSwgMC41LCAwLjUsIDFdLFxcblxcdFxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb246IFswLCAwLCAtMC4xXSB9LFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb25zdCBhbmltMTogVGdkQW5pbWF0aW9uID0ge1xcblxcdFxcdGR1cmF0aW9uOiAxLFxcblxcdFxcdGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXFxuXFx0XFx0YWN0aW9uKHQpIHtcXG5cXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oLTEsIHQgKiAyIC0gMSwgMCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcblxcdGNvbnN0IGFuaW0yOiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbih0ICogMiAtIDEsIDEsIDApO1xcblxcdFxcdH0sXFxuXFx0fTtcXG5cXHRjb25zdCBhbmltMzogVGdkQW5pbWF0aW9uID0ge1xcblxcdFxcdGR1cmF0aW9uOiAxLFxcblxcdFxcdGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXFxuXFx0XFx0YWN0aW9uKHQpIHtcXG5cXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oKzEsIDEgLSB0ICogMiwgMCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcblxcdGNvbnN0IGFuaW00OiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigxIC0gdCAqIDIsIC0xLCAwKTtcXG5cXHRcXHR9LFxcblxcdH07XFxuXFx0Y3R4LmFuaW1TY2hlZHVsZShcXG5cXHRcXHR0Z2RBbmltQ2hhaW4oW2FuaW0xLCBhbmltMiwgYW5pbTMsIGFuaW00XSwge1xcblxcdFxcdFxcdHJlcGVhdDogSW5maW5pdHksXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjdHguYW5pbVNjaGVkdWxlKFxcblxcdFxcdHRnZEFuaW1DaGFpbihcXG5cXHRcXHRcXHRbXFxuXFx0XFx0XFx0XFx0e1xcblxcdFxcdFxcdFxcdFxcdGR1cmF0aW9uOiAwLjUsXFxuXFx0XFx0XFx0XFx0XFx0YWN0aW9uKHQpIHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjdWJlLnRyYW5zZm8uc2V0U2NhbGUoMSAtIHQgKiAwLjUpO1xcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR7XFxuXFx0XFx0XFx0XFx0XFx0ZHVyYXRpb246IDAuNSxcXG5cXHRcXHRcXHRcXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdFxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRTY2FsZSgxIC0gKDEgLSB0KSAqIDAuNSk7XFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0eyByZXBlYXQ6IEluZmluaXR5IH0sXFxuXFx0XFx0KSxcXG5cXHQpO1xcblxcdGN0eC5wYWludCgpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSAvPjtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJ0Z2RBbmltQ2hhaW4iLCJ0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMiLCJUZ2RNYXRlcmlhbEZsYXQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiaW5pdCIsImN0eCIsImN1YmUiLCJhbmltMSIsImFjdGlvbiIsInQiLCJhbmltMiIsImFuaW0zIiwiYW5pbTQiLCJJbmZpbml0eSIsIkRlbW8iLCJEZW1vQ29kZSIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7OztBQ1MxSTtBQUNpQjtBQUV6QyxTQUFTUSxLQUFLQyxHQUFlO0lBQzVCLFNBQVM7SUFDVEEsSUFBSSxNQUFNLENBQUMsT0FBTyxDQUFDLFFBQVEsR0FBRztJQUM5QixJQUFNQyxPQUFPLElBQUlOLDhDQUFjQSxDQUFDSyxLQUFLO1FBQUUsU0FBUztZQUFFLFVBQVU7Z0JBQUMsQ0FBQztnQkFBRyxDQUFDO2dCQUFHO2FBQUU7UUFBQztJQUFFO0lBQzFFQSxJQUFJLEdBQUcsQ0FDTixJQUFJTiwrQ0FBZUEsQ0FBQ00sS0FBSztRQUFFLE9BQU87WUFBQztZQUFLO1lBQUs7WUFBRztTQUFFO0lBQUMsSUFDbkQsSUFBSUosK0NBQWVBLENBQUNJLEtBQUs7UUFDeEIsT0FBT0gsNERBQTRCO1FBQ25DLFVBQVU7WUFDVEk7WUFDQSxJQUFJTiw4Q0FBY0EsQ0FBQ0ssS0FBSztnQkFDdkIsVUFBVSxJQUFJUCwrQ0FBZUEsQ0FBQztvQkFDN0IsT0FBTzt3QkFBQzt3QkFBSzt3QkFBSzt3QkFBSztxQkFBRTtnQkFDMUI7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