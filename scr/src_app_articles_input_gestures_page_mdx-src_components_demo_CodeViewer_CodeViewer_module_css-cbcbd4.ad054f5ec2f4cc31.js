"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_input_gestures_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-cbcbd4"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
85525(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}



var COLORS = [
    [
        0.9,
        0.2,
        0.2,
        1
    ],
    [
        0.2,
        0.8,
        0.3,
        1
    ],
    [
        0.2,
        0.5,
        1,
        1
    ],
    [
        1,
        0.8,
        0.1,
        1
    ]
];
var POSITIONS = [
    [
        -1,
        +1,
        0
    ],
    [
        +1,
        +1,
        0
    ],
    [
        -1,
        -1,
        0
    ],
    [
        +1,
        -1,
        0
    ]
];
function init(context) {
    // #begin Squares and picking
    var geometry = new _tolokoban_tgd__rspack_import_1.TgdGeometryPlane({
        sizeX: 1.2,
        sizeY: 1.2
    });
    // The same squares are painted offscreen with their index as color.
    var offscreen = new _tolokoban_tgd__rspack_import_1.TgdContextOffscreen(context);
    var squares = POSITIONS.map(function(position, index) {
        return {
            meshes: [
                new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
                    geometry: geometry,
                    material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
                        color: COLORS[index]
                    }),
                    transfo: {
                        position: position
                    }
                }),
                new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(offscreen, {
                    geometry: geometry,
                    material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
                        color: _to_consumable_array((0,_tolokoban_tgd__rspack_import_1.tgdCalcIndexToRGB)(index + 1)).concat([
                            1
                        ])
                    }),
                    transfo: {
                        position: position
                    }
                })
            ],
            angle: 0,
            scale: 1
        };
    });
    offscreen.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(offscreen, {
        color: [
            0,
            0,
            0,
            1
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(offscreen, {
        cull: "off",
        children: squares.map(function(square) {
            return square.meshes[1];
        })
    }));
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.1,
            0.15,
            1
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        cull: "off",
        children: squares.map(function(square) {
            return square.meshes[0];
        })
    }), offscreen.paint);
    context.camera.fitSpaceAtTarget(4.4, 4.4);
    context.paint();
    // #end
    // #begin Gestures
    var selection = {
        squares: squares,
        square: null,
        startAngle: 0,
        startScale: 1
    };
    var pointer = context.inputs.pointer;
    // Both "Start" events are dispatched before any eventRotate/eventScale,
    // so we can pick the square and save its state in one of them.
    pointer.eventScaleStart.addListener(function(event) {
        return select(selection, offscreen, event);
    });
    pointer.eventScaleEnd.addListener(function() {
        selection.square = null;
    });
    pointer.eventRotate.addListener(function(event) {
        rotate(selection, event.angle);
        context.paint();
    });
    pointer.eventScale.addListener(function(event) {
        scale(selection, event.scale);
        context.paint();
    });
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/_gestures/gestures.demo.tsx",
        lineNumber: 117,
        columnNumber: 9
    }, this);
}
// #begin select()
/**
 * Read the index of the square under the center of the gesture
 * in the offscreen picture.
 */ function select(selection, offscreen, event) {
    var _selection_squares_;
    var _event_current = event.current, x = _event_current.x, y = _event_current.y;
    var index = (0,_tolokoban_tgd__rspack_import_1.tgdCalcPixelToIndex)(offscreen.readPixel(x, y));
    var square = (_selection_squares_ = selection.squares[index - 1]) !== null && _selection_squares_ !== void 0 ? _selection_squares_ : null;
    selection.square = square;
    if (!square) return;
    selection.startAngle = square.angle;
    selection.startScale = square.scale;
}
// #end
// #begin rotate()
function rotate(selection, angle) {
    var square = selection.square;
    if (!square) return;
    square.angle = selection.startAngle + angle;
    var orientation = _tolokoban_tgd__rspack_import_1.TgdQuat.rotateAroundZ(square.angle);
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = square.meshes[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var mesh = _step.value;
            mesh.transfo.setOrientation(orientation);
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
}
// #end
// #begin scale()
function scale(selection, scale) {
    var square = selection.square;
    if (!square) return;
    square.scale = (0,_tolokoban_tgd__rspack_import_1.tgdCalcClamp)(selection.startScale * scale, 0.2, 3);
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = square.meshes[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var mesh = _step.value;
            mesh.transfo.setScale(square.scale, square.scale, square.scale);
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
} // #end


},
9186(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _gestures_demo__rspack_import_2 = __webpack_require__(85525);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Squares and picking": "\tconst geometry = new TgdGeometryPlane({ sizeX: 1.2, sizeY: 1.2 })\n\t// The same squares are painted offscreen with their index as color.\n\tconst offscreen = new TgdContextOffscreen(context)\n\tconst squares: Square[] = POSITIONS.map((position, index) => ({\n\t\tmeshes: [\n\t\t\tnew TgdPainterMesh(context, {\n\t\t\t\tgeometry,\n\t\t\t\tmaterial: new TgdMaterialFlat({ color: COLORS[index] }),\n\t\t\t\ttransfo: { position },\n\t\t\t}),\n\t\t\tnew TgdPainterMesh(offscreen, {\n\t\t\t\tgeometry,\n\t\t\t\tmaterial: new TgdMaterialFlat({\n\t\t\t\t\tcolor: [...tgdCalcIndexToRGB(index + 1), 1],\n\t\t\t\t}),\n\t\t\t\ttransfo: { position },\n\t\t\t}),\n\t\t],\n\t\tangle: 0,\n\t\tscale: 1,\n\t}))\n\toffscreen.add(\n\t\tnew TgdPainterClear(offscreen, { color: [0, 0, 0, 1] }),\n\t\tnew TgdPainterState(offscreen, {\n\t\t\tcull: \"off\",\n\t\t\tchildren: squares.map((square) => square.meshes[1]),\n\t\t}),\n\t)\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { color: [0.1, 0.1, 0.15, 1] }),\n\t\tnew TgdPainterState(context, {\n\t\t\tcull: \"off\",\n\t\t\tchildren: squares.map((square) => square.meshes[0]),\n\t\t}),\n\t\toffscreen.paint,\n\t)\n\tcontext.camera.fitSpaceAtTarget(4.4, 4.4)\n\tcontext.paint()",
    "Gestures": "\tconst selection: Selection = {\n\t\tsquares,\n\t\tsquare: null,\n\t\tstartAngle: 0,\n\t\tstartScale: 1,\n\t}\n\tconst { pointer } = context.inputs\n\t// Both \"Start\" events are dispatched before any eventRotate/eventScale,\n\t// so we can pick the square and save its state in one of them.\n\tpointer.eventScaleStart.addListener((event) => select(selection, offscreen, event))\n\tpointer.eventScaleEnd.addListener(() => {\n\t\tselection.square = null\n\t})\n\tpointer.eventRotate.addListener((event) => {\n\t\trotate(selection, event.angle)\n\t\tcontext.paint()\n\t})\n\tpointer.eventScale.addListener((event) => {\n\t\tscale(selection, event.scale)\n\t\tcontext.paint()\n\t})",
    "select()": "/**\n * Read the index of the square under the center of the gesture\n * in the offscreen picture.\n */\nfunction select(selection: Selection, offscreen: TgdContextOffscreen, event: TgdInputPointerEventScale) {\n\tconst { x, y } = event.current\n\tconst index = tgdCalcPixelToIndex(offscreen.readPixel(x, y))\n\tconst square = selection.squares[index - 1] ?? null\n\tselection.square = square\n\tif (!square) return\n\n\tselection.startAngle = square.angle\n\tselection.startScale = square.scale\n}",
    "rotate()": "function rotate(selection: Selection, angle: number) {\n\tconst { square } = selection\n\tif (!square) return\n\n\tsquare.angle = selection.startAngle + angle\n\tconst orientation = TgdQuat.rotateAroundZ(square.angle)\n\tfor (const mesh of square.meshes) mesh.transfo.setOrientation(orientation)\n}",
    "scale()": "function scale(selection: Selection, scale: number) {\n\tconst { square } = selection\n\tif (!square) return\n\n\tsquare.scale = tgdCalcClamp(selection.startScale * scale, 0.2, 3)\n\tfor (const mesh of square.meshes) mesh.transfo.setScale(square.scale, square.scale, square.scale)\n}"
};
var FULL = "import {\n\ttype ArrayNumber3,\n\ttype ArrayNumber4,\n\ttgdCalcClamp,\n\ttgdCalcIndexToRGB,\n\ttgdCalcPixelToIndex,\n\ttype TgdContext,\n\tTgdContextOffscreen,\n\tTgdGeometryPlane,\n\ttype TgdInputPointerEventScale,\n\tTgdMaterialFlat,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdQuat,\n} from \"@tolokoban/tgd\"\nimport View from \"@/components/demo/Tgd\"\n\nconst COLORS: ArrayNumber4[] = [\n\t[0.9, 0.2, 0.2, 1],\n\t[0.2, 0.8, 0.3, 1],\n\t[0.2, 0.5, 1, 1],\n\t[1, 0.8, 0.1, 1],\n]\n\nconst POSITIONS: ArrayNumber3[] = [\n\t[-1, +1, 0],\n\t[+1, +1, 0],\n\t[-1, -1, 0],\n\t[+1, -1, 0],\n]\n\ninterface Square {\n\t/** The visible mesh and its twin in the picking context. */\n\tmeshes: TgdPainterMesh[]\n\tangle: number\n\tscale: number\n}\n\ninterface Selection {\n\tsquares: Square[]\n\t/** The square under the pointer when the gesture started. */\n\tsquare: Square | null\n\t/** Angle and scale of the square when the gesture started. */\n\tstartAngle: number\n\tstartScale: number\n}\n\nfunction init(context: TgdContext) {\n\tconst geometry = new TgdGeometryPlane({ sizeX: 1.2, sizeY: 1.2 })\n\t// The same squares are painted offscreen with their index as color.\n\tconst offscreen = new TgdContextOffscreen(context)\n\tconst squares: Square[] = POSITIONS.map((position, index) => ({\n\t\tmeshes: [\n\t\t\tnew TgdPainterMesh(context, {\n\t\t\t\tgeometry,\n\t\t\t\tmaterial: new TgdMaterialFlat({ color: COLORS[index] }),\n\t\t\t\ttransfo: { position },\n\t\t\t}),\n\t\t\tnew TgdPainterMesh(offscreen, {\n\t\t\t\tgeometry,\n\t\t\t\tmaterial: new TgdMaterialFlat({\n\t\t\t\t\tcolor: [...tgdCalcIndexToRGB(index + 1), 1],\n\t\t\t\t}),\n\t\t\t\ttransfo: { position },\n\t\t\t}),\n\t\t],\n\t\tangle: 0,\n\t\tscale: 1,\n\t}))\n\toffscreen.add(\n\t\tnew TgdPainterClear(offscreen, { color: [0, 0, 0, 1] }),\n\t\tnew TgdPainterState(offscreen, {\n\t\t\tcull: \"off\",\n\t\t\tchildren: squares.map((square) => square.meshes[1]),\n\t\t}),\n\t)\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { color: [0.1, 0.1, 0.15, 1] }),\n\t\tnew TgdPainterState(context, {\n\t\t\tcull: \"off\",\n\t\t\tchildren: squares.map((square) => square.meshes[0]),\n\t\t}),\n\t\toffscreen.paint,\n\t)\n\tcontext.camera.fitSpaceAtTarget(4.4, 4.4)\n\tcontext.paint()\n\n\tconst selection: Selection = {\n\t\tsquares,\n\t\tsquare: null,\n\t\tstartAngle: 0,\n\t\tstartScale: 1,\n\t}\n\tconst { pointer } = context.inputs\n\t// Both \"Start\" events are dispatched before any eventRotate/eventScale,\n\t// so we can pick the square and save its state in one of them.\n\tpointer.eventScaleStart.addListener((event) => select(selection, offscreen, event))\n\tpointer.eventScaleEnd.addListener(() => {\n\t\tselection.square = null\n\t})\n\tpointer.eventRotate.addListener((event) => {\n\t\trotate(selection, event.angle)\n\t\tcontext.paint()\n\t})\n\tpointer.eventScale.addListener((event) => {\n\t\tscale(selection, event.scale)\n\t\tcontext.paint()\n\t})\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />\n}\n\n/**\n * Read the index of the square under the center of the gesture\n * in the offscreen picture.\n */\nfunction select(selection: Selection, offscreen: TgdContextOffscreen, event: TgdInputPointerEventScale) {\n\tconst { x, y } = event.current\n\tconst index = tgdCalcPixelToIndex(offscreen.readPixel(x, y))\n\tconst square = selection.squares[index - 1] ?? null\n\tselection.square = square\n\tif (!square) return\n\n\tselection.startAngle = square.angle\n\tselection.startScale = square.scale\n}\n\nfunction rotate(selection: Selection, angle: number) {\n\tconst { square } = selection\n\tif (!square) return\n\n\tsquare.angle = selection.startAngle + angle\n\tconst orientation = TgdQuat.rotateAroundZ(square.angle)\n\tfor (const mesh of square.meshes) mesh.transfo.setOrientation(orientation)\n}\n\nfunction scale(selection: Selection, scale: number) {\n\tconst { square } = selection\n\tif (!square) return\n\n\tsquare.scale = tgdCalcClamp(selection.startScale * scale, 0.2, 3)\n\tfor (const mesh of square.meshes) mesh.transfo.setScale(square.scale, square.scale, square.scale)\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_gestures_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/_gestures/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/_gestures/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/_gestures/index.tsx",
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
1986(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _gestures__rspack_import_1 = __webpack_require__(9186);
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
        hr: "hr",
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
                children: "Rotate and scale gestures"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Put two fingers on a square to rotate it and scale it.\nWithout a touch screen, hold ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "Shift"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 6,
                        columnNumber: 30
                    }, this),
                    " and drag a square:\nhorizontal moves rotate it, vertical moves scale it."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_gestures__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdInputPointer.html",
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                            children: "TgdInputPointer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                            lineNumber: 11,
                            columnNumber: 2
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 11,
                        columnNumber: 1
                    }, this),
                    " dispatches these events for the gestures:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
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
                                children: "eventRotate"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 13,
                                columnNumber: 3
                            }, this),
                            ": ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "angle"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 13,
                                columnNumber: 18
                            }, this),
                            " is in radians, counter-clockwise, since the start of the gesture."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 13,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "eventScale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 14,
                                columnNumber: 3
                            }, this),
                            ": ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "scale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 14,
                                columnNumber: 17
                            }, this),
                            " is the factor since the start of the gesture."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 14,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "eventRotateStart"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 15,
                                columnNumber: 3
                            }, this),
                            " / ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "eventScaleStart"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 15,
                                columnNumber: 24
                            }, this),
                            ": the gesture begins (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "angle"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 15,
                                columnNumber: 63
                            }, this),
                            " is 0, ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "scale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 15,
                                columnNumber: 77
                            }, this),
                            " is 1)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "eventRotateEnd"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 16,
                                columnNumber: 3
                            }, this),
                            " / ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "eventScaleEnd"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 16,
                                columnNumber: 22
                            }, this),
                            ": the gesture ends, with the last ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "angle"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 16,
                                columnNumber: 71
                            }, this),
                            " and ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "scale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 16,
                                columnNumber: 83
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Both give the center of the gesture in ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "current"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 18,
                        columnNumber: 40
                    }, this),
                    ", in the same coordinates as the other pointer events\n(between -1 and +1). With two fingers, it's the point between the fingers. With Shift+drag, it's the point\nwhere the pointer went down."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 18,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        " { pointer } = context.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "inputs"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "\npointer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventRotateStart"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: "() =>"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        " {\n    startAngle = angle\n})\npointer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventScaleStart"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: "() =>"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        " {\n    startScale = scale\n})\npointer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventRotate"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "event"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        " {\n    transfo.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "setOrientation"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdQuat"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "rotateAroundZ"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(startAngle + event.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "angle"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "))\n})\npointer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventScale"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "event"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        " {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        " s = startScale * event.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "scale"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "\n    transfo.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "setScale"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
                        }, this),
                        "(s, s, s)\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                    lineNumber: 22,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 22,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Since the values are relative to the start of the gesture, save the state of your object in the \"Start\" events.\nIn this demo, ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "eventScaleStart"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 40,
                        columnNumber: 15
                    }, this),
                    " also picks the square under the center of the gesture."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 39,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "A third finger touching or leaving the screen doesn't restart the gesture: the values stay continuous.\nBut if only one finger remains, the gesture ends. The next finger starts a new gesture."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 42,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "You can tune the Shift+drag gesture:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 45,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "pointer.shiftDragWidthPerTurn"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 47,
                                columnNumber: 3
                            }, this),
                            ": horizontal distance for a full turn, as a fraction of the canvas width (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 47,
                                columnNumber: 116
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 47,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "pointer.shiftDragHeightPerDoubling"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 48,
                                columnNumber: 3
                            }, this),
                            ": vertical distance to double the scale, as a fraction of the canvas height (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 48,
                                columnNumber: 124
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 48,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "pointer.shiftDragGesture = false"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                                lineNumber: 49,
                                columnNumber: 3
                            }, this),
                            " disables it."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 49,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 47,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "eventMove"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                        lineNumber: 51,
                        columnNumber: 1
                    }, this),
                    " is still dispatched during these gestures."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 51,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 53,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/input",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                    lineNumber: 55,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
                lineNumber: 55,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/input/gestures/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfaW5wdXRfZ2VzdHVyZXNfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlX2Nzcy1jYmNiZDQuYWQwNTRmNWVjMmY0Y2MzMS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL2lucHV0L2dlc3R1cmVzL19nZXN0dXJlcy9nZXN0dXJlcy5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvaW5wdXQvZ2VzdHVyZXMvX2dlc3R1cmVzL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvaW5wdXQvZ2VzdHVyZXMvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG5cdHR5cGUgQXJyYXlOdW1iZXIzLFxuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0dGdkQ2FsY0NsYW1wLFxuXHR0Z2RDYWxjSW5kZXhUb1JHQixcblx0dGdkQ2FsY1BpeGVsVG9JbmRleCxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RDb250ZXh0T2Zmc2NyZWVuLFxuXHRUZ2RHZW9tZXRyeVBsYW5lLFxuXHR0eXBlIFRnZElucHV0UG9pbnRlckV2ZW50U2NhbGUsXG5cdFRnZE1hdGVyaWFsRmxhdCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RRdWF0LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbmNvbnN0IENPTE9SUzogQXJyYXlOdW1iZXI0W10gPSBbXG5cdFswLjksIDAuMiwgMC4yLCAxXSxcblx0WzAuMiwgMC44LCAwLjMsIDFdLFxuXHRbMC4yLCAwLjUsIDEsIDFdLFxuXHRbMSwgMC44LCAwLjEsIDFdLFxuXVxuXG5jb25zdCBQT1NJVElPTlM6IEFycmF5TnVtYmVyM1tdID0gW1xuXHRbLTEsICsxLCAwXSxcblx0WysxLCArMSwgMF0sXG5cdFstMSwgLTEsIDBdLFxuXHRbKzEsIC0xLCAwXSxcbl1cblxuaW50ZXJmYWNlIFNxdWFyZSB7XG5cdC8qKiBUaGUgdmlzaWJsZSBtZXNoIGFuZCBpdHMgdHdpbiBpbiB0aGUgcGlja2luZyBjb250ZXh0LiAqL1xuXHRtZXNoZXM6IFRnZFBhaW50ZXJNZXNoW11cblx0YW5nbGU6IG51bWJlclxuXHRzY2FsZTogbnVtYmVyXG59XG5cbmludGVyZmFjZSBTZWxlY3Rpb24ge1xuXHRzcXVhcmVzOiBTcXVhcmVbXVxuXHQvKiogVGhlIHNxdWFyZSB1bmRlciB0aGUgcG9pbnRlciB3aGVuIHRoZSBnZXN0dXJlIHN0YXJ0ZWQuICovXG5cdHNxdWFyZTogU3F1YXJlIHwgbnVsbFxuXHQvKiogQW5nbGUgYW5kIHNjYWxlIG9mIHRoZSBzcXVhcmUgd2hlbiB0aGUgZ2VzdHVyZSBzdGFydGVkLiAqL1xuXHRzdGFydEFuZ2xlOiBudW1iZXJcblx0c3RhcnRTY2FsZTogbnVtYmVyXG59XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuXHQvLyAjYmVnaW4gU3F1YXJlcyBhbmQgcGlja2luZ1xuXHRjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHsgc2l6ZVg6IDEuMiwgc2l6ZVk6IDEuMiB9KVxuXHQvLyBUaGUgc2FtZSBzcXVhcmVzIGFyZSBwYWludGVkIG9mZnNjcmVlbiB3aXRoIHRoZWlyIGluZGV4IGFzIGNvbG9yLlxuXHRjb25zdCBvZmZzY3JlZW4gPSBuZXcgVGdkQ29udGV4dE9mZnNjcmVlbihjb250ZXh0KVxuXHRjb25zdCBzcXVhcmVzOiBTcXVhcmVbXSA9IFBPU0lUSU9OUy5tYXAoKHBvc2l0aW9uLCBpbmRleCkgPT4gKHtcblx0XHRtZXNoZXM6IFtcblx0XHRcdG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG5cdFx0XHRcdGdlb21ldHJ5LFxuXHRcdFx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBDT0xPUlNbaW5kZXhdIH0pLFxuXHRcdFx0XHR0cmFuc2ZvOiB7IHBvc2l0aW9uIH0sXG5cdFx0XHR9KSxcblx0XHRcdG5ldyBUZ2RQYWludGVyTWVzaChvZmZzY3JlZW4sIHtcblx0XHRcdFx0Z2VvbWV0cnksXG5cdFx0XHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcblx0XHRcdFx0XHRjb2xvcjogWy4uLnRnZENhbGNJbmRleFRvUkdCKGluZGV4ICsgMSksIDFdLFxuXHRcdFx0XHR9KSxcblx0XHRcdFx0dHJhbnNmbzogeyBwb3NpdGlvbiB9LFxuXHRcdFx0fSksXG5cdFx0XSxcblx0XHRhbmdsZTogMCxcblx0XHRzY2FsZTogMSxcblx0fSkpXG5cdG9mZnNjcmVlbi5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihvZmZzY3JlZW4sIHsgY29sb3I6IFswLCAwLCAwLCAxXSB9KSxcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKG9mZnNjcmVlbiwge1xuXHRcdFx0Y3VsbDogXCJvZmZcIixcblx0XHRcdGNoaWxkcmVuOiBzcXVhcmVzLm1hcCgoc3F1YXJlKSA9PiBzcXVhcmUubWVzaGVzWzFdKSxcblx0XHR9KSxcblx0KVxuXHRjb250ZXh0LmFkZChcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjEsIDAuMSwgMC4xNSwgMV0gfSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRjdWxsOiBcIm9mZlwiLFxuXHRcdFx0Y2hpbGRyZW46IHNxdWFyZXMubWFwKChzcXVhcmUpID0+IHNxdWFyZS5tZXNoZXNbMF0pLFxuXHRcdH0pLFxuXHRcdG9mZnNjcmVlbi5wYWludCxcblx0KVxuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQuNCwgNC40KVxuXHRjb250ZXh0LnBhaW50KClcblx0Ly8gI2VuZFxuXG5cdC8vICNiZWdpbiBHZXN0dXJlc1xuXHRjb25zdCBzZWxlY3Rpb246IFNlbGVjdGlvbiA9IHtcblx0XHRzcXVhcmVzLFxuXHRcdHNxdWFyZTogbnVsbCxcblx0XHRzdGFydEFuZ2xlOiAwLFxuXHRcdHN0YXJ0U2NhbGU6IDEsXG5cdH1cblx0Y29uc3QgeyBwb2ludGVyIH0gPSBjb250ZXh0LmlucHV0c1xuXHQvLyBCb3RoIFwiU3RhcnRcIiBldmVudHMgYXJlIGRpc3BhdGNoZWQgYmVmb3JlIGFueSBldmVudFJvdGF0ZS9ldmVudFNjYWxlLFxuXHQvLyBzbyB3ZSBjYW4gcGljayB0aGUgc3F1YXJlIGFuZCBzYXZlIGl0cyBzdGF0ZSBpbiBvbmUgb2YgdGhlbS5cblx0cG9pbnRlci5ldmVudFNjYWxlU3RhcnQuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiBzZWxlY3Qoc2VsZWN0aW9uLCBvZmZzY3JlZW4sIGV2ZW50KSlcblx0cG9pbnRlci5ldmVudFNjYWxlRW5kLmFkZExpc3RlbmVyKCgpID0+IHtcblx0XHRzZWxlY3Rpb24uc3F1YXJlID0gbnVsbFxuXHR9KVxuXHRwb2ludGVyLmV2ZW50Um90YXRlLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xuXHRcdHJvdGF0ZShzZWxlY3Rpb24sIGV2ZW50LmFuZ2xlKVxuXHRcdGNvbnRleHQucGFpbnQoKVxuXHR9KVxuXHRwb2ludGVyLmV2ZW50U2NhbGUuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XG5cdFx0c2NhbGUoc2VsZWN0aW9uLCBldmVudC5zY2FsZSlcblx0XHRjb250ZXh0LnBhaW50KClcblx0fSlcblx0Ly8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gLz5cbn1cblxuLy8gI2JlZ2luIHNlbGVjdCgpXG4vKipcbiAqIFJlYWQgdGhlIGluZGV4IG9mIHRoZSBzcXVhcmUgdW5kZXIgdGhlIGNlbnRlciBvZiB0aGUgZ2VzdHVyZVxuICogaW4gdGhlIG9mZnNjcmVlbiBwaWN0dXJlLlxuICovXG5mdW5jdGlvbiBzZWxlY3Qoc2VsZWN0aW9uOiBTZWxlY3Rpb24sIG9mZnNjcmVlbjogVGdkQ29udGV4dE9mZnNjcmVlbiwgZXZlbnQ6IFRnZElucHV0UG9pbnRlckV2ZW50U2NhbGUpIHtcblx0Y29uc3QgeyB4LCB5IH0gPSBldmVudC5jdXJyZW50XG5cdGNvbnN0IGluZGV4ID0gdGdkQ2FsY1BpeGVsVG9JbmRleChvZmZzY3JlZW4ucmVhZFBpeGVsKHgsIHkpKVxuXHRjb25zdCBzcXVhcmUgPSBzZWxlY3Rpb24uc3F1YXJlc1tpbmRleCAtIDFdID8/IG51bGxcblx0c2VsZWN0aW9uLnNxdWFyZSA9IHNxdWFyZVxuXHRpZiAoIXNxdWFyZSkgcmV0dXJuXG5cblx0c2VsZWN0aW9uLnN0YXJ0QW5nbGUgPSBzcXVhcmUuYW5nbGVcblx0c2VsZWN0aW9uLnN0YXJ0U2NhbGUgPSBzcXVhcmUuc2NhbGVcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIHJvdGF0ZSgpXG5mdW5jdGlvbiByb3RhdGUoc2VsZWN0aW9uOiBTZWxlY3Rpb24sIGFuZ2xlOiBudW1iZXIpIHtcblx0Y29uc3QgeyBzcXVhcmUgfSA9IHNlbGVjdGlvblxuXHRpZiAoIXNxdWFyZSkgcmV0dXJuXG5cblx0c3F1YXJlLmFuZ2xlID0gc2VsZWN0aW9uLnN0YXJ0QW5nbGUgKyBhbmdsZVxuXHRjb25zdCBvcmllbnRhdGlvbiA9IFRnZFF1YXQucm90YXRlQXJvdW5kWihzcXVhcmUuYW5nbGUpXG5cdGZvciAoY29uc3QgbWVzaCBvZiBzcXVhcmUubWVzaGVzKSBtZXNoLnRyYW5zZm8uc2V0T3JpZW50YXRpb24ob3JpZW50YXRpb24pXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBzY2FsZSgpXG5mdW5jdGlvbiBzY2FsZShzZWxlY3Rpb246IFNlbGVjdGlvbiwgc2NhbGU6IG51bWJlcikge1xuXHRjb25zdCB7IHNxdWFyZSB9ID0gc2VsZWN0aW9uXG5cdGlmICghc3F1YXJlKSByZXR1cm5cblxuXHRzcXVhcmUuc2NhbGUgPSB0Z2RDYWxjQ2xhbXAoc2VsZWN0aW9uLnN0YXJ0U2NhbGUgKiBzY2FsZSwgMC4yLCAzKVxuXHRmb3IgKGNvbnN0IG1lc2ggb2Ygc3F1YXJlLm1lc2hlcykgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHNxdWFyZS5zY2FsZSwgc3F1YXJlLnNjYWxlLCBzcXVhcmUuc2NhbGUpXG59XG4vLyAjZW5kXG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9nZXN0dXJlcy5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJTcXVhcmVzIGFuZCBwaWNraW5nXCI6XCJcXHRjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHsgc2l6ZVg6IDEuMiwgc2l6ZVk6IDEuMiB9KVxcblxcdC8vIFRoZSBzYW1lIHNxdWFyZXMgYXJlIHBhaW50ZWQgb2Zmc2NyZWVuIHdpdGggdGhlaXIgaW5kZXggYXMgY29sb3IuXFxuXFx0Y29uc3Qgb2Zmc2NyZWVuID0gbmV3IFRnZENvbnRleHRPZmZzY3JlZW4oY29udGV4dClcXG5cXHRjb25zdCBzcXVhcmVzOiBTcXVhcmVbXSA9IFBPU0lUSU9OUy5tYXAoKHBvc2l0aW9uLCBpbmRleCkgPT4gKHtcXG5cXHRcXHRtZXNoZXM6IFtcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IENPTE9SU1tpbmRleF0gfSksXFxuXFx0XFx0XFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbiB9LFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaChvZmZzY3JlZW4sIHtcXG5cXHRcXHRcXHRcXHRnZW9tZXRyeSxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7XFxuXFx0XFx0XFx0XFx0XFx0Y29sb3I6IFsuLi50Z2RDYWxjSW5kZXhUb1JHQihpbmRleCArIDEpLCAxXSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHR0cmFuc2ZvOiB7IHBvc2l0aW9uIH0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHRcXHRhbmdsZTogMCxcXG5cXHRcXHRzY2FsZTogMSxcXG5cXHR9KSlcXG5cXHRvZmZzY3JlZW4uYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIob2Zmc2NyZWVuLCB7IGNvbG9yOiBbMCwgMCwgMCwgMV0gfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShvZmZzY3JlZW4sIHtcXG5cXHRcXHRcXHRjdWxsOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogc3F1YXJlcy5tYXAoKHNxdWFyZSkgPT4gc3F1YXJlLm1lc2hlc1sxXSksXFxuXFx0XFx0fSksXFxuXFx0KVxcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4xLCAwLjE1LCAxXSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRjdWxsOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogc3F1YXJlcy5tYXAoKHNxdWFyZSkgPT4gc3F1YXJlLm1lc2hlc1swXSksXFxuXFx0XFx0fSksXFxuXFx0XFx0b2Zmc2NyZWVuLnBhaW50LFxcblxcdClcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQuNCwgNC40KVxcblxcdGNvbnRleHQucGFpbnQoKVwiLFwiR2VzdHVyZXNcIjpcIlxcdGNvbnN0IHNlbGVjdGlvbjogU2VsZWN0aW9uID0ge1xcblxcdFxcdHNxdWFyZXMsXFxuXFx0XFx0c3F1YXJlOiBudWxsLFxcblxcdFxcdHN0YXJ0QW5nbGU6IDAsXFxuXFx0XFx0c3RhcnRTY2FsZTogMSxcXG5cXHR9XFxuXFx0Y29uc3QgeyBwb2ludGVyIH0gPSBjb250ZXh0LmlucHV0c1xcblxcdC8vIEJvdGggXFxcIlN0YXJ0XFxcIiBldmVudHMgYXJlIGRpc3BhdGNoZWQgYmVmb3JlIGFueSBldmVudFJvdGF0ZS9ldmVudFNjYWxlLFxcblxcdC8vIHNvIHdlIGNhbiBwaWNrIHRoZSBzcXVhcmUgYW5kIHNhdmUgaXRzIHN0YXRlIGluIG9uZSBvZiB0aGVtLlxcblxcdHBvaW50ZXIuZXZlbnRTY2FsZVN0YXJ0LmFkZExpc3RlbmVyKChldmVudCkgPT4gc2VsZWN0KHNlbGVjdGlvbiwgb2Zmc2NyZWVuLCBldmVudCkpXFxuXFx0cG9pbnRlci5ldmVudFNjYWxlRW5kLmFkZExpc3RlbmVyKCgpID0+IHtcXG5cXHRcXHRzZWxlY3Rpb24uc3F1YXJlID0gbnVsbFxcblxcdH0pXFxuXFx0cG9pbnRlci5ldmVudFJvdGF0ZS5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcXG5cXHRcXHRyb3RhdGUoc2VsZWN0aW9uLCBldmVudC5hbmdsZSlcXG5cXHRcXHRjb250ZXh0LnBhaW50KClcXG5cXHR9KVxcblxcdHBvaW50ZXIuZXZlbnRTY2FsZS5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcXG5cXHRcXHRzY2FsZShzZWxlY3Rpb24sIGV2ZW50LnNjYWxlKVxcblxcdFxcdGNvbnRleHQucGFpbnQoKVxcblxcdH0pXCIsXCJzZWxlY3QoKVwiOlwiLyoqXFxuICogUmVhZCB0aGUgaW5kZXggb2YgdGhlIHNxdWFyZSB1bmRlciB0aGUgY2VudGVyIG9mIHRoZSBnZXN0dXJlXFxuICogaW4gdGhlIG9mZnNjcmVlbiBwaWN0dXJlLlxcbiAqL1xcbmZ1bmN0aW9uIHNlbGVjdChzZWxlY3Rpb246IFNlbGVjdGlvbiwgb2Zmc2NyZWVuOiBUZ2RDb250ZXh0T2Zmc2NyZWVuLCBldmVudDogVGdkSW5wdXRQb2ludGVyRXZlbnRTY2FsZSkge1xcblxcdGNvbnN0IHsgeCwgeSB9ID0gZXZlbnQuY3VycmVudFxcblxcdGNvbnN0IGluZGV4ID0gdGdkQ2FsY1BpeGVsVG9JbmRleChvZmZzY3JlZW4ucmVhZFBpeGVsKHgsIHkpKVxcblxcdGNvbnN0IHNxdWFyZSA9IHNlbGVjdGlvbi5zcXVhcmVzW2luZGV4IC0gMV0gPz8gbnVsbFxcblxcdHNlbGVjdGlvbi5zcXVhcmUgPSBzcXVhcmVcXG5cXHRpZiAoIXNxdWFyZSkgcmV0dXJuXFxuXFxuXFx0c2VsZWN0aW9uLnN0YXJ0QW5nbGUgPSBzcXVhcmUuYW5nbGVcXG5cXHRzZWxlY3Rpb24uc3RhcnRTY2FsZSA9IHNxdWFyZS5zY2FsZVxcbn1cIixcInJvdGF0ZSgpXCI6XCJmdW5jdGlvbiByb3RhdGUoc2VsZWN0aW9uOiBTZWxlY3Rpb24sIGFuZ2xlOiBudW1iZXIpIHtcXG5cXHRjb25zdCB7IHNxdWFyZSB9ID0gc2VsZWN0aW9uXFxuXFx0aWYgKCFzcXVhcmUpIHJldHVyblxcblxcblxcdHNxdWFyZS5hbmdsZSA9IHNlbGVjdGlvbi5zdGFydEFuZ2xlICsgYW5nbGVcXG5cXHRjb25zdCBvcmllbnRhdGlvbiA9IFRnZFF1YXQucm90YXRlQXJvdW5kWihzcXVhcmUuYW5nbGUpXFxuXFx0Zm9yIChjb25zdCBtZXNoIG9mIHNxdWFyZS5tZXNoZXMpIG1lc2gudHJhbnNmby5zZXRPcmllbnRhdGlvbihvcmllbnRhdGlvbilcXG59XCIsXCJzY2FsZSgpXCI6XCJmdW5jdGlvbiBzY2FsZShzZWxlY3Rpb246IFNlbGVjdGlvbiwgc2NhbGU6IG51bWJlcikge1xcblxcdGNvbnN0IHsgc3F1YXJlIH0gPSBzZWxlY3Rpb25cXG5cXHRpZiAoIXNxdWFyZSkgcmV0dXJuXFxuXFxuXFx0c3F1YXJlLnNjYWxlID0gdGdkQ2FsY0NsYW1wKHNlbGVjdGlvbi5zdGFydFNjYWxlICogc2NhbGUsIDAuMiwgMylcXG5cXHRmb3IgKGNvbnN0IG1lc2ggb2Ygc3F1YXJlLm1lc2hlcykgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHNxdWFyZS5zY2FsZSwgc3F1YXJlLnNjYWxlLCBzcXVhcmUuc2NhbGUpXFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyMyxcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHR0Z2RDYWxjQ2xhbXAsXFxuXFx0dGdkQ2FsY0luZGV4VG9SR0IsXFxuXFx0dGdkQ2FsY1BpeGVsVG9JbmRleCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udGV4dE9mZnNjcmVlbixcXG5cXHRUZ2RHZW9tZXRyeVBsYW5lLFxcblxcdHR5cGUgVGdkSW5wdXRQb2ludGVyRXZlbnRTY2FsZSxcXG5cXHRUZ2RNYXRlcmlhbEZsYXQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RRdWF0LFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcblxcbmNvbnN0IENPTE9SUzogQXJyYXlOdW1iZXI0W10gPSBbXFxuXFx0WzAuOSwgMC4yLCAwLjIsIDFdLFxcblxcdFswLjIsIDAuOCwgMC4zLCAxXSxcXG5cXHRbMC4yLCAwLjUsIDEsIDFdLFxcblxcdFsxLCAwLjgsIDAuMSwgMV0sXFxuXVxcblxcbmNvbnN0IFBPU0lUSU9OUzogQXJyYXlOdW1iZXIzW10gPSBbXFxuXFx0Wy0xLCArMSwgMF0sXFxuXFx0WysxLCArMSwgMF0sXFxuXFx0Wy0xLCAtMSwgMF0sXFxuXFx0WysxLCAtMSwgMF0sXFxuXVxcblxcbmludGVyZmFjZSBTcXVhcmUge1xcblxcdC8qKiBUaGUgdmlzaWJsZSBtZXNoIGFuZCBpdHMgdHdpbiBpbiB0aGUgcGlja2luZyBjb250ZXh0LiAqL1xcblxcdG1lc2hlczogVGdkUGFpbnRlck1lc2hbXVxcblxcdGFuZ2xlOiBudW1iZXJcXG5cXHRzY2FsZTogbnVtYmVyXFxufVxcblxcbmludGVyZmFjZSBTZWxlY3Rpb24ge1xcblxcdHNxdWFyZXM6IFNxdWFyZVtdXFxuXFx0LyoqIFRoZSBzcXVhcmUgdW5kZXIgdGhlIHBvaW50ZXIgd2hlbiB0aGUgZ2VzdHVyZSBzdGFydGVkLiAqL1xcblxcdHNxdWFyZTogU3F1YXJlIHwgbnVsbFxcblxcdC8qKiBBbmdsZSBhbmQgc2NhbGUgb2YgdGhlIHNxdWFyZSB3aGVuIHRoZSBnZXN0dXJlIHN0YXJ0ZWQuICovXFxuXFx0c3RhcnRBbmdsZTogbnVtYmVyXFxuXFx0c3RhcnRTY2FsZTogbnVtYmVyXFxufVxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMS4yLCBzaXplWTogMS4yIH0pXFxuXFx0Ly8gVGhlIHNhbWUgc3F1YXJlcyBhcmUgcGFpbnRlZCBvZmZzY3JlZW4gd2l0aCB0aGVpciBpbmRleCBhcyBjb2xvci5cXG5cXHRjb25zdCBvZmZzY3JlZW4gPSBuZXcgVGdkQ29udGV4dE9mZnNjcmVlbihjb250ZXh0KVxcblxcdGNvbnN0IHNxdWFyZXM6IFNxdWFyZVtdID0gUE9TSVRJT05TLm1hcCgocG9zaXRpb24sIGluZGV4KSA9PiAoe1xcblxcdFxcdG1lc2hlczogW1xcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0Z2VvbWV0cnksXFxuXFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogQ09MT1JTW2luZGV4XSB9KSxcXG5cXHRcXHRcXHRcXHR0cmFuc2ZvOiB7IHBvc2l0aW9uIH0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKG9mZnNjcmVlbiwge1xcblxcdFxcdFxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcXG5cXHRcXHRcXHRcXHRcXHRjb2xvcjogWy4uLnRnZENhbGNJbmRleFRvUkdCKGluZGV4ICsgMSksIDFdLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb24gfSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHRdLFxcblxcdFxcdGFuZ2xlOiAwLFxcblxcdFxcdHNjYWxlOiAxLFxcblxcdH0pKVxcblxcdG9mZnNjcmVlbi5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihvZmZzY3JlZW4sIHsgY29sb3I6IFswLCAwLCAwLCAxXSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKG9mZnNjcmVlbiwge1xcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBzcXVhcmVzLm1hcCgoc3F1YXJlKSA9PiBzcXVhcmUubWVzaGVzWzFdKSxcXG5cXHRcXHR9KSxcXG5cXHQpXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4xLCAwLjEsIDAuMTUsIDFdIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBzcXVhcmVzLm1hcCgoc3F1YXJlKSA9PiBzcXVhcmUubWVzaGVzWzBdKSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRvZmZzY3JlZW4ucGFpbnQsXFxuXFx0KVxcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNC40LCA0LjQpXFxuXFx0Y29udGV4dC5wYWludCgpXFxuXFxuXFx0Y29uc3Qgc2VsZWN0aW9uOiBTZWxlY3Rpb24gPSB7XFxuXFx0XFx0c3F1YXJlcyxcXG5cXHRcXHRzcXVhcmU6IG51bGwsXFxuXFx0XFx0c3RhcnRBbmdsZTogMCxcXG5cXHRcXHRzdGFydFNjYWxlOiAxLFxcblxcdH1cXG5cXHRjb25zdCB7IHBvaW50ZXIgfSA9IGNvbnRleHQuaW5wdXRzXFxuXFx0Ly8gQm90aCBcXFwiU3RhcnRcXFwiIGV2ZW50cyBhcmUgZGlzcGF0Y2hlZCBiZWZvcmUgYW55IGV2ZW50Um90YXRlL2V2ZW50U2NhbGUsXFxuXFx0Ly8gc28gd2UgY2FuIHBpY2sgdGhlIHNxdWFyZSBhbmQgc2F2ZSBpdHMgc3RhdGUgaW4gb25lIG9mIHRoZW0uXFxuXFx0cG9pbnRlci5ldmVudFNjYWxlU3RhcnQuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiBzZWxlY3Qoc2VsZWN0aW9uLCBvZmZzY3JlZW4sIGV2ZW50KSlcXG5cXHRwb2ludGVyLmV2ZW50U2NhbGVFbmQuYWRkTGlzdGVuZXIoKCkgPT4ge1xcblxcdFxcdHNlbGVjdGlvbi5zcXVhcmUgPSBudWxsXFxuXFx0fSlcXG5cXHRwb2ludGVyLmV2ZW50Um90YXRlLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcblxcdFxcdHJvdGF0ZShzZWxlY3Rpb24sIGV2ZW50LmFuZ2xlKVxcblxcdFxcdGNvbnRleHQucGFpbnQoKVxcblxcdH0pXFxuXFx0cG9pbnRlci5ldmVudFNjYWxlLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcblxcdFxcdHNjYWxlKHNlbGVjdGlvbiwgZXZlbnQuc2NhbGUpXFxuXFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0fSlcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gLz5cXG59XFxuXFxuLyoqXFxuICogUmVhZCB0aGUgaW5kZXggb2YgdGhlIHNxdWFyZSB1bmRlciB0aGUgY2VudGVyIG9mIHRoZSBnZXN0dXJlXFxuICogaW4gdGhlIG9mZnNjcmVlbiBwaWN0dXJlLlxcbiAqL1xcbmZ1bmN0aW9uIHNlbGVjdChzZWxlY3Rpb246IFNlbGVjdGlvbiwgb2Zmc2NyZWVuOiBUZ2RDb250ZXh0T2Zmc2NyZWVuLCBldmVudDogVGdkSW5wdXRQb2ludGVyRXZlbnRTY2FsZSkge1xcblxcdGNvbnN0IHsgeCwgeSB9ID0gZXZlbnQuY3VycmVudFxcblxcdGNvbnN0IGluZGV4ID0gdGdkQ2FsY1BpeGVsVG9JbmRleChvZmZzY3JlZW4ucmVhZFBpeGVsKHgsIHkpKVxcblxcdGNvbnN0IHNxdWFyZSA9IHNlbGVjdGlvbi5zcXVhcmVzW2luZGV4IC0gMV0gPz8gbnVsbFxcblxcdHNlbGVjdGlvbi5zcXVhcmUgPSBzcXVhcmVcXG5cXHRpZiAoIXNxdWFyZSkgcmV0dXJuXFxuXFxuXFx0c2VsZWN0aW9uLnN0YXJ0QW5nbGUgPSBzcXVhcmUuYW5nbGVcXG5cXHRzZWxlY3Rpb24uc3RhcnRTY2FsZSA9IHNxdWFyZS5zY2FsZVxcbn1cXG5cXG5mdW5jdGlvbiByb3RhdGUoc2VsZWN0aW9uOiBTZWxlY3Rpb24sIGFuZ2xlOiBudW1iZXIpIHtcXG5cXHRjb25zdCB7IHNxdWFyZSB9ID0gc2VsZWN0aW9uXFxuXFx0aWYgKCFzcXVhcmUpIHJldHVyblxcblxcblxcdHNxdWFyZS5hbmdsZSA9IHNlbGVjdGlvbi5zdGFydEFuZ2xlICsgYW5nbGVcXG5cXHRjb25zdCBvcmllbnRhdGlvbiA9IFRnZFF1YXQucm90YXRlQXJvdW5kWihzcXVhcmUuYW5nbGUpXFxuXFx0Zm9yIChjb25zdCBtZXNoIG9mIHNxdWFyZS5tZXNoZXMpIG1lc2gudHJhbnNmby5zZXRPcmllbnRhdGlvbihvcmllbnRhdGlvbilcXG59XFxuXFxuZnVuY3Rpb24gc2NhbGUoc2VsZWN0aW9uOiBTZWxlY3Rpb24sIHNjYWxlOiBudW1iZXIpIHtcXG5cXHRjb25zdCB7IHNxdWFyZSB9ID0gc2VsZWN0aW9uXFxuXFx0aWYgKCFzcXVhcmUpIHJldHVyblxcblxcblxcdHNxdWFyZS5zY2FsZSA9IHRnZENhbGNDbGFtcChzZWxlY3Rpb24uc3RhcnRTY2FsZSAqIHNjYWxlLCAwLjIsIDMpXFxuXFx0Zm9yIChjb25zdCBtZXNoIG9mIHNxdWFyZS5tZXNoZXMpIG1lc2gudHJhbnNmby5zZXRTY2FsZShzcXVhcmUuc2NhbGUsIHNxdWFyZS5zY2FsZSwgc3F1YXJlLnNjYWxlKVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbInRnZENhbGNDbGFtcCIsInRnZENhbGNJbmRleFRvUkdCIiwidGdkQ2FsY1BpeGVsVG9JbmRleCIsIlRnZENvbnRleHRPZmZzY3JlZW4iLCJUZ2RHZW9tZXRyeVBsYW5lIiwiVGdkTWF0ZXJpYWxGbGF0IiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RRdWF0IiwiVmlldyIsIkNPTE9SUyIsIlBPU0lUSU9OUyIsImluaXQiLCJjb250ZXh0IiwiZ2VvbWV0cnkiLCJvZmZzY3JlZW4iLCJzcXVhcmVzIiwicG9zaXRpb24iLCJpbmRleCIsInNxdWFyZSIsInNlbGVjdGlvbiIsInBvaW50ZXIiLCJldmVudCIsInNlbGVjdCIsInJvdGF0ZSIsInNjYWxlIiwiRGVtbyIsIl9zZWxlY3Rpb25fc3F1YXJlc18iLCJfZXZlbnRfY3VycmVudCIsIngiLCJ5IiwiYW5nbGUiLCJvcmllbnRhdGlvbiIsIl9pdGVyYXRvckVycm9yIiwibWVzaCIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2MzSTtBQUNpQjtBQUV4QyxJQUFNVyxTQUF5QjtJQUM5QjtRQUFDO1FBQUs7UUFBSztRQUFLO0tBQUU7SUFDbEI7UUFBQztRQUFLO1FBQUs7UUFBSztLQUFFO0lBQ2xCO1FBQUM7UUFBSztRQUFLO1FBQUc7S0FBRTtJQUNoQjtRQUFDO1FBQUc7UUFBSztRQUFLO0tBQUU7Q0FDaEI7QUFFRCxJQUFNQyxZQUE0QjtJQUNqQztRQUFDLENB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