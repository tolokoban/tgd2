"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_time_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-src_compo-5b2e69"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfdGltZV9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfY3NzLXNyY19jb21wby01YjJlNjkuZWI4ZDk1YjEzZTg5YTMyOS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvdGltZS9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3RpbWUvXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9wYWludGVyL3BsYXktcGF1c2UudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3RpbWUvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJcXHRjb25zdCB1bmlmb3JtQ2FtZXJhID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEoY29udGV4dCk7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMiwgMC4xLCAwLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBjb2xvcnM6IEFycmF5TnVtYmVyNFtdID0gW1xcblxcdFxcdFsxLCAwLjUsIDAuNSwgMV0sXFxuXFx0XFx0WzAuNSwgMSwgMC41LCAxXSxcXG5cXHRcXHRbMC41LCAwLjUsIDEsIDFdLFxcblxcdFxcdFsxLCAxLCAwLCAxXSxcXG5cXHRdO1xcblxcdGNvbnN0IFMgPSAwLjc7XFxuXFx0Y29uc3QgbWVzaGVzOiBUZ2RQYWludGVyTWVzaFtdID0gW107XFxuXFx0Zm9yIChjb25zdCB5IG9mIFsrUywgLVNdKSB7XFxuXFx0XFx0Zm9yIChjb25zdCB4IG9mIFstUywgK1NdKSB7XFxuXFx0XFx0XFx0Y29uc3QgY29sb3IgPSBjb2xvcnMuc2hpZnQoKTtcXG5cXHRcXHRcXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcblxcdFxcdFxcdFxcdGNvbG9yLFxcblxcdFxcdFxcdH0pO1xcblxcdFxcdFxcdG1lc2hlcy5wdXNoKFxcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0bWF0ZXJpYWwsXFxuXFx0XFx0XFx0XFx0XFx0dW5pZm9ybUNhbWVyYSxcXG5cXHRcXHRcXHRcXHRcXHR0cmFuc2ZvOiB7IHBvc2l0aW9uOiBbeCwgeSwgMF0gfSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHQpO1xcblxcdFxcdH1cXG5cXHR9XFxuXFx0Y29uc3QgdGltZXM6IFRnZFRpbWVbXSA9IFswLCAxLCAtMSwgM10ubWFwKFxcblxcdFxcdChzcGVlZCkgPT4gbmV3IFRnZFRpbWUoeyBzcGVlZCwgY29udGV4dCB9KSxcXG5cXHQpO1xcblxcdGNvbnN0IHZpcnR1YWxUaW1lR3JlZW4gPSB0aW1lc1sxXTtcXG5cXHRjb25zdCB2aXJ0dWFsVGltZVllbGxvdyA9IHRpbWVzWzNdO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdCh0aW1lKSA9PiB7XFxuXFx0XFx0XFx0dW5pZm9ybUNhbWVyYS51cGRhdGVEYXRhKCk7XFxuXFx0XFx0XFx0Y29uc3QgY2FzZXM6IEFycmF5PFttZXNoOiBUZ2RQYWludGVyTWVzaCwgdGltZTogVGdkVGltZV0+ID0gW1xcblxcdFxcdFxcdFxcdDAsIDEsIDIsIDMsXFxuXFx0XFx0XFx0XS5tYXAoKGluZGV4KSA9PiBbbWVzaGVzW2luZGV4XSwgdGltZXNbaW5kZXhdXSk7XFxuXFx0XFx0XFx0aWYgKHZpcnR1YWxUaW1lR3JlZW4uc2Vjb25kcyA+IDMpIHtcXG5cXHRcXHRcXHRcXHR2aXJ0dWFsVGltZUdyZWVuLnNlY29uZHMgLT0gMztcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0Zm9yIChjb25zdCBpbmRleCBvZiBbMCwgMSwgMiwgM10pIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBbbWVzaCwgdmlydHVhbFRpbWVdID0gY2FzZXNbaW5kZXhdO1xcblxcdFxcdFxcdFxcdGNvbnN0IHQgPSBpbmRleCA+IDAgPyB2aXJ0dWFsVGltZS5zZWNvbmRzIDogdGltZTtcXG5cXHRcXHRcXHRcXHRjb25zdCBhbmdZID0gdCAqIDMwO1xcblxcdFxcdFxcdFxcdG1lc2gudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKDAsIGFuZ1ksIDApO1xcblxcdFxcdFxcdH1cXG5cXHRcXHR9LFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcImJhY2tcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBtZXNoZXMsXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFBhaW50ZXJQbGF5UGF1c2UoY29udGV4dCwgeyBzaXplOiAxMjggfSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBBcnJheU51bWJlcjQsXFxuXFx0dGdkQ2FsY01hcFJhbmdlLFxcblxcdFRnZENhbWVyYVBlcnNwZWN0aXZlLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUaW1lLFxcblxcdFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5pbXBvcnQgeyBQYWludGVyUGxheVBhdXNlIH0gZnJvbSBcXFwiQC9wYWludGVyL3BsYXktcGF1c2VcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0O1xcblxcdGlmIChjYW1lcmEgaW5zdGFuY2VvZiBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSkge1xcblxcdFxcdGNhbWVyYS5uZWFyID0gMC4xO1xcblxcdFxcdGNhbWVyYS5mYXIgPSAxMDtcXG5cXHR9XFxuXFx0Y2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMywgMyk7XFxuXFx0Y29uc3QgdW5pZm9ybUNhbWVyYSA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhKGNvbnRleHQpO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjIsIDAuMSwgMCwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY29sb3JzOiBBcnJheU51bWJlcjRbXSA9IFtcXG5cXHRcXHRbMSwgMC41LCAwLjUsIDFdLFxcblxcdFxcdFswLjUsIDEsIDAuNSwgMV0sXFxuXFx0XFx0WzAuNSwgMC41LCAxLCAxXSxcXG5cXHRcXHRbMSwgMSwgMCwgMV0sXFxuXFx0XTtcXG5cXHRjb25zdCBTID0gMC43O1xcblxcdGNvbnN0IG1lc2hlczogVGdkUGFpbnRlck1lc2hbXSA9IFtdO1xcblxcdGZvciAoY29uc3QgeSBvZiBbK1MsIC1TXSkge1xcblxcdFxcdGZvciAoY29uc3QgeCBvZiBbLVMsICtTXSkge1xcblxcdFxcdFxcdGNvbnN0IGNvbG9yID0gY29sb3JzLnNoaWZ0KCk7XFxuXFx0XFx0XFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRjb2xvcixcXG5cXHRcXHRcXHR9KTtcXG5cXHRcXHRcXHRtZXNoZXMucHVzaChcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdG1hdGVyaWFsLFxcblxcdFxcdFxcdFxcdFxcdHVuaWZvcm1DYW1lcmEsXFxuXFx0XFx0XFx0XFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbjogW3gsIHksIDBdIH0sXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0KTtcXG5cXHRcXHR9XFxuXFx0fVxcblxcdGNvbnN0IHRpbWVzOiBUZ2RUaW1lW10gPSBbMCwgMSwgLTEsIDNdLm1hcChcXG5cXHRcXHQoc3BlZWQpID0+IG5ldyBUZ2RUaW1lKHsgc3BlZWQsIGNvbnRleHQgfSksXFxuXFx0KTtcXG5cXHRjb25zdCB2aXJ0dWFsVGltZUdyZWVuID0gdGltZXNbMV07XFxuXFx0Y29uc3QgdmlydHVhbFRpbWVZZWxsb3cgPSB0aW1lc1szXTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHQodGltZSkgPT4ge1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEudXBkYXRlRGF0YSgpO1xcblxcdFxcdFxcdGNvbnN0IGNhc2VzOiBBcnJheTxbbWVzaDogVGdkUGFpbnRlck1lc2gsIHRpbWU6IFRnZFRpbWVdPiA9IFtcXG5cXHRcXHRcXHRcXHQwLCAxLCAyLCAzLFxcblxcdFxcdFxcdF0ubWFwKChpbmRleCkgPT4gW21lc2hlc1tpbmRleF0sIHRpbWVzW2luZGV4XV0pO1xcblxcdFxcdFxcdGlmICh2aXJ0dWFsVGltZUdyZWVuLnNlY29uZHMgPiAzKSB7XFxuXFx0XFx0XFx0XFx0dmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzIC09IDM7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdGZvciAoY29uc3QgaW5kZXggb2YgWzAsIDEsIDIsIDNdKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgW21lc2gsIHZpcnR1YWxUaW1lXSA9IGNhc2VzW2luZGV4XTtcXG5cXHRcXHRcXHRcXHRjb25zdCB0ID0gaW5kZXggPiAwID8gdmlydHVhbFRpbWUuc2Vjb25kcyA6IHRpbWU7XFxuXFx0XFx0XFx0XFx0Y29uc3QgYW5nWSA9IHQgKiAzMDtcXG5cXHRcXHRcXHRcXHRtZXNoLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCBhbmdZLCAwKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0fSxcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJiYWNrXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogbWVzaGVzLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBQYWludGVyUGxheVBhdXNlKGNvbnRleHQsIHsgc2l6ZTogMTI4IH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxuXFx0Y29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudE1vdmUuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xcblxcdFxcdGlmICghZXZ0LnNoaWZ0S2V5KSByZXR1cm47XFxuXFxuXFx0XFx0dmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzID0gdGdkQ2FsY01hcFJhbmdlKGV2dC5jdXJyZW50LngsIC0xLCArMSwgMCwgMyk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH0pO1xcblxcdHJldHVybiAoeyBzcGVlZCB9OiB7IHNwZWVkOiBudW1iZXIgfSkgPT4ge1xcblxcdFxcdHZpcnR1YWxUaW1lWWVsbG93LnNwZWVkID0gc3BlZWQ7XFxuXFx0fTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRkaXNhYmxlRGVmYXVsdERvdWJsZVRhcFxcblxcdFxcdFxcdG9wdGlvbnM9e3tcXG5cXHRcXHRcXHRcXHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXFxuXFx0XFx0XFx0XFx0YWxwaGE6IGZhbHNlLFxcblxcdFxcdFxcdFxcdGFudGlhbGlhczogdHJ1ZSxcXG5cXHRcXHRcXHRcXHRwcmVtdWx0aXBsaWVkQWxwaGE6IGZhbHNlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0c2V0dGluZ3M9e3tcXG5cXHRcXHRcXHRcXHRzcGVlZDoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwic3BlZWRcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAzLFxcblxcdFxcdFxcdFxcdFxcdG1pbjogMCxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6IDUsXFxuXFx0XFx0XFx0XFx0XFx0c3RlcDogMC41LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0dGdkQ2FsY01hcFJhbmdlLFxuXHRUZ2RDYW1lcmFQZXJzcGVjdGl2ZSxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGltZSxcblx0VGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcbmltcG9ydCB7IFBhaW50ZXJQbGF5UGF1c2UgfSBmcm9tIFwiQC9wYWludGVyL3BsYXktcGF1c2VcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0O1xuXHRpZiAoY2FtZXJhIGluc3RhbmNlb2YgVGdkQ2FtZXJhUGVyc3BlY3RpdmUpIHtcblx0XHRjYW1lcmEubmVhciA9IDAuMTtcblx0XHRjYW1lcmEuZmFyID0gMTA7XG5cdH1cblx0Y2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMywgMyk7XG5cdC8vICNiZWdpblxuXHRjb25zdCB1bmlmb3JtQ2FtZXJhID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEoY29udGV4dCk7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLjIsIDAuMSwgMCwgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCBjb2xvcnM6IEFycmF5TnVtYmVyNFtdID0gW1xuXHRcdFsxLCAwLjUsIDAuNSwgMV0sXG5cdFx0WzAuNSwgMSwgMC41LCAxXSxcblx0XHRbMC41LCAwLjUsIDEsIDFdLFxuXHRcdFsxLCAxLCAwLCAxXSxcblx0XTtcblx0Y29uc3QgUyA9IDAuNztcblx0Y29uc3QgbWVzaGVzOiBUZ2RQYWludGVyTWVzaFtdID0gW107XG5cdGZvciAoY29uc3QgeSBvZiBbK1MsIC1TXSkge1xuXHRcdGZvciAoY29uc3QgeCBvZiBbLVMsICtTXSkge1xuXHRcdFx0Y29uc3QgY29sb3IgPSBjb2xvcnMuc2hpZnQoKTtcblx0XHRcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XG5cdFx0XHRcdGNvbG9yLFxuXHRcdFx0fSk7XG5cdFx0XHRtZXNoZXMucHVzaChcblx0XHRcdFx0bmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRcdFx0XHRtYXRlcmlhbCxcblx0XHRcdFx0XHR1bmlmb3JtQ2FtZXJhLFxuXHRcdFx0XHRcdHRyYW5zZm86IHsgcG9zaXRpb246IFt4LCB5LCAwXSB9LFxuXHRcdFx0XHR9KSxcblx0XHRcdCk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHRpbWVzOiBUZ2RUaW1lW10gPSBbMCwgMSwgLTEsIDNdLm1hcChcblx0XHQoc3BlZWQpID0+IG5ldyBUZ2RUaW1lKHsgc3BlZWQsIGNvbnRleHQgfSksXG5cdCk7XG5cdGNvbnN0IHZpcnR1YWxUaW1lR3JlZW4gPSB0aW1lc1sxXTtcblx0Y29uc3QgdmlydHVhbFRpbWVZZWxsb3cgPSB0aW1lc1szXTtcblx0Y29udGV4dC5hZGQoXG5cdFx0KHRpbWUpID0+IHtcblx0XHRcdHVuaWZvcm1DYW1lcmEudXBkYXRlRGF0YSgpO1xuXHRcdFx0Y29uc3QgY2FzZXM6IEFycmF5PFttZXNoOiBUZ2RQYWludGVyTWVzaCwgdGltZTogVGdkVGltZV0+ID0gW1xuXHRcdFx0XHQwLCAxLCAyLCAzLFxuXHRcdFx0XS5tYXAoKGluZGV4KSA9PiBbbWVzaGVzW2luZGV4XSwgdGltZXNbaW5kZXhdXSk7XG5cdFx0XHRpZiAodmlydHVhbFRpbWVHcmVlbi5zZWNvbmRzID4gMykge1xuXHRcdFx0XHR2aXJ0dWFsVGltZUdyZWVuLnNlY29uZHMgLT0gMztcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3QgaW5kZXggb2YgWzAsIDEsIDIsIDNdKSB7XG5cdFx0XHRcdGNvbnN0IFttZXNoLCB2aXJ0dWFsVGltZV0gPSBjYXNlc1tpbmRleF07XG5cdFx0XHRcdGNvbnN0IHQgPSBpbmRleCA+IDAgPyB2aXJ0dWFsVGltZS5zZWNvbmRzIDogdGltZTtcblx0XHRcdFx0Y29uc3QgYW5nWSA9IHQgKiAzMDtcblx0XHRcdFx0bWVzaC50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oMCwgYW5nWSwgMCk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHRjbGVhcixcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiBcImxlc3NcIixcblx0XHRcdGN1bGw6IFwiYmFja1wiLFxuXHRcdFx0Y2hpbGRyZW46IG1lc2hlcyxcblx0XHR9KSxcblx0XHRuZXcgUGFpbnRlclBsYXlQYXVzZShjb250ZXh0LCB7IHNpemU6IDEyOCB9KSxcblx0KTtcblx0Y29udGV4dC5wbGF5KCk7XG5cdC8vICNlbmRcblx0Y29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudE1vdmUuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xuXHRcdGlmICghZXZ0LnNoaWZ0S2V5KSByZXR1cm47XG5cblx0XHR2aXJ0dWFsVGltZUdyZWVuLnNlY29uZHMgPSB0Z2RDYWxjTWFwUmFuZ2UoZXZ0LmN1cnJlbnQueCwgLTEsICsxLCAwLCAzKTtcblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH0pO1xuXHRyZXR1cm4gKHsgc3BlZWQgfTogeyBzcGVlZDogbnVtYmVyIH0pID0+IHtcblx0XHR2aXJ0dWFsVGltZVllbGxvdy5zcGVlZCA9IHNwZWVkO1xuXHR9O1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0ZGlzYWJsZURlZmF1bHREb3VibGVUYXBcblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxuXHRcdFx0XHRhbHBoYTogZmFsc2UsXG5cdFx0XHRcdGFudGlhbGlhczogdHJ1ZSxcblx0XHRcdFx0cHJlbXVsdGlwbGllZEFscGhhOiBmYWxzZSxcblx0XHRcdH19XG5cdFx0XHRzZXR0aW5ncz17e1xuXHRcdFx0XHRzcGVlZDoge1xuXHRcdFx0XHRcdGxhYmVsOiBcInNwZWVkXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDMsXG5cdFx0XHRcdFx0bWluOiAwLFxuXHRcdFx0XHRcdG1heDogNSxcblx0XHRcdFx0XHRzdGVwOiAwLjUsXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsImltcG9ydCB7XG5cdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkUGFpbnRlckljb24sXG5cdHR5cGUgVGdkUGFpbnRlckljb25PcHRpb25zLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHRnZExvYWRDYW52YXNGcm9tU3ZnLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuZXhwb3J0IGludGVyZmFjZSBQYWludGVyUGxheVBhdXNlT3B0aW9uc1xuXHRleHRlbmRzIE9taXQ8XG5cdFx0VGdkUGFpbnRlckljb25PcHRpb25zLFxuXHRcdFwid2lkdGhcIiB8IFwiaGVpZ2h0XCIgfCBcInRleHR1cmVcIiB8IFwiYXRsYXNcIlxuXHQ+IHtcblx0c2l6ZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgUGFpbnRlclBsYXlQYXVzZSBleHRlbmRzIFRnZFBhaW50ZXJJY29uIHtcblx0cHJpdmF0ZSByZWFkb25seSB0ZXh0dXJlSWNvbnM6IFRnZFRleHR1cmUyRDtcblxuXHRjb25zdHJ1Y3Rvcihcblx0XHRwdWJsaWMgcmVhZG9ubHkgY29udGV4dDogVGdkQ29udGV4dCxcblx0XHRvcHRpb25zOiBQYXJ0aWFsPFBhaW50ZXJQbGF5UGF1c2VPcHRpb25zPiA9IHt9LFxuXHQpIHtcblx0XHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0XHRwYXJhbXM6IHtcblx0XHRcdFx0bWFnRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHRcdFx0bWluRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHRcdH0sXG5cdFx0fSk7XG5cdFx0dGV4dHVyZS5sb2FkQml0bWFwKHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUoW1wiI2YwMFwiLCBcIiMwZjBcIl0pKTtcblx0XHR0Z2RMb2FkQ2FudmFzRnJvbVN2ZyhTVkcpLnRoZW4oKGJtcCkgPT4ge1xuXHRcdFx0dGV4dHVyZS5sb2FkQml0bWFwKGJtcCk7XG5cdFx0XHR0aGlzLnJlZnJlc2goKTtcblx0XHR9KTtcblx0XHRjb25zdCBzaXplID0gb3B0aW9ucy5zaXplID8/IDY0O1xuXHRcdHN1cGVyKGNvbnRleHQsIHtcblx0XHRcdGFsaWduWDogMCxcblx0XHRcdGFsaWduWTogMCxcblx0XHRcdG1hcmdpbjogMCxcblx0XHRcdC4uLm9wdGlvbnMsXG5cdFx0XHR0ZXh0dXJlLFxuXHRcdFx0YXRsYXM6IFtcblx0XHRcdFx0eyB4OiAwLCB5OiAwLCB3aWR0aDogMC41LCBoZWlnaHQ6IDEgfSxcblx0XHRcdFx0eyB4OiAwLjUsIHk6IDAsIHdpZHRoOiAwLjUsIGhlaWdodDogMSB9LFxuXHRcdFx0XSxcblx0XHRcdHdpZHRoOiBzaXplLFxuXHRcdFx0aGVpZ2h0OiBzaXplLFxuXHRcdH0pO1xuXHRcdHRoaXMudGV4dHVyZUljb25zID0gdGV4dHVyZTtcblx0XHR0aGlzLmhhbmRsZVBsYXlpbmdDaGFuZ2UoKTtcblx0XHR0aGlzLmV2ZW50UG9pbnRlclRhcC5hZGRMaXN0ZW5lcih0aGlzLmhhbmRsZVRhcCk7XG5cdFx0Y29udGV4dC5ldmVudFBsYXlpbmdDaGFuZ2UuYWRkTGlzdGVuZXIodGhpcy5oYW5kbGVQbGF5aW5nQ2hhbmdlKTtcblx0fVxuXG5cdGRlbGV0ZSgpIHtcblx0XHR0aGlzLnRleHR1cmVJY29ucy5kZWxldGUoKTtcblx0XHR0aGlzLmV2ZW50UG9pbnRlclRhcC5yZW1vdmVMaXN0ZW5lcih0aGlzLmhhbmRsZVRhcCk7XG5cdFx0dGhpcy5jb250ZXh0LmV2ZW50UGxheWluZ0NoYW5nZS5yZW1vdmVMaXN0ZW5lcih0aGlzLmhhbmRsZVBsYXlpbmdDaGFuZ2UpO1xuXHRcdHN1cGVyLmRlbGV0ZSgpO1xuXHR9XG5cblx0cHJpdmF0ZSByZWFkb25seSBoYW5kbGVUYXAgPSAoKSA9PiB7XG5cdFx0Y29uc3QgeyBjb250ZXh0IH0gPSB0aGlzO1xuXHRcdGlmIChjb250ZXh0LnBsYXlpbmcpIHtcblx0XHRcdGNvbnRleHQucGF1c2UoKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y29udGV4dC5wbGF5KCk7XG5cdFx0fVxuXHR9O1xuXG5cdHByaXZhdGUgcmVhZG9ubHkgaGFuZGxlUGxheWluZ0NoYW5nZSA9ICgpID0+IHtcblx0XHR0aGlzLmluZGV4ID0gdGhpcy5jb250ZXh0LnBsYXlpbmcgPyAxIDogMDtcblx0fTtcbn1cblxuY29uc3QgU1ZHID0gYDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNDggMjRcIiB3aWR0aD1cIjUxMlwiIGhlaWdodD1cIjI1NlwiPlxuIDxnIGZpbGw9XCIjRkZGXCI+XG4gIDxwYXRoIGQ9XCJNMTIsMjBDNy41OSwyMCA0LDE2LjQxIDQsMTJDNCw3LjU5IDcuNTksNCAxMiw0QzE2LjQxLDQgMjAsNy41OSAyMCwxMkMyMCwxNi40MSAxNi40MSwyMCAxMiwyME0xMiwyQTEwLDEwIDAgMCwwIDIsMTJBMTAsMTAgMCAwLDAgMTIsMjJBMTAsMTAgMCAwLDAgMjIsMTJBMTAsMTAgMCAwLDAgMTIsMk0xMCwxNi41TDE2LDEyTDEwLDcuNVYxNi41WlwiIC8+XG4gIDxwYXRoIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgyNCwwKVwiIGQ9XCJNMTMsMTZWOEgxNVYxNkgxM005LDE2VjhIMTFWMTZIOU0xMiwyQTEwLDEwIDAgMCwxIDIyLDEyQTEwLDEwIDAgMCwxIDEyLDIyQTEwLDEwIDAgMCwxIDIsMTJBMTAsMTAgMCAwLDEgMTIsMk0xMiw0QTgsOCAwIDAsMCA0LDEyQTgsOCAwIDAsMCAxMiwyMEE4LDggMCAwLDAgMjAsMTJBOCw4IDAgMCwwIDEyLDRaXCIgLz5cbiA8L2c+XG48L3N2Zz5gO1xuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwidGdkQ2FsY01hcFJhbmdlIiwiVGdkQ2FtZXJhUGVyc3BlY3RpdmUiLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRpbWUiLCJUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhIiwiVmlldyIsIlBhaW50ZXJQbGF5UGF1c2UiLCJpbml0IiwiY29udGV4dCIsImNhbWVyYSIsIl9pbnN0YW5jZW9mIiwidW5pZm9ybUNhbWVyYSIsImNsZWFyIiwiY29sb3JzIiwiUyIsIm1lc2hlcyIsIl9pdGVyIiwieSIsIl9pdGVyMSIsIngiLCJjb2xvciIsIm1hdGVyaWFsIiwidGltZXMiLCJzcGVlZCIsInZpcnR1YWxUaW1lR3JlZW4iLCJ2aXJ0dWFsVGltZVllbGxvdyIsInRpbWUiLCJjYXNlcyIsImluZGV4IiwiX2Nhc2VzX2luZGV4IiwibWVzaCIsInZpcnR1YWxUaW1lIiwidCIsImFuZ1kiLCJldnQiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiLCJ0Z2RDYW52YXNDcmVhdGVQYWxldHRlIiwiVGdkUGFpbnRlckljb24iLCJUZ2RUZXh0dXJlMkQiLCJ0Z2RMb2FkQ2FudmFzRnJvbVN2ZyIsIm9wdGlvbnMiLCJfb3B0aW9uc19zaXplIiwidGV4dHVyZSIsIlNWRyIsImJtcCIsInNpemUiLCJfJGNvbnRleHQiLCJfZGVsZXRlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDbkI7QUFFOUIsSUFBTUUsUUFBUTtJQUFDLGFBQVk7QUFBNm5EO0FBQ3hwRCxJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHNDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSHdCO0FBRWlCO0FBQ2U7QUFFeEQsU0FBU1ksS0FBS0MsT0FBbUI7SUFDaEMsSUFBUUMsU0FBV0QsUUFBWEM7SUFDUixJQUFVQyxZQUFORCxRQUFrQlgsb0RBQW9CQSxHQUFFO1FBQzNDVyxPQUFPLElBQUksR0FBRztRQUNkQSxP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