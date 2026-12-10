"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_input_gestures_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-cbcbd4"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfaW5wdXRfZ2VzdHVyZXNfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlX2Nzcy1jYmNiZDQuMjFhMDAzY2Q3N2EzYjRkMy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvaW5wdXQvZ2VzdHVyZXMvX2dlc3R1cmVzL2dlc3R1cmVzLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9pbnB1dC9nZXN0dXJlcy9fZ2VzdHVyZXMvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9pbnB1dC9nZXN0dXJlcy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjMsXG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxuXHR0Z2RDYWxjQ2xhbXAsXG5cdHRnZENhbGNJbmRleFRvUkdCLFxuXHR0Z2RDYWxjUGl4ZWxUb0luZGV4LFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRleHRPZmZzY3JlZW4sXG5cdFRnZEdlb21ldHJ5UGxhbmUsXG5cdHR5cGUgVGdkSW5wdXRQb2ludGVyRXZlbnRTY2FsZSxcblx0VGdkTWF0ZXJpYWxGbGF0LFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFF1YXQsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcblxuY29uc3QgQ09MT1JTOiBBcnJheU51bWJlcjRbXSA9IFtcblx0WzAuOSwgMC4yLCAwLjIsIDFdLFxuXHRbMC4yLCAwLjgsIDAuMywgMV0sXG5cdFswLjIsIDAuNSwgMSwgMV0sXG5cdFsxLCAwLjgsIDAuMSwgMV0sXG5dXG5cbmNvbnN0IFBPU0lUSU9OUzogQXJyYXlOdW1iZXIzW10gPSBbXG5cdFstMSwgKzEsIDBdLFxuXHRbKzEsICsxLCAwXSxcblx0Wy0xLCAtMSwgMF0sXG5cdFsrMSwgLTEsIDBdLFxuXVxuXG5pbnRlcmZhY2UgU3F1YXJlIHtcblx0LyoqIFRoZSB2aXNpYmxlIG1lc2ggYW5kIGl0cyB0d2luIGluIHRoZSBwaWNraW5nIGNvbnRleHQuICovXG5cdG1lc2hlczogVGdkUGFpbnRlck1lc2hbXVxuXHRhbmdsZTogbnVtYmVyXG5cdHNjYWxlOiBudW1iZXJcbn1cblxuaW50ZXJmYWNlIFNlbGVjdGlvbiB7XG5cdHNxdWFyZXM6IFNxdWFyZVtdXG5cdC8qKiBUaGUgc3F1YXJlIHVuZGVyIHRoZSBwb2ludGVyIHdoZW4gdGhlIGdlc3R1cmUgc3RhcnRlZC4gKi9cblx0c3F1YXJlOiBTcXVhcmUgfCBudWxsXG5cdC8qKiBBbmdsZSBhbmQgc2NhbGUgb2YgdGhlIHNxdWFyZSB3aGVuIHRoZSBnZXN0dXJlIHN0YXJ0ZWQuICovXG5cdHN0YXJ0QW5nbGU6IG51bWJlclxuXHRzdGFydFNjYWxlOiBudW1iZXJcbn1cblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdC8vICNiZWdpbiBTcXVhcmVzIGFuZCBwaWNraW5nXG5cdGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMS4yLCBzaXplWTogMS4yIH0pXG5cdC8vIFRoZSBzYW1lIHNxdWFyZXMgYXJlIHBhaW50ZWQgb2Zmc2NyZWVuIHdpdGggdGhlaXIgaW5kZXggYXMgY29sb3IuXG5cdGNvbnN0IG9mZnNjcmVlbiA9IG5ldyBUZ2RDb250ZXh0T2Zmc2NyZWVuKGNvbnRleHQpXG5cdGNvbnN0IHNxdWFyZXM6IFNxdWFyZVtdID0gUE9TSVRJT05TLm1hcCgocG9zaXRpb24sIGluZGV4KSA9PiAoe1xuXHRcdG1lc2hlczogW1xuXHRcdFx0bmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRcdFx0Z2VvbWV0cnksXG5cdFx0XHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IENPTE9SU1tpbmRleF0gfSksXG5cdFx0XHRcdHRyYW5zZm86IHsgcG9zaXRpb24gfSxcblx0XHRcdH0pLFxuXHRcdFx0bmV3IFRnZFBhaW50ZXJNZXNoKG9mZnNjcmVlbiwge1xuXHRcdFx0XHRnZW9tZXRyeSxcblx0XHRcdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoe1xuXHRcdFx0XHRcdGNvbG9yOiBbLi4udGdkQ2FsY0luZGV4VG9SR0IoaW5kZXggKyAxKSwgMV0sXG5cdFx0XHRcdH0pLFxuXHRcdFx0XHR0cmFuc2ZvOiB7IHBvc2l0aW9uIH0sXG5cdFx0XHR9KSxcblx0XHRdLFxuXHRcdGFuZ2xlOiAwLFxuXHRcdHNjYWxlOiAxLFxuXHR9KSlcblx0b2Zmc2NyZWVuLmFkZChcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKG9mZnNjcmVlbiwgeyBjb2xvcjogWzAsIDAsIDAsIDFdIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUob2Zmc2NyZWVuLCB7XG5cdFx0XHRjdWxsOiBcIm9mZlwiLFxuXHRcdFx0Y2hpbGRyZW46IHNxdWFyZXMubWFwKChzcXVhcmUpID0+IHNxdWFyZS5tZXNoZXNbMV0pLFxuXHRcdH0pLFxuXHQpXG5cdGNvbnRleHQuYWRkKFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4xLCAwLjE1LCAxXSB9KSxcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGN1bGw6IFwib2ZmXCIsXG5cdFx0XHRjaGlsZHJlbjogc3F1YXJlcy5tYXAoKHNxdWFyZSkgPT4gc3F1YXJlLm1lc2hlc1swXSksXG5cdFx0fSksXG5cdFx0b2Zmc2NyZWVuLnBhaW50LFxuXHQpXG5cdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNC40LCA0LjQpXG5cdGNvbnRleHQucGFpbnQoKVxuXHQvLyAjZW5kXG5cblx0Ly8gI2JlZ2luIEdlc3R1cmVzXG5cdGNvbnN0IHNlbGVjdGlvbjogU2VsZWN0aW9uID0ge1xuXHRcdHNxdWFyZXMsXG5cdFx0c3F1YXJlOiBudWxsLFxuXHRcdHN0YXJ0QW5nbGU6IDAsXG5cdFx0c3RhcnRTY2FsZTogMSxcblx0fVxuXHRjb25zdCB7IHBvaW50ZXIgfSA9IGNvbnRleHQuaW5wdXRzXG5cdC8vIEJvdGggXCJTdGFydFwiIGV2ZW50cyBhcmUgZGlzcGF0Y2hlZCBiZWZvcmUgYW55IGV2ZW50Um90YXRlL2V2ZW50U2NhbGUsXG5cdC8vIHNvIHdlIGNhbiBwaWNrIHRoZSBzcXVhcmUgYW5kIHNhdmUgaXRzIHN0YXRlIGluIG9uZSBvZiB0aGVtLlxuXHRwb2ludGVyLmV2ZW50U2NhbGVTdGFydC5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHNlbGVjdChzZWxlY3Rpb24sIG9mZnNjcmVlbiwgZXZlbnQpKVxuXHRwb2ludGVyLmV2ZW50U2NhbGVFbmQuYWRkTGlzdGVuZXIoKCkgPT4ge1xuXHRcdHNlbGVjdGlvbi5zcXVhcmUgPSBudWxsXG5cdH0pXG5cdHBvaW50ZXIuZXZlbnRSb3RhdGUuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XG5cdFx0cm90YXRlKHNlbGVjdGlvbiwgZXZlbnQuYW5nbGUpXG5cdFx0Y29udGV4dC5wYWludCgpXG5cdH0pXG5cdHBvaW50ZXIuZXZlbnRTY2FsZS5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcblx0XHRzY2FsZShzZWxlY3Rpb24sIGV2ZW50LnNjYWxlKVxuXHRcdGNvbnRleHQucGFpbnQoKVxuXHR9KVxuXHQvLyAjZW5kXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSAvPlxufVxuXG4vLyAjYmVnaW4gc2VsZWN0KClcbi8qKlxuICogUmVhZCB0aGUgaW5kZXggb2YgdGhlIHNxdWFyZSB1bmRlciB0aGUgY2VudGVyIG9mIHRoZSBnZXN0dXJlXG4gKiBpbiB0aGUgb2Zmc2NyZWVuIHBpY3R1cmUuXG4gKi9cbmZ1bmN0aW9uIHNlbGVjdChzZWxlY3Rpb246IFNlbGVjdGlvbiwgb2Zmc2NyZWVuOiBUZ2RDb250ZXh0T2Zmc2NyZWVuLCBldmVudDogVGdkSW5wdXRQb2ludGVyRXZlbnRTY2FsZSkge1xuXHRjb25zdCB7IHgsIHkgfSA9IGV2ZW50LmN1cnJlbnRcblx0Y29uc3QgaW5kZXggPSB0Z2RDYWxjUGl4ZWxUb0luZGV4KG9mZnNjcmVlbi5yZWFkUGl4ZWwoeCwgeSkpXG5cdGNvbnN0IHNxdWFyZSA9IHNlbGVjdGlvbi5zcXVhcmVzW2luZGV4IC0gMV0gPz8gbnVsbFxuXHRzZWxlY3Rpb24uc3F1YXJlID0gc3F1YXJlXG5cdGlmICghc3F1YXJlKSByZXR1cm5cblxuXHRzZWxlY3Rpb24uc3RhcnRBbmdsZSA9IHNxdWFyZS5hbmdsZVxuXHRzZWxlY3Rpb24uc3RhcnRTY2FsZSA9IHNxdWFyZS5zY2FsZVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gcm90YXRlKClcbmZ1bmN0aW9uIHJvdGF0ZShzZWxlY3Rpb246IFNlbGVjdGlvbiwgYW5nbGU6IG51bWJlcikge1xuXHRjb25zdCB7IHNxdWFyZSB9ID0gc2VsZWN0aW9uXG5cdGlmICghc3F1YXJlKSByZXR1cm5cblxuXHRzcXVhcmUuYW5nbGUgPSBzZWxlY3Rpb24uc3RhcnRBbmdsZSArIGFuZ2xlXG5cdGNvbnN0IG9yaWVudGF0aW9uID0gVGdkUXVhdC5yb3RhdGVBcm91bmRaKHNxdWFyZS5hbmdsZSlcblx0Zm9yIChjb25zdCBtZXNoIG9mIHNxdWFyZS5tZXNoZXMpIG1lc2gudHJhbnNmby5zZXRPcmllbnRhdGlvbihvcmllbnRhdGlvbilcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIHNjYWxlKClcbmZ1bmN0aW9uIHNjYWxlKHNlbGVjdGlvbjogU2VsZWN0aW9uLCBzY2FsZTogbnVtYmVyKSB7XG5cdGNvbnN0IHsgc3F1YXJlIH0gPSBzZWxlY3Rpb25cblx0aWYgKCFzcXVhcmUpIHJldHVyblxuXG5cdHNxdWFyZS5zY2FsZSA9IHRnZENhbGNDbGFtcChzZWxlY3Rpb24uc3RhcnRTY2FsZSAqIHNjYWxlLCAwLjIsIDMpXG5cdGZvciAoY29uc3QgbWVzaCBvZiBzcXVhcmUubWVzaGVzKSBtZXNoLnRyYW5zZm8uc2V0U2NhbGUoc3F1YXJlLnNjYWxlLCBzcXVhcmUuc2NhbGUsIHNxdWFyZS5zY2FsZSlcbn1cbi8vICNlbmRcbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2dlc3R1cmVzLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIlNxdWFyZXMgYW5kIHBpY2tpbmdcIjpcIlxcdGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMS4yLCBzaXplWTogMS4yIH0pXFxuXFx0Ly8gVGhlIHNhbWUgc3F1YXJlcyBhcmUgcGFpbnRlZCBvZmZzY3JlZW4gd2l0aCB0aGVpciBpbmRleCBhcyBjb2xvci5cXG5cXHRjb25zdCBvZmZzY3JlZW4gPSBuZXcgVGdkQ29udGV4dE9mZnNjcmVlbihjb250ZXh0KVxcblxcdGNvbnN0IHNxdWFyZXM6IFNxdWFyZVtdID0gUE9TSVRJT05TLm1hcCgocG9zaXRpb24sIGluZGV4KSA9PiAoe1xcblxcdFxcdG1lc2hlczogW1xcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0Z2VvbWV0cnksXFxuXFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogQ09MT1JTW2luZGV4XSB9KSxcXG5cXHRcXHRcXHRcXHR0cmFuc2ZvOiB7IHBvc2l0aW9uIH0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKG9mZnNjcmVlbiwge1xcblxcdFxcdFxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcXG5cXHRcXHRcXHRcXHRcXHRjb2xvcjogWy4uLnRnZENhbGNJbmRleFRvUkdCKGluZGV4ICsgMSksIDFdLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb24gfSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHRdLFxcblxcdFxcdGFuZ2xlOiAwLFxcblxcdFxcdHNjYWxlOiAxLFxcblxcdH0pKVxcblxcdG9mZnNjcmVlbi5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihvZmZzY3JlZW4sIHsgY29sb3I6IFswLCAwLCAwLCAxXSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKG9mZnNjcmVlbiwge1xcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBzcXVhcmVzLm1hcCgoc3F1YXJlKSA9PiBzcXVhcmUubWVzaGVzWzFdKSxcXG5cXHRcXHR9KSxcXG5cXHQpXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4xLCAwLjEsIDAuMTUsIDFdIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBzcXVhcmVzLm1hcCgoc3F1YXJlKSA9PiBzcXVhcmUubWVzaGVzWzBdKSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRvZmZzY3JlZW4ucGFpbnQsXFxuXFx0KVxcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNC40LCA0LjQpXFxuXFx0Y29udGV4dC5wYWludCgpXCIsXCJHZXN0dXJlc1wiOlwiXFx0Y29uc3Qgc2VsZWN0aW9uOiBTZWxlY3Rpb24gPSB7XFxuXFx0XFx0c3F1YXJlcyxcXG5cXHRcXHRzcXVhcmU6IG51bGwsXFxuXFx0XFx0c3RhcnRBbmdsZTogMCxcXG5cXHRcXHRzdGFydFNjYWxlOiAxLFxcblxcdH1cXG5cXHRjb25zdCB7IHBvaW50ZXIgfSA9IGNvbnRleHQuaW5wdXRzXFxuXFx0Ly8gQm90aCBcXFwiU3RhcnRcXFwiIGV2ZW50cyBhcmUgZGlzcGF0Y2hlZCBiZWZvcmUgYW55IGV2ZW50Um90YXRlL2V2ZW50U2NhbGUsXFxuXFx0Ly8gc28gd2UgY2FuIHBpY2sgdGhlIHNxdWFyZSBhbmQgc2F2ZSBpdHMgc3RhdGUgaW4gb25lIG9mIHRoZW0uXFxuXFx0cG9pbnRlci5ldmVudFNjYWxlU3RhcnQuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiBzZWxlY3Qoc2VsZWN0aW9uLCBvZmZzY3JlZW4sIGV2ZW50KSlcXG5cXHRwb2ludGVyLmV2ZW50U2NhbGVFbmQuYWRkTGlzdGVuZXIoKCkgPT4ge1xcblxcdFxcdHNlbGVjdGlvbi5zcXVhcmUgPSBudWxsXFxuXFx0fSlcXG5cXHRwb2ludGVyLmV2ZW50Um90YXRlLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcblxcdFxcdHJvdGF0ZShzZWxlY3Rpb24sIGV2ZW50LmFuZ2xlKVxcblxcdFxcdGNvbnRleHQucGFpbnQoKVxcblxcdH0pXFxuXFx0cG9pbnRlci5ldmVudFNjYWxlLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcblxcdFxcdHNjYWxlKHNlbGVjdGlvbiwgZXZlbnQuc2NhbGUpXFxuXFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0fSlcIixcInNlbGVjdCgpXCI6XCIvKipcXG4gKiBSZWFkIHRoZSBpbmRleCBvZiB0aGUgc3F1YXJlIHVuZGVyIHRoZSBjZW50ZXIgb2YgdGhlIGdlc3R1cmVcXG4gKiBpbiB0aGUgb2Zmc2NyZWVuIHBpY3R1cmUuXFxuICovXFxuZnVuY3Rpb24gc2VsZWN0KHNlbGVjdGlvbjogU2VsZWN0aW9uLCBvZmZzY3JlZW46IFRnZENvbnRleHRPZmZzY3JlZW4sIGV2ZW50OiBUZ2RJbnB1dFBvaW50ZXJFdmVudFNjYWxlKSB7XFxuXFx0Y29uc3QgeyB4LCB5IH0gPSBldmVudC5jdXJyZW50XFxuXFx0Y29uc3QgaW5kZXggPSB0Z2RDYWxjUGl4ZWxUb0luZGV4KG9mZnNjcmVlbi5yZWFkUGl4ZWwoeCwgeSkpXFxuXFx0Y29uc3Qgc3F1YXJlID0gc2VsZWN0aW9uLnNxdWFyZXNbaW5kZXggLSAxXSA/PyBudWxsXFxuXFx0c2VsZWN0aW9uLnNxdWFyZSA9IHNxdWFyZVxcblxcdGlmICghc3F1YXJlKSByZXR1cm5cXG5cXG5cXHRzZWxlY3Rpb24uc3RhcnRBbmdsZSA9IHNxdWFyZS5hbmdsZVxcblxcdHNlbGVjdGlvbi5zdGFydFNjYWxlID0gc3F1YXJlLnNjYWxlXFxufVwiLFwicm90YXRlKClcIjpcImZ1bmN0aW9uIHJvdGF0ZShzZWxlY3Rpb246IFNlbGVjdGlvbiwgYW5nbGU6IG51bWJlcikge1xcblxcdGNvbnN0IHsgc3F1YXJlIH0gPSBzZWxlY3Rpb25cXG5cXHRpZiAoIXNxdWFyZSkgcmV0dXJuXFxuXFxuXFx0c3F1YXJlLmFuZ2xlID0gc2VsZWN0aW9uLnN0YXJ0QW5nbGUgKyBhbmdsZVxcblxcdGNvbnN0IG9yaWVudGF0aW9uID0gVGdkUXVhdC5yb3RhdGVBcm91bmRaKHNxdWFyZS5hbmdsZSlcXG5cXHRmb3IgKGNvbnN0IG1lc2ggb2Ygc3F1YXJlLm1lc2hlcykgbWVzaC50cmFuc2ZvLnNldE9yaWVudGF0aW9uKG9yaWVudGF0aW9uKVxcbn1cIixcInNjYWxlKClcIjpcImZ1bmN0aW9uIHNjYWxlKHNlbGVjdGlvbjogU2VsZWN0aW9uLCBzY2FsZTogbnVtYmVyKSB7XFxuXFx0Y29uc3QgeyBzcXVhcmUgfSA9IHNlbGVjdGlvblxcblxcdGlmICghc3F1YXJlKSByZXR1cm5cXG5cXG5cXHRzcXVhcmUuc2NhbGUgPSB0Z2RDYWxjQ2xhbXAoc2VsZWN0aW9uLnN0YXJ0U2NhbGUgKiBzY2FsZSwgMC4yLCAzKVxcblxcdGZvciAoY29uc3QgbWVzaCBvZiBzcXVhcmUubWVzaGVzKSBtZXNoLnRyYW5zZm8uc2V0U2NhbGUoc3F1YXJlLnNjYWxlLCBzcXVhcmUuc2NhbGUsIHNxdWFyZS5zY2FsZSlcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXIzLFxcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdHRnZENhbGNDbGFtcCxcXG5cXHR0Z2RDYWxjSW5kZXhUb1JHQixcXG5cXHR0Z2RDYWxjUGl4ZWxUb0luZGV4LFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250ZXh0T2Zmc2NyZWVuLFxcblxcdFRnZEdlb21ldHJ5UGxhbmUsXFxuXFx0dHlwZSBUZ2RJbnB1dFBvaW50ZXJFdmVudFNjYWxlLFxcblxcdFRnZE1hdGVyaWFsRmxhdCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFF1YXQsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuY29uc3QgQ09MT1JTOiBBcnJheU51bWJlcjRbXSA9IFtcXG5cXHRbMC45LCAwLjIsIDAuMiwgMV0sXFxuXFx0WzAuMiwgMC44LCAwLjMsIDFdLFxcblxcdFswLjIsIDAuNSwgMSwgMV0sXFxuXFx0WzEsIDAuOCwgMC4xLCAxXSxcXG5dXFxuXFxuY29uc3QgUE9TSVRJT05TOiBBcnJheU51bWJlcjNbXSA9IFtcXG5cXHRbLTEsICsxLCAwXSxcXG5cXHRbKzEsICsxLCAwXSxcXG5cXHRbLTEsIC0xLCAwXSxcXG5cXHRbKzEsIC0xLCAwXSxcXG5dXFxuXFxuaW50ZXJmYWNlIFNxdWFyZSB7XFxuXFx0LyoqIFRoZSB2aXNpYmxlIG1lc2ggYW5kIGl0cyB0d2luIGluIHRoZSBwaWNraW5nIGNvbnRleHQuICovXFxuXFx0bWVzaGVzOiBUZ2RQYWludGVyTWVzaFtdXFxuXFx0YW5nbGU6IG51bWJlclxcblxcdHNjYWxlOiBudW1iZXJcXG59XFxuXFxuaW50ZXJmYWNlIFNlbGVjdGlvbiB7XFxuXFx0c3F1YXJlczogU3F1YXJlW11cXG5cXHQvKiogVGhlIHNxdWFyZSB1bmRlciB0aGUgcG9pbnRlciB3aGVuIHRoZSBnZXN0dXJlIHN0YXJ0ZWQuICovXFxuXFx0c3F1YXJlOiBTcXVhcmUgfCBudWxsXFxuXFx0LyoqIEFuZ2xlIGFuZCBzY2FsZSBvZiB0aGUgc3F1YXJlIHdoZW4gdGhlIGdlc3R1cmUgc3RhcnRlZC4gKi9cXG5cXHRzdGFydEFuZ2xlOiBudW1iZXJcXG5cXHRzdGFydFNjYWxlOiBudW1iZXJcXG59XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiAxLjIsIHNpemVZOiAxLjIgfSlcXG5cXHQvLyBUaGUgc2FtZSBzcXVhcmVzIGFyZSBwYWludGVkIG9mZnNjcmVlbiB3aXRoIHRoZWlyIGluZGV4IGFzIGNvbG9yLlxcblxcdGNvbnN0IG9mZnNjcmVlbiA9IG5ldyBUZ2RDb250ZXh0T2Zmc2NyZWVuKGNvbnRleHQpXFxuXFx0Y29uc3Qgc3F1YXJlczogU3F1YXJlW10gPSBQT1NJVElPTlMubWFwKChwb3NpdGlvbiwgaW5kZXgpID0+ICh7XFxuXFx0XFx0bWVzaGVzOiBbXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRnZW9tZXRyeSxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBDT0xPUlNbaW5kZXhdIH0pLFxcblxcdFxcdFxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb24gfSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlck1lc2gob2Zmc2NyZWVuLCB7XFxuXFx0XFx0XFx0XFx0Z2VvbWV0cnksXFxuXFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoe1xcblxcdFxcdFxcdFxcdFxcdGNvbG9yOiBbLi4udGdkQ2FsY0luZGV4VG9SR0IoaW5kZXggKyAxKSwgMV0sXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbiB9LFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdF0sXFxuXFx0XFx0YW5nbGU6IDAsXFxuXFx0XFx0c2NhbGU6IDEsXFxuXFx0fSkpXFxuXFx0b2Zmc2NyZWVuLmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKG9mZnNjcmVlbiwgeyBjb2xvcjogWzAsIDAsIDAsIDFdIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUob2Zmc2NyZWVuLCB7XFxuXFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IHNxdWFyZXMubWFwKChzcXVhcmUpID0+IHNxdWFyZS5tZXNoZXNbMV0pLFxcblxcdFxcdH0pLFxcblxcdClcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjEsIDAuMSwgMC4xNSwgMV0gfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IHNxdWFyZXMubWFwKChzcXVhcmUpID0+IHNxdWFyZS5tZXNoZXNbMF0pLFxcblxcdFxcdH0pLFxcblxcdFxcdG9mZnNjcmVlbi5wYWludCxcXG5cXHQpXFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LjQsIDQuNClcXG5cXHRjb250ZXh0LnBhaW50KClcXG5cXG5cXHRjb25zdCBzZWxlY3Rpb246IFNlbGVjdGlvbiA9IHtcXG5cXHRcXHRzcXVhcmVzLFxcblxcdFxcdHNxdWFyZTogbnVsbCxcXG5cXHRcXHRzdGFydEFuZ2xlOiAwLFxcblxcdFxcdHN0YXJ0U2NhbGU6IDEsXFxuXFx0fVxcblxcdGNvbnN0IHsgcG9pbnRlciB9ID0gY29udGV4dC5pbnB1dHNcXG5cXHQvLyBCb3RoIFxcXCJTdGFydFxcXCIgZXZlbnRzIGFyZSBkaXNwYXRjaGVkIGJlZm9yZSBhbnkgZXZlbnRSb3RhdGUvZXZlbnRTY2FsZSxcXG5cXHQvLyBzbyB3ZSBjYW4gcGljayB0aGUgc3F1YXJlIGFuZCBzYXZlIGl0cyBzdGF0ZSBpbiBvbmUgb2YgdGhlbS5cXG5cXHRwb2ludGVyLmV2ZW50U2NhbGVTdGFydC5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHNlbGVjdChzZWxlY3Rpb24sIG9mZnNjcmVlbiwgZXZlbnQpKVxcblxcdHBvaW50ZXIuZXZlbnRTY2FsZUVuZC5hZGRMaXN0ZW5lcigoKSA9PiB7XFxuXFx0XFx0c2VsZWN0aW9uLnNxdWFyZSA9IG51bGxcXG5cXHR9KVxcblxcdHBvaW50ZXIuZXZlbnRSb3RhdGUuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuXFx0XFx0cm90YXRlKHNlbGVjdGlvbiwgZXZlbnQuYW5nbGUpXFxuXFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0fSlcXG5cXHRwb2ludGVyLmV2ZW50U2NhbGUuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuXFx0XFx0c2NhbGUoc2VsZWN0aW9uLCBldmVudC5zY2FsZSlcXG5cXHRcXHRjb250ZXh0LnBhaW50KClcXG5cXHR9KVxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSAvPlxcbn1cXG5cXG4vKipcXG4gKiBSZWFkIHRoZSBpbmRleCBvZiB0aGUgc3F1YXJlIHVuZGVyIHRoZSBjZW50ZXIgb2YgdGhlIGdlc3R1cmVcXG4gKiBpbiB0aGUgb2Zmc2NyZWVuIHBpY3R1cmUuXFxuICovXFxuZnVuY3Rpb24gc2VsZWN0KHNlbGVjdGlvbjogU2VsZWN0aW9uLCBvZmZzY3JlZW46IFRnZENvbnRleHRPZmZzY3JlZW4sIGV2ZW50OiBUZ2RJbnB1dFBvaW50ZXJFdmVudFNjYWxlKSB7XFxuXFx0Y29uc3QgeyB4LCB5IH0gPSBldmVudC5jdXJyZW50XFxuXFx0Y29uc3QgaW5kZXggPSB0Z2RDYWxjUGl4ZWxUb0luZGV4KG9mZnNjcmVlbi5yZWFkUGl4ZWwoeCwgeSkpXFxuXFx0Y29uc3Qgc3F1YXJlID0gc2VsZWN0aW9uLnNxdWFyZXNbaW5kZXggLSAxXSA/PyBudWxsXFxuXFx0c2VsZWN0aW9uLnNxdWFyZSA9IHNxdWFyZVxcblxcdGlmICghc3F1YXJlKSByZXR1cm5cXG5cXG5cXHRzZWxlY3Rpb24uc3RhcnRBbmdsZSA9IHNxdWFyZS5hbmdsZVxcblxcdHNlbGVjdGlvbi5zdGFydFNjYWxlID0gc3F1YXJlLnNjYWxlXFxufVxcblxcbmZ1bmN0aW9uIHJvdGF0ZShzZWxlY3Rpb246IFNlbGVjdGlvbiwgYW5nbGU6IG51bWJlcikge1xcblxcdGNvbnN0IHsgc3F1YXJlIH0gPSBzZWxlY3Rpb25cXG5cXHRpZiAoIXNxdWFyZSkgcmV0dXJuXFxuXFxuXFx0c3F1YXJlLmFuZ2xlID0gc2VsZWN0aW9uLnN0YXJ0QW5nbGUgKyBhbmdsZVxcblxcdGNvbnN0IG9yaWVudGF0aW9uID0gVGdkUXVhdC5yb3RhdGVBcm91bmRaKHNxdWFyZS5hbmdsZSlcXG5cXHRmb3IgKGNvbnN0IG1lc2ggb2Ygc3F1YXJlLm1lc2hlcykgbWVzaC50cmFuc2ZvLnNldE9yaWVudGF0aW9uKG9yaWVudGF0aW9uKVxcbn1cXG5cXG5mdW5jdGlvbiBzY2FsZShzZWxlY3Rpb246IFNlbGVjdGlvbiwgc2NhbGU6IG51bWJlcikge1xcblxcdGNvbnN0IHsgc3F1YXJlIH0gPSBzZWxlY3Rpb25cXG5cXHRpZiAoIXNxdWFyZSkgcmV0dXJuXFxuXFxuXFx0c3F1YXJlLnNjYWxlID0gdGdkQ2FsY0NsYW1wKHNlbGVjdGlvbi5zdGFydFNjYWxlICogc2NhbGUsIDAuMiwgMylcXG5cXHRmb3IgKGNvbnN0IG1lc2ggb2Ygc3F1YXJlLm1lc2hlcykgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHNxdWFyZS5zY2FsZSwgc3F1YXJlLnNjYWxlLCBzcXVhcmUuc2NhbGUpXFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsidGdkQ2FsY0NsYW1wIiwidGdkQ2FsY0luZGV4VG9SR0IiLCJ0Z2RDYWxjUGl4ZWxUb0luZGV4IiwiVGdkQ29udGV4dE9mZnNjcmVlbiIsIlRnZEdlb21ldHJ5UGxhbmUiLCJUZ2RNYXRlcmlhbEZsYXQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFF1YXQiLCJWaWV3IiwiQ09MT1JTIiwiUE9TSVRJT05TIiwiaW5pdCIsImNvbnRleHQiLCJnZW9tZXRyeSIsIm9mZnNjcmVlbiIsInNxdWFyZXMiLCJwb3NpdGlvbiIsImluZGV4Iiwic3F1YXJlIiwic2VsZWN0aW9uIiwicG9pbnRlciIsImV2ZW50Iiwic2VsZWN0Iiwicm90YXRlIiwic2NhbGUiLCJEZW1vIiwiX3NlbGVjdGlvbl9zcXVhcmVzXyIsIl9ldmVudF9jdXJyZW50IiwieCIsInkiLCJhbmdsZSIsIm9yaWVudGF0aW9uIiwiX2l0ZXJhdG9yRXJyb3IiLCJtZXNoIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDYzNJO0FBQ2lCO0FBRXhDLElBQU1XLFNBQXlCO0lBQzlCO1FBQUM7UUFBSztRQUFLO1FBQUs7S0FBRTtJQUNsQjtRQUFDO1FBQUs7UUFBSztRQUFLO0tBQUU7SUFDbEI7UUFBQztRQUFLO1FBQUs7UUFBRztLQUFFO0lBQ2hCO1FBQUM7UUFBRztRQUFLO1FBQUs7S0FBRTtDQUNoQjtBQUVELElBQU1DLFlBQTRCO0lBQ2pDO1FBQUMsQ0FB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