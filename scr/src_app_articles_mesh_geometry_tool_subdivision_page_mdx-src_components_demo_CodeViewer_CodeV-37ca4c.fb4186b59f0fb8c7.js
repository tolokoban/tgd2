"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_tool_subdivision_page_mdx-src_components_demo_CodeViewer_CodeV-37ca4c"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV90b29sX3N1YmRpdmlzaW9uX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVi0zN2NhNGMuZmI0MTg2YjU5ZjBmYjhjNy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS90b29sL3N1YmRpdmlzaW9uL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS90b29sL3N1YmRpdmlzaW9uL18vbWFpbi5kZW1vL21haW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvdG9vbC9zdWJkaXZpc2lvbi9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJjcmVhdGVNZXNoKClcIjpcImZ1bmN0aW9uIGNyZWF0ZU1lc2goXFxuXFx0Y29udGV4dDogVGdkQ29udGV4dCxcXG5cXHRtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuXFx0bW9kZTogVGdkR2VvbWV0cnlTdWJkaXZpc2lvbk9wdGlvbnNbXFxcIm1vZGVcXFwiXSxcXG5cXHRsZXZlbHM6IG51bWJlcixcXG4pOiBUZ2RQYWludGVyTWVzaCB7XFxuXFx0Y29uc3QgYm94ID0gbmV3IFRnZEdlb21ldHJ5Qm94KHtcXG5cXHRcXHRjZW50ZXI6IFsobGV2ZWxzIC0gMSkgKiAxLjUsIDAsIDBdLFxcblxcdH0pLmNvbXB1dGVUYW5nZW50cygpO1xcblxcdGNvbnN0IGdlb21ldHJ5ID1cXG5cXHRcXHRsZXZlbHMgPiAwID8gdGdkR2VvbWV0cnlTdWJkaXZpc2lvbihib3gsIHsgbW9kZSwgbGV2ZWxzIH0pIDogYm94O1xcblxcdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwgeyBnZW9tZXRyeSwgbWF0ZXJpYWwgfSk7XFxufVwiLFwiY3JlYXRlTWF0ZXJpYWxUYW5nZW50cygpXCI6XCIvKipcXG4gKiBTaG93IHRoZSB0YW5nZW50cyAoYXR0cmlidXRlIENVU1RPTV9BVFRSSUJVVEVfMykgYXMgY29sb3JzLlxcbiAqL1xcbmZ1bmN0aW9uIGNyZWF0ZU1hdGVyaWFsVGFuZ2VudHMoKTogVGdkTWF0ZXJpYWwge1xcblxcdHJldHVybiBuZXcgVGdkTWF0ZXJpYWwoe1xcblxcdFxcdHZhcnlpbmdzOiB7IHZhclRhbmdlbnQ6IFxcXCJ2ZWMzXFxcIiB9LFxcblxcdFxcdHZlcnRleFNoYWRlckNvZGU6IFtcXFwidmFyVGFuZ2VudCA9IENVU1RPTV9BVFRSSUJVVEVfMy54eXo7XFxcIl0sXFxuXFx0XFx0ZnJhZ21lbnRTaGFkZXJDb2RlOiBbXFxuXFx0XFx0XFx0XFxcInJldHVybiB2ZWM0KDAuNSAqICh2ZWMzKDEuMCkgKyBub3JtYWxpemUodmFyVGFuZ2VudCkpLCAxLjApO1xcXCIsXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkR2VvbWV0cnlCb3gsXFxuXFx0dHlwZSBUZ2RHZW9tZXRyeVN1YmRpdmlzaW9uT3B0aW9ucyxcXG5cXHRUZ2RNYXRlcmlhbCxcXG5cXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuXFx0VGdkTWF0ZXJpYWxOb3JtYWxzLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHRnZEdlb21ldHJ5U3ViZGl2aXNpb24sXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuaW1wb3J0IFVWR3JpZFVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9pbWFnZS91di1ncmlkLndlYnBcXFwiO1xcblxcbmNvbnN0IE1PREVTOiBBcnJheTxUZ2RHZW9tZXRyeVN1YmRpdmlzaW9uT3B0aW9uc1tcXFwibW9kZVxcXCJdPiA9IFtcXG5cXHRcXFwiY2F0bXVsbC1jbGFya1xcXCIsXFxuXFx0XFxcInNpbXBsZVxcXCIsXFxuXTtcXG5cXG50eXBlIFNldHRpbmdzID0gUmVjb3JkPFxcXCJtb2RlXFxcIiB8IFxcXCJtYXRlcmlhbFxcXCIsIG51bWJlcj47XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGFzc2V0cy5pbWFnZS51dkdyaWQpO1xcblxcdGNvbnN0IG1hdGVyaWFsczogVGdkTWF0ZXJpYWxbXSA9IFtcXG5cXHRcXHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHsgY29sb3I6IHRleHR1cmUsIGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSB9KSxcXG5cXHRcXHRuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXFxuXFx0XFx0Y3JlYXRlTWF0ZXJpYWxUYW5nZW50cygpLFxcblxcdF07XFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCAyKTtcXG5cXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0aW5lcnRpYVpvb206IDEwMDAsXFxuXFx0fSk7XFxuXFx0cmV0dXJuIChzZXR0aW5nczogU2V0dGluZ3MpID0+IHtcXG5cXHRcXHRzdGF0ZS5yZW1vdmVBbGwoKTtcXG5cXHRcXHRjb25zdCBtYXRlcmlhbCA9IG1hdGVyaWFsc1tzZXR0aW5ncy5tYXRlcmlhbF07XFxuXFx0XFx0Zm9yIChjb25zdCBsZXZlbHMgb2YgWzAsIDEsIDJdKSB7XFxuXFx0XFx0XFx0c3RhdGUuYWRkKFxcblxcdFxcdFxcdFxcdGNyZWF0ZU1lc2goY29udGV4dCwgbWF0ZXJpYWwsIE1PREVTW3NldHRpbmdzLm1vZGVdLCBsZXZlbHMpLFxcblxcdFxcdFxcdCk7XFxuXFx0XFx0fVxcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9O1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0XFx0YXNzZXRzPXt7IGltYWdlOiB7IHV2R3JpZDogVVZHcmlkVVJMIH0gfX1cXG5cXHRcXHRcXHRzZXR0aW5ncz17e1xcblxcdFxcdFxcdFxcdG1vZGU6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcIm1vZGVcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAwLFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IFtcXFwiY2F0bXVsbC1jbGFya1xcXCIsIFxcXCJzaW1wbGVcXFwiXSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJtYXRlcmlhbFxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDAsXFxuXFx0XFx0XFx0XFx0XFx0c3RlcDogW1xcXCJEaWZmdXNlXFxcIiwgXFxcIk5vcm1hbHNcXFwiLCBcXFwiVGFuZ2VudHNcXFwiXSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cXG5mdW5jdGlvbiBjcmVhdGVNZXNoKFxcblxcdGNvbnRleHQ6IFRnZENvbnRleHQsXFxuXFx0bWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxcblxcdG1vZGU6IFRnZEdlb21ldHJ5U3ViZGl2aXNpb25PcHRpb25zW1xcXCJtb2RlXFxcIl0sXFxuXFx0bGV2ZWxzOiBudW1iZXIsXFxuKTogVGdkUGFpbnRlck1lc2gge1xcblxcdGNvbnN0IGJveCA9IG5ldyBUZ2RHZW9tZXRyeUJveCh7XFxuXFx0XFx0Y2VudGVyOiBbKGxldmVscyAtIDEpICogMS41LCAwLCAwXSxcXG5cXHR9KS5jb21wdXRlVGFuZ2VudHMoKTtcXG5cXHRjb25zdCBnZW9tZXRyeSA9XFxuXFx0XFx0bGV2ZWxzID4gMCA/IHRnZEdlb21ldHJ5U3ViZGl2aXNpb24oYm94LCB7IG1vZGUsIGxldmVscyB9KSA6IGJveDtcXG5cXHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHsgZ2VvbWV0cnksIG1hdGVyaWFsIH0pO1xcbn1cXG5cXG4vKipcXG4gKiBTaG93IHRoZSB0YW5nZW50cyAoYXR0cmlidXRlIENVU1RPTV9BVFRSSUJVVEVfMykgYXMgY29sb3JzLlxcbiAqL1xcbmZ1bmN0aW9uIGNyZWF0ZU1hdGVyaWFsVGFuZ2VudHMoKTogVGdkTWF0ZXJpYWwge1xcblxcdHJldHVybiBuZXcgVGdkTWF0ZXJpYWwoe1xcblxcdFxcdHZhcnlpbmdzOiB7IHZhclRhbmdlbnQ6IFxcXCJ2ZWMzXFxcIiB9LFxcblxcdFxcdHZlcnRleFNoYWRlckNvZGU6IFtcXFwidmFyVGFuZ2VudCA9IENVU1RPTV9BVFRSSUJVVEVfMy54eXo7XFxcIl0sXFxuXFx0XFx0ZnJhZ21lbnRTaGFkZXJDb2RlOiBbXFxuXFx0XFx0XFx0XFxcInJldHVybiB2ZWM0KDAuNSAqICh2ZWMzKDEuMCkgKyBub3JtYWxpemUodmFyVGFuZ2VudCkpLCAxLjApO1xcXCIsXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2RHZW9tZXRyeUJveCxcblx0dHlwZSBUZ2RHZW9tZXRyeVN1YmRpdmlzaW9uT3B0aW9ucyxcblx0VGdkTWF0ZXJpYWwsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkTWF0ZXJpYWxOb3JtYWxzLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0dGdkR2VvbWV0cnlTdWJkaXZpc2lvbixcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuaW1wb3J0IFVWR3JpZFVSTCBmcm9tIFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC53ZWJwXCI7XG5cbmNvbnN0IE1PREVTOiBBcnJheTxUZ2RHZW9tZXRyeVN1YmRpdmlzaW9uT3B0aW9uc1tcIm1vZGVcIl0+ID0gW1xuXHRcImNhdG11bGwtY2xhcmtcIixcblx0XCJzaW1wbGVcIixcbl07XG5cbnR5cGUgU2V0dGluZ3MgPSBSZWNvcmQ8XCJtb2RlXCIgfCBcIm1hdGVyaWFsXCIsIG51bWJlcj47XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UudXZHcmlkKTtcblx0Y29uc3QgbWF0ZXJpYWxzOiBUZ2RNYXRlcmlhbFtdID0gW1xuXHRcdG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoeyBjb2xvcjogdGV4dHVyZSwgbG9ja0xpZ2h0c1RvQ2FtZXJhOiB0cnVlIH0pLFxuXHRcdG5ldyBUZ2RNYXRlcmlhbE5vcm1hbHMoKSxcblx0XHRjcmVhdGVNYXRlcmlhbFRhbmdlbnRzKCksXG5cdF07XG5cdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0fSk7XG5cdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XG5cdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgMik7XG5cdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuXHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRpbmVydGlhWm9vbTogMTAwMCxcblx0fSk7XG5cdHJldHVybiAoc2V0dGluZ3M6IFNldHRpbmdzKSA9PiB7XG5cdFx0c3RhdGUucmVtb3ZlQWxsKCk7XG5cdFx0Y29uc3QgbWF0ZXJpYWwgPSBtYXRlcmlhbHNbc2V0dGluZ3MubWF0ZXJpYWxdO1xuXHRcdGZvciAoY29uc3QgbGV2ZWxzIG9mIFswLCAxLCAyXSkge1xuXHRcdFx0c3RhdGUuYWRkKFxuXHRcdFx0XHRjcmVhdGVNZXNoKGNvbnRleHQsIG1hdGVyaWFsLCBNT0RFU1tzZXR0aW5ncy5tb2RlXSwgbGV2ZWxzKSxcblx0XHRcdCk7XG5cdFx0fVxuXHRcdGNvbnRleHQucGFpbnQoKTtcblx0fTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGdpem1vXG5cdFx0XHRhc3NldHM9e3sgaW1hZ2U6IHsgdXZHcmlkOiBVVkdyaWRVUkwgfSB9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0bW9kZToge1xuXHRcdFx0XHRcdGxhYmVsOiBcIm1vZGVcIixcblx0XHRcdFx0XHR2YWx1ZTogMCxcblx0XHRcdFx0XHRzdGVwOiBbXCJjYXRtdWxsLWNsYXJrXCIsIFwic2ltcGxlXCJdLFxuXHRcdFx0XHR9LFxuXHRcdFx0XHRtYXRlcmlhbDoge1xuXHRcdFx0XHRcdGxhYmVsOiBcIm1hdGVyaWFsXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDAsXG5cdFx0XHRcdFx0c3RlcDogW1wiRGlmZnVzZVwiLCBcIk5vcm1hbHNcIiwgXCJUYW5nZW50c1wiXSxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cblxuLy8gI2JlZ2luIGNyZWF0ZU1lc2goKVxuZnVuY3Rpb24gY3JlYXRlTWVzaChcblx0Y29udGV4dDogVGdkQ29udGV4dCxcblx0bWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxuXHRtb2RlOiBUZ2RHZW9tZXRyeVN1YmRpdmlzaW9uT3B0aW9uc1tcIm1vZGVcIl0sXG5cdGxldmVsczogbnVtYmVyLFxuKTogVGdkUGFpbnRlck1lc2gge1xuXHRjb25zdCBib3ggPSBuZXcgVGdkR2VvbWV0cnlCb3goe1xuXHRcdGNlbnRlcjogWyhsZXZlbHMgLSAxKSAqIDEuNSwgMCwgMF0sXG5cdH0pLmNvbXB1dGVUYW5nZW50cygpO1xuXHRjb25zdCBnZW9tZXRyeSA9XG5cdFx0bGV2ZWxzID4gMCA/IHRnZEdlb21ldHJ5U3ViZGl2aXNpb24oYm94LCB7IG1vZGUsIGxldmVscyB9KSA6IGJveDtcblx0cmV0dXJuIG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7IGdlb21ldHJ5LCBtYXRlcmlhbCB9KTtcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGNyZWF0ZU1hdGVyaWFsVGFuZ2VudHMoKVxuLyoqXG4gKiBTaG93IHRoZSB0YW5nZW50cyAoYXR0cmlidXRlIENVU1RPTV9BVFRSSUJVVEVfMykgYXMgY29sb3JzLlxuICovXG5mdW5jdGlvbiBjcmVhdGVNYXRlcmlhbFRhbmdlbnRzKCk6IFRnZE1hdGVyaWFsIHtcblx0cmV0dXJuIG5ldyBUZ2RNYXRlcmlhbCh7XG5cdFx0dmFyeWluZ3M6IHsgdmFyVGFuZ2VudDogXCJ2ZWMzXCIgfSxcblx0XHR2ZXJ0ZXhTaGFkZXJDb2RlOiBbXCJ2YXJUYW5nZW50ID0gQ1VTVE9NX0FUVFJJQlVURV8zLnh5ejtcIl0sXG5cdFx0ZnJhZ21lbnRTaGFkZXJDb2RlOiBbXG5cdFx0XHRcInJldHVybiB2ZWM0KDAuNSAqICh2ZWMzKDEuMCkgKyBub3JtYWxpemUodmFyVGFuZ2VudCkpLCAxLjApO1wiLFxuXHRcdF0sXG5cdH0pO1xufVxuLy8gI2VuZFxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQiLCJUZ2RHZW9tZXRyeUJveCIsIlRnZE1hdGVyaWFsIiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkTWF0ZXJpYWxOb3JtYWxzIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJ0Z2RHZW9tZXRyeVN1YmRpdmlzaW9uIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJVVkdyaWRVUkwiLCJNT0RFUyIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY2xlYXIiLCJ0ZXh0dXJlIiwibWF0ZXJpYWxzIiwiY3JlYXRlTWF0ZXJpYWxUYW5nZW50cyIsInN0YXRlIiwic2V0dGluZ3MiLCJtYXRlcmlhbCIsIl9pdGVyIiwibGV2ZWxzIiwiY3JlYXRlTWVzaCIsIm1vZGUiLCJib3giLCJnZW9tZXRyeSIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsZ0JBQWU7SUFBc2EsNEJBQTJCO0FBQTBYO0FBQ3oxQixJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHNDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7O0FDQXdCO0FBRWtDO0FBQ047QUFFcEQsSUFBTWUsUUFBc0Q7SUFDM0Q7SUFDQTtDQUNBO0FBSUQsU0FBU0MsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztJQUNoRCxJQUFNQyxRQUFRLElBQUlaLCtDQUFlQSxDQUFDVSxTQUFTO1FBQzFDLE9BQU87WUFBQztZQUFLO1lBQUs7WUFBSztTQUFFO1FBQ3pCLE9BQU87SUFDUjtJQUNBLElBQU1HLFVBQVUsSUFBSVYsNENBQVlBLENBQUNPLFNBQVMsVUFBVSxDQUFDQyxPQUFPLEtBQUssQ0FBQyxNQUFNO0lBQ3hFLElBQU1HLFlBQTJCO1FBQ2hDLElBQUloQixrREFBa0JBLENBQUM7WUFBRSxPQUFPZTtZQUFTLG9CQUFvQjtRQUFLO1FBQ2xFLElBQUlkLGtEQUFrQkE7UUFDdEJnQjtLQUNBO0lBQ0QsSUFBTUMsUUFBUSxJQUFJZCwrQ0FBZUEsQ0FBQ1EsU0FBUztRQUMxQyxPQUFPTCxxREFBcUI7SUFDN0I7SUFDQUssUUFBUSxHQUFHLENBQUNFLE9BQU9JO0lBQ25CTixRQUFRLE1BQU0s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