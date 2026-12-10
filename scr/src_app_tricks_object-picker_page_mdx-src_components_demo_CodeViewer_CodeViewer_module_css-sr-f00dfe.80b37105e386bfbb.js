"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_tricks_object-picker_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-sr-f00dfe"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfdHJpY2tzX29iamVjdC1waWNrZXJfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlX2Nzcy1zci1mMDBkZmUuODBiMzcxMDVlMzg2YmZiYi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvdHJpY2tzL29iamVjdC1waWNrZXIvXy9iYWNrZ3JvdW5kLmRlbW8vYmFja2dyb3VuZC5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvdHJpY2tzL29iamVjdC1waWNrZXIvXy9iYWNrZ3JvdW5kLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC90cmlja3Mvb2JqZWN0LXBpY2tlci9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcbiAgICB0Z2RDYWxjSW5kZXhUb1JHQixcbiAgICB0Z2RDYWxjUmFuZG9tLFxuICAgIHRnZENhbGNSYW5kb20zLFxuICAgIHRnZENhbGNSYW5kb200LFxuICAgIFRnZENvbG9yLFxuICAgIFRnZENvbnRleHQsXG4gICAgVGdkR2VvbWV0cnlTcGhlcmVJY28sXG4gICAgVGdkTWF0ZXJpYWxEaWZmdXNlLFxuICAgIFRnZE1hdGVyaWFsRmxhdCxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXG4gICAgVGdkUGFpbnRlck1lc2gsXG4gICAgVGdkUGFpbnRlclN0YXRlLFxuICAgIFRnZFF1YXQsXG4gICAgVGdkVHJhbnNmbyxcbiAgICBUZ2RWZWMzLFxuICAgIFRnZENvbnRleHRPZmZzY3JlZW4sXG4gICAgdGdkQ2FsY1BpeGVsVG9JbmRleCxcbiAgICB0Z2RFYXNpbmdGdW5jdGlvblRyaWFuZ2xlLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuICAgIC8vICNiZWdpblxuICAgIGNvbnN0IGFuaW1hdGlvbnMgPSBuZXcgU2V0PG51bWJlcj4oKVxuICAgIGNvbnN0IG9mZnNjcmVlbiA9IG5ldyBUZ2RDb250ZXh0T2Zmc2NyZWVuKGNvbnRleHQpXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LCA2KVxuICAgIGNvbnN0IGluZGV4ZXMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiA2NCB9KS5tYXAoKF8sIGkpID0+IGkpXG4gICAgY29uc3QgbWF0ZXJpYWxzID0gaW5kZXhlcy5tYXAoXG4gICAgICAgICgpID0+XG4gICAgICAgICAgICBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcbiAgICAgICAgICAgICAgICBsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXG4gICAgICAgICAgICAgICAgY29sb3I6IFRnZENvbG9yLmZyb21IU0woTWF0aC5yYW5kb20oKSwgdGdkQ2FsY1JhbmRvbSgwLjUsIDEpLCAwLjUpLnRvVmVjNCgpLFxuICAgICAgICAgICAgfSksXG4gICAgKVxuICAgIGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAwLjUgfSlcbiAgICBjb25zdCBtZXNoZXMgPSBpbmRleGVzLm1hcChcbiAgICAgICAgKGluZGV4KSA9PlxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcbiAgICAgICAgICAgICAgICBnZW9tZXRyeSxcbiAgICAgICAgICAgICAgICBtYXRlcmlhbDogbWF0ZXJpYWxzW2luZGV4XSxcbiAgICAgICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7XG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBuZXcgVGdkVmVjMyh0Z2RDYWxjUmFuZG9tMygtMywgKzMpKS5ub3JtYWxpemUoKS5zY2FsZSgyKSxcbiAgICAgICAgICAgICAgICAgICAgc2NhbGU6IFsxLCAwLjUsIDAuNV0sXG4gICAgICAgICAgICAgICAgICAgIG9yaWVudGF0aW9uOiBuZXcgVGdkUXVhdCh0Z2RDYWxjUmFuZG9tNCgtMiwgKzIpKS5ub3JtYWxpemUoKSxcbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIH0pLFxuICAgIClcbiAgICBjb25zdCBtZXNoZXMyID0gaW5kZXhlcy5tYXAoKGluZGV4KSA9PiB7XG4gICAgICAgIGNvbnN0IG1lc2ggPSBtZXNoZXNbaW5kZXhdXG4gICAgICAgIHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2gob2Zmc2NyZWVuLCB7XG4gICAgICAgICAgICBnZW9tZXRyeSxcbiAgICAgICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHtcbiAgICAgICAgICAgICAgICBjb2xvcjogWy4uLnRnZENhbGNJbmRleFRvUkdCKGluZGV4ICsgMSksIDFdLFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB0cmFuc2ZvOiBtZXNoLnRyYW5zZm8sXG4gICAgICAgIH0pXG4gICAgfSlcbiAgICBvZmZzY3JlZW4uYWRkKFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKG9mZnNjcmVlbiwge1xuICAgICAgICAgICAgY29sb3I6IFswLCAwLCAwLCAxXSxcbiAgICAgICAgICAgIGRlcHRoOiAxLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShvZmZzY3JlZW4sIHtcbiAgICAgICAgICAgIGRlcHRoOiBcImxlc3NPckVxdWFsXCIsXG4gICAgICAgICAgICBjaGlsZHJlbjogbWVzaGVzMixcbiAgICAgICAgfSksXG4gICAgKVxuICAgIGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgIGRlcHRoOiBcImxlc3NPckVxdWFsXCIsXG4gICAgICAgIGNoaWxkcmVuOiBtZXNoZXMsXG4gICAgfSlcbiAgICBjb250ZXh0LmFkZChcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG4gICAgICAgICAgICBjb2xvcjogWzAuMywgMC4yLCAwLjEsIDFdLFxuICAgICAgICAgICAgZGVwdGg6IDEsXG4gICAgICAgIH0pLFxuICAgICAgICBzdGF0ZSxcbiAgICAgICAgb2Zmc2NyZWVuLnBhaW50LFxuICAgIClcbiAgICBjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldmVudCkgPT4ge1xuICAgICAgICBjb25zdCB7IHgsIHkgfSA9IGV2ZW50XG4gICAgICAgIGNvbnN0IHBpeGVsID0gb2Zmc2NyZWVuLnJlYWRQaXhlbCh4LCB5KVxuICAgICAgICBjb25zdCBpbmRleCA9IHRnZENhbGNQaXhlbFRvSW5kZXgocGl4ZWwpXG4gICAgICAgIGNvbnNvbGUubG9nKFwi8J+QniBbYmFja2dyb3VuZC5kZW1vQDg1XSBpbmRleCA9XCIsIGluZGV4LCB4LCB5KSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA5LTAzIGF0IDExOjQxXG4gICAgICAgIGlmIChpbmRleCA8IDEpIHJldHVyblxuXG4gICAgICAgIGNvbnN0IGsgPSBpbmRleCAtIDFcbiAgICAgICAgaWYgKGFuaW1hdGlvbnMuaGFzKGspKSByZXR1cm5cblxuICAgICAgICBhbmltYXRpb25zLmFkZChrKVxuICAgICAgICBjb25zdCBtZXNoID0gbWVzaGVzW2tdXG4gICAgICAgIGlmICghbWVzaCkgcmV0dXJuXG5cbiAgICAgICAgY29uc29sZS5sb2coXCLwn5CeIFtiYWNrZ3JvdW5kLmRlbW9AODddIG1lc2ggPVwiLCBtZXNoKSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA5LTAyIGF0IDE3OjAzXG4gICAgICAgIGNvbnRleHQuYW5pbVNjaGVkdWxlKHtcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxLFxuICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGE6IG51bWJlcikgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHMgPSAxICsgYWxwaGFcbiAgICAgICAgICAgICAgICBtZXNoLnRyYW5zZm8uc2V0U2NhbGUocywgcyAqIDAuNSwgcyAqIDAuNSlcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBvbkVuZDogKCkgPT4ge1xuICAgICAgICAgICAgICAgIGFuaW1hdGlvbnMuZGVsZXRlKGspXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uVHJpYW5nbGUsXG4gICAgICAgIH0pXG4gICAgfSlcbiAgICBjb250ZXh0LnBhaW50KClcbiAgICAvLyAjZW5kXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG4gICAgcmV0dXJuIChcbiAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxWaWV3XG4gICAgICAgICAgICAgICAgb25SZWFkeT17aW5pdH1cbiAgICAgICAgICAgICAgICBjb250cm9sbGVyPXt7XG4gICAgICAgICAgICAgICAgICAgIGluZXJ0aWFPcmJpdDogMjAwMCxcbiAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgLz5cbiAgICAgICAgPC9kaXY+XG4gICAgKVxufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vYmFja2dyb3VuZC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcIiAgICBjb25zdCBhbmltYXRpb25zID0gbmV3IFNldDxudW1iZXI+KClcXG4gICAgY29uc3Qgb2Zmc2NyZWVuID0gbmV3IFRnZENvbnRleHRPZmZzY3JlZW4oY29udGV4dClcXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LCA2KVxcbiAgICBjb25zdCBpbmRleGVzID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogNjQgfSkubWFwKChfLCBpKSA9PiBpKVxcbiAgICBjb25zdCBtYXRlcmlhbHMgPSBpbmRleGVzLm1hcChcXG4gICAgICAgICgpID0+XFxuICAgICAgICAgICAgbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICAgICAgICAgIGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcXG4gICAgICAgICAgICAgICAgY29sb3I6IFRnZENvbG9yLmZyb21IU0woTWF0aC5yYW5kb20oKSwgdGdkQ2FsY1JhbmRvbSgwLjUsIDEpLCAwLjUpLnRvVmVjNCgpLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnN0IGdlb21ldHJ5ID0gbmV3IFRnZEdlb21ldHJ5U3BoZXJlSWNvKHsgcmFkaXVzOiAwLjUgfSlcXG4gICAgY29uc3QgbWVzaGVzID0gaW5kZXhlcy5tYXAoXFxuICAgICAgICAoaW5kZXgpID0+XFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgZ2VvbWV0cnksXFxuICAgICAgICAgICAgICAgIG1hdGVyaWFsOiBtYXRlcmlhbHNbaW5kZXhdLFxcbiAgICAgICAgICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7XFxuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogbmV3IFRnZFZlYzModGdkQ2FsY1JhbmRvbTMoLTMsICszKSkubm9ybWFsaXplKCkuc2NhbGUoMiksXFxuICAgICAgICAgICAgICAgICAgICBzY2FsZTogWzEsIDAuNSwgMC41XSxcXG4gICAgICAgICAgICAgICAgICAgIG9yaWVudGF0aW9uOiBuZXcgVGdkUXVhdCh0Z2RDYWxjUmFuZG9tNCgtMiwgKzIpKS5ub3JtYWxpemUoKSxcXG4gICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgfSksXFxuICAgIClcXG4gICAgY29uc3QgbWVzaGVzMiA9IGluZGV4ZXMubWFwKChpbmRleCkgPT4ge1xcbiAgICAgICAgY29uc3QgbWVzaCA9IG1lc2hlc1tpbmRleF1cXG4gICAgICAgIHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2gob2Zmc2NyZWVuLCB7XFxuICAgICAgICAgICAgZ2VvbWV0cnksXFxuICAgICAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoe1xcbiAgICAgICAgICAgICAgICBjb2xvcjogWy4uLnRnZENhbGNJbmRleFRvUkdCKGluZGV4ICsgMSksIDFdLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIHRyYW5zZm86IG1lc2gudHJhbnNmbyxcXG4gICAgICAgIH0pXFxuICAgIH0pXFxuICAgIG9mZnNjcmVlbi5hZGQoXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKG9mZnNjcmVlbiwge1xcbiAgICAgICAgICAgIGNvbG9yOiBbMCwgMCwgMCwgMV0sXFxuICAgICAgICAgICAgZGVwdGg6IDEsXFxuICAgICAgICB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUob2Zmc2NyZWVuLCB7XFxuICAgICAgICAgICAgZGVwdGg6IFxcXCJsZXNzT3JFcXVhbFxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IG1lc2hlczIsXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgZGVwdGg6IFxcXCJsZXNzT3JFcXVhbFxcXCIsXFxuICAgICAgICBjaGlsZHJlbjogbWVzaGVzLFxcbiAgICB9KVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcbiAgICAgICAgICAgIGNvbG9yOiBbMC4zLCAwLjIsIDAuMSwgMV0sXFxuICAgICAgICAgICAgZGVwdGg6IDEsXFxuICAgICAgICB9KSxcXG4gICAgICAgIHN0YXRlLFxcbiAgICAgICAgb2Zmc2NyZWVuLnBhaW50LFxcbiAgICApXFxuICAgIGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2ZW50KSA9PiB7XFxuICAgICAgICBjb25zdCB7IHgsIHkgfSA9IGV2ZW50XFxuICAgICAgICBjb25zdCBwaXhlbCA9IG9mZnNjcmVlbi5yZWFkUGl4ZWwoeCwgeSlcXG4gICAgICAgIGNvbnN0IGluZGV4ID0gdGdkQ2FsY1BpeGVsVG9JbmRleChwaXhlbClcXG4gICAgICAgIGNvbnNvbGUubG9nKFxcXCLwn5CeIFtiYWNrZ3JvdW5kLmRlbW9AODVdIGluZGV4ID1cXFwiLCBpbmRleCwgeCwgeSkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wOS0wMyBhdCAxMTo0MVxcbiAgICAgICAgaWYgKGluZGV4IDwgMSkgcmV0dXJuXFxuXFxuICAgICAgICBjb25zdCBrID0gaW5kZXggLSAxXFxuICAgICAgICBpZiAoYW5pbWF0aW9ucy5oYXMoaykpIHJldHVyblxcblxcbiAgICAgICAgYW5pbWF0aW9ucy5hZGQoaylcXG4gICAgICAgIGNvbnN0IG1lc2ggPSBtZXNoZXNba11cXG4gICAgICAgIGlmICghbWVzaCkgcmV0dXJuXFxuXFxuICAgICAgICBjb25zb2xlLmxvZyhcXFwi8J+QniBbYmFja2dyb3VuZC5kZW1vQDg3XSBtZXNoID1cXFwiLCBtZXNoKSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA5LTAyIGF0IDE3OjAzXFxuICAgICAgICBjb250ZXh0LmFuaW1TY2hlZHVsZSh7XFxuICAgICAgICAgICAgZHVyYXRpb246IDEsXFxuICAgICAgICAgICAgYWN0aW9uOiAoYWxwaGE6IG51bWJlcikgPT4ge1xcbiAgICAgICAgICAgICAgICBjb25zdCBzID0gMSArIGFscGhhXFxuICAgICAgICAgICAgICAgIG1lc2gudHJhbnNmby5zZXRTY2FsZShzLCBzICogMC41LCBzICogMC41KVxcbiAgICAgICAgICAgIH0sXFxuICAgICAgICAgICAgb25FbmQ6ICgpID0+IHtcXG4gICAgICAgICAgICAgICAgYW5pbWF0aW9ucy5kZWxldGUoaylcXG4gICAgICAgICAgICB9LFxcbiAgICAgICAgICAgIGVhc2luZ0Z1bmN0aW9uOiB0Z2RFYXNpbmdGdW5jdGlvblRyaWFuZ2xlLFxcbiAgICAgICAgfSlcXG4gICAgfSlcXG4gICAgY29udGV4dC5wYWludCgpXCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcbiAgICB0Z2RDYWxjSW5kZXhUb1JHQixcXG4gICAgdGdkQ2FsY1JhbmRvbSxcXG4gICAgdGdkQ2FsY1JhbmRvbTMsXFxuICAgIHRnZENhbGNSYW5kb200LFxcbiAgICBUZ2RDb2xvcixcXG4gICAgVGdkQ29udGV4dCxcXG4gICAgVGdkR2VvbWV0cnlTcGhlcmVJY28sXFxuICAgIFRnZE1hdGVyaWFsRGlmZnVzZSxcXG4gICAgVGdkTWF0ZXJpYWxGbGF0LFxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXFxuICAgIFRnZFBhaW50ZXJNZXNoLFxcbiAgICBUZ2RQYWludGVyU3RhdGUsXFxuICAgIFRnZFF1YXQsXFxuICAgIFRnZFRyYW5zZm8sXFxuICAgIFRnZFZlYzMsXFxuICAgIFRnZENvbnRleHRPZmZzY3JlZW4sXFxuICAgIHRnZENhbGNQaXhlbFRvSW5kZXgsXFxuICAgIHRnZEVhc2luZ0Z1bmN0aW9uVHJpYW5nbGUsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuICAgIGNvbnN0IGFuaW1hdGlvbnMgPSBuZXcgU2V0PG51bWJlcj4oKVxcbiAgICBjb25zdCBvZmZzY3JlZW4gPSBuZXcgVGdkQ29udGV4dE9mZnNjcmVlbihjb250ZXh0KVxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYsIDYpXFxuICAgIGNvbnN0IGluZGV4ZXMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiA2NCB9KS5tYXAoKF8sIGkpID0+IGkpXFxuICAgIGNvbnN0IG1hdGVyaWFscyA9IGluZGV4ZXMubWFwKFxcbiAgICAgICAgKCkgPT5cXG4gICAgICAgICAgICBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG4gICAgICAgICAgICAgICAgbG9ja0xpZ2h0c1RvQ2FtZXJhOiB0cnVlLFxcbiAgICAgICAgICAgICAgICBjb2xvcjogVGdkQ29sb3IuZnJvbUhTTChNYXRoLnJhbmRvbSgpLCB0Z2RDYWxjUmFuZG9tKDAuNSwgMSksIDAuNSkudG9WZWM0KCksXFxuICAgICAgICAgICAgfSksXFxuICAgIClcXG4gICAgY29uc3QgZ2VvbWV0cnkgPSBuZXcgVGdkR2VvbWV0cnlTcGhlcmVJY28oeyByYWRpdXM6IDAuNSB9KVxcbiAgICBjb25zdCBtZXNoZXMgPSBpbmRleGVzLm1hcChcXG4gICAgICAgIChpbmRleCkgPT5cXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICBnZW9tZXRyeSxcXG4gICAgICAgICAgICAgICAgbWF0ZXJpYWw6IG1hdGVyaWFsc1tpbmRleF0sXFxuICAgICAgICAgICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHtcXG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiBuZXcgVGdkVmVjMyh0Z2RDYWxjUmFuZG9tMygtMywgKzMpKS5ub3JtYWxpemUoKS5zY2FsZSgyKSxcXG4gICAgICAgICAgICAgICAgICAgIHNjYWxlOiBbMSwgMC41LCAwLjVdLFxcbiAgICAgICAgICAgICAgICAgICAgb3JpZW50YXRpb246IG5ldyBUZ2RRdWF0KHRnZENhbGNSYW5kb200KC0yLCArMikpLm5vcm1hbGl6ZSgpLFxcbiAgICAgICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb25zdCBtZXNoZXMyID0gaW5kZXhlcy5tYXAoKGluZGV4KSA9PiB7XFxuICAgICAgICBjb25zdCBtZXNoID0gbWVzaGVzW2luZGV4XVxcbiAgICAgICAgcmV0dXJuIG5ldyBUZ2RQYWludGVyTWVzaChvZmZzY3JlZW4sIHtcXG4gICAgICAgICAgICBnZW9tZXRyeSxcXG4gICAgICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7XFxuICAgICAgICAgICAgICAgIGNvbG9yOiBbLi4udGdkQ2FsY0luZGV4VG9SR0IoaW5kZXggKyAxKSwgMV0sXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgdHJhbnNmbzogbWVzaC50cmFuc2ZvLFxcbiAgICAgICAgfSlcXG4gICAgfSlcXG4gICAgb2Zmc2NyZWVuLmFkZChcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIob2Zmc2NyZWVuLCB7XFxuICAgICAgICAgICAgY29sb3I6IFswLCAwLCAwLCAxXSxcXG4gICAgICAgICAgICBkZXB0aDogMSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShvZmZzY3JlZW4sIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcImxlc3NPckVxdWFsXFxcIixcXG4gICAgICAgICAgICBjaGlsZHJlbjogbWVzaGVzMixcXG4gICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICBkZXB0aDogXFxcImxlc3NPckVxdWFsXFxcIixcXG4gICAgICAgIGNoaWxkcmVuOiBtZXNoZXMsXFxuICAgIH0pXFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuICAgICAgICAgICAgY29sb3I6IFswLjMsIDAuMiwgMC4xLCAxXSxcXG4gICAgICAgICAgICBkZXB0aDogMSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgc3RhdGUsXFxuICAgICAgICBvZmZzY3JlZW4ucGFpbnQsXFxuICAgIClcXG4gICAgY29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudFRhcC5hZGRMaXN0ZW5lcigoZXZlbnQpID0+IHtcXG4gICAgICAgIGNvbnN0IHsgeCwgeSB9ID0gZXZlbnRcXG4gICAgICAgIGNvbnN0IHBpeGVsID0gb2Zmc2NyZWVuLnJlYWRQaXhlbCh4LCB5KVxcbiAgICAgICAgY29uc3QgaW5kZXggPSB0Z2RDYWxjUGl4ZWxUb0luZGV4KHBpeGVsKVxcbiAgICAgICAgY29uc29sZS5sb2coXFxcIvCfkJ4gW2JhY2tncm91bmQuZGVtb0A4NV0gaW5kZXggPVxcXCIsIGluZGV4LCB4LCB5KSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA5LTAzIGF0IDExOjQxXFxuICAgICAgICBpZiAoaW5kZXggPCAxKSByZXR1cm5cXG5cXG4gICAgICAgIGNvbnN0IGsgPSBpbmRleCAtIDFcXG4gICAgICAgIGlmIChhbmltYXRpb25zLmhhcyhrKSkgcmV0dXJuXFxuXFxuICAgICAgICBhbmltYXRpb25zLmFkZChrKVxcbiAgICAgICAgY29uc3QgbWVzaCA9IG1lc2hlc1trXVxcbiAgICAgICAgaWYgKCFtZXNoKSByZXR1cm5cXG5cXG4gICAgICAgIGNvbnNvbGUubG9nKFxcXCLwn5CeIFtiYWNrZ3JvdW5kLmRlbW9AODddIG1lc2ggPVxcXCIsIG1lc2gpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDktMDIgYXQgMTc6MDNcXG4gICAgICAgIGNvbnRleHQuYW5pbVNjaGVkdWxlKHtcXG4gICAgICAgICAgICBkdXJhdGlvbjogMSxcXG4gICAgICAgICAgICBhY3Rpb246IChhbHBoYTogbnVtYmVyKSA9PiB7XFxuICAgICAgICAgICAgICAgIGNvbnN0IHMgPSAxICsgYWxwaGFcXG4gICAgICAgICAgICAgICAgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHMsIHMgKiAwLjUsIHMgKiAwLjUpXFxuICAgICAgICAgICAgfSxcXG4gICAgICAgICAgICBvbkVuZDogKCkgPT4ge1xcbiAgICAgICAgICAgICAgICBhbmltYXRpb25zLmRlbGV0ZShrKVxcbiAgICAgICAgICAgIH0sXFxuICAgICAgICAgICAgZWFzaW5nRnVuY3Rpb246IHRnZEVhc2luZ0Z1bmN0aW9uVHJpYW5nbGUsXFxuICAgICAgICB9KVxcbiAgICB9KVxcbiAgICBjb250ZXh0LnBhaW50KClcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxkaXY+XFxuICAgICAgICAgICAgPFZpZXdcXG4gICAgICAgICAgICAgICAgb25SZWFkeT17aW5pdH1cXG4gICAgICAgICAgICAgICAgY29udHJvbGxlcj17e1xcbiAgICAgICAgICAgICAgICAgICAgaW5lcnRpYU9yYml0OiAyMDAwLFxcbiAgICAgICAgICAgICAgICB9fVxcbiAgICAgICAgICAgIC8+XFxuICAgICAgICA8L2Rpdj5cXG4gICAgKVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbInRnZENhbGNJbmRleFRvUkdCIiwidGdkQ2FsY1JhbmRvbSIsInRnZENhbGNSYW5kb20zIiwidGdkQ2FsY1JhbmRvbTQiLCJUZ2RDb2xvciIsIlRnZEdlb21ldHJ5U3BoZXJlSWNvIiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkTWF0ZXJpYWxGbGF0IiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RRdWF0IiwiVGdkVHJhbnNmbyIsIlRnZFZlYzMiLCJUZ2RDb250ZXh0T2Zmc2NyZWVuIiwidGdkQ2FsY1BpeGVsVG9JbmRleCIsInRnZEVhc2luZ0Z1bmN0aW9uVHJpYW5nbGUiLCJWaWV3IiwiaW5pdCIsImNvbnRleHQiLCJhbmltYXRpb25zIiwiU2V0Iiwib2Zmc2NyZWVuIiwiaW5kZXhlcyIsIkFycmF5IiwiXyIsImkiLCJtYXRlcmlhbHMiLCJNYXRoIiwiZ2VvbWV0cnkiLCJtZXNoZXMiLCJpbmRleCIsIm1lc2hlczIiLCJtZXNoIiwic3RhdGUiLCJldmVudCIsIngiLCJ5IiwicGl4ZWwiLCJjb25zb2xlIiwiayIsImFjdGlvbiIsImFscGhhIiwicyIsIm9uRW5kIiwiRGVtbyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2tCM0k7QUFDaUI7QUFFeEMsU0FBU2tCLEtBQUtDLE9BQW1CO0lBQzdCLFNBQVM7SUFDVCxJQUFNQyxhQUFhLElBQUlDO0lBQ3ZCLElBQU1DLFlBQVksSUFBSVIsbURBQW1CQSxDQUFDSztJQUMxQ0EsUUFBUSxNQUFNLENBQUMsZ0JBQWdCLENBQUMsR0FBRztJQUNuQyxJQUFNSSxVQUFVQyxNQUFNLElBQUksQ0FBQztRQUFFLFFBQVE7SUFBRyxHQUFHLEdBQUcsQ0FBQyxTQUFDQyxHQUFHQztlQUFNQTs7SUFDekQsSUFBTUMsWUFBWUosUUFBUSxHQUFHLENBQ3pCO2VBQ0ksSUFBSWpCLGtEQUFrQkEsQ0FBQztZQUNuQixvQkFBb0I7WUFDcEIsT0FBT0YsZ0RBQWdCLENBQUN3QixLQUFLLE1BQU0sSUFBSTNCLGlEQUFhQSxDQUFDLEtBQUssSUFBSSxLQUFLLE1BQU07UUFDN0U7O0lBRVIsSUFBTTRCLFdBQVcsSUFBSXhCLG9EQUFvQkEsQ0FBQztRQUFFLFFBQVE7SUFBSTtJQUN4RCxJQUFNeUIsU0FBU1AsUUFBUSxHQUFHLENBQ3RCLFNBQUNRO2VBQ0csSUFBSXRCLDhDQUFjQSxDQUFDVSxTQUFTO1lBQ3hCVSxVQUFBQTtZQUNBLFVBQVVGLFNBQVMsQ0FBQ0ksTUFBTTtZQUMxQixTQUFTLElBQUluQiwwQ0FBVUEsQ0FBQztnQkFDcEIsVUFBVSxJQUFJQyx1Q0FBT0EsQ0FBQ1gsa0RBQWNBLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBSSxTQUFTLEdBQUcsS0FBSyxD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