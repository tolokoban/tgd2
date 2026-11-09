"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_tool_subdivision_page_mdx-src_components_demo_CodeViewer_CodeV-37ca4c"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
57503(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/uv-grid.0665e1a40d7dcc63.webp";

},
89799(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(3385);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "createMesh()": "function createMesh(\n\tcontext: TgdContext,\n\tmaterial: TgdMaterial,\n\tmode: TgdGeometrySubdivisionOptions[\"mode\"],\n\tlevels: number,\n): TgdPainterMesh {\n\tconst box = new TgdGeometryBox({\n\t\tcenter: [(levels - 1) * 1.5, 0, 0],\n\t}).computeTangents();\n\tconst geometry =\n\t\tlevels > 0 ? tgdGeometrySubdivision(box, { mode, levels }) : box;\n\treturn new TgdPainterMesh(context, { geometry, material });\n}",
    "createMaterialTangents()": "/**\n * Show the tangents (attribute CUSTOM_ATTRIBUTE_3) as colors.\n */\nfunction createMaterialTangents(): TgdMaterial {\n\treturn new TgdMaterial({\n\t\tvaryings: { varTangent: \"vec3\" },\n\t\tvertexShaderCode: [\"varTangent = CUSTOM_ATTRIBUTE_3.xyz;\"],\n\t\tfragmentShaderCode: [\n\t\t\t\"return vec4(0.5 * (vec3(1.0) + normalize(varTangent)), 1.0);\",\n\t\t],\n\t});\n}"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdGeometryBox,\n\ttype TgdGeometrySubdivisionOptions,\n\tTgdMaterial,\n\tTgdMaterialDiffuse,\n\tTgdMaterialNormals,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n\ttgdGeometrySubdivision,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport UVGridURL from \"@/assets/image/uv-grid.webp\";\n\nconst MODES: Array<TgdGeometrySubdivisionOptions[\"mode\"]> = [\n\t\"catmull-clark\",\n\t\"simple\",\n];\n\ntype Settings = Record<\"mode\" | \"material\", number>;\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.1, 0.1, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.uvGrid);\n\tconst materials: TgdMaterial[] = [\n\t\tnew TgdMaterialDiffuse({ color: texture, lockLightsToCamera: true }),\n\t\tnew TgdMaterialNormals(),\n\t\tcreateMaterialTangents(),\n\t];\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t});\n\tcontext.add(clear, state);\n\tcontext.camera.fitSpaceAtTarget(4, 2);\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tinertiaZoom: 1000,\n\t});\n\treturn (settings: Settings) => {\n\t\tstate.removeAll();\n\t\tconst material = materials[settings.material];\n\t\tfor (const levels of [0, 1, 2]) {\n\t\t\tstate.add(\n\t\t\t\tcreateMesh(context, material, MODES[settings.mode], levels),\n\t\t\t);\n\t\t}\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\tassets={{ image: { uvGrid: UVGridURL } }}\n\t\t\tsettings={{\n\t\t\t\tmode: {\n\t\t\t\t\tlabel: \"mode\",\n\t\t\t\t\tvalue: 0,\n\t\t\t\t\tstep: [\"catmull-clark\", \"simple\"],\n\t\t\t\t},\n\t\t\t\tmaterial: {\n\t\t\t\t\tlabel: \"material\",\n\t\t\t\t\tvalue: 0,\n\t\t\t\t\tstep: [\"Diffuse\", \"Normals\", \"Tangents\"],\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n\nfunction createMesh(\n\tcontext: TgdContext,\n\tmaterial: TgdMaterial,\n\tmode: TgdGeometrySubdivisionOptions[\"mode\"],\n\tlevels: number,\n): TgdPainterMesh {\n\tconst box = new TgdGeometryBox({\n\t\tcenter: [(levels - 1) * 1.5, 0, 0],\n\t}).computeTangents();\n\tconst geometry =\n\t\tlevels > 0 ? tgdGeometrySubdivision(box, { mode, levels }) : box;\n\treturn new TgdPainterMesh(context, { geometry, material });\n}\n\n/**\n * Show the tangents (attribute CUSTOM_ATTRIBUTE_3) as colors.\n */\nfunction createMaterialTangents(): TgdMaterial {\n\treturn new TgdMaterial({\n\t\tvaryings: { varTangent: \"vec3\" },\n\t\tvertexShaderCode: [\"varTangent = CUSTOM_ATTRIBUTE_3.xyz;\"],\n\t\tfragmentShaderCode: [\n\t\t\t\"return vec4(0.5 * (vec3(1.0) + normalize(varTangent)), 1.0);\",\n\t\t],\n\t});\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
3385(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_image_uv_grid_webp__rspack_import_3 = __webpack_require__(57503);




var MODES = [
    "catmull-clark",
    "simple"
];
function init(context, assets) {
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.1,
            0.1,
            1
        ],
        depth: 1
    });
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(assets.image.uvGrid);
    var materials = [
        new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: texture,
            lockLightsToCamera: true
        }),
        new _tolokoban_tgd__rspack_import_1.TgdMaterialNormals(),
        createMaterialTangents()
    ];
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less
    });
    context.add(clear, state);
    context.camera.fitSpaceAtTarget(4, 2);
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 1000,
        inertiaZoom: 1000
    });
    return function(settings) {
        state.removeAll();
        var material = materials[settings.material];
        for(var _i = 0, _iter = [
            0,
            1,
            2
        ]; _i < _iter.length; _i++){
            var levels = _iter[_i];
            state.add(createMesh(context, material, MODES[settings.mode], levels));
        }
        context.paint();
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        gizmo: true,
        assets: {
            image: {
                uvGrid: _assets_image_uv_grid_webp__rspack_import_3
            }
        },
        settings: {
            mode: {
                label: "mode",
                value: 0,
                step: [
                    "catmull-clark",
                    "simple"
                ]
            },
            material: {
                label: "material",
                value: 0,
                step: [
                    "Diffuse",
                    "Normals",
                    "Tangents"
                ]
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/_/main.demo/main.demo.tsx",
        lineNumber: 61,
        columnNumber: 3
    }, this);
}
// #begin createMesh()
function createMesh(context, material, mode, levels) {
    var box = new _tolokoban_tgd__rspack_import_1.TgdGeometryBox({
        center: [
            (levels - 1) * 1.5,
            0,
            0
        ]
    }).computeTangents();
    var geometry = levels > 0 ? (0,_tolokoban_tgd__rspack_import_1.tgdGeometrySubdivision)(box, {
        mode: mode,
        levels: levels
    }) : box;
    return new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: geometry,
        material: material
    });
}
// #end
// #begin createMaterialTangents()
/**
 * Show the tangents (attribute CUSTOM_ATTRIBUTE_3) as colors.
 */ function createMaterialTangents() {
    return new _tolokoban_tgd__rspack_import_1.TgdMaterial({
        varyings: {
            varTangent: "vec3"
        },
        vertexShaderCode: [
            "varTangent = CUSTOM_ATTRIBUTE_3.xyz;"
        ],
        fragmentShaderCode: [
            "return vec4(0.5 * (vec3(1.0) + normalize(varTangent)), 1.0);"
        ]
    });
} // #end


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
26388(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(89799);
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
                children: "tgdGeometrySubdivision"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Subdivide a geometry, like the Subdivision Surface modifier of Blender."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "From left to right: no subdivision, level 1 and level 2."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "tgdGeometrySubdivision"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdGeometryBox"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        "(), {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "mode"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"catmull-clark\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// or \"simple\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "levels"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
                        }, this),
                        ",\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                    lineNumber: 11,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "mode"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 18,
                                columnNumber: 3
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "\"catmull-clark\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 18,
                                columnNumber: 19
                            }, this),
                            "): ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"catmull-clark\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 18,
                                columnNumber: 41
                            }, this),
                            " smoothes the shape, ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"simple\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 18,
                                columnNumber: 79
                            }, this),
                            " only splits the faces."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "levels"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 19,
                                columnNumber: 3
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "2"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 19,
                                columnNumber: 21
                            }, this),
                            "): each level multiplies the number of faces by 4."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "rebuildQuads"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 20,
                                columnNumber: 3
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "true"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                                lineNumber: 20,
                                columnNumber: 27
                            }, this),
                            "): merge pairs of coplanar triangles into quads before subdividing,\nbecause Catmull-Clark gives much better results on quads."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 20,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 18,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Vertices are welded by position, so the 6 faces of a box get connected.\nUVs are interpolated linearly in each face. Normals are recomputed (smooth) in ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "\"catmull-clark\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 24,
                        columnNumber: 80
                    }, this),
                    " mode.\nIf the geometry has tangents, they are recomputed on the result."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 23,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Tangents"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "geometry.computeTangents()"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 29,
                        columnNumber: 1
                    }, this),
                    " computes the vec4 tangents from the positions, normals and UVs,\nand stores them in the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "attTangent"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 30,
                        columnNumber: 24
                    }, this),
                    " attribute (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "CUSTOM_ATTRIBUTE_3"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 30,
                        columnNumber: 48
                    }, this),
                    " by default).\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "xyz"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 31,
                        columnNumber: 1
                    }, this),
                    " points towards increasing U and is orthogonal to the normal.\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "w"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 32,
                        columnNumber: 1
                    }, this),
                    " is the handedness of the TBN basis, as in glTF: ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "bitangent = cross(normal, tangent.xyz) * tangent.w"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                        lineNumber: 32,
                        columnNumber: 53
                    }, this),
                    ".\nSelect the \"Tangents\" material in the demo above to see them as colors."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
                lineNumber: 29,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/tool/subdivision/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV90b29sX3N1YmRpdmlzaW9uX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVi0zN2NhNGMuMWI5NzFiNDBmYWZiYzFhYy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvdG9vbC9zdWJkaXZpc2lvbi9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvdG9vbC9zdWJkaXZpc2lvbi9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL2dlb21ldHJ5L3Rvb2wvc3ViZGl2aXNpb24vcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiY3JlYXRlTWVzaCgpXCI6XCJmdW5jdGlvbiBjcmVhdGVNZXNoKFxcblxcdGNvbnRleHQ6IFRnZENvbnRleHQsXFxuXFx0bWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxcblxcdG1vZGU6IFRnZEdlb21ldHJ5U3ViZGl2aXNpb25PcHRpb25zW1xcXCJtb2RlXFxcIl0sXFxuXFx0bGV2ZWxzOiBudW1iZXIsXFxuKTogVGdkUGFpbnRlck1lc2gge1xcblxcdGNvbnN0IGJveCA9IG5ldyBUZ2RHZW9tZXRyeUJveCh7XFxuXFx0XFx0Y2VudGVyOiBbKGxldmVscyAtIDEpICogMS41LCAwLCAwXSxcXG5cXHR9KS5jb21wdXRlVGFuZ2VudHMoKTtcXG5cXHRjb25zdCBnZW9tZXRyeSA9XFxuXFx0XFx0bGV2ZWxzID4gMCA/IHRnZEdlb21ldHJ5U3ViZGl2aXNpb24oYm94LCB7IG1vZGUsIGxldmVscyB9KSA6IGJveDtcXG5cXHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHsgZ2VvbWV0cnksIG1hdGVyaWFsIH0pO1xcbn1cIixcImNyZWF0ZU1hdGVyaWFsVGFuZ2VudHMoKVwiOlwiLyoqXFxuICogU2hvdyB0aGUgdGFuZ2VudHMgKGF0dHJpYnV0ZSBDVVNUT01fQVRUUklCVVRFXzMpIGFzIGNvbG9ycy5cXG4gKi9cXG5mdW5jdGlvbiBjcmVhdGVNYXRlcmlhbFRhbmdlbnRzKCk6IFRnZE1hdGVyaWFsIHtcXG5cXHRyZXR1cm4gbmV3IFRnZE1hdGVyaWFsKHtcXG5cXHRcXHR2YXJ5aW5nczogeyB2YXJUYW5nZW50OiBcXFwidmVjM1xcXCIgfSxcXG5cXHRcXHR2ZXJ0ZXhTaGFkZXJDb2RlOiBbXFxcInZhclRhbmdlbnQgPSBDVVNUT01fQVRUUklCVVRFXzMueHl6O1xcXCJdLFxcblxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcXCJyZXR1cm4gdmVjNCgwLjUgKiAodmVjMygxLjApICsgbm9ybWFsaXplKHZhclRhbmdlbnQpKSwgMS4wKTtcXFwiLFxcblxcdFxcdF0sXFxuXFx0fSk7XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcblxcdFRnZEdlb21ldHJ5Qm94LFxcblxcdHR5cGUgVGdkR2VvbWV0cnlTdWJkaXZpc2lvbk9wdGlvbnMsXFxuXFx0VGdkTWF0ZXJpYWwsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZE1hdGVyaWFsTm9ybWFscyxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHR0Z2RHZW9tZXRyeVN1YmRpdmlzaW9uLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcbmltcG9ydCBVVkdyaWRVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC53ZWJwXFxcIjtcXG5cXG5jb25zdCBNT0RFUzogQXJyYXk8VGdkR2VvbWV0cnlTdWJkaXZpc2lvbk9wdGlvbnNbXFxcIm1vZGVcXFwiXT4gPSBbXFxuXFx0XFxcImNhdG11bGwtY2xhcmtcXFwiLFxcblxcdFxcXCJzaW1wbGVcXFwiLFxcbl07XFxuXFxudHlwZSBTZXR0aW5ncyA9IFJlY29yZDxcXFwibW9kZVxcXCIgfCBcXFwibWF0ZXJpYWxcXFwiLCBudW1iZXI+O1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4xLCAwLjEsIDAuMSwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UudXZHcmlkKTtcXG5cXHRjb25zdCBtYXRlcmlhbHM6IFRnZE1hdGVyaWFsW10gPSBbXFxuXFx0XFx0bmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7IGNvbG9yOiB0ZXh0dXJlLCBsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUgfSksXFxuXFx0XFx0bmV3IFRnZE1hdGVyaWFsTm9ybWFscygpLFxcblxcdFxcdGNyZWF0ZU1hdGVyaWFsVGFuZ2VudHMoKSxcXG5cXHRdO1xcblxcdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpO1xcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgMik7XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdGluZXJ0aWFab29tOiAxMDAwLFxcblxcdH0pO1xcblxcdHJldHVybiAoc2V0dGluZ3M6IFNldHRpbmdzKSA9PiB7XFxuXFx0XFx0c3RhdGUucmVtb3ZlQWxsKCk7XFxuXFx0XFx0Y29uc3QgbWF0ZXJpYWwgPSBtYXRlcmlhbHNbc2V0dGluZ3MubWF0ZXJpYWxdO1xcblxcdFxcdGZvciAoY29uc3QgbGV2ZWxzIG9mIFswLCAxLCAyXSkge1xcblxcdFxcdFxcdHN0YXRlLmFkZChcXG5cXHRcXHRcXHRcXHRjcmVhdGVNZXNoKGNvbnRleHQsIG1hdGVyaWFsLCBNT0RFU1tzZXR0aW5ncy5tb2RlXSwgbGV2ZWxzKSxcXG5cXHRcXHRcXHQpO1xcblxcdFxcdH1cXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRnaXptb1xcblxcdFxcdFxcdGFzc2V0cz17eyBpbWFnZTogeyB1dkdyaWQ6IFVWR3JpZFVSTCB9IH19XFxuXFx0XFx0XFx0c2V0dGluZ3M9e3tcXG5cXHRcXHRcXHRcXHRtb2RlOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJtb2RlXFxcIixcXG5cXHRcXHRcXHRcXHRcXHR2YWx1ZTogMCxcXG5cXHRcXHRcXHRcXHRcXHRzdGVwOiBbXFxcImNhdG11bGwtY2xhcmtcXFwiLCBcXFwic2ltcGxlXFxcIl0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwibWF0ZXJpYWxcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAwLFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IFtcXFwiRGlmZnVzZVxcXCIsIFxcXCJOb3JtYWxzXFxcIiwgXFxcIlRhbmdlbnRzXFxcIl0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXFxuZnVuY3Rpb24gY3JlYXRlTWVzaChcXG5cXHRjb250ZXh0OiBUZ2RDb250ZXh0LFxcblxcdG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcXG5cXHRtb2RlOiBUZ2RHZW9tZXRyeVN1YmRpdmlzaW9uT3B0aW9uc1tcXFwibW9kZVxcXCJdLFxcblxcdGxldmVsczogbnVtYmVyLFxcbik6IFRnZFBhaW50ZXJNZXNoIHtcXG5cXHRjb25zdCBib3ggPSBuZXcgVGdkR2VvbWV0cnlCb3goe1xcblxcdFxcdGNlbnRlcjogWyhsZXZlbHMgLSAxKSAqIDEuNSwgMCwgMF0sXFxuXFx0fSkuY29tcHV0ZVRhbmdlbnRzKCk7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPVxcblxcdFxcdGxldmVscyA+IDAgPyB0Z2RHZW9tZXRyeVN1YmRpdmlzaW9uKGJveCwgeyBtb2RlLCBsZXZlbHMgfSkgOiBib3g7XFxuXFx0cmV0dXJuIG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7IGdlb21ldHJ5LCBtYXRlcmlhbCB9KTtcXG59XFxuXFxuLyoqXFxuICogU2hvdyB0aGUgdGFuZ2VudHMgKGF0dHJpYnV0ZSBDVVNUT01fQVRUUklCVVRFXzMpIGFzIGNvbG9ycy5cXG4gKi9cXG5mdW5jdGlvbiBjcmVhdGVNYXRlcmlhbFRhbmdlbnRzKCk6IFRnZE1hdGVyaWFsIHtcXG5cXHRyZXR1cm4gbmV3IFRnZE1hdGVyaWFsKHtcXG5cXHRcXHR2YXJ5aW5nczogeyB2YXJUYW5nZW50OiBcXFwidmVjM1xcXCIgfSxcXG5cXHRcXHR2ZXJ0ZXhTaGFkZXJDb2RlOiBbXFxcInZhclRhbmdlbnQgPSBDVVNUT01fQVRUUklCVVRFXzMueHl6O1xcXCJdLFxcblxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcXCJyZXR1cm4gdmVjNCgwLjUgKiAodmVjMygxLjApICsgbm9ybWFsaXplKHZhclRhbmdlbnQpKSwgMS4wKTtcXFwiLFxcblxcdFxcdF0sXFxuXFx0fSk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkR2VvbWV0cnlCb3gsXG5cdHR5cGUgVGdkR2VvbWV0cnlTdWJkaXZpc2lvbk9wdGlvbnMsXG5cdFRnZE1hdGVyaWFsLFxuXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXG5cdFRnZE1hdGVyaWFsTm9ybWFscyxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHRnZEdlb21ldHJ5U3ViZGl2aXNpb24sXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcbmltcG9ydCBVVkdyaWRVUkwgZnJvbSBcIkAvYXNzZXRzL2ltYWdlL3V2LWdyaWQud2VicFwiO1xuXG5jb25zdCBNT0RFUzogQXJyYXk8VGdkR2VvbWV0cnlTdWJkaXZpc2lvbk9wdGlvbnNbXCJtb2RlXCJdPiA9IFtcblx0XCJjYXRtdWxsLWNsYXJrXCIsXG5cdFwic2ltcGxlXCIsXG5dO1xuXG50eXBlIFNldHRpbmdzID0gUmVjb3JkPFwibW9kZVwiIHwgXCJtYXRlcmlhbFwiLCBudW1iZXI+O1xuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSxcblx0XHRkZXB0aDogMSxcblx0fSk7XG5cdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLnV2R3JpZCk7XG5cdGNvbnN0IG1hdGVyaWFsczogVGdkTWF0ZXJpYWxbXSA9IFtcblx0XHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHsgY29sb3I6IHRleHR1cmUsIGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSB9KSxcblx0XHRuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXG5cdFx0Y3JlYXRlTWF0ZXJpYWxUYW5nZW50cygpLFxuXHRdO1xuXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdH0pO1xuXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpO1xuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDIpO1xuXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcblx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0aW5lcnRpYVpvb206IDEwMDAsXG5cdH0pO1xuXHRyZXR1cm4gKHNldHRpbmdzOiBTZXR0aW5ncykgPT4ge1xuXHRcdHN0YXRlLnJlbW92ZUFsbCgpO1xuXHRcdGNvbnN0IG1hdGVyaWFsID0gbWF0ZXJpYWxzW3NldHRpbmdzLm1hdGVyaWFsXTtcblx0XHRmb3IgKGNvbnN0IGxldmVscyBvZiBbMCwgMSwgMl0pIHtcblx0XHRcdHN0YXRlLmFkZChcblx0XHRcdFx0Y3JlYXRlTWVzaChjb250ZXh0LCBtYXRlcmlhbCwgTU9ERVNbc2V0dGluZ3MubW9kZV0sIGxldmVscyksXG5cdFx0XHQpO1xuXHRcdH1cblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH07XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0YXNzZXRzPXt7IGltYWdlOiB7IHV2R3JpZDogVVZHcmlkVVJMIH0gfX1cblx0XHRcdHNldHRpbmdzPXt7XG5cdFx0XHRcdG1vZGU6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJtb2RlXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDAsXG5cdFx0XHRcdFx0c3RlcDogW1wiY2F0bXVsbC1jbGFya1wiLCBcInNpbXBsZVwiXSxcblx0XHRcdFx0fSxcblx0XHRcdFx0bWF0ZXJpYWw6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJtYXRlcmlhbFwiLFxuXHRcdFx0XHRcdHZhbHVlOiAwLFxuXHRcdFx0XHRcdHN0ZXA6IFtcIkRpZmZ1c2VcIiwgXCJOb3JtYWxzXCIsIFwiVGFuZ2VudHNcIl0sXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG5cbi8vICNiZWdpbiBjcmVhdGVNZXNoKClcbmZ1bmN0aW9uIGNyZWF0ZU1lc2goXG5cdGNvbnRleHQ6IFRnZENvbnRleHQsXG5cdG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcblx0bW9kZTogVGdkR2VvbWV0cnlTdWJkaXZpc2lvbk9wdGlvbnNbXCJtb2RlXCJdLFxuXHRsZXZlbHM6IG51bWJlcixcbik6IFRnZFBhaW50ZXJNZXNoIHtcblx0Y29uc3QgYm94ID0gbmV3IFRnZEdlb21ldHJ5Qm94KHtcblx0XHRjZW50ZXI6IFsobGV2ZWxzIC0gMSkgKiAxLjUsIDAsIDBdLFxuXHR9KS5jb21wdXRlVGFuZ2VudHMoKTtcblx0Y29uc3QgZ2VvbWV0cnkgPVxuXHRcdGxldmVscyA+IDAgPyB0Z2RHZW9tZXRyeVN1YmRpdmlzaW9uKGJveCwgeyBtb2RlLCBsZXZlbHMgfSkgOiBib3g7XG5cdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwgeyBnZW9tZXRyeSwgbWF0ZXJpYWwgfSk7XG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBjcmVhdGVNYXRlcmlhbFRhbmdlbnRzKClcbi8qKlxuICogU2hvdyB0aGUgdGFuZ2VudHMgKGF0dHJpYnV0ZSBDVVNUT01fQVRUUklCVVRFXzMpIGFzIGNvbG9ycy5cbiAqL1xuZnVuY3Rpb24gY3JlYXRlTWF0ZXJpYWxUYW5nZW50cygpOiBUZ2RNYXRlcmlhbCB7XG5cdHJldHVybiBuZXcgVGdkTWF0ZXJpYWwoe1xuXHRcdHZhcnlpbmdzOiB7IHZhclRhbmdlbnQ6IFwidmVjM1wiIH0sXG5cdFx0dmVydGV4U2hhZGVyQ29kZTogW1widmFyVGFuZ2VudCA9IENVU1RPTV9BVFRSSUJVVEVfMy54eXo7XCJdLFxuXHRcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xuXHRcdFx0XCJyZXR1cm4gdmVjNCgwLjUgKiAodmVjMygxLjApICsgbm9ybWFsaXplKHZhclRhbmdlbnQpKSwgMS4wKTtcIixcblx0XHRdLFxuXHR9KTtcbn1cbi8vICNlbmRcbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkR2VvbWV0cnlCb3giLCJUZ2RNYXRlcmlhbCIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZE1hdGVyaWFsTm9ybWFscyIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwidGdkR2VvbWV0cnlTdWJkaXZpc2lvbiIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiVVZHcmlkVVJMIiwiTU9ERVMiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImNsZWFyIiwidGV4dHVyZSIsIm1hdGVyaWFscyIsImNyZWF0ZU1hdGVyaWFsVGFuZ2VudHMiLCJzdGF0ZSIsInNldHRpbmdzIiwibWF0ZXJpYWwiLCJfaXRlciIsImxldmVscyIsImNyZWF0ZU1lc2giLCJtb2RlIiwiYm94IiwiZ2VvbWV0cnkiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDbkI7QUFFOUIsSUFBTUUsUUFBUTtJQUFDLGdCQUFlO0lBQXNhLDRCQUEyQjtBQUEwWDtBQUN6MUIsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7OztBQ0F3QjtBQUVrQztBQUNOO0FBRXBELElBQU1lLFFBQXNEO0lBQzNEO0lBQ0E7Q0FDQTtBQUlELFNBQVNDLEtBQUtDLE9BQW1CLEVBQUVDLE1BQWM7SUFDaEQsSUFBTUMsUUFBUSxJQUFJWiwrQ0FBZUEsQ0FBQ1UsU0FBUztRQUMxQyxPQUFPO1lBQUM7WUFBSztZQUFLO1lBQUs7U0FBRTtRQUN6QixPQUFPO0lBQ1I7SUFDQSxJQUFNRyxVQUFVLElBQUlWLDRDQUFZQSxDQUFDTyxTQUFTLFVBQVUsQ0FBQ0MsT0FBTyxLQUFLLENBQUMsTUFBTTtJQUN4RSxJQUFNRyxZQUEyQjtRQUNoQyxJQUFJaEIsa0RBQWtCQSxDQUFDO1lBQUUsT0FBT2U7WUFBUyxvQkFBb0I7UUFBSztRQUNsRSxJQUFJZCxrREFBa0JBO1FBQ3RCZ0I7S0FDQTtJQUNELElBQU1DLFFBQVEsSUFBSWQsK0NBQWVBLENBQUNRLFNBQVM7UUFDMUMsT0FBT0wscURBQXFCO0lBQzdCO0lBQ0FLLFFBQVEsR0FBRyxDQUFDRSxPQUFPSTtJQUNuQk4sUUFBUSxNQUFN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