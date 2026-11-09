"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_node_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-s-4b95e8"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
58621(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/wood.8b5989676a3d8a15.webp";

},
90863(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _node_demo__rspack_import_2 = __webpack_require__(67304);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tctx.camera.transfo.setPosition(0, -5, 0).distance = 30;\n\tnew TgdControllerCameraOrbit(ctx);\n\tconst createBox = () =>\n\t\tnew TgdPainterNode({\n\t\t\ttransfo: {\n\t\t\t\tposition: [0, -1, 0],\n\t\t\t},\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterNode({\n\t\t\t\t\ttransfo: {\n\t\t\t\t\t\tposition: [0, -0.5, -0.5],\n\t\t\t\t\t},\n\t\t\t\t\tchildren: [\n\t\t\t\t\t\tnew TgdPainterMesh(ctx, {\n\t\t\t\t\t\t\tgeometry: new TgdGeometryBox(),\n\t\t\t\t\t\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\t\t\t\t\t\tcolor: new TgdTexture2D(ctx).loadBitmap(WoodURL, {\n\t\t\t\t\t\t\t\t\tgenerateMipmap: true,\n\t\t\t\t\t\t\t\t}),\n\t\t\t\t\t\t\t}),\n\t\t\t\t\t\t}),\n\t\t\t\t\t],\n\t\t\t\t}),\n\t\t\t],\n\t\t});\n\tlet root = createBox();\n\tconst boxes: TgdPainterNode[] = [root];\n\tfor (let i = 0; i < 31; i++) {\n\t\tconst box = createBox();\n\t\tboxes.push(box);\n\t\tbox.add(root);\n\t\troot = box;\n\t}\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, { color: [0.2, 0.1, 0, 1], depth: 1 }),\n\t\tnew TgdPainterState(ctx, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [root],\n\t\t}),\n\t\tnew TgdPainterLogic((time, delay) => {\n\t\t\tfor (const box of boxes) {\n\t\t\t\tbox.transfo.orientation.reset();\n\t\t\t\tconst s = 0.95;\n\t\t\t\tbox.transfo.setScale(s, s, s);\n\t\t\t\tbox.transfo.orbitAroundX(\n\t\t\t\t\t(Math.abs(Math.sin(time)) * Math.PI * 2) / boxes.length,\n\t\t\t\t);\n\t\t\t\tbox.transfo.orbitAroundY(\n\t\t\t\t\t(Math.sin(time * 1.1287) *\n\t\t\t\t\t\tMath.PI *\n\t\t\t\t\t\t3 *\n\t\t\t\t\t\t(1 + Math.cos(time * 0.37243))) /\n\t\t\t\t\t\tboxes.length,\n\t\t\t\t);\n\t\t\t}\n\t\t\troot.transfo.orbitAroundY(time * 0.5);\n\t\t}),\n\t);\n\tctx.play();"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdGeometryBox,\n\tTgdMaterialDiffuse,\n\tTgdMaterialNormals,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterNode,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\nimport WoodURL from \"./wood.webp\";\n\nfunction init(ctx: TgdContext) {\n\tctx.camera.transfo.setPosition(0, -5, 0).distance = 30;\n\tnew TgdControllerCameraOrbit(ctx);\n\tconst createBox = () =>\n\t\tnew TgdPainterNode({\n\t\t\ttransfo: {\n\t\t\t\tposition: [0, -1, 0],\n\t\t\t},\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterNode({\n\t\t\t\t\ttransfo: {\n\t\t\t\t\t\tposition: [0, -0.5, -0.5],\n\t\t\t\t\t},\n\t\t\t\t\tchildren: [\n\t\t\t\t\t\tnew TgdPainterMesh(ctx, {\n\t\t\t\t\t\t\tgeometry: new TgdGeometryBox(),\n\t\t\t\t\t\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\t\t\t\t\t\tcolor: new TgdTexture2D(ctx).loadBitmap(WoodURL, {\n\t\t\t\t\t\t\t\t\tgenerateMipmap: true,\n\t\t\t\t\t\t\t\t}),\n\t\t\t\t\t\t\t}),\n\t\t\t\t\t\t}),\n\t\t\t\t\t],\n\t\t\t\t}),\n\t\t\t],\n\t\t});\n\tlet root = createBox();\n\tconst boxes: TgdPainterNode[] = [root];\n\tfor (let i = 0; i < 31; i++) {\n\t\tconst box = createBox();\n\t\tboxes.push(box);\n\t\tbox.add(root);\n\t\troot = box;\n\t}\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, { color: [0.2, 0.1, 0, 1], depth: 1 }),\n\t\tnew TgdPainterState(ctx, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [root],\n\t\t}),\n\t\tnew TgdPainterLogic((time, delay) => {\n\t\t\tfor (const box of boxes) {\n\t\t\t\tbox.transfo.orientation.reset();\n\t\t\t\tconst s = 0.95;\n\t\t\t\tbox.transfo.setScale(s, s, s);\n\t\t\t\tbox.transfo.orbitAroundX(\n\t\t\t\t\t(Math.abs(Math.sin(time)) * Math.PI * 2) / boxes.length,\n\t\t\t\t);\n\t\t\t\tbox.transfo.orbitAroundY(\n\t\t\t\t\t(Math.sin(time * 1.1287) *\n\t\t\t\t\t\tMath.PI *\n\t\t\t\t\t\t3 *\n\t\t\t\t\t\t(1 + Math.cos(time * 0.37243))) /\n\t\t\t\t\t\tboxes.length,\n\t\t\t\t);\n\t\t\t}\n\t\t\troot.transfo.orbitAroundY(time * 0.5);\n\t\t}),\n\t);\n\tctx.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_node_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/_/node.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/_/node.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/_/node.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
67304(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _wood_webp__rspack_import_3 = __webpack_require__(58621);




function init(ctx) {
    // #begin
    ctx.camera.transfo.setPosition(0, -5, 0).distance = 30;
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(ctx);
    var createBox = function createBox() {
        return new _tolokoban_tgd__rspack_import_1.TgdPainterNode({
            transfo: {
                position: [
                    0,
                    -1,
                    0
                ]
            },
            children: [
                new _tolokoban_tgd__rspack_import_1.TgdPainterNode({
                    transfo: {
                        position: [
                            0,
                            -0.5,
                            -0.5
                        ]
                    },
                    children: [
                        new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(ctx, {
                            geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox(),
                            material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
                                color: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(ctx).loadBitmap(_wood_webp__rspack_import_3, {
                                    generateMipmap: true
                                })
                            })
                        })
                    ]
                })
            ]
        });
    };
    var root = createBox();
    var boxes = [
        root
    ];
    for(var i = 0; i < 31; i++){
        var box = createBox();
        boxes.push(box);
        box.add(root);
        root = box;
    }
    ctx.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(ctx, {
        color: [
            0.2,
            0.1,
            0,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(ctx, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            root
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time, delay) {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = boxes[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var box = _step.value;
                box.transfo.orientation.reset();
                var s = 0.95;
                box.transfo.setScale(s, s, s);
                box.transfo.orbitAroundX(Math.abs(Math.sin(time)) * Math.PI * 2 / boxes.length);
                box.transfo.orbitAroundY(Math.sin(time * 1.1287) * Math.PI * 3 * (1 + Math.cos(time * 0.37243)) / boxes.length);
            }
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
        root.transfo.orbitAroundY(time * 0.5);
    }));
    ctx.play();
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/_/node.demo/node.demo.tsx",
        lineNumber: 83,
        columnNumber: 9
    }, this);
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
5395(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _node_demo__rspack_import_1 = __webpack_require__(90863);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterNode.html",
                    children: "TgdPainterNode"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "All objects implementing ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdInterfaceTransformable"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 5,
                        columnNumber: 26
                    }, this),
                    " have a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "transfo"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 5,
                        columnNumber: 61
                    }, this),
                    " attribute\nthat controls its position/orientation/scale in the world coordinate system. If\nyou need an object's transformation to be defined in another object coordinate\nsystem, you just have to wrap it in a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterNode"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 8,
                        columnNumber: 39
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "As long as a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "Transformable"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 10,
                        columnNumber: 14
                    }, this),
                    " is hold by the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "painter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 10,
                        columnNumber: 45
                    }, this),
                    " attribute of a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterNode"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 10,
                        columnNumber: 70
                    }, this),
                    ",\nit will be controlled by the node.\nThat means, you should not use its ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "transfo"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                        lineNumber: 12,
                        columnNumber: 36
                    }, this),
                    " attribute because it will be\noverwritten by the node."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Example"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_node_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
                lineNumber: 17,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/node/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9ub2RlX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jc3Mtcy00Yjk1ZTguMDlkN2ZmZGJiMjU3OWQ5Yy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvbm9kZS9fL25vZGUuZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvbm9kZS9fL25vZGUuZGVtby9ub2RlLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL25vZGUvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL25vZGUuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJcXHRjdHguY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oMCwgLTUsIDApLmRpc3RhbmNlID0gMzA7XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjdHgpO1xcblxcdGNvbnN0IGNyZWF0ZUJveCA9ICgpID0+XFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJOb2RlKHtcXG5cXHRcXHRcXHR0cmFuc2ZvOiB7XFxuXFx0XFx0XFx0XFx0cG9zaXRpb246IFswLCAtMSwgMF0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTm9kZSh7XFxuXFx0XFx0XFx0XFx0XFx0dHJhbnNmbzoge1xcblxcdFxcdFxcdFxcdFxcdFxcdHBvc2l0aW9uOiBbMCwgLTAuNSwgLTAuNV0sXFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaChjdHgsIHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yOiBuZXcgVGdkVGV4dHVyZTJEKGN0eCkubG9hZEJpdG1hcChXb29kVVJMLCB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0Z2VuZXJhdGVNaXBtYXA6IHRydWUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRdLFxcblxcdFxcdH0pO1xcblxcdGxldCByb290ID0gY3JlYXRlQm94KCk7XFxuXFx0Y29uc3QgYm94ZXM6IFRnZFBhaW50ZXJOb2RlW10gPSBbcm9vdF07XFxuXFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzMTsgaSsrKSB7XFxuXFx0XFx0Y29uc3QgYm94ID0gY3JlYXRlQm94KCk7XFxuXFx0XFx0Ym94ZXMucHVzaChib3gpO1xcblxcdFxcdGJveC5hZGQocm9vdCk7XFxuXFx0XFx0cm9vdCA9IGJveDtcXG5cXHR9XFxuXFx0Y3R4LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGN0eCwgeyBjb2xvcjogWzAuMiwgMC4xLCAwLCAxXSwgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjdHgsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbcm9vdF0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSwgZGVsYXkpID0+IHtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IGJveCBvZiBib3hlcykge1xcblxcdFxcdFxcdFxcdGJveC50cmFuc2ZvLm9yaWVudGF0aW9uLnJlc2V0KCk7XFxuXFx0XFx0XFx0XFx0Y29uc3QgcyA9IDAuOTU7XFxuXFx0XFx0XFx0XFx0Ym94LnRyYW5zZm8uc2V0U2NhbGUocywgcywgcyk7XFxuXFx0XFx0XFx0XFx0Ym94LnRyYW5zZm8ub3JiaXRBcm91bmRYKFxcblxcdFxcdFxcdFxcdFxcdChNYXRoLmFicyhNYXRoLnNpbih0aW1lKSkgKiBNYXRoLlBJICogMikgLyBib3hlcy5sZW5ndGgsXFxuXFx0XFx0XFx0XFx0KTtcXG5cXHRcXHRcXHRcXHRib3gudHJhbnNmby5vcmJpdEFyb3VuZFkoXFxuXFx0XFx0XFx0XFx0XFx0KE1hdGguc2luKHRpbWUgKiAxLjEyODcpICpcXG5cXHRcXHRcXHRcXHRcXHRcXHRNYXRoLlBJICpcXG5cXHRcXHRcXHRcXHRcXHRcXHQzICpcXG5cXHRcXHRcXHRcXHRcXHRcXHQoMSArIE1hdGguY29zKHRpbWUgKiAwLjM3MjQzKSkpIC9cXG5cXHRcXHRcXHRcXHRcXHRcXHRib3hlcy5sZW5ndGgsXFxuXFx0XFx0XFx0XFx0KTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0cm9vdC50cmFuc2ZvLm9yYml0QXJvdW5kWSh0aW1lICogMC41KTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGN0eC5wbGF5KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkR2VvbWV0cnlCb3gsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZE1hdGVyaWFsTm9ybWFscyxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckxvZ2ljLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJOb2RlLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcbmltcG9ydCBXb29kVVJMIGZyb20gXFxcIi4vd29vZC53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGN0eDogVGdkQ29udGV4dCkge1xcblxcdGN0eC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbigwLCAtNSwgMCkuZGlzdGFuY2UgPSAzMDtcXG5cXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGN0eCk7XFxuXFx0Y29uc3QgY3JlYXRlQm94ID0gKCkgPT5cXG5cXHRcXHRuZXcgVGdkUGFpbnRlck5vZGUoe1xcblxcdFxcdFxcdHRyYW5zZm86IHtcXG5cXHRcXHRcXHRcXHRwb3NpdGlvbjogWzAsIC0xLCAwXSxcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJOb2RlKHtcXG5cXHRcXHRcXHRcXHRcXHR0cmFuc2ZvOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0cG9zaXRpb246IFswLCAtMC41LCAtMC41XSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwge1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RUZXh0dXJlMkQoY3R4KS5sb2FkQml0bWFwKFdvb2RVUkwsIHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRnZW5lcmF0ZU1pcG1hcDogdHJ1ZSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHRdLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSk7XFxuXFx0bGV0IHJvb3QgPSBjcmVhdGVCb3goKTtcXG5cXHRjb25zdCBib3hlczogVGdkUGFpbnRlck5vZGVbXSA9IFtyb290XTtcXG5cXHRmb3IgKGxldCBpID0gMDsgaSA8IDMxOyBpKyspIHtcXG5cXHRcXHRjb25zdCBib3ggPSBjcmVhdGVCb3goKTtcXG5cXHRcXHRib3hlcy5wdXNoKGJveCk7XFxuXFx0XFx0Ym94LmFkZChyb290KTtcXG5cXHRcXHRyb290ID0gYm94O1xcblxcdH1cXG5cXHRjdHguYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY3R4LCB7IGNvbG9yOiBbMC4yLCAwLjEsIDAsIDFdLCBkZXB0aDogMSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtyb290XSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWxheSkgPT4ge1xcblxcdFxcdFxcdGZvciAoY29uc3QgYm94IG9mIGJveGVzKSB7XFxuXFx0XFx0XFx0XFx0Ym94LnRyYW5zZm8ub3JpZW50YXRpb24ucmVzZXQoKTtcXG5cXHRcXHRcXHRcXHRjb25zdCBzID0gMC45NTtcXG5cXHRcXHRcXHRcXHRib3gudHJhbnNmby5zZXRTY2FsZShzLCBzLCBzKTtcXG5cXHRcXHRcXHRcXHRib3gudHJhbnNmby5vcmJpdEFyb3VuZFgoXFxuXFx0XFx0XFx0XFx0XFx0KE1hdGguYWJzKE1hdGguc2luKHRpbWUpKSAqIE1hdGguUEkgKiAyKSAvIGJveGVzLmxlbmd0aCxcXG5cXHRcXHRcXHRcXHQpO1xcblxcdFxcdFxcdFxcdGJveC50cmFuc2ZvLm9yYml0QXJvdW5kWShcXG5cXHRcXHRcXHRcXHRcXHQoTWF0aC5zaW4odGltZSAqIDEuMTI4NykgKlxcblxcdFxcdFxcdFxcdFxcdFxcdE1hdGguUEkgKlxcblxcdFxcdFxcdFxcdFxcdFxcdDMgKlxcblxcdFxcdFxcdFxcdFxcdFxcdCgxICsgTWF0aC5jb3ModGltZSAqIDAuMzcyNDMpKSkgL1xcblxcdFxcdFxcdFxcdFxcdFxcdGJveGVzLmxlbmd0aCxcXG5cXHRcXHRcXHRcXHQpO1xcblxcdFxcdFxcdH1cXG5cXHRcXHRcXHRyb290LnRyYW5zZm8ub3JiaXRBcm91bmRZKHRpbWUgKiAwLjUpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y3R4LnBsYXkoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gLz47XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkR2VvbWV0cnlCb3gsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkTWF0ZXJpYWxOb3JtYWxzLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJMb2dpYyxcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJOb2RlLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5pbXBvcnQgV29vZFVSTCBmcm9tIFwiLi93b29kLndlYnBcIjtcblxuZnVuY3Rpb24gaW5pdChjdHg6IFRnZENvbnRleHQpIHtcblx0Ly8gI2JlZ2luXG5cdGN0eC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbigwLCAtNSwgMCkuZGlzdGFuY2UgPSAzMDtcblx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjdHgpO1xuXHRjb25zdCBjcmVhdGVCb3ggPSAoKSA9PlxuXHRcdG5ldyBUZ2RQYWludGVyTm9kZSh7XG5cdFx0XHR0cmFuc2ZvOiB7XG5cdFx0XHRcdHBvc2l0aW9uOiBbMCwgLTEsIDBdLFxuXHRcdFx0fSxcblx0XHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyTm9kZSh7XG5cdFx0XHRcdFx0dHJhbnNmbzoge1xuXHRcdFx0XHRcdFx0cG9zaXRpb246IFswLCAtMC41LCAtMC41XSxcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRcdFx0XHRuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7XG5cdFx0XHRcdFx0XHRcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcblx0XHRcdFx0XHRcdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuXHRcdFx0XHRcdFx0XHRcdGNvbG9yOiBuZXcgVGdkVGV4dHVyZTJEKGN0eCkubG9hZEJpdG1hcChXb29kVVJMLCB7XG5cdFx0XHRcdFx0XHRcdFx0XHRnZW5lcmF0ZU1pcG1hcDogdHJ1ZSxcblx0XHRcdFx0XHRcdFx0XHR9KSxcblx0XHRcdFx0XHRcdFx0fSksXG5cdFx0XHRcdFx0XHR9KSxcblx0XHRcdFx0XHRdLFxuXHRcdFx0XHR9KSxcblx0XHRcdF0sXG5cdFx0fSk7XG5cdGxldCByb290ID0gY3JlYXRlQm94KCk7XG5cdGNvbnN0IGJveGVzOiBUZ2RQYWludGVyTm9kZVtdID0gW3Jvb3RdO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IDMxOyBpKyspIHtcblx0XHRjb25zdCBib3ggPSBjcmVhdGVCb3goKTtcblx0XHRib3hlcy5wdXNoKGJveCk7XG5cdFx0Ym94LmFkZChyb290KTtcblx0XHRyb290ID0gYm94O1xuXHR9XG5cdGN0eC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLjIsIDAuMSwgMCwgMV0sIGRlcHRoOiAxIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY3R4LCB7XG5cdFx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHRcdFx0Y2hpbGRyZW46IFtyb290XSxcblx0XHR9KSxcblx0XHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWxheSkgPT4ge1xuXHRcdFx0Zm9yIChjb25zdCBib3ggb2YgYm94ZXMpIHtcblx0XHRcdFx0Ym94LnRyYW5zZm8ub3JpZW50YXRpb24ucmVzZXQoKTtcblx0XHRcdFx0Y29uc3QgcyA9IDAuOTU7XG5cdFx0XHRcdGJveC50cmFuc2ZvLnNldFNjYWxlKHMsIHMsIHMpO1xuXHRcdFx0XHRib3gudHJhbnNmby5vcmJpdEFyb3VuZFgoXG5cdFx0XHRcdFx0KE1hdGguYWJzKE1hdGguc2luKHRpbWUpKSAqIE1hdGguUEkgKiAyKSAvIGJveGVzLmxlbmd0aCxcblx0XHRcdFx0KTtcblx0XHRcdFx0Ym94LnRyYW5zZm8ub3JiaXRBcm91bmRZKFxuXHRcdFx0XHRcdChNYXRoLnNpbih0aW1lICogMS4xMjg3KSAqXG5cdFx0XHRcdFx0XHRNYXRoLlBJICpcblx0XHRcdFx0XHRcdDMgKlxuXHRcdFx0XHRcdFx0KDEgKyBNYXRoLmNvcyh0aW1lICogMC4zNzI0MykpKSAvXG5cdFx0XHRcdFx0XHRib3hlcy5sZW5ndGgsXG5cdFx0XHRcdCk7XG5cdFx0XHR9XG5cdFx0XHRyb290LnRyYW5zZm8ub3JiaXRBcm91bmRZKHRpbWUgKiAwLjUpO1xuXHRcdH0pLFxuXHQpO1xuXHRjdHgucGxheSgpO1xuXHQvLyAjZW5kXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSAvPjtcbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkR2VvbWV0cnlCb3giLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTG9naWMiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJOb2RlIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJXb29kVVJMIiwiaW5pdCIsImN0eCIsImNyZWF0ZUJveCIsInJvb3QiLCJib3hlcyIsImkiLCJib3giLCJ0aW1lIiwiZGVsYXkiLCJfaXRlcmF0b3JFcnJvciIsInMiLCJNYXRoIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ25CO0FBRTlCLElBQU1FLFFBQVE7SUFBQyxhQUFZO0FBQXdvRDtBQUNucUQsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7OztBQ0R3QjtBQUNpQjtBQUNQO0FBRWxDLFNBQVNjLEtBQUtDLEdBQWU7SUFDNUIsU0FBUztJQUNUQSxJQUFJLE1BQU0sQ0FBQyxPQUFPLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUSxHQUFHO0lBQ3BELElBQUliLHdEQUF3QkEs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