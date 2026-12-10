"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_box_page_mdx-src_components_demo_CodeViewer_CodeViewer_m-ed133c"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9ib3hfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbS1lZDEzM2MuYmJlOTYzODRmZDY1ODBjNi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9ib3gvXy9tYWluLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL2dlb21ldHJ5L3NoYXBlL2JveC9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL2dlb21ldHJ5L3NoYXBlL2JveC9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJjcmVhdGVNZXNoKClcIjpcImZ1bmN0aW9uIGNyZWF0ZU1lc2goXFxuXFx0Y29udGV4dDogVGdkQ29udGV4dCxcXG5cXHRtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuXFx0c2V0dGluZ3M6IFNldHRpbmdzLFxcbik6IFRnZFBhaW50ZXJNZXNoIHtcXG5cXHRjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeUJveCh7XFxuXFx0XFx0c2l6ZVg6IHNldHRpbmdzLnNpemVYLFxcblxcdFxcdHNpemVZOiBzZXR0aW5ncy5zaXplWSxcXG5cXHRcXHRzaXplWjogc2V0dGluZ3Muc2l6ZVosXFxuXFx0XFx0Y2VudGVyOiBbc2V0dGluZ3MuY2VudGVyWCwgc2V0dGluZ3MuY2VudGVyWSwgc2V0dGluZ3MuY2VudGVyWl0sXFxuXFx0XFx0dXZzOiBVVlNbc2V0dGluZ3MudXZzXSxcXG5cXHRcXHRiZXZlbDpcXG5cXHRcXHRcXHRzZXR0aW5ncy5iZXZlbCA9PT0gMVxcblxcdFxcdFxcdFxcdD8ge1xcblxcdFxcdFxcdFxcdFxcdFxcdHdpZHRoOiBzZXR0aW5ncy53aWR0aCxcXG5cXHRcXHRcXHRcXHRcXHRcXHRzZWdtZW50czogc2V0dGluZ3Muc2VnbWVudHMsXFxuXFx0XFx0XFx0XFx0XFx0XFx0cHJvZmlsZVNoYXBlOiBzZXR0aW5ncy5wcm9maWxlU2hhcGUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0a2VlcDogS0VFUFtzZXR0aW5ncy5rZWVwXSxcXG5cXHRcXHRcXHRcXHRcXHR9XFxuXFx0XFx0XFx0XFx0OiB1bmRlZmluZWQsXFxuXFx0fSk7XFxuXFx0cmV0dXJuIG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7IGdlb21ldHJ5LCBtYXRlcmlhbCB9KTtcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkR2VvbWV0cnlCb3gsXFxuXFx0dHlwZSBUZ2RHZW9tZXRyeUJveE9wdGlvbnMsXFxuXFx0dHlwZSBUZ2RNYXRlcmlhbCxcXG5cXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuXFx0VGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24sXFxuXFx0VGdkTWF0ZXJpYWxOb3JtYWxzLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcbmltcG9ydCBVVkdyaWQzeDJVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC0zeDIud2VicFxcXCI7XFxuXFxuY29uc3QgVVZTOiBBcnJheTxUZ2RHZW9tZXRyeUJveE9wdGlvbnNbXFxcInV2c1xcXCJdPiA9IFtcXFwic2FtZU9uRWFjaEZhY2VcXFwiLCBcXFwiM3gyXFxcIl07XFxuY29uc3QgS0VFUCA9IFtcXFwiYm90aFxcXCIsIFxcXCJiZXZlbFxcXCIsIFxcXCJmYWNlXFxcIl0gYXMgY29uc3Q7XFxuXFxudHlwZSBTZXR0aW5ncyA9IFJlY29yZDxcXG5cXHR8IFxcXCJzaXplWFxcXCJcXG5cXHR8IFxcXCJzaXplWVxcXCJcXG5cXHR8IFxcXCJzaXplWlxcXCJcXG5cXHR8IFxcXCJjZW50ZXJYXFxcIlxcblxcdHwgXFxcImNlbnRlcllcXFwiXFxuXFx0fCBcXFwiY2VudGVyWlxcXCJcXG5cXHR8IFxcXCJ1dnNcXFwiXFxuXFx0fCBcXFwiYmV2ZWxcXFwiXFxuXFx0fCBcXFwid2lkdGhcXFwiXFxuXFx0fCBcXFwic2VnbWVudHNcXFwiXFxuXFx0fCBcXFwicHJvZmlsZVNoYXBlXFxcIlxcblxcdHwgXFxcImtlZXBcXFwiXFxuXFx0fCBcXFwibWF0ZXJpYWxcXFwiLFxcblxcdG51bWJlclxcbj47XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGFzc2V0cy5pbWFnZS51dkdyaWQpO1xcblxcdGNvbnN0IG1hdGVyaWFsczogVGdkTWF0ZXJpYWxbXSA9IFtcXG5cXHRcXHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHsgY29sb3I6IHRleHR1cmUsIGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSB9KSxcXG5cXHRcXHRuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKCksXFxuXFx0XFx0bmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKCksXFxuXFx0XTtcXG5cXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKTtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpO1xcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRpbmVydGlhWm9vbTogMTAwMCxcXG5cXHR9KTtcXG5cXHRyZXR1cm4gKHNldHRpbmdzOiBTZXR0aW5ncykgPT4ge1xcblxcdFxcdHN0YXRlLnJlbW92ZUFsbCgpO1xcblxcdFxcdHN0YXRlLmFkZChjcmVhdGVNZXNoKGNvbnRleHQsIG1hdGVyaWFsc1tzZXR0aW5ncy5tYXRlcmlhbF0sIHNldHRpbmdzKSk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH07XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRhc3NldHM9e3sgaW1hZ2U6IHsgdXZHcmlkOiBVVkdyaWQzeDJVUkwgfSB9fVxcblxcdFxcdFxcdHNldHRpbmdzPXt7XFxuXFx0XFx0XFx0XFx0c2l6ZVg6IHsgbGFiZWw6IFxcXCJzaXplWFxcXCIsIHZhbHVlOiAzLCBtaW46IDAuMSwgbWF4OiA0IH0sXFxuXFx0XFx0XFx0XFx0c2l6ZVk6IHsgbGFiZWw6IFxcXCJzaXplWVxcXCIsIHZhbHVlOiAyLCBtaW46IDAuMSwgbWF4OiA0IH0sXFxuXFx0XFx0XFx0XFx0c2l6ZVo6IHsgbGFiZWw6IFxcXCJzaXplWlxcXCIsIHZhbHVlOiAxLCBtaW46IDAuMSwgbWF4OiA0IH0sXFxuXFx0XFx0XFx0XFx0Y2VudGVyWDogeyBsYWJlbDogXFxcImNlbnRlciBYXFxcIiwgdmFsdWU6IC0wLjUsIG1pbjogLTIsIG1heDogMiB9LFxcblxcdFxcdFxcdFxcdGNlbnRlclk6IHsgbGFiZWw6IFxcXCJjZW50ZXIgWVxcXCIsIHZhbHVlOiAwLCBtaW46IC0yLCBtYXg6IDIgfSxcXG5cXHRcXHRcXHRcXHRjZW50ZXJaOiB7IGxhYmVsOiBcXFwiY2VudGVyIFpcXFwiLCB2YWx1ZTogMCwgbWluOiAtMiwgbWF4OiAyIH0sXFxuXFx0XFx0XFx0XFx0dXZzOiB7IGxhYmVsOiBcXFwidXZzXFxcIiwgdmFsdWU6IDEsIHN0ZXA6IFtcXFwic2FtZU9uRWFjaEZhY2VcXFwiLCBcXFwiM3gyXFxcIl0gfSxcXG5cXHRcXHRcXHRcXHRiZXZlbDogeyBsYWJlbDogXFxcImJldmVsXFxcIiwgdmFsdWU6IDEsIHN0ZXA6IFtcXFwiT2ZmXFxcIiwgXFxcIk9uXFxcIl0gfSxcXG5cXHRcXHRcXHRcXHR3aWR0aDogeyBsYWJlbDogXFxcImJldmVsLndpZHRoXFxcIiwgdmFsdWU6IDAuMywgbWluOiAwLCBtYXg6IDEgfSxcXG5cXHRcXHRcXHRcXHRzZWdtZW50czoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwiYmV2ZWwuc2VnbWVudHNcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiA0LFxcblxcdFxcdFxcdFxcdFxcdG1pbjogMSxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6IDE2LFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IDEsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRwcm9maWxlU2hhcGU6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImJldmVsLnByb2ZpbGVTaGFwZVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDAuNSxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IDAsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiAxLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0a2VlcDoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwiYmV2ZWwua2VlcFxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDAsXFxuXFx0XFx0XFx0XFx0XFx0c3RlcDogW1xcXCJib3RoXFxcIiwgXFxcImJldmVsXFxcIiwgXFxcImZhY2VcXFwiXSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJtYXRlcmlhbFxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDAsXFxuXFx0XFx0XFx0XFx0XFx0c3RlcDogW1xcXCJEaWZmdXNlXFxcIiwgXFxcIk5vcm1hbHNcXFwiLCBcXFwiRmFjZSBvcmllbnRhdGlvblxcXCJdLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblxcbmZ1bmN0aW9uIGNyZWF0ZU1lc2goXFxuXFx0Y29udGV4dDogVGdkQ29udGV4dCxcXG5cXHRtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuXFx0c2V0dGluZ3M6IFNldHRpbmdzLFxcbik6IFRnZFBhaW50ZXJNZXNoIHtcXG5cXHRjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeUJveCh7XFxuXFx0XFx0c2l6ZVg6IHNldHRpbmdzLnNpemVYLFxcblxcdFxcdHNpemVZOiBzZXR0aW5ncy5zaXplWSxcXG5cXHRcXHRzaXplWjogc2V0dGluZ3Muc2l6ZVosXFxuXFx0XFx0Y2VudGVyOiBbc2V0dGluZ3MuY2VudGVyWCwgc2V0dGluZ3MuY2VudGVyWSwgc2V0dGluZ3MuY2VudGVyWl0sXFxuXFx0XFx0dXZzOiBVVlNbc2V0dGluZ3MudXZzXSxcXG5cXHRcXHRiZXZlbDpcXG5cXHRcXHRcXHRzZXR0aW5ncy5iZXZlbCA9PT0gMVxcblxcdFxcdFxcdFxcdD8ge1xcblxcdFxcdFxcdFxcdFxcdFxcdHdpZHRoOiBzZXR0aW5ncy53aWR0aCxcXG5cXHRcXHRcXHRcXHRcXHRcXHRzZWdtZW50czogc2V0dGluZ3Muc2VnbWVudHMsXFxuXFx0XFx0XFx0XFx0XFx0XFx0cHJvZmlsZVNoYXBlOiBzZXR0aW5ncy5wcm9maWxlU2hhcGUsXFxuXFx0XFx0XFx0XFx0XFx0XFx0a2VlcDogS0VFUFtzZXR0aW5ncy5rZWVwXSxcXG5cXHRcXHRcXHRcXHRcXHR9XFxuXFx0XFx0XFx0XFx0OiB1bmRlZmluZWQsXFxuXFx0fSk7XFxuXFx0cmV0dXJuIG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7IGdlb21ldHJ5LCBtYXRlcmlhbCB9KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2RHZW9tZXRyeUJveCxcblx0dHlwZSBUZ2RHZW9tZXRyeUJveE9wdGlvbnMsXG5cdHR5cGUgVGdkTWF0ZXJpYWwsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24sXG5cdFRnZE1hdGVyaWFsTm9ybWFscyxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcbmltcG9ydCBVVkdyaWQzeDJVUkwgZnJvbSBcIkAvYXNzZXRzL2ltYWdlL3V2LWdyaWQtM3gyLndlYnBcIjtcblxuY29uc3QgVVZTOiBBcnJheTxUZ2RHZW9tZXRyeUJveE9wdGlvbnNbXCJ1dnNcIl0+ID0gW1wic2FtZU9uRWFjaEZhY2VcIiwgXCIzeDJcIl07XG5jb25zdCBLRUVQID0gW1wiYm90aFwiLCBcImJldmVsXCIsIFwiZmFjZVwiXSBhcyBjb25zdDtcblxudHlwZSBTZXR0aW5ncyA9IFJlY29yZDxcblx0fCBcInNpemVYXCJcblx0fCBcInNpemVZXCJcblx0fCBcInNpemVaXCJcblx0fCBcImNlbnRlclhcIlxuXHR8IFwiY2VudGVyWVwiXG5cdHwgXCJjZW50ZXJaXCJcblx0fCBcInV2c1wiXG5cdHwgXCJiZXZlbFwiXG5cdHwgXCJ3aWR0aFwiXG5cdHwgXCJzZWdtZW50c1wiXG5cdHwgXCJwcm9maWxlU2hhcGVcIlxuXHR8IFwia2VlcFwiXG5cdHwgXCJtYXRlcmlhbFwiLFxuXHRudW1iZXJcbj47XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UudXZHcmlkKTtcblx0Y29uc3QgbWF0ZXJpYWxzOiBUZ2RNYXRlcmlhbFtdID0gW1xuXHRcdG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoeyBjb2xvcjogdGV4dHVyZSwgbG9ja0xpZ2h0c1RvQ2FtZXJhOiB0cnVlIH0pLFxuXHRcdG5ldyBUZ2RNYXRlcmlhbE5vcm1hbHMoKSxcblx0XHRuZXcgVGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24oKSxcblx0XTtcblx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHR9KTtcblx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKTtcblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KTtcblx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XG5cdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdGluZXJ0aWFab29tOiAxMDAwLFxuXHR9KTtcblx0cmV0dXJuIChzZXR0aW5nczogU2V0dGluZ3MpID0+IHtcblx0XHRzdGF0ZS5yZW1vdmVBbGwoKTtcblx0XHRzdGF0ZS5hZGQoY3JlYXRlTWVzaChjb250ZXh0LCBtYXRlcmlhbHNbc2V0dGluZ3MubWF0ZXJpYWxdLCBzZXR0aW5ncykpO1xuXHRcdGNvbnRleHQucGFpbnQoKTtcblx0fTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGdpem1vXG5cdFx0XHRhc3NldHM9e3sgaW1hZ2U6IHsgdXZHcmlkOiBVVkdyaWQzeDJVUkwgfSB9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0c2l6ZVg6IHsgbGFiZWw6IFwic2l6ZVhcIiwgdmFsdWU6IDMsIG1pbjogMC4xLCBtYXg6IDQgfSxcblx0XHRcdFx0c2l6ZVk6IHsgbGFiZWw6IFwic2l6ZVlcIiwgdmFsdWU6IDIsIG1pbjogMC4xLCBtYXg6IDQgfSxcblx0XHRcdFx0c2l6ZVo6IHsgbGFiZWw6IFwic2l6ZVpcIiwgdmFsdWU6IDEsIG1pbjogMC4xLCBtYXg6IDQgfSxcblx0XHRcdFx0Y2VudGVyWDogeyBsYWJlbDogXCJjZW50ZXIgWFwiLCB2YWx1ZTogLTAuNSwgbWluOiAtMiwgbWF4OiAyIH0sXG5cdFx0XHRcdGNlbnRlclk6IHsgbGFiZWw6IFwiY2VudGVyIFlcIiwgdmFsdWU6IDAsIG1pbjogLTIsIG1heDogMiB9LFxuXHRcdFx0XHRjZW50ZXJaOiB7IGxhYmVsOiBcImNlbnRlciBaXCIsIHZhbHVlOiAwLCBtaW46IC0yLCBtYXg6IDIgfSxcblx0XHRcdFx0dXZzOiB7IGxhYmVsOiBcInV2c1wiLCB2YWx1ZTogMSwgc3RlcDogW1wic2FtZU9uRWFjaEZhY2VcIiwgXCIzeDJcIl0gfSxcblx0XHRcdFx0YmV2ZWw6IHsgbGFiZWw6IFwiYmV2ZWxcIiwgdmFsdWU6IDEsIHN0ZXA6IFtcIk9mZlwiLCBcIk9uXCJdIH0sXG5cdFx0XHRcdHdpZHRoOiB7IGxhYmVsOiBcImJldmVsLndpZHRoXCIsIHZhbHVlOiAwLjMsIG1pbjogMCwgbWF4OiAxIH0sXG5cdFx0XHRcdHNlZ21lbnRzOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwiYmV2ZWwuc2VnbWVudHNcIixcblx0XHRcdFx0XHR2YWx1ZTogNCxcblx0XHRcdFx0XHRtaW46IDEsXG5cdFx0XHRcdFx0bWF4OiAxNixcblx0XHRcdFx0XHRzdGVwOiAxLFxuXHRcdFx0XHR9LFxuXHRcdFx0XHRwcm9maWxlU2hhcGU6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJiZXZlbC5wcm9maWxlU2hhcGVcIixcblx0XHRcdFx0XHR2YWx1ZTogMC41LFxuXHRcdFx0XHRcdG1pbjogMCxcblx0XHRcdFx0XHRtYXg6IDEsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdGtlZXA6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJiZXZlbC5rZWVwXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDAsXG5cdFx0XHRcdFx0c3RlcDogW1wiYm90aFwiLCBcImJldmVsXCIsIFwiZmFjZVwiXSxcblx0XHRcdFx0fSxcblx0XHRcdFx0bWF0ZXJpYWw6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJtYXRlcmlhbFwiLFxuXHRcdFx0XHRcdHZhbHVlOiAwLFxuXHRcdFx0XHRcdHN0ZXA6IFtcIkRpZmZ1c2VcIiwgXCJOb3JtYWxzXCIsIFwiRmFjZSBvcmllbnRhdGlvblwiXSxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cblxuLy8gI2JlZ2luIGNyZWF0ZU1lc2goKVxuZnVuY3Rpb24gY3JlYXRlTWVzaChcblx0Y29udGV4dDogVGdkQ29udGV4dCxcblx0bWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxuXHRzZXR0aW5nczogU2V0dGluZ3MsXG4pOiBUZ2RQYWludGVyTWVzaCB7XG5cdGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5Qm94KHtcblx0XHRzaXplWDogc2V0dGluZ3Muc2l6ZVgsXG5cdFx0c2l6ZVk6IHNldHRpbmdzLnNpemVZLFxuXHRcdHNpemVaOiBzZXR0aW5ncy5zaXplWixcblx0XHRjZW50ZXI6IFtzZXR0aW5ncy5jZW50ZXJYLCBzZXR0aW5ncy5jZW50ZXJZLCBzZXR0aW5ncy5jZW50ZXJaXSxcblx0XHR1dnM6IFVWU1tzZXR0aW5ncy51dnNdLFxuXHRcdGJldmVsOlxuXHRcdFx0c2V0dGluZ3MuYmV2ZWwgPT09IDFcblx0XHRcdFx0PyB7XG5cdFx0XHRcdFx0XHR3aWR0aDogc2V0dGluZ3Mud2lkdGgsXG5cdFx0XHRcdFx0XHRzZWdtZW50czogc2V0dGluZ3Muc2VnbWVudHMsXG5cdFx0XHRcdFx0XHRwcm9maWxlU2hhcGU6IHNldHRpbmdzLnByb2ZpbGVTaGFwZSxcblx0XHRcdFx0XHRcdGtlZXA6IEtFRVBbc2V0dGluZ3Mua2VlcF0sXG5cdFx0XHRcdFx0fVxuXHRcdFx0XHQ6IHVuZGVmaW5lZCxcblx0fSk7XG5cdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwgeyBnZW9tZXRyeSwgbWF0ZXJpYWwgfSk7XG59XG4vLyAjZW5kXG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsIlRnZEdlb21ldHJ5Qm94IiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24iLCJUZ2RNYXRlcmlhbE5vcm1hbHMiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiVVZHcmlkM3gyVVJMIiwiVVZTIiwiS0VFUCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY2xlYXIiLCJ0ZXh0dXJlIiwibWF0ZXJpYWxzIiwic3RhdGUiLCJzZXR0aW5ncyIsImNyZWF0ZU1lc2giLCJtYXRlcmlhbCIsImdlb21ldHJ5IiwidW5kZWZpbmVkIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ25CO0FBRTlCLElBQU1FLFFBQVE7SUFBQyxnQkFBZTtBQUE0cEI7QUFDMXJCLElBQU1DLE9BQU87QUFFRSxTQUFTQztJQUNwQixxQkFBTzs7MEJBQ0gsa0RBQUM7Z0JBQUksV0FBVTswQkFBWSxnRUFBQ0gsc0NBQUlBOzs7Ozs7Ozs7OzBCQUNoQyxrREFBQ0QscURBQVFBO2dCQUFDLE9BQU9FO2dCQUFPLE1BQU1DOzs7Ozs7OztBQUV0Qzs7Ozs7Ozs7Ozs7Ozs7QUNBd0I7QUFFa0M7QUFDQztBQUUzRCxJQUFNYyxNQUEyQztJQUFDO0lBQWtCO0NBQU07QUFDMUUsSUFBTUMsT0FBTztJQUFDO0lBQVE7SUFBUztDQUFPO0FBbUJ0QyxTQUFTQyxLQUFLQyxPQUFtQixFQUFFQyxNQUFjO0lBQ2hELElBQU1DLFFBQVEsSUFBSVosK0NBQWVBLENBQUNVLFNBQVM7UUFDMUMsT0FBTztZQUFDO1lBQUs7WUFBSztZQUFLO1NBQUU7UUFDekIsT0FBTztJQUNSO0lBQ0EsSUFBTUcsVUFBVSxJQUFJViw0Q0FBWUEsQ0FBQ08sU0FBUyxVQUFVLENBQUNDLE9BQU8sS0FBSyxDQUFDLE1BQU07SUFDeEUsSUFBTUcsWUFBMkI7UUFDaEMsSUFBSWpCLGtEQUFrQkEsQ0FBQztZQUFFLE9BQU9nQjtZQUFTLG9CQUFvQjtRQUFLO1FBQ2xFLElBQUlkLGtEQUFrQkE7UUFDdEIsSUFBSUQsMERBQTBCQTtLQUM5QjtJQUNELElBQU1pQixRQUFRLElBQUliLCtDQUFlQSxDQUFDUSxTQUFTO1FBQzFDLE9BQU9OLHFEQUFxQjtJQUM3QjtJQUNBTSxRQUFRLEdBQUcsQ0FBQ0UsT0FBT0c7SUFDbkJMLFFBQVEsTUFBTSxDQUFDLGdCQUFnQixDQUFDLEdBQUc7SUFDbkMsSUFBSWYsd0RBQXdCQSxDQUFDZSxTQUFTO1FBQ3JDLGNBQWM7UUFDZCxhQUFhO0lBQ2Q7SUFDQSxPQUFPLFNBQUNNO1FBQ1BELE1BQU0sU0FBUztRQUNmQSxNQUFNLEdBQUcsQ0FBQ0UsV0FBV1AsU0FBU0ksU0FBUyxDQUFDRSxTQUFTLFFBQVEsQ0FBQyxFQUFFQTtRQUM1RE4sUUFBUSxLQUFLO0lBQ2Q7QUFDRDtBQUVlLFNBQVNuQjtJQUN2QixxQkFDQyxrREFBQ2MsZ0RBQUlBO1FBQ0osU0FBU0k7UUFDVCxLQUFLO1FBQ0wsUUFBUTtZQUFFLE9BQU87Z0JBQUUsUUFBUUgsK0NBQVlBO1lBQUM7UUFBRTtRQUMxQyxVQUFVO1lBQ1QsT0FBTztnQkFBRSxPQUFPO2dCQUFTLE9BQU87Z0JBQUcsS0FBSztnQkFBSyxLQUFLO1lBQUU7WUFDcEQsT0FBTztnQkFBRSxPQUFPO2dCQUFTLE9BQU87Z0JBQUcsS0FBSztnQkFBSyxLQUFLO1lBQUU7WUFDcEQsT0FBTztnQkFBRSxPQUFPO2dCQUFTLE9BQU87Z0JBQUcsS0FBSztnQkFBSyxLQUFLO1lBQUU7WUFDcEQsU0FBUztnQkFBRSxPQUFPO2dCQUFZLE9BQU8sQ0FBQztnQkFBSyxLQUFLLENBQUM7Z0JBQUcsS0FBSztZQUFFO1lBQzNELFNBQVM7Z0JBQUUsT0FBTztnQkFBWSxPQUFPO2dCQUFHLEtBQUssQ0FBQztnQkFBRyxLQUFLO1lBQUU7WUFDeEQsU0FBUztnQkFBRSxPQUFPO2dCQUFZLE9BQU87Z0JBQUcsS0FBSyxDQUFDO2dCQUFHLEtBQUs7WUFBRTtZQUN4RCxLQUFLO2dCQUFFLE9BQU87Z0JBQU8sT0FBTztnQkFBRyxNQUFNO29CQUFDO29CQUFrQjtpQkFBTTtZQUFDO1lBQy9ELE9BQU87Z0JBQUUsT0FBTztnQkFBUyxPQUFPO2dCQUFHLE1BQU07b0JBQUM7b0JBQU87aUJBQUs7WUFBQztZQUN2RCxPQUFPO2dCQUFFLE9BQU87Z0JBQWUsT0FBTztnQkFBSyxLQUFLO2dCQUFHLEtBQUs7WUFBRTtZQUMxRCxVQUFVO2dCQUNULE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxLQUFLO2dCQUNMLEtBQUs7Z0JBQ0wsTUFBTTtZQUNQO1lBQ0EsY0FBYztnQkFDYixPQUFPO2dCQUNQLE9BQU87Z0JBQ1AsS0FBSztnQkFDTCxLQUFLO1lBQ047WUFDQSxNQUFNO2dCQUNMLE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxNQUFNO29CQUFDO29CQUFRO29CQUFTO2lCQUFPO1lBQ2hDO1lBQ0EsVUFBVTtnQkFDVCxPQUFPO2dCQUNQLE9BQU87Z0JBQ1AsTUFBTTtvQkFBQztvQkFBVztvQkFBVztpQkFBbUI7WUFDakQ7UUFDRDs7Ozs7O0FBR0g7QUFFQSxzQkFBc0I7QUFDdEIsU0FBU1csV0FDUlAsT0FBbUIsRUFDbkJRLFFBQXFCLEVBQ3JCRixRQUFrQjtJQUVsQixJQUFNRyxXQUFXLElBQUl2Qiw4Q0FBY0EsQ0FBQztRQUNuQyxPQUFPb0IsU0FBUyxLQUFLO1FBQ3JCLE9BQU9BLFNBQVMsS0FBSztRQUNyQixPQUFPQSxTQUFTLEtBQUs7UUFDckIsUUFBUTtZQUFDQSxTQUFTLE9BQU87WUFBRUEsU0FBUyxPQUFPO1lBQUVBLFNBQVMsT0FBTztTQUFDO1FBQzlELEtBQUtULEdBQUcsQ0FBQ1MsU0FBUyxHQUFHLENBQUM7UUFDdEIsT0FDQ0EsU0FBUyxLQUFLLEtBQUssSUFDaEI7WUFDQSxPQUFPQSxTQUFTLEtBQUs7WUFDckIsVUFBVUEsU0FBUyxRQUFRO1lBQzNCLGNBQWNBLFNBQVMsWUFBWTtZQUNuQyxNQUFNUixJQUFJLENBQUNRLFNBQVMsSUFBSSxDQUFDO1FBQzFCLElBQ0NJO0lBQ0w7SUFDQSxPQUFPLElBQUluQiw4Q0FBY0EsQ0FBQ1MsU0FBUztRQUFFUyxVQUFBQTtRQUFVRCxVQUFBQTtJQUFTO0FBQ3pELEVBQ0EsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN0SW1DO0FBQ2pCO0FBQ2E7QUFDRztBQUV6Qzs7Q0FFQyxHQUNELElBQU1PLGVBQWU7QUFTckI7Ozs7Q0FJQyxHQUNjLFNBQVNuQyxTQUFTb0MsS0FBOEI7UUFBNUJDLFFBQUZELE1BQUVDLE9BQU9DLE9BQVRGLE1BQVNFO0lBQ3pDLElBQU1DLFFBQVFDLGNBQWNMO0lBQzVCLElBQWdDTSxtQ0FBQUEseUNBQWMsQ0FBQztlQUFNLENBQUNDLFFBQVFQO1lBQXZEUSxXQUF5QkYsb0JBQWZHLGNBQWVIO0lBQ2hDLElBQWdDSSxvQ0FBQUEseUNBQWMsQ0FBQyxZQUF4Q0MsV0FBeUJELHFCQUFmRSxjQUFlRjtJQUNoQyxJQUFNRyxVQUFVTCxZQUFZLENBQUNKO0lBQzdCLHFCQUNDLGtEQUFDO1FBQUksV0FBWSxjQUE0QixPQUFmTCx5REFBYzs7MEJBQzNDLGtEQUFDO2dCQUFJLFdBQVdBLHdEQUFhOztvQkFDM0JLLHVCQUNBLGtEQUFDUix5Q0FBVUE7d0JBQUMsU0FBUTt3QkFBV2tCLFNBQVMsU0FBVEE7bUNBQWVMLFlBQVksQ0FBQ0Q7O2tDQUN6REEsV0FBVyxjQUFjOzs7Ozs7b0JBRzNCSyx5QkFDQSxrREFBQ2pCLHlDQUFVQTt3QkFBQyxTQUFRO3dCQUFXa0IsU0FBUyxTQUFUQTttQ0FBZUYsWUFBWSxDQUFDRDs7a0NBQ3pEQSxXQUFXLHNCQUFzQjs7Ozs7Ozs7Ozs7O1lBSXBDRSx5QkFBVyxrREFBQ2YsdUNBQVVBO2dCQUFDLFVBQVM7Z0JBQU0sT0FBT2EsV0FBV1IsT0FBT0Q7Ozs7Ozs7Ozs7OztBQUduRTtBQUVBLFNBQVNLLFFBQVFRLEtBQWE7SUFDN0IsT0FBTyxPQUFPQyxXQUFXLGVBQWVBLE9BQU8sVUFBVSxDQUFDRCxPQUFPLE9BQU87QUFDekU7QUFFQSxTQUFTVixjQUFjVSxLQUFhO0lBQ25DLE9BQU9sQixxREFBMEIsQ0FDaEMsU0FBQ29CO1FBQ0EsSUFBTUMsUUFBUUYsT0FBTyxVQUFVLENBQUNEO1FBQ2hDRyxNQUFNLGdCQUFnQixDQUFDLFVBQVVEO1FBQ2pDLE9BQU87bUJBQU1DLE1BQU0sbUJBQW1CLENBQUMsVUFBVUQ7O0lBQ2xELEdBQ0E7ZUFBTVYsUUFBUVE7O0FBRWhCOzs7Ozs7Ozs7O0FDM0RvQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDQW5COzs7Ozs7Ozs7Ozs7Ozs7Ozs7OzhCQUVkOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztvQkFJSDtvQkFBQTtrQ0FBcUM7Ozs7OztvQkFBUTtvQkFBQTtrQ0FDekM7Ozs7OztvQkFBSztvQkFBQTtrQ0FBNEM7Ozs7OztvQkFBa0I7b0JBQUE7a0NBQ3BCOzs7Ozs7b0JBQU87aUJBQUE7Ozs7Ozs7OzBCQUV2RDs7Ozs7Ozs7O29CQUVIO29CQUFBO2tDQUFJOzs7Ozs7b0JBQU87aUJBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzswQ0FlVDs7Ozs7OzRCQUFPO3lCQUFBOzs7Ozs7Ozs7OzBDQUNQOzs7Ozs7NEJBQVU7eUJBQUE7Ozs7Ozs7Ozs7MENBQ1Y7Ozs7Ozs0QkFBYzs0QkFBQTswQ0FBWTs7Ozs7OzRCQUFLOzRCQUFBOzBDQUM3Qjs7Ozs7OzRCQUFNOzRCQUFBOzBDQUEwQjs7Ozs7OzRCQUFLOzRCQUFBOzBDQUFtQjs7Ozs7OzRCQUFLOzRCQUFBOzBDQUF3Qjs7Ozs7OzRCQUFLO3lCQUFBOzs7Ozs7Ozs7OzBDQUM1Rjs7Ozs7OzRCQUFNOzRCQUFBOzBDQUFZOzs7Ozs7NEJBQVE7NEJBQUE7MENBQUc7Ozs7Ozs0QkFBUzs0QkFBQTswQ0FBdUI7Ozs7Ozs0QkFBUTt5QkFBQTs7Ozs7Ozs7Ozs7Ozs7OzBCQUV2RTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2pDQTtBQUNBLFlBQVksZUFBZTtBQUMzQixZQUFZLG9DQUFvQztBQUNoRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxXQUFXLHlCQUF5QjtBQUNwQztBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ0E7QUFDQTtBQUNBLGNBQWMsOEJBQThCO0FBQzVDO0FBQ0EsY0FBYyw4REFBOEQ7QUFDNUU7QUFDQSxjQUFjLDRCQUE0QjtBQUMxQztBQUNBOztBQUV5Qjs7QUFFekIsV0FBVyx5QkFBeUI7QUFDcEM7O0FBRUEsbUJBQW1CLG9DQUFtQjs7QUFFdEM7QUFDQTtBQUNBO0FBQ0EsV0FBVyw4REFBOEQ7QUFDekU7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNPO0FBQ1AsNEJBQTRCLGlDQUFnQjs7QUFFNUM7QUFDQSxTQUFTLDhCQUFhO0FBQ3RCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsY0FBYztBQUNkLEtBQUs7QUFDTDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsV0FBVyxpQkFBaUI7QUFDNUI7QUFDQSxhQUFhO0FBQ2I7QUFDQSxlQUFlO0FBQ2Y7QUFDTztBQUNQLGFBQWEseUJBQXlCO0FBQ3RDOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTs7QUFFQSxTQUFTLG9DQUFtQjtBQUM1QjtBQUNBLEtBQUsscUJBQXFCO0FBQzFCO0FBQ0E7QUFDQSJ9