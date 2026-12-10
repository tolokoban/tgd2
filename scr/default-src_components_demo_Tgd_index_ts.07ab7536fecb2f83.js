"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["default-src_components_demo_Tgd_index_ts"], {
84385(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"Tgd":"src-components-demo-Tgd-tgd-module_Tgd_MESVmx","screen":"src-components-demo-Tgd-tgd-module_screen_NwIHvu","fullscreen":"src-components-demo-Tgd-tgd-module_fullscreen_aGa00I","relative":"src-components-demo-Tgd-tgd-module_relative_IctJ7L","overlay":"src-components-demo-Tgd-tgd-module_overlay_w7EXka","loading":"src-components-demo-Tgd-tgd-module_loading_c4TMDj","canvas":"src-components-demo-Tgd-tgd-module_canvas_OvO7uX","gizmo":"src-components-demo-Tgd-tgd-module_gizmo_r0e5Ca","actions":"src-components-demo-Tgd-tgd-module_actions_OBhA17","enabled":"src-components-demo-Tgd-tgd-module_enabled_dxtnW6","error":"src-components-demo-Tgd-tgd-module_error_qgsDNU"});

},
15423(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"option":"src-components-settings-Option-Option-module_option_zvWxHQ"});

},
70743(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"settings":"src-components-settings-settings-module_settings_O3eUw2","show":"src-components-settings-settings-module_show_fh6L2a","hide":"src-components-settings-settings-module_hide_LFyaXn"});

},
88223(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"slider":"src-components-settings-slider-slider-module_slider_u8Haym"});

},
43475(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport safe */ _tgd__rspack_import_0["default"])
});
/* import */ var _tgd__rspack_import_0 = __webpack_require__(86332);




},
86332(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Tgd)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _components_settings__rspack_import_4 = __webpack_require__(72485);
/* import */ var _Spinner__rspack_import_5 = __webpack_require__(92793);
/* import */ var _tgd_module_css__rspack_import_6 = __webpack_require__(84385);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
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
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype), d = Object.defineProperty;
    return d(g, "next", {
        value: verb(0)
    }), d(g, "throw", {
        value: verb(1)
    }), d(g, "return", {
        value: verb(2)
    }), typeof Symbol === "function" && d(g, Symbol.iterator, {
        value: function() {
            return this;
        }
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}







function Tgd(param) {
    var className = param.className, options = param.options, onReady = param.onReady, _param_gizmo = param.gizmo, gizmo = _param_gizmo === void 0 ? false : _param_gizmo, _param_width = param.width, width = _param_width === void 0 ? "640px" : _param_width, _param_height = param.height, height = _param_height === void 0 ? "480px" : _param_height, _param_noBorder = param.noBorder, noBorder = _param_noBorder === void 0 ? false : _param_noBorder, assets = param.assets, controller = param.controller, settings = param.settings, children = param.children, _param_fullscreen = param.fullscreen, fullscreen = _param_fullscreen === void 0 ? false : _param_fullscreen;
    var refUpdateSettings = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(settings), 2), settingValues = _React_useState[0], setSettingValues = _React_useState[1];
    var reduceSettings = react__rspack_import_3_default().useCallback(function() {
        if (!settingValues) return {};
        var values = {};
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = Object.keys(settingValues)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var key = _step.value;
                values[key] = settingValues[key].value;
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
        return values;
    }, [
        settingValues
    ]);
    react__rspack_import_3_default().useEffect(function() {
        if (settingValues) {
            var _refUpdateSettings_current;
            var values = {};
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = Object.keys(settingValues)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var key = _step.value;
                    values[key] = settingValues[key].value;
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
            (_refUpdateSettings_current = refUpdateSettings.current) === null || _refUpdateSettings_current === void 0 ? void 0 : _refUpdateSettings_current.call(refUpdateSettings, reduceSettings());
        }
    }, [
        settingValues,
        reduceSettings
    ]);
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(null), 2), error = _React_useState1[0], setError = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState(true), 2), landscape = _React_useState2[0], setLandscape = _React_useState2[1];
    var _React_useState3 = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), fullscreenAvailable = _React_useState3[0], setFullscreenAvailable = _React_useState3[1];
    var refContext = react__rspack_import_3_default().useRef(null);
    var refCanvas = react__rspack_import_3_default().useRef(null);
    var refScreen = react__rspack_import_3_default().useRef(null);
    var refOrbiter = react__rspack_import_3_default().useRef(null);
    var _React_useState4 = _sliced_to_array(react__rspack_import_3_default().useState(true), 2), loading = _React_useState4[0], setLoading = _React_useState4[1];
    var mountCanvas = function mountCanvas(canvas) {
        if (!canvas) return;
        if (refCanvas.current) return;
        refCanvas.current = canvas;
        if (gizmo && options) options.alpha = false;
        var context = new _tolokoban_tgd__rspack_import_1.TgdContext(canvas, _object_spread({
            alpha: false
        }, options));
        refContext.current = context;
        setLoading(true);
        loadAssets(assets).then(function(loadedAssets) {
            try {
                var _refUpdateSettings_current;
                if (controller) {
                    var orbiter = new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, _object_spread({
                        debug: true,
                        inertiaOrbit: 1000,
                        inertiaZoom: 500,
                        inertiaPanning: 500
                    }, controller));
                    refOrbiter.current = orbiter;
                }
                refUpdateSettings.current = onReady(context, loadedAssets);
                (_refUpdateSettings_current = refUpdateSettings.current) === null || _refUpdateSettings_current === void 0 ? void 0 : _refUpdateSettings_current.call(refUpdateSettings, reduceSettings());
                if (gizmo) {
                    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterGizmo(context));
                }
                context.debugHierarchy();
                context.paint();
            } catch (ex) {
                setError(_instanceof(ex, Error) ? ex.message : JSON.stringify(ex));
                console.error(ex);
            }
            setLoading(false);
        }).catch(function(ex) {
            console.error("Unable to initialize the scene!", ex);
            setLoading(false);
        });
    };
    var handleFullscreen = function handleFullscreen() {
        var div = refScreen.current;
        if (!div) return;
        div.requestFullscreen();
    };
    var handleScreenshot = function handleScreenshot() {
        return _async_to_generator(function() {
            var context, ext, img, a;
            return _ts_generator(this, function(_state) {
                switch(_state.label){
                    case 0:
                        context = refContext.current;
                        if (!context) return [
                            2
                        ];
                        ext = "webp";
                        return [
                            4,
                            context.takeSnapshot({
                                type: "image/".concat(ext)
                            })
                        ];
                    case 1:
                        img = _state.sent();
                        a = document.createElement("a");
                        document.body.appendChild(a);
                        a.style.display = "none";
                        a.href = img.src;
                        a.download = "snapshot.".concat(ext);
                        a.click();
                        window.setTimeout(function() {
                            return document.body.removeChild(a);
                        }, 30000);
                        return [
                            2
                        ];
                }
            });
        })();
    };
    var handleSetCameraRestPosition = function handleSetCameraRestPosition() {
        var orbiter = refOrbiter.current;
        var context = refContext.current;
        if (!context || !orbiter) return;
        orbiter.cameraInitialState = context.camera.getCurrentState();
        orbiter.zoom = 1;
    };
    var handleResetCamera = function handleResetCamera() {
        var _controller_inertiaOrbit;
        var orbiter = refOrbiter.current;
        if (!orbiter || !controller) return;
        orbiter.reset(((_controller_inertiaOrbit = controller.inertiaOrbit) !== null && _controller_inertiaOrbit !== void 0 ? _controller_inertiaOrbit : 500) * 1e-3);
    };
    react__rspack_import_3_default().useEffect(function() {
        var canvas = refCanvas.current;
        var scene = refContext.current;
        if (!canvas || !scene) return;
        var observer = new ResizeObserver(function() {
            return scene.paint();
        });
        observer.observe(canvas);
        if (!canvas.requestFullscreen) {
            canvas.requestFullscreen = canvas["webkitRequestFullscreen"];
        }
        setFullscreenAvailable(Boolean(canvas.requestFullscreen));
        return function() {
            return observer.unobserve(canvas);
        };
    }, [
        refContext.current,
        refCanvas.current
    ]);
    if (noBorder || fullscreen) {
        var style = fullscreen ? {} : screenStyle(landscape, width, height);
        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            ref: refScreen,
            className: _tolokoban_ui__rspack_import_2.Theme.classNames.join(_tgd_module_css__rspack_import_6["default"].screen, fullscreen && _tgd_module_css__rspack_import_6["default"].fullscreen),
            style: style,
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("canvas", {
                    className: _tgd_module_css__rspack_import_6["default"].canvas,
                    ref: mountCanvas
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                    lineNumber: 204,
                    columnNumber: 5
                }, this),
                settingValues && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_settings__rspack_import_4.Settings, {
                    values: settingValues,
                    onChange: setSettingValues
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                    lineNumber: 206,
                    columnNumber: 6
                }, this),
                error && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: _tgd_module_css__rspack_import_6["default"].error,
                    children: error
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                    lineNumber: 208,
                    columnNumber: 15
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
            lineNumber: 196,
            columnNumber: 4
        }, this);
    }
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _tolokoban_ui__rspack_import_2.Theme.classNames.join(className, _tgd_module_css__rspack_import_6["default"].Tgd),
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _tolokoban_ui__rspack_import_2.Theme.classNames.join(_tgd_module_css__rspack_import_6["default"].actions, !loading && _tgd_module_css__rspack_import_6["default"].enabled),
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        title: "Switch landscape / portrait",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.IconOrientation, {
                            onClick: function onClick() {
                                return setLandscape(!landscape);
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                            lineNumber: 222,
                            columnNumber: 6
                        }, this)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                        lineNumber: 221,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        title: "Take a snapshot of the scene",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.IconSnapshot, {
                            onClick: handleScreenshot
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                            lineNumber: 225,
                            columnNumber: 6
                        }, this)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                        lineNumber: 224,
                        columnNumber: 5
                    }, this),
                    fullscreenAvailable && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        title: "Go fullscreen",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.IconFullscreen, {
                            onClick: handleFullscreen
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                            lineNumber: 229,
                            columnNumber: 7
                        }, this)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                        lineNumber: 228,
                        columnNumber: 6
                    }, this),
                    controller && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                title: "Save current camera position",
                                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.IconPin, {
                                    onClick: handleSetCameraRestPosition
                                }, void 0, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                    lineNumber: 235,
                                    columnNumber: 8
                                }, this)
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                lineNumber: 234,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                title: "Restore camera to previously saved position",
                                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.IconCenter, {
                                    onClick: handleResetCamera
                                }, void 0, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                    lineNumber: 238,
                                    columnNumber: 8
                                }, this)
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                lineNumber: 237,
                                columnNumber: 7
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                lineNumber: 215,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _tgd_module_css__rspack_import_6["default"].relative,
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        ref: refScreen,
                        className: _tgd_module_css__rspack_import_6["default"].screen,
                        style: screenStyle(landscape, width, height),
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("canvas", {
                                className: _tgd_module_css__rspack_import_6["default"].canvas,
                                ref: mountCanvas
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                lineNumber: 249,
                                columnNumber: 6
                            }, this),
                            settingValues && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_settings__rspack_import_4.Settings, {
                                values: settingValues,
                                onChange: setSettingValues
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                lineNumber: 251,
                                columnNumber: 7
                            }, this),
                            error && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: _tgd_module_css__rspack_import_6["default"].error,
                                children: error
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                                lineNumber: 253,
                                columnNumber: 16
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                        lineNumber: 244,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: _tolokoban_ui__rspack_import_2.Theme.classNames.join(_tgd_module_css__rspack_import_6["default"].overlay, loading && _tgd_module_css__rspack_import_6["default"].loading),
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_Spinner__rspack_import_5["default"], {}, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                            lineNumber: 261,
                            columnNumber: 6
                        }, this)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                        lineNumber: 255,
                        columnNumber: 5
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
                lineNumber: 243,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/Tgd/tgd.tsx",
        lineNumber: 214,
        columnNumber: 3
    }, this);
}
/**
 * When both dimensions are in pixels, they are used as a maximum width and an
 * aspect ratio: the screen shrinks to fit narrow containers (see `.screen` in
 * `tgd.module.css`). Other units (`%`, `em`, ...) are used as is.
 */ function screenStyle(landscape, width, height) {
    var w = landscape ? width : height;
    var h = landscape ? height : width;
    var pxW = parsePixels(w);
    var pxH = parsePixels(h);
    if (pxW === null || pxH === null) return {
        width: w,
        height: h
    };
    return {
        width: w,
        aspectRatio: "".concat(pxW, " / ").concat(pxH)
    };
}
function parsePixels(value) {
    var match = /^\s*([0-9.]+)\s*px\s*$/.exec(value);
    if (!match) return null;
    var pixels = Number(match[1]);
    return Number.isFinite(pixels) && pixels > 0 ? pixels : null;
}
function loadAssets() {
    return _async_to_generator(function() {
        var _ref, glb, data, text, image, assets, loaders;
        var _arguments = arguments;
        return _ts_generator(this, function(_state) {
            switch(_state.label){
                case 0:
                    _ref = _arguments.length > 0 && _arguments[0] !== void 0 ? _arguments[0] : {}, glb = _ref.glb, data = _ref.data, text = _ref.text, image = _ref.image;
                    assets = {
                        glb: {},
                        data: {},
                        text: {},
                        image: {}
                    };
                    loaders = [];
                    if (image) {
                        Object.keys(image).forEach(function(key) {
                            loaders.push(function() {
                                return _async_to_generator(function() {
                                    var url, asset;
                                    return _ts_generator(this, function(_state) {
                                        switch(_state.label){
                                            case 0:
                                                url = image[key];
                                                console.log("Loading image:", url);
                                                return [
                                                    4,
                                                    (0,_tolokoban_tgd__rspack_import_1.tgdLoadImage)(url)
                                                ];
                                            case 1:
                                                asset = _state.sent();
                                                if (asset) assets.image[key] = asset;
                                                return [
                                                    2
                                                ];
                                        }
                                    });
                                })();
                            });
                        });
                    }
                    if (glb) {
                        Object.keys(glb).forEach(function(key) {
                            loaders.push(function() {
                                return _async_to_generator(function() {
                                    var url, asset;
                                    return _ts_generator(this, function(_state) {
                                        switch(_state.label){
                                            case 0:
                                                url = glb[key];
                                                console.log("Loading GLB:", url);
                                                return [
                                                    4,
                                                    (0,_tolokoban_tgd__rspack_import_1.tgdLoadGlb)(url)
                                                ];
                                            case 1:
                                                asset = _state.sent();
                                                if (asset) assets.glb[key] = asset;
                                                return [
                                                    2
                                                ];
                                        }
                                    });
                                })();
                            });
                        });
                    }
                    if (data) {
                        Object.keys(data).forEach(function(key) {
                            loaders.push(function() {
                                return _async_to_generator(function() {
                                    var url, asset;
                                    return _ts_generator(this, function(_state) {
                                        switch(_state.label){
                                            case 0:
                                                url = data[key];
                                                return [
                                                    4,
                                                    (0,_tolokoban_tgd__rspack_import_1.tgdLoadArrayBuffer)(url)
                                                ];
                                            case 1:
                                                asset = _state.sent();
                                                if (asset) assets.data[key] = asset;
                                                return [
                                                    2
                                                ];
                                        }
                                    });
                                })();
                            });
                        });
                    }
                    if (text) {
                        Object.keys(text).forEach(function(key) {
                            loaders.push(function() {
                                return _async_to_generator(function() {
                                    var url, asset;
                                    return _ts_generator(this, function(_state) {
                                        switch(_state.label){
                                            case 0:
                                                url = text[key];
                                                return [
                                                    4,
                                                    (0,_tolokoban_tgd__rspack_import_1.tgdLoadText)(url)
                                                ];
                                            case 1:
                                                asset = _state.sent();
                                                if (asset) assets.text[key] = asset;
                                                return [
                                                    2
                                                ];
                                        }
                                    });
                                })();
                            });
                        });
                    }
                    return [
                        4,
                        Promise.all(loaders.map(function(loader) {
                            return loader();
                        }))
                    ];
                case 1:
                    _state.sent();
                    return [
                        2,
                        assets
                    ];
            }
        });
    }).apply(this, arguments);
}


},
40842(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Option: () => (Option)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _Option_module_css__rspack_import_2 = __webpack_require__(15423);
/* import */ var _tolokoban_ui__rspack_import_3 = __webpack_require__(62430);




function Option(param) {
    var _this = this;
    var label = param.label, value = param.value, onChange = param.onChange, step = param.step;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _Option_module_css__rspack_import_2["default"].option,
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewLabel, {
                children: label
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/Option/Option.tsx",
                lineNumber: 16,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewOptions, {
                value: "".concat(value),
                onChange: function onChange1(v) {
                    return onChange(parseFloat(v));
                },
                children: step.map(function(caption, index) {
                    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: caption
                    }, index, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/Option/Option.tsx",
                        lineNumber: 19,
                        columnNumber: 6
                    }, _this);
                })
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/Option/Option.tsx",
                lineNumber: 17,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/Option/Option.tsx",
        lineNumber: 15,
        columnNumber: 3
    }, this);
}


},
94599(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Option: () => (/* reexport safe */ _Option__rspack_import_0.Option)
});
/* import */ var _Option__rspack_import_0 = __webpack_require__(40842);



},
72485(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Settings: () => (/* reexport safe */ _settings__rspack_import_0.Settings)
});
/* import */ var _settings__rspack_import_0 = __webpack_require__(22460);



},
22460(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Settings: () => (Settings)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_ui__rspack_import_1 = __webpack_require__(62430);
/* import */ var react__rspack_import_2 = __webpack_require__(96540);
/* import */ var react__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_2);
/* import */ var _Option__rspack_import_3 = __webpack_require__(94599);
/* import */ var _settings_module_css__rspack_import_4 = __webpack_require__(70743);
/* import */ var _slider__rspack_import_5 = __webpack_require__(87491);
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






function Settings(param) {
    var _this = this;
    var className = param.className, values = param.values, onChange = param.onChange;
    var _React_useState = _sliced_to_array(react__rspack_import_2_default().useState(false), 2), show = _React_useState[0], setShow = _React_useState[1];
    var update = function update(key, value) {
        var newValues = _object_spread_props(_object_spread({}, values), _define_property({}, key, _object_spread_props(_object_spread({}, values[key]), {
            value: value
        })));
        onChange(newValues);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _tolokoban_ui__rspack_import_1.Theme.classNames.join(className, _settings_module_css__rspack_import_4["default"].settings, show ? _settings_module_css__rspack_import_4["default"].show : _settings_module_css__rspack_import_4["default"].hide),
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                type: "button",
                onClick: function onClick() {
                    return setShow(!show);
                },
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("svg", {
                    style: {
                        width: "1.5em",
                        height: "1.5em"
                    },
                    viewBox: "0 0 24 24",
                    preserveAspectRatio: "xMidYMid meet",
                    strokeWidth: "1.5",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("title", {
                            children: "Settings"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                            lineNumber: 56,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("path", {
                            d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",
                            stroke: "none",
                            fill: "#fff"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                            lineNumber: 57,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                    lineNumber: 50,
                    columnNumber: 5
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                lineNumber: 49,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                children: Object.keys(values).map(function(key) {
                    var _item_min, _item_max, _item_step;
                    var item = values[key];
                    if (!item) return null;
                    if (Array.isArray(item.step)) {
                        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_Option__rspack_import_3.Option, {
                            label: item.label,
                            step: item.step,
                            value: item.value,
                            onChange: function onChange(value) {
                                return update(key, value);
                            }
                        }, key, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                            lineNumber: 71,
                            columnNumber: 8
                        }, _this);
                    }
                    var min = (_item_min = item.min) !== null && _item_min !== void 0 ? _item_min : 0;
                    var max = (_item_max = item.max) !== null && _item_max !== void 0 ? _item_max : 1;
                    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_slider__rspack_import_5["default"], {
                        label: item.label,
                        min: min,
                        max: max,
                        step: (_item_step = item.step) !== null && _item_step !== void 0 ? _item_step : (max - min) / 100,
                        value: item.value,
                        onChange: function onChange(value) {
                            return update(key, value);
                        }
                    }, key, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                        lineNumber: 84,
                        columnNumber: 7
                    }, _this);
                })
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
                lineNumber: 64,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/settings.tsx",
        lineNumber: 42,
        columnNumber: 3
    }, this);
}


},
87491(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport safe */ _slider__rspack_import_0["default"])
});
/* import */ var _slider__rspack_import_0 = __webpack_require__(28798);



},
28798(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Slider)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_ui__rspack_import_1 = __webpack_require__(62430);
/* import */ var _slider_module_css__rspack_import_2 = __webpack_require__(88223);



function Slider(param) {
    var className = param.className, label = param.label, min = param.min, max = param.max, step = param.step, value = param.value, onChange = param.onChange;
    var handleChange = function handleChange(event) {
        var newValue = parseFloat(event.target.value);
        onChange(newValue);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _tolokoban_ui__rspack_import_1.Theme.classNames.join(className, _slider_module_css__rspack_import_2["default"].slider),
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: label
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/slider/slider.tsx",
                        lineNumber: 33,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("strong", {
                            children: value.toFixed(2)
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/slider/slider.tsx",
                            lineNumber: 35,
                            columnNumber: 6
                        }, this)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/slider/slider.tsx",
                        lineNumber: 34,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/slider/slider.tsx",
                lineNumber: 32,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                type: "range",
                step: step,
                min: min,
                max: max,
                value: value,
                onChange: handleChange
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/slider/slider.tsx",
                lineNumber: 38,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/settings/slider/slider.tsx",
        lineNumber: 31,
        columnNumber: 3
    }, this);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL2RlZmF1bHQtc3JjX2NvbXBvbmVudHNfZGVtb19UZ2RfaW5kZXhfdHMuMDdhYjc1MzZmZWNiMmY4My5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL1RnZC90Z2QubW9kdWxlLmNzcz9iNzg3Iiwid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9zZXR0aW5ncy9PcHRpb24vT3B0aW9uLm1vZHVsZS5jc3M/NDhjZSIsIndlYnBhY2s6Ly90b2xva29iYW4udGdkLy4vc3JjL2NvbXBvbmVudHMvc2V0dGluZ3Mvc2V0dGluZ3MubW9kdWxlLmNzcz8xMTllIiwid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9zZXR0aW5ncy9zbGlkZXIvc2xpZGVyLm1vZHVsZS5jc3M/MzJjYiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vVGdkL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9UZ2QvdGdkLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL3NldHRpbmdzL09wdGlvbi9PcHRpb24udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvc2V0dGluZ3MvT3B0aW9uL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvc2V0dGluZ3MvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9zZXR0aW5ncy9zZXR0aW5ncy50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9zZXR0aW5ncy9zbGlkZXIvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9zZXR0aW5ncy9zbGlkZXIvc2xpZGVyLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiVGdkXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLVRnZC10Z2QtbW9kdWxlX1RnZF9NRVNWbXhcIixcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1UZ2QtdGdkLW1vZHVsZV9zY3JlZW5fTndJSHZ1XCIsXCJmdWxsc2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLVRnZC10Z2QtbW9kdWxlX2Z1bGxzY3JlZW5fYUdhMDBJXCIsXCJyZWxhdGl2ZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1UZ2QtdGdkLW1vZHVsZV9yZWxhdGl2ZV9JY3RKN0xcIixcIm92ZXJsYXlcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tVGdkLXRnZC1tb2R1bGVfb3ZlcmxheV93N0VYa2FcIixcImxvYWRpbmdcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tVGdkLXRnZC1tb2R1bGVfbG9hZGluZ19jNFRNRGpcIixcImNhbnZhc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1UZ2QtdGdkLW1vZHVsZV9jYW52YXNfT3ZPN3VYXCIsXCJnaXptb1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1UZ2QtdGdkLW1vZHVsZV9naXptb19yMGU1Q2FcIixcImFjdGlvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tVGdkLXRnZC1tb2R1bGVfYWN0aW9uc19PQmhBMTdcIixcImVuYWJsZWRcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tVGdkLXRnZC1tb2R1bGVfZW5hYmxlZF9keHRuVzZcIixcImVycm9yXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLVRnZC10Z2QtbW9kdWxlX2Vycm9yX3Fnc0ROVVwifTsiLCIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wib3B0aW9uXCI6XCJzcmMtY29tcG9uZW50cy1zZXR0aW5ncy1PcHRpb24tT3B0aW9uLW1vZHVsZV9vcHRpb25fenZXeEhRXCJ9OyIsIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzZXR0aW5nc1wiOlwic3JjLWNvbXBvbmVudHMtc2V0dGluZ3Mtc2V0dGluZ3MtbW9kdWxlX3NldHRpbmdzX08zZVV3MlwiLFwic2hvd1wiOlwic3JjLWNvbXBvbmVudHMtc2V0dGluZ3Mtc2V0dGluZ3MtbW9kdWxlX3Nob3dfZmg2TDJhXCIsXCJoaWRlXCI6XCJzcmMtY29tcG9uZW50cy1zZXR0aW5ncy1zZXR0aW5ncy1tb2R1bGVfaGlkZV9MRnlhWG5cIn07IiwiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNsaWRlclwiOlwic3JjLWNvbXBvbmVudHMtc2V0dGluZ3Mtc2xpZGVyLXNsaWRlci1tb2R1bGVfc2xpZGVyX3U4SGF5bVwifTsiLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vdGdkXCI7XG5leHBvcnQgKiBmcm9tIFwiLi90Z2RcIjtcbiIsImltcG9ydCB7XG5cdFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0dHlwZSBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXRPcHRpb25zLFxuXHR0eXBlIFRnZERhdGFHbGIsXG5cdFRnZFBhaW50ZXJHaXptbyxcblx0dGdkTG9hZEFycmF5QnVmZmVyLFxuXHR0Z2RMb2FkR2xiLFxuXHR0Z2RMb2FkSW1hZ2UsXG5cdHRnZExvYWRUZXh0LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHtcblx0SWNvbkNlbnRlcixcblx0SWNvbkZ1bGxzY3JlZW4sXG5cdEljb25PcmllbnRhdGlvbixcblx0SWNvblBpbixcblx0SWNvblNuYXBzaG90LFxuXHRUaGVtZSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0LCB7IHR5cGUgQ1NTUHJvcGVydGllcyB9IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgeyBTZXR0aW5ncywgdHlwZSBTZXR0aW5nc0RlZmluaXRpb25zIH0gZnJvbSBcIkAvY29tcG9uZW50cy9zZXR0aW5nc1wiXG5pbXBvcnQgU3Bpbm5lciBmcm9tIFwiLi4vLi4vU3Bpbm5lclwiXG5pbXBvcnQgc3R5bGVzIGZyb20gXCIuL3RnZC5tb2R1bGUuY3NzXCJcbmV4cG9ydCBpbnRlcmZhY2UgQXNzZXRzIHtcblx0aW1hZ2U6IFJlY29yZDxzdHJpbmcsIEhUTUxJbWFnZUVsZW1lbnQ+XG5cdGdsYjogUmVjb3JkPHN0cmluZywgVGdkRGF0YUdsYj5cblx0ZGF0YTogUmVjb3JkPHN0cmluZywgQXJyYXlCdWZmZXI+XG5cdHRleHQ6IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cbn1cblxudHlwZSBBc3NldHNUb0xvYWQgPSB7XG5cdFtrZXkgaW4ga2V5b2YgQXNzZXRzXTogUmVjb3JkPHN0cmluZywgc3RyaW5nPlxufVxuXG5pbnRlcmZhY2UgVGdkUHJvcHM8VCBleHRlbmRzIFNldHRpbmdzRGVmaW5pdGlvbnM+IHtcblx0Y2xhc3NOYW1lPzogc3RyaW5nXG5cdG9wdGlvbnM/OiBXZWJHTENvbnRleHRBdHRyaWJ1dGVzXG5cdG9uUmVhZHkoXG5cdFx0c2NlbmU6IFRnZENvbnRleHQsXG5cdFx0YXNzZXRzOiBBc3NldHMsXG5cdCk6IHZvaWQgfCB1bmRlZmluZWQgfCAoKHNldHRpbmdzOiBSZWNvcmQ8a2V5b2YgVCwgbnVtYmVyPikgPT4gdm9pZClcblx0d2lkdGg/OiBzdHJpbmdcblx0aGVpZ2h0Pzogc3RyaW5nXG5cdG5vQm9yZGVyPzogYm9vbGVhblxuXHRnaXptbz86IGJvb2xlYW5cblx0YXNzZXRzPzogUGFydGlhbDxBc3NldHNUb0xvYWQ+XG5cdGNvbnRyb2xsZXI/OiBQYXJ0aWFsPFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdE9wdGlvbnM+XG5cdGNoaWxkcmVuPzogUmVhY3QuUmVhY3ROb2RlXG5cdHNldHRpbmdzPzogVFxuXHRmdWxsc2NyZWVuPzogYm9vbGVhblxufVxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gVGdkPFQgZXh0ZW5kcyBTZXR0aW5nc0RlZmluaXRpb25zPih7XG5cdGNsYXNzTmFtZSxcblx0b3B0aW9ucyxcblx0b25SZWFkeSxcblx0Z2l6bW8gPSBmYWxzZSxcblx0d2lkdGggPSBcIjY0MHB4XCIsXG5cdGhlaWdodCA9IFwiNDgwcHhcIixcblx0bm9Cb3JkZXIgPSBmYWxzZSxcblx0YXNzZXRzLFxuXHRjb250cm9sbGVyLFxuXHRzZXR0aW5ncyxcblx0Y2hpbGRyZW4sXG5cdGZ1bGxzY3JlZW4gPSBmYWxzZSxcbn06IFRnZFByb3BzPFQ+KSB7XG5cdGNvbnN0IHJlZlVwZGF0ZVNldHRpbmdzID0gUmVhY3QudXNlUmVmPFxuXHRcdHZvaWQgfCBudWxsIHwgKChzZXR0aW5nczogUmVjb3JkPGtleW9mIFQsIG51bWJlcj4pID0+IHZvaWQpXG5cdD4obnVsbClcblx0Y29uc3QgW3NldHRpbmdWYWx1ZXMsIHNldFNldHRpbmdWYWx1ZXNdID0gUmVhY3QudXNlU3RhdGUoc2V0dGluZ3MpXG5cdGNvbnN0IHJlZHVjZVNldHRpbmdzID0gUmVhY3QudXNlQ2FsbGJhY2soKCk6IFJlY29yZDxrZXlvZiBULCBudW1iZXI+ID0+IHtcblx0XHRpZiAoIXNldHRpbmdWYWx1ZXMpIHJldHVybiB7fSBhcyBSZWNvcmQ8a2V5b2YgVCwgbnVtYmVyPlxuXHRcdGNvbnN0IHZhbHVlczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9XG5cdFx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMoc2V0dGluZ1ZhbHVlcykpIHtcblx0XHRcdHZhbHVlc1trZXldID0gc2V0dGluZ1ZhbHVlc1trZXldLnZhbHVlXG5cdFx0fVxuXHRcdHJldHVybiB2YWx1ZXMgYXMgUmVjb3JkPGtleW9mIFQsIG51bWJlcj5cblx0fSwgW3NldHRpbmdWYWx1ZXNdKVxuXHRSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuXHRcdGlmIChzZXR0aW5nVmFsdWVzKSB7XG5cdFx0XHRjb25zdCB2YWx1ZXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fVxuXHRcdFx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMoc2V0dGluZ1ZhbHVlcykpIHtcblx0XHRcdFx0dmFsdWVzW2tleV0gPSBzZXR0aW5nVmFsdWVzW2tleV0udmFsdWVcblx0XHRcdH1cblx0XHRcdHJlZlVwZGF0ZVNldHRpbmdzLmN1cnJlbnQ/LihyZWR1Y2VTZXR0aW5ncygpKVxuXHRcdH1cblx0fSwgW3NldHRpbmdWYWx1ZXMsIHJlZHVjZVNldHRpbmdzXSlcblx0Y29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSBSZWFjdC51c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKVxuXHRjb25zdCBbbGFuZHNjYXBlLCBzZXRMYW5kc2NhcGVdID0gUmVhY3QudXNlU3RhdGUodHJ1ZSlcblx0Y29uc3QgW2Z1bGxzY3JlZW5BdmFpbGFibGUsIHNldEZ1bGxzY3JlZW5BdmFpbGFibGVdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXG5cdGNvbnN0IHJlZkNhbnZhcyA9IFJlYWN0LnVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudCB8IG51bGw+KG51bGwpXG5cdGNvbnN0IHJlZlNjcmVlbiA9IFJlYWN0LnVzZVJlZjxIVE1MRGl2RWxlbWVudCB8IG51bGw+KG51bGwpXG5cdGNvbnN0IHJlZk9yYml0ZXIgPSBSZWFjdC51c2VSZWY8VGdkQ29udHJvbGxlckNhbWVyYU9yYml0IHwgbnVsbD4obnVsbClcblx0Y29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gUmVhY3QudXNlU3RhdGUodHJ1ZSlcblx0Y29uc3QgbW91bnRDYW52YXMgPSAoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkgPT4ge1xuXHRcdGlmICghY2FudmFzKSByZXR1cm5cblxuXHRcdGlmIChyZWZDYW52YXMuY3VycmVudCkgcmV0dXJuXG5cblx0XHRyZWZDYW52YXMuY3VycmVudCA9IGNhbnZhc1xuXHRcdGlmIChnaXptbyAmJiBvcHRpb25zKSBvcHRpb25zLmFscGhhID0gZmFsc2Vcblx0XHRjb25zdCBjb250ZXh0ID0gbmV3IFRnZENvbnRleHQoY2FudmFzLCB7XG5cdFx0XHRhbHBoYTogZmFsc2UsXG5cdFx0XHQuLi5vcHRpb25zLFxuXHRcdH0pXG5cdFx0cmVmQ29udGV4dC5jdXJyZW50ID0gY29udGV4dFxuXHRcdHNldExvYWRpbmcodHJ1ZSlcblx0XHRsb2FkQXNzZXRzKGFzc2V0cylcblx0XHRcdC50aGVuKChsb2FkZWRBc3NldHM6IEFzc2V0cykgPT4ge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGlmIChjb250cm9sbGVyKSB7XG5cdFx0XHRcdFx0XHRjb25zdCBvcmJpdGVyID0gbmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XG5cdFx0XHRcdFx0XHRcdGRlYnVnOiB0cnVlLFxuXHRcdFx0XHRcdFx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0XHRcdFx0XHRcdGluZXJ0aWFab29tOiA1MDAsXG5cdFx0XHRcdFx0XHRcdGluZXJ0aWFQYW5uaW5nOiA1MDAsXG5cdFx0XHRcdFx0XHRcdC4uLmNvbnRyb2xsZXIsXG5cdFx0XHRcdFx0XHR9KVxuXHRcdFx0XHRcdFx0cmVmT3JiaXRlci5jdXJyZW50ID0gb3JiaXRlclxuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRyZWZVcGRhdGVTZXR0aW5ncy5jdXJyZW50ID0gb25SZWFkeShjb250ZXh0LCBsb2FkZWRBc3NldHMpXG5cdFx0XHRcdFx0cmVmVXBkYXRlU2V0dGluZ3MuY3VycmVudD8uKHJlZHVjZVNldHRpbmdzKCkpXG5cdFx0XHRcdFx0aWYgKGdpem1vKSB7XG5cdFx0XHRcdFx0XHRjb250ZXh0LmFkZChuZXcgVGdkUGFpbnRlckdpem1vKGNvbnRleHQpKVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRjb250ZXh0LmRlYnVnSGllcmFyY2h5KClcblx0XHRcdFx0XHRjb250ZXh0LnBhaW50KClcblx0XHRcdFx0fSBjYXRjaCAoZXgpIHtcblx0XHRcdFx0XHRzZXRFcnJvcihleCBpbnN0YW5jZW9mIEVycm9yID8gZXgubWVzc2FnZSA6IEpTT04uc3RyaW5naWZ5KGV4KSlcblx0XHRcdFx0XHRjb25zb2xlLmVycm9yKGV4KVxuXHRcdFx0XHR9XG5cdFx0XHRcdHNldExvYWRpbmcoZmFsc2UpXG5cdFx0XHR9KVxuXHRcdFx0LmNhdGNoKChleCkgPT4ge1xuXHRcdFx0XHRjb25zb2xlLmVycm9yKFwiVW5hYmxlIHRvIGluaXRpYWxpemUgdGhlIHNjZW5lIVwiLCBleClcblx0XHRcdFx0c2V0TG9hZGluZyhmYWxzZSlcblx0XHRcdH0pXG5cdH1cblx0Y29uc3QgaGFuZGxlRnVsbHNjcmVlbiA9ICgpID0+IHtcblx0XHRjb25zdCBkaXYgPSByZWZTY3JlZW4uY3VycmVudFxuXHRcdGlmICghZGl2KSByZXR1cm5cblxuXHRcdGRpdi5yZXF1ZXN0RnVsbHNjcmVlbigpXG5cdH1cblx0Y29uc3QgaGFuZGxlU2NyZWVuc2hvdCA9IGFzeW5jKCkgPT4ge1xuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG5cdFx0aWYgKCFjb250ZXh0KSByZXR1cm5cblxuICAgICAgICBjb25zdCBleHQgPSBcIndlYnBcIlxuXHRcdGNvbnN0IGltZyA9IGF3YWl0IGNvbnRleHQudGFrZVNuYXBzaG90KHtcbiAgICAgICAgICAgIHR5cGU6IGBpbWFnZS8ke2V4dH1gXG4gICAgICAgIH0pXG4gICAgICAgIGNvbnN0IGEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYVwiKVxuICAgICAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGEpXG4gICAgICAgIGEuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiXG4gICAgICAgIGEuaHJlZiA9IGltZy5zcmNcbiAgICAgICAgYS5kb3dubG9hZCA9IGBzbmFwc2hvdC4ke2V4dH1gXG4gICAgICAgIGEuY2xpY2soKVxuICAgICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBkb2N1bWVudC5ib2R5LnJlbW92ZUNoaWxkKGEpLCAzMDAwMClcblx0fVxuXHRjb25zdCBoYW5kbGVTZXRDYW1lcmFSZXN0UG9zaXRpb24gPSAoKSA9PiB7XG5cdFx0Y29uc3Qgb3JiaXRlciA9IHJlZk9yYml0ZXIuY3VycmVudFxuXHRcdGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcblx0XHRpZiAoIWNvbnRleHQgfHwgIW9yYml0ZXIpIHJldHVyblxuXG5cdFx0b3JiaXRlci5jYW1lcmFJbml0aWFsU3RhdGUgPSBjb250ZXh0LmNhbWVyYS5nZXRDdXJyZW50U3RhdGUoKVxuXHRcdG9yYml0ZXIuem9vbSA9IDFcblx0fVxuXHRjb25zdCBoYW5kbGVSZXNldENhbWVyYSA9ICgpID0+IHtcblx0XHRjb25zdCBvcmJpdGVyID0gcmVmT3JiaXRlci5jdXJyZW50XG5cdFx0aWYgKCFvcmJpdGVyIHx8ICFjb250cm9sbGVyKSByZXR1cm5cblxuXHRcdG9yYml0ZXIucmVzZXQoKGNvbnRyb2xsZXIuaW5lcnRpYU9yYml0ID8/IDUwMCkgKiAxZS0zKVxuXHR9XG5cdFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG5cdFx0Y29uc3QgY2FudmFzID0gcmVmQ2FudmFzLmN1cnJlbnRcblx0XHRjb25zdCBzY2VuZSA9IHJlZkNvbnRleHQuY3VycmVudFxuXHRcdGlmICghY2FudmFzIHx8ICFzY2VuZSkgcmV0dXJuXG5cblx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoKSA9PiBzY2VuZS5wYWludCgpKVxuXHRcdG9ic2VydmVyLm9ic2VydmUoY2FudmFzKVxuXHRcdGlmICghY2FudmFzLnJlcXVlc3RGdWxsc2NyZWVuKSB7XG5cdFx0XHRjYW52YXMucmVxdWVzdEZ1bGxzY3JlZW4gPSAoY2FudmFzIGFzIHVua25vd24gYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pW1xuXHRcdFx0XHRcIndlYmtpdFJlcXVlc3RGdWxsc2NyZWVuXCJcblx0XHRcdF0gYXMgKG9wdGlvbnM/OiBGdWxsc2NyZWVuT3B0aW9ucykgPT4gUHJvbWlzZTx2b2lkPlxuXHRcdH1cblx0XHRzZXRGdWxsc2NyZWVuQXZhaWxhYmxlKEJvb2xlYW4oY2FudmFzLnJlcXVlc3RGdWxsc2NyZWVuKSlcblx0XHRyZXR1cm4gKCkgPT4gb2JzZXJ2ZXIudW5vYnNlcnZlKGNhbnZhcylcblx0fSwgW3JlZkNvbnRleHQuY3VycmVudCwgcmVmQ2FudmFzLmN1cnJlbnRdKVxuXG5cdGlmIChub0JvcmRlciB8fCBmdWxsc2NyZWVuKSB7XG5cdFx0Y29uc3Qgc3R5bGU6IENTU1Byb3BlcnRpZXMgPSBmdWxsc2NyZWVuXG5cdFx0XHQ/IHt9XG5cdFx0XHQ6IHNjcmVlblN0eWxlKGxhbmRzY2FwZSwgd2lkdGgsIGhlaWdodClcblx0XHRyZXR1cm4gKFxuXHRcdFx0PGRpdlxuXHRcdFx0XHRyZWY9e3JlZlNjcmVlbn1cblx0XHRcdFx0Y2xhc3NOYW1lPXtUaGVtZS5jbGFzc05hbWVzLmpvaW4oXG5cdFx0XHRcdFx0c3R5bGVzLnNjcmVlbixcblx0XHRcdFx0XHRmdWxsc2NyZWVuICYmIHN0eWxlcy5mdWxsc2NyZWVuLFxuXHRcdFx0XHQpfVxuXHRcdFx0XHRzdHlsZT17c3R5bGV9XG5cdFx0XHQ+XG5cdFx0XHRcdDxjYW52YXMgY2xhc3NOYW1lPXtzdHlsZXMuY2FudmFzfSByZWY9e21vdW50Q2FudmFzfSAvPlxuXHRcdFx0XHR7c2V0dGluZ1ZhbHVlcyAmJiAoXG5cdFx0XHRcdFx0PFNldHRpbmdzPFQ+IHZhbHVlcz17c2V0dGluZ1ZhbHVlc30gb25DaGFuZ2U9e3NldFNldHRpbmdWYWx1ZXN9IC8+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHtlcnJvciAmJiA8ZGl2IGNsYXNzTmFtZT17c3R5bGVzLmVycm9yfT57ZXJyb3J9PC9kaXY+fVxuXHRcdFx0PC9kaXY+XG5cdFx0KVxuXHR9XG5cblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17VGhlbWUuY2xhc3NOYW1lcy5qb2luKGNsYXNzTmFtZSwgc3R5bGVzLlRnZCl9PlxuXHRcdFx0PGRpdlxuXHRcdFx0XHRjbGFzc05hbWU9e1RoZW1lLmNsYXNzTmFtZXMuam9pbihcblx0XHRcdFx0XHRzdHlsZXMuYWN0aW9ucyxcblx0XHRcdFx0XHQhbG9hZGluZyAmJiBzdHlsZXMuZW5hYmxlZCxcblx0XHRcdFx0KX1cblx0XHRcdD5cblx0XHRcdFx0PGRpdiB0aXRsZT1cIlN3aXRjaCBsYW5kc2NhcGUgLyBwb3J0cmFpdFwiPlxuXHRcdFx0XHRcdDxJY29uT3JpZW50YXRpb24gb25DbGljaz17KCkgPT4gc2V0TGFuZHNjYXBlKCFsYW5kc2NhcGUpfSAvPlxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PGRpdiB0aXRsZT1cIlRha2UgYSBzbmFwc2hvdCBvZiB0aGUgc2NlbmVcIj5cblx0XHRcdFx0XHQ8SWNvblNuYXBzaG90IG9uQ2xpY2s9e2hhbmRsZVNjcmVlbnNob3R9IC8+XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHR7ZnVsbHNjcmVlbkF2YWlsYWJsZSAmJiAoXG5cdFx0XHRcdFx0PGRpdiB0aXRsZT1cIkdvIGZ1bGxzY3JlZW5cIj5cblx0XHRcdFx0XHRcdDxJY29uRnVsbHNjcmVlbiBvbkNsaWNrPXtoYW5kbGVGdWxsc2NyZWVufSAvPlxuXHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7Y29udHJvbGxlciAmJiAoXG5cdFx0XHRcdFx0PD5cblx0XHRcdFx0XHRcdDxkaXYgdGl0bGU9XCJTYXZlIGN1cnJlbnQgY2FtZXJhIHBvc2l0aW9uXCI+XG5cdFx0XHRcdFx0XHRcdDxJY29uUGluIG9uQ2xpY2s9e2hhbmRsZVNldENhbWVyYVJlc3RQb3NpdGlvbn0gLz5cblx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdFx0PGRpdiB0aXRsZT1cIlJlc3RvcmUgY2FtZXJhIHRvIHByZXZpb3VzbHkgc2F2ZWQgcG9zaXRpb25cIj5cblx0XHRcdFx0XHRcdFx0PEljb25DZW50ZXIgb25DbGljaz17aGFuZGxlUmVzZXRDYW1lcmF9IC8+XG5cdFx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8Lz5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e3N0eWxlcy5yZWxhdGl2ZX0+XG5cdFx0XHRcdDxkaXZcblx0XHRcdFx0XHRyZWY9e3JlZlNjcmVlbn1cblx0XHRcdFx0XHRjbGFzc05hbWU9e3N0eWxlcy5zY3JlZW59XG5cdFx0XHRcdFx0c3R5bGU9e3NjcmVlblN0eWxlKGxhbmRzY2FwZSwgd2lkdGgsIGhlaWdodCl9XG5cdFx0XHRcdD5cblx0XHRcdFx0XHQ8Y2FudmFzIGNsYXNzTmFtZT17c3R5bGVzLmNhbnZhc30gcmVmPXttb3VudENhbnZhc30gLz5cblx0XHRcdFx0XHR7c2V0dGluZ1ZhbHVlcyAmJiAoXG5cdFx0XHRcdFx0XHQ8U2V0dGluZ3M8VD4gdmFsdWVzPXtzZXR0aW5nVmFsdWVzfSBvbkNoYW5nZT17c2V0U2V0dGluZ1ZhbHVlc30gLz5cblx0XHRcdFx0XHQpfVxuXHRcdFx0XHRcdHtlcnJvciAmJiA8ZGl2IGNsYXNzTmFtZT17c3R5bGVzLmVycm9yfT57ZXJyb3J9PC9kaXY+fVxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PGRpdlxuXHRcdFx0XHRcdGNsYXNzTmFtZT17VGhlbWUuY2xhc3NOYW1lcy5qb2luKFxuXHRcdFx0XHRcdFx0c3R5bGVzLm92ZXJsYXksXG5cdFx0XHRcdFx0XHRsb2FkaW5nICYmIHN0eWxlcy5sb2FkaW5nLFxuXHRcdFx0XHRcdCl9XG5cdFx0XHRcdD5cblx0XHRcdFx0XHQ8U3Bpbm5lciAvPlxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0e2NoaWxkcmVufVxuXHRcdFx0PC9kaXY+XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuLyoqXG4gKiBXaGVuIGJvdGggZGltZW5zaW9ucyBhcmUgaW4gcGl4ZWxzLCB0aGV5IGFyZSB1c2VkIGFzIGEgbWF4aW11bSB3aWR0aCBhbmQgYW5cbiAqIGFzcGVjdCByYXRpbzogdGhlIHNjcmVlbiBzaHJpbmtzIHRvIGZpdCBuYXJyb3cgY29udGFpbmVycyAoc2VlIGAuc2NyZWVuYCBpblxuICogYHRnZC5tb2R1bGUuY3NzYCkuIE90aGVyIHVuaXRzIChgJWAsIGBlbWAsIC4uLikgYXJlIHVzZWQgYXMgaXMuXG4gKi9cbmZ1bmN0aW9uIHNjcmVlblN0eWxlKFxuXHRsYW5kc2NhcGU6IGJvb2xlYW4sXG5cdHdpZHRoOiBzdHJpbmcsXG5cdGhlaWdodDogc3RyaW5nLFxuKTogQ1NTUHJvcGVydGllcyB7XG5cdGNvbnN0IHcgPSBsYW5kc2NhcGUgPyB3aWR0aCA6IGhlaWdodFxuXHRjb25zdCBoID0gbGFuZHNjYXBlID8gaGVpZ2h0IDogd2lkdGhcblx0Y29uc3QgcHhXID0gcGFyc2VQaXhlbHModylcblx0Y29uc3QgcHhIID0gcGFyc2VQaXhlbHMoaClcblx0aWYgKHB4VyA9PT0gbnVsbCB8fCBweEggPT09IG51bGwpIHJldHVybiB7IHdpZHRoOiB3LCBoZWlnaHQ6IGggfVxuXG5cdHJldHVybiB7IHdpZHRoOiB3LCBhc3BlY3RSYXRpbzogYCR7cHhXfSAvICR7cHhIfWAgfVxufVxuXG5mdW5jdGlvbiBwYXJzZVBpeGVscyh2YWx1ZTogc3RyaW5nKTogbnVtYmVyIHwgbnVsbCB7XG5cdGNvbnN0IG1hdGNoID0gL15cXHMqKFswLTkuXSspXFxzKnB4XFxzKiQvLmV4ZWModmFsdWUpXG5cdGlmICghbWF0Y2gpIHJldHVybiBudWxsXG5cblx0Y29uc3QgcGl4ZWxzID0gTnVtYmVyKG1hdGNoWzFdKVxuXHRyZXR1cm4gTnVtYmVyLmlzRmluaXRlKHBpeGVscykgJiYgcGl4ZWxzID4gMCA/IHBpeGVscyA6IG51bGxcbn1cblxuYXN5bmMgZnVuY3Rpb24gbG9hZEFzc2V0cyh7XG5cdGdsYixcblx0ZGF0YSxcblx0dGV4dCxcblx0aW1hZ2UsXG59OiBQYXJ0aWFsPEFzc2V0c1RvTG9hZD4gPSB7fSk6IFByb21pc2U8QXNzZXRzPiB7XG5cdGNvbnN0IGFzc2V0czogQXNzZXRzID0ge1xuXHRcdGdsYjoge30sXG5cdFx0ZGF0YToge30sXG5cdFx0dGV4dDoge30sXG5cdFx0aW1hZ2U6IHt9LFxuXHR9XG5cdGNvbnN0IGxvYWRlcnM6IEFycmF5PCgpID0+IFByb21pc2U8dm9pZD4+ID0gW11cblx0aWYgKGltYWdlKSB7XG5cdFx0T2JqZWN0LmtleXMoaW1hZ2UpLmZvckVhY2goKGtleSkgPT4ge1xuXHRcdFx0bG9hZGVycy5wdXNoKGFzeW5jICgpID0+IHtcblx0XHRcdFx0Y29uc3QgdXJsID0gaW1hZ2Vba2V5XVxuXHRcdFx0XHRjb25zb2xlLmxvZyhcIkxvYWRpbmcgaW1hZ2U6XCIsIHVybClcblx0XHRcdFx0Y29uc3QgYXNzZXQgPSBhd2FpdCB0Z2RMb2FkSW1hZ2UodXJsKVxuXHRcdFx0XHRpZiAoYXNzZXQpIGFzc2V0cy5pbWFnZVtrZXldID0gYXNzZXRcblx0XHRcdH0pXG5cdFx0fSlcblx0fVxuXHRpZiAoZ2xiKSB7XG5cdFx0T2JqZWN0LmtleXMoZ2xiKS5mb3JFYWNoKChrZXkpID0+IHtcblx0XHRcdGxvYWRlcnMucHVzaChhc3luYyAoKSA9PiB7XG5cdFx0XHRcdGNvbnN0IHVybCA9IGdsYltrZXldXG5cdFx0XHRcdGNvbnNvbGUubG9nKFwiTG9hZGluZyBHTEI6XCIsIHVybClcblx0XHRcdFx0Y29uc3QgYXNzZXQgPSBhd2FpdCB0Z2RMb2FkR2xiKHVybClcblx0XHRcdFx0aWYgKGFzc2V0KSBhc3NldHMuZ2xiW2tleV0gPSBhc3NldFxuXHRcdFx0fSlcblx0XHR9KVxuXHR9XG5cdGlmIChkYXRhKSB7XG5cdFx0T2JqZWN0LmtleXMoZGF0YSkuZm9yRWFjaCgoa2V5KSA9PiB7XG5cdFx0XHRsb2FkZXJzLnB1c2goYXN5bmMgKCkgPT4ge1xuXHRcdFx0XHRjb25zdCB1cmwgPSBkYXRhW2tleV1cblx0XHRcdFx0Y29uc3QgYXNzZXQgPSBhd2FpdCB0Z2RMb2FkQXJyYXlCdWZmZXIodXJsKVxuXHRcdFx0XHRpZiAoYXNzZXQpIGFzc2V0cy5kYXRhW2tleV0gPSBhc3NldFxuXHRcdFx0fSlcblx0XHR9KVxuXHR9XG5cdGlmICh0ZXh0KSB7XG5cdFx0T2JqZWN0LmtleXModGV4dCkuZm9yRWFjaCgoa2V5KSA9PiB7XG5cdFx0XHRsb2FkZXJzLnB1c2goYXN5bmMgKCkgPT4ge1xuXHRcdFx0XHRjb25zdCB1cmwgPSB0ZXh0W2tleV1cblx0XHRcdFx0Y29uc3QgYXNzZXQgPSBhd2FpdCB0Z2RMb2FkVGV4dCh1cmwpXG5cdFx0XHRcdGlmIChhc3NldCkgYXNzZXRzLnRleHRba2V5XSA9IGFzc2V0XG5cdFx0XHR9KVxuXHRcdH0pXG5cdH1cblx0YXdhaXQgUHJvbWlzZS5hbGwobG9hZGVycy5tYXAoKGxvYWRlcikgPT4gbG9hZGVyKCkpKVxuXHRyZXR1cm4gYXNzZXRzXG59XG4iLCJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tIFwicmVhY3RcIjtcblxuaW1wb3J0IFN0eWxlcyBmcm9tIFwiLi9PcHRpb24ubW9kdWxlLmNzc1wiO1xuaW1wb3J0IHsgVmlld0xhYmVsLCBWaWV3T3B0aW9ucyB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCI7XG5cbmV4cG9ydCB0eXBlIE9wdGlvblByb3BzID0ge1xuXHRsYWJlbDogc3RyaW5nO1xuXHR2YWx1ZTogbnVtYmVyO1xuXHRvbkNoYW5nZSh2YWx1ZTogbnVtYmVyKTogdm9pZDtcblx0c3RlcDogc3RyaW5nW107XG59O1xuXG5leHBvcnQgZnVuY3Rpb24gT3B0aW9uKHsgbGFiZWwsIHZhbHVlLCBvbkNoYW5nZSwgc3RlcCB9OiBPcHRpb25Qcm9wcykge1xuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZXMub3B0aW9ufT5cblx0XHRcdDxWaWV3TGFiZWw+e2xhYmVsfTwvVmlld0xhYmVsPlxuXHRcdFx0PFZpZXdPcHRpb25zIHZhbHVlPXtgJHt2YWx1ZX1gfSBvbkNoYW5nZT17KHYpID0+IG9uQ2hhbmdlKHBhcnNlRmxvYXQodikpfT5cblx0XHRcdFx0e3N0ZXAubWFwKChjYXB0aW9uLCBpbmRleCkgPT4gKFxuXHRcdFx0XHRcdDxkaXYga2V5PXtpbmRleH0+e2NhcHRpb259PC9kaXY+XG5cdFx0XHRcdCkpfVxuXHRcdFx0PC9WaWV3T3B0aW9ucz5cblx0XHQ8L2Rpdj5cblx0KTtcbn1cbiIsImV4cG9ydCAqIGZyb20gXCIuL09wdGlvblwiO1xuIiwiZXhwb3J0ICogZnJvbSBcIi4vc2V0dGluZ3NcIjtcbiIsImltcG9ydCB7IFRoZW1lIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgeyBPcHRpb24gfSBmcm9tIFwiLi9PcHRpb25cIlxuaW1wb3J0IHN0eWxlcyBmcm9tIFwiLi9zZXR0aW5ncy5tb2R1bGUuY3NzXCJcbmltcG9ydCBTbGlkZXIgZnJvbSBcIi4vc2xpZGVyXCJcblxuZXhwb3J0IHR5cGUgU2V0dGluZ3NEZWZpbml0aW9ucyA9IFJlY29yZDxcblx0c3RyaW5nLFxuXHR7XG5cdFx0dmFsdWU6IG51bWJlclxuXHRcdGxhYmVsOiBzdHJpbmdcblx0XHRtaW4/OiBudW1iZXJcblx0XHRtYXg/OiBudW1iZXJcblx0XHRzdGVwPzogbnVtYmVyIHwgc3RyaW5nW11cblx0fVxuPlxuXG5leHBvcnQgaW50ZXJmYWNlIFNldHRpbmdzUHJvcHM8VCBleHRlbmRzIFNldHRpbmdzRGVmaW5pdGlvbnM+IHtcblx0Y2xhc3NOYW1lPzogc3RyaW5nXG5cdHZhbHVlczogVFxuXHRvbkNoYW5nZSh2YWx1ZXM6IFQpOiB2b2lkXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBTZXR0aW5nczxUIGV4dGVuZHMgU2V0dGluZ3NEZWZpbml0aW9ucz4oe1xuXHRjbGFzc05hbWUsXG5cdHZhbHVlcyxcblx0b25DaGFuZ2UsXG59OiBTZXR0aW5nc1Byb3BzPFQ+KSB7XG5cdGNvbnN0IFtzaG93LCBzZXRTaG93XSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB1cGRhdGUgPSAoa2V5OiBzdHJpbmcsIHZhbHVlOiBudW1iZXIpID0+IHtcblx0XHRjb25zdCBuZXdWYWx1ZXMgPSB7XG5cdFx0XHQuLi52YWx1ZXMsXG5cdFx0XHRba2V5XToge1xuXHRcdFx0XHQuLi52YWx1ZXNba2V5XSxcblx0XHRcdFx0dmFsdWUsXG5cdFx0XHR9LFxuXHRcdH1cblx0XHRvbkNoYW5nZShuZXdWYWx1ZXMpXG5cdH1cblxuXHRyZXR1cm4gKFxuXHRcdDxkaXZcblx0XHRcdGNsYXNzTmFtZT17VGhlbWUuY2xhc3NOYW1lcy5qb2luKFxuXHRcdFx0XHRjbGFzc05hbWUsXG5cdFx0XHRcdHN0eWxlcy5zZXR0aW5ncyxcblx0XHRcdFx0c2hvdyA/IHN0eWxlcy5zaG93IDogc3R5bGVzLmhpZGUsXG5cdFx0XHQpfVxuXHRcdD5cblx0XHRcdDxidXR0b24gdHlwZT1cImJ1dHRvblwiIG9uQ2xpY2s9eygpID0+IHNldFNob3coIXNob3cpfT5cblx0XHRcdFx0PHN2Z1xuXHRcdFx0XHRcdHN0eWxlPXt7IHdpZHRoOiBcIjEuNWVtXCIsIGhlaWdodDogXCIxLjVlbVwiIH19XG5cdFx0XHRcdFx0dmlld0JveD1cIjAgMCAyNCAyNFwiXG5cdFx0XHRcdFx0cHJlc2VydmVBc3BlY3RSYXRpbz1cInhNaWRZTWlkIG1lZXRcIlxuXHRcdFx0XHRcdHN0cm9rZVdpZHRoPVwiMS41XCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDx0aXRsZT5TZXR0aW5nczwvdGl0bGU+XG5cdFx0XHRcdFx0PHBhdGhcblx0XHRcdFx0XHRcdGQ9XCJNMTIsMTUuNUEzLjUsMy41IDAgMCwxIDguNSwxMkEzLjUsMy41IDAgMCwxIDEyLDguNUEzLjUsMy41IDAgMCwxIDE1LjUsMTJBMy41LDMuNSAwIDAsMSAxMiwxNS41TTE5LjQzLDEyLjk3QzE5LjQ3LDEyLjY1IDE5LjUsMTIuMzMgMTkuNSwxMkMxOS41LDExLjY3IDE5LjQ3LDExLjM0IDE5LjQzLDExTDIxLjU0LDkuMzdDMjEuNzMsOS4yMiAyMS43OCw4Ljk1IDIxLjY2LDguNzNMMTkuNjYsNS4yN0MxOS41NCw1LjA1IDE5LjI3LDQuOTYgMTkuMDUsNS4wNUwxNi41Niw2LjA1QzE2LjA0LDUuNjYgMTUuNSw1LjMyIDE0Ljg3LDUuMDdMMTQuNSwyLjQyQzE0LjQ2LDIuMTggMTQuMjUsMiAxNCwySDEwQzkuNzUsMiA5LjU0LDIuMTggOS41LDIuNDJMOS4xMyw1LjA3QzguNSw1LjMyIDcuOTYsNS42NiA3LjQ0LDYuMDVMNC45NSw1LjA1QzQuNzMsNC45NiA0LjQ2LDUuMDUgNC4zNCw1LjI3TDIuMzQsOC43M0MyLjIxLDguOTUgMi4yNyw5LjIyIDIuNDYsOS4zN0w0LjU3LDExQzQuNTMsMTEuMzQgNC41LDExLjY3IDQuNSwxMkM0LjUsMTIuMzMgNC41MywxMi42NSA0LjU3LDEyLjk3TDIuNDYsMTQuNjNDMi4yNywxNC43OCAyLjIxLDE1LjA1IDIuMzQsMTUuMjdMNC4zNCwxOC43M0M0LjQ2LDE4Ljk1IDQuNzMsMTkuMDMgNC45NSwxOC45NUw3LjQ0LDE3Ljk0QzcuOTYsMTguMzQgOC41LDE4LjY4IDkuMTMsMTguOTNMOS41LDIxLjU4QzkuNTQsMjEuODIgOS43NSwyMiAxMCwyMkgxNEMxNC4yNSwyMiAxNC40NiwyMS44MiAxNC41LDIxLjU4TDE0Ljg3LDE4LjkzQzE1LjUsMTguNjcgMTYuMDQsMTguMzQgMTYuNTYsMTcuOTRMMTkuMDUsMTguOTVDMTkuMjcsMTkuMDMgMTkuNTQsMTguOTUgMTkuNjYsMTguNzNMMjEuNjYsMTUuMjdDMjEuNzgsMTUuMDUgMjEuNzMsMTQuNzggMjEuNTQsMTQuNjNMMTkuNDMsMTIuOTdaXCJcblx0XHRcdFx0XHRcdHN0cm9rZT1cIm5vbmVcIlxuXHRcdFx0XHRcdFx0ZmlsbD1cIiNmZmZcIlxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdDwvc3ZnPlxuXHRcdFx0PC9idXR0b24+XG5cdFx0XHQ8ZGl2PlxuXHRcdFx0XHR7T2JqZWN0LmtleXModmFsdWVzKS5tYXAoKGtleSkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IGl0ZW0gPSB2YWx1ZXNba2V5XVxuXHRcdFx0XHRcdGlmICghaXRlbSkgcmV0dXJuIG51bGxcblxuXHRcdFx0XHRcdGlmIChBcnJheS5pc0FycmF5KGl0ZW0uc3RlcCkpIHtcblx0XHRcdFx0XHRcdHJldHVybiAoXG5cdFx0XHRcdFx0XHRcdDxPcHRpb25cblx0XHRcdFx0XHRcdFx0XHRrZXk9e2tleX1cblx0XHRcdFx0XHRcdFx0XHRsYWJlbD17aXRlbS5sYWJlbH1cblx0XHRcdFx0XHRcdFx0XHRzdGVwPXtpdGVtLnN0ZXB9XG5cdFx0XHRcdFx0XHRcdFx0dmFsdWU9e2l0ZW0udmFsdWV9XG5cdFx0XHRcdFx0XHRcdFx0b25DaGFuZ2U9eyh2YWx1ZSkgPT4gdXBkYXRlKGtleSwgdmFsdWUpfVxuXHRcdFx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdFx0KVxuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdGNvbnN0IG1pbiA9IGl0ZW0ubWluID8/IDBcblx0XHRcdFx0XHRjb25zdCBtYXggPSBpdGVtLm1heCA/PyAxXG5cdFx0XHRcdFx0cmV0dXJuIChcblx0XHRcdFx0XHRcdDxTbGlkZXJcblx0XHRcdFx0XHRcdFx0a2V5PXtrZXl9XG5cdFx0XHRcdFx0XHRcdGxhYmVsPXtpdGVtLmxhYmVsfVxuXHRcdFx0XHRcdFx0XHRtaW49e21pbn1cblx0XHRcdFx0XHRcdFx0bWF4PXttYXh9XG5cdFx0XHRcdFx0XHRcdHN0ZXA9e2l0ZW0uc3RlcCA/PyAobWF4IC0gbWluKSAvIDEwMH1cblx0XHRcdFx0XHRcdFx0dmFsdWU9e2l0ZW0udmFsdWV9XG5cdFx0XHRcdFx0XHRcdG9uQ2hhbmdlPXsodmFsdWUpID0+IHVwZGF0ZShrZXksIHZhbHVlKX1cblx0XHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0KVxuXHRcdFx0XHR9KX1cblx0XHRcdDwvZGl2PlxuXHRcdDwvZGl2PlxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vc2xpZGVyXCI7XG4iLCJpbXBvcnQgdHlwZSBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IFRoZW1lIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIjtcblxuaW1wb3J0IHN0eWxlcyBmcm9tIFwiLi9zbGlkZXIubW9kdWxlLmNzc1wiO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNsaWRlclByb3BzIHtcblx0Y2xhc3NOYW1lPzogc3RyaW5nO1xuXHRsYWJlbDogc3RyaW5nO1xuXHRtaW46IG51bWJlcjtcblx0bWF4OiBudW1iZXI7XG5cdHN0ZXA6IG51bWJlcjtcblx0dmFsdWU6IG51bWJlcjtcblx0b25DaGFuZ2UodmFsdWU6IG51bWJlcik6IHZvaWQ7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFNsaWRlcih7XG5cdGNsYXNzTmFtZSxcblx0bGFiZWwsXG5cdG1pbixcblx0bWF4LFxuXHRzdGVwLFxuXHR2YWx1ZSxcblx0b25DaGFuZ2UsXG59OiBTbGlkZXJQcm9wcykge1xuXHRjb25zdCBoYW5kbGVDaGFuZ2UgPSAoZXZlbnQ6IFJlYWN0LkNoYW5nZUV2ZW50PEhUTUxJbnB1dEVsZW1lbnQ+KTogdm9pZCA9PiB7XG5cdFx0Y29uc3QgbmV3VmFsdWUgPSBwYXJzZUZsb2F0KGV2ZW50LnRhcmdldC52YWx1ZSk7XG5cdFx0b25DaGFuZ2UobmV3VmFsdWUpO1xuXHR9O1xuXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e1RoZW1lLmNsYXNzTmFtZXMuam9pbihjbGFzc05hbWUsIHN0eWxlcy5zbGlkZXIpfT5cblx0XHRcdDxkaXY+XG5cdFx0XHRcdDxkaXY+e2xhYmVsfTwvZGl2PlxuXHRcdFx0XHQ8ZGl2PlxuXHRcdFx0XHRcdDxzdHJvbmc+e3ZhbHVlLnRvRml4ZWQoMil9PC9zdHJvbmc+XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0PC9kaXY+XG5cdFx0XHQ8aW5wdXRcblx0XHRcdFx0dHlwZT1cInJhbmdlXCJcblx0XHRcdFx0c3RlcD17c3RlcH1cblx0XHRcdFx0bWluPXttaW59XG5cdFx0XHRcdG1heD17bWF4fVxuXHRcdFx0XHR2YWx1ZT17dmFsdWV9XG5cdFx0XHRcdG9uQ2hhbmdlPXtoYW5kbGVDaGFuZ2V9XG5cdFx0XHQvPlxuXHRcdDwvZGl2PlxuXHQpO1xufVxuIl0sIm5hbWVzIjpbImRlZmF1bHQiLCJUZ2RDb250ZXh0IiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkUGFpbnRlckdpem1vIiwidGdkTG9hZEFycmF5QnVmZmVyIiwidGdkTG9hZEdsYiIsInRnZExvYWRJbWFnZSIsInRnZExvYWRUZXh0IiwiSWNvbkNlbnRlciIsIkljb25GdWxsc2NyZWVuIiwiSWNvbk9yaWVudGF0aW9uIiwiSWNvblBpbiIsIkljb25TbmFwc2hvdCIsIlRoZW1lIiwiUmVhY3QiLCJTZXR0aW5ncyIsIlNwaW5uZXIiLCJzdHlsZXMiLCJUZ2QiLCJwYXJhbSIsImNsYXNzTmFtZSIsIm9wdGlvbnMiLCJvblJlYWR5IiwiZ2l6bW8iLCJ3aWR0aCIsImhlaWdodCIsIm5vQm9yZGVyIiwiYXNzZXRzIiwiY29udHJvbGxlciIsInNldHRpbmdzIiwiY2hpbGRyZW4iLCJmdWxsc2NyZWVuIiwicmVmVXBkYXRlU2V0dGluZ3MiLCJfUmVhY3RfdXNlU3RhdGUiLCJzZXR0aW5nVmFsdWVzIiwic2V0U2V0dGluZ1ZhbHVlcyIsInJlZHVjZVNldHRpbmdzIiwidmFsdWVzIiwiX2l0ZXJhdG9yRXJyb3IiLCJPYmplY3QiLCJrZXkiLCJfUmVhY3RfdXNlU3RhdGUxIiwiZXJyb3IiLCJzZXRFcnJvciIsIl9SZWFjdF91c2VTdGF0ZTIiLCJsYW5kc2NhcGUiLCJzZXRMYW5kc2NhcGUiLCJfUmVhY3RfdXNlU3RhdGUzIiwiZnVsbHNjcmVlbkF2YWlsYWJsZSIsInNldEZ1bGxzY3JlZW5BdmFpbGFibGUiLCJyZWZDb250ZXh0IiwicmVmQ2FudmFzIiwicmVmU2NyZWVuIiwicmVmT3JiaXRlciIsIl9SZWFjdF91c2VTdGF0ZTQiLCJsb2FkaW5nIiwic2V0TG9hZGluZyIsIm1vdW50Q2FudmFzIiwiY2FudmFzIiwiY29udGV4dCIsImxvYWRBc3NldHMiLCJsb2FkZWRBc3NldHMiLCJvcmJpdGVyIiwiZXgiLCJfaW5zdGFuY2VvZiIsIkVycm9yIiwiSlNPTiIsImNvbnNvbGUiLCJoYW5kbGVGdWxsc2NyZWVuIiwiZGl2IiwiaGFuZGxlU2NyZWVuc2hvdCIsImV4dCIsImltZyIsImEiLCJkb2N1bWVudCIsIndpbmRvdyIsImhhbmRsZVNldENhbWVyYVJlc3RQb3NpdGlvbiIsImhhbmRsZVJlc2V0Q2FtZXJhIiwiX2NvbnRyb2xsZXJfaW5lcnRpYU9yYml0Iiwic2NlbmUiLCJvYnNlcnZlciIsIlJlc2l6ZU9ic2VydmVyIiwiQm9vbGVhbiIsInN0eWxlIiwic2NyZWVuU3R5bGUiLCJvbkNsaWNrIiwidyIsImgiLCJweFciLCJwYXJzZVBpeGVscyIsInB4SCIsInZhbHVlIiwibWF0Y2giLCJwaXhlbHMiLCJOdW1iZXIiLCJfcmVmIiwiZ2xiIiwiZGF0YSIsInRleHQiLCJpbWFnZSIsImxvYWRlcnMiLCJ1cmwiLCJhc3NldCIsIlByb21pc2UiLCJsb2FkZXIiLCJTdHlsZXMiLCJWaWV3TGFiZWwiLCJWaWV3T3B0aW9ucyIsIk9wdGlvbiIsImxhYmVsIiwib25DaGFuZ2UiLCJzdGVwIiwib25DaGFuZ2UxIiwidiIsInBhcnNlRmxvYXQiLCJjYXB0aW9uIiwiaW5kZXgiLCJTbGlkZXIiLCJzaG93Iiwic2V0U2hvdyIsInVwZGF0ZSIsIm5ld1ZhbHVlcyIsIl9pdGVtX21pbiIsIl9pdGVtX21heCIsIl9pdGVtX3N0ZXAiLCJpdGVtIiwiQXJyYXkiLCJtaW4iLCJtYXgiLCJoYW5kbGVDaGFuZ2UiLCJldmVudCIsIm5ld1ZhbHVlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLDhwQkFBOHBCLEU7Ozs7Ozs7O0FDRDlxQjtBQUNBLHNEQUFlLENBQUMsc0VBQXNFLEU7Ozs7Ozs7O0FDRHRGO0FBQ0Esc0RBQWUsQ0FBQywrTEFBK0wsRTs7Ozs7Ozs7QUNEL007QUFDQSxzREFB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