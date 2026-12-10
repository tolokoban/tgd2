"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_animation_chain_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-fc3d35"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfYW5pbWF0aW9uX2NoYWluX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy1mYzNkMzUuNWE4M2Y2MzYxODU4ZDI1Ni5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvYW5pbWF0aW9uL2NoYWluL18vY2hhaW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL2FuaW1hdGlvbi9jaGFpbi9fL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvYW5pbWF0aW9uL2NoYWluL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCJpbXBvcnQge1xuXHR0eXBlIFRnZEFuaW1hdGlvbixcblx0dGdkQW5pbUNoYWluLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcblx0VGdkTWF0ZXJpYWxGbGF0LFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5mdW5jdGlvbiBpbml0KGN0eDogVGdkQ29udGV4dCkge1xuXHQvLyAjYmVnaW5cblx0Y3R4LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMTA7XG5cdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7IHRyYW5zZm86IHsgcG9zaXRpb246IFstMSwgLTEsIDBdIH0gfSk7XG5cdGN0eC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLjQsIDAuMiwgMCwgMV0gfSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjdHgsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3NPckVxdWFsLFxuXHRcdFx0Y2hpbGRyZW46IFtcblx0XHRcdFx0Y3ViZSxcblx0XHRcdFx0bmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwge1xuXHRcdFx0XHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcblx0XHRcdFx0XHRcdGNvbG9yOiBbMC41LCAwLjUsIDAuNSwgMV0sXG5cdFx0XHRcdFx0fSksXG5cdFx0XHRcdFx0dHJhbnNmbzogeyBwb3NpdGlvbjogWzAsIDAsIC0wLjFdIH0sXG5cdFx0XHRcdH0pLFxuXHRcdFx0XSxcblx0XHR9KSxcblx0KTtcblx0Y29uc3QgYW5pbTE6IFRnZEFuaW1hdGlvbiA9IHtcblx0XHRkdXJhdGlvbjogMSxcblx0XHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxuXHRcdGFjdGlvbih0KSB7XG5cdFx0XHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24oLTEsIHQgKiAyIC0gMSwgMCk7XG5cdFx0fSxcblx0fTtcblx0Y29uc3QgYW5pbTI6IFRnZEFuaW1hdGlvbiA9IHtcblx0XHRkdXJhdGlvbjogMSxcblx0XHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxuXHRcdGFjdGlvbih0KSB7XG5cdFx0XHRjdWJlLnRyYW5zZm8uc2V0UG9zaXRpb24odCAqIDIgLSAxLCAxLCAwKTtcblx0XHR9LFxuXHR9O1xuXHRjb25zdCBhbmltMzogVGdkQW5pbWF0aW9uID0ge1xuXHRcdGR1cmF0aW9uOiAxLFxuXHRcdGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXG5cdFx0YWN0aW9uKHQpIHtcblx0XHRcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigrMSwgMSAtIHQgKiAyLCAwKTtcblx0XHR9LFxuXHR9O1xuXHRjb25zdCBhbmltNDogVGdkQW5pbWF0aW9uID0ge1xuXHRcdGR1cmF0aW9uOiAxLFxuXHRcdGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvbkluT3V0Q3ViaWMsXG5cdFx0YWN0aW9uKHQpIHtcblx0XHRcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigxIC0gdCAqIDIsIC0xLCAwKTtcblx0XHR9LFxuXHR9O1xuXHRjdHguYW5pbVNjaGVkdWxlKFxuXHRcdHRnZEFuaW1DaGFpbihbYW5pbTEsIGFuaW0yLCBhbmltMywgYW5pbTRdLCB7XG5cdFx0XHRyZXBlYXQ6IEluZmluaXR5LFxuXHRcdH0pLFxuXHQpO1xuXHRjdHguYW5pbVNjaGVkdWxlKFxuXHRcdHRnZEFuaW1DaGFpbihcblx0XHRcdFtcblx0XHRcdFx0e1xuXHRcdFx0XHRcdGR1cmF0aW9uOiAwLjUsXG5cdFx0XHRcdFx0YWN0aW9uKHQpIHtcblx0XHRcdFx0XHRcdGN1YmUudHJhbnNmby5zZXRTY2FsZSgxIC0gdCAqIDAuNSk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fSxcblx0XHRcdFx0e1xuXHRcdFx0XHRcdGR1cmF0aW9uOiAwLjUsXG5cdFx0XHRcdFx0YWN0aW9uKHQpIHtcblx0XHRcdFx0XHRcdGN1YmUudHJhbnNmby5zZXRTY2FsZSgxIC0gKDEgLSB0KSAqIDAuNSk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fSxcblx0XHRcdF0sXG5cdFx0XHR7IHJlcGVhdDogSW5maW5pdHkgfSxcblx0XHQpLFxuXHQpO1xuXHRjdHgucGFpbnQoKTtcblx0Ly8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gLz47XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9jaGFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcIlxcdGN0eC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDEwO1xcblxcdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7IHRyYW5zZm86IHsgcG9zaXRpb246IFstMSwgLTEsIDBdIH0gfSk7XFxuXFx0Y3R4LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGN0eCwgeyBjb2xvcjogWzAuNCwgMC4yLCAwLCAxXSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3NPckVxdWFsLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0Y3ViZSxcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7XFxuXFx0XFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoe1xcblxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yOiBbMC41LCAwLjUsIDAuNSwgMV0sXFxuXFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbjogWzAsIDAsIC0wLjFdIH0sXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnN0IGFuaW0xOiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigtMSwgdCAqIDIgLSAxLCAwKTtcXG5cXHRcXHR9LFxcblxcdH07XFxuXFx0Y29uc3QgYW5pbTI6IFRnZEFuaW1hdGlvbiA9IHtcXG5cXHRcXHRkdXJhdGlvbjogMSxcXG5cXHRcXHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxcblxcdFxcdGFjdGlvbih0KSB7XFxuXFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKHQgKiAyIC0gMSwgMSwgMCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcblxcdGNvbnN0IGFuaW0zOiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigrMSwgMSAtIHQgKiAyLCAwKTtcXG5cXHRcXHR9LFxcblxcdH07XFxuXFx0Y29uc3QgYW5pbTQ6IFRnZEFuaW1hdGlvbiA9IHtcXG5cXHRcXHRkdXJhdGlvbjogMSxcXG5cXHRcXHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxcblxcdFxcdGFjdGlvbih0KSB7XFxuXFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKDEgLSB0ICogMiwgLTEsIDApO1xcblxcdFxcdH0sXFxuXFx0fTtcXG5cXHRjdHguYW5pbVNjaGVkdWxlKFxcblxcdFxcdHRnZEFuaW1DaGFpbihbYW5pbTEsIGFuaW0yLCBhbmltMywgYW5pbTRdLCB7XFxuXFx0XFx0XFx0cmVwZWF0OiBJbmZpbml0eSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGN0eC5hbmltU2NoZWR1bGUoXFxuXFx0XFx0dGdkQW5pbUNoYWluKFxcblxcdFxcdFxcdFtcXG5cXHRcXHRcXHRcXHR7XFxuXFx0XFx0XFx0XFx0XFx0ZHVyYXRpb246IDAuNSxcXG5cXHRcXHRcXHRcXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdFxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRTY2FsZSgxIC0gdCAqIDAuNSk7XFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdHtcXG5cXHRcXHRcXHRcXHRcXHRkdXJhdGlvbjogMC41LFxcblxcdFxcdFxcdFxcdFxcdGFjdGlvbih0KSB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldFNjYWxlKDEgLSAoMSAtIHQpICogMC41KTtcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHRcXHR7IHJlcGVhdDogSW5maW5pdHkgfSxcXG5cXHRcXHQpLFxcblxcdCk7XFxuXFx0Y3R4LnBhaW50KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQW5pbWF0aW9uLFxcblxcdHRnZEFuaW1DaGFpbixcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0dGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxcblxcdFRnZE1hdGVyaWFsRmxhdCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGN0eDogVGdkQ29udGV4dCkge1xcblxcdGN0eC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDEwO1xcblxcdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7IHRyYW5zZm86IHsgcG9zaXRpb246IFstMSwgLTEsIDBdIH0gfSk7XFxuXFx0Y3R4LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGN0eCwgeyBjb2xvcjogWzAuNCwgMC4yLCAwLCAxXSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3NPckVxdWFsLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0Y3ViZSxcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7XFxuXFx0XFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoe1xcblxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yOiBbMC41LCAwLjUsIDAuNSwgMV0sXFxuXFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbjogWzAsIDAsIC0wLjFdIH0sXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnN0IGFuaW0xOiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigtMSwgdCAqIDIgLSAxLCAwKTtcXG5cXHRcXHR9LFxcblxcdH07XFxuXFx0Y29uc3QgYW5pbTI6IFRnZEFuaW1hdGlvbiA9IHtcXG5cXHRcXHRkdXJhdGlvbjogMSxcXG5cXHRcXHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxcblxcdFxcdGFjdGlvbih0KSB7XFxuXFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKHQgKiAyIC0gMSwgMSwgMCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcblxcdGNvbnN0IGFuaW0zOiBUZ2RBbmltYXRpb24gPSB7XFxuXFx0XFx0ZHVyYXRpb246IDEsXFxuXFx0XFx0ZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyxcXG5cXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRQb3NpdGlvbigrMSwgMSAtIHQgKiAyLCAwKTtcXG5cXHRcXHR9LFxcblxcdH07XFxuXFx0Y29uc3QgYW5pbTQ6IFRnZEFuaW1hdGlvbiA9IHtcXG5cXHRcXHRkdXJhdGlvbjogMSxcXG5cXHRcXHRlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25Jbk91dEN1YmljLFxcblxcdFxcdGFjdGlvbih0KSB7XFxuXFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldFBvc2l0aW9uKDEgLSB0ICogMiwgLTEsIDApO1xcblxcdFxcdH0sXFxuXFx0fTtcXG5cXHRjdHguYW5pbVNjaGVkdWxlKFxcblxcdFxcdHRnZEFuaW1DaGFpbihbYW5pbTEsIGFuaW0yLCBhbmltMywgYW5pbTRdLCB7XFxuXFx0XFx0XFx0cmVwZWF0OiBJbmZpbml0eSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGN0eC5hbmltU2NoZWR1bGUoXFxuXFx0XFx0dGdkQW5pbUNoYWluKFxcblxcdFxcdFxcdFtcXG5cXHRcXHRcXHRcXHR7XFxuXFx0XFx0XFx0XFx0XFx0ZHVyYXRpb246IDAuNSxcXG5cXHRcXHRcXHRcXHRcXHRhY3Rpb24odCkge1xcblxcdFxcdFxcdFxcdFxcdFxcdGN1YmUudHJhbnNmby5zZXRTY2FsZSgxIC0gdCAqIDAuNSk7XFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdHtcXG5cXHRcXHRcXHRcXHRcXHRkdXJhdGlvbjogMC41LFxcblxcdFxcdFxcdFxcdFxcdGFjdGlvbih0KSB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0Y3ViZS50cmFuc2ZvLnNldFNjYWxlKDEgLSAoMSAtIHQpICogMC41KTtcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHRcXHR7IHJlcGVhdDogSW5maW5pdHkgfSxcXG5cXHRcXHQpLFxcblxcdCk7XFxuXFx0Y3R4LnBhaW50KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IC8+O1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbInRnZEFuaW1DaGFpbiIsInRnZEVhc2luZ0Z1bmN0aW9uSW5PdXRDdWJpYyIsIlRnZE1hdGVyaWFsRmxhdCIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoIiwiVGdkUGFpbnRlclN0YXRlIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJpbml0IiwiY3R4IiwiY3ViZSIsImFuaW0xIiwiYWN0aW9uIiwidCIsImFuaW0yIiwiYW5pbTMiLCJhbmltNCIsIkluZmluaXR5IiwiRGVtbyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7O0FDUzFJO0FBQ2lCO0FBRXpDLFNBQVNRLEtBQUtDLEdBQWU7SUFDNUIsU0FBUztJQUNUQSxJQUFJLE1BQU0sQ0FBQyxPQUFPLENBQUMsUUFBUSxHQUFHO0lBQzlCLElBQU1DLE9BQU8sSUFBSU4sOENBQWNBLENBQUNLLEtBQUs7UUFBRSxTQUFTO1lBQUUsVUFBVTtnQkFBQyxDQUFDO2dCQUFHLENBQUM7Z0JBQUc7YUFBRTtRQUFDO0lBQUU7SUFDMUVBLElBQUksR0FBRyxDQUNOLElBQUlOLCtDQUFlQSxDQUFDTSxLQUFLO1FBQUUsT0FBTztZQUFDO1lBQUs7WUFBSztZQUFHO1NBQUU7SUFBQyxJQUNuRCxJQUFJSiwrQ0FBZUEsQ0FBQ0ksS0FBSztRQUN4QixPQUFPSCw0REFBNEI7UUFDbkMsVUFBVTtZQUNUSTtZQUNBLElBQUlOLDhDQUFjQSxDQUFDSyxLQUFLO2dCQUN2QixVQUFVLElBQUlQLCtDQUFlQSxDQUFDO29CQUM3QixPQUFPO3dCQUFDO3dCQUFLO3dCQUFLO3dCQUFLO3FCQUFFO2dCQUMxQjtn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