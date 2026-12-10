"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_segments_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_c-b6ace9"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
48467(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _segments_demo__rspack_import_2 = __webpack_require__(47006);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tcontext.camera.transfo.distance = 75\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tmaxZoom: 10,\n\t\tminZoom: 0.01,\n\t\tspeedZoom: 1,\n\t})\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.1, 0.1, 1],\n\t\tdepth: 1,\n\t})\n\tconst radius = 10\n\tconst width = 50\n\tconst data1 = new TgdPainterSegmentsData()\n\tconst nodes1: ArrayNumber4[] = [[0, -1000, 0, 0]]\n\tfor (let step = -width; step < width; step++) {\n\t\tconst ang = step * 0.5\n\t\tconst r = radius * Math.cos((step * Math.PI * 0.5) / width)\n\t\tconst x = r * Math.cos(ang)\n\t\tconst y = step * 0.2\n\t\tconst z = r * Math.sin(ang)\n\t\tconst thickness = Math.max(0, 1.0 - Math.abs(step) / width)\n\t\tnodes1.push([x, y, z, thickness])\n\t}\n\tnodes1.push([0, 1000, 0, 0])\n\tfor (let i = 1; i < nodes1.length; i++) {\n\t\tconst uv0: ArrayNumber2 = [(i - 0.5) / (nodes1.length + 1), 0]\n\t\tconst uv1: ArrayNumber2 = [(i + 0.5) / (nodes1.length + 1), 0]\n\t\tdata1.add(nodes1[i - 1], nodes1[i], uv0, uv1)\n\t}\n\tconst palette = new TgdTexture2D(context).loadBitmap(\n\t\ttgdCanvasCreatePalette([\"#f44\", \"#ff4\", \"#4f4\", \"#4ff\", \"#44f\"]),\n\t)\n\tconst material2 = new TgdMaterialFlatTexture({\n\t\ttexture: palette,\n\t})\n\tconst material = TgdMaterial.extends(material2, {\n\t\tvertexShaderCode: [\"varUV = uv;\"],\n\t\tfragmentShaderCode: [\"return texture(uniTextureColor, varUV);\"],\n\t})\n\tconsole.log(\"🐞 [segments.demo@62] material =\", material) // @FIXME: Remove this line written on 2026-06-05 at 14:33\n\tconst segments = new TgdPainterSegments(context, {\n\t\tdataset: data1.makeDataset,\n\t\troundness: 16,\n\t\tminRadius: 2,\n\t\tmaterial,\n\t})\n\tsegments.debug()\n\tsegments.transfo.orbitAroundZ(tgdCalcDegToRad(90))\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: \"less\",\n\t\tchildren: [segments],\n\t})\n\tcontext.add(clear, state)\n\tcontext.paint()"
};
var FULL = "import {\n\ttype ArrayNumber2,\n\ttype ArrayNumber4,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterial,\n\tTgdMaterialDiffuse,\n\tTgdMaterialFlatTexture,\n\tTgdPainterClear,\n\tTgdPainterSegments,\n\tTgdPainterSegmentsData,\n\tTgdPainterState,\n\tTgdTexture2D,\n\ttgdCalcDegToRad,\n\ttgdCalcRadToDeg,\n\ttgdCanvasCreatePalette,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\"\nimport View from \"@/components/demo/Tgd\"\n\nfunction init(context: TgdContext) {\n\tcontext.camera.transfo.distance = 75\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tmaxZoom: 10,\n\t\tminZoom: 0.01,\n\t\tspeedZoom: 1,\n\t})\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.1, 0.1, 1],\n\t\tdepth: 1,\n\t})\n\tconst radius = 10\n\tconst width = 50\n\tconst data1 = new TgdPainterSegmentsData()\n\tconst nodes1: ArrayNumber4[] = [[0, -1000, 0, 0]]\n\tfor (let step = -width; step < width; step++) {\n\t\tconst ang = step * 0.5\n\t\tconst r = radius * Math.cos((step * Math.PI * 0.5) / width)\n\t\tconst x = r * Math.cos(ang)\n\t\tconst y = step * 0.2\n\t\tconst z = r * Math.sin(ang)\n\t\tconst thickness = Math.max(0, 1.0 - Math.abs(step) / width)\n\t\tnodes1.push([x, y, z, thickness])\n\t}\n\tnodes1.push([0, 1000, 0, 0])\n\tfor (let i = 1; i < nodes1.length; i++) {\n\t\tconst uv0: ArrayNumber2 = [(i - 0.5) / (nodes1.length + 1), 0]\n\t\tconst uv1: ArrayNumber2 = [(i + 0.5) / (nodes1.length + 1), 0]\n\t\tdata1.add(nodes1[i - 1], nodes1[i], uv0, uv1)\n\t}\n\tconst palette = new TgdTexture2D(context).loadBitmap(\n\t\ttgdCanvasCreatePalette([\"#f44\", \"#ff4\", \"#4f4\", \"#4ff\", \"#44f\"]),\n\t)\n\tconst material2 = new TgdMaterialFlatTexture({\n\t\ttexture: palette,\n\t})\n\tconst material = TgdMaterial.extends(material2, {\n\t\tvertexShaderCode: [\"varUV = uv;\"],\n\t\tfragmentShaderCode: [\"return texture(uniTextureColor, varUV);\"],\n\t})\n\tconsole.log(\"🐞 [segments.demo@62] material =\", material) // @FIXME: Remove this line written on 2026-06-05 at 14:33\n\tconst segments = new TgdPainterSegments(context, {\n\t\tdataset: data1.makeDataset,\n\t\troundness: 16,\n\t\tminRadius: 2,\n\t\tmaterial,\n\t})\n\tsegments.debug()\n\tsegments.transfo.orbitAroundZ(tgdCalcDegToRad(90))\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: \"less\",\n\t\tchildren: [segments],\n\t})\n\tcontext.add(clear, state)\n\tcontext.paint()\n\tcontext.inputs.pointer.eventHover.addListener((event) => {\n\t\tconst { x, y } = event.current\n\t\tconst [R, G, B] = context.readPixel(x, y)\n\t\tconsole.log(\n\t\t\t`%c(${R}, ${G}, ${B})]`,\n\t\t\t`color:#777;background:rgb(${R},${G},${B})`,\n\t\t)\n\t})\n\treturn ({ minRadius }: { minRadius: number }) => {\n\t\tsegments.minRadius = minRadius\n\t\tcontext.paint()\n\t}\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\tminRadius: {\n\t\t\t\t\tlabel: \"minRadius\",\n\t\t\t\t\tvalue: 2,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 16,\n\t\t\t\t\tstep: 1,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t)\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_segments_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/_/segments.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/_/segments.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/_/segments.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
47006(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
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



function init(context) {
    // #begin
    context.camera.transfo.distance = 75;
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 1000,
        maxZoom: 10,
        minZoom: 0.01,
        speedZoom: 1
    });
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.1,
            0.1,
            1
        ],
        depth: 1
    });
    var radius = 10;
    var width = 50;
    var data1 = new _tolokoban_tgd__rspack_import_1.TgdPainterSegmentsData();
    var nodes1 = [
        [
            0,
            -1000,
            0,
            0
        ]
    ];
    for(var step = -width; step < width; step++){
        var ang = step * 0.5;
        var r = radius * Math.cos(step * Math.PI * 0.5 / width);
        var x = r * Math.cos(ang);
        var y = step * 0.2;
        var z = r * Math.sin(ang);
        var thickness = Math.max(0, 1.0 - Math.abs(step) / width);
        nodes1.push([
            x,
            y,
            z,
            thickness
        ]);
    }
    nodes1.push([
        0,
        1000,
        0,
        0
    ]);
    for(var i = 1; i < nodes1.length; i++){
        var uv0 = [
            (i - 0.5) / (nodes1.length + 1),
            0
        ];
        var uv1 = [
            (i + 0.5) / (nodes1.length + 1),
            0
        ];
        data1.add(nodes1[i - 1], nodes1[i], uv0, uv1);
    }
    var palette = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap((0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreatePalette)([
        "#f44",
        "#ff4",
        "#4f4",
        "#4ff",
        "#44f"
    ]));
    var material2 = new _tolokoban_tgd__rspack_import_1.TgdMaterialFlatTexture({
        texture: palette
    });
    var material = _tolokoban_tgd__rspack_import_1.TgdMaterial["extends"](material2, {
        vertexShaderCode: [
            "varUV = uv;"
        ],
        fragmentShaderCode: [
            "return texture(uniTextureColor, varUV);"
        ]
    });
    console.log("🐞 [segments.demo@62] material =", material); // @FIXME: Remove this line written on 2026-06-05 at 14:33
    var segments = new _tolokoban_tgd__rspack_import_1.TgdPainterSegments(context, {
        dataset: data1.makeDataset,
        roundness: 16,
        minRadius: 2,
        material: material
    });
    segments.debug();
    segments.transfo.orbitAroundZ((0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(90));
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        children: [
            segments
        ]
    });
    context.add(clear, state);
    context.paint();
    // #end
    context.inputs.pointer.eventHover.addListener(function(event) {
        var _event_current = event.current, x = _event_current.x, y = _event_current.y;
        var _context_readPixel = _sliced_to_array(context.readPixel(x, y), 3), R = _context_readPixel[0], G = _context_readPixel[1], B = _context_readPixel[2];
        console.log("%c(".concat(R, ", ").concat(G, ", ").concat(B, ")]"), "color:#777;background:rgb(".concat(R, ",").concat(G, ",").concat(B, ")"));
    });
    return function(param) {
        var minRadius = param.minRadius;
        segments.minRadius = minRadius;
        context.paint();
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        gizmo: true,
        options: {
            preserveDrawingBuffer: true
        },
        settings: {
            minRadius: {
                label: "minRadius",
                value: 2,
                min: 0,
                max: 16,
                step: 1
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/_/segments.demo/segments.demo.tsx",
        lineNumber: 95,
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
19537(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _segments_demo__rspack_import_1 = __webpack_require__(48467);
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
        li: "li",
        p: "p",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterSegments.html",
                    children: "TgdPainterSegments"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "With the default way of drawing lines in WebGL, you can just have a thickness of\n1px on most hardwares. This painter allow you to paint with any thickness and\ncolor."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Simple segments"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_segments_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Showing a neuron"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                            href: "#/articles/painter/segments/morphing",
                            children: "Morphing between two shapes"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                            lineNumber: 15,
                            columnNumber: 3
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "#/articles/painter/segments/02",
                                children: "A neuron with several branches"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                                lineNumber: 16,
                                columnNumber: 3
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zZWdtZW50c19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfYy1iNmFjZTkuNzMyNmJiOTYxZjNlNjFiOC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy9fL3NlZ21lbnRzLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3NlZ21lbnRzL18vc2VnbWVudHMuZGVtby9zZWdtZW50cy5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vc2VnbWVudHMuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gNzVcXG5cXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0bWF4Wm9vbTogMTAsXFxuXFx0XFx0bWluWm9vbTogMC4wMSxcXG5cXHRcXHRzcGVlZFpvb206IDEsXFxuXFx0fSlcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4xLCAwLjEsIDAuMSwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSlcXG5cXHRjb25zdCByYWRpdXMgPSAxMFxcblxcdGNvbnN0IHdpZHRoID0gNTBcXG5cXHRjb25zdCBkYXRhMSA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHNEYXRhKClcXG5cXHRjb25zdCBub2RlczE6IEFycmF5TnVtYmVyNFtdID0gW1swLCAtMTAwMCwgMCwgMF1dXFxuXFx0Zm9yIChsZXQgc3RlcCA9IC13aWR0aDsgc3RlcCA8IHdpZHRoOyBzdGVwKyspIHtcXG5cXHRcXHRjb25zdCBhbmcgPSBzdGVwICogMC41XFxuXFx0XFx0Y29uc3QgciA9IHJhZGl1cyAqIE1hdGguY29zKChzdGVwICogTWF0aC5QSSAqIDAuNSkgLyB3aWR0aClcXG5cXHRcXHRjb25zdCB4ID0gciAqIE1hdGguY29zKGFuZylcXG5cXHRcXHRjb25zdCB5ID0gc3RlcCAqIDAuMlxcblxcdFxcdGNvbnN0IHogPSByICogTWF0aC5zaW4oYW5nKVxcblxcdFxcdGNvbnN0IHRoaWNrbmVzcyA9IE1hdGgubWF4KDAsIDEuMCAtIE1hdGguYWJzKHN0ZXApIC8gd2lkdGgpXFxuXFx0XFx0bm9kZXMxLnB1c2goW3gsIHksIHosIHRoaWNrbmVzc10pXFxuXFx0fVxcblxcdG5vZGVzMS5wdXNoKFswLCAxMDAwLCAwLCAwXSlcXG5cXHRmb3IgKGxldCBpID0gMTsgaSA8IG5vZGVzMS5sZW5ndGg7IGkrKykge1xcblxcdFxcdGNvbnN0IHV2MDogQXJyYXlOdW1iZXIyID0gWyhpIC0gMC41KSAvIChub2RlczEubGVuZ3RoICsgMSksIDBdXFxuXFx0XFx0Y29uc3QgdXYxOiBBcnJheU51bWJlcjIgPSBbKGkgKyAwLjUpIC8gKG5vZGVzMS5sZW5ndGggKyAxKSwgMF1cXG5cXHRcXHRkYXRhMS5hZGQobm9kZXMxW2kgLSAxXSwgbm9kZXMxW2ldLCB1djAsIHV2MSlcXG5cXHR9XFxuXFx0Y29uc3QgcGFsZXR0ZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChcXG5cXHRcXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcXFwiI2Y0NFxcXCIsIFxcXCIjZmY0XFxcIiwgXFxcIiM0ZjRcXFwiLCBcXFwiIzRmZlxcXCIsIFxcXCIjNDRmXFxcIl0pLFxcblxcdClcXG5cXHRjb25zdCBtYXRlcmlhbDIgPSBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7XFxuXFx0XFx0dGV4dHVyZTogcGFsZXR0ZSxcXG5cXHR9KVxcblxcdGNvbnN0IG1hdGVyaWFsID0gVGdkTWF0ZXJpYWwuZXh0ZW5kcyhtYXRlcmlhbDIsIHtcXG5cXHRcXHR2ZXJ0ZXhTaGFkZXJDb2RlOiBbXFxcInZhclVWID0gdXY7XFxcIl0sXFxuXFx0XFx0ZnJhZ21lbnRTaGFkZXJDb2RlOiBbXFxcInJldHVybiB0ZXh0dXJlKHVuaVRleHR1cmVDb2xvciwgdmFyVVYpO1xcXCJdLFxcblxcdH0pXFxuXFx0Y29uc29sZS5sb2coXFxcIvCfkJ4gW3NlZ21lbnRzLmRlbW9ANjJdIG1hdGVyaWFsID1cXFwiLCBtYXRlcmlhbCkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wNi0wNSBhdCAxNDozM1xcblxcdGNvbnN0IHNlZ21lbnRzID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50cyhjb250ZXh0LCB7XFxuXFx0XFx0ZGF0YXNldDogZGF0YTEubWFrZURhdGFzZXQsXFxuXFx0XFx0cm91bmRuZXNzOiAxNixcXG5cXHRcXHRtaW5SYWRpdXM6IDIsXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSlcXG5cXHRzZWdtZW50cy5kZWJ1ZygpXFxuXFx0c2VnbWVudHMudHJhbnNmby5vcmJpdEFyb3VuZFoodGdkQ2FsY0RlZ1RvUmFkKDkwKSlcXG5cXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0Y2hpbGRyZW46IFtzZWdtZW50c10sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpXFxuXFx0Y29udGV4dC5wYWludCgpXCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXIyLFxcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkTWF0ZXJpYWwsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZE1hdGVyaWFsRmxhdFRleHR1cmUsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJTZWdtZW50cyxcXG5cXHRUZ2RQYWludGVyU2VnbWVudHNEYXRhLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0dGdkQ2FsY0RlZ1RvUmFkLFxcblxcdHRnZENhbGNSYWRUb0RlZyxcXG5cXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDc1XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdG1heFpvb206IDEwLFxcblxcdFxcdG1pblpvb206IDAuMDEsXFxuXFx0XFx0c3BlZWRab29tOiAxLFxcblxcdH0pXFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pXFxuXFx0Y29uc3QgcmFkaXVzID0gMTBcXG5cXHRjb25zdCB3aWR0aCA9IDUwXFxuXFx0Y29uc3QgZGF0YTEgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpXFxuXFx0Y29uc3Qgbm9kZXMxOiBBcnJheU51bWJlcjRbXSA9IFtbMCwgLTEwMDAsIDAsIDBdXVxcblxcdGZvciAobGV0IHN0ZXAgPSAtd2lkdGg7IHN0ZXAgPCB3aWR0aDsgc3RlcCsrKSB7XFxuXFx0XFx0Y29uc3QgYW5nID0gc3RlcCAqIDAuNVxcblxcdFxcdGNvbnN0IHIgPSByYWRpdXMgKiBNYXRoLmNvcygoc3RlcCAqIE1hdGguUEkgKiAwLjUpIC8gd2lkdGgpXFxuXFx0XFx0Y29uc3QgeCA9IHIgKiBNYXRoLmNvcyhhbmcpXFxuXFx0XFx0Y29uc3QgeSA9IHN0ZXAgKiAwLjJcXG5cXHRcXHRjb25zdCB6ID0gciAqIE1hdGguc2luKGFuZylcXG5cXHRcXHRjb25zdCB0aGlja25lc3MgPSBNYXRoLm1heCgwLCAxLjAgLSBNYXRoLmFicyhzdGVwKSAvIHdpZHRoKVxcblxcdFxcdG5vZGVzMS5wdXNoKFt4LCB5LCB6LCB0aGlja25lc3NdKVxcblxcdH1cXG5cXHRub2RlczEucHVzaChbMCwgMTAwMCwgMCwgMF0pXFxuXFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBub2RlczEubGVuZ3RoOyBpKyspIHtcXG5cXHRcXHRjb25zdCB1djA6IEFycmF5TnVtYmVyMiA9IFsoaSAtIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXVxcblxcdFxcdGNvbnN0IHV2MTogQXJyYXlOdW1iZXIyID0gWyhpICsgMC41KSAvIChub2RlczEubGVuZ3RoICsgMSksIDBdXFxuXFx0XFx0ZGF0YTEuYWRkKG5vZGVzMVtpIC0gMV0sIG5vZGVzMVtpXSwgdXYwLCB1djEpXFxuXFx0fVxcblxcdGNvbnN0IHBhbGV0dGUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoXFxuXFx0XFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZShbXFxcIiNmNDRcXFwiLCBcXFwiI2ZmNFxcXCIsIFxcXCIjNGY0XFxcIiwgXFxcIiM0ZmZcXFwiLCBcXFwiIzQ0ZlxcXCJdKSxcXG5cXHQpXFxuXFx0Y29uc3QgbWF0ZXJpYWwyID0gbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoe1xcblxcdFxcdHRleHR1cmU6IHBhbGV0dGUsXFxuXFx0fSlcXG5cXHRjb25zdCBtYXRlcmlhbCA9IFRnZE1hdGVyaWFsLmV4dGVuZHMobWF0ZXJpYWwyLCB7XFxuXFx0XFx0dmVydGV4U2hhZGVyQ29kZTogW1xcXCJ2YXJVViA9IHV2O1xcXCJdLFxcblxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcXCJyZXR1cm4gdGV4dHVyZSh1bmlUZXh0dXJlQ29sb3IsIHZhclVWKTtcXFwiXSxcXG5cXHR9KVxcblxcdGNvbnNvbGUubG9nKFxcXCLwn5CeIFtzZWdtZW50cy5kZW1vQDYyXSBtYXRlcmlhbCA9XFxcIiwgbWF0ZXJpYWwpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMDUgYXQgMTQ6MzNcXG5cXHRjb25zdCBzZWdtZW50cyA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHMoY29udGV4dCwge1xcblxcdFxcdGRhdGFzZXQ6IGRhdGExLm1ha2VEYXRhc2V0LFxcblxcdFxcdHJvdW5kbmVzczogMTYsXFxuXFx0XFx0bWluUmFkaXVzOiAyLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pXFxuXFx0c2VnbWVudHMuZGVidWcoKVxcblxcdHNlZ21lbnRzLnRyYW5zZm8ub3JiaXRBcm91bmRaKHRnZENhbGNEZWdUb1JhZCg5MCkpXFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdGNoaWxkcmVuOiBbc2VnbWVudHNdLFxcblxcdH0pXFxuXFx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKVxcblxcdGNvbnRleHQucGFpbnQoKVxcblxcdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRIb3Zlci5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcXG5cXHRcXHRjb25zdCB7IHgsIHkgfSA9IGV2ZW50LmN1cnJlbnRcXG5cXHRcXHRjb25zdCBbUiwgRywgQl0gPSBjb250ZXh0LnJlYWRQaXhlbCh4LCB5KVxcblxcdFxcdGNvbnNvbGUubG9nKFxcblxcdFxcdFxcdGAlYygke1J9LCAke0d9LCAke0J9KV1gLFxcblxcdFxcdFxcdGBjb2xvcjojNzc3O2JhY2tncm91bmQ6cmdiKCR7Un0sJHtHfSwke0J9KWAsXFxuXFx0XFx0KVxcblxcdH0pXFxuXFx0cmV0dXJuICh7IG1pblJhZGl1cyB9OiB7IG1pblJhZGl1czogbnVtYmVyIH0pID0+IHtcXG5cXHRcXHRzZWdtZW50cy5taW5SYWRpdXMgPSBtaW5SYWRpdXNcXG5cXHRcXHRjb250ZXh0LnBhaW50KClcXG5cXHR9XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0c2V0dGluZ3M9e3tcXG5cXHRcXHRcXHRcXHRtaW5SYWRpdXM6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcIm1pblJhZGl1c1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDIsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAwLFxcblxcdFxcdFxcdFxcdFxcdG1heDogMTYsXFxuXFx0XFx0XFx0XFx0XFx0c3RlcDogMSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpXFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyMixcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2RNYXRlcmlhbCxcblx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxuXHRUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJTZWdtZW50cyxcblx0VGdkUGFpbnRlclNlZ21lbnRzRGF0YSxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHRnZENhbGNEZWdUb1JhZCxcblx0dGdkQ2FsY1JhZFRvRGVnLFxuXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuXHQvLyAjYmVnaW5cblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDc1XG5cdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuXHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRtYXhab29tOiAxMCxcblx0XHRtaW5ab29tOiAwLjAxLFxuXHRcdHNwZWVkWm9vbTogMSxcblx0fSlcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KVxuXHRjb25zdCByYWRpdXMgPSAxMFxuXHRjb25zdCB3aWR0aCA9IDUwXG5cdGNvbnN0IGRhdGExID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50c0RhdGEoKVxuXHRjb25zdCBub2RlczE6IEFycmF5TnVtYmVyNFtdID0gW1swLCAtMTAwMCwgMCwgMF1dXG5cdGZvciAobGV0IHN0ZXAgPSAtd2lkdGg7IHN0ZXAgPCB3aWR0aDsgc3RlcCsrKSB7XG5cdFx0Y29uc3QgYW5nID0gc3RlcCAqIDAuNVxuXHRcdGNvbnN0IHIgPSByYWRpdXMgKiBNYXRoLmNvcygoc3RlcCAqIE1hdGguUEkgKiAwLjUpIC8gd2lkdGgpXG5cdFx0Y29uc3QgeCA9IHIgKiBNYXRoLmNvcyhhbmcpXG5cdFx0Y29uc3QgeSA9IHN0ZXAgKiAwLjJcblx0XHRjb25zdCB6ID0gciAqIE1hdGguc2luKGFuZylcblx0XHRjb25zdCB0aGlja25lc3MgPSBNYXRoLm1heCgwLCAxLjAgLSBNYXRoLmFicyhzdGVwKSAvIHdpZHRoKVxuXHRcdG5vZGVzMS5wdXNoKFt4LCB5LCB6LCB0aGlja25lc3NdKVxuXHR9XG5cdG5vZGVzMS5wdXNoKFswLCAxMDAwLCAwLCAwXSlcblx0Zm9yIChsZXQgaSA9IDE7IGkgPCBub2RlczEubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCB1djA6IEFycmF5TnVtYmVyMiA9IFsoaSAtIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXVxuXHRcdGNvbnN0IHV2MTogQXJyYXlOdW1iZXIyID0gWyhpICsgMC41KSAvIChub2RlczEubGVuZ3RoICsgMSksIDBdXG5cdFx0ZGF0YTEuYWRkKG5vZGVzMVtpIC0gMV0sIG5vZGVzMVtpXSwgdXYwLCB1djEpXG5cdH1cblx0Y29uc3QgcGFsZXR0ZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChcblx0XHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcIiNmNDRcIiwgXCIjZmY0XCIsIFwiIzRmNFwiLCBcIiM0ZmZcIiwgXCIjNDRmXCJdKSxcblx0KVxuXHRjb25zdCBtYXRlcmlhbDIgPSBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7XG5cdFx0dGV4dHVyZTogcGFsZXR0ZSxcblx0fSlcblx0Y29uc3QgbWF0ZXJpYWwgPSBUZ2RNYXRlcmlhbC5leHRlbmRzKG1hdGVyaWFsMiwge1xuXHRcdHZlcnRleFNoYWRlckNvZGU6IFtcInZhclVWID0gdXY7XCJdLFxuXHRcdGZyYWdtZW50U2hhZGVyQ29kZTogW1wicmV0dXJuIHRleHR1cmUodW5pVGV4dHVyZUNvbG9yLCB2YXJVVik7XCJdLFxuXHR9KVxuXHRjb25zb2xlLmxvZyhcIvCfkJ4gW3NlZ21lbnRzLmRlbW9ANjJdIG1hdGVyaWFsID1cIiwgbWF0ZXJpYWwpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMDUgYXQgMTQ6MzNcblx0Y29uc3Qgc2VnbWVudHMgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzKGNvbnRleHQsIHtcblx0XHRkYXRhc2V0OiBkYXRhMS5tYWtlRGF0YXNldCxcblx0XHRyb3VuZG5lc3M6IDE2LFxuXHRcdG1pblJhZGl1czogMixcblx0XHRtYXRlcmlhbCxcblx0fSlcblx0c2VnbWVudHMuZGVidWcoKVxuXHRzZWdtZW50cy50cmFuc2ZvLm9yYml0QXJvdW5kWih0Z2RDYWxjRGVnVG9SYWQoOTApKVxuXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdGRlcHRoOiBcImxlc3NcIixcblx0XHRjaGlsZHJlbjogW3NlZ21lbnRzXSxcblx0fSlcblx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKVxuXHRjb250ZXh0LnBhaW50KClcblx0Ly8gI2VuZFxuXHRjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50SG92ZXIuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XG5cdFx0Y29uc3QgeyB4LCB5IH0gPSBldmVudC5jdXJyZW50XG5cdFx0Y29uc3QgW1IsIEcsIEJdID0gY29udGV4dC5yZWFkUGl4ZWwoeCwgeSlcblx0XHRjb25zb2xlLmxvZyhcblx0XHRcdGAlYygke1J9LCAke0d9LCAke0J9KV1gLFxuXHRcdFx0YGNvbG9yOiM3Nzc7YmFja2dyb3VuZDpyZ2IoJHtSfSwke0d9LCR7Qn0pYCxcblx0XHQpXG5cdH0pXG5cdHJldHVybiAoeyBtaW5SYWRpdXMgfTogeyBtaW5SYWRpdXM6IG51bWJlciB9KSA9PiB7XG5cdFx0c2VnbWVudHMubWluUmFkaXVzID0gbWluUmFkaXVzXG5cdFx0Y29udGV4dC5wYWludCgpXG5cdH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGdpem1vXG5cdFx0XHRvcHRpb25zPXt7XG5cdFx0XHRcdHByZXNlcnZlRHJhd2luZ0J1ZmZlcjogdHJ1ZSxcblx0XHRcdH19XG5cdFx0XHRzZXR0aW5ncz17e1xuXHRcdFx0XHRtaW5SYWRpdXM6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJtaW5SYWRpdXNcIixcblx0XHRcdFx0XHR2YWx1ZTogMixcblx0XHRcdFx0XHRtaW46IDAsXG5cdFx0XHRcdFx0bWF4OiAxNixcblx0XHRcdFx0XHRzdGVwOiAxLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpXG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsIlRnZE1hdGVyaWFsIiwiVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJTZWdtZW50cyIsIlRnZFBhaW50ZXJTZWdtZW50c0RhdGEiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJ0Z2RDYWxjRGVnVG9SYWQiLCJ0Z2RDYW52YXNDcmVhdGVQYWxldHRlIiwiVmlldyIsImluaXQiLCJjb250ZXh0IiwiY2xlYXIiLCJyYWRpdXMiLCJ3aWR0aCIsImRhdGExIiwibm9kZXMxIiwic3RlcCIsImFuZyIsInIiLCJNYXRoIiwieCIsInkiLCJ6IiwidGhpY2tuZXNzIiwiaSIsInV2MCIsInV2MSIsInBhbGV0dGUiLCJtYXRlcmlhbDIiLCJtYXRlcmlhbCIsImNvbnNvbGUiLCJzZWdtZW50cyIsInN0YXRlIiwiZXZlbnQiLCJfZXZlbnRfY3VycmVudCIsIl9jb250ZXh0X3JlYWRQaXhlbCIsIlIiLCJHIiwiQiIsIm1pblJhZGl1cyIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUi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