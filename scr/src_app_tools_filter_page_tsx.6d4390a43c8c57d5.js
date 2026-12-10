"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_tools_filter_page_tsx"], {
44708(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"filter":"src-app-tools-filter-_-Filter-module_filter_A90fXY"});

},
63291(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"filterresult":"src-app-tools-filter-_-FilterResult-FilterResult-module_filterresult_kyl55S","error":"src-app-tools-filter-_-FilterResult-FilterResult-module_error_p60Efk"});

},
22339(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"vertexshadercodeeditor":"src-app-tools-filter-_-VertexShaderCodeEditor-VertexShaderCodeEditor-module_vertexshadercodeeditor_yotYZL"});

},
23579(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin


},
14344(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/background.1d5820706f10ac07.avif";

},
12787(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewFilter: () => (ViewFilter)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _doc_mdx__rspack_import_4 = __webpack_require__(78466);
/* import */ var _Filter_module_css__rspack_import_5 = __webpack_require__(44708);
/* import */ var _FilterResult__rspack_import_6 = __webpack_require__(27895);
/* import */ var _functions__rspack_import_7 = __webpack_require__(90794);
/* import */ var _VertexShaderCodeEditor__rspack_import_8 = __webpack_require__(85515);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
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









var $ = _tolokoban_ui__rspack_import_2.Theme.classNames;
function ViewFilter() {
    var library = (0,_functions__rspack_import_7.useGlslFunctions)();
    var functions = react__rspack_import_3.useMemo(function() {
        var code = {};
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = Object.keys(library)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var key = _step.value;
                code = _object_spread({}, code, library[key]());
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
        return Object.values(code).join("\n");
    }, [
        library
    ]);
    var _useLocalStorageState = _sliced_to_array((0,_tolokoban_ui__rspack_import_2.useLocalStorageState)(DEFAULT_FRAGMENT_SHADER, "Filter/FragmentShader"), 2), fragShaderCode = _useLocalStorageState[0], setFragShaderCode = _useLocalStorageState[1];
    console.log(functions);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewStrip, {
        className: _Filter_module_css__rspack_import_5["default"].filter,
        template: "11",
        orientation: "row",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewTabs, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewTab, {
                        label: "Fragment Shader",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                            fullsize: true,
                            overflow: "auto",
                            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_VertexShaderCodeEditor__rspack_import_8.ViewVertexShaderCodeEditor, {
                                code: fragShaderCode,
                                onChange: setFragShaderCode
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                                lineNumber: 56,
                                columnNumber: 7
                            }, this)
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                            lineNumber: 55,
                            columnNumber: 6
                        }, this)
                    }, "shader", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                        lineNumber: 54,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewTab, {
                        label: "Extra functions",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                            fullsize: true,
                            overflow: "auto",
                            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_VertexShaderCodeEditor__rspack_import_8.ViewVertexShaderCodeEditor, {
                                code: functions,
                                disabled: true
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                                lineNumber: 64,
                                columnNumber: 7
                            }, this)
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                            lineNumber: 63,
                            columnNumber: 6
                        }, this)
                    }, "functions", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                        lineNumber: 62,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewTab, {
                        label: "Documentation",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                            fullsize: true,
                            overflow: "auto",
                            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_doc_mdx__rspack_import_4["default"], {}, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                                lineNumber: 69,
                                columnNumber: 7
                            }, this)
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                            lineNumber: 68,
                            columnNumber: 6
                        }, this)
                    }, "doc", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                        lineNumber: 67,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                lineNumber: 53,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_FilterResult__rspack_import_6.ViewFilterResult, {
                fragmentShader: fragShaderCode,
                functions: functions
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
                lineNumber: 73,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/Filter.tsx",
        lineNumber: 52,
        columnNumber: 3
    }, this);
}
var DEFAULT_FRAGMENT_SHADER = (0,_tolokoban_tgd__rspack_import_1.tgdCodeStringify)([
    "vec2 polar = uv2polar(varUV);",
    "polar.y += polar.x * cos(uniTime);",
    "vec2 uv = polar2uv(polar);",
    "vec4 color = texture(uniTexture, uv);",
    "FragColor = vec4(",
    [
        "shiftHue(color.rgb, polar.y + uniTime),",
        "1.0"
    ],
    ");"
]);
var DEFAULT_FUNCTIONS = (0,_tolokoban_tgd__rspack_import_1.tgdCodeStringify)([
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeConstants)("PI", "TAU", "E"),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_random)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_shiftHue)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_polar2uv)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_polar2xy)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_uv2polar)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_xy2polar)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_uv2xy)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_xy2uv)(),
    (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_luminance)(),
    "\nfloat dot2( in vec2 v ) { return dot(v,v); }\n"
]);


},
67876(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewFilterResult: () => (ViewFilterResult)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var _tolokoban_tgd__rspack_import_3 = __webpack_require__(47578);
/* import */ var _manager__rspack_import_4 = __webpack_require__(1544);
/* import */ var _FilterResult_module_css__rspack_import_5 = __webpack_require__(63291);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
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






var $ = _tolokoban_ui__rspack_import_2.Theme.classNames;
function ViewFilterResult(props) {
    var _this = this;
    var ref = react__rspack_import_1.useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_1.useState(null), 2), error = _React_useState[0], setError = _React_useState[1];
    var refManager = react__rspack_import_1.useRef(null);
    var _React_useState1 = _sliced_to_array(react__rspack_import_1.useState(0.5), 2), uniEffectStrength = _React_useState1[0], setUniEffectStrength = _React_useState1[1];
    var handleMount = function handleMount(canvas) {
        if (!canvas) return;
        if (!refManager.current) {
            refManager.current = new _manager__rspack_import_4.FilterManager(canvas, setError);
        }
        refManager.current.setCode(props.fragmentShader, props.functions);
    };
    var handleToggleFullscreen = function handleToggleFullscreen() {
        var div = ref.current;
        if (!div) return;
        (0,_tolokoban_tgd__rspack_import_3.tgdFullscreenToggle)(div);
    };
    react__rspack_import_1.useEffect(function() {
        var manager = refManager.current;
        if (!manager) return;
        manager.setCode(props.fragmentShader, props.functions);
    }, [
        props.fragmentShader,
        props.functions
    ]);
    react__rspack_import_1.useEffect(function() {
        var manager = refManager.current;
        if (!manager) return;
        manager.uniEffectStrength = uniEffectStrength;
    }, [
        uniEffectStrength
    ]);
    react__rspack_import_1.useEffect(function() {
        return function() {
            var _refManager_current;
            (_refManager_current = refManager.current) === null || _refManager_current === void 0 ? void 0 : _refManager_current.destroy();
        };
    }, []);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", _object_spread_props(_object_spread({
        ref: ref,
        className: $.join(props.className, _FilterResult_module_css__rspack_import_5["default"].filterresult)
    }, props), {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                color: "primary-5",
                height: "2em",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "M",
                fullwidth: true,
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "Filter output"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                        lineNumber: 76,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.IconFullscreen, {
                        onClick: handleToggleFullscreen
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                        lineNumber: 77,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                lineNumber: 67,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("canvas", {
                ref: handleMount
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                lineNumber: 79,
                columnNumber: 4
            }, this),
            error && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("pre", {
                children: error.split("\n").map(function(line, index) {
                    if (line.startsWith("#####")) return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: _FilterResult_module_css__rspack_import_5["default"].error,
                        children: [
                            line,
                            "\n"
                        ]
                    }, index, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, _this);
                    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: line
                    }, index, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                        lineNumber: 90,
                        columnNumber: 14
                    }, _this);
                })
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                lineNumber: 81,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                min: 0,
                max: 1,
                step: 0.01,
                value: uniEffectStrength,
                onChange: setUniEffectStrength
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
                lineNumber: 94,
                columnNumber: 4
            }, this)
        ]
    }), void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/FilterResult/FilterResult.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, this);
}


},
27895(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewFilterResult: () => (/* reexport safe */ _FilterResult__rspack_import_0.ViewFilterResult)
});
/* import */ var _FilterResult__rspack_import_0 = __webpack_require__(67876);



},
1544(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  FilterManager: () => (FilterManager)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _background_avif__rspack_import_1 = __webpack_require__(14344);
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
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
}


var FilterManager = /*#__PURE__*/ function() {
    "use strict";
    function FilterManager(canvas, onError) {
        _class_call_check(this, FilterManager);
        _define_property(this, "onError", void 0);
        _define_property(this, "destroy", void 0);
        _define_property(this, "uniEffectStrength", void 0);
        _define_property(this, "context", void 0);
        _define_property(this, "texture", void 0);
        _define_property(this, "filter", void 0);
        this.onError = onError;
        this.uniEffectStrength = 0;
        this.filter = null;
        var context = new _tolokoban_tgd__rspack_import_0.TgdContext(canvas);
        this.context = context;
        var texture = new _tolokoban_tgd__rspack_import_0.TgdTexture2D(context).loadBitmap(_background_avif__rspack_import_1).setParams({
            wrapR: "MIRRORED_REPEAT",
            wrapS: "MIRRORED_REPEAT",
            wrapT: "MIRRORED_REPEAT"
        });
        this.texture = texture;
        this.destroy = function() {
            texture.delete();
            context.delete();
        };
    }
    _create_class(FilterManager, [
        {
            key: "setCode",
            value: function setCode(code) {
                var _this = this;
                var functions = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
                try {
                    var _this1 = this, context = _this1.context, texture = _this1.texture;
                    var filter = new _tolokoban_tgd__rspack_import_0.TgdPainterFilter(context, {
                        texture: texture,
                        filters: [
                            new _tolokoban_tgd__rspack_import_0.TgdFilter({
                                fragmentShaderCode: code,
                                extraFunctions: functions,
                                uniforms: {
                                    uniTime: "float",
                                    uniEffectStrength: "float",
                                    uniAspectRatio: "float",
                                    uniAspectRatioInverse: "float",
                                    uniModelViewMatrix: "mat4",
                                    uniProjectionMatrix: "mat4"
                                },
                                setUniforms: function setUniforms(param) {
                                    var program = param.program, time = param.time;
                                    program.uniform1f("uniTime", time);
                                    program.uniform1f("uniEffectStrength", _this.uniEffectStrength);
                                    program.uniform1f("uniAspectRatio", context.width / context.height);
                                    program.uniform1f("uniAspectRatioInverse", context.height / context.width);
                                    program.uniformMatrix4fv("uniModelViewMatrix", context.camera.matrixModelView);
                                    program.uniformMatrix4fv("uniProjectionMatrix", context.camera.matrixProjection);
                                }
                            })
                        ]
                    });
                    if (this.filter) {
                        this.context.remove(this.filter);
                    }
                    this.filter = filter;
                    context.add(filter);
                    context.play();
                    this.onError(null);
                } catch (ex) {
                    this.onError(_instanceof(ex, Error) ? ex.message : JSON.stringify(ex));
                }
            }
        }
    ]);
    return FilterManager;
}();


},
8444(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewVertexShaderCodeEditor: () => (ViewVertexShaderCodeEditor)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var _components_code_editor__rspack_import_3 = __webpack_require__(90597);
/* import */ var _VertexShaderCodeEditor_module_css__rspack_import_4 = __webpack_require__(22339);





var $ = _tolokoban_ui__rspack_import_2.Theme.classNames;
function ViewVertexShaderCodeEditor(props) {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_code_editor__rspack_import_3["default"], {
        className: $.join(props.className, _VertexShaderCodeEditor_module_css__rspack_import_4["default"].vertexshadercodeeditor),
        language: "glsl",
        value: props.code,
        onChange: function onChange(code) {
            var _props_onChange;
            return (_props_onChange = props.onChange) === null || _props_onChange === void 0 ? void 0 : _props_onChange.call(props, code);
        },
        disabled: props.disabled
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/VertexShaderCodeEditor/VertexShaderCodeEditor.tsx",
        lineNumber: 20,
        columnNumber: 3
    }, this);
}


},
85515(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewVertexShaderCodeEditor: () => (/* reexport safe */ _VertexShaderCodeEditor__rspack_import_0.ViewVertexShaderCodeEditor)
});
/* import */ var _VertexShaderCodeEditor__rspack_import_0 = __webpack_require__(8444);



},
90794(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  useGlslFunctions: () => (useGlslFunctions)
});
/* import */ var react__rspack_import_0 = __webpack_require__(96540);
/* import */ var react__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_0);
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

function useGlslFunctions() {
    var _React_useState = _sliced_to_array(react__rspack_import_0_default().useState({}), 2), functions = _React_useState[0], setFunctions = _React_useState[1];
    react__rspack_import_0_default().useEffect(function() {
        Promise.resolve(/* import() */).then(__webpack_require__.bind(__webpack_require__, 47578)).then(function(module) {
            var result = {};
            var prefix = "tgdCodeFunction_";
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = Object.keys(module)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var key = _step.value;
                    if (key.startsWith(prefix)) {
                        result[key.slice(prefix.length)] = module[key];
                    }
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
            setFunctions(result);
        });
    }, []);
    return functions;
}


},
95707(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewFilter: () => (/* reexport safe */ _Filter__rspack_import_0.ViewFilter)
});
/* import */ var _Filter__rspack_import_0 = __webpack_require__(12787);



},
98678(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (PageViewGLTF)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var ___rspack_import_1 = __webpack_require__(95707);


function PageViewGLTF() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(___rspack_import_1.ViewFilter, {}, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/page.tsx",
        lineNumber: 4,
        columnNumber: 9
    }, this);
}


},
36972(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (CodeEditorView)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var react_simple_code_editor__rspack_import_2 = __webpack_require__(26069);
/* import */ var react_simple_code_editor__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(react_simple_code_editor__rspack_import_2);
/* import */ var prismjs__rspack_import_3 = __webpack_require__(28848);
/* import */ var prismjs__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(prismjs__rspack_import_3);
/* import */ var _grammar__rspack_import_4 = __webpack_require__(38743);
/* import */ var _code_editor_view_css__rspack_import_5 = __webpack_require__(23579);






var VOID_FUNC = function VOID_FUNC() {};
function CodeEditorView(props) {
    var _props_onChange;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: getClassNames(props),
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)((react_simple_code_editor__rspack_import_2_default()), {
            disabled: props.disabled,
            value: props.value,
            onValueChange: (_props_onChange = props.onChange) !== null && _props_onChange !== void 0 ? _props_onChange : VOID_FUNC,
            highlight: function highlight(code) {
                return prismjs__rspack_import_3_default().highlight(code, (0,_grammar__rspack_import_4.getGrammarForLanguage)(props.language), props.language);
            }
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/code-editor/code-editor-view.tsx",
            lineNumber: 22,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/code-editor/code-editor-view.tsx",
        lineNumber: 21,
        columnNumber: 3
    }, this);
}
function getClassNames(props) {
    var classNames = [
        "custom",
        "view-CodeEditorView"
    ];
    if (typeof props.className === "string") {
        classNames.push(props.className);
    }
    return classNames.join(" ");
}


},
19426(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getGrammarForLanguage: () => (getGrammarForLanguage)
});
function getGrammarForLanguage(language) {
    return GLSL;
}
var TYPES = [
    "bvec2",
    "bvec3",
    "bvec4",
    "dmat2",
    "dmat2x2",
    "dmat2x3",
    "dmat2x4",
    "dmat3",
    "dmat3x2",
    "dmat3x3",
    "dmat3x4",
    "dmat4",
    "dmat4x2",
    "dmat4x3",
    "dmat4x4",
    "dvec2",
    "dvec3",
    "dvec4",
    "float",
    "fvec2",
    "fvec3",
    "fvec4",
    "isampler1D",
    "isampler1DArray",
    "isampler2D",
    "isampler2DArray",
    "isampler2DMS",
    "isampler2DMSArray",
    "isampler2DRect",
    "isampler3D",
    "isamplerBuffer",
    "isamplerCube",
    "isamplerCubeArray",
    "ivec2",
    "ivec3",
    "ivec4",
    "mat2",
    "mat2x2",
    "mat2x3",
    "mat2x4",
    "mat3",
    "mat3x2",
    "mat3x3",
    "mat3x4",
    "mat4",
    "mat4x2",
    "mat4x3",
    "mat4x4",
    "sample",
    "sampler1D",
    "sampler1DArray",
    "sampler1DArrayShadow",
    "sampler1DShadow",
    "sampler2D",
    "sampler2DArray",
    "sampler2DArrayShadow",
    "sampler2DMS",
    "sampler2DMSArray",
    "sampler2DRect",
    "sampler2DRectShadow",
    "sampler2DShadow",
    "sampler3D",
    "samplerBuffer",
    "samplerCube",
    "samplerCubeArray",
    "samplerCubeArrayShadow",
    "samplerCubeShadow",
    "usampler1D",
    "usampler1DArray",
    "usampler2D",
    "usampler2DArray",
    "usampler2DMS",
    "usampler2DMSArray",
    "usampler2DRect",
    "usampler3D",
    "usamplerBuffer",
    "usamplerCube",
    "usamplerCubeArray",
    "uvec2",
    "uvec3",
    "uvec4",
    "vec2",
    "vec3",
    "vec4",
    "void"
];
var KEYWORDS = [
    "centroid",
    "const",
    "discard",
    "else",
    "flat",
    "highp",
    "if",
    "in",
    "inout",
    "invariant",
    "layout",
    "lowp",
    "mediump",
    "noperspective",
    "out",
    "patch",
    "precision",
    "smooth",
    "subroutine",
    "uniform",
    // Reserved for future.
    "active",
    "asm",
    "cast",
    "class",
    "common",
    "enum",
    "extern",
    "external",
    "filter",
    "fixed",
    "goto",
    "half",
    "hvec2",
    "hvec3",
    "hvec4",
    "iimage1D",
    "iimage1DArray",
    "iimage2D",
    "iimage2DArray",
    "iimage3D",
    "iimageBuffer",
    "iimageCube",
    "image1D",
    "image1DArray",
    "image1DArrayShadow",
    "image1DShadow",
    "image2D",
    "image2DArray",
    "image2DArrayShadow",
    "image2DShadow",
    "image3D",
    "imageBuffer",
    "imageCube",
    "inline",
    "input",
    "interface",
    "long",
    "namespace",
    "noinline",
    "output",
    "packed",
    "partition",
    "public",
    "row_major",
    "sampler3DRect",
    "short",
    "sizeof",
    "static",
    "superp",
    "template",
    "this",
    "typedef",
    "uimage1D",
    "uimage1DArray",
    "uimage2D",
    "uimage2DArray",
    "uimage3D",
    "uimageBuffer",
    "uimageCube",
    "union",
    "unsigned",
    "using",
    "volatile"
];
var GLOBALS = [
    "gl_DepthRange",
    "gl_DepthRange.diff",
    "gl_DepthRange.far",
    "gl_DepthRange.near",
    "gl_FragCoord",
    "gl_FragDepth",
    "gl_FrontFacing",
    "gl_InstanceID",
    "gl_PointCoord",
    "gl_PointSize",
    "gl_Position",
    "gl_VertexID"
];
var FUNCTIONS = [
    "abs",
    "acos",
    "acosh",
    "all",
    "any",
    "asin",
    "asinh",
    "atan",
    "atanh",
    "ceil",
    "clamp",
    "cos",
    "cosh",
    "cross",
    "degrees",
    "determinant",
    "dFdx",
    "dFdy",
    "distance",
    "dot",
    "equal",
    "exp",
    "exp2",
    "faceforward",
    "floatBitsToInt",
    "floatBitsToUint",
    "floor",
    "fract",
    "fwidth",
    "greaterThan",
    "greaterThanEqual",
    "intBitsToFloat",
    "inverse",
    "inversesqrt",
    "isinf",
    "isnan",
    "length",
    "lessThan",
    "lessThanEqual",
    "log",
    "log2",
    "matrixCompMult",
    "max",
    "min",
    "mix",
    "mod",
    "modf",
    "normalize",
    "not",
    "notEqual",
    "outerProduct",
    "packHalf2x16",
    "packSnorm2x16",
    "packUnorm2x16",
    "pow",
    "radians",
    "reflect",
    "refract",
    "round",
    "roundEven",
    "sign",
    "sin",
    "sinh",
    "smoothstep",
    "sqrt",
    "step",
    "tan",
    "tanh",
    "texelFetch",
    "texelFetchOffset",
    "texture",
    "textureGrad",
    "textureGradOffset",
    "textureLod",
    "textureLodOffset",
    "textureOffset",
    "textureProj",
    "textureProjGrad",
    "textureProjGradOffset",
    "textureProjLod",
    "textureProjLodOffset",
    "textureProjOffset",
    "textureSize",
    "transpose",
    "trunc",
    "uintBitsToFloat",
    "unpackHalf2x16",
    "unpackSnorm2x16",
    "unpackUnorm2x16"
];
var GLSL = {
    comment: [
        {
            pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/g,
            lookbehind: true,
            greedy: true
        },
        {
            pattern: /"(^|[^\\:])\/\/.*"/g,
            lookbehind: true,
            greedy: true
        }
    ],
    number: {
        pattern: /(^|[^\w$])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?|\d+(?:_\d+)*n|(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?)(?![\w$])/,
        lookbehind: true
    },
    type: makeIdentifiersRX(TYPES),
    keyword: makeIdentifiersRX(KEYWORDS),
    global: makeIdentifiersRX(GLOBALS),
    function: makeIdentifiersRX(FUNCTIONS)
};
function makeIdentifiersRX(words) {
    return new RegExp("(?:[^a-zA-Z0-9_])(".concat(words.join("|"), ")(?=[^a-zA-Z0-9_])"));
}


},
38743(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getGrammarForLanguage: () => (/* reexport safe */ _grammar__rspack_import_0.getGrammarForLanguage)
});
/* import */ var _grammar__rspack_import_0 = __webpack_require__(19426);



},
90597(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport safe */ _code_editor_view__rspack_import_0["default"])
});
/* import */ var _code_editor_view__rspack_import_0 = __webpack_require__(36972);



},
78466(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_1 = __webpack_require__(28453);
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
        h2: "h2",
        li: "li",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_1.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Available uniforms"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                lineNumber: 1,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "uniTime"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 3,
                                columnNumber: 3
                            }, this),
                            ": current time in seconds."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 3,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "uniEffectStrength"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 4,
                                columnNumber: 3
                            }, this),
                            ": float between 0.0 and 1.0, controlled by the slider."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 4,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "uniAspectRatio"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 5,
                                columnNumber: 3
                            }, this),
                            ": Aspect ratio (width / height)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 5,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "uniAspectRatioInverse"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 6,
                                columnNumber: 3
                            }, this),
                            ": Inverse aspect ratio (height / width)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 6,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Useful resources for fragment shaders:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "GLSL ES 3.1: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://docs.gl/sl4/trunc",
                                children: "https://docs.gl/sl4/trunc"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 10,
                                columnNumber: 16
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 10,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Shadertoy: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://www.shadertoy.com/",
                                children: "https://www.shadertoy.com/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 11,
                                columnNumber: 14
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 11,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Inigo Quilez website: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://iquilezles.org/articles/",
                                children: "https://iquilezles.org/articles/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 12,
                                columnNumber: 25
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 12,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "2D signed distance functions:\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://iquilezles.org/articles/distfunctions2d/",
                                children: "https://iquilezles.org/articles/distfunctions2d/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 14,
                                columnNumber: 3
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 13,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Color palette article: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://iquilezles.org/articles/palettes/",
                                children: "https://iquilezles.org/articles/palettes/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 15,
                                columnNumber: 26
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Color palette webapp: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "http://dev.thi.ng/gradients/",
                                children: "http://dev.thi.ng/gradients/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 16,
                                columnNumber: 25
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Graphtoy: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://graphtoy.com/",
                                children: "https://graphtoy.com/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 17,
                                columnNumber: 13
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The Book of Shaders: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://thebookofshaders.com/",
                                children: "https://thebookofshaders.com/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 18,
                                columnNumber: 24
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Shadertoy Unofficial: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "https://shadertoyunofficial.wordpress.com/",
                                children: "https://shadertoyunofficial.wordpress.com/"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                                lineNumber: 19,
                                columnNumber: 25
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_1.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/tools/filter/_/doc.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfdG9vbHNfZmlsdGVyX3BhZ2VfdHN4LjZkNDM5MGE0M2M4YzU3ZDUuanMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2xva29iYW4udGdkLy4vc3JjL2FwcC90b29scy9maWx0ZXIvXy9GaWx0ZXIubW9kdWxlLmNzcz8yMzZhIiwid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvYXBwL3Rvb2xzL2ZpbHRlci9fL0ZpbHRlclJlc3VsdC9GaWx0ZXJSZXN1bHQubW9kdWxlLmNzcz8xZWU2Iiwid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvYXBwL3Rvb2xzL2ZpbHRlci9fL1ZlcnRleFNoYWRlckNvZGVFZGl0b3IvVmVydGV4U2hhZGVyQ29kZUVkaXRvci5tb2R1bGUuY3NzPzRhNTYiLCJ3ZWJwYWNrOi8vdG9sb2tvYmFuLnRnZC8uL3NyYy9jb21wb25lbnRzL2NvZGUtZWRpdG9yL2NvZGUtZWRpdG9yLXZpZXcuY3NzPzY0ZWEiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3Rvb2xzL2ZpbHRlci9fL0ZpbHRlci50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3Rvb2xzL2ZpbHRlci9fL0ZpbHRlclJlc3VsdC9GaWx0ZXJSZXN1bHQudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC90b29scy9maWx0ZXIvXy9GaWx0ZXJSZXN1bHQvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3Rvb2xzL2ZpbHRlci9fL0ZpbHRlclJlc3VsdC9tYW5hZ2VyLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC90b29scy9maWx0ZXIvXy9WZXJ0ZXhTaGFkZXJDb2RlRWRpdG9yL1ZlcnRleFNoYWRlckNvZGVFZGl0b3IudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC90b29scy9maWx0ZXIvXy9WZXJ0ZXhTaGFkZXJDb2RlRWRpdG9yL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC90b29scy9maWx0ZXIvXy9mdW5jdGlvbnMudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL3Rvb2xzL2ZpbHRlci9fL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC90b29scy9maWx0ZXIvcGFnZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9jb2RlLWVkaXRvci9jb2RlLWVkaXRvci12aWV3LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2NvZGUtZWRpdG9yL2dyYW1tYXIvZ3JhbW1hci50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2NvZGUtZWRpdG9yL2dyYW1tYXIvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9jb2RlLWVkaXRvci9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvdG9vbHMvZmlsdGVyL18vZG9jLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZmlsdGVyXCI6XCJzcmMtYXBwLXRvb2xzLWZpbHRlci1fLUZpbHRlci1tb2R1bGVfZmlsdGVyX0E5MGZYWVwifTsiLCIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZmlsdGVycmVzdWx0XCI6XCJzcmMtYXBwLXRvb2xzLWZpbHRlci1fLUZpbHRlclJlc3VsdC1GaWx0ZXJSZXN1bHQtbW9kdWxlX2ZpbHRlcnJlc3VsdF9reWw1NVNcIixcImVycm9yXCI6XCJzcmMtYXBwLXRvb2xzLWZpbHRlci1fLUZpbHRlclJlc3VsdC1GaWx0ZXJSZXN1bHQtbW9kdWxlX2Vycm9yX3A2MEVma1wifTsiLCIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1widmVydGV4c2hhZGVyY29kZWVkaXRvclwiOlwic3JjLWFwcC10b29scy1maWx0ZXItXy1WZXJ0ZXhTaGFkZXJDb2RlRWRpdG9yLVZlcnRleFNoYWRlckNvZGVFZGl0b3ItbW9kdWxlX3ZlcnRleHNoYWRlcmNvZGVlZGl0b3JfeW90WVpMXCJ9OyIsIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQge307IiwiaW1wb3J0IHtcblx0dHlwZSBUZ2RDb2RlRnVuY3Rpb25zLFxuXHR0Z2RDb2RlQ29uc3RhbnRzLFxuXHR0Z2RDb2RlRnVuY3Rpb25fbHVtaW5hbmNlLFxuXHR0Z2RDb2RlRnVuY3Rpb25fcG9sYXIydXYsXG5cdHRnZENvZGVGdW5jdGlvbl9wb2xhcjJ4eSxcblx0dGdkQ29kZUZ1bmN0aW9uX3JhbmRvbSxcblx0dGdkQ29kZUZ1bmN0aW9uX3NoaWZ0SHVlLFxuXHR0Z2RDb2RlRnVuY3Rpb25fdXYycG9sYXIsXG5cdHRnZENvZGVGdW5jdGlvbl91djJ4eSxcblx0dGdkQ29kZUZ1bmN0aW9uX3h5MnBvbGFyLFxuXHR0Z2RDb2RlRnVuY3Rpb25feHkydXYsXG5cdHRnZENvZGVTdHJpbmdpZnksXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQge1xuXHRUaGVtZSxcblx0dXNlTG9jYWxTdG9yYWdlU3RhdGUsXG5cdFZpZXdQYW5lbCxcblx0Vmlld1N0cmlwLFxuXHRWaWV3VGFiLFxuXHRWaWV3VGFicyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdWlcIjtcbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IERvYyBmcm9tIFwiLi9kb2MubWR4XCI7XG5pbXBvcnQgU3R5bGVzIGZyb20gXCIuL0ZpbHRlci5tb2R1bGUuY3NzXCI7XG5pbXBvcnQgeyBWaWV3RmlsdGVyUmVzdWx0IH0gZnJvbSBcIi4vRmlsdGVyUmVzdWx0XCI7XG5pbXBvcnQgeyB1c2VHbHNsRnVuY3Rpb25zIH0gZnJvbSBcIi4vZnVuY3Rpb25zXCI7XG5pbXBvcnQgeyBWaWV3VmVydGV4U2hhZGVyQ29kZUVkaXRvciB9IGZyb20gXCIuL1ZlcnRleFNoYWRlckNvZGVFZGl0b3JcIjtcblxuY29uc3QgJCA9IFRoZW1lLmNsYXNzTmFtZXM7XG5cbmV4cG9ydCBmdW5jdGlvbiBWaWV3RmlsdGVyKCkge1xuXHRjb25zdCBsaWJyYXJ5ID0gdXNlR2xzbEZ1bmN0aW9ucygpO1xuXHRjb25zdCBmdW5jdGlvbnMgPSBSZWFjdC51c2VNZW1vKCgpID0+IHtcblx0XHRsZXQgY29kZTogVGdkQ29kZUZ1bmN0aW9ucyA9IHt9O1xuXHRcdGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGxpYnJhcnkpKSB7XG5cdFx0XHRjb2RlID0ge1xuXHRcdFx0XHQuLi5jb2RlLFxuXHRcdFx0XHQuLi5saWJyYXJ5W2tleV0oKSxcblx0XHRcdH07XG5cdFx0fVxuXHRcdHJldHVybiBPYmplY3QudmFsdWVzKGNvZGUpLmpvaW4oXCJcXG5cIik7XG5cdH0sIFtsaWJyYXJ5XSk7XG5cdGNvbnN0IFtmcmFnU2hhZGVyQ29kZSwgc2V0RnJhZ1NoYWRlckNvZGVdID0gdXNlTG9jYWxTdG9yYWdlU3RhdGUoXG5cdFx0REVGQVVMVF9GUkFHTUVOVF9TSEFERVIsXG5cdFx0XCJGaWx0ZXIvRnJhZ21lbnRTaGFkZXJcIixcblx0KTtcblx0Y29uc29sZS5sb2coZnVuY3Rpb25zKTtcblxuXHRyZXR1cm4gKFxuXHRcdDxWaWV3U3RyaXAgY2xhc3NOYW1lPXtTdHlsZXMuZmlsdGVyfSB0ZW1wbGF0ZT1cIjExXCIgb3JpZW50YXRpb249XCJyb3dcIj5cblx0XHRcdDxWaWV3VGFicz5cblx0XHRcdFx0PFZpZXdUYWIgbGFiZWw9XCJGcmFnbWVudCBTaGFkZXJcIiBrZXk9XCJzaGFkZXJcIj5cblx0XHRcdFx0XHQ8Vmlld1BhbmVsIGZ1bGxzaXplIG92ZXJmbG93PVwiYXV0b1wiPlxuXHRcdFx0XHRcdFx0PFZpZXdWZXJ0ZXhTaGFkZXJDb2RlRWRpdG9yXG5cdFx0XHRcdFx0XHRcdGNvZGU9e2ZyYWdTaGFkZXJDb2RlfVxuXHRcdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0RnJhZ1NoYWRlckNvZGV9XG5cdFx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0XHQ8L1ZpZXdUYWI+XG5cdFx0XHRcdDxWaWV3VGFiIGxhYmVsPVwiRXh0cmEgZnVuY3Rpb25zXCIga2V5PVwiZnVuY3Rpb25zXCI+XG5cdFx0XHRcdFx0PFZpZXdQYW5lbCBmdWxsc2l6ZSBvdmVyZmxvdz1cImF1dG9cIj5cblx0XHRcdFx0XHRcdDxWaWV3VmVydGV4U2hhZGVyQ29kZUVkaXRvciBjb2RlPXtmdW5jdGlvbnN9IGRpc2FibGVkPXt0cnVlfSAvPlxuXHRcdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0XHQ8L1ZpZXdUYWI+XG5cdFx0XHRcdDxWaWV3VGFiIGxhYmVsPVwiRG9jdW1lbnRhdGlvblwiIGtleT1cImRvY1wiPlxuXHRcdFx0XHRcdDxWaWV3UGFuZWwgZnVsbHNpemUgb3ZlcmZsb3c9XCJhdXRvXCI+XG5cdFx0XHRcdFx0XHQ8RG9jIC8+XG5cdFx0XHRcdFx0PC9WaWV3UGFuZWw+XG5cdFx0XHRcdDwvVmlld1RhYj5cblx0XHRcdDwvVmlld1RhYnM+XG5cdFx0XHQ8Vmlld0ZpbHRlclJlc3VsdCBmcmFnbWVudFNoYWRlcj17ZnJhZ1NoYWRlckNvZGV9IGZ1bmN0aW9ucz17ZnVuY3Rpb25zfSAvPlxuXHRcdDwvVmlld1N0cmlwPlxuXHQpO1xufVxuXG5jb25zdCBERUZBVUxUX0ZSQUdNRU5UX1NIQURFUiA9IHRnZENvZGVTdHJpbmdpZnkoW1xuXHRgdmVjMiBwb2xhciA9IHV2MnBvbGFyKHZhclVWKTtgLFxuXHRgcG9sYXIueSArPSBwb2xhci54ICogY29zKHVuaVRpbWUpO2AsXG5cdGB2ZWMyIHV2ID0gcG9sYXIydXYocG9sYXIpO2AsXG5cdGB2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB1dik7YCxcblx0YEZyYWdDb2xvciA9IHZlYzQoYCxcblx0W2BzaGlmdEh1ZShjb2xvci5yZ2IsIHBvbGFyLnkgKyB1bmlUaW1lKSxgLCBgMS4wYF0sXG5cdGApO2AsXG5dKTtcblxuY29uc3QgREVGQVVMVF9GVU5DVElPTlMgPSB0Z2RDb2RlU3RyaW5naWZ5KFtcblx0dGdkQ29kZUNvbnN0YW50cyhcIlBJXCIsIFwiVEFVXCIsIFwiRVwiKSxcblx0dGdkQ29kZUZ1bmN0aW9uX3JhbmRvbSgpLFxuXHR0Z2RDb2RlRnVuY3Rpb25fc2hpZnRIdWUoKSxcblx0dGdkQ29kZUZ1bmN0aW9uX3BvbGFyMnV2KCksXG5cdHRnZENvZGVGdW5jdGlvbl9wb2xhcjJ4eSgpLFxuXHR0Z2RDb2RlRnVuY3Rpb25fdXYycG9sYXIoKSxcblx0dGdkQ29kZUZ1bmN0aW9uX3h5MnBvbGFyKCksXG5cdHRnZENvZGVGdW5jdGlvbl91djJ4eSgpLFxuXHR0Z2RDb2RlRnVuY3Rpb25feHkydXYoKSxcblx0dGdkQ29kZUZ1bmN0aW9uX2x1bWluYW5jZSgpLFxuXHRgXG5mbG9hdCBkb3QyKCBpbiB2ZWMyIHYgKSB7IHJldHVybiBkb3Qodix2KTsgfVxuYCxcbl0pO1xuIiwiaW1wb3J0ICogYXMgUmVhY3QgZnJvbSBcInJlYWN0XCI7XG5cbmltcG9ydCB7XG5cdFRoZW1lLFxuXHR0eXBlIENvbW1vblByb3BzLFxuXHRWaWV3UGFuZWwsXG5cdFZpZXdTbGlkZXIsXG5cdEljb25GdWxsc2NyZWVuLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiO1xuaW1wb3J0IHsgdGdkRnVsbHNjcmVlblRvZ2dsZSB9IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgeyBGaWx0ZXJNYW5hZ2VyIH0gZnJvbSBcIi4vbWFuYWdlclwiO1xuXG5pbXBvcnQgU3R5bGVzIGZyb20gXCIuL0ZpbHRlclJlc3VsdC5tb2R1bGUuY3NzXCI7XG5cbmNvbnN0ICQgPSBUaGVtZS5jbGFzc05hbWVzO1xuXG5leHBvcnQgdHlwZSBWaWV3RmlsdGVyUmVzdWx0UHJvcHMgPSBDb21tb25Qcm9wcyAmIHtcblx0Y2xhc3NOYW1lPzogc3RyaW5nO1xuXHRmcmFnbWVudFNoYWRlcjogc3RyaW5nO1xuXHRmdW5jdGlvbnM6IHN0cmluZztcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBWaWV3RmlsdGVyUmVzdWx0KHByb3BzOiBWaWV3RmlsdGVyUmVzdWx0UHJvcHMpIHtcblx0Y29uc3QgcmVmID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbCk7XG5cdGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gUmVhY3QudXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XG5cdGNvbnN0IHJlZk1hbmFnZXIgPSBSZWFjdC51c2VSZWY8RmlsdGVyTWFuYWdlciB8IG51bGw+KG51bGwpO1xuXHRjb25zdCBbdW5pRWZmZWN0U3RyZW5ndGgsIHNldFVuaUVmZmVjdFN0cmVuZ3RoXSA9IFJlYWN0LnVzZVN0YXRlKDAuNSk7XG5cdGNvbnN0IGhhbmRsZU1vdW50ID0gKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsKSA9PiB7XG5cdFx0aWYgKCFjYW52YXMpIHJldHVybjtcblxuXHRcdGlmICghcmVmTWFuYWdlci5jdXJyZW50KSB7XG5cdFx0XHRyZWZNYW5hZ2VyLmN1cnJlbnQgPSBuZXcgRmlsdGVyTWFuYWdlcihjYW52YXMsIHNldEVycm9yKTtcblx0XHR9XG5cdFx0cmVmTWFuYWdlci5jdXJyZW50LnNldENvZGUocHJvcHMuZnJhZ21lbnRTaGFkZXIsIHByb3BzLmZ1bmN0aW9ucyk7XG5cdH07XG5cdGNvbnN0IGhhbmRsZVRvZ2dsZUZ1bGxzY3JlZW4gPSAoKSA9PiB7XG5cdFx0Y29uc3QgZGl2ID0gcmVmLmN1cnJlbnQ7XG5cdFx0aWYgKCFkaXYpIHJldHVybjtcblxuXHRcdHRnZEZ1bGxzY3JlZW5Ub2dnbGUoZGl2KTtcblx0fTtcblx0UmVhY3QudXNlRWZmZWN0KCgpID0+IHtcblx0XHRjb25zdCBtYW5hZ2VyID0gcmVmTWFuYWdlci5jdXJyZW50O1xuXHRcdGlmICghbWFuYWdlcikgcmV0dXJuO1xuXG5cdFx0bWFuYWdlci5zZXRDb2RlKHByb3BzLmZyYWdtZW50U2hhZGVyLCBwcm9wcy5mdW5jdGlvbnMpO1xuXHR9LCBbcHJvcHMuZnJhZ21lbnRTaGFkZXIsIHByb3BzLmZ1bmN0aW9uc10pO1xuXHRSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuXHRcdGNvbnN0IG1hbmFnZXIgPSByZWZNYW5hZ2VyLmN1cnJlbnQ7XG5cdFx0aWYgKCFtYW5hZ2VyKSByZXR1cm47XG5cblx0XHRtYW5hZ2VyLnVuaUVmZmVjdFN0cmVuZ3RoID0gdW5pRWZmZWN0U3RyZW5ndGg7XG5cdH0sIFt1bmlFZmZlY3RTdHJlbmd0aF0pO1xuXHRSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuXHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRyZWZNYW5hZ2VyLmN1cnJlbnQ/LmRlc3Ryb3koKTtcblx0XHR9O1xuXHR9LCBbXSk7XG5cblx0cmV0dXJuIChcblx0XHQ8ZGl2XG5cdFx0XHRyZWY9e3JlZn1cblx0XHRcdGNsYXNzTmFtZT17JC5qb2luKHByb3BzLmNsYXNzTmFtZSwgU3R5bGVzLmZpbHRlcnJlc3VsdCl9XG5cdFx0XHR7Li4ucHJvcHN9XG5cdFx0PlxuXHRcdFx0PFZpZXdQYW5lbFxuXHRcdFx0XHRjb2xvcj1cInByaW1hcnktNVwiXG5cdFx0XHRcdGhlaWdodD1cIjJlbVwiXG5cdFx0XHRcdGRpc3BsYXk9XCJmbGV4XCJcblx0XHRcdFx0anVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1iZXR3ZWVuXCJcblx0XHRcdFx0YWxpZ25JdGVtcz1cImNlbnRlclwiXG5cdFx0XHRcdHBhZGRpbmc9XCJNXCJcblx0XHRcdFx0ZnVsbHdpZHRoXG5cdFx0XHQ+XG5cdFx0XHRcdDxkaXY+RmlsdGVyIG91dHB1dDwvZGl2PlxuXHRcdFx0XHQ8SWNvbkZ1bGxzY3JlZW4gb25DbGljaz17aGFuZGxlVG9nZ2xlRnVsbHNjcmVlbn0gLz5cblx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0PGNhbnZhcyByZWY9e2hhbmRsZU1vdW50fT48L2NhbnZhcz5cblx0XHRcdHtlcnJvciAmJiAoXG5cdFx0XHRcdDxwcmU+XG5cdFx0XHRcdFx0e2Vycm9yLnNwbGl0KFwiXFxuXCIpLm1hcCgobGluZSwgaW5kZXgpID0+IHtcblx0XHRcdFx0XHRcdGlmIChsaW5lLnN0YXJ0c1dpdGgoXCIjIyMjI1wiKSlcblx0XHRcdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLmVycm9yfSBrZXk9e2luZGV4fT5cblx0XHRcdFx0XHRcdFx0XHRcdHtsaW5lfVxuXHRcdFx0XHRcdFx0XHRcdFx0e1wiXFxuXCJ9XG5cdFx0XHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gPGRpdiBrZXk9e2luZGV4fT57bGluZX08L2Rpdj47XG5cdFx0XHRcdFx0fSl9XG5cdFx0XHRcdDwvcHJlPlxuXHRcdFx0KX1cblx0XHRcdDxWaWV3U2xpZGVyXG5cdFx0XHRcdG1pbj17MH1cblx0XHRcdFx0bWF4PXsxfVxuXHRcdFx0XHRzdGVwPXswLjAxfVxuXHRcdFx0XHR2YWx1ZT17dW5pRWZmZWN0U3RyZW5ndGh9XG5cdFx0XHRcdG9uQ2hhbmdlPXtzZXRVbmlFZmZlY3RTdHJlbmd0aH1cblx0XHRcdC8+XG5cdFx0PC9kaXY+XG5cdCk7XG59XG4iLCJleHBvcnQgKiBmcm9tIFwiLi9GaWx0ZXJSZXN1bHRcIjtcbiIsImltcG9ydCB7XG5cdFRnZENvbnRleHQsXG5cdFRnZEZpbHRlcixcblx0VGdkUGFpbnRlckZpbHRlcixcblx0VGdkVGV4dHVyZTJELFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IEJhY2tncm91bmRVUkwgZnJvbSBcIi4vYmFja2dyb3VuZC5hdmlmXCI7XG5cbmV4cG9ydCBjbGFzcyBGaWx0ZXJNYW5hZ2VyIHtcblx0cHVibGljIHJlYWRvbmx5IGRlc3Ryb3k6ICgpID0+IHZvaWQ7XG5cdHB1YmxpYyB1bmlFZmZlY3RTdHJlbmd0aCA9IDA7XG5cblx0cHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0O1xuXHRwcml2YXRlIHJlYWRvbmx5IHRleHR1cmU6IFRnZFRleHR1cmUyRDtcblx0cHJpdmF0ZSBmaWx0ZXI6IFRnZFBhaW50ZXJGaWx0ZXIgfCBudWxsID0gbnVsbDtcblxuXHRjb25zdHJ1Y3Rvcihcblx0XHRjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50LFxuXHRcdHByaXZhdGUgcmVhZG9ubHkgb25FcnJvcjogKGVycm9yOiBzdHJpbmcgfCBudWxsKSA9PiB2b2lkLFxuXHQpIHtcblx0XHRjb25zdCBjb250ZXh0ID0gbmV3IFRnZENvbnRleHQoY2FudmFzKTtcblx0XHR0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuXHRcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpXG5cdFx0XHQubG9hZEJpdG1hcChCYWNrZ3JvdW5kVVJMKVxuXHRcdFx0LnNldFBhcmFtcyh7XG5cdFx0XHRcdHdyYXBSOiBcIk1JUlJPUkVEX1JFUEVBVFwiLFxuXHRcdFx0XHR3cmFwUzogXCJNSVJST1JFRF9SRVBFQVRcIixcblx0XHRcdFx0d3JhcFQ6IFwiTUlSUk9SRURfUkVQRUFUXCIsXG5cdFx0XHR9KTtcblx0XHR0aGlzLnRleHR1cmUgPSB0ZXh0dXJlO1xuXHRcdHRoaXMuZGVzdHJveSA9ICgpID0+IHtcblx0XHRcdHRleHR1cmUuZGVsZXRlKCk7XG5cdFx0XHRjb250ZXh0LmRlbGV0ZSgpO1xuXHRcdH07XG5cdH1cblxuXHRzZXRDb2RlKGNvZGU6IHN0cmluZywgZnVuY3Rpb25zID0gXCJcIikge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCB7IGNvbnRleHQsIHRleHR1cmUgfSA9IHRoaXM7XG5cdFx0XHRjb25zdCBmaWx0ZXIgPSBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG5cdFx0XHRcdHRleHR1cmUsXG5cdFx0XHRcdGZpbHRlcnM6IFtcblx0XHRcdFx0XHRuZXcgVGdkRmlsdGVyKHtcblx0XHRcdFx0XHRcdGZyYWdtZW50U2hhZGVyQ29kZTogY29kZSxcblx0XHRcdFx0XHRcdGV4dHJhRnVuY3Rpb25zOiBmdW5jdGlvbnMsXG5cdFx0XHRcdFx0XHR1bmlmb3Jtczoge1xuXHRcdFx0XHRcdFx0XHR1bmlUaW1lOiBcImZsb2F0XCIsXG5cdFx0XHRcdFx0XHRcdHVuaUVmZmVjdFN0cmVuZ3RoOiBcImZsb2F0XCIsXG5cdFx0XHRcdFx0XHRcdHVuaUFzcGVjdFJhdGlvOiBcImZsb2F0XCIsXG5cdFx0XHRcdFx0XHRcdHVuaUFzcGVjdFJhdGlvSW52ZXJzZTogXCJmbG9hdFwiLFxuXHRcdFx0XHRcdFx0XHR1bmlNb2RlbFZpZXdNYXRyaXg6IFwibWF0NFwiLFxuXHRcdFx0XHRcdFx0XHR1bmlQcm9qZWN0aW9uTWF0cml4OiBcIm1hdDRcIixcblx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRzZXRVbmlmb3JtczogKHsgcHJvZ3JhbSwgdGltZSB9KSA9PiB7XG5cdFx0XHRcdFx0XHRcdHByb2dyYW0udW5pZm9ybTFmKFwidW5pVGltZVwiLCB0aW1lKTtcblx0XHRcdFx0XHRcdFx0cHJvZ3JhbS51bmlmb3JtMWYoXCJ1bmlFZmZlY3RTdHJlbmd0aFwiLCB0aGlzLnVuaUVmZmVjdFN0cmVuZ3RoKTtcblx0XHRcdFx0XHRcdFx0cHJvZ3JhbS51bmlmb3JtMWYoXG5cdFx0XHRcdFx0XHRcdFx0XCJ1bmlBc3BlY3RSYXRpb1wiLFxuXHRcdFx0XHRcdFx0XHRcdGNvbnRleHQud2lkdGggLyBjb250ZXh0LmhlaWdodCxcblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdFx0cHJvZ3JhbS51bmlmb3JtMWYoXG5cdFx0XHRcdFx0XHRcdFx0XCJ1bmlBc3BlY3RSYXRpb0ludmVyc2VcIixcblx0XHRcdFx0XHRcdFx0XHRjb250ZXh0LmhlaWdodCAvIGNvbnRleHQud2lkdGgsXG5cdFx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHRcdHByb2dyYW0udW5pZm9ybU1hdHJpeDRmdihcblx0XHRcdFx0XHRcdFx0XHRcInVuaU1vZGVsVmlld01hdHJpeFwiLFxuXHRcdFx0XHRcdFx0XHRcdGNvbnRleHQuY2FtZXJhLm1hdHJpeE1vZGVsVmlldyxcblx0XHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdFx0cHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFxuXHRcdFx0XHRcdFx0XHRcdFwidW5pUHJvamVjdGlvbk1hdHJpeFwiLFxuXHRcdFx0XHRcdFx0XHRcdGNvbnRleHQuY2FtZXJhLm1hdHJpeFByb2plY3Rpb24sXG5cdFx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdH0pLFxuXHRcdFx0XHRdLFxuXHRcdFx0fSk7XG5cdFx0XHRpZiAodGhpcy5maWx0ZXIpIHtcblx0XHRcdFx0dGhpcy5jb250ZXh0LnJlbW92ZSh0aGlzLmZpbHRlcik7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLmZpbHRlciA9IGZpbHRlcjtcblx0XHRcdGNvbnRleHQuYWRkKGZpbHRlcik7XG5cdFx0XHRjb250ZXh0LnBsYXkoKTtcblx0XHRcdHRoaXMub25FcnJvcihudWxsKTtcblx0XHR9IGNhdGNoIChleCkge1xuXHRcdFx0dGhpcy5vbkVycm9yKGV4IGluc3RhbmNlb2YgRXJyb3IgPyBleC5tZXNzYWdlIDogSlNPTi5zdHJpbmdpZnkoZXgpKTtcblx0XHR9XG5cdH1cbn1cbiIsImltcG9ydCAqIGFzIFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgVGhlbWUsIHR5cGUgQ29tbW9uUHJvcHMgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiO1xuXG5pbXBvcnQgQ29kZUVkaXRvciBmcm9tIFwiQC9jb21wb25lbnRzL2NvZGUtZWRpdG9yXCI7XG5cbmltcG9ydCBTdHlsZXMgZnJvbSBcIi4vVmVydGV4U2hhZGVyQ29kZUVkaXRvci5tb2R1bGUuY3NzXCI7XG5cbmNvbnN0ICQgPSBUaGVtZS5jbGFzc05hbWVzO1xuXG5leHBvcnQgdHlwZSBWaWV3VmVydGV4U2hhZGVyQ29kZUVkaXRvclByb3BzID0gQ29tbW9uUHJvcHMgJiB7XG5cdGNvZGU6IHN0cmluZztcblx0b25DaGFuZ2U/KGNvZGU6IHN0cmluZyk6IHZvaWQ7XG5cdGRpc2FibGVkPzogYm9vbGVhbjtcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBWaWV3VmVydGV4U2hhZGVyQ29kZUVkaXRvcihcblx0cHJvcHM6IFZpZXdWZXJ0ZXhTaGFkZXJDb2RlRWRpdG9yUHJvcHMsXG4pIHtcblx0cmV0dXJuIChcblx0XHQ8Q29kZUVkaXRvclxuXHRcdFx0Y2xhc3NOYW1lPXskLmpvaW4ocHJvcHMuY2xhc3NOYW1lLCBTdHlsZXMudmVydGV4c2hhZGVyY29kZWVkaXRvcil9XG5cdFx0XHRsYW5ndWFnZT1cImdsc2xcIlxuXHRcdFx0dmFsdWU9e3Byb3BzLmNvZGV9XG5cdFx0XHRvbkNoYW5nZT17KGNvZGUpID0+IHByb3BzLm9uQ2hhbmdlPy4oY29kZSl9XG5cdFx0XHRkaXNhYmxlZD17cHJvcHMuZGlzYWJsZWR9XG5cdFx0Lz5cblx0KTtcbn1cbiIsImV4cG9ydCAqIGZyb20gXCIuL1ZlcnRleFNoYWRlckNvZGVFZGl0b3JcIjtcbiIsImltcG9ydCB0eXBlIHsgVGdkQ29kZUZ1bmN0aW9ucyB9IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gdXNlR2xzbEZ1bmN0aW9ucygpOiBSZWNvcmQ8c3RyaW5nLCAoKSA9PiBUZ2RDb2RlRnVuY3Rpb25zPiB7XG5cdGNvbnN0IFtmdW5jdGlvbnMsIHNldEZ1bmN0aW9uc10gPSBSZWFjdC51c2VTdGF0ZTxcblx0XHRSZWNvcmQ8c3RyaW5nLCAoKSA9PiBUZ2RDb2RlRnVuY3Rpb25zPlxuXHQ+KHt9KTtcblxuXHRSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuXHRcdGltcG9ydChcIkB0b2xva29iYW4vdGdkXCIpLnRoZW4oKG1vZHVsZSkgPT4ge1xuXHRcdFx0Y29uc3QgcmVzdWx0OiBSZWNvcmQ8c3RyaW5nLCAoKSA9PiBUZ2RDb2RlRnVuY3Rpb25zPiA9IHt9O1xuXHRcdFx0Y29uc3QgcHJlZml4ID0gXCJ0Z2RDb2RlRnVuY3Rpb25fXCI7XG5cdFx0XHRmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhtb2R1bGUpKSB7XG5cdFx0XHRcdGlmIChrZXkuc3RhcnRzV2l0aChwcmVmaXgpKSB7XG5cdFx0XHRcdFx0cmVzdWx0W2tleS5zbGljZShwcmVmaXgubGVuZ3RoKV0gPSBtb2R1bGVbXG5cdFx0XHRcdFx0XHRrZXkgYXMga2V5b2YgdHlwZW9mIG1vZHVsZVxuXHRcdFx0XHRcdF0gYXMgKCkgPT4gVGdkQ29kZUZ1bmN0aW9ucztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0c2V0RnVuY3Rpb25zKHJlc3VsdCk7XG5cdFx0fSk7XG5cdH0sIFtdKTtcblxuXHRyZXR1cm4gZnVuY3Rpb25zO1xufVxuIiwiZXhwb3J0ICogZnJvbSBcIi4vRmlsdGVyXCI7XG4iLCJpbXBvcnQgeyBWaWV3RmlsdGVyIH0gZnJvbSBcIi4vX1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQYWdlVmlld0dMVEYoKSB7XG5cdHJldHVybiA8Vmlld0ZpbHRlciAvPjtcbn1cbiIsImltcG9ydCAqIGFzIFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IEVkaXRvciBmcm9tIFwicmVhY3Qtc2ltcGxlLWNvZGUtZWRpdG9yXCI7XG5pbXBvcnQgUHJpc20gZnJvbSBcInByaXNtanNcIjtcblxuaW1wb3J0IHsgZ2V0R3JhbW1hckZvckxhbmd1YWdlIH0gZnJvbSBcIi4vZ3JhbW1hclwiO1xuXG5pbXBvcnQgXCIuL2NvZGUtZWRpdG9yLXZpZXcuY3NzXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29kZUVkaXRvclZpZXdQcm9wcyB7XG5cdGNsYXNzTmFtZT86IHN0cmluZztcblx0dmFsdWU6IHN0cmluZztcblx0b25DaGFuZ2U/KHZhbHVlOiBzdHJpbmcpOiB2b2lkO1xuXHRsYW5ndWFnZTogc3RyaW5nO1xuXHRkaXNhYmxlZD86IGJvb2xlYW47XG59XG5cbmNvbnN0IFZPSURfRlVOQyA9ICgpID0+IHt9O1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBDb2RlRWRpdG9yVmlldyhwcm9wczogQ29kZUVkaXRvclZpZXdQcm9wcykge1xuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtnZXRDbGFzc05hbWVzKHByb3BzKX0+XG5cdFx0XHQ8RWRpdG9yXG5cdFx0XHRcdGRpc2FibGVkPXtwcm9wcy5kaXNhYmxlZH1cblx0XHRcdFx0dmFsdWU9e3Byb3BzLnZhbHVlfVxuXHRcdFx0XHRvblZhbHVlQ2hhbmdlPXtwcm9wcy5vbkNoYW5nZSA/PyBWT0lEX0ZVTkN9XG5cdFx0XHRcdGhpZ2hsaWdodD17KGNvZGUpID0+XG5cdFx0XHRcdFx0UHJpc20uaGlnaGxpZ2h0KFxuXHRcdFx0XHRcdFx0Y29kZSxcblx0XHRcdFx0XHRcdGdldEdyYW1tYXJGb3JMYW5ndWFnZShwcm9wcy5sYW5ndWFnZSksXG5cdFx0XHRcdFx0XHRwcm9wcy5sYW5ndWFnZSxcblx0XHRcdFx0XHQpXG5cdFx0XHRcdH1cblx0XHRcdC8+XG5cdFx0PC9kaXY+XG5cdCk7XG59XG5cbmZ1bmN0aW9uIGdldENsYXNzTmFtZXMocHJvcHM6IENvZGVFZGl0b3JWaWV3UHJvcHMpOiBzdHJpbmcge1xuXHRjb25zdCBjbGFzc05hbWVzID0gW1wiY3VzdG9tXCIsIFwidmlldy1Db2RlRWRpdG9yVmlld1wiXTtcblx0aWYgKHR5cGVvZiBwcm9wcy5jbGFzc05hbWUgPT09IFwic3RyaW5nXCIpIHtcblx0XHRjbGFzc05hbWVzLnB1c2gocHJvcHMuY2xhc3NOYW1lKTtcblx0fVxuXG5cdHJldHVybiBjbGFzc05hbWVzLmpvaW4oXCIgXCIpO1xufVxuIiwiaW1wb3J0IHR5cGUgUHJpc20gZnJvbSBcInByaXNtanNcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEdyYW1tYXJGb3JMYW5ndWFnZShsYW5ndWFnZTogc3RyaW5nKTogUHJpc20uR3JhbW1hciB7XG5cdHJldHVybiBHTFNMO1xufVxuXG5jb25zdCBUWVBFUyA9IFtcblx0XCJidmVjMlwiLFxuXHRcImJ2ZWMzXCIsXG5cdFwiYnZlYzRcIixcblx0XCJkbWF0MlwiLFxuXHRcImRtYXQyeDJcIixcblx0XCJkbWF0MngzXCIsXG5cdFwiZG1hdDJ4NFwiLFxuXHRcImRtYXQzXCIsXG5cdFwiZG1hdDN4MlwiLFxuXHRcImRtYXQzeDNcIixcblx0XCJkbWF0M3g0XCIsXG5cdFwiZG1hdDRcIixcblx0XCJkbWF0NHgyXCIsXG5cdFwiZG1hdDR4M1wiLFxuXHRcImRtYXQ0eDRcIixcblx0XCJkdmVjMlwiLFxuXHRcImR2ZWMzXCIsXG5cdFwiZHZlYzRcIixcblx0XCJmbG9hdFwiLFxuXHRcImZ2ZWMyXCIsXG5cdFwiZnZlYzNcIixcblx0XCJmdmVjNFwiLFxuXHRcImlzYW1wbGVyMURcIixcblx0XCJpc2FtcGxlcjFEQXJyYXlcIixcblx0XCJpc2FtcGxlcjJEXCIsXG5cdFwiaXNhbXBsZXIyREFycmF5XCIsXG5cdFwiaXNhbXBsZXIyRE1TXCIsXG5cdFwiaXNhbXBsZXIyRE1TQXJyYXlcIixcblx0XCJpc2FtcGxlcjJEUmVjdFwiLFxuXHRcImlzYW1wbGVyM0RcIixcblx0XCJpc2FtcGxlckJ1ZmZlclwiLFxuXHRcImlzYW1wbGVyQ3ViZVwiLFxuXHRcImlzYW1wbGVyQ3ViZUFycmF5XCIsXG5cdFwiaXZlYzJcIixcblx0XCJpdmVjM1wiLFxuXHRcIml2ZWM0XCIsXG5cdFwibWF0MlwiLFxuXHRcIm1hdDJ4MlwiLFxuXHRcIm1hdDJ4M1wiLFxuXHRcIm1hdDJ4NFwiLFxuXHRcIm1hdDNcIixcblx0XCJtYXQzeDJcIixcblx0XCJtYXQzeDNcIixcblx0XCJtYXQzeDRcIixcblx0XCJtYXQ0XCIsXG5cdFwibWF0NHgyXCIsXG5cdFwibWF0NHgzXCIsXG5cdFwibWF0NHg0XCIsXG5cdFwic2FtcGxlXCIsXG5cdFwic2FtcGxlcjFEXCIsXG5cdFwic2FtcGxlcjFEQXJyYXlcIixcblx0XCJzYW1wbGVyMURBcnJheVNoYWRvd1wiLFxuXHRcInNhbXBsZXIxRFNoYWRvd1wiLFxuXHRcInNhbXBsZXIyRFwiLFxuXHRcInNhbXBsZXIyREFycmF5XCIsXG5cdFwic2FtcGxlcjJEQXJyYXlTaGFkb3dcIixcblx0XCJzYW1wbGVyMkRNU1wiLFxuXHRcInNhbXBsZXIyRE1TQXJyYXlcIixcblx0XCJzYW1wbGVyMkRSZWN0XCIsXG5cdFwic2FtcGxlcjJEUmVjdFNoYWRvd1wiLFxuXHRcInNhbXBsZXIyRFNoYWRvd1wiLFxuXHRcInNhbXBsZXIzRFwiLFxuXHRcInNhbXBsZXJCdWZmZXJcIixcblx0XCJzYW1wbGVyQ3ViZVwiLFxuXHRcInNhbXBsZXJDdWJlQXJyYXlcIixcblx0XCJzYW1wbGVyQ3ViZUFycmF5U2hhZG93XCIsXG5cdFwic2FtcGxlckN1YmVTaGFkb3dcIixcblx0XCJ1c2FtcGxlcjFEXCIsXG5cdFwidXNhbXBsZXIxREFycmF5XCIsXG5cdFwidXNhbXBsZXIyRFwiLFxuXHRcInVzYW1wbGVyMkRBcnJheVwiLFxuXHRcInVzYW1wbGVyMkRNU1wiLFxuXHRcInVzYW1wbGVyMkRNU0FycmF5XCIsXG5cdFwidXNhbXBsZXIyRFJlY3RcIixcblx0XCJ1c2FtcGxlcjNEXCIsXG5cdFwidXNhbXBsZXJCdWZmZXJcIixcblx0XCJ1c2FtcGxlckN1YmVcIixcblx0XCJ1c2FtcGxlckN1YmVBcnJheVwiLFxuXHRcInV2ZWMyXCIsXG5cdFwidXZlYzNcIixcblx0XCJ1dmVjNFwiLFxuXHRcInZlYzJcIixcblx0XCJ2ZWMzXCIsXG5cdFwidmVjNFwiLFxuXHRcInZvaWRcIixcbl07XG5cbmNvbnN0IEtFWVdPUkRTID0gW1xuXHRcImNlbnRyb2lkXCIsXG5cdFwiY29uc3RcIixcblx0XCJkaXNjYXJkXCIsXG5cdFwiZWxzZVwiLFxuXHRcImZsYXRcIixcblx0XCJoaWdocFwiLFxuXHRcImlmXCIsXG5cdFwiaW5cIixcblx0XCJpbm91dFwiLFxuXHRcImludmFyaWFudFwiLFxuXHRcImxheW91dFwiLFxuXHRcImxvd3BcIixcblx0XCJtZWRpdW1wXCIsXG5cdFwibm9wZXJzcGVjdGl2ZVwiLFxuXHRcIm91dFwiLFxuXHRcInBhdGNoXCIsXG5cdFwicHJlY2lzaW9uXCIsXG5cdFwic21vb3RoXCIsXG5cdFwic3Vicm91dGluZVwiLFxuXHRcInVuaWZvcm1cIixcblx0Ly8gUmVzZXJ2ZWQgZm9yIGZ1dHVyZS5cblx0XCJhY3RpdmVcIixcblx0XCJhc21cIixcblx0XCJjYXN0XCIsXG5cdFwiY2xhc3NcIixcblx0XCJjb21tb25cIixcblx0XCJlbnVtXCIsXG5cdFwiZXh0ZXJuXCIsXG5cdFwiZXh0ZXJuYWxcIixcblx0XCJmaWx0ZXJcIixcblx0XCJmaXhlZFwiLFxuXHRcImdvdG9cIixcblx0XCJoYWxmXCIsXG5cdFwiaHZlYzJcIixcblx0XCJodmVjM1wiLFxuXHRcImh2ZWM0XCIsXG5cdFwiaWltYWdlMURcIixcblx0XCJpaW1hZ2UxREFycmF5XCIsXG5cdFwiaWltYWdlMkRcIixcblx0XCJpaW1hZ2UyREFycmF5XCIsXG5cdFwiaWltYWdlM0RcIixcblx0XCJpaW1hZ2VCdWZmZXJcIixcblx0XCJpaW1hZ2VDdWJlXCIsXG5cdFwiaW1hZ2UxRFwiLFxuXHRcImltYWdlMURBcnJheVwiLFxuXHRcImltYWdlMURBcnJheVNoYWRvd1wiLFxuXHRcImltYWdlMURTaGFkb3dcIixcblx0XCJpbWFnZTJEXCIsXG5cdFwiaW1hZ2UyREFycmF5XCIsXG5cdFwiaW1hZ2UyREFycmF5U2hhZG93XCIsXG5cdFwiaW1hZ2UyRFNoYWRvd1wiLFxuXHRcImltYWdlM0RcIixcblx0XCJpbWFnZUJ1ZmZlclwiLFxuXHRcImltYWdlQ3ViZVwiLFxuXHRcImlubGluZVwiLFxuXHRcImlucHV0XCIsXG5cdFwiaW50ZXJmYWNlXCIsXG5cdFwibG9uZ1wiLFxuXHRcIm5hbWVzcGFjZVwiLFxuXHRcIm5vaW5saW5lXCIsXG5cdFwib3V0cHV0XCIsXG5cdFwicGFja2VkXCIsXG5cdFwicGFydGl0aW9uXCIsXG5cdFwicHVibGljXCIsXG5cdFwicm93X21ham9yXCIsXG5cdFwic2FtcGxlcjNEUmVjdFwiLFxuXHRcInNob3J0XCIsXG5cdFwic2l6ZW9mXCIsXG5cdFwic3RhdGljXCIsXG5cdFwic3VwZXJwXCIsXG5cdFwidGVtcGxhdGVcIixcblx0XCJ0aGlzXCIsXG5cdFwidHlwZWRlZlwiLFxuXHRcInVpbWFnZTFEXCIsXG5cdFwidWltYWdlMURBcnJheVwiLFxuXHRcInVpbWFnZTJEXCIsXG5cdFwidWltYWdlMkRBcnJheVwiLFxuXHRcInVpbWFnZTNEXCIsXG5cdFwidWltYWdlQnVmZmVyXCIsXG5cdFwidWltYWdlQ3ViZVwiLFxuXHRcInVuaW9uXCIsXG5cdFwidW5zaWduZWRcIixcblx0XCJ1c2luZ1wiLFxuXHRcInZvbGF0aWxlXCIsXG5dO1xuXG5jb25zdCBHTE9CQUxTID0gW1xuXHRcImdsX0RlcHRoUmFuZ2VcIixcblx0XCJnbF9EZXB0aFJhbmdlLmRpZmZcIixcblx0XCJnbF9EZXB0aFJhbmdlLmZhclwiLFxuXHRcImdsX0RlcHRoUmFuZ2UubmVhclwiLFxuXHRcImdsX0ZyYWdDb29yZFwiLFxuXHRcImdsX0ZyYWdEZXB0aFwiLFxuXHRcImdsX0Zyb250RmFjaW5nXCIsXG5cdFwiZ2xfSW5zdGFuY2VJRFwiLFxuXHRcImdsX1BvaW50Q29vcmRcIixcblx0XCJnbF9Qb2ludFNpemVcIixcblx0XCJnbF9Qb3NpdGlvblwiLFxuXHRcImdsX1ZlcnRleElEXCIsXG5dO1xuXG5jb25zdCBGVU5DVElPTlMgPSBbXG5cdFwiYWJzXCIsXG5cdFwiYWNvc1wiLFxuXHRcImFjb3NoXCIsXG5cdFwiYWxsXCIsXG5cdFwiYW55XCIsXG5cdFwiYXNpblwiLFxuXHRcImFzaW5oXCIsXG5cdFwiYXRhblwiLFxuXHRcImF0YW5oXCIsXG5cdFwiY2VpbFwiLFxuXHRcImNsYW1wXCIsXG5cdFwiY29zXCIsXG5cdFwiY29zaFwiLFxuXHRcImNyb3NzXCIsXG5cdFwiZGVncmVlc1wiLFxuXHRcImRldGVybWluYW50XCIsXG5cdFwiZEZkeFwiLFxuXHRcImRGZHlcIixcblx0XCJkaXN0YW5jZVwiLFxuXHRcImRvdFwiLFxuXHRcImVxdWFsXCIsXG5cdFwiZXhwXCIsXG5cdFwiZXhwMlwiLFxuXHRcImZhY2Vmb3J3YXJkXCIsXG5cdFwiZmxvYXRCaXRzVG9JbnRcIixcblx0XCJmbG9hdEJpdHNUb1VpbnRcIixcblx0XCJmbG9vclwiLFxuXHRcImZyYWN0XCIsXG5cdFwiZndpZHRoXCIsXG5cdFwiZ3JlYXRlclRoYW5cIixcblx0XCJncmVhdGVyVGhhbkVxdWFsXCIsXG5cdFwiaW50Qml0c1RvRmxvYXRcIixcblx0XCJpbnZlcnNlXCIsXG5cdFwiaW52ZXJzZXNxcnRcIixcblx0XCJpc2luZlwiLFxuXHRcImlzbmFuXCIsXG5cdFwibGVuZ3RoXCIsXG5cdFwibGVzc1RoYW5cIixcblx0XCJsZXNzVGhhbkVxdWFsXCIsXG5cdFwibG9nXCIsXG5cdFwibG9nMlwiLFxuXHRcIm1hdHJpeENvbXBNdWx0XCIsXG5cdFwibWF4XCIsXG5cdFwibWluXCIsXG5cdFwibWl4XCIsXG5cdFwibW9kXCIsXG5cdFwibW9kZlwiLFxuXHRcIm5vcm1hbGl6ZVwiLFxuXHRcIm5vdFwiLFxuXHRcIm5vdEVxdWFsXCIsXG5cdFwib3V0ZXJQcm9kdWN0XCIsXG5cdFwicGFja0hhbGYyeDE2XCIsXG5cdFwicGFja1Nub3JtMngxNlwiLFxuXHRcInBhY2tVbm9ybTJ4MTZcIixcblx0XCJwb3dcIixcblx0XCJyYWRpYW5zXCIsXG5cdFwicmVmbGVjdFwiLFxuXHRcInJlZnJhY3RcIixcblx0XCJyb3VuZFwiLFxuXHRcInJvdW5kRXZlblwiLFxuXHRcInNpZ25cIixcblx0XCJzaW5cIixcblx0XCJzaW5oXCIsXG5cdFwic21vb3Roc3RlcFwiLFxuXHRcInNxcnRcIixcblx0XCJzdGVwXCIsXG5cdFwidGFuXCIsXG5cdFwidGFuaFwiLFxuXHRcInRleGVsRmV0Y2hcIixcblx0XCJ0ZXhlbEZldGNoT2Zmc2V0XCIsXG5cdFwidGV4dHVyZVwiLFxuXHRcInRleHR1cmVHcmFkXCIsXG5cdFwidGV4dHVyZUdyYWRPZmZzZXRcIixcblx0XCJ0ZXh0dXJlTG9kXCIsXG5cdFwidGV4dHVyZUxvZE9mZnNldFwiLFxuXHRcInRleHR1cmVPZmZzZXRcIixcblx0XCJ0ZXh0dXJlUHJvalwiLFxuXHRcInRleHR1cmVQcm9qR3JhZFwiLFxuXHRcInRleHR1cmVQcm9qR3JhZE9mZnNldFwiLFxuXHRcInRleHR1cmVQcm9qTG9kXCIsXG5cdFwidGV4dHVyZVByb2pMb2RPZmZzZXRcIixcblx0XCJ0ZXh0dXJlUHJvak9mZnNldFwiLFxuXHRcInRleHR1cmVTaXplXCIsXG5cdFwidHJhbnNwb3NlXCIsXG5cdFwidHJ1bmNcIixcblx0XCJ1aW50Qml0c1RvRmxvYXRcIixcblx0XCJ1bnBhY2tIYWxmMngxNlwiLFxuXHRcInVucGFja1Nub3JtMngxNlwiLFxuXHRcInVucGFja1Vub3JtMngxNlwiLFxuXTtcblxuY29uc3QgR0xTTDogUHJpc20uR3JhbW1hciA9IHtcblx0Y29tbWVudDogW1xuXHRcdHtcblx0XHRcdHBhdHRlcm46IC8oXnxbXlxcXFxdKVxcL1xcKltcXHNcXFNdKj8oPzpcXCpcXC98JCkvZyxcblx0XHRcdGxvb2tiZWhpbmQ6IHRydWUsXG5cdFx0XHRncmVlZHk6IHRydWUsXG5cdFx0fSxcblx0XHR7XG5cdFx0XHRwYXR0ZXJuOiAvXCIoXnxbXlxcXFw6XSlcXC9cXC8uKlwiL2csXG5cdFx0XHRsb29rYmVoaW5kOiB0cnVlLFxuXHRcdFx0Z3JlZWR5OiB0cnVlLFxuXHRcdH0sXG5cdF0sXG5cdG51bWJlcjoge1xuXHRcdHBhdHRlcm46XG5cdFx0XHQvKF58W15cXHckXSkoPzpOYU58SW5maW5pdHl8MFtiQl1bMDFdKyg/Ol9bMDFdKykqbj98MFtvT11bMC03XSsoPzpfWzAtN10rKSpuP3wwW3hYXVtcXGRBLUZhLWZdKyg/Ol9bXFxkQS1GYS1mXSspKm4/fFxcZCsoPzpfXFxkKykqbnwoPzpcXGQrKD86X1xcZCspKig/OlxcLig/OlxcZCsoPzpfXFxkKykqKT8pP3xcXC5cXGQrKD86X1xcZCspKikoPzpbRWVdWystXT9cXGQrKD86X1xcZCspKik/KSg/IVtcXHckXSkvLFxuXHRcdGxvb2tiZWhpbmQ6IHRydWUsXG5cdH0sXG5cdHR5cGU6IG1ha2VJZGVudGlmaWVyc1JYKFRZUEVTKSxcblx0a2V5d29yZDogbWFrZUlkZW50aWZpZXJzUlgoS0VZV09SRFMpLFxuXHRnbG9iYWw6IG1ha2VJZGVudGlmaWVyc1JYKEdMT0JBTFMpLFxuXHRmdW5jdGlvbjogbWFrZUlkZW50aWZpZXJzUlgoRlVOQ1RJT05TKSxcbn07XG5cbmZ1bmN0aW9uIG1ha2VJZGVudGlmaWVyc1JYKHdvcmRzOiBzdHJpbmdbXSk6IFJlZ0V4cCB7XG5cdHJldHVybiBuZXcgUmVnRXhwKGAoPzpbXmEtekEtWjAtOV9dKSgke3dvcmRzLmpvaW4oXCJ8XCIpfSkoPz1bXmEtekEtWjAtOV9dKWApO1xufVxuIiwiZXhwb3J0ICogZnJvbSBcIi4vZ3JhbW1hclwiO1xuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL2NvZGUtZWRpdG9yLXZpZXdcIjtcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsidGdkQ29kZUNvbnN0YW50cyIsInRnZENvZGVGdW5jdGlvbl9sdW1pbmFuY2UiLCJ0Z2RDb2RlRnVuY3Rpb25fcG9sYXIydXYiLCJ0Z2RDb2RlRnVuY3Rpb25fcG9sYXIyeHkiLCJ0Z2RDb2RlRnVuY3Rpb25fcmFuZG9tIiwidGdkQ29kZUZ1bmN0aW9uX3NoaWZ0SHVlIiwidGdkQ29kZUZ1bmN0aW9uX3V2MnBvbGFyIiwidGdkQ29kZUZ1bmN0aW9uX3V2Mnh5IiwidGdkQ29kZUZ1bmN0aW9uX3h5MnBvbGFyIiwidGdkQ29kZUZ1bmN0aW9uX3h5MnV2IiwidGdkQ29kZVN0cmluZ2lmeSIsIlRoZW1lIiwidXNlTG9jYWxTdG9yYWdlU3RhdGUiLCJWaWV3UGFuZWwiLCJWaWV3U3RyaXAiLCJWaWV3VGFiIiwiVmlld1RhYnMiLCJSZWFjdCIsIkRvYyIsIlN0eWxlcyIsIlZpZXdGaWx0ZXJSZXN1bHQiLCJ1c2VHbHNsRnVuY3Rpb25zIiwiVmlld1ZlcnRleFNoYWRlckNvZGVFZGl0b3IiLCIkIiwiVmlld0ZpbHRlciIsImxpYnJhcnkiLCJmdW5jdGlvbnMiLCJjb2RlIiwiX2l0ZXJhdG9yRXJyb3IiLCJPYmplY3QiLCJrZXkiLCJfdXNlTG9jYWxTdG9yYWdlU3RhdGUiLCJERUZBVUxUX0ZSQUdNRU5UX1NIQURFUiIsImZyYWdTaGFkZXJDb2RlIiwic2V0RnJhZ1NoYWRlckNvZGUiLCJjb25zb2xlIiwiREVGQVVMVF9GVU5DVElPTlMiLCJWaWV3U2xpZGVyIiwiSWNvbkZ1bGxzY3JlZW4iLCJ0Z2RGdWxsc2NyZWVuVG9nZ2xlIiwiRmlsdGVyTWFuYWdlciIsInByb3BzIiwicmVmIiwiX1JlYWN0X3VzZVN0YXRlIiwiZXJyb3IiLCJzZXRFcnJvciIsInJlZk1hbmFnZXIiLCJfUmVhY3RfdXNlU3RhdGUxIiwidW5pRWZmZWN0U3RyZW5ndGgiLCJzZXRVbmlFZmZlY3RTdHJlbmd0aCIsImhhbmRsZU1vdW50IiwiY2FudmFzIiwiaGFuZGxlVG9nZ2xlRnVsbHNjcmVlbiIsImRpdiIsIm1hbmFnZXIiLCJfcmVmTWFuYWdlcl9jdXJyZW50IiwibGluZSIsImluZGV4IiwiVGdkQ29udGV4dCIsIlRnZEZpbHRlciIsIlRnZFBhaW50ZXJGaWx0ZXIiLCJUZ2RUZXh0dXJlMkQiLCJCYWNrZ3JvdW5kVVJMIiwib25FcnJvciIsImNvbnRleHQiLCJ0ZXh0dXJlIiwic2V0Q29kZSIsIl90aGlzMSIsImZpbHRlciIsInNldFVuaWZvcm1zIiwicHJvZ3JhbSIsInRpbWUiLCJleCIsIl9pbnN0YW5jZW9mIiwiRXJyb3IiLCJKU09OIiwiQ29kZUVkaXRvciIsIm9uQ2hhbmdlIiwic2V0RnVuY3Rpb25zIiwibW9kdWxlIiwicmVzdWx0IiwicHJlZml4IiwiUGFnZVZpZXdHTFRGIiwiRWRpdG9yIiwiUHJpc20iLCJnZXRHcmFtbWFyRm9yTGFuZ3VhZ2UiLCJWT0lEX0ZVTkMiLCJDb2RlRWRpdG9yVmlldyIsIl9wcm9wc19vbkNoYW5nZSIsImdldENsYXNzTmFtZXMiLCJoaWdobGlnaHQiLCJjbGFzc05hbWVzIiwibGFuZ3VhZ2UiLCJHTFNMIiwiVFlQRVMiLCJLRVlXT1JEUyIsIkdMT0JBTFMiLCJGVU5DVElPTlMiLCJtYWtlSWRlbnRpZmllcnNSWCIsIndvcmRzIiwiUmVnRXhwIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyw4REFBOEQsRTs7Ozs7Ozs7QUNEOUU7QUFDQSxzREFBZSxDQUFDLDRLQUE0SyxFOzs7Ozs7OztBQ0Q1TDtBQUNBLHNEQUFlLENBQUMscUlBQXFJLEU7Ozs7O0FDRHJKOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2F3QjtBQVNEO0FBQ1E7QUFDSDtBQUNhO0FBQ1M7QUFDSDtBQUN1QjtBQUV0RSxJQUFNdUIsSUFBSVosK0NBQWdCO0FBRW5CLFNBQVNhO0lBQ2YsSUFBTUMsVUFBVUosZ0RBQWdCQTtJQUNoQyxJQUFNSyxZQUFZVCw4QkFBYSxDQUFDO1FBQy9CLElBQUlVLE9BQXlCLENBQUM7WUFDekJDLGtDQUFBQSwyQkFBQUE7O1lBQUwsUUFBS0EsWUFBYUMsT0FBTyxJQUFJLENBQUNKLDZCQUF6QkcsU0FBQUEsNkJBQUFBLFFBQUFBLHlCQUFBQSxpQ0FBbUM7Z0JBQW5DQSxJQUFNRSxNQUFORjtnQkFDSkQsT0FBTyxtQkFDSEEsTUFDQUYsT0FBTyxDQUFDSyxJQUFJO1lBRWpCOztZQUxLRjtZQUFBQTs7O3FCQUFBQSw2QkFBQUE7b0JBQUFBOzs7b0JBQUFBOzBCQUFBQTs7OztRQU1MLE9BQU9DLE9BQU8sTUFBTSxDQUFDRixNQUFNLElBQUksQ0FBQztJQUNqQyxHQUFHO1FBQUNGO0tBQVE7SUFDWixJQUE0Q00seUNBQUFBLHVEQUFvQkEsQ0FDL0RDLHlCQUNBLDhCQUZNQyxpQkFBcUNGLDBCQUFyQkcsb0JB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QUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtDQUNBO0FBRUQsSUFBTUMsVUFBVTtJQUNmO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtDQUNBO0FBRUQsSUFBTUMsWUFBWTtJQUNqQjtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0NBQ0E7QUFFRCxJQUFNSixPQUFzQjtJQUMzQixTQUFTO1FBQ1I7WUFDQyxTQUFTO1lBQ1QsWUFBWTtZQUNaLFFBQVE7UUFDVDtRQUNBO1lBQ0MsU0FBUztZQUNULFlBQVk7WUFDWixRQUFRO1FBQ1Q7S0FDQTtJQUNELFFBQVE7UUFDUCxTQUNDO1FBQ0QsWUFBWTtJQUNiO0lBQ0EsTUFBTUssa0JBQWtCSjtJQUN4QixTQUFTSSxrQkFBa0JIO0lBQzNCLFFBQVFHLGtCQUFrQkY7SUFDMUIsVUFBVUUsa0JBQWtCRDtBQUM3QjtBQUVBLFNBQVNDLGtCQUFrQkMsS0FBZTtJQUN6QyxPQUFPLElBQUlDLE9BQVEscUJBQW9DLE9BQWhCRCxNQUFNLElBQUksQ0FBQyxNQUFLO0FBQ3hEOzs7Ozs7Ozs7O0FDMVQwQjs7Ozs7Ozs7OztBQ0FtQjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzswQkNBMUM7Ozs7Ozs7Ozs7Ozs7MENBRUQ7Ozs7Ozs0QkFBUzt5QkFBQTs7Ozs7Ozs7OzswQ0FDVDs7Ozs7OzRCQUFtQjt5QkFBQTs7Ozs7Ozs7OzswQ0FDbkI7Ozs7Ozs0QkFBZ0I7eUJBQUE7Ozs7Ozs7Ozs7MENBQ2hCOzs7Ozs7NEJBQXVCO3lCQUFBOzs7Ozs7Ozs7Ozs7Ozs7MEJBRXRCOzs7Ozs7Ozs7Ozs7NEJBRUQ7NEJBQUE7OzBDQUFhOzs7Ozs7Ozs7Ozs7Ozs7NEJBQ2I7NEJBQUE7OzBDQUFXOzs7Ozs7Ozs7Ozs7Ozs7NEJBQ1g7NEJBQUE7OzBDQUFzQjs7Ozs7Ozs7Ozs7Ozs7OzRCQUN0Qjs0QkFBQTs7MENBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs0QkFDQTs0QkFBQTs7MENBQXVCOzs7Ozs7Ozs7Ozs7Ozs7NEJBQ3ZCOzRCQUFBOzswQ0FBc0I7Ozs7Ozs7Ozs7Ozs7Ozs0QkFDdEI7NEJBQUE7OzBDQUFVOzs7Ozs7Ozs7Ozs7Ozs7NEJBQ1Y7NEJBQUE7OzBDQUFxQjs7Ozs7Ozs7Ozs7Ozs7OzRCQUNyQjs0QkFBQTs7MENBQXNCOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2xCeEI7QUFDQSxZQUFZLGVBQWU7QUFDM0IsWUFBWSxvQ0FBb0M7QUFDaEQ7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsV0FBVyx5QkFBeUI7QUFDcEM7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjLDhCQUE4QjtBQUM1QztBQUNBLGNBQWMsOERBQThEO0FBQzVFO0FBQ0EsY0FBYyw0QkFBNEI7QUFDMUM7QUFDQTs7QUFFeUI7O0FBRXpCLFdBQVcseUJBQXlCO0FBQ3BDOztBQUVBLG1CQUFtQixvQ0FBbUI7O0FBRXRDO0FBQ0E7QUFDQTtBQUNBLFdBQVcsOERBQThEO0FBQ3pFO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDTztBQUNQLDRCQUE0QixpQ0FBZ0I7O0FBRTVDO0FBQ0EsU0FBUyw4QkFBYTtBQUN0QjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLGNBQWM7QUFDZCxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLFdBQVcsaUJBQWlCO0FBQzVCO0FBQ0EsYUFBYTtBQUNiO0FBQ0EsZUFBZTtBQUNmO0FBQ087QUFDUCxhQUFhLHlCQUF5QjtBQUN0Qzs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7O0FBRUEsU0FBUyxvQ0FBbUI7QUFDNUI7QUFDQSxLQUFLLHFCQUFxQjtBQUMxQjtBQUNBO0FBQ0EifQ==