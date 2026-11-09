"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_ambient-occlusion-screen-space_page_mdx-src_components_demo_CodeView-60cd3a"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
89298(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
/* import */ var _assets_mesh_suzanne_glb__rspack_import_5 = __webpack_require__(21278);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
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
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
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






/** Space between the plane and the objects. */ var GAP = 0.05;
function init(context, assets, refRefs, settings) {
    // #begin Initializing WebGL
    var root = new _tolokoban_tgd__rspack_import_1.TgdPainterGroup();
    context.add(root);
    refRefs.current = buildScene(context, assets, root, settings);
    context.camera.near = 0.1;
    context.camera.far = 50;
    context.camera.transfo.orientation = new _tolokoban_tgd__rspack_import_1.TgdTransfo({
        position: [
            3,
            4,
            5
        ]
    }).lookAt([
        0,
        0,
        0
    ]).orientation;
    context.camera.fitSpaceAtTarget(6, 6);
    context.play();
// #end
}
function Demo() {
    var refContext = react__rspack_import_3_default().useRef(null);
    var refRefs = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState("both"), 2), mode = _React_useState[0], setMode = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState("1"), 2), scale = _React_useState1[0], setScale = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState(2), 2), blur = _React_useState2[0], setBlur = _React_useState2[1];
    var _React_useState3 = _sliced_to_array(react__rspack_import_3_default().useState(0.5), 2), radius = _React_useState3[0], setRadius = _React_useState3[1];
    // Same default as TgdPainterAmbientOcclusionScreenSpace.
    var _React_useState4 = _sliced_to_array(react__rspack_import_3_default().useState("medium"), 2), quality = _React_useState4[0], setQuality = _React_useState4[1];
    var handleModeChange = function handleModeChange(value) {
        setMode(value);
        var context = refContext.current;
        var refs = refRefs.current;
        if (!context || !refs) return;
        activateGroups(refs, value, blur);
        context.paint();
    };
    var handleBlurChange = function handleBlurChange(value) {
        setBlur(value);
        var context = refContext.current;
        var refs = refRefs.current;
        if (!context || !refs) return;
        // The size of the blur is baked in the shader: we need new filters.
        refRefs.current = rebuildScene(context, refs, {
            mode: mode,
            scale: scale,
            blur: value,
            radius: radius,
            quality: quality
        });
        context.paint();
    };
    var handleRadiusChange = function handleRadiusChange(value) {
        setRadius(value);
        var context = refContext.current;
        var refs = refRefs.current;
        if (!context || !refs) return;
        refs.ao.radius = value;
        context.paint();
    };
    var handleScaleChange = function handleScaleChange(value) {
        setScale(value);
        var context = refContext.current;
        var refs = refRefs.current;
        if (!context || !refs) return;
        applyScale(refs, value);
        context.paint();
    };
    var handleQualityChange = function handleQualityChange(value) {
        setQuality(value);
        var context = refContext.current;
        var refs = refRefs.current;
        if (!context || !refs) return;
        // The number of samples is baked in the shader: we need a new painter.
        refRefs.current = rebuildScene(context, refs, {
            mode: mode,
            scale: scale,
            blur: blur,
            radius: radius,
            quality: value
        });
        context.paint();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            refContext.current = context;
            init(context, assets, refRefs, {
                mode: mode,
                scale: scale,
                blur: blur,
                radius: radius,
                quality: quality
            });
        },
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_glb__rspack_import_5
            }
        },
        controller: {
            inertiaOrbit: 1000
        },
        gizmo: true,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "S",
            width: "640px",
            maxWidth: "100%",
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    value: mode,
                    onChange: handleModeChange,
                    label: "View",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "scene"
                        }, "scene", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 147,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "textureAO"
                        }, "ao", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 148,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "both"
                        }, "both", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 149,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                    lineNumber: 146,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    label: "quality",
                    value: quality,
                    onChange: handleQualityChange,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "low"
                        }, "low", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 152,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "medium"
                        }, "medium", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 153,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "high"
                        }, "high", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 154,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                    lineNumber: 151,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    label: "viewportMatchingScale",
                    value: scale,
                    onChange: handleScaleChange,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "2"
                        }, "2", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 157,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1"
                        }, "1", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 158,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1/2"
                        }, "0.5", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 159,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "1/4"
                        }, "0.25", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 160,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                    lineNumber: 156,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    style: {
                        display: "flex",
                        gap: "1em",
                        width: "100%"
                    },
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                            value: blur,
                            onChange: handleBlurChange,
                            min: 0,
                            max: 32,
                            step: 1,
                            text: function text(value) {
                                return "blur: ".concat(value);
                            },
                            wide: true
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 163,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                            value: radius,
                            onChange: handleRadiusChange,
                            min: 0,
                            max: 5,
                            step: 0.1,
                            text: function text(value) {
                                return "radius: ".concat(value.toFixed(1));
                            },
                            wide: true
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                            lineNumber: 172,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
                    lineNumber: 162,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
            lineNumber: 138,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/ambient-occlusion-screen-space.demo.tsx",
        lineNumber: 130,
        columnNumber: 9
    }, this);
}
// #begin buildScene()
/**
 * Create all the painters of the scene and add them to `root`.
 */ function buildScene(context, assets, root, param) {
    var mode = param.mode, scale = param.scale, blur = param.blur, radius = param.radius, quality = param.quality;
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
        color: "rgb(255, 215, 175)",
        ambient: new _tolokoban_tgd__rspack_import_1.TgdLight({
            color: [
                0.5,
                0.5,
                0.5,
                1
            ]
        })
    });
    // The plane lies at y = 0, facing +Y.
    var plane = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryPlane({
            sizeX: 12,
            sizeY: 12,
            vecX: [
                1,
                0,
                0
            ],
            vecY: [
                0,
                0,
                -1
            ]
        }),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo(),
        visible: true,
        material: material
    };
    var suzanneGeometry = assets.glb.suzanne.makeGeometry();
    var _suzanneGeometry_computeBoundingBox_min = _sliced_to_array(suzanneGeometry.computeBoundingBox().min, 2), suzanneMinY = _suzanneGeometry_computeBoundingBox_min[1];
    var suzanne = {
        geometry: suzanneGeometry,
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                GAP - suzanneMinY,
                0
            ],
            scale: [
                1.2,
                1,
                1.2
            ]
        }),
        visible: true,
        material: material
    };
    var cubes = [
        makeCube(material, [
            -2.5,
            0,
            -1
        ], 0.3),
        makeCube(material, [
            2.2,
            0,
            -1.5
        ], -0.5),
        makeCube(material, [
            -1.5,
            0,
            2
        ], 0.9),
        makeCube(material, [
            2,
            0,
            1.8
        ], 0),
        makeCube(material, [
            0,
            0,
            -3
        ], 0.2)
    ];
    var meshes = [
        plane,
        suzanne
    ].concat(_to_consumable_array(cubes));
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: meshes
    });
    var ao = new _tolokoban_tgd__rspack_import_1.TgdPainterAmbientOcclusionScreenSpace(context, {
        textureNormals: deferred.textureNormals,
        textureDepth: deferred.textureDepth,
        quality: quality,
        radius: radius,
        bias: 0.02,
        viewportMatchingScale: 1
    });
    // The scene is rendered into a texture, to be combined with textureAO later.
    var textureScene = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context);
    var framebuffer = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        textureColor0: textureScene,
        depthBuffer: true,
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
                color: [
                    0.1,
                    0.22,
                    0.3,
                    1
                ],
                depth: 1
            }),
            new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
                depth: "lessOrEqual",
                cull: "back",
                blend: "off",
                children: [
                    new _tolokoban_tgd__rspack_import_1.TgdPainterMeshes(context, {
                        meshes: meshes
                    })
                ]
            })
        ]
    });
    // textureAO has a single channel (R32F): we display it in shades of grey.
    var filterGrey = new _tolokoban_tgd__rspack_import_1.TgdFilter({
        fragmentShaderCode: [
            "float ao = texture(uniTexture, varUV).r;",
            "FragColor = vec4(vec3(ao), 1.0);"
        ]
    });
    // Apply the ambient occlusion to the scene by multiplying the colors.
    var filterBoth = new _tolokoban_tgd__rspack_import_1.TgdFilter({
        textures: {
            uniTextureAO: ao.textureAO
        },
        fragmentShaderCode: [
            "vec4 color = texture(uniTexture, varUV);",
            "float ao = texture(uniTextureAO, varUV).r;",
            "FragColor = vec4(color.rgb * ao, color.a);"
        ]
    });
    var groups = {
        scene: new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: textureScene,
                flipY: true
            })
        ]),
        ao: new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: ao.textureAO,
                filters: [
                    filterGrey
                ],
                flipY: true
            })
        ]),
        both: new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: textureScene,
                filters: [
                    filterBoth
                ],
                flipY: true
            })
        ])
    };
    // textureAO uses R32F with NEAREST filtering, but the blur relies on bilinear interpolation.
    // So we copy it into a RGBA8 texture with LINEAR filtering first.
    var textureAOLinear = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        params: {
            magFilter: "LINEAR",
            minFilter: "LINEAR",
            wrapS: "CLAMP_TO_EDGE",
            wrapT: "CLAMP_TO_EDGE"
        }
    });
    var copy = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        textureColor0: textureAOLinear,
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: ao.textureAO,
                flipY: true
            })
        ]
    });
    // Horizontal and vertical blurs.
    var blurs = _tolokoban_tgd__rspack_import_1.TgdFilterBlur.createPair({
        size: blur
    });
    // Here, uniTexture is the blurred textureAO.
    var filterBothBlur = new _tolokoban_tgd__rspack_import_1.TgdFilter({
        textures: {
            uniTextureScene: textureScene
        },
        fragmentShaderCode: [
            "vec4 color = texture(uniTextureScene, varUV);",
            "float ao = texture(uniTexture, varUV).r;",
            "FragColor = vec4(color.rgb * ao, color.a);"
        ]
    });
    var groupsBlur = {
        scene: groups.scene,
        ao: new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: textureAOLinear,
                filters: _to_consumable_array(blurs).concat([
                    filterGrey
                ]),
                flipY: true
            })
        ]),
        both: new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: textureAOLinear,
                filters: _to_consumable_array(blurs).concat([
                    filterBothBlur
                ]),
                flipY: true
            })
        ])
    };
    var refs = {
        assets: assets,
        root: root,
        textures: [
            textureScene,
            textureAOLinear
        ],
        groups: groups,
        groupsBlur: groupsBlur,
        copy: copy,
        blurs: blurs,
        ao: ao
    };
    // Start with the initial values of the UI controls.
    activateGroups(refs, mode, blur);
    applyScale(refs, scale);
    root.add(// Must come first: the meshes have to move before being painted.
    makeBounce(suzanne), deferred, ao, framebuffer, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "off",
        children: [
            copy,
            groups.scene,
            groups.ao,
            groups.both,
            groupsBlur.ao,
            groupsBlur.both
        ]
    }));
    return refs;
}
// #end
// #begin rebuildScene()
/**
 * Release all the GPU resources of the scene, and build it again.
 */ function rebuildScene(context, param, settings) {
    var assets = param.assets, root = param.root, textures = param.textures;
    // Deletes the painters too.
    root.removeAll();
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = textures[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var texture = _step.value;
            texture.delete();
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
    return buildScene(context, assets, root, settings);
}
// #end
// #begin activateGroups()
/**
 * Only the group of the current `mode` is active.
 * The copy of textureAO is only needed when we blur it (`blur > 0`).
 */ function activateGroups(param, mode, blur) {
    var groups = param.groups, groupsBlur = param.groupsBlur, copy = param.copy;
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.keys(groups)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var key = _step.value;
            groups[key].active = false;
            groupsBlur[key].active = false;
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
    ;
    (blur > 0 ? groupsBlur : groups)[mode].active = true;
    copy.active = blur > 0 && mode !== "scene";
}
// #end
// #begin applyScale()
function applyScale(param, scale) {
    var ao = param.ao, blurs = param.blurs;
    // textureAO will be resized on next paint.
    ao.viewportMatchingScale = Number(scale);
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        // The blur is applied at full resolution: we widen it to cover the same number of AO pixels.
        for(var _iterator = blurs[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var filter = _step.value;
            filter.strength = 1 / Number(scale);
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
// #begin makeBounce()
/**
 * Suzanne bounces from her current Y to Y + 1, and back, in one second.
 */ function makeBounce(mesh) {
    var _mesh_transfo_position = _sliced_to_array(mesh.transfo.position, 3), x = _mesh_transfo_position[0], y = _mesh_transfo_position[1], z = _mesh_transfo_position[2];
    return function(time) {
        mesh.transfo.setPosition(x, y + Math.abs(Math.sin(Math.PI * time)), z);
    };
}
// #end
// #begin makeCube()
/**
 * A cube of size 1 floating `GAP` above the plane,
 * rotated by `angle` radians around the Y axis.
 */ function makeCube(material, param, angle) {
    var _param = _sliced_to_array(param, 3), x = _param[0], y = _param[1], z = _param[2];
    var transfo = new _tolokoban_tgd__rspack_import_1.TgdTransfo({
        position: [
            x,
            y + 0.5 + GAP,
            z
        ]
    });
    transfo.orbitAroundY(angle);
    return {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox(),
        transfo: transfo,
        visible: true,
        material: material
    };
} // #end


},
37413(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _ambient_occlusion_screen_space_demo__rspack_import_2 = __webpack_require__(89298);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    const root = new TgdPainterGroup()\n    context.add(root)\n    refRefs.current = buildScene(context, assets, root, settings)\n    context.camera.near = 0.1\n    context.camera.far = 50\n    context.camera.transfo.orientation = new TgdTransfo({ position: [3, 4, 5] }).lookAt([0, 0, 0]).orientation\n    context.camera.fitSpaceAtTarget(6, 6)\n    context.play()",
    "buildScene()": "/**\n * Create all the painters of the scene and add them to `root`.\n */\nfunction buildScene(\n    context: TgdContext,\n    assets: Assets,\n    root: TgdPainterGroup,\n    { mode, scale, blur, radius, quality }: Settings,\n): Refs {\n    const material = new TgdMaterialDiffuse({\n        color: \"rgb(255, 215, 175)\",\n        ambient: new TgdLight({\n            color: [0.5, 0.5, 0.5, 1],\n        }),\n    })\n    // The plane lies at y = 0, facing +Y.\n    const plane: TgdMesh = {\n        geometry: new TgdGeometryPlane({ sizeX: 12, sizeY: 12, vecX: [1, 0, 0], vecY: [0, 0, -1] }),\n        transfo: new TgdTransfo(),\n        visible: true,\n        material,\n    }\n    const suzanneGeometry = assets.glb.suzanne.makeGeometry()\n    const [, suzanneMinY] = suzanneGeometry.computeBoundingBox().min\n    const suzanne: TgdMesh = {\n        geometry: suzanneGeometry,\n        transfo: new TgdTransfo({ position: [0, GAP - suzanneMinY, 0], scale: [1.2, 1, 1.2] }),\n        visible: true,\n        material,\n    }\n    const cubes = [\n        makeCube(material, [-2.5, 0, -1], 0.3),\n        makeCube(material, [2.2, 0, -1.5], -0.5),\n        makeCube(material, [-1.5, 0, 2], 0.9),\n        makeCube(material, [2, 0, 1.8], 0),\n        makeCube(material, [0, 0, -3], 0.2),\n    ]\n    const meshes = [plane, suzanne, ...cubes]\n    const deferred = new TgdPainterDeferredShading(context, { meshes })\n    const ao = new TgdPainterAmbientOcclusionScreenSpace(context, {\n        textureNormals: deferred.textureNormals,\n        textureDepth: deferred.textureDepth,\n        quality,\n        radius,\n        bias: 0.02,\n        viewportMatchingScale: 1,\n    })\n    // The scene is rendered into a texture, to be combined with textureAO later.\n    const textureScene = new TgdTexture2D(context)\n    const framebuffer = new TgdPainterFramebuffer(context, {\n        textureColor0: textureScene,\n        depthBuffer: true,\n        children: [\n            new TgdPainterClear(context, { color: [0.1, 0.22, 0.3, 1], depth: 1 }),\n            new TgdPainterState(context, {\n                depth: \"lessOrEqual\",\n                cull: \"back\",\n                blend: \"off\",\n                children: [new TgdPainterMeshes(context, { meshes })],\n            }),\n        ],\n    })\n    // textureAO has a single channel (R32F): we display it in shades of grey.\n    const filterGrey = new TgdFilter({\n        fragmentShaderCode: [\"float ao = texture(uniTexture, varUV).r;\", \"FragColor = vec4(vec3(ao), 1.0);\"],\n    })\n    // Apply the ambient occlusion to the scene by multiplying the colors.\n    const filterBoth = new TgdFilter({\n        textures: { uniTextureAO: ao.textureAO },\n        fragmentShaderCode: [\n            \"vec4 color = texture(uniTexture, varUV);\",\n            \"float ao = texture(uniTextureAO, varUV).r;\",\n            \"FragColor = vec4(color.rgb * ao, color.a);\",\n        ],\n    })\n    const groups: Record<Mode, TgdPainterGroup> = {\n        scene: new TgdPainterGroup([new TgdPainterFilter(context, { texture: textureScene, flipY: true })]),\n        ao: new TgdPainterGroup([\n            new TgdPainterFilter(context, { texture: ao.textureAO, filters: [filterGrey], flipY: true }),\n        ]),\n        both: new TgdPainterGroup([\n            new TgdPainterFilter(context, { texture: textureScene, filters: [filterBoth], flipY: true }),\n        ]),\n    }\n    // textureAO uses R32F with NEAREST filtering, but the blur relies on bilinear interpolation.\n    // So we copy it into a RGBA8 texture with LINEAR filtering first.\n    const textureAOLinear = new TgdTexture2D(context, {\n        params: {\n            magFilter: \"LINEAR\",\n            minFilter: \"LINEAR\",\n            wrapS: \"CLAMP_TO_EDGE\",\n            wrapT: \"CLAMP_TO_EDGE\",\n        },\n    })\n    const copy = new TgdPainterFramebuffer(context, {\n        textureColor0: textureAOLinear,\n        children: [new TgdPainterFilter(context, { texture: ao.textureAO, flipY: true })],\n    })\n    // Horizontal and vertical blurs.\n    const blurs = TgdFilterBlur.createPair({ size: blur })\n    // Here, uniTexture is the blurred textureAO.\n    const filterBothBlur = new TgdFilter({\n        textures: { uniTextureScene: textureScene },\n        fragmentShaderCode: [\n            \"vec4 color = texture(uniTextureScene, varUV);\",\n            \"float ao = texture(uniTexture, varUV).r;\",\n            \"FragColor = vec4(color.rgb * ao, color.a);\",\n        ],\n    })\n    const groupsBlur: Record<Mode, TgdPainterGroup> = {\n        scene: groups.scene,\n        ao: new TgdPainterGroup([\n            new TgdPainterFilter(context, { texture: textureAOLinear, filters: [...blurs, filterGrey], flipY: true }),\n        ]),\n        both: new TgdPainterGroup([\n            new TgdPainterFilter(context, {\n                texture: textureAOLinear,\n                filters: [...blurs, filterBothBlur],\n                flipY: true,\n            }),\n        ]),\n    }\n    const refs: Refs = {\n        assets,\n        root,\n        textures: [textureScene, textureAOLinear],\n        groups,\n        groupsBlur,\n        copy,\n        blurs,\n        ao,\n    }\n    // Start with the initial values of the UI controls.\n    activateGroups(refs, mode, blur)\n    applyScale(refs, scale)\n    root.add(\n        // Must come first: the meshes have to move before being painted.\n        makeBounce(suzanne),\n        deferred,\n        ao,\n        framebuffer,\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"off\",\n            children: [copy, groups.scene, groups.ao, groups.both, groupsBlur.ao, groupsBlur.both],\n        }),\n    )\n    return refs\n}",
    "rebuildScene()": "/**\n * Release all the GPU resources of the scene, and build it again.\n */\nfunction rebuildScene(context: TgdContext, { assets, root, textures }: Refs, settings: Settings): Refs {\n    // Deletes the painters too.\n    root.removeAll()\n    for (const texture of textures) texture.delete()\n    return buildScene(context, assets, root, settings)\n}",
    "activateGroups()": "/**\n * Only the group of the current `mode` is active.\n * The copy of textureAO is only needed when we blur it (`blur > 0`).\n */\nfunction activateGroups({ groups, groupsBlur, copy }: Refs, mode: Mode, blur: number) {\n    for (const key of Object.keys(groups) as Mode[]) {\n        groups[key].active = false\n        groupsBlur[key].active = false\n    }\n    ;(blur > 0 ? groupsBlur : groups)[mode].active = true\n    copy.active = blur > 0 && mode !== \"scene\"\n}",
    "applyScale()": "function applyScale({ ao, blurs }: Refs, scale: Scale) {\n    // textureAO will be resized on next paint.\n    ao.viewportMatchingScale = Number(scale)\n    // The blur is applied at full resolution: we widen it to cover the same number of AO pixels.\n    for (const filter of blurs) filter.strength = 1 / Number(scale)\n}",
    "makeBounce()": "/**\n * Suzanne bounces from her current Y to Y + 1, and back, in one second.\n */\nfunction makeBounce(mesh: TgdMesh) {\n    const [x, y, z] = mesh.transfo.position\n    return (time: number) => {\n        mesh.transfo.setPosition(x, y + Math.abs(Math.sin(Math.PI * time)), z)\n    }\n}",
    "makeCube()": "/**\n * A cube of size 1 floating `GAP` above the plane,\n * rotated by `angle` radians around the Y axis.\n */\nfunction makeCube(material: TgdMaterialDiffuse, [x, y, z]: ArrayNumber3, angle: number): TgdMesh {\n    const transfo = new TgdTransfo({ position: [x, y + 0.5 + GAP, z] })\n    transfo.orbitAroundY(angle)\n    return {\n        geometry: new TgdGeometryBox(),\n        transfo,\n        visible: true,\n        material,\n    }\n}"
};
var FULL = "import {\n    type ArrayNumber3,\n    type TgdContext,\n    TgdFilter,\n    TgdFilterBlur,\n    TgdGeometryBox,\n    TgdGeometryPlane,\n    TgdLight,\n    TgdMaterialDiffuse,\n    type TgdMesh,\n    TgdPainterAmbientOcclusionScreenSpace,\n    TgdPainterClear,\n    TgdPainterDeferredShading,\n    TgdPainterFilter,\n    TgdPainterFramebuffer,\n    TgdPainterGroup,\n    TgdPainterMeshes,\n    TgdPainterState,\n    TgdTexture2D,\n    TgdTransfo,\n} from \"@tolokoban/tgd\"\nimport { ViewOptions, ViewPanel, ViewSlider } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\"\n\ntype Mode = \"scene\" | \"ao\" | \"both\"\ntype Scale = \"1\" | \"0.5\" | \"0.25\" | \"0.125\"\ntype Quality = \"low\" | \"medium\" | \"high\"\n\n/** Current values of the UI controls. */\ninterface Settings {\n    mode: Mode\n    scale: Scale\n    /** Size of the blur applied to textureAO (0 means no blur). */\n    blur: number\n    radius: number\n    quality: Quality\n}\n\ninterface Refs {\n    assets: Assets\n    /** Holds the whole scene, so we can rebuild it when `quality` or `blur` changes. */\n    root: TgdPainterGroup\n    /** Textures that are not owned by any painter. */\n    textures: TgdTexture2D[]\n    /** One group per mode: only the one of the current mode is active. */\n    groups: Record<Mode, TgdPainterGroup>\n    /** Same as `groups`, but with a blurred textureAO. */\n    groupsBlur: Record<Mode, TgdPainterGroup>\n    /** Copy of textureAO into a texture that can be sampled with bilinear interpolation. */\n    copy: TgdPainterFramebuffer\n    blurs: TgdFilterBlur[]\n    ao: TgdPainterAmbientOcclusionScreenSpace\n}\n\n/** Space between the plane and the objects. */\nconst GAP = 0.05\n\nfunction init(context: TgdContext, assets: Assets, refRefs: { current: Refs | null }, settings: Settings) {\n    const root = new TgdPainterGroup()\n    context.add(root)\n    refRefs.current = buildScene(context, assets, root, settings)\n    context.camera.near = 0.1\n    context.camera.far = 50\n    context.camera.transfo.orientation = new TgdTransfo({ position: [3, 4, 5] }).lookAt([0, 0, 0]).orientation\n    context.camera.fitSpaceAtTarget(6, 6)\n    context.play()\n}\n\nexport default function Demo() {\n    const refContext = React.useRef<TgdContext | null>(null)\n    const refRefs = React.useRef<Refs | null>(null)\n    const [mode, setMode] = React.useState<Mode>(\"both\")\n    const [scale, setScale] = React.useState<Scale>(\"1\")\n    const [blur, setBlur] = React.useState(2)\n    const [radius, setRadius] = React.useState(0.5)\n    // Same default as TgdPainterAmbientOcclusionScreenSpace.\n    const [quality, setQuality] = React.useState<Quality>(\"medium\")\n    const handleModeChange = (value: Mode) => {\n        setMode(value)\n        const context = refContext.current\n        const refs = refRefs.current\n        if (!context || !refs) return\n\n        activateGroups(refs, value, blur)\n        context.paint()\n    }\n    const handleBlurChange = (value: number) => {\n        setBlur(value)\n        const context = refContext.current\n        const refs = refRefs.current\n        if (!context || !refs) return\n\n        // The size of the blur is baked in the shader: we need new filters.\n        refRefs.current = rebuildScene(context, refs, { mode, scale, blur: value, radius, quality })\n        context.paint()\n    }\n    const handleRadiusChange = (value: number) => {\n        setRadius(value)\n        const context = refContext.current\n        const refs = refRefs.current\n        if (!context || !refs) return\n\n        refs.ao.radius = value\n        context.paint()\n    }\n    const handleScaleChange = (value: Scale) => {\n        setScale(value)\n        const context = refContext.current\n        const refs = refRefs.current\n        if (!context || !refs) return\n\n        applyScale(refs, value)\n        context.paint()\n    }\n    const handleQualityChange = (value: Quality) => {\n        setQuality(value)\n        const context = refContext.current\n        const refs = refRefs.current\n        if (!context || !refs) return\n\n        // The number of samples is baked in the shader: we need a new painter.\n        refRefs.current = rebuildScene(context, refs, { mode, scale, blur, radius, quality: value })\n        context.paint()\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                refContext.current = context\n                init(context, assets, refRefs, { mode, scale, blur, radius, quality })\n            }}\n            assets={{ glb: { suzanne: SuzanneURL } }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewPanel\n                display=\"flex\"\n                justifyContent=\"space-around\"\n                alignItems=\"center\"\n                flexWrap=\"wrap\"\n                gap=\"S\"\n                width=\"640px\"\n                maxWidth=\"100%\">\n                <ViewOptions value={mode} onChange={handleModeChange} label=\"View\">\n                    <div key=\"scene\">scene</div>\n                    <div key=\"ao\">textureAO</div>\n                    <div key=\"both\">both</div>\n                </ViewOptions>\n                <ViewOptions label=\"quality\" value={quality} onChange={handleQualityChange}>\n                    <div key=\"low\">low</div>\n                    <div key=\"medium\">medium</div>\n                    <div key=\"high\">high</div>\n                </ViewOptions>\n                <ViewOptions label=\"viewportMatchingScale\" value={scale} onChange={handleScaleChange}>\n                    <div key=\"2\">2</div>\n                    <div key=\"1\">1</div>\n                    <div key=\"0.5\">1/2</div>\n                    <div key=\"0.25\">1/4</div>\n                </ViewOptions>\n                <div style={{ display: \"flex\", gap: \"1em\", width: \"100%\" }}>\n                    <ViewSlider\n                        value={blur}\n                        onChange={handleBlurChange}\n                        min={0}\n                        max={32}\n                        step={1}\n                        text={(value) => `blur: ${value}`}\n                        wide\n                    />\n                    <ViewSlider\n                        value={radius}\n                        onChange={handleRadiusChange}\n                        min={0}\n                        max={5}\n                        step={0.1}\n                        text={(value) => `radius: ${value.toFixed(1)}`}\n                        wide\n                    />\n                </div>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * Create all the painters of the scene and add them to `root`.\n */\nfunction buildScene(\n    context: TgdContext,\n    assets: Assets,\n    root: TgdPainterGroup,\n    { mode, scale, blur, radius, quality }: Settings,\n): Refs {\n    const material = new TgdMaterialDiffuse({\n        color: \"rgb(255, 215, 175)\",\n        ambient: new TgdLight({\n            color: [0.5, 0.5, 0.5, 1],\n        }),\n    })\n    // The plane lies at y = 0, facing +Y.\n    const plane: TgdMesh = {\n        geometry: new TgdGeometryPlane({ sizeX: 12, sizeY: 12, vecX: [1, 0, 0], vecY: [0, 0, -1] }),\n        transfo: new TgdTransfo(),\n        visible: true,\n        material,\n    }\n    const suzanneGeometry = assets.glb.suzanne.makeGeometry()\n    const [, suzanneMinY] = suzanneGeometry.computeBoundingBox().min\n    const suzanne: TgdMesh = {\n        geometry: suzanneGeometry,\n        transfo: new TgdTransfo({ position: [0, GAP - suzanneMinY, 0], scale: [1.2, 1, 1.2] }),\n        visible: true,\n        material,\n    }\n    const cubes = [\n        makeCube(material, [-2.5, 0, -1], 0.3),\n        makeCube(material, [2.2, 0, -1.5], -0.5),\n        makeCube(material, [-1.5, 0, 2], 0.9),\n        makeCube(material, [2, 0, 1.8], 0),\n        makeCube(material, [0, 0, -3], 0.2),\n    ]\n    const meshes = [plane, suzanne, ...cubes]\n    const deferred = new TgdPainterDeferredShading(context, { meshes })\n    const ao = new TgdPainterAmbientOcclusionScreenSpace(context, {\n        textureNormals: deferred.textureNormals,\n        textureDepth: deferred.textureDepth,\n        quality,\n        radius,\n        bias: 0.02,\n        viewportMatchingScale: 1,\n    })\n    // The scene is rendered into a texture, to be combined with textureAO later.\n    const textureScene = new TgdTexture2D(context)\n    const framebuffer = new TgdPainterFramebuffer(context, {\n        textureColor0: textureScene,\n        depthBuffer: true,\n        children: [\n            new TgdPainterClear(context, { color: [0.1, 0.22, 0.3, 1], depth: 1 }),\n            new TgdPainterState(context, {\n                depth: \"lessOrEqual\",\n                cull: \"back\",\n                blend: \"off\",\n                children: [new TgdPainterMeshes(context, { meshes })],\n            }),\n        ],\n    })\n    // textureAO has a single channel (R32F): we display it in shades of grey.\n    const filterGrey = new TgdFilter({\n        fragmentShaderCode: [\"float ao = texture(uniTexture, varUV).r;\", \"FragColor = vec4(vec3(ao), 1.0);\"],\n    })\n    // Apply the ambient occlusion to the scene by multiplying the colors.\n    const filterBoth = new TgdFilter({\n        textures: { uniTextureAO: ao.textureAO },\n        fragmentShaderCode: [\n            \"vec4 color = texture(uniTexture, varUV);\",\n            \"float ao = texture(uniTextureAO, varUV).r;\",\n            \"FragColor = vec4(color.rgb * ao, color.a);\",\n        ],\n    })\n    const groups: Record<Mode, TgdPainterGroup> = {\n        scene: new TgdPainterGroup([new TgdPainterFilter(context, { texture: textureScene, flipY: true })]),\n        ao: new TgdPainterGroup([\n            new TgdPainterFilter(context, { texture: ao.textureAO, filters: [filterGrey], flipY: true }),\n        ]),\n        both: new TgdPainterGroup([\n            new TgdPainterFilter(context, { texture: textureScene, filters: [filterBoth], flipY: true }),\n        ]),\n    }\n    // textureAO uses R32F with NEAREST filtering, but the blur relies on bilinear interpolation.\n    // So we copy it into a RGBA8 texture with LINEAR filtering first.\n    const textureAOLinear = new TgdTexture2D(context, {\n        params: {\n            magFilter: \"LINEAR\",\n            minFilter: \"LINEAR\",\n            wrapS: \"CLAMP_TO_EDGE\",\n            wrapT: \"CLAMP_TO_EDGE\",\n        },\n    })\n    const copy = new TgdPainterFramebuffer(context, {\n        textureColor0: textureAOLinear,\n        children: [new TgdPainterFilter(context, { texture: ao.textureAO, flipY: true })],\n    })\n    // Horizontal and vertical blurs.\n    const blurs = TgdFilterBlur.createPair({ size: blur })\n    // Here, uniTexture is the blurred textureAO.\n    const filterBothBlur = new TgdFilter({\n        textures: { uniTextureScene: textureScene },\n        fragmentShaderCode: [\n            \"vec4 color = texture(uniTextureScene, varUV);\",\n            \"float ao = texture(uniTexture, varUV).r;\",\n            \"FragColor = vec4(color.rgb * ao, color.a);\",\n        ],\n    })\n    const groupsBlur: Record<Mode, TgdPainterGroup> = {\n        scene: groups.scene,\n        ao: new TgdPainterGroup([\n            new TgdPainterFilter(context, { texture: textureAOLinear, filters: [...blurs, filterGrey], flipY: true }),\n        ]),\n        both: new TgdPainterGroup([\n            new TgdPainterFilter(context, {\n                texture: textureAOLinear,\n                filters: [...blurs, filterBothBlur],\n                flipY: true,\n            }),\n        ]),\n    }\n    const refs: Refs = {\n        assets,\n        root,\n        textures: [textureScene, textureAOLinear],\n        groups,\n        groupsBlur,\n        copy,\n        blurs,\n        ao,\n    }\n    // Start with the initial values of the UI controls.\n    activateGroups(refs, mode, blur)\n    applyScale(refs, scale)\n    root.add(\n        // Must come first: the meshes have to move before being painted.\n        makeBounce(suzanne),\n        deferred,\n        ao,\n        framebuffer,\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"off\",\n            children: [copy, groups.scene, groups.ao, groups.both, groupsBlur.ao, groupsBlur.both],\n        }),\n    )\n    return refs\n}\n\n/**\n * Release all the GPU resources of the scene, and build it again.\n */\nfunction rebuildScene(context: TgdContext, { assets, root, textures }: Refs, settings: Settings): Refs {\n    // Deletes the painters too.\n    root.removeAll()\n    for (const texture of textures) texture.delete()\n    return buildScene(context, assets, root, settings)\n}\n\n/**\n * Only the group of the current `mode` is active.\n * The copy of textureAO is only needed when we blur it (`blur > 0`).\n */\nfunction activateGroups({ groups, groupsBlur, copy }: Refs, mode: Mode, blur: number) {\n    for (const key of Object.keys(groups) as Mode[]) {\n        groups[key].active = false\n        groupsBlur[key].active = false\n    }\n    ;(blur > 0 ? groupsBlur : groups)[mode].active = true\n    copy.active = blur > 0 && mode !== \"scene\"\n}\n\nfunction applyScale({ ao, blurs }: Refs, scale: Scale) {\n    // textureAO will be resized on next paint.\n    ao.viewportMatchingScale = Number(scale)\n    // The blur is applied at full resolution: we widen it to cover the same number of AO pixels.\n    for (const filter of blurs) filter.strength = 1 / Number(scale)\n}\n\n/**\n * Suzanne bounces from her current Y to Y + 1, and back, in one second.\n */\nfunction makeBounce(mesh: TgdMesh) {\n    const [x, y, z] = mesh.transfo.position\n    return (time: number) => {\n        mesh.transfo.setPosition(x, y + Math.abs(Math.sin(Math.PI * time)), z)\n    }\n}\n\n/**\n * A cube of size 1 floating `GAP` above the plane,\n * rotated by `angle` radians around the Y axis.\n */\nfunction makeCube(material: TgdMaterialDiffuse, [x, y, z]: ArrayNumber3, angle: number): TgdMesh {\n    const transfo = new TgdTransfo({ position: [x, y + 0.5 + GAP, z] })\n    transfo.orbitAroundY(angle)\n    return {\n        geometry: new TgdGeometryBox(),\n        transfo,\n        visible: true,\n        material,\n    }\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_ambient_occlusion_screen_space_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/_ambient-occlusion-screen-space/index.tsx",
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
84835(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _ambient_occlusion_screen_space__rspack_import_1 = __webpack_require__(37413);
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
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterAmbientOcclusionScreenSpace.html",
                    children: "TgdPainterAmbientOcclusionScreenSpace"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Screen Space Ambient Occlusion (SSAO) computed from the normals and the depth\nof a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/deferred-shading",
                        children: "TgdPainterDeferredShading"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 6,
                        columnNumber: 6
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_ambient_occlusion_screen_space__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureAO"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 10,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "R32F"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 10,
                                columnNumber: 16
                            }, this),
                            ") holds the ambient light factor, from 0 (fully occluded) to 1 (not occluded).\nTexels where nothing has been painted hold 1."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 10,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "quality"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 12,
                                columnNumber: 3
                            }, this),
                            " sets the number of samples per pixel: 8 (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"low\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 12,
                                columnNumber: 54
                            }, this),
                            "), 16 (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"medium\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 12,
                                columnNumber: 68
                            }, this),
                            ") or 32 (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"high\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 12,
                                columnNumber: 87
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 12,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "radius"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 13,
                                columnNumber: 3
                            }, this),
                            " (default 0.5) is the size, in camera space units, of the hemisphere where we look for occluders,\nand ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "bias"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 14,
                                columnNumber: 7
                            }, this),
                            " (default 0.02) prevents a surface from occluding itself."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 13,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "viewportMatchingScale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 15,
                                columnNumber: 3
                            }, this),
                            " (default 1) multiplies the size of the context to get the size of ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureAO"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 15,
                                columnNumber: 93
                            }, this),
                            ".\nUse 0.5 to compute four times fewer pixels."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "radius"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 17,
                                columnNumber: 3
                            }, this),
                            ", ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "bias"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 17,
                                columnNumber: 13
                            }, this),
                            " and ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "viewportMatchingScale"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                                lineNumber: 17,
                                columnNumber: 24
                            }, this),
                            " can be set in the options, and changed at any time."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "No blur is applied: each pixel rotates the samples by a different angle, so the result is noisy.\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureAO"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 20,
                        columnNumber: 1
                    }, this),
                    " has a single channel, so the demo displays it in shades of grey with a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterFilter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                        lineNumber: 20,
                        columnNumber: 84
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 19,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        " deferred = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdPainterDeferredShading"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        "(context, { meshes })\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        " ao = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdPainterAmbientOcclusionScreenSpace"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        "(context, {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "textureNormals"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        ": deferred.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "textureNormals"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "textureDepth"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        ": deferred.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "textureDepth"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "quality"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"medium\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        ",\n})\ncontext.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "add"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
                        }, this),
                        "(deferred, ao)\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                    lineNumber: 22,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 22,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 32,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                    lineNumber: 34,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
                lineNumber: 34,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/ambient-occlusion-screen-space/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2VfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlldy02MGNkM2EuYmFhOTdjMmI2ZmI2NTcxMy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvYW1iaWVudC1vY2NsdXNpb24tc2NyZWVuLXNwYWNlL19hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2UvYW1iaWVudC1vY2NsdXNpb24tc2NyZWVuLXNwYWNlLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2FtYmllbnQtb2NjbHVzaW9uLXNjcmVlbi1zcGFjZS9fYW1iaWVudC1vY2NsdXNpb24tc2NyZWVuLXNwYWNlL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2UvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG4gICAgdHlwZSBBcnJheU51bWJlcjMsXG4gICAgdHlwZSBUZ2RDb250ZXh0LFxuICAgIFRnZEZpbHRlcixcbiAgICBUZ2RGaWx0ZXJCbHVyLFxuICAgIFRnZEdlb21ldHJ5Qm94LFxuICAgIFRnZEdlb21ldHJ5UGxhbmUsXG4gICAgVGdkTGlnaHQsXG4gICAgVGdkTWF0ZXJpYWxEaWZmdXNlLFxuICAgIHR5cGUgVGdkTWVzaCxcbiAgICBUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlLFxuICAgIFRnZFBhaW50ZXJDbGVhcixcbiAgICBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXG4gICAgVGdkUGFpbnRlckZyYW1lYnVmZmVyLFxuICAgIFRnZFBhaW50ZXJHcm91cCxcbiAgICBUZ2RQYWludGVyTWVzaGVzLFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RUZXh0dXJlMkQsXG4gICAgVGdkVHJhbnNmbyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTbGlkZXIgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5pbXBvcnQgU3V6YW5uZVVSTCBmcm9tIFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLmdsYlwiXG5cbnR5cGUgTW9kZSA9IFwic2NlbmVcIiB8IFwiYW9cIiB8IFwiYm90aFwiXG50eXBlIFNjYWxlID0gXCIxXCIgfCBcIjAuNVwiIHwgXCIwLjI1XCIgfCBcIjAuMTI1XCJcbnR5cGUgUXVhbGl0eSA9IFwibG93XCIgfCBcIm1lZGl1bVwiIHwgXCJoaWdoXCJcblxuLyoqIEN1cnJlbnQgdmFsdWVzIG9mIHRoZSBVSSBjb250cm9scy4gKi9cbmludGVyZmFjZSBTZXR0aW5ncyB7XG4gICAgbW9kZTogTW9kZVxuICAgIHNjYWxlOiBTY2FsZVxuICAgIC8qKiBTaXplIG9mIHRoZSBibHVyIGFwcGxpZWQgdG8gdGV4dHVyZUFPICgwIG1lYW5zIG5vIGJsdXIpLiAqL1xuICAgIGJsdXI6IG51bWJlclxuICAgIHJhZGl1czogbnVtYmVyXG4gICAgcXVhbGl0eTogUXVhbGl0eVxufVxuXG5pbnRlcmZhY2UgUmVmcyB7XG4gICAgYXNzZXRzOiBBc3NldHNcbiAgICAvKiogSG9sZHMgdGhlIHdob2xlIHNjZW5lLCBzbyB3ZSBjYW4gcmVidWlsZCBpdCB3aGVuIGBxdWFsaXR5YCBvciBgYmx1cmAgY2hhbmdlcy4gKi9cbiAgICByb290OiBUZ2RQYWludGVyR3JvdXBcbiAgICAvKiogVGV4dHVyZXMgdGhhdCBhcmUgbm90IG93bmVkIGJ5IGFueSBwYWludGVyLiAqL1xuICAgIHRleHR1cmVzOiBUZ2RUZXh0dXJlMkRbXVxuICAgIC8qKiBPbmUgZ3JvdXAgcGVyIG1vZGU6IG9ubHkgdGhlIG9uZSBvZiB0aGUgY3VycmVudCBtb2RlIGlzIGFjdGl2ZS4gKi9cbiAgICBncm91cHM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+XG4gICAgLyoqIFNhbWUgYXMgYGdyb3Vwc2AsIGJ1dCB3aXRoIGEgYmx1cnJlZCB0ZXh0dXJlQU8uICovXG4gICAgZ3JvdXBzQmx1cjogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD5cbiAgICAvKiogQ29weSBvZiB0ZXh0dXJlQU8gaW50byBhIHRleHR1cmUgdGhhdCBjYW4gYmUgc2FtcGxlZCB3aXRoIGJpbGluZWFyIGludGVycG9sYXRpb24uICovXG4gICAgY29weTogVGdkUGFpbnRlckZyYW1lYnVmZmVyXG4gICAgYmx1cnM6IFRnZEZpbHRlckJsdXJbXVxuICAgIGFvOiBUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlXG59XG5cbi8qKiBTcGFjZSBiZXR3ZWVuIHRoZSBwbGFuZSBhbmQgdGhlIG9iamVjdHMuICovXG5jb25zdCBHQVAgPSAwLjA1XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIHJlZlJlZnM6IHsgY3VycmVudDogUmVmcyB8IG51bGwgfSwgc2V0dGluZ3M6IFNldHRpbmdzKSB7XG4gICAgLy8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuICAgIGNvbnN0IHJvb3QgPSBuZXcgVGdkUGFpbnRlckdyb3VwKClcbiAgICBjb250ZXh0LmFkZChyb290KVxuICAgIHJlZlJlZnMuY3VycmVudCA9IGJ1aWxkU2NlbmUoY29udGV4dCwgYXNzZXRzLCByb290LCBzZXR0aW5ncylcbiAgICBjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXG4gICAgY29udGV4dC5jYW1lcmEuZmFyID0gNTBcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzMsIDQsIDVdIH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LCA2KVxuICAgIGNvbnRleHQucGxheSgpXG4gICAgLy8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgcmVmUmVmcyA9IFJlYWN0LnVzZVJlZjxSZWZzIHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBbbW9kZSwgc2V0TW9kZV0gPSBSZWFjdC51c2VTdGF0ZTxNb2RlPihcImJvdGhcIilcbiAgICBjb25zdCBbc2NhbGUsIHNldFNjYWxlXSA9IFJlYWN0LnVzZVN0YXRlPFNjYWxlPihcIjFcIilcbiAgICBjb25zdCBbYmx1ciwgc2V0Qmx1cl0gPSBSZWFjdC51c2VTdGF0ZSgyKVxuICAgIGNvbnN0IFtyYWRpdXMsIHNldFJhZGl1c10gPSBSZWFjdC51c2VTdGF0ZSgwLjUpXG4gICAgLy8gU2FtZSBkZWZhdWx0IGFzIFRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2UuXG4gICAgY29uc3QgW3F1YWxpdHksIHNldFF1YWxpdHldID0gUmVhY3QudXNlU3RhdGU8UXVhbGl0eT4oXCJtZWRpdW1cIilcbiAgICBjb25zdCBoYW5kbGVNb2RlQ2hhbmdlID0gKHZhbHVlOiBNb2RlKSA9PiB7XG4gICAgICAgIHNldE1vZGUodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3QgcmVmcyA9IHJlZlJlZnMuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxuXG4gICAgICAgIGFjdGl2YXRlR3JvdXBzKHJlZnMsIHZhbHVlLCBibHVyKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlQmx1ckNoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIHNldEJsdXIodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3QgcmVmcyA9IHJlZlJlZnMuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxuXG4gICAgICAgIC8vIFRoZSBzaXplIG9mIHRoZSBibHVyIGlzIGJha2VkIGluIHRoZSBzaGFkZXI6IHdlIG5lZWQgbmV3IGZpbHRlcnMuXG4gICAgICAgIHJlZlJlZnMuY3VycmVudCA9IHJlYnVpbGRTY2VuZShjb250ZXh0LCByZWZzLCB7IG1vZGUsIHNjYWxlLCBibHVyOiB2YWx1ZSwgcmFkaXVzLCBxdWFsaXR5IH0pXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVSYWRpdXNDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xuICAgICAgICBzZXRSYWRpdXModmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3QgcmVmcyA9IHJlZlJlZnMuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxuXG4gICAgICAgIHJlZnMuYW8ucmFkaXVzID0gdmFsdWVcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVNjYWxlQ2hhbmdlID0gKHZhbHVlOiBTY2FsZSkgPT4ge1xuICAgICAgICBzZXRTY2FsZSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlTY2FsZShyZWZzLCB2YWx1ZSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVF1YWxpdHlDaGFuZ2UgPSAodmFsdWU6IFF1YWxpdHkpID0+IHtcbiAgICAgICAgc2V0UXVhbGl0eSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXG5cbiAgICAgICAgLy8gVGhlIG51bWJlciBvZiBzYW1wbGVzIGlzIGJha2VkIGluIHRoZSBzaGFkZXI6IHdlIG5lZWQgYSBuZXcgcGFpbnRlci5cbiAgICAgICAgcmVmUmVmcy5jdXJyZW50ID0gcmVidWlsZFNjZW5lKGNvbnRleHQsIHJlZnMsIHsgbW9kZSwgc2NhbGUsIGJsdXIsIHJhZGl1cywgcXVhbGl0eTogdmFsdWUgfSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIHJldHVybiAoXG4gICAgICAgIDxWaWV3XG4gICAgICAgICAgICBvblJlYWR5PXsoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpID0+IHtcbiAgICAgICAgICAgICAgICByZWZDb250ZXh0LmN1cnJlbnQgPSBjb250ZXh0XG4gICAgICAgICAgICAgICAgaW5pdChjb250ZXh0LCBhc3NldHMsIHJlZlJlZnMsIHsgbW9kZSwgc2NhbGUsIGJsdXIsIHJhZGl1cywgcXVhbGl0eSB9KVxuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuICAgICAgICAgICAgZ2l6bW8+XG4gICAgICAgICAgICA8Vmlld1BhbmVsXG4gICAgICAgICAgICAgICAgZGlzcGxheT1cImZsZXhcIlxuICAgICAgICAgICAgICAgIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCJcbiAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zPVwiY2VudGVyXCJcbiAgICAgICAgICAgICAgICBmbGV4V3JhcD1cIndyYXBcIlxuICAgICAgICAgICAgICAgIGdhcD1cIlNcIlxuICAgICAgICAgICAgICAgIHdpZHRoPVwiNjQwcHhcIlxuICAgICAgICAgICAgICAgIG1heFdpZHRoPVwiMTAwJVwiPlxuICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyB2YWx1ZT17bW9kZX0gb25DaGFuZ2U9e2hhbmRsZU1vZGVDaGFuZ2V9IGxhYmVsPVwiVmlld1wiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cInNjZW5lXCI+c2NlbmU8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJhb1wiPnRleHR1cmVBTzwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImJvdGhcIj5ib3RoPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgbGFiZWw9XCJxdWFsaXR5XCIgdmFsdWU9e3F1YWxpdHl9IG9uQ2hhbmdlPXtoYW5kbGVRdWFsaXR5Q2hhbmdlfT5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJsb3dcIj5sb3c8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJtZWRpdW1cIj5tZWRpdW08L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJoaWdoXCI+aGlnaDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIGxhYmVsPVwidmlld3BvcnRNYXRjaGluZ1NjYWxlXCIgdmFsdWU9e3NjYWxlfSBvbkNoYW5nZT17aGFuZGxlU2NhbGVDaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIjJcIj4yPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiMVwiPjE8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCIwLjVcIj4xLzI8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCIwLjI1XCI+MS80PC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6IFwiZmxleFwiLCBnYXA6IFwiMWVtXCIsIHdpZHRoOiBcIjEwMCVcIiB9fT5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTbGlkZXJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtibHVyfVxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUJsdXJDaGFuZ2V9XG4gICAgICAgICAgICAgICAgICAgICAgICBtaW49ezB9XG4gICAgICAgICAgICAgICAgICAgICAgICBtYXg9ezMyfVxuICAgICAgICAgICAgICAgICAgICAgICAgc3RlcD17MX1cbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ9eyh2YWx1ZSkgPT4gYGJsdXI6ICR7dmFsdWV9YH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZGVcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTbGlkZXJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtyYWRpdXN9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlUmFkaXVzQ2hhbmdlfVxuICAgICAgICAgICAgICAgICAgICAgICAgbWluPXswfVxuICAgICAgICAgICAgICAgICAgICAgICAgbWF4PXs1fVxuICAgICAgICAgICAgICAgICAgICAgICAgc3RlcD17MC4xfVxuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dD17KHZhbHVlKSA9PiBgcmFkaXVzOiAke3ZhbHVlLnRvRml4ZWQoMSl9YH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZGVcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICA8L1ZpZXc+XG4gICAgKVxufVxuXG4vLyAjYmVnaW4gYnVpbGRTY2VuZSgpXG4vKipcbiAqIENyZWF0ZSBhbGwgdGhlIHBhaW50ZXJzIG9mIHRoZSBzY2VuZSBhbmQgYWRkIHRoZW0gdG8gYHJvb3RgLlxuICovXG5mdW5jdGlvbiBidWlsZFNjZW5lKFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXG4gICAgYXNzZXRzOiBBc3NldHMsXG4gICAgcm9vdDogVGdkUGFpbnRlckdyb3VwLFxuICAgIHsgbW9kZSwgc2NhbGUsIGJsdXIsIHJhZGl1cywgcXVhbGl0eSB9OiBTZXR0aW5ncyxcbik6IFJlZnMge1xuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XG4gICAgICAgIGNvbG9yOiBcInJnYigyNTUsIDIxNSwgMTc1KVwiLFxuICAgICAgICBhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xuICAgICAgICAgICAgY29sb3I6IFswLjUsIDAuNSwgMC41LCAxXSxcbiAgICAgICAgfSksXG4gICAgfSlcbiAgICAvLyBUaGUgcGxhbmUgbGllcyBhdCB5ID0gMCwgZmFjaW5nICtZLlxuICAgIGNvbnN0IHBsYW5lOiBUZ2RNZXNoID0ge1xuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMTIsIHNpemVZOiAxMiwgdmVjWDogWzEsIDAsIDBdLCB2ZWNZOiBbMCwgMCwgLTFdIH0pLFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICBtYXRlcmlhbCxcbiAgICB9XG4gICAgY29uc3Qgc3V6YW5uZUdlb21ldHJ5ID0gYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpXG4gICAgY29uc3QgWywgc3V6YW5uZU1pblldID0gc3V6YW5uZUdlb21ldHJ5LmNvbXB1dGVCb3VuZGluZ0JveCgpLm1pblxuICAgIGNvbnN0IHN1emFubmU6IFRnZE1lc2ggPSB7XG4gICAgICAgIGdlb21ldHJ5OiBzdXphbm5lR2VvbWV0cnksXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCBHQVAgLSBzdXphbm5lTWluWSwgMF0sIHNjYWxlOiBbMS4yLCAxLCAxLjJdIH0pLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICBtYXRlcmlhbCxcbiAgICB9XG4gICAgY29uc3QgY3ViZXMgPSBbXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbLTIuNSwgMCwgLTFdLCAwLjMpLFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzIuMiwgMCwgLTEuNV0sIC0wLjUpLFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWy0xLjUsIDAsIDJdLCAwLjkpLFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzIsIDAsIDEuOF0sIDApLFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzAsIDAsIC0zXSwgMC4yKSxcbiAgICBdXG4gICAgY29uc3QgbWVzaGVzID0gW3BsYW5lLCBzdXphbm5lLCAuLi5jdWJlc11cbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXG4gICAgY29uc3QgYW8gPSBuZXcgVGdkUGFpbnRlckFtYmllbnRPY2NsdXNpb25TY3JlZW5TcGFjZShjb250ZXh0LCB7XG4gICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcbiAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXG4gICAgICAgIHF1YWxpdHksXG4gICAgICAgIHJhZGl1cyxcbiAgICAgICAgYmlhczogMC4wMixcbiAgICAgICAgdmlld3BvcnRNYXRjaGluZ1NjYWxlOiAxLFxuICAgIH0pXG4gICAgLy8gVGhlIHNjZW5lIGlzIHJlbmRlcmVkIGludG8gYSB0ZXh0dXJlLCB0byBiZSBjb21iaW5lZCB3aXRoIHRleHR1cmVBTyBsYXRlci5cbiAgICBjb25zdCB0ZXh0dXJlU2NlbmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpXG4gICAgY29uc3QgZnJhbWVidWZmZXIgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcbiAgICAgICAgdGV4dHVyZUNvbG9yMDogdGV4dHVyZVNjZW5lLFxuICAgICAgICBkZXB0aEJ1ZmZlcjogdHJ1ZSxcbiAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4yMiwgMC4zLCAxXSwgZGVwdGg6IDEgfSksXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcbiAgICAgICAgICAgICAgICBkZXB0aDogXCJsZXNzT3JFcXVhbFwiLFxuICAgICAgICAgICAgICAgIGN1bGw6IFwiYmFja1wiLFxuICAgICAgICAgICAgICAgIGJsZW5kOiBcIm9mZlwiLFxuICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJNZXNoZXMoY29udGV4dCwgeyBtZXNoZXMgfSldLFxuICAgICAgICAgICAgfSksXG4gICAgICAgIF0sXG4gICAgfSlcbiAgICAvLyB0ZXh0dXJlQU8gaGFzIGEgc2luZ2xlIGNoYW5uZWwgKFIzMkYpOiB3ZSBkaXNwbGF5IGl0IGluIHNoYWRlcyBvZiBncmV5LlxuICAgIGNvbnN0IGZpbHRlckdyZXkgPSBuZXcgVGdkRmlsdGVyKHtcbiAgICAgICAgZnJhZ21lbnRTaGFkZXJDb2RlOiBbXCJmbG9hdCBhbyA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpLnI7XCIsIFwiRnJhZ0NvbG9yID0gdmVjNCh2ZWMzKGFvKSwgMS4wKTtcIl0sXG4gICAgfSlcbiAgICAvLyBBcHBseSB0aGUgYW1iaWVudCBvY2NsdXNpb24gdG8gdGhlIHNjZW5lIGJ5IG11bHRpcGx5aW5nIHRoZSBjb2xvcnMuXG4gICAgY29uc3QgZmlsdGVyQm90aCA9IG5ldyBUZ2RGaWx0ZXIoe1xuICAgICAgICB0ZXh0dXJlczogeyB1bmlUZXh0dXJlQU86IGFvLnRleHR1cmVBTyB9LFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcbiAgICAgICAgICAgIFwidmVjNCBjb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpO1wiLFxuICAgICAgICAgICAgXCJmbG9hdCBhbyA9IHRleHR1cmUodW5pVGV4dHVyZUFPLCB2YXJVVikucjtcIixcbiAgICAgICAgICAgIFwiRnJhZ0NvbG9yID0gdmVjNChjb2xvci5yZ2IgKiBhbywgY29sb3IuYSk7XCIsXG4gICAgICAgIF0sXG4gICAgfSlcbiAgICBjb25zdCBncm91cHM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+ID0ge1xuICAgICAgICBzY2VuZTogbmV3IFRnZFBhaW50ZXJHcm91cChbbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiB0ZXh0dXJlU2NlbmUsIGZsaXBZOiB0cnVlIH0pXSksXG4gICAgICAgIGFvOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogYW8udGV4dHVyZUFPLCBmaWx0ZXJzOiBbZmlsdGVyR3JleV0sIGZsaXBZOiB0cnVlIH0pLFxuICAgICAgICBdKSxcbiAgICAgICAgYm90aDogbmV3IFRnZFBhaW50ZXJHcm91cChbXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVTY2VuZSwgZmlsdGVyczogW2ZpbHRlckJvdGhdLCBmbGlwWTogdHJ1ZSB9KSxcbiAgICAgICAgXSksXG4gICAgfVxuICAgIC8vIHRleHR1cmVBTyB1c2VzIFIzMkYgd2l0aCBORUFSRVNUIGZpbHRlcmluZywgYnV0IHRoZSBibHVyIHJlbGllcyBvbiBiaWxpbmVhciBpbnRlcnBvbGF0aW9uLlxuICAgIC8vIFNvIHdlIGNvcHkgaXQgaW50byBhIFJHQkE4IHRleHR1cmUgd2l0aCBMSU5FQVIgZmlsdGVyaW5nIGZpcnN0LlxuICAgIGNvbnN0IHRleHR1cmVBT0xpbmVhciA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuICAgICAgICBwYXJhbXM6IHtcbiAgICAgICAgICAgIG1hZ0ZpbHRlcjogXCJMSU5FQVJcIixcbiAgICAgICAgICAgIG1pbkZpbHRlcjogXCJMSU5FQVJcIixcbiAgICAgICAgICAgIHdyYXBTOiBcIkNMQU1QX1RPX0VER0VcIixcbiAgICAgICAgICAgIHdyYXBUOiBcIkNMQU1QX1RPX0VER0VcIixcbiAgICAgICAgfSxcbiAgICB9KVxuICAgIGNvbnN0IGNvcHkgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcbiAgICAgICAgdGV4dHVyZUNvbG9yMDogdGV4dHVyZUFPTGluZWFyLFxuICAgICAgICBjaGlsZHJlbjogW25ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogYW8udGV4dHVyZUFPLCBmbGlwWTogdHJ1ZSB9KV0sXG4gICAgfSlcbiAgICAvLyBIb3Jpem9udGFsIGFuZCB2ZXJ0aWNhbCBibHVycy5cbiAgICBjb25zdCBibHVycyA9IFRnZEZpbHRlckJsdXIuY3JlYXRlUGFpcih7IHNpemU6IGJsdXIgfSlcbiAgICAvLyBIZXJlLCB1bmlUZXh0dXJlIGlzIHRoZSBibHVycmVkIHRleHR1cmVBTy5cbiAgICBjb25zdCBmaWx0ZXJCb3RoQmx1ciA9IG5ldyBUZ2RGaWx0ZXIoe1xuICAgICAgICB0ZXh0dXJlczogeyB1bmlUZXh0dXJlU2NlbmU6IHRleHR1cmVTY2VuZSB9LFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcbiAgICAgICAgICAgIFwidmVjNCBjb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZVNjZW5lLCB2YXJVVik7XCIsXG4gICAgICAgICAgICBcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVikucjtcIixcbiAgICAgICAgICAgIFwiRnJhZ0NvbG9yID0gdmVjNChjb2xvci5yZ2IgKiBhbywgY29sb3IuYSk7XCIsXG4gICAgICAgIF0sXG4gICAgfSlcbiAgICBjb25zdCBncm91cHNCbHVyOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckdyb3VwPiA9IHtcbiAgICAgICAgc2NlbmU6IGdyb3Vwcy5zY2VuZSxcbiAgICAgICAgYW86IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiB0ZXh0dXJlQU9MaW5lYXIsIGZpbHRlcnM6IFsuLi5ibHVycywgZmlsdGVyR3JleV0sIGZsaXBZOiB0cnVlIH0pLFxuICAgICAgICBdKSxcbiAgICAgICAgYm90aDogbmV3IFRnZFBhaW50ZXJHcm91cChbXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgdGV4dHVyZTogdGV4dHVyZUFPTGluZWFyLFxuICAgICAgICAgICAgICAgIGZpbHRlcnM6IFsuLi5ibHVycywgZmlsdGVyQm90aEJsdXJdLFxuICAgICAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxuICAgICAgICAgICAgfSksXG4gICAgICAgIF0pLFxuICAgIH1cbiAgICBjb25zdCByZWZzOiBSZWZzID0ge1xuICAgICAgICBhc3NldHMsXG4gICAgICAgIHJvb3QsXG4gICAgICAgIHRleHR1cmVzOiBbdGV4dHVyZVNjZW5lLCB0ZXh0dXJlQU9MaW5lYXJdLFxuICAgICAgICBncm91cHMsXG4gICAgICAgIGdyb3Vwc0JsdXIsXG4gICAgICAgIGNvcHksXG4gICAgICAgIGJsdXJzLFxuICAgICAgICBhbyxcbiAgICB9XG4gICAgLy8gU3RhcnQgd2l0aCB0aGUgaW5pdGlhbCB2YWx1ZXMgb2YgdGhlIFVJIGNvbnRyb2xzLlxuICAgIGFjdGl2YXRlR3JvdXBzKHJlZnMsIG1vZGUsIGJsdXIpXG4gICAgYXBwbHlTY2FsZShyZWZzLCBzY2FsZSlcbiAgICByb290LmFkZChcbiAgICAgICAgLy8gTXVzdCBjb21lIGZpcnN0OiB0aGUgbWVzaGVzIGhhdmUgdG8gbW92ZSBiZWZvcmUgYmVpbmcgcGFpbnRlZC5cbiAgICAgICAgbWFrZUJvdW5jZShzdXphbm5lKSxcbiAgICAgICAgZGVmZXJyZWQsXG4gICAgICAgIGFvLFxuICAgICAgICBmcmFtZWJ1ZmZlcixcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgICAgICBkZXB0aDogXCJvZmZcIixcbiAgICAgICAgICAgIGN1bGw6IFwib2ZmXCIsXG4gICAgICAgICAgICBibGVuZDogXCJvZmZcIixcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbY29weSwgZ3JvdXBzLnNjZW5lLCBncm91cHMuYW8sIGdyb3Vwcy5ib3RoLCBncm91cHNCbHVyLmFvLCBncm91cHNCbHVyLmJvdGhdLFxuICAgICAgICB9KSxcbiAgICApXG4gICAgcmV0dXJuIHJlZnNcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIHJlYnVpbGRTY2VuZSgpXG4vKipcbiAqIFJlbGVhc2UgYWxsIHRoZSBHUFUgcmVzb3VyY2VzIG9mIHRoZSBzY2VuZSwgYW5kIGJ1aWxkIGl0IGFnYWluLlxuICovXG5mdW5jdGlvbiByZWJ1aWxkU2NlbmUoY29udGV4dDogVGdkQ29udGV4dCwgeyBhc3NldHMsIHJvb3QsIHRleHR1cmVzIH06IFJlZnMsIHNldHRpbmdzOiBTZXR0aW5ncyk6IFJlZnMge1xuICAgIC8vIERlbGV0ZXMgdGhlIHBhaW50ZXJzIHRvby5cbiAgICByb290LnJlbW92ZUFsbCgpXG4gICAgZm9yIChjb25zdCB0ZXh0dXJlIG9mIHRleHR1cmVzKSB0ZXh0dXJlLmRlbGV0ZSgpXG4gICAgcmV0dXJuIGJ1aWxkU2NlbmUoY29udGV4dCwgYXNzZXRzLCByb290LCBzZXR0aW5ncylcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGFjdGl2YXRlR3JvdXBzKClcbi8qKlxuICogT25seSB0aGUgZ3JvdXAgb2YgdGhlIGN1cnJlbnQgYG1vZGVgIGlzIGFjdGl2ZS5cbiAqIFRoZSBjb3B5IG9mIHRleHR1cmVBTyBpcyBvbmx5IG5lZWRlZCB3aGVuIHdlIGJsdXIgaXQgKGBibHVyID4gMGApLlxuICovXG5mdW5jdGlvbiBhY3RpdmF0ZUdyb3Vwcyh7IGdyb3VwcywgZ3JvdXBzQmx1ciwgY29weSB9OiBSZWZzLCBtb2RlOiBNb2RlLCBibHVyOiBudW1iZXIpIHtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhncm91cHMpIGFzIE1vZGVbXSkge1xuICAgICAgICBncm91cHNba2V5XS5hY3RpdmUgPSBmYWxzZVxuICAgICAgICBncm91cHNCbHVyW2tleV0uYWN0aXZlID0gZmFsc2VcbiAgICB9XG4gICAgOyhibHVyID4gMCA/IGdyb3Vwc0JsdXIgOiBncm91cHMpW21vZGVdLmFjdGl2ZSA9IHRydWVcbiAgICBjb3B5LmFjdGl2ZSA9IGJsdXIgPiAwICYmIG1vZGUgIT09IFwic2NlbmVcIlxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gYXBwbHlTY2FsZSgpXG5mdW5jdGlvbiBhcHBseVNjYWxlKHsgYW8sIGJsdXJzIH06IFJlZnMsIHNjYWxlOiBTY2FsZSkge1xuICAgIC8vIHRleHR1cmVBTyB3aWxsIGJlIHJlc2l6ZWQgb24gbmV4dCBwYWludC5cbiAgICBhby52aWV3cG9ydE1hdGNoaW5nU2NhbGUgPSBOdW1iZXIoc2NhbGUpXG4gICAgLy8gVGhlIGJsdXIgaXMgYXBwbGllZCBhdCBmdWxsIHJlc29sdXRpb246IHdlIHdpZGVuIGl0IHRvIGNvdmVyIHRoZSBzYW1lIG51bWJlciBvZiBBTyBwaXhlbHMuXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgYmx1cnMpIGZpbHRlci5zdHJlbmd0aCA9IDEgLyBOdW1iZXIoc2NhbGUpXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBtYWtlQm91bmNlKClcbi8qKlxuICogU3V6YW5uZSBib3VuY2VzIGZyb20gaGVyIGN1cnJlbnQgWSB0byBZICsgMSwgYW5kIGJhY2ssIGluIG9uZSBzZWNvbmQuXG4gKi9cbmZ1bmN0aW9uIG1ha2VCb3VuY2UobWVzaDogVGdkTWVzaCkge1xuICAgIGNvbnN0IFt4LCB5LCB6XSA9IG1lc2gudHJhbnNmby5wb3NpdGlvblxuICAgIHJldHVybiAodGltZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIG1lc2gudHJhbnNmby5zZXRQb3NpdGlvbih4LCB5ICsgTWF0aC5hYnMoTWF0aC5zaW4oTWF0aC5QSSAqIHRpbWUpKSwgeilcbiAgICB9XG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBtYWtlQ3ViZSgpXG4vKipcbiAqIEEgY3ViZSBvZiBzaXplIDEgZmxvYXRpbmcgYEdBUGAgYWJvdmUgdGhlIHBsYW5lLFxuICogcm90YXRlZCBieSBgYW5nbGVgIHJhZGlhbnMgYXJvdW5kIHRoZSBZIGF4aXMuXG4gKi9cbmZ1bmN0aW9uIG1ha2VDdWJlKG1hdGVyaWFsOiBUZ2RNYXRlcmlhbERpZmZ1c2UsIFt4LCB5LCB6XTogQXJyYXlOdW1iZXIzLCBhbmdsZTogbnVtYmVyKTogVGdkTWVzaCB7XG4gICAgY29uc3QgdHJhbnNmbyA9IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFt4LCB5ICsgMC41ICsgR0FQLCB6XSB9KVxuICAgIHRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ2xlKVxuICAgIHJldHVybiB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcbiAgICAgICAgdHJhbnNmbyxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgbWF0ZXJpYWwsXG4gICAgfVxufVxuLy8gI2VuZFxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vYW1iaWVudC1vY2NsdXNpb24tc2NyZWVuLXNwYWNlLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiICAgIGNvbnN0IHJvb3QgPSBuZXcgVGdkUGFpbnRlckdyb3VwKClcXG4gICAgY29udGV4dC5hZGQocm9vdClcXG4gICAgcmVmUmVmcy5jdXJyZW50ID0gYnVpbGRTY2VuZShjb250ZXh0LCBhc3NldHMsIHJvb3QsIHNldHRpbmdzKVxcbiAgICBjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXFxuICAgIGNvbnRleHQuY2FtZXJhLmZhciA9IDUwXFxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb24gPSBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMywgNCwgNV0gfSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LCA2KVxcbiAgICBjb250ZXh0LnBsYXkoKVwiLFwiYnVpbGRTY2VuZSgpXCI6XCIvKipcXG4gKiBDcmVhdGUgYWxsIHRoZSBwYWludGVycyBvZiB0aGUgc2NlbmUgYW5kIGFkZCB0aGVtIHRvIGByb290YC5cXG4gKi9cXG5mdW5jdGlvbiBidWlsZFNjZW5lKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBhc3NldHM6IEFzc2V0cyxcXG4gICAgcm9vdDogVGdkUGFpbnRlckdyb3VwLFxcbiAgICB7IG1vZGUsIHNjYWxlLCBibHVyLCByYWRpdXMsIHF1YWxpdHkgfTogU2V0dGluZ3MsXFxuKTogUmVmcyB7XFxuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICBjb2xvcjogXFxcInJnYigyNTUsIDIxNSwgMTc1KVxcXCIsXFxuICAgICAgICBhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xcbiAgICAgICAgICAgIGNvbG9yOiBbMC41LCAwLjUsIDAuNSwgMV0sXFxuICAgICAgICB9KSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIHBsYW5lIGxpZXMgYXQgeSA9IDAsIGZhY2luZyArWS5cXG4gICAgY29uc3QgcGxhbmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMTIsIHNpemVZOiAxMiwgdmVjWDogWzEsIDAsIDBdLCB2ZWNZOiBbMCwgMCwgLTFdIH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfVxcbiAgICBjb25zdCBzdXphbm5lR2VvbWV0cnkgPSBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KClcXG4gICAgY29uc3QgWywgc3V6YW5uZU1pblldID0gc3V6YW5uZUdlb21ldHJ5LmNvbXB1dGVCb3VuZGluZ0JveCgpLm1pblxcbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IHN1emFubmVHZW9tZXRyeSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCBHQVAgLSBzdXphbm5lTWluWSwgMF0sIHNjYWxlOiBbMS4yLCAxLCAxLjJdIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICB9XFxuICAgIGNvbnN0IGN1YmVzID0gW1xcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFstMi41LCAwLCAtMV0sIDAuMyksXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzIuMiwgMCwgLTEuNV0sIC0wLjUpLFxcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFstMS41LCAwLCAyXSwgMC45KSxcXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMiwgMCwgMS44XSwgMCksXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzAsIDAsIC0zXSwgMC4yKSxcXG4gICAgXVxcbiAgICBjb25zdCBtZXNoZXMgPSBbcGxhbmUsIHN1emFubmUsIC4uLmN1YmVzXVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXFxuICAgIGNvbnN0IGFvID0gbmV3IFRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2UoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcbiAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICBxdWFsaXR5LFxcbiAgICAgICAgcmFkaXVzLFxcbiAgICAgICAgYmlhczogMC4wMixcXG4gICAgICAgIHZpZXdwb3J0TWF0Y2hpbmdTY2FsZTogMSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIHNjZW5lIGlzIHJlbmRlcmVkIGludG8gYSB0ZXh0dXJlLCB0byBiZSBjb21iaW5lZCB3aXRoIHRleHR1cmVBTyBsYXRlci5cXG4gICAgY29uc3QgdGV4dHVyZVNjZW5lID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KVxcbiAgICBjb25zdCBmcmFtZWJ1ZmZlciA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZUNvbG9yMDogdGV4dHVyZVNjZW5lLFxcbiAgICAgICAgZGVwdGhCdWZmZXI6IHRydWUsXFxuICAgICAgICBjaGlsZHJlbjogW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4yMiwgMC4zLCAxXSwgZGVwdGg6IDEgfSksXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGRlcHRoOiBcXFwibGVzc09yRXF1YWxcXFwiLFxcbiAgICAgICAgICAgICAgICBjdWxsOiBcXFwiYmFja1xcXCIsXFxuICAgICAgICAgICAgICAgIGJsZW5kOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICAgICAgY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlck1lc2hlcyhjb250ZXh0LCB7IG1lc2hlcyB9KV0sXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICBdLFxcbiAgICB9KVxcbiAgICAvLyB0ZXh0dXJlQU8gaGFzIGEgc2luZ2xlIGNoYW5uZWwgKFIzMkYpOiB3ZSBkaXNwbGF5IGl0IGluIHNoYWRlcyBvZiBncmV5LlxcbiAgICBjb25zdCBmaWx0ZXJHcmV5ID0gbmV3IFRnZEZpbHRlcih7XFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXFwiZmxvYXQgYW8gPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1xcXCIsIFxcXCJGcmFnQ29sb3IgPSB2ZWM0KHZlYzMoYW8pLCAxLjApO1xcXCJdLFxcbiAgICB9KVxcbiAgICAvLyBBcHBseSB0aGUgYW1iaWVudCBvY2NsdXNpb24gdG8gdGhlIHNjZW5lIGJ5IG11bHRpcGx5aW5nIHRoZSBjb2xvcnMuXFxuICAgIGNvbnN0IGZpbHRlckJvdGggPSBuZXcgVGdkRmlsdGVyKHtcXG4gICAgICAgIHRleHR1cmVzOiB7IHVuaVRleHR1cmVBTzogYW8udGV4dHVyZUFPIH0sXFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXG4gICAgICAgICAgICBcXFwidmVjNCBjb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpO1xcXCIsXFxuICAgICAgICAgICAgXFxcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlQU8sIHZhclVWKS5yO1xcXCIsXFxuICAgICAgICAgICAgXFxcIkZyYWdDb2xvciA9IHZlYzQoY29sb3IucmdiICogYW8sIGNvbG9yLmEpO1xcXCIsXFxuICAgICAgICBdLFxcbiAgICB9KVxcbiAgICBjb25zdCBncm91cHM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+ID0ge1xcbiAgICAgICAgc2NlbmU6IG5ldyBUZ2RQYWludGVyR3JvdXAoW25ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogdGV4dHVyZVNjZW5lLCBmbGlwWTogdHJ1ZSB9KV0pLFxcbiAgICAgICAgYW86IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogYW8udGV4dHVyZUFPLCBmaWx0ZXJzOiBbZmlsdGVyR3JleV0sIGZsaXBZOiB0cnVlIH0pLFxcbiAgICAgICAgXSksXFxuICAgICAgICBib3RoOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVTY2VuZSwgZmlsdGVyczogW2ZpbHRlckJvdGhdLCBmbGlwWTogdHJ1ZSB9KSxcXG4gICAgICAgIF0pLFxcbiAgICB9XFxuICAgIC8vIHRleHR1cmVBTyB1c2VzIFIzMkYgd2l0aCBORUFSRVNUIGZpbHRlcmluZywgYnV0IHRoZSBibHVyIHJlbGllcyBvbiBiaWxpbmVhciBpbnRlcnBvbGF0aW9uLlxcbiAgICAvLyBTbyB3ZSBjb3B5IGl0IGludG8gYSBSR0JBOCB0ZXh0dXJlIHdpdGggTElORUFSIGZpbHRlcmluZyBmaXJzdC5cXG4gICAgY29uc3QgdGV4dHVyZUFPTGluZWFyID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICBwYXJhbXM6IHtcXG4gICAgICAgICAgICBtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcbiAgICAgICAgICAgIG1pbkZpbHRlcjogXFxcIkxJTkVBUlxcXCIsXFxuICAgICAgICAgICAgd3JhcFM6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG4gICAgICAgICAgICB3cmFwVDogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcbiAgICAgICAgfSxcXG4gICAgfSlcXG4gICAgY29uc3QgY29weSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZUNvbG9yMDogdGV4dHVyZUFPTGluZWFyLFxcbiAgICAgICAgY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IGFvLnRleHR1cmVBTywgZmxpcFk6IHRydWUgfSldLFxcbiAgICB9KVxcbiAgICAvLyBIb3Jpem9udGFsIGFuZCB2ZXJ0aWNhbCBibHVycy5cXG4gICAgY29uc3QgYmx1cnMgPSBUZ2RGaWx0ZXJCbHVyLmNyZWF0ZVBhaXIoeyBzaXplOiBibHVyIH0pXFxuICAgIC8vIEhlcmUsIHVuaVRleHR1cmUgaXMgdGhlIGJsdXJyZWQgdGV4dHVyZUFPLlxcbiAgICBjb25zdCBmaWx0ZXJCb3RoQmx1ciA9IG5ldyBUZ2RGaWx0ZXIoe1xcbiAgICAgICAgdGV4dHVyZXM6IHsgdW5pVGV4dHVyZVNjZW5lOiB0ZXh0dXJlU2NlbmUgfSxcXG4gICAgICAgIGZyYWdtZW50U2hhZGVyQ29kZTogW1xcbiAgICAgICAgICAgIFxcXCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlU2NlbmUsIHZhclVWKTtcXFwiLFxcbiAgICAgICAgICAgIFxcXCJmbG9hdCBhbyA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpLnI7XFxcIixcXG4gICAgICAgICAgICBcXFwiRnJhZ0NvbG9yID0gdmVjNChjb2xvci5yZ2IgKiBhbywgY29sb3IuYSk7XFxcIixcXG4gICAgICAgIF0sXFxuICAgIH0pXFxuICAgIGNvbnN0IGdyb3Vwc0JsdXI6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+ID0ge1xcbiAgICAgICAgc2NlbmU6IGdyb3Vwcy5zY2VuZSxcXG4gICAgICAgIGFvOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVBT0xpbmVhciwgZmlsdGVyczogWy4uLmJsdXJzLCBmaWx0ZXJHcmV5XSwgZmxpcFk6IHRydWUgfSksXFxuICAgICAgICBdKSxcXG4gICAgICAgIGJvdGg6IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgdGV4dHVyZTogdGV4dHVyZUFPTGluZWFyLFxcbiAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbLi4uYmx1cnMsIGZpbHRlckJvdGhCbHVyXSxcXG4gICAgICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICBdKSxcXG4gICAgfVxcbiAgICBjb25zdCByZWZzOiBSZWZzID0ge1xcbiAgICAgICAgYXNzZXRzLFxcbiAgICAgICAgcm9vdCxcXG4gICAgICAgIHRleHR1cmVzOiBbdGV4dHVyZVNjZW5lLCB0ZXh0dXJlQU9MaW5lYXJdLFxcbiAgICAgICAgZ3JvdXBzLFxcbiAgICAgICAgZ3JvdXBzQmx1cixcXG4gICAgICAgIGNvcHksXFxuICAgICAgICBibHVycyxcXG4gICAgICAgIGFvLFxcbiAgICB9XFxuICAgIC8vIFN0YXJ0IHdpdGggdGhlIGluaXRpYWwgdmFsdWVzIG9mIHRoZSBVSSBjb250cm9scy5cXG4gICAgYWN0aXZhdGVHcm91cHMocmVmcywgbW9kZSwgYmx1cilcXG4gICAgYXBwbHlTY2FsZShyZWZzLCBzY2FsZSlcXG4gICAgcm9vdC5hZGQoXFxuICAgICAgICAvLyBNdXN0IGNvbWUgZmlyc3Q6IHRoZSBtZXNoZXMgaGF2ZSB0byBtb3ZlIGJlZm9yZSBiZWluZyBwYWludGVkLlxcbiAgICAgICAgbWFrZUJvdW5jZShzdXphbm5lKSxcXG4gICAgICAgIGRlZmVycmVkLFxcbiAgICAgICAgYW8sXFxuICAgICAgICBmcmFtZWJ1ZmZlcixcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBjdWxsOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBibGVuZDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtjb3B5LCBncm91cHMuc2NlbmUsIGdyb3Vwcy5hbywgZ3JvdXBzLmJvdGgsIGdyb3Vwc0JsdXIuYW8sIGdyb3Vwc0JsdXIuYm90aF0sXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICByZXR1cm4gcmVmc1xcbn1cIixcInJlYnVpbGRTY2VuZSgpXCI6XCIvKipcXG4gKiBSZWxlYXNlIGFsbCB0aGUgR1BVIHJlc291cmNlcyBvZiB0aGUgc2NlbmUsIGFuZCBidWlsZCBpdCBhZ2Fpbi5cXG4gKi9cXG5mdW5jdGlvbiByZWJ1aWxkU2NlbmUoY29udGV4dDogVGdkQ29udGV4dCwgeyBhc3NldHMsIHJvb3QsIHRleHR1cmVzIH06IFJlZnMsIHNldHRpbmdzOiBTZXR0aW5ncyk6IFJlZnMge1xcbiAgICAvLyBEZWxldGVzIHRoZSBwYWludGVycyB0b28uXFxuICAgIHJvb3QucmVtb3ZlQWxsKClcXG4gICAgZm9yIChjb25zdCB0ZXh0dXJlIG9mIHRleHR1cmVzKSB0ZXh0dXJlLmRlbGV0ZSgpXFxuICAgIHJldHVybiBidWlsZFNjZW5lKGNvbnRleHQsIGFzc2V0cywgcm9vdCwgc2V0dGluZ3MpXFxufVwiLFwiYWN0aXZhdGVHcm91cHMoKVwiOlwiLyoqXFxuICogT25seSB0aGUgZ3JvdXAgb2YgdGhlIGN1cnJlbnQgYG1vZGVgIGlzIGFjdGl2ZS5cXG4gKiBUaGUgY29weSBvZiB0ZXh0dXJlQU8gaXMgb25seSBuZWVkZWQgd2hlbiB3ZSBibHVyIGl0IChgYmx1ciA+IDBgKS5cXG4gKi9cXG5mdW5jdGlvbiBhY3RpdmF0ZUdyb3Vwcyh7IGdyb3VwcywgZ3JvdXBzQmx1ciwgY29weSB9OiBSZWZzLCBtb2RlOiBNb2RlLCBibHVyOiBudW1iZXIpIHtcXG4gICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMoZ3JvdXBzKSBhcyBNb2RlW10pIHtcXG4gICAgICAgIGdyb3Vwc1trZXldLmFjdGl2ZSA9IGZhbHNlXFxuICAgICAgICBncm91cHNCbHVyW2tleV0uYWN0aXZlID0gZmFsc2VcXG4gICAgfVxcbiAgICA7KGJsdXIgPiAwID8gZ3JvdXBzQmx1ciA6IGdyb3VwcylbbW9kZV0uYWN0aXZlID0gdHJ1ZVxcbiAgICBjb3B5LmFjdGl2ZSA9IGJsdXIgPiAwICYmIG1vZGUgIT09IFxcXCJzY2VuZVxcXCJcXG59XCIsXCJhcHBseVNjYWxlKClcIjpcImZ1bmN0aW9uIGFwcGx5U2NhbGUoeyBhbywgYmx1cnMgfTogUmVmcywgc2NhbGU6IFNjYWxlKSB7XFxuICAgIC8vIHRleHR1cmVBTyB3aWxsIGJlIHJlc2l6ZWQgb24gbmV4dCBwYWludC5cXG4gICAgYW8udmlld3BvcnRNYXRjaGluZ1NjYWxlID0gTnVtYmVyKHNjYWxlKVxcbiAgICAvLyBUaGUgYmx1ciBpcyBhcHBsaWVkIGF0IGZ1bGwgcmVzb2x1dGlvbjogd2Ugd2lkZW4gaXQgdG8gY292ZXIgdGhlIHNhbWUgbnVtYmVyIG9mIEFPIHBpeGVscy5cXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgYmx1cnMpIGZpbHRlci5zdHJlbmd0aCA9IDEgLyBOdW1iZXIoc2NhbGUpXFxufVwiLFwibWFrZUJvdW5jZSgpXCI6XCIvKipcXG4gKiBTdXphbm5lIGJvdW5jZXMgZnJvbSBoZXIgY3VycmVudCBZIHRvIFkgKyAxLCBhbmQgYmFjaywgaW4gb25lIHNlY29uZC5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlQm91bmNlKG1lc2g6IFRnZE1lc2gpIHtcXG4gICAgY29uc3QgW3gsIHksIHpdID0gbWVzaC50cmFuc2ZvLnBvc2l0aW9uXFxuICAgIHJldHVybiAodGltZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBtZXNoLnRyYW5zZm8uc2V0UG9zaXRpb24oeCwgeSArIE1hdGguYWJzKE1hdGguc2luKE1hdGguUEkgKiB0aW1lKSksIHopXFxuICAgIH1cXG59XCIsXCJtYWtlQ3ViZSgpXCI6XCIvKipcXG4gKiBBIGN1YmUgb2Ygc2l6ZSAxIGZsb2F0aW5nIGBHQVBgIGFib3ZlIHRoZSBwbGFuZSxcXG4gKiByb3RhdGVkIGJ5IGBhbmdsZWAgcmFkaWFucyBhcm91bmQgdGhlIFkgYXhpcy5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlQ3ViZShtYXRlcmlhbDogVGdkTWF0ZXJpYWxEaWZmdXNlLCBbeCwgeSwgel06IEFycmF5TnVtYmVyMywgYW5nbGU6IG51bWJlcik6IFRnZE1lc2gge1xcbiAgICBjb25zdCB0cmFuc2ZvID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogW3gsIHkgKyAwLjUgKyBHQVAsIHpdIH0pXFxuICAgIHRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ2xlKVxcbiAgICByZXR1cm4ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCgpLFxcbiAgICAgICAgdHJhbnNmbyxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfVxcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuICAgIHR5cGUgQXJyYXlOdW1iZXIzLFxcbiAgICB0eXBlIFRnZENvbnRleHQsXFxuICAgIFRnZEZpbHRlcixcXG4gICAgVGdkRmlsdGVyQmx1cixcXG4gICAgVGdkR2VvbWV0cnlCb3gsXFxuICAgIFRnZEdlb21ldHJ5UGxhbmUsXFxuICAgIFRnZExpZ2h0LFxcbiAgICBUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuICAgIHR5cGUgVGdkTWVzaCxcXG4gICAgVGdkUGFpbnRlckFtYmllbnRPY2NsdXNpb25TY3JlZW5TcGFjZSxcXG4gICAgVGdkUGFpbnRlckNsZWFyLFxcbiAgICBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxcbiAgICBUZ2RQYWludGVyRmlsdGVyLFxcbiAgICBUZ2RQYWludGVyRnJhbWVidWZmZXIsXFxuICAgIFRnZFBhaW50ZXJHcm91cCxcXG4gICAgVGdkUGFpbnRlck1lc2hlcyxcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RUZXh0dXJlMkQsXFxuICAgIFRnZFRyYW5zZm8sXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQgeyBWaWV3T3B0aW9ucywgVmlld1BhbmVsLCBWaWV3U2xpZGVyIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLmdsYlxcXCJcXG5cXG50eXBlIE1vZGUgPSBcXFwic2NlbmVcXFwiIHwgXFxcImFvXFxcIiB8IFxcXCJib3RoXFxcIlxcbnR5cGUgU2NhbGUgPSBcXFwiMVxcXCIgfCBcXFwiMC41XFxcIiB8IFxcXCIwLjI1XFxcIiB8IFxcXCIwLjEyNVxcXCJcXG50eXBlIFF1YWxpdHkgPSBcXFwibG93XFxcIiB8IFxcXCJtZWRpdW1cXFwiIHwgXFxcImhpZ2hcXFwiXFxuXFxuLyoqIEN1cnJlbnQgdmFsdWVzIG9mIHRoZSBVSSBjb250cm9scy4gKi9cXG5pbnRlcmZhY2UgU2V0dGluZ3Mge1xcbiAgICBtb2RlOiBNb2RlXFxuICAgIHNjYWxlOiBTY2FsZVxcbiAgICAvKiogU2l6ZSBvZiB0aGUgYmx1ciBhcHBsaWVkIHRvIHRleHR1cmVBTyAoMCBtZWFucyBubyBibHVyKS4gKi9cXG4gICAgYmx1cjogbnVtYmVyXFxuICAgIHJhZGl1czogbnVtYmVyXFxuICAgIHF1YWxpdHk6IFF1YWxpdHlcXG59XFxuXFxuaW50ZXJmYWNlIFJlZnMge1xcbiAgICBhc3NldHM6IEFzc2V0c1xcbiAgICAvKiogSG9sZHMgdGhlIHdob2xlIHNjZW5lLCBzbyB3ZSBjYW4gcmVidWlsZCBpdCB3aGVuIGBxdWFsaXR5YCBvciBgYmx1cmAgY2hhbmdlcy4gKi9cXG4gICAgcm9vdDogVGdkUGFpbnRlckdyb3VwXFxuICAgIC8qKiBUZXh0dXJlcyB0aGF0IGFyZSBub3Qgb3duZWQgYnkgYW55IHBhaW50ZXIuICovXFxuICAgIHRleHR1cmVzOiBUZ2RUZXh0dXJlMkRbXVxcbiAgICAvKiogT25lIGdyb3VwIHBlciBtb2RlOiBvbmx5IHRoZSBvbmUgb2YgdGhlIGN1cnJlbnQgbW9kZSBpcyBhY3RpdmUuICovXFxuICAgIGdyb3VwczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD5cXG4gICAgLyoqIFNhbWUgYXMgYGdyb3Vwc2AsIGJ1dCB3aXRoIGEgYmx1cnJlZCB0ZXh0dXJlQU8uICovXFxuICAgIGdyb3Vwc0JsdXI6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+XFxuICAgIC8qKiBDb3B5IG9mIHRleHR1cmVBTyBpbnRvIGEgdGV4dHVyZSB0aGF0IGNhbiBiZSBzYW1wbGVkIHdpdGggYmlsaW5lYXIgaW50ZXJwb2xhdGlvbi4gKi9cXG4gICAgY29weTogVGdkUGFpbnRlckZyYW1lYnVmZmVyXFxuICAgIGJsdXJzOiBUZ2RGaWx0ZXJCbHVyW11cXG4gICAgYW86IFRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2VcXG59XFxuXFxuLyoqIFNwYWNlIGJldHdlZW4gdGhlIHBsYW5lIGFuZCB0aGUgb2JqZWN0cy4gKi9cXG5jb25zdCBHQVAgPSAwLjA1XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cywgcmVmUmVmczogeyBjdXJyZW50OiBSZWZzIHwgbnVsbCB9LCBzZXR0aW5nczogU2V0dGluZ3MpIHtcXG4gICAgY29uc3Qgcm9vdCA9IG5ldyBUZ2RQYWludGVyR3JvdXAoKVxcbiAgICBjb250ZXh0LmFkZChyb290KVxcbiAgICByZWZSZWZzLmN1cnJlbnQgPSBidWlsZFNjZW5lKGNvbnRleHQsIGFzc2V0cywgcm9vdCwgc2V0dGluZ3MpXFxuICAgIGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcXG4gICAgY29udGV4dC5jYW1lcmEuZmFyID0gNTBcXG4gICAgY29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFszLCA0LCA1XSB9KS5sb29rQXQoWzAsIDAsIDBdKS5vcmllbnRhdGlvblxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYsIDYpXFxuICAgIGNvbnRleHQucGxheSgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IHJlZlJlZnMgPSBSZWFjdC51c2VSZWY8UmVmcyB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IFttb2RlLCBzZXRNb2RlXSA9IFJlYWN0LnVzZVN0YXRlPE1vZGU+KFxcXCJib3RoXFxcIilcXG4gICAgY29uc3QgW3NjYWxlLCBzZXRTY2FsZV0gPSBSZWFjdC51c2VTdGF0ZTxTY2FsZT4oXFxcIjFcXFwiKVxcbiAgICBjb25zdCBbYmx1ciwgc2V0Qmx1cl0gPSBSZWFjdC51c2VTdGF0ZSgyKVxcbiAgICBjb25zdCBbcmFkaXVzLCBzZXRSYWRpdXNdID0gUmVhY3QudXNlU3RhdGUoMC41KVxcbiAgICAvLyBTYW1lIGRlZmF1bHQgYXMgVGdkUGFpbnRlckFtYmllbnRPY2NsdXNpb25TY3JlZW5TcGFjZS5cXG4gICAgY29uc3QgW3F1YWxpdHksIHNldFF1YWxpdHldID0gUmVhY3QudXNlU3RhdGU8UXVhbGl0eT4oXFxcIm1lZGl1bVxcXCIpXFxuICAgIGNvbnN0IGhhbmRsZU1vZGVDaGFuZ2UgPSAodmFsdWU6IE1vZGUpID0+IHtcXG4gICAgICAgIHNldE1vZGUodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxcblxcbiAgICAgICAgYWN0aXZhdGVHcm91cHMocmVmcywgdmFsdWUsIGJsdXIpXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVCbHVyQ2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcXG4gICAgICAgIHNldEJsdXIodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxcblxcbiAgICAgICAgLy8gVGhlIHNpemUgb2YgdGhlIGJsdXIgaXMgYmFrZWQgaW4gdGhlIHNoYWRlcjogd2UgbmVlZCBuZXcgZmlsdGVycy5cXG4gICAgICAgIHJlZlJlZnMuY3VycmVudCA9IHJlYnVpbGRTY2VuZShjb250ZXh0LCByZWZzLCB7IG1vZGUsIHNjYWxlLCBibHVyOiB2YWx1ZSwgcmFkaXVzLCBxdWFsaXR5IH0pXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICBjb25zdCBoYW5kbGVSYWRpdXNDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xcbiAgICAgICAgc2V0UmFkaXVzKHZhbHVlKVxcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxcbiAgICAgICAgY29uc3QgcmVmcyA9IHJlZlJlZnMuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFyZWZzKSByZXR1cm5cXG5cXG4gICAgICAgIHJlZnMuYW8ucmFkaXVzID0gdmFsdWVcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZVNjYWxlQ2hhbmdlID0gKHZhbHVlOiBTY2FsZSkgPT4ge1xcbiAgICAgICAgc2V0U2NhbGUodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxcblxcbiAgICAgICAgYXBwbHlTY2FsZShyZWZzLCB2YWx1ZSlcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZVF1YWxpdHlDaGFuZ2UgPSAodmFsdWU6IFF1YWxpdHkpID0+IHtcXG4gICAgICAgIHNldFF1YWxpdHkodmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxcblxcbiAgICAgICAgLy8gVGhlIG51bWJlciBvZiBzYW1wbGVzIGlzIGJha2VkIGluIHRoZSBzaGFkZXI6IHdlIG5lZWQgYSBuZXcgcGFpbnRlci5cXG4gICAgICAgIHJlZlJlZnMuY3VycmVudCA9IHJlYnVpbGRTY2VuZShjb250ZXh0LCByZWZzLCB7IG1vZGUsIHNjYWxlLCBibHVyLCByYWRpdXMsIHF1YWxpdHk6IHZhbHVlIH0pXFxuICAgICAgICBjb250ZXh0LnBhaW50KClcXG4gICAgfVxcbiAgICByZXR1cm4gKFxcbiAgICAgICAgPFZpZXdcXG4gICAgICAgICAgICBvblJlYWR5PXsoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpID0+IHtcXG4gICAgICAgICAgICAgICAgcmVmQ29udGV4dC5jdXJyZW50ID0gY29udGV4dFxcbiAgICAgICAgICAgICAgICBpbml0KGNvbnRleHQsIGFzc2V0cywgcmVmUmVmcywgeyBtb2RlLCBzY2FsZSwgYmx1ciwgcmFkaXVzLCBxdWFsaXR5IH0pXFxuICAgICAgICAgICAgfX1cXG4gICAgICAgICAgICBhc3NldHM9e3sgZ2xiOiB7IHN1emFubmU6IFN1emFubmVVUkwgfSB9fVxcbiAgICAgICAgICAgIGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XFxuICAgICAgICAgICAgZ2l6bW8+XFxuICAgICAgICAgICAgPFZpZXdQYW5lbFxcbiAgICAgICAgICAgICAgICBkaXNwbGF5PVxcXCJmbGV4XFxcIlxcbiAgICAgICAgICAgICAgICBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIlxcbiAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiXFxuICAgICAgICAgICAgICAgIGZsZXhXcmFwPVxcXCJ3cmFwXFxcIlxcbiAgICAgICAgICAgICAgICBnYXA9XFxcIlNcXFwiXFxuICAgICAgICAgICAgICAgIHdpZHRoPVxcXCI2NDBweFxcXCJcXG4gICAgICAgICAgICAgICAgbWF4V2lkdGg9XFxcIjEwMCVcXFwiPlxcbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgdmFsdWU9e21vZGV9IG9uQ2hhbmdlPXtoYW5kbGVNb2RlQ2hhbmdlfSBsYWJlbD1cXFwiVmlld1xcXCI+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwic2NlbmVcXFwiPnNjZW5lPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiYW9cXFwiPnRleHR1cmVBTzwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcImJvdGhcXFwiPmJvdGg8L2Rpdj5cXG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cXG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIGxhYmVsPVxcXCJxdWFsaXR5XFxcIiB2YWx1ZT17cXVhbGl0eX0gb25DaGFuZ2U9e2hhbmRsZVF1YWxpdHlDaGFuZ2V9PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcImxvd1xcXCI+bG93PC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwibWVkaXVtXFxcIj5tZWRpdW08L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJoaWdoXFxcIj5oaWdoPC9kaXY+XFxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyBsYWJlbD1cXFwidmlld3BvcnRNYXRjaGluZ1NjYWxlXFxcIiB2YWx1ZT17c2NhbGV9IG9uQ2hhbmdlPXtoYW5kbGVTY2FsZUNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiMlxcXCI+MjwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIjFcXFwiPjE8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCIwLjVcXFwiPjEvMjwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIjAuMjVcXFwiPjEvNDwvZGl2PlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6IFxcXCJmbGV4XFxcIiwgZ2FwOiBcXFwiMWVtXFxcIiwgd2lkdGg6IFxcXCIxMDAlXFxcIiB9fT5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U2xpZGVyXFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2JsdXJ9XFxuICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZUJsdXJDaGFuZ2V9XFxuICAgICAgICAgICAgICAgICAgICAgICAgbWluPXswfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1heD17MzJ9XFxuICAgICAgICAgICAgICAgICAgICAgICAgc3RlcD17MX1cXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0PXsodmFsdWUpID0+IGBibHVyOiAke3ZhbHVlfWB9XFxuICAgICAgICAgICAgICAgICAgICAgICAgd2lkZVxcbiAgICAgICAgICAgICAgICAgICAgLz5cXG4gICAgICAgICAgICAgICAgICAgIDxWaWV3U2xpZGVyXFxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e3JhZGl1c31cXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlUmFkaXVzQ2hhbmdlfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1pbj17MH1cXG4gICAgICAgICAgICAgICAgICAgICAgICBtYXg9ezV9XFxuICAgICAgICAgICAgICAgICAgICAgICAgc3RlcD17MC4xfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ9eyh2YWx1ZSkgPT4gYHJhZGl1czogJHt2YWx1ZS50b0ZpeGVkKDEpfWB9XFxuICAgICAgICAgICAgICAgICAgICAgICAgd2lkZVxcbiAgICAgICAgICAgICAgICAgICAgLz5cXG4gICAgICAgICAgICAgICAgPC9kaXY+XFxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XFxuICAgICAgICA8L1ZpZXc+XFxuICAgIClcXG59XFxuXFxuLyoqXFxuICogQ3JlYXRlIGFsbCB0aGUgcGFpbnRlcnMgb2YgdGhlIHNjZW5lIGFuZCBhZGQgdGhlbSB0byBgcm9vdGAuXFxuICovXFxuZnVuY3Rpb24gYnVpbGRTY2VuZShcXG4gICAgY29udGV4dDogVGdkQ29udGV4dCxcXG4gICAgYXNzZXRzOiBBc3NldHMsXFxuICAgIHJvb3Q6IFRnZFBhaW50ZXJHcm91cCxcXG4gICAgeyBtb2RlLCBzY2FsZSwgYmx1ciwgcmFkaXVzLCBxdWFsaXR5IH06IFNldHRpbmdzLFxcbik6IFJlZnMge1xcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcbiAgICAgICAgY29sb3I6IFxcXCJyZ2IoMjU1LCAyMTUsIDE3NSlcXFwiLFxcbiAgICAgICAgYW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG4gICAgICAgICAgICBjb2xvcjogWzAuNSwgMC41LCAwLjUsIDFdLFxcbiAgICAgICAgfSksXFxuICAgIH0pXFxuICAgIC8vIFRoZSBwbGFuZSBsaWVzIGF0IHkgPSAwLCBmYWNpbmcgK1kuXFxuICAgIGNvbnN0IHBsYW5lOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHsgc2l6ZVg6IDEyLCBzaXplWTogMTIsIHZlY1g6IFsxLCAwLCAwXSwgdmVjWTogWzAsIDAsIC0xXSB9KSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWwsXFxuICAgIH1cXG4gICAgY29uc3Qgc3V6YW5uZUdlb21ldHJ5ID0gYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpXFxuICAgIGNvbnN0IFssIHN1emFubmVNaW5ZXSA9IHN1emFubmVHZW9tZXRyeS5jb21wdXRlQm91bmRpbmdCb3goKS5taW5cXG4gICAgY29uc3Qgc3V6YW5uZTogVGdkTWVzaCA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBzdXphbm5lR2VvbWV0cnksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgR0FQIC0gc3V6YW5uZU1pblksIDBdLCBzY2FsZTogWzEuMiwgMSwgMS4yXSB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfVxcbiAgICBjb25zdCBjdWJlcyA9IFtcXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbLTIuNSwgMCwgLTFdLCAwLjMpLFxcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFsyLjIsIDAsIC0xLjVdLCAtMC41KSxcXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbLTEuNSwgMCwgMl0sIDAuOSksXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzIsIDAsIDEuOF0sIDApLFxcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFswLCAwLCAtM10sIDAuMiksXFxuICAgIF1cXG4gICAgY29uc3QgbWVzaGVzID0gW3BsYW5lLCBzdXphbm5lLCAuLi5jdWJlc11cXG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxcbiAgICBjb25zdCBhbyA9IG5ldyBUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlKGNvbnRleHQsIHtcXG4gICAgICAgIHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcXG4gICAgICAgIHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcbiAgICAgICAgcXVhbGl0eSxcXG4gICAgICAgIHJhZGl1cyxcXG4gICAgICAgIGJpYXM6IDAuMDIsXFxuICAgICAgICB2aWV3cG9ydE1hdGNoaW5nU2NhbGU6IDEsXFxuICAgIH0pXFxuICAgIC8vIFRoZSBzY2VuZSBpcyByZW5kZXJlZCBpbnRvIGEgdGV4dHVyZSwgdG8gYmUgY29tYmluZWQgd2l0aCB0ZXh0dXJlQU8gbGF0ZXIuXFxuICAgIGNvbnN0IHRleHR1cmVTY2VuZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dClcXG4gICAgY29uc3QgZnJhbWVidWZmZXIgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcXG4gICAgICAgIHRleHR1cmVDb2xvcjA6IHRleHR1cmVTY2VuZSxcXG4gICAgICAgIGRlcHRoQnVmZmVyOiB0cnVlLFxcbiAgICAgICAgY2hpbGRyZW46IFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjEsIDAuMjIsIDAuMywgMV0sIGRlcHRoOiAxIH0pLFxcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICBkZXB0aDogXFxcImxlc3NPckVxdWFsXFxcIixcXG4gICAgICAgICAgICAgICAgY3VsbDogXFxcImJhY2tcXFwiLFxcbiAgICAgICAgICAgICAgICBibGVuZDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJNZXNoZXMoY29udGV4dCwgeyBtZXNoZXMgfSldLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgXSxcXG4gICAgfSlcXG4gICAgLy8gdGV4dHVyZUFPIGhhcyBhIHNpbmdsZSBjaGFubmVsIChSMzJGKTogd2UgZGlzcGxheSBpdCBpbiBzaGFkZXMgb2YgZ3JleS5cXG4gICAgY29uc3QgZmlsdGVyR3JleSA9IG5ldyBUZ2RGaWx0ZXIoe1xcbiAgICAgICAgZnJhZ21lbnRTaGFkZXJDb2RlOiBbXFxcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVikucjtcXFwiLCBcXFwiRnJhZ0NvbG9yID0gdmVjNCh2ZWMzKGFvKSwgMS4wKTtcXFwiXSxcXG4gICAgfSlcXG4gICAgLy8gQXBwbHkgdGhlIGFtYmllbnQgb2NjbHVzaW9uIHRvIHRoZSBzY2VuZSBieSBtdWx0aXBseWluZyB0aGUgY29sb3JzLlxcbiAgICBjb25zdCBmaWx0ZXJCb3RoID0gbmV3IFRnZEZpbHRlcih7XFxuICAgICAgICB0ZXh0dXJlczogeyB1bmlUZXh0dXJlQU86IGFvLnRleHR1cmVBTyB9LFxcbiAgICAgICAgZnJhZ21lbnRTaGFkZXJDb2RlOiBbXFxuICAgICAgICAgICAgXFxcInZlYzQgY29sb3IgPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKTtcXFwiLFxcbiAgICAgICAgICAgIFxcXCJmbG9hdCBhbyA9IHRleHR1cmUodW5pVGV4dHVyZUFPLCB2YXJVVikucjtcXFwiLFxcbiAgICAgICAgICAgIFxcXCJGcmFnQ29sb3IgPSB2ZWM0KGNvbG9yLnJnYiAqIGFvLCBjb2xvci5hKTtcXFwiLFxcbiAgICAgICAgXSxcXG4gICAgfSlcXG4gICAgY29uc3QgZ3JvdXBzOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckdyb3VwPiA9IHtcXG4gICAgICAgIHNjZW5lOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVTY2VuZSwgZmxpcFk6IHRydWUgfSldKSxcXG4gICAgICAgIGFvOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IGFvLnRleHR1cmVBTywgZmlsdGVyczogW2ZpbHRlckdyZXldLCBmbGlwWTogdHJ1ZSB9KSxcXG4gICAgICAgIF0pLFxcbiAgICAgICAgYm90aDogbmV3IFRnZFBhaW50ZXJHcm91cChbXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiB0ZXh0dXJlU2NlbmUsIGZpbHRlcnM6IFtmaWx0ZXJCb3RoXSwgZmxpcFk6IHRydWUgfSksXFxuICAgICAgICBdKSxcXG4gICAgfVxcbiAgICAvLyB0ZXh0dXJlQU8gdXNlcyBSMzJGIHdpdGggTkVBUkVTVCBmaWx0ZXJpbmcsIGJ1dCB0aGUgYmx1ciByZWxpZXMgb24gYmlsaW5lYXIgaW50ZXJwb2xhdGlvbi5cXG4gICAgLy8gU28gd2UgY29weSBpdCBpbnRvIGEgUkdCQTggdGV4dHVyZSB3aXRoIExJTkVBUiBmaWx0ZXJpbmcgZmlyc3QuXFxuICAgIGNvbnN0IHRleHR1cmVBT0xpbmVhciA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcbiAgICAgICAgcGFyYW1zOiB7XFxuICAgICAgICAgICAgbWFnRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG4gICAgICAgICAgICBtaW5GaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcbiAgICAgICAgICAgIHdyYXBTOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuICAgICAgICAgICAgd3JhcFQ6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG4gICAgICAgIH0sXFxuICAgIH0pXFxuICAgIGNvbnN0IGNvcHkgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcXG4gICAgICAgIHRleHR1cmVDb2xvcjA6IHRleHR1cmVBT0xpbmVhcixcXG4gICAgICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiBhby50ZXh0dXJlQU8sIGZsaXBZOiB0cnVlIH0pXSxcXG4gICAgfSlcXG4gICAgLy8gSG9yaXpvbnRhbCBhbmQgdmVydGljYWwgYmx1cnMuXFxuICAgIGNvbnN0IGJsdXJzID0gVGdkRmlsdGVyQmx1ci5jcmVhdGVQYWlyKHsgc2l6ZTogYmx1ciB9KVxcbiAgICAvLyBIZXJlLCB1bmlUZXh0dXJlIGlzIHRoZSBibHVycmVkIHRleHR1cmVBTy5cXG4gICAgY29uc3QgZmlsdGVyQm90aEJsdXIgPSBuZXcgVGdkRmlsdGVyKHtcXG4gICAgICAgIHRleHR1cmVzOiB7IHVuaVRleHR1cmVTY2VuZTogdGV4dHVyZVNjZW5lIH0sXFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXG4gICAgICAgICAgICBcXFwidmVjNCBjb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZVNjZW5lLCB2YXJVVik7XFxcIixcXG4gICAgICAgICAgICBcXFwiZmxvYXQgYW8gPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1xcXCIsXFxuICAgICAgICAgICAgXFxcIkZyYWdDb2xvciA9IHZlYzQoY29sb3IucmdiICogYW8sIGNvbG9yLmEpO1xcXCIsXFxuICAgICAgICBdLFxcbiAgICB9KVxcbiAgICBjb25zdCBncm91cHNCbHVyOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckdyb3VwPiA9IHtcXG4gICAgICAgIHNjZW5lOiBncm91cHMuc2NlbmUsXFxuICAgICAgICBhbzogbmV3IFRnZFBhaW50ZXJHcm91cChbXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiB0ZXh0dXJlQU9MaW5lYXIsIGZpbHRlcnM6IFsuLi5ibHVycywgZmlsdGVyR3JleV0sIGZsaXBZOiB0cnVlIH0pLFxcbiAgICAgICAgXSksXFxuICAgICAgICBib3RoOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIHRleHR1cmU6IHRleHR1cmVBT0xpbmVhcixcXG4gICAgICAgICAgICAgICAgZmlsdGVyczogWy4uLmJsdXJzLCBmaWx0ZXJCb3RoQmx1cl0sXFxuICAgICAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgXSksXFxuICAgIH1cXG4gICAgY29uc3QgcmVmczogUmVmcyA9IHtcXG4gICAgICAgIGFzc2V0cyxcXG4gICAgICAgIHJvb3QsXFxuICAgICAgICB0ZXh0dXJlczogW3RleHR1cmVTY2VuZSwgdGV4dHVyZUFPTGluZWFyXSxcXG4gICAgICAgIGdyb3VwcyxcXG4gICAgICAgIGdyb3Vwc0JsdXIsXFxuICAgICAgICBjb3B5LFxcbiAgICAgICAgYmx1cnMsXFxuICAgICAgICBhbyxcXG4gICAgfVxcbiAgICAvLyBTdGFydCB3aXRoIHRoZSBpbml0aWFsIHZhbHVlcyBvZiB0aGUgVUkgY29udHJvbHMuXFxuICAgIGFjdGl2YXRlR3JvdXBzKHJlZnMsIG1vZGUsIGJsdXIpXFxuICAgIGFwcGx5U2NhbGUocmVmcywgc2NhbGUpXFxuICAgIHJvb3QuYWRkKFxcbiAgICAgICAgLy8gTXVzdCBjb21lIGZpcnN0OiB0aGUgbWVzaGVzIGhhdmUgdG8gbW92ZSBiZWZvcmUgYmVpbmcgcGFpbnRlZC5cXG4gICAgICAgIG1ha2VCb3VuY2Uoc3V6YW5uZSksXFxuICAgICAgICBkZWZlcnJlZCxcXG4gICAgICAgIGFvLFxcbiAgICAgICAgZnJhbWVidWZmZXIsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbY29weSwgZ3JvdXBzLnNjZW5lLCBncm91cHMuYW8sIGdyb3Vwcy5ib3RoLCBncm91cHNCbHVyLmFvLCBncm91cHNCbHVyLmJvdGhdLFxcbiAgICAgICAgfSksXFxuICAgIClcXG4gICAgcmV0dXJuIHJlZnNcXG59XFxuXFxuLyoqXFxuICogUmVsZWFzZSBhbGwgdGhlIEdQVSByZXNvdXJjZXMgb2YgdGhlIHNjZW5lLCBhbmQgYnVpbGQgaXQgYWdhaW4uXFxuICovXFxuZnVuY3Rpb24gcmVidWlsZFNjZW5lKGNvbnRleHQ6IFRnZENvbnRleHQsIHsgYXNzZXRzLCByb290LCB0ZXh0dXJlcyB9OiBSZWZzLCBzZXR0aW5nczogU2V0dGluZ3MpOiBSZWZzIHtcXG4gICAgLy8gRGVsZXRlcyB0aGUgcGFpbnRlcnMgdG9vLlxcbiAgICByb290LnJlbW92ZUFsbCgpXFxuICAgIGZvciAoY29uc3QgdGV4dHVyZSBvZiB0ZXh0dXJlcykgdGV4dHVyZS5kZWxldGUoKVxcbiAgICByZXR1cm4gYnVpbGRTY2VuZShjb250ZXh0LCBhc3NldHMsIHJvb3QsIHNldHRpbmdzKVxcbn1cXG5cXG4vKipcXG4gKiBPbmx5IHRoZSBncm91cCBvZiB0aGUgY3VycmVudCBgbW9kZWAgaXMgYWN0aXZlLlxcbiAqIFRoZSBjb3B5IG9mIHRleHR1cmVBTyBpcyBvbmx5IG5lZWRlZCB3aGVuIHdlIGJsdXIgaXQgKGBibHVyID4gMGApLlxcbiAqL1xcbmZ1bmN0aW9uIGFjdGl2YXRlR3JvdXBzKHsgZ3JvdXBzLCBncm91cHNCbHVyLCBjb3B5IH06IFJlZnMsIG1vZGU6IE1vZGUsIGJsdXI6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhncm91cHMpIGFzIE1vZGVbXSkge1xcbiAgICAgICAgZ3JvdXBzW2tleV0uYWN0aXZlID0gZmFsc2VcXG4gICAgICAgIGdyb3Vwc0JsdXJba2V5XS5hY3RpdmUgPSBmYWxzZVxcbiAgICB9XFxuICAgIDsoYmx1ciA+IDAgPyBncm91cHNCbHVyIDogZ3JvdXBzKVttb2RlXS5hY3RpdmUgPSB0cnVlXFxuICAgIGNvcHkuYWN0aXZlID0gYmx1ciA+IDAgJiYgbW9kZSAhPT0gXFxcInNjZW5lXFxcIlxcbn1cXG5cXG5mdW5jdGlvbiBhcHBseVNjYWxlKHsgYW8sIGJsdXJzIH06IFJlZnMsIHNjYWxlOiBTY2FsZSkge1xcbiAgICAvLyB0ZXh0dXJlQU8gd2lsbCBiZSByZXNpemVkIG9uIG5leHQgcGFpbnQuXFxuICAgIGFvLnZpZXdwb3J0TWF0Y2hpbmdTY2FsZSA9IE51bWJlcihzY2FsZSlcXG4gICAgLy8gVGhlIGJsdXIgaXMgYXBwbGllZCBhdCBmdWxsIHJlc29sdXRpb246IHdlIHdpZGVuIGl0IHRvIGNvdmVyIHRoZSBzYW1lIG51bWJlciBvZiBBTyBwaXhlbHMuXFxuICAgIGZvciAoY29uc3QgZmlsdGVyIG9mIGJsdXJzKSBmaWx0ZXIuc3RyZW5ndGggPSAxIC8gTnVtYmVyKHNjYWxlKVxcbn1cXG5cXG4vKipcXG4gKiBTdXphbm5lIGJvdW5jZXMgZnJvbSBoZXIgY3VycmVudCBZIHRvIFkgKyAxLCBhbmQgYmFjaywgaW4gb25lIHNlY29uZC5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlQm91bmNlKG1lc2g6IFRnZE1lc2gpIHtcXG4gICAgY29uc3QgW3gsIHksIHpdID0gbWVzaC50cmFuc2ZvLnBvc2l0aW9uXFxuICAgIHJldHVybiAodGltZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBtZXNoLnRyYW5zZm8uc2V0UG9zaXRpb24oeCwgeSArIE1hdGguYWJzKE1hdGguc2luKE1hdGguUEkgKiB0aW1lKSksIHopXFxuICAgIH1cXG59XFxuXFxuLyoqXFxuICogQSBjdWJlIG9mIHNpemUgMSBmbG9hdGluZyBgR0FQYCBhYm92ZSB0aGUgcGxhbmUsXFxuICogcm90YXRlZCBieSBgYW5nbGVgIHJhZGlhbnMgYXJvdW5kIHRoZSBZIGF4aXMuXFxuICovXFxuZnVuY3Rpb24gbWFrZUN1YmUobWF0ZXJpYWw6IFRnZE1hdGVyaWFsRGlmZnVzZSwgW3gsIHksIHpdOiBBcnJheU51bWJlcjMsIGFuZ2xlOiBudW1iZXIpOiBUZ2RNZXNoIHtcXG4gICAgY29uc3QgdHJhbnNmbyA9IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFt4LCB5ICsgMC41ICsgR0FQLCB6XSB9KVxcbiAgICB0cmFuc2ZvLm9yYml0QXJvdW5kWShhbmdsZSlcXG4gICAgcmV0dXJuIHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcXG4gICAgICAgIHRyYW5zZm8sXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWwsXFxuICAgIH1cXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJUZ2RGaWx0ZXIiLCJUZ2RGaWx0ZXJCbHVyIiwiVGdkR2VvbWV0cnlCb3giLCJUZ2RHZW9tZXRyeVBsYW5lIiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyIsIlRnZFBhaW50ZXJGaWx0ZXIiLCJUZ2RQYWludGVyRnJhbWVidWZmZXIiLCJUZ2RQYWludGVyR3JvdXAiLCJUZ2RQYWludGVyTWVzaGVzIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVHJhbnNmbyIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiVmlld1NsaWRlciIsIlJlYWN0IiwiVmlldyIsIlN1emFubmVVUkwiLCJHQVAiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsInJlZlJlZnMiLCJzZXR0aW5ncyIsInJvb3QiLCJidWlsZFNjZW5lIiwiRGVtbyIsInJlZkNvbnRleHQiLCJfUmVhY3RfdXNlU3RhdGUiLCJtb2RlIiwic2V0TW9kZSIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzY2FsZSIsInNldFNjYWxlIiwiX1JlYWN0X3VzZVN0YXRlMiIsImJsdXIiLCJzZXRCbHVyIiwiX1JlYWN0X3VzZVN0YXRlMyIsInJhZGl1cyIsInNldFJhZGl1cyIsIl9SZWFjdF91c2VTdGF0ZTQiLCJxdWFsaXR5Iiwic2V0UXVhbGl0eSIsImhhbmRsZU1vZGVDaGFuZ2UiLCJ2YWx1ZSIsInJlZnMiLCJhY3RpdmF0ZUdyb3VwcyIsImhhbmRsZUJsdXJDaGFuZ2UiLCJyZWJ1aWxkU2NlbmUiLCJoYW5kbGVSYWRpdXNDaGFuZ2UiLCJoYW5kbGVTY2FsZUNoYW5nZSIsImFwcGx5U2NhbGUiLCJoYW5kbGVRdWFsaXR5Q2hhbmdlIiwib25SZWFkeSIsInRleHQiLCJwYXJhbSIsIm1hdGVyaWFsIiwicGxhbmUiLCJzdXphbm5lR2VvbWV0cnkiLCJfc3V6YW5uZUdlb21ldHJ5X2NvbXB1dGVCb3VuZGluZ0JveF9taW4iLCJzdXphbm5lTWluWSIsInN1emFubmUiLCJjdWJlcyIsIm1ha2VDdWJlIiwibWVzaGVzIiwiZGVmZXJyZWQiLCJhbyIsInRleHR1cmVTY2VuZSIsImZyYW1lYnVmZmVyIiwiZmlsdGVyR3JleSIsImZpbHRlckJvdGgiLCJncm91cHMiLCJ0ZXh0dXJlQU9MaW5lYXIiLCJjb3B5IiwiYmx1cnMiLCJmaWx0ZXJCb3RoQmx1ciIsImdyb3Vwc0JsdXIiLCJtYWtlQm91bmNlIiwidGV4dHVyZXMiLCJfaXRlcmF0b3JFcnJvciIsInRleHR1cmUiLCJPYmplY3QiLCJrZXkiLCJOdW1iZXIiLCJmaWx0ZXIiLCJtZXNoIiwiX21lc2hfdHJhbnNmb19wb3NpdGlvbiIsIngiLCJ5IiwieiIsInRpbWUiLCJNYXRoIiwiX3BhcmFtIiwiYW5nbGUiLCJ0cmFuc2ZvIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBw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