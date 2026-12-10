"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_segments_morphing_page_mdx-src_components_demo_CodeViewer_CodeViewer-6d05f3"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
90380(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _segments_demo__rspack_import_2 = __webpack_require__(97301);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tcontext.camera.transfo.distance = 75;\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tmaxZoom: 10,\n\t\tminZoom: 0.01,\n\t\tspeedZoom: 1,\n\t});\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst radius = 10;\n\tconst width = 50;\n\tconst data1 = new TgdPainterSegmentsData();\n\tconst nodes1: ArrayNumber4[] = [[0, -1000, 0, 0]];\n\tfor (let step = -width; step < width; step++) {\n\t\tconst ang = step * 0.5;\n\t\tconst r = radius * Math.cos((step * Math.PI * 0.5) / width);\n\t\tconst x = r * Math.cos(ang);\n\t\tconst y = step * 0.2;\n\t\tconst z = r * Math.sin(ang);\n\t\tconst thickness = Math.max(0, 1.0 - Math.abs(step) / width);\n\t\tnodes1.push([x, y, z, thickness]);\n\t}\n\tnodes1.push([0, 1000, 0, 0]);\n\tfor (let i = 1; i < nodes1.length; i++) {\n\t\tconst uv0: ArrayNumber2 = [(i - 0.5) / (nodes1.length + 1), 0];\n\t\tconst uv1: ArrayNumber2 = [(i + 0.5) / (nodes1.length + 1), 0];\n\t\tdata1.add(nodes1[i - 1], nodes1[i], uv0, uv1);\n\t}\n\tconst data2 = new TgdPainterSegmentsData();\n\tconst nodes2: ArrayNumber4[] = [[0, -1000, 0, 0]];\n\tfor (let step = -width; step < width; step++) {\n\t\tconst ang = step * 0.25;\n\t\tconst r = radius * Math.cos((step * Math.PI * 0.5) / width) * 0.5;\n\t\tconst x = r * Math.cos(ang);\n\t\tconst y = step * 0.3;\n\t\tconst z = r * Math.sin(ang);\n\t\tconst thickness = Math.max(0, 1.0 - Math.abs(step) / (width - 1));\n\t\tnodes2.push([x, y, z, thickness]);\n\t}\n\tnodes2.push([0, 1000, 0, 0]);\n\tfor (let i = 1; i < nodes2.length; i++) {\n\t\tconst uv0: ArrayNumber2 = [(i - 0.5) / (nodes2.length + 1), 0];\n\t\tconst uv1: ArrayNumber2 = [(i + 0.5) / (nodes2.length + 1), 0];\n\t\tdata2.add(nodes2[i - 1], nodes2[i], uv0, uv1);\n\t}\n\tconst palette = new TgdTexture2D(context).loadBitmap(\n\t\ttgdCanvasCreatePalette([\"#f44\", \"#ff4\", \"#4f4\", \"#4ff\", \"#44f\"]),\n\t);\n\tconst segments = new TgdPainterSegmentsMorphing(context, {\n\t\tdatasetsPairs: [[data1.makeDataset, data2.makeDataset]],\n\t\troundness: 64,\n\t\tminRadius: 2,\n\t\tradiusMultiplier: 1,\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: palette,\n\t\t\tlockLightsToCamera: true,\n\t\t}),\n\t});\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [segments],\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tstate,\n\t\tnew TgdPainterLogic((time, delta) => {\n\t\t\tsegments.mix = Math.abs(Math.sin(time));\n\t\t\tsegments.transfo.orbitAroundX(delta * 0.315481);\n\t\t\tsegments.transfo.orbitAroundZ(delta * 0.2);\n\t\t}),\n\t);\n\tcontext.play();\n\treturn ({ radiusMultiplier }: { radiusMultiplier: number }) => {\n\t\tsegments.radiusMultiplier = radiusMultiplier;\n\t\tcontext.paint();\n\t};"
};
var FULL = "import {\n\ttype ArrayNumber2,\n\ttype ArrayNumber4,\n\ttgdCanvasCreatePalette,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterSegmentsData,\n\tTgdPainterSegmentsMorphing,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(context: TgdContext) {\n\tcontext.camera.transfo.distance = 75;\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tmaxZoom: 10,\n\t\tminZoom: 0.01,\n\t\tspeedZoom: 1,\n\t});\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst radius = 10;\n\tconst width = 50;\n\tconst data1 = new TgdPainterSegmentsData();\n\tconst nodes1: ArrayNumber4[] = [[0, -1000, 0, 0]];\n\tfor (let step = -width; step < width; step++) {\n\t\tconst ang = step * 0.5;\n\t\tconst r = radius * Math.cos((step * Math.PI * 0.5) / width);\n\t\tconst x = r * Math.cos(ang);\n\t\tconst y = step * 0.2;\n\t\tconst z = r * Math.sin(ang);\n\t\tconst thickness = Math.max(0, 1.0 - Math.abs(step) / width);\n\t\tnodes1.push([x, y, z, thickness]);\n\t}\n\tnodes1.push([0, 1000, 0, 0]);\n\tfor (let i = 1; i < nodes1.length; i++) {\n\t\tconst uv0: ArrayNumber2 = [(i - 0.5) / (nodes1.length + 1), 0];\n\t\tconst uv1: ArrayNumber2 = [(i + 0.5) / (nodes1.length + 1), 0];\n\t\tdata1.add(nodes1[i - 1], nodes1[i], uv0, uv1);\n\t}\n\tconst data2 = new TgdPainterSegmentsData();\n\tconst nodes2: ArrayNumber4[] = [[0, -1000, 0, 0]];\n\tfor (let step = -width; step < width; step++) {\n\t\tconst ang = step * 0.25;\n\t\tconst r = radius * Math.cos((step * Math.PI * 0.5) / width) * 0.5;\n\t\tconst x = r * Math.cos(ang);\n\t\tconst y = step * 0.3;\n\t\tconst z = r * Math.sin(ang);\n\t\tconst thickness = Math.max(0, 1.0 - Math.abs(step) / (width - 1));\n\t\tnodes2.push([x, y, z, thickness]);\n\t}\n\tnodes2.push([0, 1000, 0, 0]);\n\tfor (let i = 1; i < nodes2.length; i++) {\n\t\tconst uv0: ArrayNumber2 = [(i - 0.5) / (nodes2.length + 1), 0];\n\t\tconst uv1: ArrayNumber2 = [(i + 0.5) / (nodes2.length + 1), 0];\n\t\tdata2.add(nodes2[i - 1], nodes2[i], uv0, uv1);\n\t}\n\tconst palette = new TgdTexture2D(context).loadBitmap(\n\t\ttgdCanvasCreatePalette([\"#f44\", \"#ff4\", \"#4f4\", \"#4ff\", \"#44f\"]),\n\t);\n\tconst segments = new TgdPainterSegmentsMorphing(context, {\n\t\tdatasetsPairs: [[data1.makeDataset, data2.makeDataset]],\n\t\troundness: 64,\n\t\tminRadius: 2,\n\t\tradiusMultiplier: 1,\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: palette,\n\t\t\tlockLightsToCamera: true,\n\t\t}),\n\t});\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [segments],\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tstate,\n\t\tnew TgdPainterLogic((time, delta) => {\n\t\t\tsegments.mix = Math.abs(Math.sin(time));\n\t\t\tsegments.transfo.orbitAroundX(delta * 0.315481);\n\t\t\tsegments.transfo.orbitAroundZ(delta * 0.2);\n\t\t}),\n\t);\n\tcontext.play();\n\treturn ({ radiusMultiplier }: { radiusMultiplier: number }) => {\n\t\tsegments.radiusMultiplier = radiusMultiplier;\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\tradiusMultiplier: {\n\t\t\t\t\tlabel: \"radiusMultiplier\",\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tmin: 0.1,\n\t\t\t\t\tmax: 3,\n\t\t\t\t\tstep: 0.1,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_segments_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/_/segments.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/_/segments.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/_/segments.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
97301(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);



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
            0.3,
            0.3,
            0.3,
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
    var data2 = new _tolokoban_tgd__rspack_import_1.TgdPainterSegmentsData();
    var nodes2 = [
        [
            0,
            -1000,
            0,
            0
        ]
    ];
    for(var step1 = -width; step1 < width; step1++){
        var ang1 = step1 * 0.25;
        var r1 = radius * Math.cos(step1 * Math.PI * 0.5 / width) * 0.5;
        var x1 = r1 * Math.cos(ang1);
        var y1 = step1 * 0.3;
        var z1 = r1 * Math.sin(ang1);
        var thickness1 = Math.max(0, 1.0 - Math.abs(step1) / (width - 1));
        nodes2.push([
            x1,
            y1,
            z1,
            thickness1
        ]);
    }
    nodes2.push([
        0,
        1000,
        0,
        0
    ]);
    for(var i1 = 1; i1 < nodes2.length; i1++){
        var uv01 = [
            (i1 - 0.5) / (nodes2.length + 1),
            0
        ];
        var uv11 = [
            (i1 + 0.5) / (nodes2.length + 1),
            0
        ];
        data2.add(nodes2[i1 - 1], nodes2[i1], uv01, uv11);
    }
    var palette = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap((0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreatePalette)([
        "#f44",
        "#ff4",
        "#4f4",
        "#4ff",
        "#44f"
    ]));
    var segments = new _tolokoban_tgd__rspack_import_1.TgdPainterSegmentsMorphing(context, {
        datasetsPairs: [
            [
                data1.makeDataset,
                data2.makeDataset
            ]
        ],
        roundness: 64,
        minRadius: 2,
        radiusMultiplier: 1,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: palette,
            lockLightsToCamera: true
        })
    });
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            segments
        ]
    });
    context.add(clear, state, new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time, delta) {
        segments.mix = Math.abs(Math.sin(time));
        segments.transfo.orbitAroundX(delta * 0.315481);
        segments.transfo.orbitAroundZ(delta * 0.2);
    }));
    context.play();
    return function(param) {
        var radiusMultiplier = param.radiusMultiplier;
        segments.radiusMultiplier = radiusMultiplier;
        context.paint();
    };
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        gizmo: true,
        options: {
            preserveDrawingBuffer: true
        },
        settings: {
            radiusMultiplier: {
                label: "radiusMultiplier",
                value: 1,
                min: 0.1,
                max: 3,
                step: 0.1
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/_/segments.demo/segments.demo.tsx",
        lineNumber: 103,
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
53066(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _segments_demo__rspack_import_1 = __webpack_require__(90380);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterSegments.html",
                    children: "TgdPainterSegments"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Morphing between two shapes"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_segments_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/segments",
                        children: "Back"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
                        lineNumber: 9,
                        columnNumber: 1
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/morphing/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zZWdtZW50c19tb3JwaGluZ19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlci02ZDA1ZjMuZWMwZjc1OTFkMTA1MTU5Ny5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy9tb3JwaGluZy9fL3NlZ21lbnRzLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3NlZ21lbnRzL21vcnBoaW5nL18vc2VnbWVudHMuZGVtby9zZWdtZW50cy5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy9tb3JwaGluZy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vc2VnbWVudHMuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gNzU7XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdG1heFpvb206IDEwLFxcblxcdFxcdG1pblpvb206IDAuMDEsXFxuXFx0XFx0c3BlZWRab29tOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCByYWRpdXMgPSAxMDtcXG5cXHRjb25zdCB3aWR0aCA9IDUwO1xcblxcdGNvbnN0IGRhdGExID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50c0RhdGEoKTtcXG5cXHRjb25zdCBub2RlczE6IEFycmF5TnVtYmVyNFtdID0gW1swLCAtMTAwMCwgMCwgMF1dO1xcblxcdGZvciAobGV0IHN0ZXAgPSAtd2lkdGg7IHN0ZXAgPCB3aWR0aDsgc3RlcCsrKSB7XFxuXFx0XFx0Y29uc3QgYW5nID0gc3RlcCAqIDAuNTtcXG5cXHRcXHRjb25zdCByID0gcmFkaXVzICogTWF0aC5jb3MoKHN0ZXAgKiBNYXRoLlBJICogMC41KSAvIHdpZHRoKTtcXG5cXHRcXHRjb25zdCB4ID0gciAqIE1hdGguY29zKGFuZyk7XFxuXFx0XFx0Y29uc3QgeSA9IHN0ZXAgKiAwLjI7XFxuXFx0XFx0Y29uc3QgeiA9IHIgKiBNYXRoLnNpbihhbmcpO1xcblxcdFxcdGNvbnN0IHRoaWNrbmVzcyA9IE1hdGgubWF4KDAsIDEuMCAtIE1hdGguYWJzKHN0ZXApIC8gd2lkdGgpO1xcblxcdFxcdG5vZGVzMS5wdXNoKFt4LCB5LCB6LCB0aGlja25lc3NdKTtcXG5cXHR9XFxuXFx0bm9kZXMxLnB1c2goWzAsIDEwMDAsIDAsIDBdKTtcXG5cXHRmb3IgKGxldCBpID0gMTsgaSA8IG5vZGVzMS5sZW5ndGg7IGkrKykge1xcblxcdFxcdGNvbnN0IHV2MDogQXJyYXlOdW1iZXIyID0gWyhpIC0gMC41KSAvIChub2RlczEubGVuZ3RoICsgMSksIDBdO1xcblxcdFxcdGNvbnN0IHV2MTogQXJyYXlOdW1iZXIyID0gWyhpICsgMC41KSAvIChub2RlczEubGVuZ3RoICsgMSksIDBdO1xcblxcdFxcdGRhdGExLmFkZChub2RlczFbaSAtIDFdLCBub2RlczFbaV0sIHV2MCwgdXYxKTtcXG5cXHR9XFxuXFx0Y29uc3QgZGF0YTIgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpO1xcblxcdGNvbnN0IG5vZGVzMjogQXJyYXlOdW1iZXI0W10gPSBbWzAsIC0xMDAwLCAwLCAwXV07XFxuXFx0Zm9yIChsZXQgc3RlcCA9IC13aWR0aDsgc3RlcCA8IHdpZHRoOyBzdGVwKyspIHtcXG5cXHRcXHRjb25zdCBhbmcgPSBzdGVwICogMC4yNTtcXG5cXHRcXHRjb25zdCByID0gcmFkaXVzICogTWF0aC5jb3MoKHN0ZXAgKiBNYXRoLlBJICogMC41KSAvIHdpZHRoKSAqIDAuNTtcXG5cXHRcXHRjb25zdCB4ID0gciAqIE1hdGguY29zKGFuZyk7XFxuXFx0XFx0Y29uc3QgeSA9IHN0ZXAgKiAwLjM7XFxuXFx0XFx0Y29uc3QgeiA9IHIgKiBNYXRoLnNpbihhbmcpO1xcblxcdFxcdGNvbnN0IHRoaWNrbmVzcyA9IE1hdGgubWF4KDAsIDEuMCAtIE1hdGguYWJzKHN0ZXApIC8gKHdpZHRoIC0gMSkpO1xcblxcdFxcdG5vZGVzMi5wdXNoKFt4LCB5LCB6LCB0aGlja25lc3NdKTtcXG5cXHR9XFxuXFx0bm9kZXMyLnB1c2goWzAsIDEwMDAsIDAsIDBdKTtcXG5cXHRmb3IgKGxldCBpID0gMTsgaSA8IG5vZGVzMi5sZW5ndGg7IGkrKykge1xcblxcdFxcdGNvbnN0IHV2MDogQXJyYXlOdW1iZXIyID0gWyhpIC0gMC41KSAvIChub2RlczIubGVuZ3RoICsgMSksIDBdO1xcblxcdFxcdGNvbnN0IHV2MTogQXJyYXlOdW1iZXIyID0gWyhpICsgMC41KSAvIChub2RlczIubGVuZ3RoICsgMSksIDBdO1xcblxcdFxcdGRhdGEyLmFkZChub2RlczJbaSAtIDFdLCBub2RlczJbaV0sIHV2MCwgdXYxKTtcXG5cXHR9XFxuXFx0Y29uc3QgcGFsZXR0ZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChcXG5cXHRcXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcXFwiI2Y0NFxcXCIsIFxcXCIjZmY0XFxcIiwgXFxcIiM0ZjRcXFwiLCBcXFwiIzRmZlxcXCIsIFxcXCIjNDRmXFxcIl0pLFxcblxcdCk7XFxuXFx0Y29uc3Qgc2VnbWVudHMgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzTW9ycGhpbmcoY29udGV4dCwge1xcblxcdFxcdGRhdGFzZXRzUGFpcnM6IFtbZGF0YTEubWFrZURhdGFzZXQsIGRhdGEyLm1ha2VEYXRhc2V0XV0sXFxuXFx0XFx0cm91bmRuZXNzOiA2NCxcXG5cXHRcXHRtaW5SYWRpdXM6IDIsXFxuXFx0XFx0cmFkaXVzTXVsdGlwbGllcjogMSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0XFx0Y29sb3I6IHBhbGV0dGUsXFxuXFx0XFx0XFx0bG9ja0xpZ2h0c1RvQ2FtZXJhOiB0cnVlLFxcblxcdFxcdH0pLFxcblxcdH0pO1xcblxcdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRjaGlsZHJlbjogW3NlZ21lbnRzXSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRzdGF0ZSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWx0YSkgPT4ge1xcblxcdFxcdFxcdHNlZ21lbnRzLm1peCA9IE1hdGguYWJzKE1hdGguc2luKHRpbWUpKTtcXG5cXHRcXHRcXHRzZWdtZW50cy50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMzE1NDgxKTtcXG5cXHRcXHRcXHRzZWdtZW50cy50cmFuc2ZvLm9yYml0QXJvdW5kWihkZWx0YSAqIDAuMik7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcXG5cXHRyZXR1cm4gKHsgcmFkaXVzTXVsdGlwbGllciB9OiB7IHJhZGl1c011bHRpcGxpZXI6IG51bWJlciB9KSA9PiB7XFxuXFx0XFx0c2VnbWVudHMucmFkaXVzTXVsdGlwbGllciA9IHJhZGl1c011bHRpcGxpZXI7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH07XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXIyLFxcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcXG5cXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJMb2dpYyxcXG5cXHRUZ2RQYWludGVyU2VnbWVudHNEYXRhLFxcblxcdFRnZFBhaW50ZXJTZWdtZW50c01vcnBoaW5nLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSA3NTtcXG5cXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0bWF4Wm9vbTogMTAsXFxuXFx0XFx0bWluWm9vbTogMC4wMSxcXG5cXHRcXHRzcGVlZFpvb206IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHJhZGl1cyA9IDEwO1xcblxcdGNvbnN0IHdpZHRoID0gNTA7XFxuXFx0Y29uc3QgZGF0YTEgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpO1xcblxcdGNvbnN0IG5vZGVzMTogQXJyYXlOdW1iZXI0W10gPSBbWzAsIC0xMDAwLCAwLCAwXV07XFxuXFx0Zm9yIChsZXQgc3RlcCA9IC13aWR0aDsgc3RlcCA8IHdpZHRoOyBzdGVwKyspIHtcXG5cXHRcXHRjb25zdCBhbmcgPSBzdGVwICogMC41O1xcblxcdFxcdGNvbnN0IHIgPSByYWRpdXMgKiBNYXRoLmNvcygoc3RlcCAqIE1hdGguUEkgKiAwLjUpIC8gd2lkdGgpO1xcblxcdFxcdGNvbnN0IHggPSByICogTWF0aC5jb3MoYW5nKTtcXG5cXHRcXHRjb25zdCB5ID0gc3RlcCAqIDAuMjtcXG5cXHRcXHRjb25zdCB6ID0gciAqIE1hdGguc2luKGFuZyk7XFxuXFx0XFx0Y29uc3QgdGhpY2tuZXNzID0gTWF0aC5tYXgoMCwgMS4wIC0gTWF0aC5hYnMoc3RlcCkgLyB3aWR0aCk7XFxuXFx0XFx0bm9kZXMxLnB1c2goW3gsIHksIHosIHRoaWNrbmVzc10pO1xcblxcdH1cXG5cXHRub2RlczEucHVzaChbMCwgMTAwMCwgMCwgMF0pO1xcblxcdGZvciAobGV0IGkgPSAxOyBpIDwgbm9kZXMxLmxlbmd0aDsgaSsrKSB7XFxuXFx0XFx0Y29uc3QgdXYwOiBBcnJheU51bWJlcjIgPSBbKGkgLSAwLjUpIC8gKG5vZGVzMS5sZW5ndGggKyAxKSwgMF07XFxuXFx0XFx0Y29uc3QgdXYxOiBBcnJheU51bWJlcjIgPSBbKGkgKyAwLjUpIC8gKG5vZGVzMS5sZW5ndGggKyAxKSwgMF07XFxuXFx0XFx0ZGF0YTEuYWRkKG5vZGVzMVtpIC0gMV0sIG5vZGVzMVtpXSwgdXYwLCB1djEpO1xcblxcdH1cXG5cXHRjb25zdCBkYXRhMiA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHNEYXRhKCk7XFxuXFx0Y29uc3Qgbm9kZXMyOiBBcnJheU51bWJlcjRbXSA9IFtbMCwgLTEwMDAsIDAsIDBdXTtcXG5cXHRmb3IgKGxldCBzdGVwID0gLXdpZHRoOyBzdGVwIDwgd2lkdGg7IHN0ZXArKykge1xcblxcdFxcdGNvbnN0IGFuZyA9IHN0ZXAgKiAwLjI1O1xcblxcdFxcdGNvbnN0IHIgPSByYWRpdXMgKiBNYXRoLmNvcygoc3RlcCAqIE1hdGguUEkgKiAwLjUpIC8gd2lkdGgpICogMC41O1xcblxcdFxcdGNvbnN0IHggPSByICogTWF0aC5jb3MoYW5nKTtcXG5cXHRcXHRjb25zdCB5ID0gc3RlcCAqIDAuMztcXG5cXHRcXHRjb25zdCB6ID0gciAqIE1hdGguc2luKGFuZyk7XFxuXFx0XFx0Y29uc3QgdGhpY2tuZXNzID0gTWF0aC5tYXgoMCwgMS4wIC0gTWF0aC5hYnMoc3RlcCkgLyAod2lkdGggLSAxKSk7XFxuXFx0XFx0bm9kZXMyLnB1c2goW3gsIHksIHosIHRoaWNrbmVzc10pO1xcblxcdH1cXG5cXHRub2RlczIucHVzaChbMCwgMTAwMCwgMCwgMF0pO1xcblxcdGZvciAobGV0IGkgPSAxOyBpIDwgbm9kZXMyLmxlbmd0aDsgaSsrKSB7XFxuXFx0XFx0Y29uc3QgdXYwOiBBcnJheU51bWJlcjIgPSBbKGkgLSAwLjUpIC8gKG5vZGVzMi5sZW5ndGggKyAxKSwgMF07XFxuXFx0XFx0Y29uc3QgdXYxOiBBcnJheU51bWJlcjIgPSBbKGkgKyAwLjUpIC8gKG5vZGVzMi5sZW5ndGggKyAxKSwgMF07XFxuXFx0XFx0ZGF0YTIuYWRkKG5vZGVzMltpIC0gMV0sIG5vZGVzMltpXSwgdXYwLCB1djEpO1xcblxcdH1cXG5cXHRjb25zdCBwYWxldHRlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKFxcblxcdFxcdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUoW1xcXCIjZjQ0XFxcIiwgXFxcIiNmZjRcXFwiLCBcXFwiIzRmNFxcXCIsIFxcXCIjNGZmXFxcIiwgXFxcIiM0NGZcXFwiXSksXFxuXFx0KTtcXG5cXHRjb25zdCBzZWdtZW50cyA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHNNb3JwaGluZyhjb250ZXh0LCB7XFxuXFx0XFx0ZGF0YXNldHNQYWlyczogW1tkYXRhMS5tYWtlRGF0YXNldCwgZGF0YTIubWFrZURhdGFzZXRdXSxcXG5cXHRcXHRyb3VuZG5lc3M6IDY0LFxcblxcdFxcdG1pblJhZGl1czogMixcXG5cXHRcXHRyYWRpdXNNdWx0aXBsaWVyOiAxLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRjb2xvcjogcGFsZXR0ZSxcXG5cXHRcXHRcXHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXFxuXFx0XFx0fSksXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdGNoaWxkcmVuOiBbc2VnbWVudHNdLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdHN0YXRlLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUsIGRlbHRhKSA9PiB7XFxuXFx0XFx0XFx0c2VnbWVudHMubWl4ID0gTWF0aC5hYnMoTWF0aC5zaW4odGltZSkpO1xcblxcdFxcdFxcdHNlZ21lbnRzLnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC4zMTU0ODEpO1xcblxcdFxcdFxcdHNlZ21lbnRzLnRyYW5zZm8ub3JiaXRBcm91bmRaKGRlbHRhICogMC4yKTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1xcblxcdHJldHVybiAoeyByYWRpdXNNdWx0aXBsaWVyIH06IHsgcmFkaXVzTXVsdGlwbGllcjogbnVtYmVyIH0pID0+IHtcXG5cXHRcXHRzZWdtZW50cy5yYWRpdXNNdWx0aXBsaWVyID0gcmFkaXVzTXVsdGlwbGllcjtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRnaXptb1xcblxcdFxcdFxcdG9wdGlvbnM9e3tcXG5cXHRcXHRcXHRcXHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRzZXR0aW5ncz17e1xcblxcdFxcdFxcdFxcdHJhZGl1c011bHRpcGxpZXI6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcInJhZGl1c011bHRpcGxpZXJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAxLFxcblxcdFxcdFxcdFxcdFxcdG1pbjogMC4xLFxcblxcdFxcdFxcdFxcdFxcdG1heDogMyxcXG5cXHRcXHRcXHRcXHRcXHRzdGVwOiAwLjEsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgQXJyYXlOdW1iZXIyLFxuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJTZWdtZW50c0RhdGEsXG5cdFRnZFBhaW50ZXJTZWdtZW50c01vcnBoaW5nLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuXHQvLyAjYmVnaW5cblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDc1O1xuXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcblx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0bWF4Wm9vbTogMTAsXG5cdFx0bWluWm9vbTogMC4wMSxcblx0XHRzcGVlZFpvb206IDEsXG5cdH0pO1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCByYWRpdXMgPSAxMDtcblx0Y29uc3Qgd2lkdGggPSA1MDtcblx0Y29uc3QgZGF0YTEgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpO1xuXHRjb25zdCBub2RlczE6IEFycmF5TnVtYmVyNFtdID0gW1swLCAtMTAwMCwgMCwgMF1dO1xuXHRmb3IgKGxldCBzdGVwID0gLXdpZHRoOyBzdGVwIDwgd2lkdGg7IHN0ZXArKykge1xuXHRcdGNvbnN0IGFuZyA9IHN0ZXAgKiAwLjU7XG5cdFx0Y29uc3QgciA9IHJhZGl1cyAqIE1hdGguY29zKChzdGVwICogTWF0aC5QSSAqIDAuNSkgLyB3aWR0aCk7XG5cdFx0Y29uc3QgeCA9IHIgKiBNYXRoLmNvcyhhbmcpO1xuXHRcdGNvbnN0IHkgPSBzdGVwICogMC4yO1xuXHRcdGNvbnN0IHogPSByICogTWF0aC5zaW4oYW5nKTtcblx0XHRjb25zdCB0aGlja25lc3MgPSBNYXRoLm1heCgwLCAxLjAgLSBNYXRoLmFicyhzdGVwKSAvIHdpZHRoKTtcblx0XHRub2RlczEucHVzaChbeCwgeSwgeiwgdGhpY2tuZXNzXSk7XG5cdH1cblx0bm9kZXMxLnB1c2goWzAsIDEwMDAsIDAsIDBdKTtcblx0Zm9yIChsZXQgaSA9IDE7IGkgPCBub2RlczEubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCB1djA6IEFycmF5TnVtYmVyMiA9IFsoaSAtIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXTtcblx0XHRjb25zdCB1djE6IEFycmF5TnVtYmVyMiA9IFsoaSArIDAuNSkgLyAobm9kZXMxLmxlbmd0aCArIDEpLCAwXTtcblx0XHRkYXRhMS5hZGQobm9kZXMxW2kgLSAxXSwgbm9kZXMxW2ldLCB1djAsIHV2MSk7XG5cdH1cblx0Y29uc3QgZGF0YTIgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpO1xuXHRjb25zdCBub2RlczI6IEFycmF5TnVtYmVyNFtdID0gW1swLCAtMTAwMCwgMCwgMF1dO1xuXHRmb3IgKGxldCBzdGVwID0gLXdpZHRoOyBzdGVwIDwgd2lkdGg7IHN0ZXArKykge1xuXHRcdGNvbnN0IGFuZyA9IHN0ZXAgKiAwLjI1O1xuXHRcdGNvbnN0IHIgPSByYWRpdXMgKiBNYXRoLmNvcygoc3RlcCAqIE1hdGguUEkgKiAwLjUpIC8gd2lkdGgpICogMC41O1xuXHRcdGNvbnN0IHggPSByICogTWF0aC5jb3MoYW5nKTtcblx0XHRjb25zdCB5ID0gc3RlcCAqIDAuMztcblx0XHRjb25zdCB6ID0gciAqIE1hdGguc2luKGFuZyk7XG5cdFx0Y29uc3QgdGhpY2tuZXNzID0gTWF0aC5tYXgoMCwgMS4wIC0gTWF0aC5hYnMoc3RlcCkgLyAod2lkdGggLSAxKSk7XG5cdFx0bm9kZXMyLnB1c2goW3gsIHksIHosIHRoaWNrbmVzc10pO1xuXHR9XG5cdG5vZGVzMi5wdXNoKFswLCAxMDAwLCAwLCAwXSk7XG5cdGZvciAobGV0IGkgPSAxOyBpIDwgbm9kZXMyLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgdXYwOiBBcnJheU51bWJlcjIgPSBbKGkgLSAwLjUpIC8gKG5vZGVzMi5sZW5ndGggKyAxKSwgMF07XG5cdFx0Y29uc3QgdXYxOiBBcnJheU51bWJlcjIgPSBbKGkgKyAwLjUpIC8gKG5vZGVzMi5sZW5ndGggKyAxKSwgMF07XG5cdFx0ZGF0YTIuYWRkKG5vZGVzMltpIC0gMV0sIG5vZGVzMltpXSwgdXYwLCB1djEpO1xuXHR9XG5cdGNvbnN0IHBhbGV0dGUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoXG5cdFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZShbXCIjZjQ0XCIsIFwiI2ZmNFwiLCBcIiM0ZjRcIiwgXCIjNGZmXCIsIFwiIzQ0ZlwiXSksXG5cdCk7XG5cdGNvbnN0IHNlZ21lbnRzID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50c01vcnBoaW5nKGNvbnRleHQsIHtcblx0XHRkYXRhc2V0c1BhaXJzOiBbW2RhdGExLm1ha2VEYXRhc2V0LCBkYXRhMi5tYWtlRGF0YXNldF1dLFxuXHRcdHJvdW5kbmVzczogNjQsXG5cdFx0bWluUmFkaXVzOiAyLFxuXHRcdHJhZGl1c011bHRpcGxpZXI6IDEsXG5cdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuXHRcdFx0Y29sb3I6IHBhbGV0dGUsXG5cdFx0XHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXG5cdFx0fSksXG5cdH0pO1xuXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0Y2hpbGRyZW46IFtzZWdtZW50c10sXG5cdH0pO1xuXHRjb250ZXh0LmFkZChcblx0XHRjbGVhcixcblx0XHRzdGF0ZSxcblx0XHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWx0YSkgPT4ge1xuXHRcdFx0c2VnbWVudHMubWl4ID0gTWF0aC5hYnMoTWF0aC5zaW4odGltZSkpO1xuXHRcdFx0c2VnbWVudHMudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjMxNTQ4MSk7XG5cdFx0XHRzZWdtZW50cy50cmFuc2ZvLm9yYml0QXJvdW5kWihkZWx0YSAqIDAuMik7XG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGxheSgpO1xuXHRyZXR1cm4gKHsgcmFkaXVzTXVsdGlwbGllciB9OiB7IHJhZGl1c011bHRpcGxpZXI6IG51bWJlciB9KSA9PiB7XG5cdFx0c2VnbWVudHMucmFkaXVzTXVsdGlwbGllciA9IHJhZGl1c011bHRpcGxpZXI7XG5cdFx0Y29udGV4dC5wYWludCgpO1xuXHR9O1xuXHQvLyAjZW5kXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0b3B0aW9ucz17e1xuXHRcdFx0XHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXG5cdFx0XHR9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0cmFkaXVzTXVsdGlwbGllcjoge1xuXHRcdFx0XHRcdGxhYmVsOiBcInJhZGl1c011bHRpcGxpZXJcIixcblx0XHRcdFx0XHR2YWx1ZTogMSxcblx0XHRcdFx0XHRtaW46IDAuMSxcblx0XHRcdFx0XHRtYXg6IDMsXG5cdFx0XHRcdFx0c3RlcDogMC4xLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJ0Z2RDYW52YXNDcmVhdGVQYWxldHRlIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckxvZ2ljIiwiVGdkUGFpbnRlclNlZ21lbnRzRGF0YSIsIlRnZFBhaW50ZXJTZWdtZW50c01vcnBoaW5nIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJpbml0IiwiY29udGV4dCIsImNsZWFyIiwicmFkaXVzIiwid2lkdGgiLCJkYXRhMSIsIm5vZGVzMSIsInN0ZXAiLCJhbmciLCJyIiwiTWF0aCIsIngiLCJ5IiwieiIsInRoaWNrbmVzcyIsImkiLCJ1djAiLCJ1djEiLCJkYXRhMiIsIm5vZGVzMiIsInN0ZXAxIiwiYW5nMSIsInIxIiwieDEiLCJ5MSIsInoxIiwidGhpY2tuZXNzMSIsImkxIiwidXYwMSIsInV2MTEiLCJwYWxldHRlIiwic2VnbWVudHMiLCJzdGF0ZSIsInRpbWUiLCJkZWx0YSIsInJhZGl1c011bHRpcGxpZXIiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNmO0FBRWxDLElBQU1FLFFBQVE7SUFBQyxhQUFZO0FBQTZzRjtBQUN4dUYsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCwwQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7O0FDQXdCO0FBQ2lCO0FBRXpDLFNBQVNhLEtBQUtDLE9BQW1CO0lBQ2hDLFNBQVM7SUFDVEEsUUFBUSxNQUFNLENBQUMsT0FBTyxDQUFDLFFBQVEsR0FBRztJQUNsQyxJQUFJWCx3REFBd0JBLENBQUNXLFNBQVM7UUFDckMsY0FBYztRQUNkLFNBQVM7UUFDVCxTQUFTO1FBQ1QsV0FBVztJQUNaO0lBQ0EsSUFBTUMsUUFBUSxJQUFJViwrQ0FBZUEsQ0FBQ1MsU0FBUztRQUMxQyxPQUFPO1lBQUM7WUFBSztZQUFLO1lBQUs7U0FBRTtRQUN6QixPQUFPO0lBQ1I7SUFDQSxJQUFNRSxTQUFTO0lBQ2YsSUFBTUMsUUFBUTtJQUNkLElBQU1DLFFBQVEsSUFBSVgsc0RBQXNCQTtJQUN4QyxJQUFNWSxTQUF5QjtRQUFDO1lBQUM7WUFBRyxDQUFDO1lBQU07WUFBRztTQUFFO0tBQUM7SUFDakQsSUFBSyxJQUFJQyxPQUFPLENBQUNILE9BQU9HLE9BQU9ILE9BQU9HLE9BQVE7UUFDN0MsSUFBTUMsTUFBTUQsT0FBTztRQUNuQixJQUFNRSxJQUFJTixTQUFTTyxLQUFLLEdBQUcsQ0FBRUgsT0FBT0csS0FBSyxFQUFFLEdBQUcsTUFBT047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