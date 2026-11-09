"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_x-ray_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css--6e56b8"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
48522(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/brain.ac181199172af1fc.glb";

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
21935(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _x_ray_demo__rspack_import_2 = __webpack_require__(87533);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst brain = new TgdPainterXRay(context, {\n\t\tcolor: [0.1, 0.2, 1, 1],\n\t\texponent: 1.2,\n\t\tintensity: 4,\n\t\tgeometry: new TgdGeometryGltf({ data: assets.glb.brain }),\n\t});\n\tconst suzanne = new TgdPainterXRay(context, {\n\t\tcolor: [1, 0.333, 0.1, 1],\n\t\texponent: 5,\n\t\tintensity: 20,\n\t\tgeometry: new TgdGeometryGltf({\n\t\t\tdata: assets.glb.suzanne,\n\t\t}),\n\t});\n\tconst state = new TgdPainterState(context, {\n\t\tchildren: [brain, suzanne],\n\t\tdepth: webglPresetDepth.less,\n\t});\n\tcontext.add(clear, state);\n\tcontext.paint();\n\tcontext.camera.transfo.distance = 5;\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 2000,\n\t});"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdGeometryGltf,\n\tTgdPainterXRay,\n\tTgdPainterClear,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport BrainURL from \"@/assets/mesh/brain.glb\";\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst brain = new TgdPainterXRay(context, {\n\t\tcolor: [0.1, 0.2, 1, 1],\n\t\texponent: 1.2,\n\t\tintensity: 4,\n\t\tgeometry: new TgdGeometryGltf({ data: assets.glb.brain }),\n\t});\n\tconst suzanne = new TgdPainterXRay(context, {\n\t\tcolor: [1, 0.333, 0.1, 1],\n\t\texponent: 5,\n\t\tintensity: 20,\n\t\tgeometry: new TgdGeometryGltf({\n\t\t\tdata: assets.glb.suzanne,\n\t\t}),\n\t});\n\tconst state = new TgdPainterState(context, {\n\t\tchildren: [brain, suzanne],\n\t\tdepth: webglPresetDepth.less,\n\t});\n\tcontext.add(clear, state);\n\tcontext.paint();\n\tcontext.camera.transfo.distance = 5;\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 2000,\n\t});\n\treturn (uniforms: Record<string, number>) => {\n\t\tconst exponent1 = uniforms.exponent1 ?? 1.2;\n\t\tconst intensity1 = uniforms.intensity1 ?? 4;\n\t\tbrain.exponent = exponent1;\n\t\tbrain.intensity = intensity1;\n\t\tconst exponent2 = uniforms.exponent2 ?? 5;\n\t\tconst intensity2 = uniforms.intensity2 ?? 20;\n\t\tsuzanne.exponent = exponent2;\n\t\tsuzanne.intensity = intensity2;\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\tglb: {\n\t\t\t\t\tbrain: BrainURL,\n\t\t\t\t\tsuzanne: SuzanneURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\texponent1: {\n\t\t\t\t\tlabel: \"exponent (brain)\",\n\t\t\t\t\tvalue: 1.2,\n\t\t\t\t\tmin: -20,\n\t\t\t\t\tmax: 20,\n\t\t\t\t},\n\t\t\t\tintensity1: {\n\t\t\t\t\tlabel: \"intentity (brain)\",\n\t\t\t\t\tvalue: 4,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 20,\n\t\t\t\t},\n\t\t\t\texponent2: {\n\t\t\t\t\tlabel: \"exponent (monkey)\",\n\t\t\t\t\tvalue: 5,\n\t\t\t\t\tmin: -20,\n\t\t\t\t\tmax: 20,\n\t\t\t\t},\n\t\t\t\tintensity2: {\n\t\t\t\t\tlabel: \"intentity (monkey)\",\n\t\t\t\t\tvalue: 20,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 20,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_x_ray_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/_x-ray/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/_x-ray/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/_x-ray/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
87533(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_mesh_brain_glb__rspack_import_3 = __webpack_require__(48522);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_4 = __webpack_require__(21278);





function init(context, assets) {
    // #begin Initializing WebGL
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0,
            0,
            0,
            1
        ],
        depth: 1
    });
    var brain = new _tolokoban_tgd__rspack_import_1.TgdPainterXRay(context, {
        color: [
            0.1,
            0.2,
            1,
            1
        ],
        exponent: 1.2,
        intensity: 4,
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryGltf({
            data: assets.glb.brain
        })
    });
    var suzanne = new _tolokoban_tgd__rspack_import_1.TgdPainterXRay(context, {
        color: [
            1,
            0.333,
            0.1,
            1
        ],
        exponent: 5,
        intensity: 20,
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryGltf({
            data: assets.glb.suzanne
        })
    });
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        children: [
            brain,
            suzanne
        ],
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less
    });
    context.add(clear, state);
    context.paint();
    context.camera.transfo.distance = 5;
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 2000
    });
    // #end
    return function(uniforms) {
        var _uniforms_exponent1, _uniforms_intensity1, _uniforms_exponent2, _uniforms_intensity2;
        var exponent1 = (_uniforms_exponent1 = uniforms.exponent1) !== null && _uniforms_exponent1 !== void 0 ? _uniforms_exponent1 : 1.2;
        var intensity1 = (_uniforms_intensity1 = uniforms.intensity1) !== null && _uniforms_intensity1 !== void 0 ? _uniforms_intensity1 : 4;
        brain.exponent = exponent1;
        brain.intensity = intensity1;
        var exponent2 = (_uniforms_exponent2 = uniforms.exponent2) !== null && _uniforms_exponent2 !== void 0 ? _uniforms_exponent2 : 5;
        var intensity2 = (_uniforms_intensity2 = uniforms.intensity2) !== null && _uniforms_intensity2 !== void 0 ? _uniforms_intensity2 : 20;
        suzanne.exponent = exponent2;
        suzanne.intensity = intensity2;
        context.paint();
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            glb: {
                brain: _assets_mesh_brain_glb__rspack_import_3,
                suzanne: _assets_mesh_suzanne_glb__rspack_import_4
            }
        },
        settings: {
            exponent1: {
                label: "exponent (brain)",
                value: 1.2,
                min: -20,
                max: 20
            },
            intensity1: {
                label: "intentity (brain)",
                value: 4,
                min: 0,
                max: 20
            },
            exponent2: {
                label: "exponent (monkey)",
                value: 5,
                min: -20,
                max: 20
            },
            intensity2: {
                label: "intentity (monkey)",
                value: 20,
                min: 0,
                max: 20
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/_x-ray/x-ray.demo.tsx",
        lineNumber: 61,
        columnNumber: 3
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
63330(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _x_ray__rspack_import_1 = __webpack_require__(21935);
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
        hr: "hr",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterXRay.html",
                    children: "TgdPainterXRay"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_x_ray__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
                    lineNumber: 9,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/x-ray/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl94LXJheV9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfY3NzLS02ZTU2YjguODQzM2I1ZGNkN2I4MjY4Ny5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIveC1yYXkvX3gtcmF5L2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci94LXJheS9feC1yYXkveC1yYXkuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIveC1yYXkvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3gtcmF5LmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAsIDAsIDAsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IGJyYWluID0gbmV3IFRnZFBhaW50ZXJYUmF5KGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMSwgMC4yLCAxLCAxXSxcXG5cXHRcXHRleHBvbmVudDogMS4yLFxcblxcdFxcdGludGVuc2l0eTogNCxcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5R2x0Zih7IGRhdGE6IGFzc2V0cy5nbGIuYnJhaW4gfSksXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3V6YW5uZSA9IG5ldyBUZ2RQYWludGVyWFJheShjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFsxLCAwLjMzMywgMC4xLCAxXSxcXG5cXHRcXHRleHBvbmVudDogNSxcXG5cXHRcXHRpbnRlbnNpdHk6IDIwLFxcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlHbHRmKHtcXG5cXHRcXHRcXHRkYXRhOiBhc3NldHMuZ2xiLnN1emFubmUsXFxuXFx0XFx0fSksXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRjaGlsZHJlbjogW2JyYWluLCBzdXphbm5lXSxcXG5cXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSA1O1xcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogMjAwMCxcXG5cXHR9KTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcXG5cXHRUZ2RHZW9tZXRyeUdsdGYsXFxuXFx0VGdkUGFpbnRlclhSYXksXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgQnJhaW5VUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9icmFpbi5nbGJcXFwiO1xcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMCwgMCwgMCwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgYnJhaW4gPSBuZXcgVGdkUGFpbnRlclhSYXkoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4xLCAwLjIsIDEsIDFdLFxcblxcdFxcdGV4cG9uZW50OiAxLjIsXFxuXFx0XFx0aW50ZW5zaXR5OiA0LFxcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5icmFpbiB9KSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzdXphbm5lID0gbmV3IFRnZFBhaW50ZXJYUmF5KGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzEsIDAuMzMzLCAwLjEsIDFdLFxcblxcdFxcdGV4cG9uZW50OiA1LFxcblxcdFxcdGludGVuc2l0eTogMjAsXFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUdsdGYoe1xcblxcdFxcdFxcdGRhdGE6IGFzc2V0cy5nbGIuc3V6YW5uZSxcXG5cXHRcXHR9KSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGNoaWxkcmVuOiBbYnJhaW4sIHN1emFubmVdLFxcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDU7XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAyMDAwLFxcblxcdH0pO1xcblxcdHJldHVybiAodW5pZm9ybXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4pID0+IHtcXG5cXHRcXHRjb25zdCBleHBvbmVudDEgPSB1bmlmb3Jtcy5leHBvbmVudDEgPz8gMS4yO1xcblxcdFxcdGNvbnN0IGludGVuc2l0eTEgPSB1bmlmb3Jtcy5pbnRlbnNpdHkxID8/IDQ7XFxuXFx0XFx0YnJhaW4uZXhwb25lbnQgPSBleHBvbmVudDE7XFxuXFx0XFx0YnJhaW4uaW50ZW5zaXR5ID0gaW50ZW5zaXR5MTtcXG5cXHRcXHRjb25zdCBleHBvbmVudDIgPSB1bmlmb3Jtcy5leHBvbmVudDIgPz8gNTtcXG5cXHRcXHRjb25zdCBpbnRlbnNpdHkyID0gdW5pZm9ybXMuaW50ZW5zaXR5MiA/PyAyMDtcXG5cXHRcXHRzdXphbm5lLmV4cG9uZW50ID0gZXhwb25lbnQyO1xcblxcdFxcdHN1emFubmUuaW50ZW5zaXR5ID0gaW50ZW5zaXR5MjtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRnbGI6IHtcXG5cXHRcXHRcXHRcXHRcXHRicmFpbjogQnJhaW5VUkwsXFxuXFx0XFx0XFx0XFx0XFx0c3V6YW5uZTogU3V6YW5uZVVSTCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0c2V0dGluZ3M9e3tcXG5cXHRcXHRcXHRcXHRleHBvbmVudDE6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImV4cG9uZW50IChicmFpbilcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAxLjIsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAtMjAsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiAyMCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdGludGVuc2l0eTE6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImludGVudGl0eSAoYnJhaW4pXFxcIixcXG5cXHRcXHRcXHRcXHRcXHR2YWx1ZTogNCxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IDAsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiAyMCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdGV4cG9uZW50Mjoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwiZXhwb25lbnQgKG1vbmtleSlcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiA1LFxcblxcdFxcdFxcdFxcdFxcdG1pbjogLTIwLFxcblxcdFxcdFxcdFxcdFxcdG1heDogMjAsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRpbnRlbnNpdHkyOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJpbnRlbnRpdHkgKG1vbmtleSlcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAyMCxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IDAsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiAyMCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXG5cdFRnZEdlb21ldHJ5R2x0Zixcblx0VGdkUGFpbnRlclhSYXksXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgQnJhaW5VUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvYnJhaW4uZ2xiXCI7XG5pbXBvcnQgU3V6YW5uZVVSTCBmcm9tIFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLmdsYlwiO1xuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdC8vICNiZWdpbiBJbml0aWFsaXppbmcgV2ViR0xcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAsIDAsIDAsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgYnJhaW4gPSBuZXcgVGdkUGFpbnRlclhSYXkoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMC4xLCAwLjIsIDEsIDFdLFxuXHRcdGV4cG9uZW50OiAxLjIsXG5cdFx0aW50ZW5zaXR5OiA0LFxuXHRcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5icmFpbiB9KSxcblx0fSk7XG5cdGNvbnN0IHN1emFubmUgPSBuZXcgVGdkUGFpbnRlclhSYXkoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMSwgMC4zMzMsIDAuMSwgMV0sXG5cdFx0ZXhwb25lbnQ6IDUsXG5cdFx0aW50ZW5zaXR5OiAyMCxcblx0XHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5R2x0Zih7XG5cdFx0XHRkYXRhOiBhc3NldHMuZ2xiLnN1emFubmUsXG5cdFx0fSksXG5cdH0pO1xuXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdGNoaWxkcmVuOiBbYnJhaW4sIHN1emFubmVdLFxuXHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdH0pO1xuXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpO1xuXHRjb250ZXh0LnBhaW50KCk7XG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSA1O1xuXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcblx0XHRpbmVydGlhT3JiaXQ6IDIwMDAsXG5cdH0pO1xuXHQvLyAjZW5kXG5cdHJldHVybiAodW5pZm9ybXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4pID0+IHtcblx0XHRjb25zdCBleHBvbmVudDEgPSB1bmlmb3Jtcy5leHBvbmVudDEgPz8gMS4yO1xuXHRcdGNvbnN0IGludGVuc2l0eTEgPSB1bmlmb3Jtcy5pbnRlbnNpdHkxID8/IDQ7XG5cdFx0YnJhaW4uZXhwb25lbnQgPSBleHBvbmVudDE7XG5cdFx0YnJhaW4uaW50ZW5zaXR5ID0gaW50ZW5zaXR5MTtcblx0XHRjb25zdCBleHBvbmVudDIgPSB1bmlmb3Jtcy5leHBvbmVudDIgPz8gNTtcblx0XHRjb25zdCBpbnRlbnNpdHkyID0gdW5pZm9ybXMuaW50ZW5zaXR5MiA/PyAyMDtcblx0XHRzdXphbm5lLmV4cG9uZW50ID0gZXhwb25lbnQyO1xuXHRcdHN1emFubmUuaW50ZW5zaXR5ID0gaW50ZW5zaXR5Mjtcblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH07XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0Z2xiOiB7XG5cdFx0XHRcdFx0YnJhaW46IEJyYWluVVJMLFxuXHRcdFx0XHRcdHN1emFubmU6IFN1emFubmVVUkwsXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0ZXhwb25lbnQxOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwiZXhwb25lbnQgKGJyYWluKVwiLFxuXHRcdFx0XHRcdHZhbHVlOiAxLjIsXG5cdFx0XHRcdFx0bWluOiAtMjAsXG5cdFx0XHRcdFx0bWF4OiAyMCxcblx0XHRcdFx0fSxcblx0XHRcdFx0aW50ZW5zaXR5MToge1xuXHRcdFx0XHRcdGxhYmVsOiBcImludGVudGl0eSAoYnJhaW4pXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDQsXG5cdFx0XHRcdFx0bWluOiAwLFxuXHRcdFx0XHRcdG1heDogMjAsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdGV4cG9uZW50Mjoge1xuXHRcdFx0XHRcdGxhYmVsOiBcImV4cG9uZW50IChtb25rZXkpXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDUsXG5cdFx0XHRcdFx0bWluOiAtMjAsXG5cdFx0XHRcdFx0bWF4OiAyMCxcblx0XHRcdFx0fSxcblx0XHRcdFx0aW50ZW5zaXR5Mjoge1xuXHRcdFx0XHRcdGxhYmVsOiBcImludGVudGl0eSAobW9ua2V5KVwiLFxuXHRcdFx0XHRcdHZhbHVlOiAyMCxcblx0XHRcdFx0XHRtaW46IDAsXG5cdFx0XHRcdFx0bWF4OiAyMCxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkR2VvbWV0cnlHbHRmIiwiVGdkUGFpbnRlclhSYXkiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyU3RhdGUiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsIkJyYWluVVJMIiwiU3V6YW5uZVVSTCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY2xlYXIiLCJicmFpbiIsInN1emFubmUiLCJzdGF0ZSIsInVuaWZvcm1zIiwiX3VuaWZvcm1zX2V4cG9uZW50MSIsIl91bmlmb3Jtc19pbnRlbnNpdHkxIiwiX3VuaWZvcm1zX2V4cG9uZW50MiIsIl91bmlmb3Jtc19pbnRlbnNpdHkyIiwiZXhwb25lbnQxIiwiaW50ZW5zaXR5MSIsImV4cG9uZW50MiIsImludGVuc2l0eTIiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNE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