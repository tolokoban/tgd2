"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_box_page_mdx-src_components_demo_CodeViewer_CodeViewer_m-ed133c"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
94897(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/uv-grid-3x2.a98602b61cdbb8df.webp";

},
94322(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(3616);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "createMesh()": "function createMesh(\n\tcontext: TgdContext,\n\tmaterial: TgdMaterial,\n\tsettings: Settings,\n): TgdPainterMesh {\n\tconst geometry = new TgdGeometryBox({\n\t\tsizeX: settings.sizeX,\n\t\tsizeY: settings.sizeY,\n\t\tsizeZ: settings.sizeZ,\n\t\tcenter: [settings.centerX, settings.centerY, settings.centerZ],\n\t\tuvs: UVS[settings.uvs],\n\t\tbevel:\n\t\t\tsettings.bevel === 1\n\t\t\t\t? {\n\t\t\t\t\t\twidth: settings.width,\n\t\t\t\t\t\tsegments: settings.segments,\n\t\t\t\t\t\tprofileShape: settings.profileShape,\n\t\t\t\t\t\tkeep: KEEP[settings.keep],\n\t\t\t\t\t}\n\t\t\t\t: undefined,\n\t});\n\treturn new TgdPainterMesh(context, { geometry, material });\n}"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdGeometryBox,\n\ttype TgdGeometryBoxOptions,\n\ttype TgdMaterial,\n\tTgdMaterialDiffuse,\n\tTgdMaterialFaceOrientation,\n\tTgdMaterialNormals,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport UVGrid3x2URL from \"@/assets/image/uv-grid-3x2.webp\";\n\nconst UVS: Array<TgdGeometryBoxOptions[\"uvs\"]> = [\"sameOnEachFace\", \"3x2\"];\nconst KEEP = [\"both\", \"bevel\", \"face\"] as const;\n\ntype Settings = Record<\n\t| \"sizeX\"\n\t| \"sizeY\"\n\t| \"sizeZ\"\n\t| \"centerX\"\n\t| \"centerY\"\n\t| \"centerZ\"\n\t| \"uvs\"\n\t| \"bevel\"\n\t| \"width\"\n\t| \"segments\"\n\t| \"profileShape\"\n\t| \"keep\"\n\t| \"material\",\n\tnumber\n>;\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.1, 0.1, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.uvGrid);\n\tconst materials: TgdMaterial[] = [\n\t\tnew TgdMaterialDiffuse({ color: texture, lockLightsToCamera: true }),\n\t\tnew TgdMaterialNormals(),\n\t\tnew TgdMaterialFaceOrientation(),\n\t];\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t});\n\tcontext.add(clear, state);\n\tcontext.camera.fitSpaceAtTarget(4, 4);\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tinertiaZoom: 1000,\n\t});\n\treturn (settings: Settings) => {\n\t\tstate.removeAll();\n\t\tstate.add(createMesh(context, materials[settings.material], settings));\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\tassets={{ image: { uvGrid: UVGrid3x2URL } }}\n\t\t\tsettings={{\n\t\t\t\tsizeX: { label: \"sizeX\", value: 3, min: 0.1, max: 4 },\n\t\t\t\tsizeY: { label: \"sizeY\", value: 2, min: 0.1, max: 4 },\n\t\t\t\tsizeZ: { label: \"sizeZ\", value: 1, min: 0.1, max: 4 },\n\t\t\t\tcenterX: { label: \"center X\", value: -0.5, min: -2, max: 2 },\n\t\t\t\tcenterY: { label: \"center Y\", value: 0, min: -2, max: 2 },\n\t\t\t\tcenterZ: { label: \"center Z\", value: 0, min: -2, max: 2 },\n\t\t\t\tuvs: { label: \"uvs\", value: 1, step: [\"sameOnEachFace\", \"3x2\"] },\n\t\t\t\tbevel: { label: \"bevel\", value: 1, step: [\"Off\", \"On\"] },\n\t\t\t\twidth: { label: \"bevel.width\", value: 0.3, min: 0, max: 1 },\n\t\t\t\tsegments: {\n\t\t\t\t\tlabel: \"bevel.segments\",\n\t\t\t\t\tvalue: 4,\n\t\t\t\t\tmin: 1,\n\t\t\t\t\tmax: 16,\n\t\t\t\t\tstep: 1,\n\t\t\t\t},\n\t\t\t\tprofileShape: {\n\t\t\t\t\tlabel: \"bevel.profileShape\",\n\t\t\t\t\tvalue: 0.5,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 1,\n\t\t\t\t},\n\t\t\t\tkeep: {\n\t\t\t\t\tlabel: \"bevel.keep\",\n\t\t\t\t\tvalue: 0,\n\t\t\t\t\tstep: [\"both\", \"bevel\", \"face\"],\n\t\t\t\t},\n\t\t\t\tmaterial: {\n\t\t\t\t\tlabel: \"material\",\n\t\t\t\t\tvalue: 0,\n\t\t\t\t\tstep: [\"Diffuse\", \"Normals\", \"Face orientation\"],\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n\nfunction createMesh(\n\tcontext: TgdContext,\n\tmaterial: TgdMaterial,\n\tsettings: Settings,\n): TgdPainterMesh {\n\tconst geometry = new TgdGeometryBox({\n\t\tsizeX: settings.sizeX,\n\t\tsizeY: settings.sizeY,\n\t\tsizeZ: settings.sizeZ,\n\t\tcenter: [settings.centerX, settings.centerY, settings.centerZ],\n\t\tuvs: UVS[settings.uvs],\n\t\tbevel:\n\t\t\tsettings.bevel === 1\n\t\t\t\t? {\n\t\t\t\t\t\twidth: settings.width,\n\t\t\t\t\t\tsegments: settings.segments,\n\t\t\t\t\t\tprofileShape: settings.profileShape,\n\t\t\t\t\t\tkeep: KEEP[settings.keep],\n\t\t\t\t\t}\n\t\t\t\t: undefined,\n\t});\n\treturn new TgdPainterMesh(context, { geometry, material });\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
3616(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_image_uv_grid_3x2_webp__rspack_import_3 = __webpack_require__(94897);




var UVS = [
    "sameOnEachFace",
    "3x2"
];
var KEEP = [
    "both",
    "bevel",
    "face"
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
        new _tolokoban_tgd__rspack_import_1.TgdMaterialFaceOrientation()
    ];
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less
    });
    context.add(clear, state);
    context.camera.fitSpaceAtTarget(4, 4);
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 1000,
        inertiaZoom: 1000
    });
    return function(settings) {
        state.removeAll();
        state.add(createMesh(context, materials[settings.material], settings));
        context.paint();
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        gizmo: true,
        assets: {
            image: {
                uvGrid: _assets_image_uv_grid_3x2_webp__rspack_import_3
            }
        },
        settings: {
            sizeX: {
                label: "sizeX",
                value: 3,
                min: 0.1,
                max: 4
            },
            sizeY: {
                label: "sizeY",
                value: 2,
                min: 0.1,
                max: 4
            },
            sizeZ: {
                label: "sizeZ",
                value: 1,
                min: 0.1,
                max: 4
            },
            centerX: {
                label: "center X",
                value: -0.5,
                min: -2,
                max: 2
            },
            centerY: {
                label: "center Y",
                value: 0,
                min: -2,
                max: 2
            },
            centerZ: {
                label: "center Z",
                value: 0,
                min: -2,
                max: 2
            },
            uvs: {
                label: "uvs",
                value: 1,
                step: [
                    "sameOnEachFace",
                    "3x2"
                ]
            },
            bevel: {
                label: "bevel",
                value: 1,
                step: [
                    "Off",
                    "On"
                ]
            },
            width: {
                label: "bevel.width",
                value: 0.3,
                min: 0,
                max: 1
            },
            segments: {
                label: "bevel.segments",
                value: 4,
                min: 1,
                max: 16,
                step: 1
            },
            profileShape: {
                label: "bevel.profileShape",
                value: 0.5,
                min: 0,
                max: 1
            },
            keep: {
                label: "bevel.keep",
                value: 0,
                step: [
                    "both",
                    "bevel",
                    "face"
                ]
            },
            material: {
                label: "material",
                value: 0,
                step: [
                    "Diffuse",
                    "Normals",
                    "Face orientation"
                ]
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/_/main.demo/main.demo.tsx",
        lineNumber: 69,
        columnNumber: 3
    }, this);
}
// #begin createMesh()
function createMesh(context, material, settings) {
    var geometry = new _tolokoban_tgd__rspack_import_1.TgdGeometryBox({
        sizeX: settings.sizeX,
        sizeY: settings.sizeY,
        sizeZ: settings.sizeZ,
        center: [
            settings.centerX,
            settings.centerY,
            settings.centerZ
        ],
        uvs: UVS[settings.uvs],
        bevel: settings.bevel === 1 ? {
            width: settings.width,
            segments: settings.segments,
            profileShape: settings.profileShape,
            keep: KEEP[settings.keep]
        } : undefined
    });
    return new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: geometry,
        material: material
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
12593(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(94322);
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
                    href: "docs/classes/TgdGeometryBox.html",
                    children: "TgdGeometryBox"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "A box with flat normals, centered on ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "center"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 7,
                        columnNumber: 38
                    }, this),
                    ".\nThe ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "uvs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 8,
                        columnNumber: 5
                    }, this),
                    " option maps the same texture on each face (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "\"sameOnEachFace\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 8,
                        columnNumber: 54
                    }, this),
                    "),\nor uses a texture split into 3 columns and 2 rows (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "\"3x2\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 9,
                        columnNumber: 52
                    }, this),
                    "), one area per face."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Bevel"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "bevel"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 13,
                        columnNumber: 5
                    }, this),
                    " option rounds the edges and corners, like the Bevel modifier of Blender:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 13,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdGeometryBox"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        "({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "sizeX"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "3"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "sizeY"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "sizeZ"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "bevel"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": {\n        ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "width"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0.3"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ",\n        ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "segments"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ",\n        ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "profileShape"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0.5"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
                        }, this),
                        ",\n    },\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                    lineNumber: 15,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "width"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 28,
                                columnNumber: 3
                            }, this),
                            ": the bevel amount. It cannot be greater than half the smallest size."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 28,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "segments"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 29,
                                columnNumber: 3
                            }, this),
                            ": the number of segments of the curved edges."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 29,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "profileShape"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 30,
                                columnNumber: 3
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "0.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 30,
                                columnNumber: 27
                            }, this),
                            "): the superellipse factor.\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "0.25"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 31,
                                columnNumber: 3
                            }, this),
                            " is a straight chamfer, ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "0.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 31,
                                columnNumber: 35
                            }, this),
                            " a circular arc, ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "1.0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 31,
                                columnNumber: 59
                            }, this),
                            " a square corner, and ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "0.0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 31,
                                columnNumber: 88
                            }, this),
                            " a concave one."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 30,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "keep"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 32,
                                columnNumber: 3
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "\"both\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 32,
                                columnNumber: 19
                            }, this),
                            "): ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"bevel\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 32,
                                columnNumber: 32
                            }, this),
                            " keeps only the bevel, ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"face\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                                lineNumber: 32,
                                columnNumber: 64
                            }, this),
                            " keeps only the (smaller) faces."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                        lineNumber: 32,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 28,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The normals are smooth on the bevel, but stay sharp on the 6 faces."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
                lineNumber: 34,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/box/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9ib3hfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbS1lZDEzM2MuZWZjODdiMTk3OTVmMjZkOS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvYm94L18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9ib3gvXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9ib3gvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiY3JlYXRlTWVzaCgpXCI6XCJmdW5jdGlvbiBjcmVhdGVNZXNoKFxcblxcdGNvbnRleHQ6IFRnZENvbnRleHQsXFxuXFx0bWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxcblxcdHNldHRpbmdzOiBTZXR0aW5ncyxcXG4pOiBUZ2RQYWludGVyTWVzaCB7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSBuZXcgVGdkR2VvbWV0cnlCb3goe1xcblxcdFxcdHNpemVYOiBzZXR0aW5ncy5zaXplWCxcXG5cXHRcXHRzaXplWTogc2V0dGluZ3Muc2l6ZVksXFxuXFx0XFx0c2l6ZVo6IHNldHRpbmdzLnNpemVaLFxcblxcdFxcdGNlbnRlcjogW3NldHRpbmdzLmNlbnRlclgsIHNldHRpbmdzLmNlbnRlclksIHNldHRpbmdzLmNlbnRlclpdLFxcblxcdFxcdHV2czogVVZTW3NldHRpbmdzLnV2c10sXFxuXFx0XFx0YmV2ZWw6XFxuXFx0XFx0XFx0c2V0dGluZ3MuYmV2ZWwgPT09IDFcXG5cXHRcXHRcXHRcXHQ/IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHR3aWR0aDogc2V0dGluZ3Mud2lkdGgsXFxuXFx0XFx0XFx0XFx0XFx0XFx0c2VnbWVudHM6IHNldHRpbmdzLnNlZ21lbnRzLFxcblxcdFxcdFxcdFxcdFxcdFxcdHByb2ZpbGVTaGFwZTogc2V0dGluZ3MucHJvZmlsZVNoYXBlLFxcblxcdFxcdFxcdFxcdFxcdFxcdGtlZXA6IEtFRVBbc2V0dGluZ3Mua2VlcF0sXFxuXFx0XFx0XFx0XFx0XFx0fVxcblxcdFxcdFxcdFxcdDogdW5kZWZpbmVkLFxcblxcdH0pO1xcblxcdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwgeyBnZW9tZXRyeSwgbWF0ZXJpYWwgfSk7XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcblxcdFRnZEdlb21ldHJ5Qm94LFxcblxcdHR5cGUgVGdkR2VvbWV0cnlCb3hPcHRpb25zLFxcblxcdHR5cGUgVGdkTWF0ZXJpYWwsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxcblxcdFRnZE1hdGVyaWFsTm9ybWFscyxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5pbXBvcnQgVVZHcmlkM3gyVVJMIGZyb20gXFxcIkAvYXNzZXRzL2ltYWdlL3V2LWdyaWQtM3gyLndlYnBcXFwiO1xcblxcbmNvbnN0IFVWUzogQXJyYXk8VGdkR2VvbWV0cnlCb3hPcHRpb25zW1xcXCJ1dnNcXFwiXT4gPSBbXFxcInNhbWVPbkVhY2hGYWNlXFxcIiwgXFxcIjN4MlxcXCJdO1xcbmNvbnN0IEtFRVAgPSBbXFxcImJvdGhcXFwiLCBcXFwiYmV2ZWxcXFwiLCBcXFwiZmFjZVxcXCJdIGFzIGNvbnN0O1xcblxcbnR5cGUgU2V0dGluZ3MgPSBSZWNvcmQ8XFxuXFx0fCBcXFwic2l6ZVhcXFwiXFxuXFx0fCBcXFwic2l6ZVlcXFwiXFxuXFx0fCBcXFwic2l6ZVpcXFwiXFxuXFx0fCBcXFwiY2VudGVyWFxcXCJcXG5cXHR8IFxcXCJjZW50ZXJZXFxcIlxcblxcdHwgXFxcImNlbnRlclpcXFwiXFxuXFx0fCBcXFwidXZzXFxcIlxcblxcdHwgXFxcImJldmVsXFxcIlxcblxcdHwgXFxcIndpZHRoXFxcIlxcblxcdHwgXFxcInNlZ21lbnRzXFxcIlxcblxcdHwgXFxcInByb2ZpbGVTaGFwZVxcXCJcXG5cXHR8IFxcXCJrZWVwXFxcIlxcblxcdHwgXFxcIm1hdGVyaWFsXFxcIixcXG5cXHRudW1iZXJcXG4+O1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4xLCAwLjEsIDAuMSwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UudXZHcmlkKTtcXG5cXHRjb25zdCBtYXRlcmlhbHM6IFRnZE1hdGVyaWFsW10gPSBbXFxuXFx0XFx0bmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7IGNvbG9yOiB0ZXh0dXJlLCBsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUgfSksXFxuXFx0XFx0bmV3IFRnZE1hdGVyaWFsTm9ybWFscygpLFxcblxcdFxcdG5ldyBUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbigpLFxcblxcdF07XFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KTtcXG5cXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0aW5lcnRpYVpvb206IDEwMDAsXFxuXFx0fSk7XFxuXFx0cmV0dXJuIChzZXR0aW5nczogU2V0dGluZ3MpID0+IHtcXG5cXHRcXHRzdGF0ZS5yZW1vdmVBbGwoKTtcXG5cXHRcXHRzdGF0ZS5hZGQoY3JlYXRlTWVzaChjb250ZXh0LCBtYXRlcmlhbHNbc2V0dGluZ3MubWF0ZXJpYWxdLCBzZXR0aW5ncykpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9O1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0XFx0YXNzZXRzPXt7IGltYWdlOiB7IHV2R3JpZDogVVZHcmlkM3gyVVJMIH0gfX1cXG5cXHRcXHRcXHRzZXR0aW5ncz17e1xcblxcdFxcdFxcdFxcdHNpemVYOiB7IGxhYmVsOiBcXFwic2l6ZVhcXFwiLCB2YWx1ZTogMywgbWluOiAwLjEsIG1heDogNCB9LFxcblxcdFxcdFxcdFxcdHNpemVZOiB7IGxhYmVsOiBcXFwic2l6ZVlcXFwiLCB2YWx1ZTogMiwgbWluOiAwLjEsIG1heDogNCB9LFxcblxcdFxcdFxcdFxcdHNpemVaOiB7IGxhYmVsOiBcXFwic2l6ZVpcXFwiLCB2YWx1ZTogMSwgbWluOiAwLjEsIG1heDogNCB9LFxcblxcdFxcdFxcdFxcdGNlbnRlclg6IHsgbGFiZWw6IFxcXCJjZW50ZXIgWFxcXCIsIHZhbHVlOiAtMC41LCBtaW46IC0yLCBtYXg6IDIgfSxcXG5cXHRcXHRcXHRcXHRjZW50ZXJZOiB7IGxhYmVsOiBcXFwiY2VudGVyIFlcXFwiLCB2YWx1ZTogMCwgbWluOiAtMiwgbWF4OiAyIH0sXFxuXFx0XFx0XFx0XFx0Y2VudGVyWjogeyBsYWJlbDogXFxcImNlbnRlciBaXFxcIiwgdmFsdWU6IDAsIG1pbjogLTIsIG1heDogMiB9LFxcblxcdFxcdFxcdFxcdHV2czogeyBsYWJlbDogXFxcInV2c1xcXCIsIHZhbHVlOiAxLCBzdGVwOiBbXFxcInNhbWVPbkVhY2hGYWNlXFxcIiwgXFxcIjN4MlxcXCJdIH0sXFxuXFx0XFx0XFx0XFx0YmV2ZWw6IHsgbGFiZWw6IFxcXCJiZXZlbFxcXCIsIHZhbHVlOiAxLCBzdGVwOiBbXFxcIk9mZlxcXCIsIFxcXCJPblxcXCJdIH0sXFxuXFx0XFx0XFx0XFx0d2lkdGg6IHsgbGFiZWw6IFxcXCJiZXZlbC53aWR0aFxcXCIsIHZhbHVlOiAwLjMsIG1pbjogMCwgbWF4OiAxIH0sXFxuXFx0XFx0XFx0XFx0c2VnbWVudHM6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImJldmVsLnNlZ21lbnRzXFxcIixcXG5cXHRcXHRcXHRcXHRcXHR2YWx1ZTogNCxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IDEsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiAxNixcXG5cXHRcXHRcXHRcXHRcXHRzdGVwOiAxLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0cHJvZmlsZVNoYXBlOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJiZXZlbC5wcm9maWxlU2hhcGVcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAwLjUsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAwLFxcblxcdFxcdFxcdFxcdFxcdG1heDogMSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdGtlZXA6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImJldmVsLmtlZXBcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAwLFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IFtcXFwiYm90aFxcXCIsIFxcXCJiZXZlbFxcXCIsIFxcXCJmYWNlXFxcIl0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwibWF0ZXJpYWxcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAwLFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IFtcXFwiRGlmZnVzZVxcXCIsIFxcXCJOb3JtYWxzXFxcIiwgXFxcIkZhY2Ugb3JpZW50YXRpb25cXFwiXSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cXG5mdW5jdGlvbiBjcmVhdGVNZXNoKFxcblxcdGNvbnRleHQ6IFRnZENvbnRleHQsXFxuXFx0bWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxcblxcdHNldHRpbmdzOiBTZXR0aW5ncyxcXG4pOiBUZ2RQYWludGVyTWVzaCB7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSBuZXcgVGdkR2VvbWV0cnlCb3goe1xcblxcdFxcdHNpemVYOiBzZXR0aW5ncy5zaXplWCxcXG5cXHRcXHRzaXplWTogc2V0dGluZ3Muc2l6ZVksXFxuXFx0XFx0c2l6ZVo6IHNldHRpbmdzLnNpemVaLFxcblxcdFxcdGNlbnRlcjogW3NldHRpbmdzLmNlbnRlclgsIHNldHRpbmdzLmNlbnRlclksIHNldHRpbmdzLmNlbnRlclpdLFxcblxcdFxcdHV2czogVVZTW3NldHRpbmdzLnV2c10sXFxuXFx0XFx0YmV2ZWw6XFxuXFx0XFx0XFx0c2V0dGluZ3MuYmV2ZWwgPT09IDFcXG5cXHRcXHRcXHRcXHQ/IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHR3aWR0aDogc2V0dGluZ3Mud2lkdGgsXFxuXFx0XFx0XFx0XFx0XFx0XFx0c2VnbWVudHM6IHNldHRpbmdzLnNlZ21lbnRzLFxcblxcdFxcdFxcdFxcdFxcdFxcdHByb2ZpbGVTaGFwZTogc2V0dGluZ3MucHJvZmlsZVNoYXBlLFxcblxcdFxcdFxcdFxcdFxcdFxcdGtlZXA6IEtFRVBbc2V0dGluZ3Mua2VlcF0sXFxuXFx0XFx0XFx0XFx0XFx0fVxcblxcdFxcdFxcdFxcdDogdW5kZWZpbmVkLFxcblxcdH0pO1xcblxcdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwgeyBnZW9tZXRyeSwgbWF0ZXJpYWwgfSk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkR2VvbWV0cnlCb3gsXG5cdHR5cGUgVGdkR2VvbWV0cnlCb3hPcHRpb25zLFxuXHR0eXBlIFRnZE1hdGVyaWFsLFxuXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXG5cdFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxuXHRUZ2RNYXRlcmlhbE5vcm1hbHMsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGV4dHVyZTJELFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5pbXBvcnQgVVZHcmlkM3gyVVJMIGZyb20gXCJAL2Fzc2V0cy9pbWFnZS91di1ncmlkLTN4Mi53ZWJwXCI7XG5cbmNvbnN0IFVWUzogQXJyYXk8VGdkR2VvbWV0cnlCb3hPcHRpb25zW1widXZzXCJdPiA9IFtcInNhbWVPbkVhY2hGYWNlXCIsIFwiM3gyXCJdO1xuY29uc3QgS0VFUCA9IFtcImJvdGhcIiwgXCJiZXZlbFwiLCBcImZhY2VcIl0gYXMgY29uc3Q7XG5cbnR5cGUgU2V0dGluZ3MgPSBSZWNvcmQ8XG5cdHwgXCJzaXplWFwiXG5cdHwgXCJzaXplWVwiXG5cdHwgXCJzaXplWlwiXG5cdHwgXCJjZW50ZXJYXCJcblx0fCBcImNlbnRlcllcIlxuXHR8IFwiY2VudGVyWlwiXG5cdHwgXCJ1dnNcIlxuXHR8IFwiYmV2ZWxcIlxuXHR8IFwid2lkdGhcIlxuXHR8IFwic2VnbWVudHNcIlxuXHR8IFwicHJvZmlsZVNoYXBlXCJcblx0fCBcImtlZXBcIlxuXHR8IFwibWF0ZXJpYWxcIixcblx0bnVtYmVyXG4+O1xuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSxcblx0XHRkZXB0aDogMSxcblx0fSk7XG5cdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLnV2R3JpZCk7XG5cdGNvbnN0IG1hdGVyaWFsczogVGdkTWF0ZXJpYWxbXSA9IFtcblx0XHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHsgY29sb3I6IHRleHR1cmUsIGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSB9KSxcblx0XHRuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXG5cdFx0bmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKCksXG5cdF07XG5cdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0fSk7XG5cdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XG5cdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgNCk7XG5cdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuXHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRpbmVydGlhWm9vbTogMTAwMCxcblx0fSk7XG5cdHJldHVybiAoc2V0dGluZ3M6IFNldHRpbmdzKSA9PiB7XG5cdFx0c3RhdGUucmVtb3ZlQWxsKCk7XG5cdFx0c3RhdGUuYWRkKGNyZWF0ZU1lc2goY29udGV4dCwgbWF0ZXJpYWxzW3NldHRpbmdzLm1hdGVyaWFsXSwgc2V0dGluZ3MpKTtcblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH07XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0YXNzZXRzPXt7IGltYWdlOiB7IHV2R3JpZDogVVZHcmlkM3gyVVJMIH0gfX1cblx0XHRcdHNldHRpbmdzPXt7XG5cdFx0XHRcdHNpemVYOiB7IGxhYmVsOiBcInNpemVYXCIsIHZhbHVlOiAzLCBtaW46IDAuMSwgbWF4OiA0IH0sXG5cdFx0XHRcdHNpemVZOiB7IGxhYmVsOiBcInNpemVZXCIsIHZhbHVlOiAyLCBtaW46IDAuMSwgbWF4OiA0IH0sXG5cdFx0XHRcdHNpemVaOiB7IGxhYmVsOiBcInNpemVaXCIsIHZhbHVlOiAxLCBtaW46IDAuMSwgbWF4OiA0IH0sXG5cdFx0XHRcdGNlbnRlclg6IHsgbGFiZWw6IFwiY2VudGVyIFhcIiwgdmFsdWU6IC0wLjUsIG1pbjogLTIsIG1heDogMiB9LFxuXHRcdFx0XHRjZW50ZXJZOiB7IGxhYmVsOiBcImNlbnRlciBZXCIsIHZhbHVlOiAwLCBtaW46IC0yLCBtYXg6IDIgfSxcblx0XHRcdFx0Y2VudGVyWjogeyBsYWJlbDogXCJjZW50ZXIgWlwiLCB2YWx1ZTogMCwgbWluOiAtMiwgbWF4OiAyIH0sXG5cdFx0XHRcdHV2czogeyBsYWJlbDogXCJ1dnNcIiwgdmFsdWU6IDEsIHN0ZXA6IFtcInNhbWVPbkVhY2hGYWNlXCIsIFwiM3gyXCJdIH0sXG5cdFx0XHRcdGJldmVsOiB7IGxhYmVsOiBcImJldmVsXCIsIHZhbHVlOiAxLCBzdGVwOiBbXCJPZmZcIiwgXCJPblwiXSB9LFxuXHRcdFx0XHR3aWR0aDogeyBsYWJlbDogXCJiZXZlbC53aWR0aFwiLCB2YWx1ZTogMC4zLCBtaW46IDAsIG1heDogMSB9LFxuXHRcdFx0XHRzZWdtZW50czoge1xuXHRcdFx0XHRcdGxhYmVsOiBcImJldmVsLnNlZ21lbnRzXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDQsXG5cdFx0XHRcdFx0bWluOiAxLFxuXHRcdFx0XHRcdG1heDogMTYsXG5cdFx0XHRcdFx0c3RlcDogMSxcblx0XHRcdFx0fSxcblx0XHRcdFx0cHJvZmlsZVNoYXBlOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwiYmV2ZWwucHJvZmlsZVNoYXBlXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDAuNSxcblx0XHRcdFx0XHRtaW46IDAsXG5cdFx0XHRcdFx0bWF4OiAxLFxuXHRcdFx0XHR9LFxuXHRcdFx0XHRrZWVwOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwiYmV2ZWwua2VlcFwiLFxuXHRcdFx0XHRcdHZhbHVlOiAwLFxuXHRcdFx0XHRcdHN0ZXA6IFtcImJvdGhcIiwgXCJiZXZlbFwiLCBcImZhY2VcIl0sXG5cdFx0XHRcdH0sXG5cdFx0XHRcdG1hdGVyaWFsOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwibWF0ZXJpYWxcIixcblx0XHRcdFx0XHR2YWx1ZTogMCxcblx0XHRcdFx0XHRzdGVwOiBbXCJEaWZmdXNlXCIsIFwiTm9ybWFsc1wiLCBcIkZhY2Ugb3JpZW50YXRpb25cIl0sXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG5cbi8vICNiZWdpbiBjcmVhdGVNZXNoKClcbmZ1bmN0aW9uIGNyZWF0ZU1lc2goXG5cdGNvbnRleHQ6IFRnZENvbnRleHQsXG5cdG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcblx0c2V0dGluZ3M6IFNldHRpbmdzLFxuKTogVGdkUGFpbnRlck1lc2gge1xuXHRjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeUJveCh7XG5cdFx0c2l6ZVg6IHNldHRpbmdzLnNpemVYLFxuXHRcdHNpemVZOiBzZXR0aW5ncy5zaXplWSxcblx0XHRzaXplWjogc2V0dGluZ3Muc2l6ZVosXG5cdFx0Y2VudGVyOiBbc2V0dGluZ3MuY2VudGVyWCwgc2V0dGluZ3MuY2VudGVyWSwgc2V0dGluZ3MuY2VudGVyWl0sXG5cdFx0dXZzOiBVVlNbc2V0dGluZ3MudXZzXSxcblx0XHRiZXZlbDpcblx0XHRcdHNldHRpbmdzLmJldmVsID09PSAxXG5cdFx0XHRcdD8ge1xuXHRcdFx0XHRcdFx0d2lkdGg6IHNldHRpbmdzLndpZHRoLFxuXHRcdFx0XHRcdFx0c2VnbWVudHM6IHNldHRpbmdzLnNlZ21lbnRzLFxuXHRcdFx0XHRcdFx0cHJvZmlsZVNoYXBlOiBzZXR0aW5ncy5wcm9maWxlU2hhcGUsXG5cdFx0XHRcdFx0XHRrZWVwOiBLRUVQW3NldHRpbmdzLmtlZXBdLFxuXHRcdFx0XHRcdH1cblx0XHRcdFx0OiB1bmRlZmluZWQsXG5cdH0pO1xuXHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHsgZ2VvbWV0cnksIG1hdGVyaWFsIH0pO1xufVxuLy8gI2VuZFxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQiLCJUZ2RHZW9tZXRyeUJveCIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uIiwiVGdkTWF0ZXJpYWxOb3JtYWxzIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsIlVWR3JpZDN4MlVSTCIsIlVWUyIsIktFRVAiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImNsZWFyIiwidGV4dHVyZSIsIm1hdGVyaWFscyIsInN0YXRlIiwic2V0dGluZ3MiLCJjcmVhdGVNZXNoIiwibWF0ZXJpYWwiLCJnZW9tZXRyeSIsInVuZGVmaW5lZCIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsZ0JBQWU7QUFBNHBCO0FBQzFyQixJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHNDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7O0FDQXdCO0FBRWtDO0FBQ0M7QUFFM0QsSUFBTWMsTUFBMkM7SUFBQztJQUFrQjtDQUFNO0FBQzFFLElBQU1DLE9BQU87SUFBQztJQUFRO0lBQVM7Q0FBTztBQW1CdEMsU0FBU0MsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztJQUNoRCxJQUFNQyxRQUFRLElBQUlaLCtDQUFlQSxDQUFDVSxTQUFTO1FBQzFDLE9BQU87WUFBQztZQUFLO1lBQUs7WUFBSztTQUFFO1FBQ3pCLE9BQU87SUFDUjtJQUNBLElBQU1HLFVBQVUsSUFBSVYsNENBQVlBLENBQUNPLFNBQVMsVUFBVSxDQUFDQyxPQUFPLEtBQUssQ0FBQyxNQUFNO0lBQ3hFLElBQU1HLFlBQTJCO1FBQ2hDLElBQUlqQixrREFBa0JBLENBQUM7WUFBRSxPQUFPZ0I7WUFBUyxvQkFBb0I7UUFBSztRQUNsRSxJQUFJZCxrREFBa0JBO1FBQ3RCLElBQUlELDBEQUEwQkE7S0FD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