"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_filter_glow_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-cb62d1"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
74167(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/helmet.d635f1c712b5efea.glb";

},
98712(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _components_demo_Tgd__rspack_import_4 = __webpack_require__(43475);
/* import */ var _assets_mesh_helmet_glb__rspack_import_5 = __webpack_require__(74167);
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
function _object_without_properties(source, excluded) {
    if (source == null) return {};
    var target = {}, sourceKeys, key, i;
    if (typeof Reflect !== "undefined" && Reflect.ownKeys) {
        sourceKeys = Reflect.ownKeys(Object(source));
        for(i = 0; i < sourceKeys.length; i++){
            key = sourceKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
        return target;
    }
    target = _object_without_properties_loose(source, excluded);
    if (Object.getOwnPropertySymbols) {
        sourceKeys = Object.getOwnPropertySymbols(source);
        for(i = 0; i < sourceKeys.length; i++){
            key = sourceKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
    }
    return target;
}
function _object_without_properties_loose(source, excluded) {
    if (source == null) return {};
    var target = {}, sourceKeys = Object.getOwnPropertyNames(source), key, i;
    for(i = 0; i < sourceKeys.length; i++){
        key = sourceKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
        target[key] = source[key];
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






var DEFAULT_SETTINGS = {
    radius: 0.05,
    strength: 1.5,
    scale: 0.5,
    levels: 5,
    falloff: 0.7,
    threshold: 0,
    knee: 0.5,
    tint: "#fff",
    blend: "additive",
    hdr: false,
    downsampleFilter: "default"
};
function init(context, assets) {
    var _ref, _ref1, _ref2, _ref3;
    var _gltfMaterial_pbrMetallicRoughness_baseColorTexture, _gltfMaterial_pbrMetallicRoughness, _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture, _gltfMaterial_pbrMetallicRoughness1, _gltfMaterial_occlusionTexture, _gltfMaterial_normalTexture, _gltfMaterial_emissiveTexture;
    // #begin Initializing WebGL
    // glTF stores metallic in BLUE and roughness in GREEN.
    var _assets_glb = assets.glb, asset = _assets_glb.helmet;
    var gltfMaterial = asset.getMaterial(0);
    var indexBaseColor = (_ref = (_gltfMaterial_pbrMetallicRoughness = gltfMaterial.pbrMetallicRoughness) === null || _gltfMaterial_pbrMetallicRoughness === void 0 ? void 0 : (_gltfMaterial_pbrMetallicRoughness_baseColorTexture = _gltfMaterial_pbrMetallicRoughness.baseColorTexture) === null || _gltfMaterial_pbrMetallicRoughness_baseColorTexture === void 0 ? void 0 : _gltfMaterial_pbrMetallicRoughness_baseColorTexture.index) !== null && _ref !== void 0 ? _ref : 0;
    var indexMetallicRoughness = (_ref1 = (_gltfMaterial_pbrMetallicRoughness1 = gltfMaterial.pbrMetallicRoughness) === null || _gltfMaterial_pbrMetallicRoughness1 === void 0 ? void 0 : (_gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture = _gltfMaterial_pbrMetallicRoughness1.metallicRoughnessTexture) === null || _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture === void 0 ? void 0 : _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture.index) !== null && _ref1 !== void 0 ? _ref1 : 0;
    var indexOcclusion = (_ref2 = (_gltfMaterial_occlusionTexture = gltfMaterial.occlusionTexture) === null || _gltfMaterial_occlusionTexture === void 0 ? void 0 : _gltfMaterial_occlusionTexture.index) !== null && _ref2 !== void 0 ? _ref2 : 0;
    var indexNormals = (_ref3 = (_gltfMaterial_normalTexture = gltfMaterial.normalTexture) === null || _gltfMaterial_normalTexture === void 0 ? void 0 : _gltfMaterial_normalTexture.index) !== null && _ref3 !== void 0 ? _ref3 : 0;
    var indexEmission = (_gltfMaterial_emissiveTexture = gltfMaterial.emissiveTexture) === null || _gltfMaterial_emissiveTexture === void 0 ? void 0 : _gltfMaterial_emissiveTexture.index;
    var textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness);
    var helmet = {
        geometry: asset.makeGeometry(),
        transfo: asset.createTransfoFromNode(asset.getNode(0)),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlatTexture({
            texture: asset.createTexture2D(context, indexBaseColor)
        }),
        textures: {
            normals: asset.createTexture2D(context, indexNormals),
            metallic: textureMetallicRoughness,
            metallicChannel: "b",
            roughness: textureMetallicRoughness,
            roughnessChannel: "g",
            bakedAO: asset.createTexture2D(context, indexOcclusion),
            bakedAOChannel: "r",
            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission)
        }
    };
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: [
            helmet
        ]
    });
    var lighting = new _tolokoban_tgd__rspack_import_1.TgdFilterDeferredShading(context, {
        textureNormals: deferred.textureNormals,
        textureDepth: deferred.textureDepth,
        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
        skyboxTexture: "#557"
    });
    var glow = new _tolokoban_tgd__rspack_import_1.TgdFilterGlow(context, _object_spread_props(_object_spread({}, DEFAULT_SETTINGS), {
        tint: parseTint(DEFAULT_SETTINGS.tint),
        textureEmission: deferred.textureEmission
    }));
    context.camera.fitSpaceAtTarget(2.2, 2.2);
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.05,
            0.05,
            0.08,
            1
        ],
        depth: 1
    }), deferred, // Nothing is painted (alpha = 0) where there is no mesh nor glow.
    new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "alpha",
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: deferred.textureAlbedo,
                filters: [
                    lighting,
                    glow
                ],
                flipY: true
            })
        ]
    }));
    context.paint();
    // #end
    return glow;
}
function Demo() {
    var refScene = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(DEFAULT_SETTINGS), 2), settings = _React_useState[0], setSettings = _React_useState[1];
    var update = function update(changes) {
        setSettings(_object_spread({}, settings, changes));
        var scene = refScene.current;
        if (!scene) return;
        applySettings(scene, changes);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            refScene.current = {
                context: context,
                glow: init(context, assets)
            };
        },
        assets: {
            glb: {
                helmet: _assets_mesh_helmet_glb__rspack_import_5
            }
        },
        controller: {
            inertiaOrbit: 1000
        },
        gizmo: true,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
            display: "flex",
            flexDirection: "column",
            gap: "S",
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "S",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "radius",
                            value: settings.radius,
                            onChange: function onChange(radius) {
                                return update({
                                    radius: radius
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 136,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "strength",
                            value: settings.strength,
                            onChange: function onChange(strength) {
                                return update({
                                    strength: strength
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 137,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputColor, {
                            label: "tint",
                            value: settings.tint,
                            onChange: function onChange(tint) {
                                return update({
                                    tint: tint
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 142,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                            value: settings.blend,
                            onChange: function onChange(blend) {
                                return update({
                                    blend: blend
                                });
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    children: "additive"
                                }, "additive", false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                                    lineNumber: 144,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    children: "screen"
                                }, "screen", false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                                    lineNumber: 145,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 143,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                    lineNumber: 135,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "S",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "scale",
                            value: settings.scale,
                            onChange: function onChange(scale) {
                                return update({
                                    scale: scale
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 149,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "levels",
                            value: settings.levels,
                            onChange: function onChange(levels) {
                                return update({
                                    levels: levels
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 150,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "falloff",
                            value: settings.falloff,
                            onChange: function onChange(falloff) {
                                return update({
                                    falloff: falloff
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 151,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "threshold",
                            value: settings.threshold,
                            onChange: function onChange(threshold) {
                                return update({
                                    threshold: threshold
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 156,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "knee",
                            value: settings.knee,
                            onChange: function onChange(knee) {
                                return update({
                                    knee: knee
                                });
                            }
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 161,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                    lineNumber: 148,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "S",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                            value: settings.downsampleFilter,
                            onChange: function onChange(downsampleFilter) {
                                return update({
                                    downsampleFilter: downsampleFilter
                                });
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    children: "default"
                                }, "default", false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                                    lineNumber: 167,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    children: "13-tap"
                                }, "13-tap", false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                                    lineNumber: 168,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 164,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                            value: settings.hdr,
                            onChange: function onChange(hdr) {
                                return update({
                                    hdr: hdr
                                });
                            },
                            children: "hdr"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                            lineNumber: 170,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
                    lineNumber: 163,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
            lineNumber: 134,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/glow.demo.tsx",
        lineNumber: 127,
        columnNumber: 9
    }, this);
}
// #begin applySettings()
/**
 * Every option of TgdFilterGlow is a public field that can be changed at any time.
 * Changing `levels`, `hdr` or `downsampleFilter` rebuilds the passes before the next paint.
 */ function applySettings(param, changes) {
    var context = param.context, glow = param.glow;
    var tint = changes.tint, others = _object_without_properties(changes, [
        "tint"
    ]);
    Object.assign(glow, others);
    if (tint !== undefined) glow.tint = parseTint(tint);
    context.paint();
}
// #end
// #begin parseTint()
function parseTint(tint) {
    var color = new _tolokoban_tgd__rspack_import_1.TgdColor(tint);
    return [
        color.R,
        color.G,
        color.B
    ];
} // #end


},
64174(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _glow_demo__rspack_import_2 = __webpack_require__(98712);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    // glTF stores metallic in BLUE and roughness in GREEN.\n    const { helmet: asset } = assets.glb\n    const gltfMaterial = asset.getMaterial(0)\n    const indexBaseColor = gltfMaterial.pbrMetallicRoughness?.baseColorTexture?.index ?? 0\n    const indexMetallicRoughness = gltfMaterial.pbrMetallicRoughness?.metallicRoughnessTexture?.index ?? 0\n    const indexOcclusion = gltfMaterial.occlusionTexture?.index ?? 0\n    const indexNormals = gltfMaterial.normalTexture?.index ?? 0\n    const indexEmission = gltfMaterial.emissiveTexture?.index\n    const textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness)\n    const helmet: TgdMeshWithTextures = {\n        geometry: asset.makeGeometry(),\n        transfo: asset.createTransfoFromNode(asset.getNode(0)),\n        visible: true,\n        material: new TgdMaterialFlatTexture({\n            texture: asset.createTexture2D(context, indexBaseColor),\n        }),\n        textures: {\n            normals: asset.createTexture2D(context, indexNormals),\n            metallic: textureMetallicRoughness,\n            metallicChannel: \"b\",\n            roughness: textureMetallicRoughness,\n            roughnessChannel: \"g\",\n            bakedAO: asset.createTexture2D(context, indexOcclusion),\n            bakedAOChannel: \"r\",\n            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission),\n        },\n    }\n    const deferred = new TgdPainterDeferredShading(context, { meshes: [helmet] })\n    const lighting = new TgdFilterDeferredShading(context, {\n        textureNormals: deferred.textureNormals,\n        textureDepth: deferred.textureDepth,\n        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n        skyboxTexture: \"#557\",\n    })\n    const glow = new TgdFilterGlow(context, {\n        ...DEFAULT_SETTINGS,\n        tint: parseTint(DEFAULT_SETTINGS.tint),\n        textureEmission: deferred.textureEmission,\n    })\n    context.camera.fitSpaceAtTarget(2.2, 2.2)\n    context.add(\n        new TgdPainterClear(context, { color: [0.05, 0.05, 0.08, 1], depth: 1 }),\n        deferred,\n        // Nothing is painted (alpha = 0) where there is no mesh nor glow.\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [\n                new TgdPainterFilter(context, {\n                    texture: deferred.textureAlbedo,\n                    filters: [lighting, glow],\n                    flipY: true,\n                }),\n            ],\n        }),\n    )\n    context.paint()",
    "applySettings()": "/**\n * Every option of TgdFilterGlow is a public field that can be changed at any time.\n * Changing `levels`, `hdr` or `downsampleFilter` rebuilds the passes before the next paint.\n */\nfunction applySettings({ context, glow }: Scene, changes: Partial<Settings>) {\n    const { tint, ...others } = changes\n    Object.assign(glow, others)\n    if (tint !== undefined) glow.tint = parseTint(tint)\n    context.paint()\n}",
    "parseTint()": "function parseTint(tint: string): [number, number, number] {\n    const color = new TgdColor(tint)\n    return [color.R, color.G, color.B]\n}"
};
var FULL = "import {\n    TgdColor,\n    type TgdContext,\n    TgdFilterDeferredShading,\n    TgdFilterGlow,\n    TgdMaterialFlatTexture,\n    type TgdMeshWithTextures,\n    TgdPainterClear,\n    TgdPainterDeferredShading,\n    TgdPainterFilter,\n    TgdPainterState,\n} from \"@tolokoban/tgd\"\nimport { ViewInputColor, ViewInputNumber, ViewOptions, ViewPanel, ViewSwitch } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport HelmetURL from \"@/assets/mesh/helmet.glb\"\n\n/** What the user can change in the panel. The names are the ones of the fields of TgdFilterGlow. */\ninterface Settings {\n    radius: number\n    strength: number\n    scale: number\n    levels: number\n    falloff: number\n    threshold: number\n    knee: number\n    tint: string\n    blend: \"additive\" | \"screen\"\n    hdr: boolean\n    downsampleFilter: \"default\" | \"13-tap\"\n}\n\nconst DEFAULT_SETTINGS: Settings = {\n    radius: 0.05,\n    strength: 1.5,\n    scale: 0.5,\n    levels: 5,\n    falloff: 0.7,\n    threshold: 0,\n    knee: 0.5,\n    tint: \"#fff\",\n    blend: \"additive\",\n    hdr: false,\n    downsampleFilter: \"default\",\n}\n\ninterface Scene {\n    context: TgdContext\n    glow: TgdFilterGlow\n}\n\nfunction init(context: TgdContext, assets: Assets): TgdFilterGlow {\n    // glTF stores metallic in BLUE and roughness in GREEN.\n    const { helmet: asset } = assets.glb\n    const gltfMaterial = asset.getMaterial(0)\n    const indexBaseColor = gltfMaterial.pbrMetallicRoughness?.baseColorTexture?.index ?? 0\n    const indexMetallicRoughness = gltfMaterial.pbrMetallicRoughness?.metallicRoughnessTexture?.index ?? 0\n    const indexOcclusion = gltfMaterial.occlusionTexture?.index ?? 0\n    const indexNormals = gltfMaterial.normalTexture?.index ?? 0\n    const indexEmission = gltfMaterial.emissiveTexture?.index\n    const textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness)\n    const helmet: TgdMeshWithTextures = {\n        geometry: asset.makeGeometry(),\n        transfo: asset.createTransfoFromNode(asset.getNode(0)),\n        visible: true,\n        material: new TgdMaterialFlatTexture({\n            texture: asset.createTexture2D(context, indexBaseColor),\n        }),\n        textures: {\n            normals: asset.createTexture2D(context, indexNormals),\n            metallic: textureMetallicRoughness,\n            metallicChannel: \"b\",\n            roughness: textureMetallicRoughness,\n            roughnessChannel: \"g\",\n            bakedAO: asset.createTexture2D(context, indexOcclusion),\n            bakedAOChannel: \"r\",\n            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission),\n        },\n    }\n    const deferred = new TgdPainterDeferredShading(context, { meshes: [helmet] })\n    const lighting = new TgdFilterDeferredShading(context, {\n        textureNormals: deferred.textureNormals,\n        textureDepth: deferred.textureDepth,\n        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,\n        skyboxTexture: \"#557\",\n    })\n    const glow = new TgdFilterGlow(context, {\n        ...DEFAULT_SETTINGS,\n        tint: parseTint(DEFAULT_SETTINGS.tint),\n        textureEmission: deferred.textureEmission,\n    })\n    context.camera.fitSpaceAtTarget(2.2, 2.2)\n    context.add(\n        new TgdPainterClear(context, { color: [0.05, 0.05, 0.08, 1], depth: 1 }),\n        deferred,\n        // Nothing is painted (alpha = 0) where there is no mesh nor glow.\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [\n                new TgdPainterFilter(context, {\n                    texture: deferred.textureAlbedo,\n                    filters: [lighting, glow],\n                    flipY: true,\n                }),\n            ],\n        }),\n    )\n    context.paint()\n    return glow\n}\n\nexport default function Demo() {\n    const refScene = React.useRef<Scene | null>(null)\n    const [settings, setSettings] = React.useState<Settings>(DEFAULT_SETTINGS)\n    const update = (changes: Partial<Settings>) => {\n        setSettings({ ...settings, ...changes })\n        const scene = refScene.current\n        if (!scene) return\n\n        applySettings(scene, changes)\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                refScene.current = { context, glow: init(context, assets) }\n            }}\n            assets={{ glb: { helmet: HelmetURL } }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewPanel display=\"flex\" flexDirection=\"column\" gap=\"S\">\n                <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                    <ViewInputNumber label=\"radius\" value={settings.radius} onChange={(radius) => update({ radius })} />\n                    <ViewInputNumber\n                        label=\"strength\"\n                        value={settings.strength}\n                        onChange={(strength) => update({ strength })}\n                    />\n                    <ViewInputColor label=\"tint\" value={settings.tint} onChange={(tint) => update({ tint })} />\n                    <ViewOptions value={settings.blend} onChange={(blend) => update({ blend })}>\n                        <div key=\"additive\">additive</div>\n                        <div key=\"screen\">screen</div>\n                    </ViewOptions>\n                </ViewPanel>\n                <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                    <ViewInputNumber label=\"scale\" value={settings.scale} onChange={(scale) => update({ scale })} />\n                    <ViewInputNumber label=\"levels\" value={settings.levels} onChange={(levels) => update({ levels })} />\n                    <ViewInputNumber\n                        label=\"falloff\"\n                        value={settings.falloff}\n                        onChange={(falloff) => update({ falloff })}\n                    />\n                    <ViewInputNumber\n                        label=\"threshold\"\n                        value={settings.threshold}\n                        onChange={(threshold) => update({ threshold })}\n                    />\n                    <ViewInputNumber label=\"knee\" value={settings.knee} onChange={(knee) => update({ knee })} />\n                </ViewPanel>\n                <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\" gap=\"S\">\n                    <ViewOptions\n                        value={settings.downsampleFilter}\n                        onChange={(downsampleFilter) => update({ downsampleFilter })}>\n                        <div key=\"default\">default</div>\n                        <div key=\"13-tap\">13-tap</div>\n                    </ViewOptions>\n                    <ViewSwitch value={settings.hdr} onChange={(hdr) => update({ hdr })}>\n                        hdr\n                    </ViewSwitch>\n                </ViewPanel>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * Every option of TgdFilterGlow is a public field that can be changed at any time.\n * Changing `levels`, `hdr` or `downsampleFilter` rebuilds the passes before the next paint.\n */\nfunction applySettings({ context, glow }: Scene, changes: Partial<Settings>) {\n    const { tint, ...others } = changes\n    Object.assign(glow, others)\n    if (tint !== undefined) glow.tint = parseTint(tint)\n    context.paint()\n}\n\nfunction parseTint(tint: string): [number, number, number] {\n    const color = new TgdColor(tint)\n    return [color.R, color.G, color.B]\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_glow_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/_glow/index.tsx",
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
53217(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _glow__rspack_import_1 = __webpack_require__(64174);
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
        h2: "h2",
        hr: "hr",
        li: "li",
        ol: "ol",
        p: "p",
        strong: "strong",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdFilterGlow.html",
                    children: "TgdFilterGlow"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Adds a glow (also called bloom) around the emissive parts of the image."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_glow__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Controls"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Each control changes the option of the same name. The default values are the ones of ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdFilterGlow"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 11,
                        columnNumber: 86
                    }, this),
                    ".\nThe demo only changes ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "strength"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 12,
                        columnNumber: 23
                    }, this),
                    ", which starts at 1.5 to make the glow easier to see."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "radius"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 14,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0.05"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 14,
                                columnNumber: 24
                            }, this),
                            "): spread of the glow, as a fraction of the screen height.\nThe glow gets grainy when it is too large: increase ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "levels"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 15,
                                columnNumber: 55
                            }, this),
                            " instead."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 14,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "strength"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 16,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 16,
                                columnNumber: 26
                            }, this),
                            "): multiplier of the glow. ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 16,
                                columnNumber: 56
                            }, this),
                            " disables it."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "tint"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 17,
                                columnNumber: 3
                            }, this),
                            " (default: white): color multiplier of the glow."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "additive / screen"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 18,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "blend"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 18,
                                columnNumber: 26
                            }, this),
                            ", default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"additive\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 18,
                                columnNumber: 44
                            }, this),
                            "): how the glow is combined with the image.\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"additive\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 19,
                                columnNumber: 3
                            }, this),
                            " adds it (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "color + glow"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 19,
                                columnNumber: 25
                            }, this),
                            "), ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"screen\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 19,
                                columnNumber: 42
                            }, this),
                            " gives ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "1 - (1 - color) × (1 - glow)"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 19,
                                columnNumber: 59
                            }, this),
                            ", which never exceeds 1."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "scale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 20,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 20,
                                columnNumber: 23
                            }, this),
                            "): size of the first level of the blur, relative to the canvas.\nSmaller is faster and blurs wider, but small sources can flicker when they move."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 20,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "levels"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 22,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 22,
                                columnNumber: 24
                            }, this),
                            ", from 1 to 10): number of levels of the blur, each one half the size of the previous one.\nMore levels give a wider halo, for almost the same cost."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 22,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "falloff"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 24,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0.7"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 24,
                                columnNumber: 25
                            }, this),
                            "): weight of each level relative to the previous one.\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 25,
                                columnNumber: 3
                            }, this),
                            " keeps only the tight glow of the first level, ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 25,
                                columnNumber: 53
                            }, this),
                            " gives the same weight to every level,\nand greater values favour the wide halo."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 24,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "threshold"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 27,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 27,
                                columnNumber: 27
                            }, this),
                            "): brightness under which the emission is ignored."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 27,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "knee"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 28,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 28,
                                columnNumber: 22
                            }, this),
                            ", from 0 to 1): softness of the threshold, as a fraction of it.\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 29,
                                columnNumber: 3
                            }, this),
                            " gives a hard cut. It has no effect when ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "threshold"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 29,
                                columnNumber: 47
                            }, this),
                            " is ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 29,
                                columnNumber: 62
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 28,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "default / 13-tap"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 30,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "downsampleFilter"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 30,
                                columnNumber: 25
                            }, this),
                            ", default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"default\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 30,
                                columnNumber: 54
                            }, this),
                            "): kernel used to reduce the levels.\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"default\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 31,
                                columnNumber: 3
                            }, this),
                            " takes 5 samples and is the fastest. ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"13-tap\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 31,
                                columnNumber: 51
                            }, this),
                            " takes 13 samples and is more stable\nwith small, bright and moving sources."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 30,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "hdr"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 33,
                                columnNumber: 3
                            }, this),
                            " (default: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "false"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 33,
                                columnNumber: 21
                            }, this),
                            "): use 16 bits float textures for the blur, so intense emissions don't saturate.\nIt needs the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "EXT_color_buffer_float"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 34,
                                columnNumber: 16
                            }, this),
                            " extension, and falls back to 8 bits textures without it."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 33,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "levels"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 36,
                        columnNumber: 1
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "downsampleFilter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "hdr"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 36,
                        columnNumber: 34
                    }, this),
                    " rebuild the passes of the blur. The other controls are free to change."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 36,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "How it works"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 38,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The glow comes from ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureEmission"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 40,
                        columnNumber: 21
                    }, this),
                    ", here the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureEmission"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 40,
                        columnNumber: 49
                    }, this),
                    " of a\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/deferred-shading",
                        children: "TgdPainterDeferredShading"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 41,
                        columnNumber: 1
                    }, this),
                    ", filled with the emissive texture of the helmet.\nBefore the filter is painted, this texture goes through a blur called ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "Dual Filtering"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 42,
                        columnNumber: 71
                    }, this),
                    ":"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 40,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ol, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "It is reduced to ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "scale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 44,
                                columnNumber: 21
                            }, this),
                            " times the size of the context (default: 0.5).\nThis first pass also ignores what is darker than ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "threshold"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 45,
                                columnNumber: 53
                            }, this),
                            ", with a soft transition set by ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "knee"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 45,
                                columnNumber: 96
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 44,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "It is reduced ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "levels - 1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 46,
                                columnNumber: 18
                            }, this),
                            " more times (default: 5 levels), each time by a factor 2.\nEvery reduction blurs a little: ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "downsampleFilter"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 47,
                                columnNumber: 36
                            }, this),
                            " is ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"default\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 47,
                                columnNumber: 58
                            }, this),
                            " (5 samples)\nor ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"13-tap\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 48,
                                columnNumber: 7
                            }, this),
                            " (13 samples, more stable with small, bright and moving sources)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 46,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "It is enlarged back to the first level, mixing the levels with the weights ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "1, falloff, falloff²…"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 49,
                                columnNumber: 79
                            }, this),
                            "\n(default: 0.7). A small ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "falloff"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                                lineNumber: 50,
                                columnNumber: 28
                            }, this),
                            " gives a tight glow, a big one a wide halo."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 49,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 44,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Then the glow is multiplied by ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "strength"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 52,
                        columnNumber: 32
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "tint"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 52,
                        columnNumber: 47
                    }, this),
                    ", and combined with the input color according to ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "blend"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 52,
                        columnNumber: 102
                    }, this),
                    ":\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "\"additive\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 53,
                        columnNumber: 1
                    }, this),
                    " (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "color + glow"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 53,
                        columnNumber: 15
                    }, this),
                    ") or ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "\"screen\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 53,
                        columnNumber: 34
                    }, this),
                    " (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "1 - (1 - color) × (1 - glow)"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 53,
                        columnNumber: 46
                    }, this),
                    ", which never exceeds 1)."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 52,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "radius"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 55,
                        columnNumber: 1
                    }, this),
                    " is the spread of the glow, as a fraction of the screen height (default: 0.05).\nFor a wider glow, increase ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "levels"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 56,
                        columnNumber: 28
                    }, this),
                    " rather than ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "radius"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 56,
                        columnNumber: 49
                    }, this),
                    ", which gives artifacts when it is too large."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 55,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "With ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "hdr: true"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 58,
                        columnNumber: 6
                    }, this),
                    ", the intermediate textures are 16 bits floats, so intense emissions don't saturate."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 58,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "All the options are public fields that can be changed at any time.\nChanging ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "levels"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 61,
                        columnNumber: 10
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "hdr"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 61,
                        columnNumber: 20
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "downsampleFilter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 61,
                        columnNumber: 27
                    }, this),
                    " or ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureEmission"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 61,
                        columnNumber: 49
                    }, this),
                    " rebuilds the passes before the next paint."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 60,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "In this demo, the same ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterFilter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 63,
                        columnNumber: 24
                    }, this),
                    " chains a\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/deferred-shading/lighting",
                        children: "TgdFilterDeferredShading"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                        lineNumber: 64,
                        columnNumber: 1
                    }, this),
                    " for the lighting, then the glow."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 63,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 66,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter/filter",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                    lineNumber: 68,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
                lineNumber: 68,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/filter/glow/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9maWx0ZXJfZ2xvd19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC1jYjYyZDEuN2ZlM2FhZTlhY2RjMDdjOS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9maWx0ZXIvZ2xvdy9fZ2xvdy9nbG93LmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2ZpbHRlci9nbG93L19nbG93L2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9maWx0ZXIvZ2xvdy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcbiAgICBUZ2RDb2xvcixcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZEZpbHRlckdsb3csXG4gICAgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSxcbiAgICB0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXG4gICAgVGdkUGFpbnRlckNsZWFyLFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXG4gICAgVGdkUGFpbnRlckZpbHRlcixcbiAgICBUZ2RQYWludGVyU3RhdGUsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgeyBWaWV3SW5wdXRDb2xvciwgVmlld0lucHV0TnVtYmVyLCBWaWV3T3B0aW9ucywgVmlld1BhbmVsLCBWaWV3U3dpdGNoIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuaW1wb3J0IEhlbG1ldFVSTCBmcm9tIFwiQC9hc3NldHMvbWVzaC9oZWxtZXQuZ2xiXCJcblxuLyoqIFdoYXQgdGhlIHVzZXIgY2FuIGNoYW5nZSBpbiB0aGUgcGFuZWwuIFRoZSBuYW1lcyBhcmUgdGhlIG9uZXMgb2YgdGhlIGZpZWxkcyBvZiBUZ2RGaWx0ZXJHbG93LiAqL1xuaW50ZXJmYWNlIFNldHRpbmdzIHtcbiAgICByYWRpdXM6IG51bWJlclxuICAgIHN0cmVuZ3RoOiBudW1iZXJcbiAgICBzY2FsZTogbnVtYmVyXG4gICAgbGV2ZWxzOiBudW1iZXJcbiAgICBmYWxsb2ZmOiBudW1iZXJcbiAgICB0aHJlc2hvbGQ6IG51bWJlclxuICAgIGtuZWU6IG51bWJlclxuICAgIHRpbnQ6IHN0cmluZ1xuICAgIGJsZW5kOiBcImFkZGl0aXZlXCIgfCBcInNjcmVlblwiXG4gICAgaGRyOiBib29sZWFuXG4gICAgZG93bnNhbXBsZUZpbHRlcjogXCJkZWZhdWx0XCIgfCBcIjEzLXRhcFwiXG59XG5cbmNvbnN0IERFRkFVTFRfU0VUVElOR1M6IFNldHRpbmdzID0ge1xuICAgIHJhZGl1czogMC4wNSxcbiAgICBzdHJlbmd0aDogMS41LFxuICAgIHNjYWxlOiAwLjUsXG4gICAgbGV2ZWxzOiA1LFxuICAgIGZhbGxvZmY6IDAuNyxcbiAgICB0aHJlc2hvbGQ6IDAsXG4gICAga25lZTogMC41LFxuICAgIHRpbnQ6IFwiI2ZmZlwiLFxuICAgIGJsZW5kOiBcImFkZGl0aXZlXCIsXG4gICAgaGRyOiBmYWxzZSxcbiAgICBkb3duc2FtcGxlRmlsdGVyOiBcImRlZmF1bHRcIixcbn1cblxuaW50ZXJmYWNlIFNjZW5lIHtcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0XG4gICAgZ2xvdzogVGdkRmlsdGVyR2xvd1xufVxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKTogVGdkRmlsdGVyR2xvdyB7XG4gICAgLy8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuICAgIC8vIGdsVEYgc3RvcmVzIG1ldGFsbGljIGluIEJMVUUgYW5kIHJvdWdobmVzcyBpbiBHUkVFTi5cbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcbiAgICBjb25zdCBnbHRmTWF0ZXJpYWwgPSBhc3NldC5nZXRNYXRlcmlhbCgwKVxuICAgIGNvbnN0IGluZGV4QmFzZUNvbG9yID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzPy5iYXNlQ29sb3JUZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgY29uc3QgaW5kZXhPY2NsdXNpb24gPSBnbHRmTWF0ZXJpYWwub2NjbHVzaW9uVGV4dHVyZT8uaW5kZXggPz8gMFxuICAgIGNvbnN0IGluZGV4Tm9ybWFscyA9IGdsdGZNYXRlcmlhbC5ub3JtYWxUZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XG4gICAgY29uc3QgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzID0gYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4TWV0YWxsaWNSb3VnaG5lc3MpXG4gICAgY29uc3QgaGVsbWV0OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXG4gICAgICAgIHRyYW5zZm86IGFzc2V0LmNyZWF0ZVRyYW5zZm9Gcm9tTm9kZShhc3NldC5nZXROb2RlKDApKSxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcbiAgICAgICAgICAgIHRleHR1cmU6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEJhc2VDb2xvciksXG4gICAgICAgIH0pLFxuICAgICAgICB0ZXh0dXJlczoge1xuICAgICAgICAgICAgbm9ybWFsczogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4Tm9ybWFscyksXG4gICAgICAgICAgICBtZXRhbGxpYzogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcImJcIixcbiAgICAgICAgICAgIHJvdWdobmVzczogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXCJnXCIsXG4gICAgICAgICAgICBiYWtlZEFPOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhPY2NsdXNpb24pLFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFwiclwiLFxuICAgICAgICAgICAgZW1pc3Npb246IGluZGV4RW1pc3Npb24gPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEVtaXNzaW9uKSxcbiAgICAgICAgfSxcbiAgICB9XG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlczogW2hlbG1ldF0gfSlcbiAgICBjb25zdCBsaWdodGluZyA9IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xuICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXG4gICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxuICAgICAgICB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86IGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcbiAgICAgICAgc2t5Ym94VGV4dHVyZTogXCIjNTU3XCIsXG4gICAgfSlcbiAgICBjb25zdCBnbG93ID0gbmV3IFRnZEZpbHRlckdsb3coY29udGV4dCwge1xuICAgICAgICAuLi5ERUZBVUxUX1NFVFRJTkdTLFxuICAgICAgICB0aW50OiBwYXJzZVRpbnQoREVGQVVMVF9TRVRUSU5HUy50aW50KSxcbiAgICAgICAgdGV4dHVyZUVtaXNzaW9uOiBkZWZlcnJlZC50ZXh0dXJlRW1pc3Npb24sXG4gICAgfSlcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuMiwgMi4yKVxuICAgIGNvbnRleHQuYWRkKFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjA1LCAwLjA1LCAwLjA4LCAxXSwgZGVwdGg6IDEgfSksXG4gICAgICAgIGRlZmVycmVkLFxuICAgICAgICAvLyBOb3RoaW5nIGlzIHBhaW50ZWQgKGFscGhhID0gMCkgd2hlcmUgdGhlcmUgaXMgbm8gbWVzaCBub3IgZ2xvdy5cbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgICAgICBkZXB0aDogXCJvZmZcIixcbiAgICAgICAgICAgIGN1bGw6IFwib2ZmXCIsXG4gICAgICAgICAgICBibGVuZDogXCJhbHBoYVwiLFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcnM6IFtsaWdodGluZywgZ2xvd10sXG4gICAgICAgICAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxuICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgfSksXG4gICAgKVxuICAgIGNvbnRleHQucGFpbnQoKVxuICAgIC8vICNlbmRcbiAgICByZXR1cm4gZ2xvd1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIGNvbnN0IHJlZlNjZW5lID0gUmVhY3QudXNlUmVmPFNjZW5lIHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBbc2V0dGluZ3MsIHNldFNldHRpbmdzXSA9IFJlYWN0LnVzZVN0YXRlPFNldHRpbmdzPihERUZBVUxUX1NFVFRJTkdTKVxuICAgIGNvbnN0IHVwZGF0ZSA9IChjaGFuZ2VzOiBQYXJ0aWFsPFNldHRpbmdzPikgPT4ge1xuICAgICAgICBzZXRTZXR0aW5ncyh7IC4uLnNldHRpbmdzLCAuLi5jaGFuZ2VzIH0pXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxuICAgICAgICBpZiAoIXNjZW5lKSByZXR1cm5cblxuICAgICAgICBhcHBseVNldHRpbmdzKHNjZW5lLCBjaGFuZ2VzKVxuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICA8Vmlld1xuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVmU2NlbmUuY3VycmVudCA9IHsgY29udGV4dCwgZ2xvdzogaW5pdChjb250ZXh0LCBhc3NldHMpIH1cbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBhc3NldHM9e3sgZ2xiOiB7IGhlbG1ldDogSGVsbWV0VVJMIH0gfX1cbiAgICAgICAgICAgIGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XG4gICAgICAgICAgICBnaXptbz5cbiAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBmbGV4RGlyZWN0aW9uPVwiY29sdW1uXCIgZ2FwPVwiU1wiPlxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBmbGV4V3JhcD1cIndyYXBcIiBnYXA9XCJTXCI+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XCJyYWRpdXNcIiB2YWx1ZT17c2V0dGluZ3MucmFkaXVzfSBvbkNoYW5nZT17KHJhZGl1cykgPT4gdXBkYXRlKHsgcmFkaXVzIH0pfSAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyXG4gICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD1cInN0cmVuZ3RoXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtzZXR0aW5ncy5zdHJlbmd0aH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoc3RyZW5ndGgpID0+IHVwZGF0ZSh7IHN0cmVuZ3RoIH0pfVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0Q29sb3IgbGFiZWw9XCJ0aW50XCIgdmFsdWU9e3NldHRpbmdzLnRpbnR9IG9uQ2hhbmdlPXsodGludCkgPT4gdXBkYXRlKHsgdGludCB9KX0gLz5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXtzZXR0aW5ncy5ibGVuZH0gb25DaGFuZ2U9eyhibGVuZCkgPT4gdXBkYXRlKHsgYmxlbmQgfSl9PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJhZGRpdGl2ZVwiPmFkZGl0aXZlPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cInNjcmVlblwiPnNjcmVlbjwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBmbGV4V3JhcD1cIndyYXBcIiBnYXA9XCJTXCI+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XCJzY2FsZVwiIHZhbHVlPXtzZXR0aW5ncy5zY2FsZX0gb25DaGFuZ2U9eyhzY2FsZSkgPT4gdXBkYXRlKHsgc2NhbGUgfSl9IC8+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XCJsZXZlbHNcIiB2YWx1ZT17c2V0dGluZ3MubGV2ZWxzfSBvbkNoYW5nZT17KGxldmVscykgPT4gdXBkYXRlKHsgbGV2ZWxzIH0pfSAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyXG4gICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD1cImZhbGxvZmZcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLmZhbGxvZmZ9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGZhbGxvZmYpID0+IHVwZGF0ZSh7IGZhbGxvZmYgfSl9XG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPVwidGhyZXNob2xkXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtzZXR0aW5ncy50aHJlc2hvbGR9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHRocmVzaG9sZCkgPT4gdXBkYXRlKHsgdGhyZXNob2xkIH0pfVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVwia25lZVwiIHZhbHVlPXtzZXR0aW5ncy5rbmVlfSBvbkNoYW5nZT17KGtuZWUpID0+IHVwZGF0ZSh7IGtuZWUgfSl9IC8+XG4gICAgICAgICAgICAgICAgPC9WaWV3UGFuZWw+XG4gICAgICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVwiZmxleFwiIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCIgYWxpZ25JdGVtcz1cImNlbnRlclwiIGZsZXhXcmFwPVwid3JhcFwiIGdhcD1cIlNcIj5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17c2V0dGluZ3MuZG93bnNhbXBsZUZpbHRlcn1cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZG93bnNhbXBsZUZpbHRlcikgPT4gdXBkYXRlKHsgZG93bnNhbXBsZUZpbHRlciB9KX0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImRlZmF1bHRcIj5kZWZhdWx0PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIjEzLXRhcFwiPjEzLXRhcDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17c2V0dGluZ3MuaGRyfSBvbkNoYW5nZT17KGhkcikgPT4gdXBkYXRlKHsgaGRyIH0pfT5cbiAgICAgICAgICAgICAgICAgICAgICAgIGhkclxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XG4gICAgICAgICAgICAgICAgPC9WaWV3UGFuZWw+XG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cbiAgICAgICAgPC9WaWV3PlxuICAgIClcbn1cblxuLy8gI2JlZ2luIGFwcGx5U2V0dGluZ3MoKVxuLyoqXG4gKiBFdmVyeSBvcHRpb24gb2YgVGdkRmlsdGVyR2xvdyBpcyBhIHB1YmxpYyBmaWVsZCB0aGF0IGNhbiBiZSBjaGFuZ2VkIGF0IGFueSB0aW1lLlxuICogQ2hhbmdpbmcgYGxldmVsc2AsIGBoZHJgIG9yIGBkb3duc2FtcGxlRmlsdGVyYCByZWJ1aWxkcyB0aGUgcGFzc2VzIGJlZm9yZSB0aGUgbmV4dCBwYWludC5cbiAqL1xuZnVuY3Rpb24gYXBwbHlTZXR0aW5ncyh7IGNvbnRleHQsIGdsb3cgfTogU2NlbmUsIGNoYW5nZXM6IFBhcnRpYWw8U2V0dGluZ3M+KSB7XG4gICAgY29uc3QgeyB0aW50LCAuLi5vdGhlcnMgfSA9IGNoYW5nZXNcbiAgICBPYmplY3QuYXNzaWduKGdsb3csIG90aGVycylcbiAgICBpZiAodGludCAhPT0gdW5kZWZpbmVkKSBnbG93LnRpbnQgPSBwYXJzZVRpbnQodGludClcbiAgICBjb250ZXh0LnBhaW50KClcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIHBhcnNlVGludCgpXG5mdW5jdGlvbiBwYXJzZVRpbnQodGludDogc3RyaW5nKTogW251bWJlciwgbnVtYmVyLCBudW1iZXJdIHtcbiAgICBjb25zdCBjb2xvciA9IG5ldyBUZ2RDb2xvcih0aW50KVxuICAgIHJldHVybiBbY29sb3IuUiwgY29sb3IuRywgY29sb3IuQl1cbn1cbi8vICNlbmRcbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2dsb3cuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCIgICAgLy8gZ2xURiBzdG9yZXMgbWV0YWxsaWMgaW4gQkxVRSBhbmQgcm91Z2huZXNzIGluIEdSRUVOLlxcbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcXG4gICAgY29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMClcXG4gICAgY29uc3QgaW5kZXhCYXNlQ29sb3IgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4T2NjbHVzaW9uID0gZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhOb3JtYWxzID0gZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XFxuICAgIGNvbnN0IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyA9IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE1ldGFsbGljUm91Z2huZXNzKVxcbiAgICBjb25zdCBoZWxtZXQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhCYXNlQ29sb3IpLFxcbiAgICAgICAgfSksXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG5vcm1hbHM6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE5vcm1hbHMpLFxcbiAgICAgICAgICAgIG1ldGFsbGljOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcXFwiYlxcXCIsXFxuICAgICAgICAgICAgcm91Z2huZXNzOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXFxcImdcXFwiLFxcbiAgICAgICAgICAgIGJha2VkQU86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE9jY2x1c2lvbiksXFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFxcXCJyXFxcIixcXG4gICAgICAgICAgICBlbWlzc2lvbjogaW5kZXhFbWlzc2lvbiA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4RW1pc3Npb24pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzOiBbaGVsbWV0XSB9KVxcbiAgICBjb25zdCBsaWdodGluZyA9IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcbiAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86IGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcXG4gICAgICAgIHNreWJveFRleHR1cmU6IFxcXCIjNTU3XFxcIixcXG4gICAgfSlcXG4gICAgY29uc3QgZ2xvdyA9IG5ldyBUZ2RGaWx0ZXJHbG93KGNvbnRleHQsIHtcXG4gICAgICAgIC4uLkRFRkFVTFRfU0VUVElOR1MsXFxuICAgICAgICB0aW50OiBwYXJzZVRpbnQoREVGQVVMVF9TRVRUSU5HUy50aW50KSxcXG4gICAgICAgIHRleHR1cmVFbWlzc2lvbjogZGVmZXJyZWQudGV4dHVyZUVtaXNzaW9uLFxcbiAgICB9KVxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuMiwgMi4yKVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMDUsIDAuMDUsIDAuMDgsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgIGRlZmVycmVkLFxcbiAgICAgICAgLy8gTm90aGluZyBpcyBwYWludGVkIChhbHBoYSA9IDApIHdoZXJlIHRoZXJlIGlzIG5vIG1lc2ggbm9yIGdsb3cuXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcXG4gICAgICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcnM6IFtsaWdodGluZywgZ2xvd10sXFxuICAgICAgICAgICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICAgICAgfSksXFxuICAgICAgICAgICAgXSxcXG4gICAgICAgIH0pLFxcbiAgICApXFxuICAgIGNvbnRleHQucGFpbnQoKVwiLFwiYXBwbHlTZXR0aW5ncygpXCI6XCIvKipcXG4gKiBFdmVyeSBvcHRpb24gb2YgVGdkRmlsdGVyR2xvdyBpcyBhIHB1YmxpYyBmaWVsZCB0aGF0IGNhbiBiZSBjaGFuZ2VkIGF0IGFueSB0aW1lLlxcbiAqIENoYW5naW5nIGBsZXZlbHNgLCBgaGRyYCBvciBgZG93bnNhbXBsZUZpbHRlcmAgcmVidWlsZHMgdGhlIHBhc3NlcyBiZWZvcmUgdGhlIG5leHQgcGFpbnQuXFxuICovXFxuZnVuY3Rpb24gYXBwbHlTZXR0aW5ncyh7IGNvbnRleHQsIGdsb3cgfTogU2NlbmUsIGNoYW5nZXM6IFBhcnRpYWw8U2V0dGluZ3M+KSB7XFxuICAgIGNvbnN0IHsgdGludCwgLi4ub3RoZXJzIH0gPSBjaGFuZ2VzXFxuICAgIE9iamVjdC5hc3NpZ24oZ2xvdywgb3RoZXJzKVxcbiAgICBpZiAodGludCAhPT0gdW5kZWZpbmVkKSBnbG93LnRpbnQgPSBwYXJzZVRpbnQodGludClcXG4gICAgY29udGV4dC5wYWludCgpXFxufVwiLFwicGFyc2VUaW50KClcIjpcImZ1bmN0aW9uIHBhcnNlVGludCh0aW50OiBzdHJpbmcpOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl0ge1xcbiAgICBjb25zdCBjb2xvciA9IG5ldyBUZ2RDb2xvcih0aW50KVxcbiAgICByZXR1cm4gW2NvbG9yLlIsIGNvbG9yLkcsIGNvbG9yLkJdXFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG4gICAgVGdkQ29sb3IsXFxuICAgIHR5cGUgVGdkQ29udGV4dCxcXG4gICAgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxcbiAgICBUZ2RGaWx0ZXJHbG93LFxcbiAgICBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxcbiAgICB0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXFxuICAgIFRnZFBhaW50ZXJDbGVhcixcXG4gICAgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyxcXG4gICAgVGdkUGFpbnRlckZpbHRlcixcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IHsgVmlld0lucHV0Q29sb3IsIFZpZXdJbnB1dE51bWJlciwgVmlld09wdGlvbnMsIFZpZXdQYW5lbCwgVmlld1N3aXRjaCB9IGZyb20gXFxcIkB0b2xva29iYW4vdWlcXFwiXFxuaW1wb3J0IFJlYWN0IGZyb20gXFxcInJlYWN0XFxcIlxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcbmltcG9ydCBIZWxtZXRVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9oZWxtZXQuZ2xiXFxcIlxcblxcbi8qKiBXaGF0IHRoZSB1c2VyIGNhbiBjaGFuZ2UgaW4gdGhlIHBhbmVsLiBUaGUgbmFtZXMgYXJlIHRoZSBvbmVzIG9mIHRoZSBmaWVsZHMgb2YgVGdkRmlsdGVyR2xvdy4gKi9cXG5pbnRlcmZhY2UgU2V0dGluZ3Mge1xcbiAgICByYWRpdXM6IG51bWJlclxcbiAgICBzdHJlbmd0aDogbnVtYmVyXFxuICAgIHNjYWxlOiBudW1iZXJcXG4gICAgbGV2ZWxzOiBudW1iZXJcXG4gICAgZmFsbG9mZjogbnVtYmVyXFxuICAgIHRocmVzaG9sZDogbnVtYmVyXFxuICAgIGtuZWU6IG51bWJlclxcbiAgICB0aW50OiBzdHJpbmdcXG4gICAgYmxlbmQ6IFxcXCJhZGRpdGl2ZVxcXCIgfCBcXFwic2NyZWVuXFxcIlxcbiAgICBoZHI6IGJvb2xlYW5cXG4gICAgZG93bnNhbXBsZUZpbHRlcjogXFxcImRlZmF1bHRcXFwiIHwgXFxcIjEzLXRhcFxcXCJcXG59XFxuXFxuY29uc3QgREVGQVVMVF9TRVRUSU5HUzogU2V0dGluZ3MgPSB7XFxuICAgIHJhZGl1czogMC4wNSxcXG4gICAgc3RyZW5ndGg6IDEuNSxcXG4gICAgc2NhbGU6IDAuNSxcXG4gICAgbGV2ZWxzOiA1LFxcbiAgICBmYWxsb2ZmOiAwLjcsXFxuICAgIHRocmVzaG9sZDogMCxcXG4gICAga25lZTogMC41LFxcbiAgICB0aW50OiBcXFwiI2ZmZlxcXCIsXFxuICAgIGJsZW5kOiBcXFwiYWRkaXRpdmVcXFwiLFxcbiAgICBoZHI6IGZhbHNlLFxcbiAgICBkb3duc2FtcGxlRmlsdGVyOiBcXFwiZGVmYXVsdFxcXCIsXFxufVxcblxcbmludGVyZmFjZSBTY2VuZSB7XFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHRcXG4gICAgZ2xvdzogVGdkRmlsdGVyR2xvd1xcbn1cXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKTogVGdkRmlsdGVyR2xvdyB7XFxuICAgIC8vIGdsVEYgc3RvcmVzIG1ldGFsbGljIGluIEJMVUUgYW5kIHJvdWdobmVzcyBpbiBHUkVFTi5cXG4gICAgY29uc3QgeyBoZWxtZXQ6IGFzc2V0IH0gPSBhc3NldHMuZ2xiXFxuICAgIGNvbnN0IGdsdGZNYXRlcmlhbCA9IGFzc2V0LmdldE1hdGVyaWFsKDApXFxuICAgIGNvbnN0IGluZGV4QmFzZUNvbG9yID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzPy5iYXNlQ29sb3JUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4TWV0YWxsaWNSb3VnaG5lc3MgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/Lm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZT8uaW5kZXggPz8gMFxcbiAgICBjb25zdCBpbmRleE9jY2x1c2lvbiA9IGdsdGZNYXRlcmlhbC5vY2NsdXNpb25UZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4Tm9ybWFscyA9IGdsdGZNYXRlcmlhbC5ub3JtYWxUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4RW1pc3Npb24gPSBnbHRmTWF0ZXJpYWwuZW1pc3NpdmVUZXh0dXJlPy5pbmRleFxcbiAgICBjb25zdCB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MgPSBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhNZXRhbGxpY1JvdWdobmVzcylcXG4gICAgY29uc3QgaGVsbWV0OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IGFzc2V0Lm1ha2VHZW9tZXRyeSgpLFxcbiAgICAgICAgdHJhbnNmbzogYXNzZXQuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGFzc2V0LmdldE5vZGUoMCkpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSh7XFxuICAgICAgICAgICAgdGV4dHVyZTogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4QmFzZUNvbG9yKSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgdGV4dHVyZXM6IHtcXG4gICAgICAgICAgICBub3JtYWxzOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhOb3JtYWxzKSxcXG4gICAgICAgICAgICBtZXRhbGxpYzogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxcbiAgICAgICAgICAgIG1ldGFsbGljQ2hhbm5lbDogXFxcImJcXFwiLFxcbiAgICAgICAgICAgIHJvdWdobmVzczogdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzLFxcbiAgICAgICAgICAgIHJvdWdobmVzc0NoYW5uZWw6IFxcXCJnXFxcIixcXG4gICAgICAgICAgICBiYWtlZEFPOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhPY2NsdXNpb24pLFxcbiAgICAgICAgICAgIGJha2VkQU9DaGFubmVsOiBcXFwiclxcXCIsXFxuICAgICAgICAgICAgZW1pc3Npb246IGluZGV4RW1pc3Npb24gPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleEVtaXNzaW9uKSxcXG4gICAgICAgIH0sXFxuICAgIH1cXG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlczogW2hlbG1ldF0gfSlcXG4gICAgY29uc3QgbGlnaHRpbmcgPSBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG4gICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcXG4gICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcbiAgICAgICAgdGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOiBkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuICAgICAgICBza3lib3hUZXh0dXJlOiBcXFwiIzU1N1xcXCIsXFxuICAgIH0pXFxuICAgIGNvbnN0IGdsb3cgPSBuZXcgVGdkRmlsdGVyR2xvdyhjb250ZXh0LCB7XFxuICAgICAgICAuLi5ERUZBVUxUX1NFVFRJTkdTLFxcbiAgICAgICAgdGludDogcGFyc2VUaW50KERFRkFVTFRfU0VUVElOR1MudGludCksXFxuICAgICAgICB0ZXh0dXJlRW1pc3Npb246IGRlZmVycmVkLnRleHR1cmVFbWlzc2lvbixcXG4gICAgfSlcXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLjIsIDIuMilcXG4gICAgY29udGV4dC5hZGQoXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjA1LCAwLjA1LCAwLjA4LCAxXSwgZGVwdGg6IDEgfSksXFxuICAgICAgICBkZWZlcnJlZCxcXG4gICAgICAgIC8vIE5vdGhpbmcgaXMgcGFpbnRlZCAoYWxwaGEgPSAwKSB3aGVyZSB0aGVyZSBpcyBubyBtZXNoIG5vciBnbG93LlxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICAgICAgZGVwdGg6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGN1bGw6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgICAgIHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuICAgICAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbbGlnaHRpbmcsIGdsb3ddLFxcbiAgICAgICAgICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIF0sXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICBjb250ZXh0LnBhaW50KClcXG4gICAgcmV0dXJuIGdsb3dcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgcmVmU2NlbmUgPSBSZWFjdC51c2VSZWY8U2NlbmUgfCBudWxsPihudWxsKVxcbiAgICBjb25zdCBbc2V0dGluZ3MsIHNldFNldHRpbmdzXSA9IFJlYWN0LnVzZVN0YXRlPFNldHRpbmdzPihERUZBVUxUX1NFVFRJTkdTKVxcbiAgICBjb25zdCB1cGRhdGUgPSAoY2hhbmdlczogUGFydGlhbDxTZXR0aW5ncz4pID0+IHtcXG4gICAgICAgIHNldFNldHRpbmdzKHsgLi4uc2V0dGluZ3MsIC4uLmNoYW5nZXMgfSlcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseVNldHRpbmdzKHNjZW5lLCBjaGFuZ2VzKVxcbiAgICB9XFxuICAgIHJldHVybiAoXFxuICAgICAgICA8Vmlld1xcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xcbiAgICAgICAgICAgICAgICByZWZTY2VuZS5jdXJyZW50ID0geyBjb250ZXh0LCBnbG93OiBpbml0KGNvbnRleHQsIGFzc2V0cykgfVxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgYXNzZXRzPXt7IGdsYjogeyBoZWxtZXQ6IEhlbG1ldFVSTCB9IH19XFxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG4gICAgICAgICAgICBnaXptbz5cXG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGZsZXhEaXJlY3Rpb249XFxcImNvbHVtblxcXCIgZ2FwPVxcXCJTXFxcIj5cXG4gICAgICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVxcXCJmbGV4XFxcIiBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIiBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiIGZsZXhXcmFwPVxcXCJ3cmFwXFxcIiBnYXA9XFxcIlNcXFwiPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlciBsYWJlbD1cXFwicmFkaXVzXFxcIiB2YWx1ZT17c2V0dGluZ3MucmFkaXVzfSBvbkNoYW5nZT17KHJhZGl1cykgPT4gdXBkYXRlKHsgcmFkaXVzIH0pfSAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlclxcbiAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPVxcXCJzdHJlbmd0aFxcXCJcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17c2V0dGluZ3Muc3RyZW5ndGh9XFxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhzdHJlbmd0aCkgPT4gdXBkYXRlKHsgc3RyZW5ndGggfSl9XFxuICAgICAgICAgICAgICAgICAgICAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dENvbG9yIGxhYmVsPVxcXCJ0aW50XFxcIiB2YWx1ZT17c2V0dGluZ3MudGludH0gb25DaGFuZ2U9eyh0aW50KSA9PiB1cGRhdGUoeyB0aW50IH0pfSAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXtzZXR0aW5ncy5ibGVuZH0gb25DaGFuZ2U9eyhibGVuZCkgPT4gdXBkYXRlKHsgYmxlbmQgfSl9PlxcbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJhZGRpdGl2ZVxcXCI+YWRkaXRpdmU8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwic2NyZWVuXFxcIj5zY3JlZW48L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCIgZmxleFdyYXA9XFxcIndyYXBcXFwiIGdhcD1cXFwiU1xcXCI+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVxcXCJzY2FsZVxcXCIgdmFsdWU9e3NldHRpbmdzLnNjYWxlfSBvbkNoYW5nZT17KHNjYWxlKSA9PiB1cGRhdGUoeyBzY2FsZSB9KX0gLz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XFxcImxldmVsc1xcXCIgdmFsdWU9e3NldHRpbmdzLmxldmVsc30gb25DaGFuZ2U9eyhsZXZlbHMpID0+IHVwZGF0ZSh7IGxldmVscyB9KX0gLz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXJcXG4gICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD1cXFwiZmFsbG9mZlxcXCJcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17c2V0dGluZ3MuZmFsbG9mZn1cXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGZhbGxvZmYpID0+IHVwZGF0ZSh7IGZhbGxvZmYgfSl9XFxuICAgICAgICAgICAgICAgICAgICAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdJbnB1dE51bWJlclxcbiAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPVxcXCJ0aHJlc2hvbGRcXFwiXFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLnRocmVzaG9sZH1cXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHRocmVzaG9sZCkgPT4gdXBkYXRlKHsgdGhyZXNob2xkIH0pfVxcbiAgICAgICAgICAgICAgICAgICAgLz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3SW5wdXROdW1iZXIgbGFiZWw9XFxcImtuZWVcXFwiIHZhbHVlPXtzZXR0aW5ncy5rbmVlfSBvbkNoYW5nZT17KGtuZWUpID0+IHVwZGF0ZSh7IGtuZWUgfSl9IC8+XFxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCIgZmxleFdyYXA9XFxcIndyYXBcXFwiIGdhcD1cXFwiU1xcXCI+XFxuICAgICAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnNcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17c2V0dGluZ3MuZG93bnNhbXBsZUZpbHRlcn1cXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGRvd25zYW1wbGVGaWx0ZXIpID0+IHVwZGF0ZSh7IGRvd25zYW1wbGVGaWx0ZXIgfSl9PlxcbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJkZWZhdWx0XFxcIj5kZWZhdWx0PC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIjEzLXRhcFxcXCI+MTMtdGFwPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTd2l0Y2ggdmFsdWU9e3NldHRpbmdzLmhkcn0gb25DaGFuZ2U9eyhoZHIpID0+IHVwZGF0ZSh7IGhkciB9KX0+XFxuICAgICAgICAgICAgICAgICAgICAgICAgaGRyXFxuICAgICAgICAgICAgICAgICAgICA8L1ZpZXdTd2l0Y2g+XFxuICAgICAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxcbiAgICAgICAgPC9WaWV3PlxcbiAgICApXFxufVxcblxcbi8qKlxcbiAqIEV2ZXJ5IG9wdGlvbiBvZiBUZ2RGaWx0ZXJHbG93IGlzIGEgcHVibGljIGZpZWxkIHRoYXQgY2FuIGJlIGNoYW5nZWQgYXQgYW55IHRpbWUuXFxuICogQ2hhbmdpbmcgYGxldmVsc2AsIGBoZHJgIG9yIGBkb3duc2FtcGxlRmlsdGVyYCByZWJ1aWxkcyB0aGUgcGFzc2VzIGJlZm9yZSB0aGUgbmV4dCBwYWludC5cXG4gKi9cXG5mdW5jdGlvbiBhcHBseVNldHRpbmdzKHsgY29udGV4dCwgZ2xvdyB9OiBTY2VuZSwgY2hhbmdlczogUGFydGlhbDxTZXR0aW5ncz4pIHtcXG4gICAgY29uc3QgeyB0aW50LCAuLi5vdGhlcnMgfSA9IGNoYW5nZXNcXG4gICAgT2JqZWN0LmFzc2lnbihnbG93LCBvdGhlcnMpXFxuICAgIGlmICh0aW50ICE9PSB1bmRlZmluZWQpIGdsb3cudGludCA9IHBhcnNlVGludCh0aW50KVxcbiAgICBjb250ZXh0LnBhaW50KClcXG59XFxuXFxuZnVuY3Rpb24gcGFyc2VUaW50KHRpbnQ6IHN0cmluZyk6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSB7XFxuICAgIGNvbnN0IGNvbG9yID0gbmV3IFRnZENvbG9yKHRpbnQpXFxuICAgIHJldHVybiBbY29sb3IuUiwgY29sb3IuRywgY29sb3IuQl1cXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJUZ2RDb2xvciIsIlRnZEZpbHRlckRlZmVycmVkU2hhZGluZyIsIlRnZEZpbHRlckdsb3ciLCJUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyIsIlRnZFBhaW50ZXJGaWx0ZXIiLCJUZ2RQYWludGVyU3RhdGUiLCJWaWV3SW5wdXRDb2xvciIsIlZpZXdJbnB1dE51bWJlciIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiVmlld1N3aXRjaCIsIlJlYWN0IiwiVmlldyIsIkhlbG1ldFVSTCIsIkRFRkFVTFRfU0VUVElOR1MiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsIl9nbHRmTWF0ZXJpYWxfcGJyTWV0YWxsaWNSb3VnaG5lc3NfYmFzZUNvbG9yVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfcGJyTWV0YWxsaWNSb3VnaG5lc3NfbWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9vY2NsdXNpb25UZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9ub3JtYWxUZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9lbWlzc2l2ZVRleHR1cmUiLCJfYXNzZXRzX2dsYiIsImFzc2V0IiwiZ2x0Zk1hdGVyaWFsIiwiaW5kZXhCYXNlQ29sb3IiLCJpbmRleE1ldGFsbGljUm91Z2huZXNzIiwiaW5kZXhPY2NsdXNpb24iLCJpbmRleE5vcm1hbHMiLCJpbmRleEVtaXNzaW9uIiwidGV4dHVyZU1ldGFsbGljUm91Z2huZXNzIiwiaGVsbWV0IiwidW5kZWZpbmVkIiwiZGVmZXJyZWQiLCJsaWdodGluZyIsImdsb3ciLCJwYXJzZVRpbnQiLCJEZW1vIiwicmVmU2NlbmUiLCJfUmVhY3RfdXNlU3RhdGUiLCJzZXR0aW5ncyIsInNldFNldHRpbmdzIiwidXBkYXRlIiwiY2hhbmdlcyIsInNjZW5lIiwiYXBwbHlTZXR0aW5ncyIsIm9uUmVhZHkiLCJvbkNoYW5nZSIsInJhZGl1cyIsInN0cmVuZ3RoIiwidGludCIsImJsZW5kIiwic2NhbGUiLCJsZXZlbHMiLCJmYWxsb2ZmIiwidGhyZXNob2xkIiwia25lZSIsImRvd25zYW1wbGVGaWx0ZXIiLCJoZHIiLCJwYXJhbSIsIm90aGVycyIsIk9iamVjdCIsImNvbG9yIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93IiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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