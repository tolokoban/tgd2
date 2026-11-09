"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_segments_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_c-b6ace9"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zZWdtZW50c19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfYy1iNmFjZTkuN2UyOWVhYzZmODk1NTM4ZS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2VnbWVudHMvXy9zZWdtZW50cy5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy9fL3NlZ21lbnRzLmRlbW8vc2VnbWVudHMuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2VnbWVudHMvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3NlZ21lbnRzLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDc1XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdG1heFpvb206IDEwLFxcblxcdFxcdG1pblpvb206IDAuMDEsXFxuXFx0XFx0c3BlZWRab29tOiAxLFxcblxcdH0pXFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pXFxuXFx0Y29uc3QgcmFkaXVzID0gMTBcXG5cXHRjb25zdCB3aWR0aCA9IDUwXFxuXFx0Y29uc3QgZGF0YTEgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpXFxuXFx0Y29uc3Qgbm9kZXMxOiBBcnJheU51bWJlcjRbXSA9IFtbMCwgLTEwMDAsIDAsIDBdXVxcblxcdGZvciAobGV0IHN0ZXAgPSAtd2lkdGg7IHN0ZXAgPCB3aWR0aDsgc3RlcCsrKSB7XFxuXFx0XFx0Y29uc3QgYW5nID0gc3RlcCAqIDAuNVxcblxcdFxcdGNvbnN0IHIgPSByYWRpdXMgKiBNYXRoLmNvcygoc3RlcCAqIE1hdGguUEkgKiAwLjUpIC8gd2lkdGgpXFxuXFx0XFx0Y29uc3QgeCA9IHIgKiBNYXRoLmNvcyhhbmcpXFxuXFx0XFx0Y29uc3QgeSA9IHN0ZXAgKiAwLjJcXG5cXHRcXHRjb25zdCB6ID0gciAqIE1hdGguc2luKGFuZylcXG5cXHRcXHRjb25zdCB0aGlja25lc3MgPSBNYXRoLm1heCgwLCAxLjAgLSBNYXRoLmFicyhzdGVwKSAvIHdpZHRoKVxcblxcdFxcdG5vZGVzMS5wdXNoKFt4LCB5LCB6LCB0aGlja25lc3NdKVxcblxcdH1cXG5cXHRub2RlczEucHVzaChbMCwgMTAwMCwgMCwgMF0pXFxuXFx0Zm9yIChsZXQgaSA9IDE7IGkgPCBub2RlczEubGVuZ3RoOyBpKyspIHtcXG5cXHRcXHRjb25zdCB1djA6IEFycmF5TnVtYmVyMiA9IFsoaSAtIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXVxcblxcdFxcdGNvbnN0IHV2MTogQXJyYXlOdW1iZXIyID0gWyhpICsgMC41KSAvIChub2RlczEubGVuZ3RoICsgMSksIDBdXFxuXFx0XFx0ZGF0YTEuYWRkKG5vZGVzMVtpIC0gMV0sIG5vZGVzMVtpXSwgdXYwLCB1djEpXFxuXFx0fVxcblxcdGNvbnN0IHBhbGV0dGUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoXFxuXFx0XFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZShbXFxcIiNmNDRcXFwiLCBcXFwiI2ZmNFxcXCIsIFxcXCIjNGY0XFxcIiwgXFxcIiM0ZmZcXFwiLCBcXFwiIzQ0ZlxcXCJdKSxcXG5cXHQpXFxuXFx0Y29uc3QgbWF0ZXJpYWwyID0gbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoe1xcblxcdFxcdHRleHR1cmU6IHBhbGV0dGUsXFxuXFx0fSlcXG5cXHRjb25zdCBtYXRlcmlhbCA9IFRnZE1hdGVyaWFsLmV4dGVuZHMobWF0ZXJpYWwyLCB7XFxuXFx0XFx0dmVydGV4U2hhZGVyQ29kZTogW1xcXCJ2YXJVViA9IHV2O1xcXCJdLFxcblxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcXCJyZXR1cm4gdGV4dHVyZSh1bmlUZXh0dXJlQ29sb3IsIHZhclVWKTtcXFwiXSxcXG5cXHR9KVxcblxcdGNvbnNvbGUubG9nKFxcXCLwn5CeIFtzZWdtZW50cy5kZW1vQDYyXSBtYXRlcmlhbCA9XFxcIiwgbWF0ZXJpYWwpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMDUgYXQgMTQ6MzNcXG5cXHRjb25zdCBzZWdtZW50cyA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHMoY29udGV4dCwge1xcblxcdFxcdGRhdGFzZXQ6IGRhdGExLm1ha2VEYXRhc2V0LFxcblxcdFxcdHJvdW5kbmVzczogMTYsXFxuXFx0XFx0bWluUmFkaXVzOiAyLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pXFxuXFx0c2VnbWVudHMuZGVidWcoKVxcblxcdHNlZ21lbnRzLnRyYW5zZm8ub3JiaXRBcm91bmRaKHRnZENhbGNEZWdUb1JhZCg5MCkpXFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdGNoaWxkcmVuOiBbc2VnbWVudHNdLFxcblxcdH0pXFxuXFx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKVxcblxcdGNvbnRleHQucGFpbnQoKVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyMixcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcblxcdFRnZE1hdGVyaWFsLFxcblxcdFRnZE1hdGVyaWFsRGlmZnVzZSxcXG5cXHRUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyU2VnbWVudHMsXFxuXFx0VGdkUGFpbnRlclNlZ21lbnRzRGF0YSxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHRnZENhbGNEZWdUb1JhZCxcXG5cXHR0Z2RDYWxjUmFkVG9EZWcsXFxuXFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSA3NVxcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRtYXhab29tOiAxMCxcXG5cXHRcXHRtaW5ab29tOiAwLjAxLFxcblxcdFxcdHNwZWVkWm9vbTogMSxcXG5cXHR9KVxcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KVxcblxcdGNvbnN0IHJhZGl1cyA9IDEwXFxuXFx0Y29uc3Qgd2lkdGggPSA1MFxcblxcdGNvbnN0IGRhdGExID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50c0RhdGEoKVxcblxcdGNvbnN0IG5vZGVzMTogQXJyYXlOdW1iZXI0W10gPSBbWzAsIC0xMDAwLCAwLCAwXV1cXG5cXHRmb3IgKGxldCBzdGVwID0gLXdpZHRoOyBzdGVwIDwgd2lkdGg7IHN0ZXArKykge1xcblxcdFxcdGNvbnN0IGFuZyA9IHN0ZXAgKiAwLjVcXG5cXHRcXHRjb25zdCByID0gcmFkaXVzICogTWF0aC5jb3MoKHN0ZXAgKiBNYXRoLlBJICogMC41KSAvIHdpZHRoKVxcblxcdFxcdGNvbnN0IHggPSByICogTWF0aC5jb3MoYW5nKVxcblxcdFxcdGNvbnN0IHkgPSBzdGVwICogMC4yXFxuXFx0XFx0Y29uc3QgeiA9IHIgKiBNYXRoLnNpbihhbmcpXFxuXFx0XFx0Y29uc3QgdGhpY2tuZXNzID0gTWF0aC5tYXgoMCwgMS4wIC0gTWF0aC5hYnMoc3RlcCkgLyB3aWR0aClcXG5cXHRcXHRub2RlczEucHVzaChbeCwgeSwgeiwgdGhpY2tuZXNzXSlcXG5cXHR9XFxuXFx0bm9kZXMxLnB1c2goWzAsIDEwMDAsIDAsIDBdKVxcblxcdGZvciAobGV0IGkgPSAxOyBpIDwgbm9kZXMxLmxlbmd0aDsgaSsrKSB7XFxuXFx0XFx0Y29uc3QgdXYwOiBBcnJheU51bWJlcjIgPSBbKGkgLSAwLjUpIC8gKG5vZGVzMS5sZW5ndGggKyAxKSwgMF1cXG5cXHRcXHRjb25zdCB1djE6IEFycmF5TnVtYmVyMiA9IFsoaSArIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXVxcblxcdFxcdGRhdGExLmFkZChub2RlczFbaSAtIDFdLCBub2RlczFbaV0sIHV2MCwgdXYxKVxcblxcdH1cXG5cXHRjb25zdCBwYWxldHRlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKFxcblxcdFxcdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUoW1xcXCIjZjQ0XFxcIiwgXFxcIiNmZjRcXFwiLCBcXFwiIzRmNFxcXCIsIFxcXCIjNGZmXFxcIiwgXFxcIiM0NGZcXFwiXSksXFxuXFx0KVxcblxcdGNvbnN0IG1hdGVyaWFsMiA9IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcXG5cXHRcXHR0ZXh0dXJlOiBwYWxldHRlLFxcblxcdH0pXFxuXFx0Y29uc3QgbWF0ZXJpYWwgPSBUZ2RNYXRlcmlhbC5leHRlbmRzKG1hdGVyaWFsMiwge1xcblxcdFxcdHZlcnRleFNoYWRlckNvZGU6IFtcXFwidmFyVVYgPSB1djtcXFwiXSxcXG5cXHRcXHRmcmFnbWVudFNoYWRlckNvZGU6IFtcXFwicmV0dXJuIHRleHR1cmUodW5pVGV4dHVyZUNvbG9yLCB2YXJVVik7XFxcIl0sXFxuXFx0fSlcXG5cXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbc2VnbWVudHMuZGVtb0A2Ml0gbWF0ZXJpYWwgPVxcXCIsIG1hdGVyaWFsKSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA2LTA1IGF0IDE0OjMzXFxuXFx0Y29uc3Qgc2VnbWVudHMgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzKGNvbnRleHQsIHtcXG5cXHRcXHRkYXRhc2V0OiBkYXRhMS5tYWtlRGF0YXNldCxcXG5cXHRcXHRyb3VuZG5lc3M6IDE2LFxcblxcdFxcdG1pblJhZGl1czogMixcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KVxcblxcdHNlZ21lbnRzLmRlYnVnKClcXG5cXHRzZWdtZW50cy50cmFuc2ZvLm9yYml0QXJvdW5kWih0Z2RDYWxjRGVnVG9SYWQoOTApKVxcblxcdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRjaGlsZHJlbjogW3NlZ21lbnRzXSxcXG5cXHR9KVxcblxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSlcXG5cXHRjb250ZXh0LnBhaW50KClcXG5cXHRjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50SG92ZXIuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuXFx0XFx0Y29uc3QgeyB4LCB5IH0gPSBldmVudC5jdXJyZW50XFxuXFx0XFx0Y29uc3QgW1IsIEcsIEJdID0gY29udGV4dC5yZWFkUGl4ZWwoeCwgeSlcXG5cXHRcXHRjb25zb2xlLmxvZyhcXG5cXHRcXHRcXHRgJWMoJHtSfSwgJHtHfSwgJHtCfSldYCxcXG5cXHRcXHRcXHRgY29sb3I6Izc3NztiYWNrZ3JvdW5kOnJnYigke1J9LCR7R30sJHtCfSlgLFxcblxcdFxcdClcXG5cXHR9KVxcblxcdHJldHVybiAoeyBtaW5SYWRpdXMgfTogeyBtaW5SYWRpdXM6IG51bWJlciB9KSA9PiB7XFxuXFx0XFx0c2VnbWVudHMubWluUmFkaXVzID0gbWluUmFkaXVzXFxuXFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0fVxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0XFx0b3B0aW9ucz17e1xcblxcdFxcdFxcdFxcdHByZXNlcnZlRHJhd2luZ0J1ZmZlcjogdHJ1ZSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdHNldHRpbmdzPXt7XFxuXFx0XFx0XFx0XFx0bWluUmFkaXVzOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJtaW5SYWRpdXNcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAyLFxcblxcdFxcdFxcdFxcdFxcdG1pbjogMCxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6IDE2LFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IDEsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjIsXG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkTWF0ZXJpYWwsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyU2VnbWVudHMsXG5cdFRnZFBhaW50ZXJTZWdtZW50c0RhdGEsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGV4dHVyZTJELFxuXHR0Z2RDYWxjRGVnVG9SYWQsXG5cdHRnZENhbGNSYWRUb0RlZyxcblx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0Ly8gI2JlZ2luXG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSA3NVxuXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcblx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0bWF4Wm9vbTogMTAsXG5cdFx0bWluWm9vbTogMC4wMSxcblx0XHRzcGVlZFpvb206IDEsXG5cdH0pXG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLjEsIDAuMSwgMC4xLCAxXSxcblx0XHRkZXB0aDogMSxcblx0fSlcblx0Y29uc3QgcmFkaXVzID0gMTBcblx0Y29uc3Qgd2lkdGggPSA1MFxuXHRjb25zdCBkYXRhMSA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHNEYXRhKClcblx0Y29uc3Qgbm9kZXMxOiBBcnJheU51bWJlcjRbXSA9IFtbMCwgLTEwMDAsIDAsIDBdXVxuXHRmb3IgKGxldCBzdGVwID0gLXdpZHRoOyBzdGVwIDwgd2lkdGg7IHN0ZXArKykge1xuXHRcdGNvbnN0IGFuZyA9IHN0ZXAgKiAwLjVcblx0XHRjb25zdCByID0gcmFkaXVzICogTWF0aC5jb3MoKHN0ZXAgKiBNYXRoLlBJICogMC41KSAvIHdpZHRoKVxuXHRcdGNvbnN0IHggPSByICogTWF0aC5jb3MoYW5nKVxuXHRcdGNvbnN0IHkgPSBzdGVwICogMC4yXG5cdFx0Y29uc3QgeiA9IHIgKiBNYXRoLnNpbihhbmcpXG5cdFx0Y29uc3QgdGhpY2tuZXNzID0gTWF0aC5tYXgoMCwgMS4wIC0gTWF0aC5hYnMoc3RlcCkgLyB3aWR0aClcblx0XHRub2RlczEucHVzaChbeCwgeSwgeiwgdGhpY2tuZXNzXSlcblx0fVxuXHRub2RlczEucHVzaChbMCwgMTAwMCwgMCwgMF0pXG5cdGZvciAobGV0IGkgPSAxOyBpIDwgbm9kZXMxLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgdXYwOiBBcnJheU51bWJlcjIgPSBbKGkgLSAwLjUpIC8gKG5vZGVzMS5sZW5ndGggKyAxKSwgMF1cblx0XHRjb25zdCB1djE6IEFycmF5TnVtYmVyMiA9IFsoaSArIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXVxuXHRcdGRhdGExLmFkZChub2RlczFbaSAtIDFdLCBub2RlczFbaV0sIHV2MCwgdXYxKVxuXHR9XG5cdGNvbnN0IHBhbGV0dGUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoXG5cdFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZShbXCIjZjQ0XCIsIFwiI2ZmNFwiLCBcIiM0ZjRcIiwgXCIjNGZmXCIsIFwiIzQ0ZlwiXSksXG5cdClcblx0Y29uc3QgbWF0ZXJpYWwyID0gbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoe1xuXHRcdHRleHR1cmU6IHBhbGV0dGUsXG5cdH0pXG5cdGNvbnN0IG1hdGVyaWFsID0gVGdkTWF0ZXJpYWwuZXh0ZW5kcyhtYXRlcmlhbDIsIHtcblx0XHR2ZXJ0ZXhTaGFkZXJDb2RlOiBbXCJ2YXJVViA9IHV2O1wiXSxcblx0XHRmcmFnbWVudFNoYWRlckNvZGU6IFtcInJldHVybiB0ZXh0dXJlKHVuaVRleHR1cmVDb2xvciwgdmFyVVYpO1wiXSxcblx0fSlcblx0Y29uc29sZS5sb2coXCLwn5CeIFtzZWdtZW50cy5kZW1vQDYyXSBtYXRlcmlhbCA9XCIsIG1hdGVyaWFsKSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA2LTA1IGF0IDE0OjMzXG5cdGNvbnN0IHNlZ21lbnRzID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50cyhjb250ZXh0LCB7XG5cdFx0ZGF0YXNldDogZGF0YTEubWFrZURhdGFzZXQsXG5cdFx0cm91bmRuZXNzOiAxNixcblx0XHRtaW5SYWRpdXM6IDIsXG5cdFx0bWF0ZXJpYWwsXG5cdH0pXG5cdHNlZ21lbnRzLmRlYnVnKClcblx0c2VnbWVudHMudHJhbnNmby5vcmJpdEFyb3VuZFoodGdkQ2FsY0RlZ1RvUmFkKDkwKSlcblx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0Y2hpbGRyZW46IFtzZWdtZW50c10sXG5cdH0pXG5cdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSlcblx0Y29udGV4dC5wYWludCgpXG5cdC8vICNlbmRcblx0Y29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudEhvdmVyLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xuXHRcdGNvbnN0IHsgeCwgeSB9ID0gZXZlbnQuY3VycmVudFxuXHRcdGNvbnN0IFtSLCBHLCBCXSA9IGNvbnRleHQucmVhZFBpeGVsKHgsIHkpXG5cdFx0Y29uc29sZS5sb2coXG5cdFx0XHRgJWMoJHtSfSwgJHtHfSwgJHtCfSldYCxcblx0XHRcdGBjb2xvcjojNzc3O2JhY2tncm91bmQ6cmdiKCR7Un0sJHtHfSwke0J9KWAsXG5cdFx0KVxuXHR9KVxuXHRyZXR1cm4gKHsgbWluUmFkaXVzIH06IHsgbWluUmFkaXVzOiBudW1iZXIgfSkgPT4ge1xuXHRcdHNlZ21lbnRzLm1pblJhZGl1cyA9IG1pblJhZGl1c1xuXHRcdGNvbnRleHQucGFpbnQoKVxuXHR9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0b3B0aW9ucz17e1xuXHRcdFx0XHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXG5cdFx0XHR9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0bWluUmFkaXVzOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwibWluUmFkaXVzXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDIsXG5cdFx0XHRcdFx0bWluOiAwLFxuXHRcdFx0XHRcdG1heDogMTYsXG5cdFx0XHRcdFx0c3RlcDogMSxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KVxufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQiLCJUZ2RNYXRlcmlhbCIsIlRnZE1hdGVyaWFsRmxhdFRleHR1cmUiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyU2VnbWVudHMiLCJUZ2RQYWludGVyU2VnbWVudHNEYXRhIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwidGdkQ2FsY0RlZ1RvUmFkIiwidGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSIsIlZpZXciLCJpbml0IiwiY29udGV4dCIsImNsZWFyIiwicmFkaXVzIiwid2lkdGgiLCJkYXRhMSIsIm5vZGVzMSIsInN0ZXAiLCJhbmciLCJyIiwiTWF0aCIsIngiLCJ5IiwieiIsInRoaWNrbmVzcyIsImkiLCJ1djAiLCJ1djEiLCJwYWxldHRlIiwibWF0ZXJpYWwyIiwibWF0ZXJpYWwiLCJjb25zb2xlIiwic2VnbWVudHMiLCJzdGF0ZSIsImV2ZW50IiwiX2V2ZW50X2N1cnJlbnQiLCJfY29udGV4dF9yZWFkUGl4ZWwiLCJSIiwiRyIsIkIiLCJtaW5SYWRpdXMiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxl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