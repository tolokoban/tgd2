"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_time_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-src_compo-5b2e69"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
58701(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(12975);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tconst uniformCamera = new TgdUniformBufferObjectCamera(context);\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.2, 0.1, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst colors: ArrayNumber4[] = [\n\t\t[1, 0.5, 0.5, 1],\n\t\t[0.5, 1, 0.5, 1],\n\t\t[0.5, 0.5, 1, 1],\n\t\t[1, 1, 0, 1],\n\t];\n\tconst S = 0.7;\n\tconst meshes: TgdPainterMesh[] = [];\n\tfor (const y of [+S, -S]) {\n\t\tfor (const x of [-S, +S]) {\n\t\t\tconst color = colors.shift();\n\t\t\tconst material = new TgdMaterialDiffuse({\n\t\t\t\tcolor,\n\t\t\t});\n\t\t\tmeshes.push(\n\t\t\t\tnew TgdPainterMesh(context, {\n\t\t\t\t\tmaterial,\n\t\t\t\t\tuniformCamera,\n\t\t\t\t\ttransfo: { position: [x, y, 0] },\n\t\t\t\t}),\n\t\t\t);\n\t\t}\n\t}\n\tconst times: TgdTime[] = [0, 1, -1, 3].map(\n\t\t(speed) => new TgdTime({ speed, context }),\n\t);\n\tconst virtualTimeGreen = times[1];\n\tconst virtualTimeYellow = times[3];\n\tcontext.add(\n\t\t(time) => {\n\t\t\tuniformCamera.updateData();\n\t\t\tconst cases: Array<[mesh: TgdPainterMesh, time: TgdTime]> = [\n\t\t\t\t0, 1, 2, 3,\n\t\t\t].map((index) => [meshes[index], times[index]]);\n\t\t\tif (virtualTimeGreen.seconds > 3) {\n\t\t\t\tvirtualTimeGreen.seconds -= 3;\n\t\t\t}\n\t\t\tfor (const index of [0, 1, 2, 3]) {\n\t\t\t\tconst [mesh, virtualTime] = cases[index];\n\t\t\t\tconst t = index > 0 ? virtualTime.seconds : time;\n\t\t\t\tconst angY = t * 30;\n\t\t\t\tmesh.transfo.setEulerRotation(0, angY, 0);\n\t\t\t}\n\t\t},\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: meshes,\n\t\t}),\n\t\tnew PainterPlayPause(context, { size: 128 }),\n\t);\n\tcontext.play();"
};
var FULL = "import {\n\ttype ArrayNumber4,\n\ttgdCalcMapRange,\n\tTgdCameraPerspective,\n\ttype TgdContext,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTime,\n\tTgdUniformBufferObjectCamera,\n} from \"@tolokoban/tgd\";\n\nimport View from \"@/components/demo/Tgd\";\nimport { PainterPlayPause } from \"@/painter/play-pause\";\n\nfunction init(context: TgdContext) {\n\tconst { camera } = context;\n\tif (camera instanceof TgdCameraPerspective) {\n\t\tcamera.near = 0.1;\n\t\tcamera.far = 10;\n\t}\n\tcamera.fitSpaceAtTarget(3, 3);\n\tconst uniformCamera = new TgdUniformBufferObjectCamera(context);\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.2, 0.1, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst colors: ArrayNumber4[] = [\n\t\t[1, 0.5, 0.5, 1],\n\t\t[0.5, 1, 0.5, 1],\n\t\t[0.5, 0.5, 1, 1],\n\t\t[1, 1, 0, 1],\n\t];\n\tconst S = 0.7;\n\tconst meshes: TgdPainterMesh[] = [];\n\tfor (const y of [+S, -S]) {\n\t\tfor (const x of [-S, +S]) {\n\t\t\tconst color = colors.shift();\n\t\t\tconst material = new TgdMaterialDiffuse({\n\t\t\t\tcolor,\n\t\t\t});\n\t\t\tmeshes.push(\n\t\t\t\tnew TgdPainterMesh(context, {\n\t\t\t\t\tmaterial,\n\t\t\t\t\tuniformCamera,\n\t\t\t\t\ttransfo: { position: [x, y, 0] },\n\t\t\t\t}),\n\t\t\t);\n\t\t}\n\t}\n\tconst times: TgdTime[] = [0, 1, -1, 3].map(\n\t\t(speed) => new TgdTime({ speed, context }),\n\t);\n\tconst virtualTimeGreen = times[1];\n\tconst virtualTimeYellow = times[3];\n\tcontext.add(\n\t\t(time) => {\n\t\t\tuniformCamera.updateData();\n\t\t\tconst cases: Array<[mesh: TgdPainterMesh, time: TgdTime]> = [\n\t\t\t\t0, 1, 2, 3,\n\t\t\t].map((index) => [meshes[index], times[index]]);\n\t\t\tif (virtualTimeGreen.seconds > 3) {\n\t\t\t\tvirtualTimeGreen.seconds -= 3;\n\t\t\t}\n\t\t\tfor (const index of [0, 1, 2, 3]) {\n\t\t\t\tconst [mesh, virtualTime] = cases[index];\n\t\t\t\tconst t = index > 0 ? virtualTime.seconds : time;\n\t\t\t\tconst angY = t * 30;\n\t\t\t\tmesh.transfo.setEulerRotation(0, angY, 0);\n\t\t\t}\n\t\t},\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: meshes,\n\t\t}),\n\t\tnew PainterPlayPause(context, { size: 128 }),\n\t);\n\tcontext.play();\n\tcontext.inputs.pointer.eventMove.addListener((evt) => {\n\t\tif (!evt.shiftKey) return;\n\n\t\tvirtualTimeGreen.seconds = tgdCalcMapRange(evt.current.x, -1, +1, 0, 3);\n\t\tcontext.paint();\n\t});\n\treturn ({ speed }: { speed: number }) => {\n\t\tvirtualTimeYellow.speed = speed;\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tdisableDefaultDoubleTap\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t\talpha: false,\n\t\t\t\tantialias: true,\n\t\t\t\tpremultipliedAlpha: false,\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\tspeed: {\n\t\t\t\t\tlabel: \"speed\",\n\t\t\t\t\tvalue: 3,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 5,\n\t\t\t\t\tstep: 0.5,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
12975(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _painter_play_pause__rspack_import_3 = __webpack_require__(96565);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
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
    var camera = context.camera;
    if (_instanceof(camera, _tolokoban_tgd__rspack_import_1.TgdCameraPerspective)) {
        camera.near = 0.1;
        camera.far = 10;
    }
    camera.fitSpaceAtTarget(3, 3);
    // #begin
    var uniformCamera = new _tolokoban_tgd__rspack_import_1.TgdUniformBufferObjectCamera(context);
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.2,
            0.1,
            0,
            1
        ],
        depth: 1
    });
    var colors = [
        [
            1,
            0.5,
            0.5,
            1
        ],
        [
            0.5,
            1,
            0.5,
            1
        ],
        [
            0.5,
            0.5,
            1,
            1
        ],
        [
            1,
            1,
            0,
            1
        ]
    ];
    var S = 0.7;
    var meshes = [];
    for(var _i = 0, _iter = [
        +S,
        -S
    ]; _i < _iter.length; _i++){
        var y = _iter[_i];
        for(var _i1 = 0, _iter1 = [
            -S,
            +S
        ]; _i1 < _iter1.length; _i1++){
            var x = _iter1[_i1];
            var color = colors.shift();
            var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
                color: color
            });
            meshes.push(new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
                material: material,
                uniformCamera: uniformCamera,
                transfo: {
                    position: [
                        x,
                        y,
                        0
                    ]
                }
            }));
        }
    }
    var times = [
        0,
        1,
        -1,
        3
    ].map(function(speed) {
        return new _tolokoban_tgd__rspack_import_1.TgdTime({
            speed: speed,
            context: context
        });
    });
    var virtualTimeGreen = times[1];
    var virtualTimeYellow = times[3];
    context.add(function(time) {
        uniformCamera.updateData();
        var cases = [
            0,
            1,
            2,
            3
        ].map(function(index) {
            return [
                meshes[index],
                times[index]
            ];
        });
        if (virtualTimeGreen.seconds > 3) {
            virtualTimeGreen.seconds -= 3;
        }
        for(var _i = 0, _iter = [
            0,
            1,
            2,
            3
        ]; _i < _iter.length; _i++){
            var index = _iter[_i];
            var _cases_index = _sliced_to_array(cases[index], 2), mesh = _cases_index[0], virtualTime = _cases_index[1];
            var t = index > 0 ? virtualTime.seconds : time;
            var angY = t * 30;
            mesh.transfo.setEulerRotation(0, angY, 0);
        }
    }, clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: meshes
    }), new _painter_play_pause__rspack_import_3.PainterPlayPause(context, {
        size: 128
    }));
    context.play();
    // #end
    context.inputs.pointer.eventMove.addListener(function(evt) {
        if (!evt.shiftKey) return;
        virtualTimeGreen.seconds = (0,_tolokoban_tgd__rspack_import_1.tgdCalcMapRange)(evt.current.x, -1, +1, 0, 3);
        context.paint();
    });
    return function(param) {
        var speed = param.speed;
        virtualTimeYellow.speed = speed;
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        disableDefaultDoubleTap: true,
        options: {
            preserveDrawingBuffer: true,
            alpha: false,
            antialias: true,
            premultipliedAlpha: false
        },
        settings: {
            speed: {
                label: "speed",
                value: 3,
                min: 0,
                max: 5,
                step: 0.5
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/_/main.demo/main.demo.tsx",
        lineNumber: 97,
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
96565(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterPlayPause: () => (PainterPlayPause)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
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
function _get(target, property, receiver) {
    if (typeof Reflect !== "undefined" && Reflect.get) {
        _get = Reflect.get;
    } else {
        _get = function get(target, property, receiver) {
            var base = _super_prop_base(target, property);
            if (!base) return;
            var desc = Object.getOwnPropertyDescriptor(base, property);
            if (desc.get) {
                return desc.get.call(receiver || target);
            }
            return desc.value;
        };
    }
    return _get(target, property, receiver || target);
}
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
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
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _super_prop_base(object, property) {
    while(!Object.prototype.hasOwnProperty.call(object, property)){
        object = _get_prototype_of(object);
        if (object === null) break;
    }
    return object;
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}

var PainterPlayPause = /*#__PURE__*/ function(TgdPainterIcon) {
    "use strict";
    _inherits(PainterPlayPause, TgdPainterIcon);
    function PainterPlayPause(context) {
        var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        _class_call_check(this, PainterPlayPause);
        var _this;
        var _options_size;
        var texture = new _tolokoban_tgd__rspack_import_0.TgdTexture2D(context, {
            params: {
                magFilter: "NEAREST",
                minFilter: "NEAREST"
            }
        });
        texture.loadBitmap((0,_tolokoban_tgd__rspack_import_0.tgdCanvasCreatePalette)([
            "#f00",
            "#0f0"
        ]));
        (0,_tolokoban_tgd__rspack_import_0.tgdLoadCanvasFromSvg)(SVG).then(function(bmp) {
            texture.loadBitmap(bmp);
            _assert_this_initialized(_this).refresh();
        });
        var size = (_options_size = options.size) !== null && _options_size !== void 0 ? _options_size : 64;
        _this = _call_super(this, PainterPlayPause, [
            context,
            _object_spread_props(_object_spread({
                alignX: 0,
                alignY: 0,
                margin: 0
            }, options), {
                texture: texture,
                atlas: [
                    {
                        x: 0,
                        y: 0,
                        width: 0.5,
                        height: 1
                    },
                    {
                        x: 0.5,
                        y: 0,
                        width: 0.5,
                        height: 1
                    }
                ],
                width: size,
                height: size
            })
        ]), _define_property(_this, "context", void 0), _define_property(_this, "textureIcons", void 0), _define_property(_this, "handleTap", void 0), _define_property(_this, "handlePlayingChange", void 0), _this.context = context, _this.handleTap = function() {
            var _$context = _this.context;
            if (_$context.playing) {
                _$context.pause();
            } else {
                _$context.play();
            }
        }, _this.handlePlayingChange = function() {
            _this.index = _this.context.playing ? 1 : 0;
        };
        _this.textureIcons = texture;
        _this.handlePlayingChange();
        _this.eventPointerTap.addListener(_this.handleTap);
        context.eventPlayingChange.addListener(_this.handlePlayingChange);
        return _this;
    }
    _create_class(PainterPlayPause, [
        {
            key: "delete",
            value: function _delete() {
                this.textureIcons.delete();
                this.eventPointerTap.removeListener(this.handleTap);
                this.context.eventPlayingChange.removeListener(this.handlePlayingChange);
                _get(_get_prototype_of(PainterPlayPause.prototype), "delete", this).call(this);
            }
        }
    ]);
    return PainterPlayPause;
}(_tolokoban_tgd__rspack_import_0.TgdPainterIcon);
var SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 24" width="512" height="256">\n <g fill="#FFF">\n  <path d="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z" />\n  <path transform="translate(24,0)" d="M13,16V8H15V16H13M9,16V8H11V16H9M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z" />\n </g>\n</svg>';


},
86698(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(58701);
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
        li: "li",
        p: "p",
        strong: "strong",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "TgdTime"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The time ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdContext"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 5,
                        columnNumber: 10
                    }, this),
                    " gives you in the painters is the real machine time, expressed in seconds.\nEven if you are not playing the animation, the time goes on.\nIt is the number of seconds elapsed since the creation of the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdContext"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 7,
                        columnNumber: 63
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdTime.html",
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                            children: "TgdTime"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                            lineNumber: 9,
                            columnNumber: 2
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 9,
                        columnNumber: 1
                    }, this),
                    " class allows you to use a virtual time instead, that can be speed up/slow down and paused.\nEven reversed.\nAnd the time is not readonly: you can change it at any ... time!"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "red"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 15,
                                columnNumber: 7
                            }, this),
                            " cube uses the context time."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "green"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 16,
                                columnNumber: 7
                            }, this),
                            " cude uses a virtual time with speed ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 16,
                                columnNumber: 53
                            }, this),
                            ". And after 3 seconds, we reset it three seconds sooner. In pause mode, you can use shift-mouse to change the time."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "blue"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 17,
                                columnNumber: 7
                            }, this),
                            " cude uses a negative speed: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "-1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 17,
                                columnNumber: 44
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "yellow"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 18,
                                columnNumber: 7
                            }, this),
                            " cude uses a triple speed: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "3"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                                lineNumber: 18,
                                columnNumber: 44
                            }, this),
                            ". Use the slider to change this speed."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Tap the screen to switch between ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "play"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 20,
                        columnNumber: 34
                    }, this),
                    "/",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "pause"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 20,
                        columnNumber: 43
                    }, this),
                    ", and see how it is dealt by ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdTime"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                        lineNumber: 20,
                        columnNumber: 81
                    }, this),
                    ".\nPay attention at the red cube and how it \"jumps\" when you start again a paused animation."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
                lineNumber: 20,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/time/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfdGltZV9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfY3NzLXNyY19jb21wby01YjJlNjkuMjJmZWFiMDQwNjQxMDVmMS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3RpbWUvXy9tYWluLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy90aW1lL18vbWFpbi5kZW1vL21haW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvcGFpbnRlci9wbGF5LXBhdXNlLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy90aW1lL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9tYWluLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0Y29uc3QgdW5pZm9ybUNhbWVyYSA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhKGNvbnRleHQpO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjIsIDAuMSwgMCwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY29sb3JzOiBBcnJheU51bWJlcjRbXSA9IFtcXG5cXHRcXHRbMSwgMC41LCAwLjUsIDFdLFxcblxcdFxcdFswLjUsIDEsIDAuNSwgMV0sXFxuXFx0XFx0WzAuNSwgMC41LCAxLCAxXSxcXG5cXHRcXHRbMSwgMSwgMCwgMV0sXFxuXFx0XTtcXG5cXHRjb25zdCBTID0gMC43O1xcblxcdGNvbnN0IG1lc2hlczogVGdkUGFpbnRlck1lc2hbXSA9IFtdO1xcblxcdGZvciAoY29uc3QgeSBvZiBbK1MsIC1TXSkge1xcblxcdFxcdGZvciAoY29uc3QgeCBvZiBbLVMsICtTXSkge1xcblxcdFxcdFxcdGNvbnN0IGNvbG9yID0gY29sb3JzLnNoaWZ0KCk7XFxuXFx0XFx0XFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRjb2xvcixcXG5cXHRcXHRcXHR9KTtcXG5cXHRcXHRcXHRtZXNoZXMucHVzaChcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdG1hdGVyaWFsLFxcblxcdFxcdFxcdFxcdFxcdHVuaWZvcm1DYW1lcmEsXFxuXFx0XFx0XFx0XFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbjogW3gsIHksIDBdIH0sXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0KTtcXG5cXHRcXHR9XFxuXFx0fVxcblxcdGNvbnN0IHRpbWVzOiBUZ2RUaW1lW10gPSBbMCwgMSwgLTEsIDNdLm1hcChcXG5cXHRcXHQoc3BlZWQpID0+IG5ldyBUZ2RUaW1lKHsgc3BlZWQsIGNvbnRleHQgfSksXFxuXFx0KTtcXG5cXHRjb25zdCB2aXJ0dWFsVGltZUdyZWVuID0gdGltZXNbMV07XFxuXFx0Y29uc3QgdmlydHVhbFRpbWVZZWxsb3cgPSB0aW1lc1szXTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHQodGltZSkgPT4ge1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEudXBkYXRlRGF0YSgpO1xcblxcdFxcdFxcdGNvbnN0IGNhc2VzOiBBcnJheTxbbWVzaDogVGdkUGFpbnRlck1lc2gsIHRpbWU6IFRnZFRpbWVdPiA9IFtcXG5cXHRcXHRcXHRcXHQwLCAxLCAyLCAzLFxcblxcdFxcdFxcdF0ubWFwKChpbmRleCkgPT4gW21lc2hlc1tpbmRleF0sIHRpbWVzW2luZGV4XV0pO1xcblxcdFxcdFxcdGlmICh2aXJ0dWFsVGltZUdyZWVuLnNlY29uZHMgPiAzKSB7XFxuXFx0XFx0XFx0XFx0dmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzIC09IDM7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdGZvciAoY29uc3QgaW5kZXggb2YgWzAsIDEsIDIsIDNdKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgW21lc2gsIHZpcnR1YWxUaW1lXSA9IGNhc2VzW2luZGV4XTtcXG5cXHRcXHRcXHRcXHRjb25zdCB0ID0gaW5kZXggPiAwID8gdmlydHVhbFRpbWUuc2Vjb25kcyA6IHRpbWU7XFxuXFx0XFx0XFx0XFx0Y29uc3QgYW5nWSA9IHQgKiAzMDtcXG5cXHRcXHRcXHRcXHRtZXNoLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCBhbmdZLCAwKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0fSxcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJiYWNrXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogbWVzaGVzLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBQYWludGVyUGxheVBhdXNlKGNvbnRleHQsIHsgc2l6ZTogMTI4IH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdHRnZENhbGNNYXBSYW5nZSxcXG5cXHRUZ2RDYW1lcmFQZXJzcGVjdGl2ZSxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGltZSxcXG5cXHRUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuaW1wb3J0IHsgUGFpbnRlclBsYXlQYXVzZSB9IGZyb20gXFxcIkAvcGFpbnRlci9wbGF5LXBhdXNlXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRpZiAoY2FtZXJhIGluc3RhbmNlb2YgVGdkQ2FtZXJhUGVyc3BlY3RpdmUpIHtcXG5cXHRcXHRjYW1lcmEubmVhciA9IDAuMTtcXG5cXHRcXHRjYW1lcmEuZmFyID0gMTA7XFxuXFx0fVxcblxcdGNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDMsIDMpO1xcblxcdGNvbnN0IHVuaWZvcm1DYW1lcmEgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYShjb250ZXh0KTtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4yLCAwLjEsIDAsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IGNvbG9yczogQXJyYXlOdW1iZXI0W10gPSBbXFxuXFx0XFx0WzEsIDAuNSwgMC41LCAxXSxcXG5cXHRcXHRbMC41LCAxLCAwLjUsIDFdLFxcblxcdFxcdFswLjUsIDAuNSwgMSwgMV0sXFxuXFx0XFx0WzEsIDEsIDAsIDFdLFxcblxcdF07XFxuXFx0Y29uc3QgUyA9IDAuNztcXG5cXHRjb25zdCBtZXNoZXM6IFRnZFBhaW50ZXJNZXNoW10gPSBbXTtcXG5cXHRmb3IgKGNvbnN0IHkgb2YgWytTLCAtU10pIHtcXG5cXHRcXHRmb3IgKGNvbnN0IHggb2YgWy1TLCArU10pIHtcXG5cXHRcXHRcXHRjb25zdCBjb2xvciA9IGNvbG9ycy5zaGlmdCgpO1xcblxcdFxcdFxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0XFx0XFx0Y29sb3IsXFxuXFx0XFx0XFx0fSk7XFxuXFx0XFx0XFx0bWVzaGVzLnB1c2goXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHRtYXRlcmlhbCxcXG5cXHRcXHRcXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLFxcblxcdFxcdFxcdFxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb246IFt4LCB5LCAwXSB9LFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdCk7XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb25zdCB0aW1lczogVGdkVGltZVtdID0gWzAsIDEsIC0xLCAzXS5tYXAoXFxuXFx0XFx0KHNwZWVkKSA9PiBuZXcgVGdkVGltZSh7IHNwZWVkLCBjb250ZXh0IH0pLFxcblxcdCk7XFxuXFx0Y29uc3QgdmlydHVhbFRpbWVHcmVlbiA9IHRpbWVzWzFdO1xcblxcdGNvbnN0IHZpcnR1YWxUaW1lWWVsbG93ID0gdGltZXNbM107XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0KHRpbWUpID0+IHtcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLnVwZGF0ZURhdGEoKTtcXG5cXHRcXHRcXHRjb25zdCBjYXNlczogQXJyYXk8W21lc2g6IFRnZFBhaW50ZXJNZXNoLCB0aW1lOiBUZ2RUaW1lXT4gPSBbXFxuXFx0XFx0XFx0XFx0MCwgMSwgMiwgMyxcXG5cXHRcXHRcXHRdLm1hcCgoaW5kZXgpID0+IFttZXNoZXNbaW5kZXhdLCB0aW1lc1tpbmRleF1dKTtcXG5cXHRcXHRcXHRpZiAodmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzID4gMykge1xcblxcdFxcdFxcdFxcdHZpcnR1YWxUaW1lR3JlZW4uc2Vjb25kcyAtPSAzO1xcblxcdFxcdFxcdH1cXG5cXHRcXHRcXHRmb3IgKGNvbnN0IGluZGV4IG9mIFswLCAxLCAyLCAzXSkge1xcblxcdFxcdFxcdFxcdGNvbnN0IFttZXNoLCB2aXJ0dWFsVGltZV0gPSBjYXNlc1tpbmRleF07XFxuXFx0XFx0XFx0XFx0Y29uc3QgdCA9IGluZGV4ID4gMCA/IHZpcnR1YWxUaW1lLnNlY29uZHMgOiB0aW1lO1xcblxcdFxcdFxcdFxcdGNvbnN0IGFuZ1kgPSB0ICogMzA7XFxuXFx0XFx0XFx0XFx0bWVzaC50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oMCwgYW5nWSwgMCk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0sXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwiYmFja1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IG1lc2hlcyxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgUGFpbnRlclBsYXlQYXVzZShjb250ZXh0LCB7IHNpemU6IDEyOCB9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1xcblxcdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRNb3ZlLmFkZExpc3RlbmVyKChldnQpID0+IHtcXG5cXHRcXHRpZiAoIWV2dC5zaGlmdEtleSkgcmV0dXJuO1xcblxcblxcdFxcdHZpcnR1YWxUaW1lR3JlZW4uc2Vjb25kcyA9IHRnZENhbGNNYXBSYW5nZShldnQuY3VycmVudC54LCAtMSwgKzEsIDAsIDMpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9KTtcXG5cXHRyZXR1cm4gKHsgc3BlZWQgfTogeyBzcGVlZDogbnVtYmVyIH0pID0+IHtcXG5cXHRcXHR2aXJ0dWFsVGltZVllbGxvdy5zcGVlZCA9IHNwZWVkO1xcblxcdH07XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0ZGlzYWJsZURlZmF1bHREb3VibGVUYXBcXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxcblxcdFxcdFxcdFxcdGFscGhhOiBmYWxzZSxcXG5cXHRcXHRcXHRcXHRhbnRpYWxpYXM6IHRydWUsXFxuXFx0XFx0XFx0XFx0cHJlbXVsdGlwbGllZEFscGhhOiBmYWxzZSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdHNldHRpbmdzPXt7XFxuXFx0XFx0XFx0XFx0c3BlZWQ6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcInNwZWVkXFxcIixcXG5cXHRcXHRcXHRcXHRcXHR2YWx1ZTogMyxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IDAsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiA1LFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IDAuNSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdHRnZENhbGNNYXBSYW5nZSxcblx0VGdkQ2FtZXJhUGVyc3BlY3RpdmUsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRpbWUsXG5cdFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5pbXBvcnQgeyBQYWludGVyUGxheVBhdXNlIH0gZnJvbSBcIkAvcGFpbnRlci9wbGF5LXBhdXNlXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcblx0aWYgKGNhbWVyYSBpbnN0YW5jZW9mIFRnZENhbWVyYVBlcnNwZWN0aXZlKSB7XG5cdFx0Y2FtZXJhLm5lYXIgPSAwLjE7XG5cdFx0Y2FtZXJhLmZhciA9IDEwO1xuXHR9XG5cdGNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDMsIDMpO1xuXHQvLyAjYmVnaW5cblx0Y29uc3QgdW5pZm9ybUNhbWVyYSA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhKGNvbnRleHQpO1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMC4yLCAwLjEsIDAsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgY29sb3JzOiBBcnJheU51bWJlcjRbXSA9IFtcblx0XHRbMSwgMC41LCAwLjUsIDFdLFxuXHRcdFswLjUsIDEsIDAuNSwgMV0sXG5cdFx0WzAuNSwgMC41LCAxLCAxXSxcblx0XHRbMSwgMSwgMCwgMV0sXG5cdF07XG5cdGNvbnN0IFMgPSAwLjc7XG5cdGNvbnN0IG1lc2hlczogVGdkUGFpbnRlck1lc2hbXSA9IFtdO1xuXHRmb3IgKGNvbnN0IHkgb2YgWytTLCAtU10pIHtcblx0XHRmb3IgKGNvbnN0IHggb2YgWy1TLCArU10pIHtcblx0XHRcdGNvbnN0IGNvbG9yID0gY29sb3JzLnNoaWZ0KCk7XG5cdFx0XHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuXHRcdFx0XHRjb2xvcixcblx0XHRcdH0pO1xuXHRcdFx0bWVzaGVzLnB1c2goXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG5cdFx0XHRcdFx0bWF0ZXJpYWwsXG5cdFx0XHRcdFx0dW5pZm9ybUNhbWVyYSxcblx0XHRcdFx0XHR0cmFuc2ZvOiB7IHBvc2l0aW9uOiBbeCwgeSwgMF0gfSxcblx0XHRcdFx0fSksXG5cdFx0XHQpO1xuXHRcdH1cblx0fVxuXHRjb25zdCB0aW1lczogVGdkVGltZVtdID0gWzAsIDEsIC0xLCAzXS5tYXAoXG5cdFx0KHNwZWVkKSA9PiBuZXcgVGdkVGltZSh7IHNwZWVkLCBjb250ZXh0IH0pLFxuXHQpO1xuXHRjb25zdCB2aXJ0dWFsVGltZUdyZWVuID0gdGltZXNbMV07XG5cdGNvbnN0IHZpcnR1YWxUaW1lWWVsbG93ID0gdGltZXNbM107XG5cdGNvbnRleHQuYWRkKFxuXHRcdCh0aW1lKSA9PiB7XG5cdFx0XHR1bmlmb3JtQ2FtZXJhLnVwZGF0ZURhdGEoKTtcblx0XHRcdGNvbnN0IGNhc2VzOiBBcnJheTxbbWVzaDogVGdkUGFpbnRlck1lc2gsIHRpbWU6IFRnZFRpbWVdPiA9IFtcblx0XHRcdFx0MCwgMSwgMiwgMyxcblx0XHRcdF0ubWFwKChpbmRleCkgPT4gW21lc2hlc1tpbmRleF0sIHRpbWVzW2luZGV4XV0pO1xuXHRcdFx0aWYgKHZpcnR1YWxUaW1lR3JlZW4uc2Vjb25kcyA+IDMpIHtcblx0XHRcdFx0dmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzIC09IDM7XG5cdFx0XHR9XG5cdFx0XHRmb3IgKGNvbnN0IGluZGV4IG9mIFswLCAxLCAyLCAzXSkge1xuXHRcdFx0XHRjb25zdCBbbWVzaCwgdmlydHVhbFRpbWVdID0gY2FzZXNbaW5kZXhdO1xuXHRcdFx0XHRjb25zdCB0ID0gaW5kZXggPiAwID8gdmlydHVhbFRpbWUuc2Vjb25kcyA6IHRpbWU7XG5cdFx0XHRcdGNvbnN0IGFuZ1kgPSB0ICogMzA7XG5cdFx0XHRcdG1lc2gudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKDAsIGFuZ1ksIDApO1xuXHRcdFx0fVxuXHRcdH0sXG5cdFx0Y2xlYXIsXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0XHRjdWxsOiBcImJhY2tcIixcblx0XHRcdGNoaWxkcmVuOiBtZXNoZXMsXG5cdFx0fSksXG5cdFx0bmV3IFBhaW50ZXJQbGF5UGF1c2UoY29udGV4dCwgeyBzaXplOiAxMjggfSksXG5cdCk7XG5cdGNvbnRleHQucGxheSgpO1xuXHQvLyAjZW5kXG5cdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRNb3ZlLmFkZExpc3RlbmVyKChldnQpID0+IHtcblx0XHRpZiAoIWV2dC5zaGlmdEtleSkgcmV0dXJuO1xuXG5cdFx0dmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzID0gdGdkQ2FsY01hcFJhbmdlKGV2dC5jdXJyZW50LngsIC0xLCArMSwgMCwgMyk7XG5cdFx0Y29udGV4dC5wYWludCgpO1xuXHR9KTtcblx0cmV0dXJuICh7IHNwZWVkIH06IHsgc3BlZWQ6IG51bWJlciB9KSA9PiB7XG5cdFx0dmlydHVhbFRpbWVZZWxsb3cuc3BlZWQgPSBzcGVlZDtcblx0fTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGRpc2FibGVEZWZhdWx0RG91YmxlVGFwXG5cdFx0XHRvcHRpb25zPXt7XG5cdFx0XHRcdHByZXNlcnZlRHJhd2luZ0J1ZmZlcjogdHJ1ZSxcblx0XHRcdFx0YWxwaGE6IGZhbHNlLFxuXHRcdFx0XHRhbnRpYWxpYXM6IHRydWUsXG5cdFx0XHRcdHByZW11bHRpcGxpZWRBbHBoYTogZmFsc2UsXG5cdFx0XHR9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0c3BlZWQ6IHtcblx0XHRcdFx0XHRsYWJlbDogXCJzcGVlZFwiLFxuXHRcdFx0XHRcdHZhbHVlOiAzLFxuXHRcdFx0XHRcdG1pbjogMCxcblx0XHRcdFx0XHRtYXg6IDUsXG5cdFx0XHRcdFx0c3RlcDogMC41LFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCJpbXBvcnQge1xuXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZFBhaW50ZXJJY29uLFxuXHR0eXBlIFRnZFBhaW50ZXJJY29uT3B0aW9ucyxcblx0VGdkVGV4dHVyZTJELFxuXHR0Z2RMb2FkQ2FudmFzRnJvbVN2Zyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGFpbnRlclBsYXlQYXVzZU9wdGlvbnNcblx0ZXh0ZW5kcyBPbWl0PFxuXHRcdFRnZFBhaW50ZXJJY29uT3B0aW9ucyxcblx0XHRcIndpZHRoXCIgfCBcImhlaWdodFwiIHwgXCJ0ZXh0dXJlXCIgfCBcImF0bGFzXCJcblx0PiB7XG5cdHNpemU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFBhaW50ZXJQbGF5UGF1c2UgZXh0ZW5kcyBUZ2RQYWludGVySWNvbiB7XG5cdHByaXZhdGUgcmVhZG9ubHkgdGV4dHVyZUljb25zOiBUZ2RUZXh0dXJlMkQ7XG5cblx0Y29uc3RydWN0b3IoXG5cdFx0cHVibGljIHJlYWRvbmx5IGNvbnRleHQ6IFRnZENvbnRleHQsXG5cdFx0b3B0aW9uczogUGFydGlhbDxQYWludGVyUGxheVBhdXNlT3B0aW9ucz4gPSB7fSxcblx0KSB7XG5cdFx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuXHRcdFx0cGFyYW1zOiB7XG5cdFx0XHRcdG1hZ0ZpbHRlcjogXCJORUFSRVNUXCIsXG5cdFx0XHRcdG1pbkZpbHRlcjogXCJORUFSRVNUXCIsXG5cdFx0XHR9LFxuXHRcdH0pO1xuXHRcdHRleHR1cmUubG9hZEJpdG1hcCh0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcIiNmMDBcIiwgXCIjMGYwXCJdKSk7XG5cdFx0dGdkTG9hZENhbnZhc0Zyb21TdmcoU1ZHKS50aGVuKChibXApID0+IHtcblx0XHRcdHRleHR1cmUubG9hZEJpdG1hcChibXApO1xuXHRcdFx0dGhpcy5yZWZyZXNoKCk7XG5cdFx0fSk7XG5cdFx0Y29uc3Qgc2l6ZSA9IG9wdGlvbnMuc2l6ZSA/PyA2NDtcblx0XHRzdXBlcihjb250ZXh0LCB7XG5cdFx0XHRhbGlnblg6IDAsXG5cdFx0XHRhbGlnblk6IDAsXG5cdFx0XHRtYXJnaW46IDAsXG5cdFx0XHQuLi5vcHRpb25zLFxuXHRcdFx0dGV4dHVyZSxcblx0XHRcdGF0bGFzOiBbXG5cdFx0XHRcdHsgeDogMCwgeTogMCwgd2lkdGg6IDAuNSwgaGVpZ2h0OiAxIH0sXG5cdFx0XHRcdHsgeDogMC41LCB5OiAwLCB3aWR0aDogMC41LCBoZWlnaHQ6IDEgfSxcblx0XHRcdF0sXG5cdFx0XHR3aWR0aDogc2l6ZSxcblx0XHRcdGhlaWdodDogc2l6ZSxcblx0XHR9KTtcblx0XHR0aGlzLnRleHR1cmVJY29ucyA9IHRleHR1cmU7XG5cdFx0dGhpcy5oYW5kbGVQbGF5aW5nQ2hhbmdlKCk7XG5cdFx0dGhpcy5ldmVudFBvaW50ZXJUYXAuYWRkTGlzdGVuZXIodGhpcy5oYW5kbGVUYXApO1xuXHRcdGNvbnRleHQuZXZlbnRQbGF5aW5nQ2hhbmdlLmFkZExpc3RlbmVyKHRoaXMuaGFuZGxlUGxheWluZ0NoYW5nZSk7XG5cdH1cblxuXHRkZWxldGUoKSB7XG5cdFx0dGhpcy50ZXh0dXJlSWNvbnMuZGVsZXRlKCk7XG5cdFx0dGhpcy5ldmVudFBvaW50ZXJUYXAucmVtb3ZlTGlzdGVuZXIodGhpcy5oYW5kbGVUYXApO1xuXHRcdHRoaXMuY29udGV4dC5ldmVudFBsYXlpbmdDaGFuZ2UucmVtb3ZlTGlzdGVuZXIodGhpcy5oYW5kbGVQbGF5aW5nQ2hhbmdlKTtcblx0XHRzdXBlci5kZWxldGUoKTtcblx0fVxuXG5cdHByaXZhdGUgcmVhZG9ubHkgaGFuZGxlVGFwID0gKCkgPT4ge1xuXHRcdGNvbnN0IHsgY29udGV4dCB9ID0gdGhpcztcblx0XHRpZiAoY29udGV4dC5wbGF5aW5nKSB7XG5cdFx0XHRjb250ZXh0LnBhdXNlKCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNvbnRleHQucGxheSgpO1xuXHRcdH1cblx0fTtcblxuXHRwcml2YXRlIHJlYWRvbmx5IGhhbmRsZVBsYXlpbmdDaGFuZ2UgPSAoKSA9PiB7XG5cdFx0dGhpcy5pbmRleCA9IHRoaXMuY29udGV4dC5wbGF5aW5nID8gMSA6IDA7XG5cdH07XG59XG5cbmNvbnN0IFNWRyA9IGA8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDQ4IDI0XCIgd2lkdGg9XCI1MTJcIiBoZWlnaHQ9XCIyNTZcIj5cbiA8ZyBmaWxsPVwiI0ZGRlwiPlxuICA8cGF0aCBkPVwiTTEyLDIwQzcuNTksMjAgNCwxNi40MSA0LDEyQzQsNy41OSA3LjU5LDQgMTIsNEMxNi40MSw0IDIwLDcuNTkgMjAsMTJDMjAsMTYuNDEgMTYuNDEsMjAgMTIsMjBNMTIsMkExMCwxMCAwIDAsMCAyLDEyQTEwLDEwIDAgMCwwIDEyLDIyQTEwLDEwIDAgMCwwIDIyLDEyQTEwLDEwIDAgMCwwIDEyLDJNMTAsMTYuNUwxNiwxMkwxMCw3LjVWMTYuNVpcIiAvPlxuICA8cGF0aCB0cmFuc2Zvcm09XCJ0cmFuc2xhdGUoMjQsMClcIiBkPVwiTTEzLDE2VjhIMTVWMTZIMTNNOSwxNlY4SDExVjE2SDlNMTIsMkExMCwxMCAwIDAsMSAyMiwxMkExMCwxMCAwIDAsMSAxMiwyMkExMCwxMCAwIDAsMSAyLDEyQTEwLDEwIDAgMCwxIDEyLDJNMTIsNEE4LDggMCAwLDAgNCwxMkE4LDggMCAwLDAgMTIsMjBBOCw4IDAgMCwwIDIwLDEyQTgsOCAwIDAsMCAxMiw0WlwiIC8+XG4gPC9nPlxuPC9zdmc+YDtcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsInRnZENhbGNNYXBSYW5nZSIsIlRnZENhbWVyYVBlcnNwZWN0aXZlIiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUaW1lIiwiVGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYSIsIlZpZXciLCJQYWludGVyUGxheVBhdXNlIiwiaW5pdCIsImNvbnRleHQiLCJjYW1lcmEiLCJfaW5zdGFuY2VvZiIsInVuaWZvcm1DYW1lcmEiLCJjbGVhciIsImNvbG9ycyIsIlMiLCJtZXNoZXMiLCJfaXRlciIsInkiLCJfaXRlcjEiLCJ4IiwiY29sb3IiLCJtYXRlcmlhbCIsInRpbWVzIiwic3BlZWQiLCJ2aXJ0dWFsVGltZUdyZWVuIiwidmlydHVhbFRpbWVZZWxsb3ciLCJ0aW1lIiwiY2FzZXMiLCJpbmRleCIsIl9jYXNlc19pbmRleCIsIm1lc2giLCJ2aXJ0dWFsVGltZSIsInQiLCJhbmdZIiwiZXZ0IiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0IiwidGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSIsIlRnZFBhaW50ZXJJY29uIiwiVGdkVGV4dHVyZTJEIiwidGdkTG9hZENhbnZhc0Zyb21TdmciLCJvcHRpb25zIiwiX29wdGlvbnNfc2l6ZSIsInRleHR1cmUiLCJTVkciLCJibXAiLCJzaXplIiwiXyRjb250ZXh0IiwiX2RlbGV0ZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ25CO0FBRTlCLElBQU1FLFFBQVE7SUFBQyxhQUFZO0FBQTZuRDtBQUN4cEQsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0h3QjtBQUVpQjtBQUNlO0FBRXhELFNBQVNZLEtBQUtDLE9BQW1CO0lBQ2hDLElBQVFDLFNBQVdELFFBQVhDO0lBQ1IsSUFBVUMsWUFBTkQsUUFBa0JYLG9EQUFvQkEsR0FBRTtRQUMzQ1csT0FBTyxJQUFJLEdBQUc7UUFDZEEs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