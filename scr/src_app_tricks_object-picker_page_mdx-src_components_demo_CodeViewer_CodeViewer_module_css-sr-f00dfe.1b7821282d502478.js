"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_tricks_object-picker_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-sr-f00dfe"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
79795(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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



function init(context) {
    // #begin
    var animations = new Set();
    var offscreen = new _tolokoban_tgd__rspack_import_1.TgdContextOffscreen(context);
    context.camera.fitSpaceAtTarget(6, 6);
    var indexes = Array.from({
        length: 64
    }).map(function(_, i) {
        return i;
    });
    var materials = indexes.map(function() {
        return new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            lockLightsToCamera: true,
            color: _tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(Math.random(), (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(0.5, 1), 0.5).toVec4()
        });
    });
    var geometry = new _tolokoban_tgd__rspack_import_1.TgdGeometrySphereIco({
        radius: 0.5
    });
    var meshes = indexes.map(function(index) {
        return new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
            geometry: geometry,
            material: materials[index],
            transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
                position: new _tolokoban_tgd__rspack_import_1.TgdVec3((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom3)(-3, +3)).normalize().scale(2),
                scale: [
                    1,
                    0.5,
                    0.5
                ],
                orientation: new _tolokoban_tgd__rspack_import_1.TgdQuat((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom4)(-2, +2)).normalize()
            })
        });
    });
    var meshes2 = indexes.map(function(index) {
        var mesh = meshes[index];
        return new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(offscreen, {
            geometry: geometry,
            material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
                color: _to_consumable_array((0,_tolokoban_tgd__rspack_import_1.tgdCalcIndexToRGB)(index + 1)).concat([
                    1
                ])
            }),
            transfo: mesh.transfo
        });
    });
    offscreen.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(offscreen, {
        color: [
            0,
            0,
            0,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(offscreen, {
        depth: "lessOrEqual",
        children: meshes2
    }));
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "lessOrEqual",
        children: meshes
    });
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.2,
            0.1,
            1
        ],
        depth: 1
    }), state, offscreen.paint);
    context.inputs.pointer.eventTap.addListener(function(event) {
        var x = event.x, y = event.y;
        var pixel = offscreen.readPixel(x, y);
        var index = (0,_tolokoban_tgd__rspack_import_1.tgdCalcPixelToIndex)(pixel);
        console.log("🐞 [background.demo@85] index =", index, x, y); // @FIXME: Remove this line written on 2026-09-03 at 11:41
        if (index < 1) return;
        var k = index - 1;
        if (animations.has(k)) return;
        animations.add(k);
        var mesh = meshes[k];
        if (!mesh) return;
        console.log("🐞 [background.demo@87] mesh =", mesh); // @FIXME: Remove this line written on 2026-09-02 at 17:03
        context.animSchedule({
            duration: 1,
            action: function action(alpha) {
                var s = 1 + alpha;
                mesh.transfo.setScale(s, s * 0.5, s * 0.5);
            },
            onEnd: function onEnd() {
                animations.delete(k);
            },
            easingFunction: _tolokoban_tgd__rspack_import_1.tgdEasingFunctionTriangle
        });
    });
    context.paint();
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
            onReady: init,
            controller: {
                inertiaOrbit: 2000
            }
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/_/background.demo/background.demo.tsx",
            lineNumber: 115,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/_/background.demo/background.demo.tsx",
        lineNumber: 114,
        columnNumber: 9
    }, this);
}


},
78312(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _background_demo__rspack_import_2 = __webpack_require__(79795);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "    const animations = new Set<number>()\n    const offscreen = new TgdContextOffscreen(context)\n    context.camera.fitSpaceAtTarget(6, 6)\n    const indexes = Array.from({ length: 64 }).map((_, i) => i)\n    const materials = indexes.map(\n        () =>\n            new TgdMaterialDiffuse({\n                lockLightsToCamera: true,\n                color: TgdColor.fromHSL(Math.random(), tgdCalcRandom(0.5, 1), 0.5).toVec4(),\n            }),\n    )\n    const geometry = new TgdGeometrySphereIco({ radius: 0.5 })\n    const meshes = indexes.map(\n        (index) =>\n            new TgdPainterMesh(context, {\n                geometry,\n                material: materials[index],\n                transfo: new TgdTransfo({\n                    position: new TgdVec3(tgdCalcRandom3(-3, +3)).normalize().scale(2),\n                    scale: [1, 0.5, 0.5],\n                    orientation: new TgdQuat(tgdCalcRandom4(-2, +2)).normalize(),\n                }),\n            }),\n    )\n    const meshes2 = indexes.map((index) => {\n        const mesh = meshes[index]\n        return new TgdPainterMesh(offscreen, {\n            geometry,\n            material: new TgdMaterialFlat({\n                color: [...tgdCalcIndexToRGB(index + 1), 1],\n            }),\n            transfo: mesh.transfo,\n        })\n    })\n    offscreen.add(\n        new TgdPainterClear(offscreen, {\n            color: [0, 0, 0, 1],\n            depth: 1,\n        }),\n        new TgdPainterState(offscreen, {\n            depth: \"lessOrEqual\",\n            children: meshes2,\n        }),\n    )\n    const state = new TgdPainterState(context, {\n        depth: \"lessOrEqual\",\n        children: meshes,\n    })\n    context.add(\n        new TgdPainterClear(context, {\n            color: [0.3, 0.2, 0.1, 1],\n            depth: 1,\n        }),\n        state,\n        offscreen.paint,\n    )\n    context.inputs.pointer.eventTap.addListener((event) => {\n        const { x, y } = event\n        const pixel = offscreen.readPixel(x, y)\n        const index = tgdCalcPixelToIndex(pixel)\n        console.log(\"🐞 [background.demo@85] index =\", index, x, y) // @FIXME: Remove this line written on 2026-09-03 at 11:41\n        if (index < 1) return\n\n        const k = index - 1\n        if (animations.has(k)) return\n\n        animations.add(k)\n        const mesh = meshes[k]\n        if (!mesh) return\n\n        console.log(\"🐞 [background.demo@87] mesh =\", mesh) // @FIXME: Remove this line written on 2026-09-02 at 17:03\n        context.animSchedule({\n            duration: 1,\n            action: (alpha: number) => {\n                const s = 1 + alpha\n                mesh.transfo.setScale(s, s * 0.5, s * 0.5)\n            },\n            onEnd: () => {\n                animations.delete(k)\n            },\n            easingFunction: tgdEasingFunctionTriangle,\n        })\n    })\n    context.paint()"
};
var FULL = "import {\n    tgdCalcIndexToRGB,\n    tgdCalcRandom,\n    tgdCalcRandom3,\n    tgdCalcRandom4,\n    TgdColor,\n    TgdContext,\n    TgdGeometrySphereIco,\n    TgdMaterialDiffuse,\n    TgdMaterialFlat,\n    TgdPainterClear,\n    TgdPainterMesh,\n    TgdPainterState,\n    TgdQuat,\n    TgdTransfo,\n    TgdVec3,\n    TgdContextOffscreen,\n    tgdCalcPixelToIndex,\n    tgdEasingFunctionTriangle,\n} from \"@tolokoban/tgd\"\nimport View from \"@/components/demo/Tgd\"\n\nfunction init(context: TgdContext) {\n    const animations = new Set<number>()\n    const offscreen = new TgdContextOffscreen(context)\n    context.camera.fitSpaceAtTarget(6, 6)\n    const indexes = Array.from({ length: 64 }).map((_, i) => i)\n    const materials = indexes.map(\n        () =>\n            new TgdMaterialDiffuse({\n                lockLightsToCamera: true,\n                color: TgdColor.fromHSL(Math.random(), tgdCalcRandom(0.5, 1), 0.5).toVec4(),\n            }),\n    )\n    const geometry = new TgdGeometrySphereIco({ radius: 0.5 })\n    const meshes = indexes.map(\n        (index) =>\n            new TgdPainterMesh(context, {\n                geometry,\n                material: materials[index],\n                transfo: new TgdTransfo({\n                    position: new TgdVec3(tgdCalcRandom3(-3, +3)).normalize().scale(2),\n                    scale: [1, 0.5, 0.5],\n                    orientation: new TgdQuat(tgdCalcRandom4(-2, +2)).normalize(),\n                }),\n            }),\n    )\n    const meshes2 = indexes.map((index) => {\n        const mesh = meshes[index]\n        return new TgdPainterMesh(offscreen, {\n            geometry,\n            material: new TgdMaterialFlat({\n                color: [...tgdCalcIndexToRGB(index + 1), 1],\n            }),\n            transfo: mesh.transfo,\n        })\n    })\n    offscreen.add(\n        new TgdPainterClear(offscreen, {\n            color: [0, 0, 0, 1],\n            depth: 1,\n        }),\n        new TgdPainterState(offscreen, {\n            depth: \"lessOrEqual\",\n            children: meshes2,\n        }),\n    )\n    const state = new TgdPainterState(context, {\n        depth: \"lessOrEqual\",\n        children: meshes,\n    })\n    context.add(\n        new TgdPainterClear(context, {\n            color: [0.3, 0.2, 0.1, 1],\n            depth: 1,\n        }),\n        state,\n        offscreen.paint,\n    )\n    context.inputs.pointer.eventTap.addListener((event) => {\n        const { x, y } = event\n        const pixel = offscreen.readPixel(x, y)\n        const index = tgdCalcPixelToIndex(pixel)\n        console.log(\"🐞 [background.demo@85] index =\", index, x, y) // @FIXME: Remove this line written on 2026-09-03 at 11:41\n        if (index < 1) return\n\n        const k = index - 1\n        if (animations.has(k)) return\n\n        animations.add(k)\n        const mesh = meshes[k]\n        if (!mesh) return\n\n        console.log(\"🐞 [background.demo@87] mesh =\", mesh) // @FIXME: Remove this line written on 2026-09-02 at 17:03\n        context.animSchedule({\n            duration: 1,\n            action: (alpha: number) => {\n                const s = 1 + alpha\n                mesh.transfo.setScale(s, s * 0.5, s * 0.5)\n            },\n            onEnd: () => {\n                animations.delete(k)\n            },\n            easingFunction: tgdEasingFunctionTriangle,\n        })\n    })\n    context.paint()\n}\n\nexport default function Demo() {\n    return (\n        <div>\n            <View\n                onReady={init}\n                controller={{\n                    inertiaOrbit: 2000,\n                }}\n            />\n        </div>\n    )\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_background_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/_/background.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/_/background.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/_/background.demo/index.tsx",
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
48008(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _background_demo__rspack_import_1 = __webpack_require__(78312);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Object picking"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Click on an object to start an animation on it."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_background_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The trick is to create a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdContextOffscreen.html",
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                            children: "TgdContextOffscreen"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                            lineNumber: 9,
                            columnNumber: 27
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                        lineNumber: 9,
                        columnNumber: 26
                    }, this),
                    "\nand render the same objets with a different material: ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdMaterialFlat.html",
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                            children: "TgdMaterialFlat"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                            lineNumber: 10,
                            columnNumber: 56
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                        lineNumber: 10,
                        columnNumber: 55
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The color you use for each object must reflect its index.\nUse ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/functions/tgdCalcIndexToRGB.html",
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                            children: "tgdCalcIndexToRGB"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                            lineNumber: 13,
                            columnNumber: 6
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                        lineNumber: 13,
                        columnNumber: 5
                    }, this),
                    " to create a color from an index."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Now, the color of the pixel you click on is mapped to the index of the object.\nJust use ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "tgdCalcPixelToIndex(offscreen.readPixel(x, y))"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                        lineNumber: 16,
                        columnNumber: 10
                    }, this),
                    " to get it back."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Look at the full code to get more details."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
                lineNumber: 18,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tricks/object-picker/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfdHJpY2tzX29iamVjdC1waWNrZXJfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlX2Nzcy1zci1mMDBkZmUuMWI3ODIxMjgyZDUwMjQ3OC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3RyaWNrcy9vYmplY3QtcGlja2VyL18vYmFja2dyb3VuZC5kZW1vL2JhY2tncm91bmQuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3RyaWNrcy9vYmplY3QtcGlja2VyL18vYmFja2dyb3VuZC5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvdHJpY2tzL29iamVjdC1waWNrZXIvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG4gICAgdGdkQ2FsY0luZGV4VG9SR0IsXG4gICAgdGdkQ2FsY1JhbmRvbSxcbiAgICB0Z2RDYWxjUmFuZG9tMyxcbiAgICB0Z2RDYWxjUmFuZG9tNCxcbiAgICBUZ2RDb2xvcixcbiAgICBUZ2RDb250ZXh0LFxuICAgIFRnZEdlb21ldHJ5U3BoZXJlSWNvLFxuICAgIFRnZE1hdGVyaWFsRGlmZnVzZSxcbiAgICBUZ2RNYXRlcmlhbEZsYXQsXG4gICAgVGdkUGFpbnRlckNsZWFyLFxuICAgIFRnZFBhaW50ZXJNZXNoLFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RRdWF0LFxuICAgIFRnZFRyYW5zZm8sXG4gICAgVGdkVmVjMyxcbiAgICBUZ2RDb250ZXh0T2Zmc2NyZWVuLFxuICAgIHRnZENhbGNQaXhlbFRvSW5kZXgsXG4gICAgdGdkRWFzaW5nRnVuY3Rpb25UcmlhbmdsZSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcbiAgICAvLyAjYmVnaW5cbiAgICBjb25zdCBhbmltYXRpb25zID0gbmV3IFNldDxudW1iZXI+KClcbiAgICBjb25zdCBvZmZzY3JlZW4gPSBuZXcgVGdkQ29udGV4dE9mZnNjcmVlbihjb250ZXh0KVxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNiwgNilcbiAgICBjb25zdCBpbmRleGVzID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogNjQgfSkubWFwKChfLCBpKSA9PiBpKVxuICAgIGNvbnN0IG1hdGVyaWFscyA9IGluZGV4ZXMubWFwKFxuICAgICAgICAoKSA9PlxuICAgICAgICAgICAgbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XG4gICAgICAgICAgICAgICAgbG9ja0xpZ2h0c1RvQ2FtZXJhOiB0cnVlLFxuICAgICAgICAgICAgICAgIGNvbG9yOiBUZ2RDb2xvci5mcm9tSFNMKE1hdGgucmFuZG9tKCksIHRnZENhbGNSYW5kb20oMC41LCAxKSwgMC41KS50b1ZlYzQoKSxcbiAgICAgICAgICAgIH0pLFxuICAgIClcbiAgICBjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC41IH0pXG4gICAgY29uc3QgbWVzaGVzID0gaW5kZXhlcy5tYXAoXG4gICAgICAgIChpbmRleCkgPT5cbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgZ2VvbWV0cnksXG4gICAgICAgICAgICAgICAgbWF0ZXJpYWw6IG1hdGVyaWFsc1tpbmRleF0sXG4gICAgICAgICAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oe1xuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogbmV3IFRnZFZlYzModGdkQ2FsY1JhbmRvbTMoLTMsICszKSkubm9ybWFsaXplKCkuc2NhbGUoMiksXG4gICAgICAgICAgICAgICAgICAgIHNjYWxlOiBbMSwgMC41LCAwLjVdLFxuICAgICAgICAgICAgICAgICAgICBvcmllbnRhdGlvbjogbmV3IFRnZFF1YXQodGdkQ2FsY1JhbmRvbTQoLTIsICsyKSkubm9ybWFsaXplKCksXG4gICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB9KSxcbiAgICApXG4gICAgY29uc3QgbWVzaGVzMiA9IGluZGV4ZXMubWFwKChpbmRleCkgPT4ge1xuICAgICAgICBjb25zdCBtZXNoID0gbWVzaGVzW2luZGV4XVxuICAgICAgICByZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoKG9mZnNjcmVlbiwge1xuICAgICAgICAgICAgZ2VvbWV0cnksXG4gICAgICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7XG4gICAgICAgICAgICAgICAgY29sb3I6IFsuLi50Z2RDYWxjSW5kZXhUb1JHQihpbmRleCArIDEpLCAxXSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgdHJhbnNmbzogbWVzaC50cmFuc2ZvLFxuICAgICAgICB9KVxuICAgIH0pXG4gICAgb2Zmc2NyZWVuLmFkZChcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihvZmZzY3JlZW4sIHtcbiAgICAgICAgICAgIGNvbG9yOiBbMCwgMCwgMCwgMV0sXG4gICAgICAgICAgICBkZXB0aDogMSxcbiAgICAgICAgfSksXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUob2Zmc2NyZWVuLCB7XG4gICAgICAgICAgICBkZXB0aDogXCJsZXNzT3JFcXVhbFwiLFxuICAgICAgICAgICAgY2hpbGRyZW46IG1lc2hlczIsXG4gICAgICAgIH0pLFxuICAgIClcbiAgICBjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuICAgICAgICBkZXB0aDogXCJsZXNzT3JFcXVhbFwiLFxuICAgICAgICBjaGlsZHJlbjogbWVzaGVzLFxuICAgIH0pXG4gICAgY29udGV4dC5hZGQoXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuICAgICAgICAgICAgY29sb3I6IFswLjMsIDAuMiwgMC4xLCAxXSxcbiAgICAgICAgICAgIGRlcHRoOiAxLFxuICAgICAgICB9KSxcbiAgICAgICAgc3RhdGUsXG4gICAgICAgIG9mZnNjcmVlbi5wYWludCxcbiAgICApXG4gICAgY29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudFRhcC5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcbiAgICAgICAgY29uc3QgeyB4LCB5IH0gPSBldmVudFxuICAgICAgICBjb25zdCBwaXhlbCA9IG9mZnNjcmVlbi5yZWFkUGl4ZWwoeCwgeSlcbiAgICAgICAgY29uc3QgaW5kZXggPSB0Z2RDYWxjUGl4ZWxUb0luZGV4KHBpeGVsKVxuICAgICAgICBjb25zb2xlLmxvZyhcIvCfkJ4gW2JhY2tncm91bmQuZGVtb0A4NV0gaW5kZXggPVwiLCBpbmRleCwgeCwgeSkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wOS0wMyBhdCAxMTo0MVxuICAgICAgICBpZiAoaW5kZXggPCAxKSByZXR1cm5cblxuICAgICAgICBjb25zdCBrID0gaW5kZXggLSAxXG4gICAgICAgIGlmIChhbmltYXRpb25zLmhhcyhrKSkgcmV0dXJuXG5cbiAgICAgICAgYW5pbWF0aW9ucy5hZGQoaylcbiAgICAgICAgY29uc3QgbWVzaCA9IG1lc2hlc1trXVxuICAgICAgICBpZiAoIW1lc2gpIHJldHVyblxuXG4gICAgICAgIGNvbnNvbGUubG9nKFwi8J+QniBbYmFja2dyb3VuZC5kZW1vQDg3XSBtZXNoID1cIiwgbWVzaCkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wOS0wMiBhdCAxNzowM1xuICAgICAgICBjb250ZXh0LmFuaW1TY2hlZHVsZSh7XG4gICAgICAgICAgICBkdXJhdGlvbjogMSxcbiAgICAgICAgICAgIGFjdGlvbjogKGFscGhhOiBudW1iZXIpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBzID0gMSArIGFscGhhXG4gICAgICAgICAgICAgICAgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHMsIHMgKiAwLjUsIHMgKiAwLjUpXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgb25FbmQ6ICgpID0+IHtcbiAgICAgICAgICAgICAgICBhbmltYXRpb25zLmRlbGV0ZShrKVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvblRyaWFuZ2xlLFxuICAgICAgICB9KVxuICAgIH0pXG4gICAgY29udGV4dC5wYWludCgpXG4gICAgLy8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIHJldHVybiAoXG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8Vmlld1xuICAgICAgICAgICAgICAgIG9uUmVhZHk9e2luaXR9XG4gICAgICAgICAgICAgICAgY29udHJvbGxlcj17e1xuICAgICAgICAgICAgICAgICAgICBpbmVydGlhT3JiaXQ6IDIwMDAsXG4gICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIC8+XG4gICAgICAgIDwvZGl2PlxuICAgIClcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2JhY2tncm91bmQuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCIgICAgY29uc3QgYW5pbWF0aW9ucyA9IG5ldyBTZXQ8bnVtYmVyPigpXFxuICAgIGNvbnN0IG9mZnNjcmVlbiA9IG5ldyBUZ2RDb250ZXh0T2Zmc2NyZWVuKGNvbnRleHQpXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNiwgNilcXG4gICAgY29uc3QgaW5kZXhlcyA9IEFycmF5LmZyb20oeyBsZW5ndGg6IDY0IH0pLm1hcCgoXywgaSkgPT4gaSlcXG4gICAgY29uc3QgbWF0ZXJpYWxzID0gaW5kZXhlcy5tYXAoXFxuICAgICAgICAoKSA9PlxcbiAgICAgICAgICAgIG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcbiAgICAgICAgICAgICAgICBsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXFxuICAgICAgICAgICAgICAgIGNvbG9yOiBUZ2RDb2xvci5mcm9tSFNMKE1hdGgucmFuZG9tKCksIHRnZENhbGNSYW5kb20oMC41LCAxKSwgMC41KS50b1ZlYzQoKSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb25zdCBnZW9tZXRyeSA9IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHJhZGl1czogMC41IH0pXFxuICAgIGNvbnN0IG1lc2hlcyA9IGluZGV4ZXMubWFwKFxcbiAgICAgICAgKGluZGV4KSA9PlxcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGdlb21ldHJ5LFxcbiAgICAgICAgICAgICAgICBtYXRlcmlhbDogbWF0ZXJpYWxzW2luZGV4XSxcXG4gICAgICAgICAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oe1xcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IG5ldyBUZ2RWZWMzKHRnZENhbGNSYW5kb20zKC0zLCArMykpLm5vcm1hbGl6ZSgpLnNjYWxlKDIpLFxcbiAgICAgICAgICAgICAgICAgICAgc2NhbGU6IFsxLCAwLjUsIDAuNV0sXFxuICAgICAgICAgICAgICAgICAgICBvcmllbnRhdGlvbjogbmV3IFRnZFF1YXQodGdkQ2FsY1JhbmRvbTQoLTIsICsyKSkubm9ybWFsaXplKCksXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnN0IG1lc2hlczIgPSBpbmRleGVzLm1hcCgoaW5kZXgpID0+IHtcXG4gICAgICAgIGNvbnN0IG1lc2ggPSBtZXNoZXNbaW5kZXhdXFxuICAgICAgICByZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoKG9mZnNjcmVlbiwge1xcbiAgICAgICAgICAgIGdlb21ldHJ5LFxcbiAgICAgICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcXG4gICAgICAgICAgICAgICAgY29sb3I6IFsuLi50Z2RDYWxjSW5kZXhUb1JHQihpbmRleCArIDEpLCAxXSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICB0cmFuc2ZvOiBtZXNoLnRyYW5zZm8sXFxuICAgICAgICB9KVxcbiAgICB9KVxcbiAgICBvZmZzY3JlZW4uYWRkKFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihvZmZzY3JlZW4sIHtcXG4gICAgICAgICAgICBjb2xvcjogWzAsIDAsIDAsIDFdLFxcbiAgICAgICAgICAgIGRlcHRoOiAxLFxcbiAgICAgICAgfSksXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKG9mZnNjcmVlbiwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwibGVzc09yRXF1YWxcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBtZXNoZXMyLFxcbiAgICAgICAgfSksXFxuICAgIClcXG4gICAgY29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgIGRlcHRoOiBcXFwibGVzc09yRXF1YWxcXFwiLFxcbiAgICAgICAgY2hpbGRyZW46IG1lc2hlcyxcXG4gICAgfSlcXG4gICAgY29udGV4dC5hZGQoXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBjb2xvcjogWzAuMywgMC4yLCAwLjEsIDFdLFxcbiAgICAgICAgICAgIGRlcHRoOiAxLFxcbiAgICAgICAgfSksXFxuICAgICAgICBzdGF0ZSxcXG4gICAgICAgIG9mZnNjcmVlbi5wYWludCxcXG4gICAgKVxcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xcbiAgICAgICAgY29uc3QgeyB4LCB5IH0gPSBldmVudFxcbiAgICAgICAgY29uc3QgcGl4ZWwgPSBvZmZzY3JlZW4ucmVhZFBpeGVsKHgsIHkpXFxuICAgICAgICBjb25zdCBpbmRleCA9IHRnZENhbGNQaXhlbFRvSW5kZXgocGl4ZWwpXFxuICAgICAgICBjb25zb2xlLmxvZyhcXFwi8J+QniBbYmFja2dyb3VuZC5kZW1vQDg1XSBpbmRleCA9XFxcIiwgaW5kZXgsIHgsIHkpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDktMDMgYXQgMTE6NDFcXG4gICAgICAgIGlmIChpbmRleCA8IDEpIHJldHVyblxcblxcbiAgICAgICAgY29uc3QgayA9IGluZGV4IC0gMVxcbiAgICAgICAgaWYgKGFuaW1hdGlvbnMuaGFzKGspKSByZXR1cm5cXG5cXG4gICAgICAgIGFuaW1hdGlvbnMuYWRkKGspXFxuICAgICAgICBjb25zdCBtZXNoID0gbWVzaGVzW2tdXFxuICAgICAgICBpZiAoIW1lc2gpIHJldHVyblxcblxcbiAgICAgICAgY29uc29sZS5sb2coXFxcIvCfkJ4gW2JhY2tncm91bmQuZGVtb0A4N10gbWVzaCA9XFxcIiwgbWVzaCkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wOS0wMiBhdCAxNzowM1xcbiAgICAgICAgY29udGV4dC5hbmltU2NoZWR1bGUoe1xcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxLFxcbiAgICAgICAgICAgIGFjdGlvbjogKGFscGhhOiBudW1iZXIpID0+IHtcXG4gICAgICAgICAgICAgICAgY29uc3QgcyA9IDEgKyBhbHBoYVxcbiAgICAgICAgICAgICAgICBtZXNoLnRyYW5zZm8uc2V0U2NhbGUocywgcyAqIDAuNSwgcyAqIDAuNSlcXG4gICAgICAgICAgICB9LFxcbiAgICAgICAgICAgIG9uRW5kOiAoKSA9PiB7XFxuICAgICAgICAgICAgICAgIGFuaW1hdGlvbnMuZGVsZXRlKGspXFxuICAgICAgICAgICAgfSxcXG4gICAgICAgICAgICBlYXNpbmdGdW5jdGlvbjogdGdkRWFzaW5nRnVuY3Rpb25UcmlhbmdsZSxcXG4gICAgICAgIH0pXFxuICAgIH0pXFxuICAgIGNvbnRleHQucGFpbnQoKVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG4gICAgdGdkQ2FsY0luZGV4VG9SR0IsXFxuICAgIHRnZENhbGNSYW5kb20sXFxuICAgIHRnZENhbGNSYW5kb20zLFxcbiAgICB0Z2RDYWxjUmFuZG9tNCxcXG4gICAgVGdkQ29sb3IsXFxuICAgIFRnZENvbnRleHQsXFxuICAgIFRnZEdlb21ldHJ5U3BoZXJlSWNvLFxcbiAgICBUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuICAgIFRnZE1hdGVyaWFsRmxhdCxcXG4gICAgVGdkUGFpbnRlckNsZWFyLFxcbiAgICBUZ2RQYWludGVyTWVzaCxcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RRdWF0LFxcbiAgICBUZ2RUcmFuc2ZvLFxcbiAgICBUZ2RWZWMzLFxcbiAgICBUZ2RDb250ZXh0T2Zmc2NyZWVuLFxcbiAgICB0Z2RDYWxjUGl4ZWxUb0luZGV4LFxcbiAgICB0Z2RFYXNpbmdGdW5jdGlvblRyaWFuZ2xlLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcbiAgICBjb25zdCBhbmltYXRpb25zID0gbmV3IFNldDxudW1iZXI+KClcXG4gICAgY29uc3Qgb2Zmc2NyZWVuID0gbmV3IFRnZENvbnRleHRPZmZzY3JlZW4oY29udGV4dClcXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LCA2KVxcbiAgICBjb25zdCBpbmRleGVzID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogNjQgfSkubWFwKChfLCBpKSA9PiBpKVxcbiAgICBjb25zdCBtYXRlcmlhbHMgPSBpbmRleGVzLm1hcChcXG4gICAgICAgICgpID0+XFxuICAgICAgICAgICAgbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICAgICAgICAgIGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcXG4gICAgICAgICAgICAgICAgY29sb3I6IFRnZENvbG9yLmZyb21IU0woTWF0aC5yYW5kb20oKSwgdGdkQ2FsY1JhbmRvbSgwLjUsIDEpLCAwLjUpLnRvVmVjNCgpLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAwLjUgfSlcXG4gICAgY29uc3QgbWVzaGVzID0gaW5kZXhlcy5tYXAoXFxuICAgICAgICAoaW5kZXgpID0+XFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgZ2VvbWV0cnksXFxuICAgICAgICAgICAgICAgIG1hdGVyaWFsOiBtYXRlcmlhbHNbaW5kZXhdLFxcbiAgICAgICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7XFxuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogbmV3IFRnZFZlYzModGdkQ2FsY1JhbmRvbTMoLTMsICszKSkubm9ybWFsaXplKCkuc2NhbGUoMiksXFxuICAgICAgICAgICAgICAgICAgICBzY2FsZTogWzEsIDAuNSwgMC41XSxcXG4gICAgICAgICAgICAgICAgICAgIG9yaWVudGF0aW9uOiBuZXcgVGdkUXVhdCh0Z2RDYWxjUmFuZG9tNCgtMiwgKzIpKS5ub3JtYWxpemUoKSxcXG4gICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgfSksXFxuICAgIClcXG4gICAgY29uc3QgbWVzaGVzMiA9IGluZGV4ZXMubWFwKChpbmRleCkgPT4ge1xcbiAgICAgICAgY29uc3QgbWVzaCA9IG1lc2hlc1tpbmRleF1cXG4gICAgICAgIHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2gob2Zmc2NyZWVuLCB7XFxuICAgICAgICAgICAgZ2VvbWV0cnksXFxuICAgICAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoe1xcbiAgICAgICAgICAgICAgICBjb2xvcjogWy4uLnRnZENhbGNJbmRleFRvUkdCKGluZGV4ICsgMSksIDFdLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIHRyYW5zZm86IG1lc2gudHJhbnNmbyxcXG4gICAgICAgIH0pXFxuICAgIH0pXFxuICAgIG9mZnNjcmVlbi5hZGQoXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKG9mZnNjcmVlbiwge1xcbiAgICAgICAgICAgIGNvbG9yOiBbMCwgMCwgMCwgMV0sXFxuICAgICAgICAgICAgZGVwdGg6IDEsXFxuICAgICAgICB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUob2Zmc2NyZWVuLCB7XFxuICAgICAgICAgICAgZGVwdGg6IFxcXCJsZXNzT3JFcXVhbFxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IG1lc2hlczIsXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgZGVwdGg6IFxcXCJsZXNzT3JFcXVhbFxcXCIsXFxuICAgICAgICBjaGlsZHJlbjogbWVzaGVzLFxcbiAgICB9KVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcbiAgICAgICAgICAgIGNvbG9yOiBbMC4zLCAwLjIsIDAuMSwgMV0sXFxuICAgICAgICAgICAgZGVwdGg6IDEsXFxuICAgICAgICB9KSxcXG4gICAgICAgIHN0YXRlLFxcbiAgICAgICAgb2Zmc2NyZWVuLnBhaW50LFxcbiAgICApXFxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuICAgICAgICBjb25zdCB7IHgsIHkgfSA9IGV2ZW50XFxuICAgICAgICBjb25zdCBwaXhlbCA9IG9mZnNjcmVlbi5yZWFkUGl4ZWwoeCwgeSlcXG4gICAgICAgIGNvbnN0IGluZGV4ID0gdGdkQ2FsY1BpeGVsVG9JbmRleChwaXhlbClcXG4gICAgICAgIGNvbnNvbGUubG9nKFxcXCLwn5CeIFtiYWNrZ3JvdW5kLmRlbW9AODVdIGluZGV4ID1cXFwiLCBpbmRleCwgeCwgeSkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wOS0wMyBhdCAxMTo0MVxcbiAgICAgICAgaWYgKGluZGV4IDwgMSkgcmV0dXJuXFxuXFxuICAgICAgICBjb25zdCBrID0gaW5kZXggLSAxXFxuICAgICAgICBpZiAoYW5pbWF0aW9ucy5oYXMoaykpIHJldHVyblxcblxcbiAgICAgICAgYW5pbWF0aW9ucy5hZGQoaylcXG4gICAgICAgIGNvbnN0IG1lc2ggPSBtZXNoZXNba11cXG4gICAgICAgIGlmICghbWVzaCkgcmV0dXJuXFxuXFxuICAgICAgICBjb25zb2xlLmxvZyhcXFwi8J+QniBbYmFja2dyb3VuZC5kZW1vQDg3XSBtZXNoID1cXFwiLCBtZXNoKSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA5LTAyIGF0IDE3OjAzXFxuICAgICAgICBjb250ZXh0LmFuaW1TY2hlZHVsZSh7XFxuICAgICAgICAgICAgZHVyYXRpb246IDEsXFxuICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGE6IG51bWJlcikgPT4ge1xcbiAgICAgICAgICAgICAgICBjb25zdCBzID0gMSArIGFscGhhXFxuICAgICAgICAgICAgICAgIG1lc2gudHJhbnNmby5zZXRTY2FsZShzLCBzICogMC41LCBzICogMC41KVxcbiAgICAgICAgICAgIH0sXFxuICAgICAgICAgICAgb25FbmQ6ICgpID0+IHtcXG4gICAgICAgICAgICAgICAgYW5pbWF0aW9ucy5kZWxldGUoaylcXG4gICAgICAgICAgICB9LFxcbiAgICAgICAgICAgIGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvblRyaWFuZ2xlLFxcbiAgICAgICAgfSlcXG4gICAgfSlcXG4gICAgY29udGV4dC5wYWludCgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIHJldHVybiAoXFxuICAgICAgICA8ZGl2PlxcbiAgICAgICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgICAgIG9uUmVhZHk9e2luaXR9XFxuICAgICAgICAgICAgICAgIGNvbnRyb2xsZXI9e3tcXG4gICAgICAgICAgICAgICAgICAgIGluZXJ0aWFPcmJpdDogMjAwMCxcXG4gICAgICAgICAgICAgICAgfX1cXG4gICAgICAgICAgICAvPlxcbiAgICAgICAgPC9kaXY+XFxuICAgIClcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJ0Z2RDYWxjSW5kZXhUb1JHQiIsInRnZENhbGNSYW5kb20iLCJ0Z2RDYWxjUmFuZG9tMyIsInRnZENhbGNSYW5kb200IiwiVGdkQ29sb3IiLCJUZ2RHZW9tZXRyeVNwaGVyZUljbyIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZE1hdGVyaWFsRmxhdCIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkUXVhdCIsIlRnZFRyYW5zZm8iLCJUZ2RWZWMzIiwiVGdkQ29udGV4dE9mZnNjcmVlbiIsInRnZENhbGNQaXhlbFRvSW5kZXgiLCJ0Z2RFYXNpbmdGdW5jdGlvblRyaWFuZ2xlIiwiVmlldyIsImluaXQiLCJjb250ZXh0IiwiYW5pbWF0aW9ucyIsIlNldCIsIm9mZnNjcmVlbiIsImluZGV4ZXMiLCJBcnJheSIsIl8iLCJpIiwibWF0ZXJpYWxzIiwiTWF0aCIsImdlb21ldHJ5IiwibWVzaGVzIiwiaW5kZXgiLCJtZXNoZXMyIiwibWVzaCIsInN0YXRlIiwiZXZlbnQiLCJ4IiwieSIsInBpeGVsIiwiY29uc29sZSIsImsiLCJhY3Rpb24iLCJhbHBoYSIsInMiLCJvbkVuZCIsIkRlbW8iLCJEZW1vQ29kZSIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNrQjNJO0FBQ2lCO0FBRXhDLFNBQVNrQixLQUFLQyxPQUFtQjtJQUM3QixTQUFTO0lBQ1QsSUFBTUMsYUFBYSxJQUFJQztJQUN2QixJQUFNQyxZQUFZLElBQUlSLG1EQUFtQkEsQ0FBQ0s7SUFDMUNBLFFBQVEsTUFBTSxDQUFDLGdCQUFnQixDQUFDLEdBQUc7SUFDbkMsSUFBTUksVUFBVUMsTUFBTSxJQUFJLENBQUM7UUFBRSxRQUFRO0lBQUcsR0FBRyxHQUFHLENBQUMsU0FBQ0MsR0FBR0M7ZUFBTUE7O0lBQ3pELElBQU1DLFlBQVlKLFFBQVEsR0FBRyxDQUN6QjtlQUNJLElBQUlqQixrREFBa0JBLENBQUM7WUFDbkIsb0JBQW9CO1lBQ3BCLE9BQU9GLGdEQUFnQixDQUFDd0IsS0FBSyxNQUFNLElBQUkzQixpREFBYUEsQ0FBQyxLQUFLLElBQUksS0FBSyxNQUFNO1FBQzdFOztJQUVSLElBQU00QixXQUFXLElBQUl4QixvREFBb0JBLENBQUM7UUFBRSxRQUFRO0lBQUk7SUFDeEQsSUFBTXlCLFNBQVNQLFFBQVEsR0FBRyxDQUN0QixTQUFDUTtlQUNHLElBQUl0Qiw4Q0FBY0EsQ0FBQ1UsU0FBUztZQUN4QlUsVUFBQUE7WUFDQSxVQUFVRixTQUFTLENBQUNJLE1BQU07WUFDMUIsU0FBUyxJQUFJbkIsMENBQVVBLENBQUM7Z0JBQ3BCLFVBQVUsSUFBSUMsdUNBQU9BLENBQUNYLGtEQUFjQSxDQUFDLENBQUMsR0FBRyxDQUFDLElBQUksU0FBUyxHQUFHLEtBQUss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