"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_ambient-occlusion-screen-space_page_mdx-src_components_demo_CodeView-60cd3a"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2VfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlldy02MGNkM2EuYjBmMWJhYjJiNmQxMzFkNS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2UvX2FtYmllbnQtb2NjbHVzaW9uLXNjcmVlbi1zcGFjZS9hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2UuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvYW1iaWVudC1vY2NsdXNpb24tc2NyZWVuLXNwYWNlL19hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2UvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2FtYmllbnQtb2NjbHVzaW9uLXNjcmVlbi1zcGFjZS9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcbiAgICB0eXBlIEFycmF5TnVtYmVyMyxcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkRmlsdGVyLFxuICAgIFRnZEZpbHRlckJsdXIsXG4gICAgVGdkR2VvbWV0cnlCb3gsXG4gICAgVGdkR2VvbWV0cnlQbGFuZSxcbiAgICBUZ2RMaWdodCxcbiAgICBUZ2RNYXRlcmlhbERpZmZ1c2UsXG4gICAgdHlwZSBUZ2RNZXNoLFxuICAgIFRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2UsXG4gICAgVGdkUGFpbnRlckNsZWFyLFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXG4gICAgVGdkUGFpbnRlckZpbHRlcixcbiAgICBUZ2RQYWludGVyRnJhbWVidWZmZXIsXG4gICAgVGdkUGFpbnRlckdyb3VwLFxuICAgIFRnZFBhaW50ZXJNZXNoZXMsXG4gICAgVGdkUGFpbnRlclN0YXRlLFxuICAgIFRnZFRleHR1cmUyRCxcbiAgICBUZ2RUcmFuc2ZvLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHsgVmlld09wdGlvbnMsIFZpZXdQYW5lbCwgVmlld1NsaWRlciB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXCJcblxudHlwZSBNb2RlID0gXCJzY2VuZVwiIHwgXCJhb1wiIHwgXCJib3RoXCJcbnR5cGUgU2NhbGUgPSBcIjFcIiB8IFwiMC41XCIgfCBcIjAuMjVcIiB8IFwiMC4xMjVcIlxudHlwZSBRdWFsaXR5ID0gXCJsb3dcIiB8IFwibWVkaXVtXCIgfCBcImhpZ2hcIlxuXG4vKiogQ3VycmVudCB2YWx1ZXMgb2YgdGhlIFVJIGNvbnRyb2xzLiAqL1xuaW50ZXJmYWNlIFNldHRpbmdzIHtcbiAgICBtb2RlOiBNb2RlXG4gICAgc2NhbGU6IFNjYWxlXG4gICAgLyoqIFNpemUgb2YgdGhlIGJsdXIgYXBwbGllZCB0byB0ZXh0dXJlQU8gKDAgbWVhbnMgbm8gYmx1cikuICovXG4gICAgYmx1cjogbnVtYmVyXG4gICAgcmFkaXVzOiBudW1iZXJcbiAgICBxdWFsaXR5OiBRdWFsaXR5XG59XG5cbmludGVyZmFjZSBSZWZzIHtcbiAgICBhc3NldHM6IEFzc2V0c1xuICAgIC8qKiBIb2xkcyB0aGUgd2hvbGUgc2NlbmUsIHNvIHdlIGNhbiByZWJ1aWxkIGl0IHdoZW4gYHF1YWxpdHlgIG9yIGBibHVyYCBjaGFuZ2VzLiAqL1xuICAgIHJvb3Q6IFRnZFBhaW50ZXJHcm91cFxuICAgIC8qKiBUZXh0dXJlcyB0aGF0IGFyZSBub3Qgb3duZWQgYnkgYW55IHBhaW50ZXIuICovXG4gICAgdGV4dHVyZXM6IFRnZFRleHR1cmUyRFtdXG4gICAgLyoqIE9uZSBncm91cCBwZXIgbW9kZTogb25seSB0aGUgb25lIG9mIHRoZSBjdXJyZW50IG1vZGUgaXMgYWN0aXZlLiAqL1xuICAgIGdyb3VwczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD5cbiAgICAvKiogU2FtZSBhcyBgZ3JvdXBzYCwgYnV0IHdpdGggYSBibHVycmVkIHRleHR1cmVBTy4gKi9cbiAgICBncm91cHNCbHVyOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckdyb3VwPlxuICAgIC8qKiBDb3B5IG9mIHRleHR1cmVBTyBpbnRvIGEgdGV4dHVyZSB0aGF0IGNhbiBiZSBzYW1wbGVkIHdpdGggYmlsaW5lYXIgaW50ZXJwb2xhdGlvbi4gKi9cbiAgICBjb3B5OiBUZ2RQYWludGVyRnJhbWVidWZmZXJcbiAgICBibHVyczogVGdkRmlsdGVyQmx1cltdXG4gICAgYW86IFRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2Vcbn1cblxuLyoqIFNwYWNlIGJldHdlZW4gdGhlIHBsYW5lIGFuZCB0aGUgb2JqZWN0cy4gKi9cbmNvbnN0IEdBUCA9IDAuMDVcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cywgcmVmUmVmczogeyBjdXJyZW50OiBSZWZzIHwgbnVsbCB9LCBzZXR0aW5nczogU2V0dGluZ3MpIHtcbiAgICAvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG4gICAgY29uc3Qgcm9vdCA9IG5ldyBUZ2RQYWludGVyR3JvdXAoKVxuICAgIGNvbnRleHQuYWRkKHJvb3QpXG4gICAgcmVmUmVmcy5jdXJyZW50ID0gYnVpbGRTY2VuZShjb250ZXh0LCBhc3NldHMsIHJvb3QsIHNldHRpbmdzKVxuICAgIGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcbiAgICBjb250ZXh0LmNhbWVyYS5mYXIgPSA1MFxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb24gPSBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMywgNCwgNV0gfSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYsIDYpXG4gICAgY29udGV4dC5wbGF5KClcbiAgICAvLyAjZW5kXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG4gICAgY29uc3QgcmVmQ29udGV4dCA9IFJlYWN0LnVzZVJlZjxUZ2RDb250ZXh0IHwgbnVsbD4obnVsbClcbiAgICBjb25zdCByZWZSZWZzID0gUmVhY3QudXNlUmVmPFJlZnMgfCBudWxsPihudWxsKVxuICAgIGNvbnN0IFttb2RlLCBzZXRNb2RlXSA9IFJlYWN0LnVzZVN0YXRlPE1vZGU+KFwiYm90aFwiKVxuICAgIGNvbnN0IFtzY2FsZSwgc2V0U2NhbGVdID0gUmVhY3QudXNlU3RhdGU8U2NhbGU+KFwiMVwiKVxuICAgIGNvbnN0IFtibHVyLCBzZXRCbHVyXSA9IFJlYWN0LnVzZVN0YXRlKDIpXG4gICAgY29uc3QgW3JhZGl1cywgc2V0UmFkaXVzXSA9IFJlYWN0LnVzZVN0YXRlKDAuNSlcbiAgICAvLyBTYW1lIGRlZmF1bHQgYXMgVGdkUGFpbnRlckFtYmllbnRPY2NsdXNpb25TY3JlZW5TcGFjZS5cbiAgICBjb25zdCBbcXVhbGl0eSwgc2V0UXVhbGl0eV0gPSBSZWFjdC51c2VTdGF0ZTxRdWFsaXR5PihcIm1lZGl1bVwiKVxuICAgIGNvbnN0IGhhbmRsZU1vZGVDaGFuZ2UgPSAodmFsdWU6IE1vZGUpID0+IHtcbiAgICAgICAgc2V0TW9kZSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXG5cbiAgICAgICAgYWN0aXZhdGVHcm91cHMocmVmcywgdmFsdWUsIGJsdXIpXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICBjb25zdCBoYW5kbGVCbHVyQ2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcbiAgICAgICAgc2V0Qmx1cih2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXG5cbiAgICAgICAgLy8gVGhlIHNpemUgb2YgdGhlIGJsdXIgaXMgYmFrZWQgaW4gdGhlIHNoYWRlcjogd2UgbmVlZCBuZXcgZmlsdGVycy5cbiAgICAgICAgcmVmUmVmcy5jdXJyZW50ID0gcmVidWlsZFNjZW5lKGNvbnRleHQsIHJlZnMsIHsgbW9kZSwgc2NhbGUsIGJsdXI6IHZhbHVlLCByYWRpdXMsIHF1YWxpdHkgfSlcbiAgICAgICAgY29udGV4dC5wYWludCgpXG4gICAgfVxuICAgIGNvbnN0IGhhbmRsZVJhZGl1c0NoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICAgIHNldFJhZGl1cyh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXG5cbiAgICAgICAgcmVmcy5hby5yYWRpdXMgPSB2YWx1ZVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlU2NhbGVDaGFuZ2UgPSAodmFsdWU6IFNjYWxlKSA9PiB7XG4gICAgICAgIHNldFNjYWxlKHZhbHVlKVxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG4gICAgICAgIGNvbnN0IHJlZnMgPSByZWZSZWZzLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFyZWZzKSByZXR1cm5cblxuICAgICAgICBhcHBseVNjYWxlKHJlZnMsIHZhbHVlKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlUXVhbGl0eUNoYW5nZSA9ICh2YWx1ZTogUXVhbGl0eSkgPT4ge1xuICAgICAgICBzZXRRdWFsaXR5KHZhbHVlKVxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG4gICAgICAgIGNvbnN0IHJlZnMgPSByZWZSZWZzLmN1cnJlbnRcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFyZWZzKSByZXR1cm5cblxuICAgICAgICAvLyBUaGUgbnVtYmVyIG9mIHNhbXBsZXMgaXMgYmFrZWQgaW4gdGhlIHNoYWRlcjogd2UgbmVlZCBhIG5ldyBwYWludGVyLlxuICAgICAgICByZWZSZWZzLmN1cnJlbnQgPSByZWJ1aWxkU2NlbmUoY29udGV4dCwgcmVmcywgeyBtb2RlLCBzY2FsZSwgYmx1ciwgcmFkaXVzLCBxdWFsaXR5OiB2YWx1ZSB9KVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgcmV0dXJuIChcbiAgICAgICAgPFZpZXdcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xuICAgICAgICAgICAgICAgIHJlZkNvbnRleHQuY3VycmVudCA9IGNvbnRleHRcbiAgICAgICAgICAgICAgICBpbml0KGNvbnRleHQsIGFzc2V0cywgcmVmUmVmcywgeyBtb2RlLCBzY2FsZSwgYmx1ciwgcmFkaXVzLCBxdWFsaXR5IH0pXG4gICAgICAgICAgICB9fVxuICAgICAgICAgICAgYXNzZXRzPXt7IGdsYjogeyBzdXphbm5lOiBTdXphbm5lVVJMIH0gfX1cbiAgICAgICAgICAgIGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XG4gICAgICAgICAgICBnaXptbz5cbiAgICAgICAgICAgIDxWaWV3UGFuZWxcbiAgICAgICAgICAgICAgICBkaXNwbGF5PVwiZmxleFwiXG4gICAgICAgICAgICAgICAganVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIlxuICAgICAgICAgICAgICAgIGFsaWduSXRlbXM9XCJjZW50ZXJcIlxuICAgICAgICAgICAgICAgIGZsZXhXcmFwPVwid3JhcFwiXG4gICAgICAgICAgICAgICAgZ2FwPVwiU1wiXG4gICAgICAgICAgICAgICAgd2lkdGg9XCI2NDBweFwiXG4gICAgICAgICAgICAgICAgbWF4V2lkdGg9XCIxMDAlXCI+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXttb2RlfSBvbkNoYW5nZT17aGFuZGxlTW9kZUNoYW5nZX0gbGFiZWw9XCJWaWV3XCI+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwic2NlbmVcIj5zY2VuZTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImFvXCI+dGV4dHVyZUFPPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiYm90aFwiPmJvdGg8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxuICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyBsYWJlbD1cInF1YWxpdHlcIiB2YWx1ZT17cXVhbGl0eX0gb25DaGFuZ2U9e2hhbmRsZVF1YWxpdHlDaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImxvd1wiPmxvdzwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIm1lZGl1bVwiPm1lZGl1bTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImhpZ2hcIj5oaWdoPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgbGFiZWw9XCJ2aWV3cG9ydE1hdGNoaW5nU2NhbGVcIiB2YWx1ZT17c2NhbGV9IG9uQ2hhbmdlPXtoYW5kbGVTY2FsZUNoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiMlwiPjI8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCIxXCI+MTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIjAuNVwiPjEvMjwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIjAuMjVcIj4xLzQ8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogXCJmbGV4XCIsIGdhcDogXCIxZW1cIiwgd2lkdGg6IFwiMTAwJVwiIH19PlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1NsaWRlclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2JsdXJ9XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlQmx1ckNoYW5nZX1cbiAgICAgICAgICAgICAgICAgICAgICAgIG1pbj17MH1cbiAgICAgICAgICAgICAgICAgICAgICAgIG1heD17MzJ9XG4gICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXsxfVxuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dD17KHZhbHVlKSA9PiBgYmx1cjogJHt2YWx1ZX1gfVxuICAgICAgICAgICAgICAgICAgICAgICAgd2lkZVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8Vmlld1NsaWRlclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e3JhZGl1c31cbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVSYWRpdXNDaGFuZ2V9XG4gICAgICAgICAgICAgICAgICAgICAgICBtaW49ezB9XG4gICAgICAgICAgICAgICAgICAgICAgICBtYXg9ezV9XG4gICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXswLjF9XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0PXsodmFsdWUpID0+IGByYWRpdXM6ICR7dmFsdWUudG9GaXhlZCgxKX1gfVxuICAgICAgICAgICAgICAgICAgICAgICAgd2lkZVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XG4gICAgICAgIDwvVmlldz5cbiAgICApXG59XG5cbi8vICNiZWdpbiBidWlsZFNjZW5lKClcbi8qKlxuICogQ3JlYXRlIGFsbCB0aGUgcGFpbnRlcnMgb2YgdGhlIHNjZW5lIGFuZCBhZGQgdGhlbSB0byBgcm9vdGAuXG4gKi9cbmZ1bmN0aW9uIGJ1aWxkU2NlbmUoXG4gICAgY29udGV4dDogVGdkQ29udGV4dCxcbiAgICBhc3NldHM6IEFzc2V0cyxcbiAgICByb290OiBUZ2RQYWludGVyR3JvdXAsXG4gICAgeyBtb2RlLCBzY2FsZSwgYmx1ciwgcmFkaXVzLCBxdWFsaXR5IH06IFNldHRpbmdzLFxuKTogUmVmcyB7XG4gICAgY29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcbiAgICAgICAgY29sb3I6IFwicmdiKDI1NSwgMjE1LCAxNzUpXCIsXG4gICAgICAgIGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XG4gICAgICAgICAgICBjb2xvcjogWzAuNSwgMC41LCAwLjUsIDFdLFxuICAgICAgICB9KSxcbiAgICB9KVxuICAgIC8vIFRoZSBwbGFuZSBsaWVzIGF0IHkgPSAwLCBmYWNpbmcgK1kuXG4gICAgY29uc3QgcGxhbmU6IFRnZE1lc2ggPSB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiAxMiwgc2l6ZVk6IDEyLCB2ZWNYOiBbMSwgMCwgMF0sIHZlY1k6IFswLCAwLCAtMV0gfSksXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIG1hdGVyaWFsLFxuICAgIH1cbiAgICBjb25zdCBzdXphbm5lR2VvbWV0cnkgPSBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KClcbiAgICBjb25zdCBbLCBzdXphbm5lTWluWV0gPSBzdXphbm5lR2VvbWV0cnkuY29tcHV0ZUJvdW5kaW5nQm94KCkubWluXG4gICAgY29uc3Qgc3V6YW5uZTogVGdkTWVzaCA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IHN1emFubmVHZW9tZXRyeSxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIEdBUCAtIHN1emFubmVNaW5ZLCAwXSwgc2NhbGU6IFsxLjIsIDEsIDEuMl0gfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIG1hdGVyaWFsLFxuICAgIH1cbiAgICBjb25zdCBjdWJlcyA9IFtcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFstMi41LCAwLCAtMV0sIDAuMyksXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMi4yLCAwLCAtMS41XSwgLTAuNSksXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbLTEuNSwgMCwgMl0sIDAuOSksXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMiwgMCwgMS44XSwgMCksXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMCwgMCwgLTNdLCAwLjIpLFxuICAgIF1cbiAgICBjb25zdCBtZXNoZXMgPSBbcGxhbmUsIHN1emFubmUsIC4uLmN1YmVzXVxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcbiAgICBjb25zdCBhbyA9IG5ldyBUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlKGNvbnRleHQsIHtcbiAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxuICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcbiAgICAgICAgcXVhbGl0eSxcbiAgICAgICAgcmFkaXVzLFxuICAgICAgICBiaWFzOiAwLjAyLFxuICAgICAgICB2aWV3cG9ydE1hdGNoaW5nU2NhbGU6IDEsXG4gICAgfSlcbiAgICAvLyBUaGUgc2NlbmUgaXMgcmVuZGVyZWQgaW50byBhIHRleHR1cmUsIHRvIGJlIGNvbWJpbmVkIHdpdGggdGV4dHVyZUFPIGxhdGVyLlxuICAgIGNvbnN0IHRleHR1cmVTY2VuZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dClcbiAgICBjb25zdCBmcmFtZWJ1ZmZlciA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xuICAgICAgICB0ZXh0dXJlQ29sb3IwOiB0ZXh0dXJlU2NlbmUsXG4gICAgICAgIGRlcHRoQnVmZmVyOiB0cnVlLFxuICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4xLCAwLjIyLCAwLjMsIDFdLCBkZXB0aDogMSB9KSxcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuICAgICAgICAgICAgICAgIGRlcHRoOiBcImxlc3NPckVxdWFsXCIsXG4gICAgICAgICAgICAgICAgY3VsbDogXCJiYWNrXCIsXG4gICAgICAgICAgICAgICAgYmxlbmQ6IFwib2ZmXCIsXG4gICAgICAgICAgICAgICAgY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlck1lc2hlcyhjb250ZXh0LCB7IG1lc2hlcyB9KV0sXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgXSxcbiAgICB9KVxuICAgIC8vIHRleHR1cmVBTyBoYXMgYSBzaW5nbGUgY2hhbm5lbCAoUjMyRik6IHdlIGRpc3BsYXkgaXQgaW4gc2hhZGVzIG9mIGdyZXkuXG4gICAgY29uc3QgZmlsdGVyR3JleSA9IG5ldyBUZ2RGaWx0ZXIoe1xuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVikucjtcIiwgXCJGcmFnQ29sb3IgPSB2ZWM0KHZlYzMoYW8pLCAxLjApO1wiXSxcbiAgICB9KVxuICAgIC8vIEFwcGx5IHRoZSBhbWJpZW50IG9jY2x1c2lvbiB0byB0aGUgc2NlbmUgYnkgbXVsdGlwbHlpbmcgdGhlIGNvbG9ycy5cbiAgICBjb25zdCBmaWx0ZXJCb3RoID0gbmV3IFRnZEZpbHRlcih7XG4gICAgICAgIHRleHR1cmVzOiB7IHVuaVRleHR1cmVBTzogYW8udGV4dHVyZUFPIH0sXG4gICAgICAgIGZyYWdtZW50U2hhZGVyQ29kZTogW1xuICAgICAgICAgICAgXCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVik7XCIsXG4gICAgICAgICAgICBcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlQU8sIHZhclVWKS5yO1wiLFxuICAgICAgICAgICAgXCJGcmFnQ29sb3IgPSB2ZWM0KGNvbG9yLnJnYiAqIGFvLCBjb2xvci5hKTtcIixcbiAgICAgICAgXSxcbiAgICB9KVxuICAgIGNvbnN0IGdyb3VwczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD4gPSB7XG4gICAgICAgIHNjZW5lOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVTY2VuZSwgZmxpcFk6IHRydWUgfSldKSxcbiAgICAgICAgYW86IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiBhby50ZXh0dXJlQU8sIGZpbHRlcnM6IFtmaWx0ZXJHcmV5XSwgZmxpcFk6IHRydWUgfSksXG4gICAgICAgIF0pLFxuICAgICAgICBib3RoOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogdGV4dHVyZVNjZW5lLCBmaWx0ZXJzOiBbZmlsdGVyQm90aF0sIGZsaXBZOiB0cnVlIH0pLFxuICAgICAgICBdKSxcbiAgICB9XG4gICAgLy8gdGV4dHVyZUFPIHVzZXMgUjMyRiB3aXRoIE5FQVJFU1QgZmlsdGVyaW5nLCBidXQgdGhlIGJsdXIgcmVsaWVzIG9uIGJpbGluZWFyIGludGVycG9sYXRpb24uXG4gICAgLy8gU28gd2UgY29weSBpdCBpbnRvIGEgUkdCQTggdGV4dHVyZSB3aXRoIExJTkVBUiBmaWx0ZXJpbmcgZmlyc3QuXG4gICAgY29uc3QgdGV4dHVyZUFPTGluZWFyID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG4gICAgICAgIHBhcmFtczoge1xuICAgICAgICAgICAgbWFnRmlsdGVyOiBcIkxJTkVBUlwiLFxuICAgICAgICAgICAgbWluRmlsdGVyOiBcIkxJTkVBUlwiLFxuICAgICAgICAgICAgd3JhcFM6IFwiQ0xBTVBfVE9fRURHRVwiLFxuICAgICAgICAgICAgd3JhcFQ6IFwiQ0xBTVBfVE9fRURHRVwiLFxuICAgICAgICB9LFxuICAgIH0pXG4gICAgY29uc3QgY29weSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xuICAgICAgICB0ZXh0dXJlQ29sb3IwOiB0ZXh0dXJlQU9MaW5lYXIsXG4gICAgICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiBhby50ZXh0dXJlQU8sIGZsaXBZOiB0cnVlIH0pXSxcbiAgICB9KVxuICAgIC8vIEhvcml6b250YWwgYW5kIHZlcnRpY2FsIGJsdXJzLlxuICAgIGNvbnN0IGJsdXJzID0gVGdkRmlsdGVyQmx1ci5jcmVhdGVQYWlyKHsgc2l6ZTogYmx1ciB9KVxuICAgIC8vIEhlcmUsIHVuaVRleHR1cmUgaXMgdGhlIGJsdXJyZWQgdGV4dHVyZUFPLlxuICAgIGNvbnN0IGZpbHRlckJvdGhCbHVyID0gbmV3IFRnZEZpbHRlcih7XG4gICAgICAgIHRleHR1cmVzOiB7IHVuaVRleHR1cmVTY2VuZTogdGV4dHVyZVNjZW5lIH0sXG4gICAgICAgIGZyYWdtZW50U2hhZGVyQ29kZTogW1xuICAgICAgICAgICAgXCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlU2NlbmUsIHZhclVWKTtcIixcbiAgICAgICAgICAgIFwiZmxvYXQgYW8gPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1wiLFxuICAgICAgICAgICAgXCJGcmFnQ29sb3IgPSB2ZWM0KGNvbG9yLnJnYiAqIGFvLCBjb2xvci5hKTtcIixcbiAgICAgICAgXSxcbiAgICB9KVxuICAgIGNvbnN0IGdyb3Vwc0JsdXI6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+ID0ge1xuICAgICAgICBzY2VuZTogZ3JvdXBzLnNjZW5lLFxuICAgICAgICBhbzogbmV3IFRnZFBhaW50ZXJHcm91cChbXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVBT0xpbmVhciwgZmlsdGVyczogWy4uLmJsdXJzLCBmaWx0ZXJHcmV5XSwgZmxpcFk6IHRydWUgfSksXG4gICAgICAgIF0pLFxuICAgICAgICBib3RoOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcbiAgICAgICAgICAgICAgICB0ZXh0dXJlOiB0ZXh0dXJlQU9MaW5lYXIsXG4gICAgICAgICAgICAgICAgZmlsdGVyczogWy4uLmJsdXJzLCBmaWx0ZXJCb3RoQmx1cl0sXG4gICAgICAgICAgICAgICAgZmxpcFk6IHRydWUsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgXSksXG4gICAgfVxuICAgIGNvbnN0IHJlZnM6IFJlZnMgPSB7XG4gICAgICAgIGFzc2V0cyxcbiAgICAgICAgcm9vdCxcbiAgICAgICAgdGV4dHVyZXM6IFt0ZXh0dXJlU2NlbmUsIHRleHR1cmVBT0xpbmVhcl0sXG4gICAgICAgIGdyb3VwcyxcbiAgICAgICAgZ3JvdXBzQmx1cixcbiAgICAgICAgY29weSxcbiAgICAgICAgYmx1cnMsXG4gICAgICAgIGFvLFxuICAgIH1cbiAgICAvLyBTdGFydCB3aXRoIHRoZSBpbml0aWFsIHZhbHVlcyBvZiB0aGUgVUkgY29udHJvbHMuXG4gICAgYWN0aXZhdGVHcm91cHMocmVmcywgbW9kZSwgYmx1cilcbiAgICBhcHBseVNjYWxlKHJlZnMsIHNjYWxlKVxuICAgIHJvb3QuYWRkKFxuICAgICAgICAvLyBNdXN0IGNvbWUgZmlyc3Q6IHRoZSBtZXNoZXMgaGF2ZSB0byBtb3ZlIGJlZm9yZSBiZWluZyBwYWludGVkLlxuICAgICAgICBtYWtlQm91bmNlKHN1emFubmUpLFxuICAgICAgICBkZWZlcnJlZCxcbiAgICAgICAgYW8sXG4gICAgICAgIGZyYW1lYnVmZmVyLFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcbiAgICAgICAgICAgIGRlcHRoOiBcIm9mZlwiLFxuICAgICAgICAgICAgY3VsbDogXCJvZmZcIixcbiAgICAgICAgICAgIGJsZW5kOiBcIm9mZlwiLFxuICAgICAgICAgICAgY2hpbGRyZW46IFtjb3B5LCBncm91cHMuc2NlbmUsIGdyb3Vwcy5hbywgZ3JvdXBzLmJvdGgsIGdyb3Vwc0JsdXIuYW8sIGdyb3Vwc0JsdXIuYm90aF0sXG4gICAgICAgIH0pLFxuICAgIClcbiAgICByZXR1cm4gcmVmc1xufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gcmVidWlsZFNjZW5lKClcbi8qKlxuICogUmVsZWFzZSBhbGwgdGhlIEdQVSByZXNvdXJjZXMgb2YgdGhlIHNjZW5lLCBhbmQgYnVpbGQgaXQgYWdhaW4uXG4gKi9cbmZ1bmN0aW9uIHJlYnVpbGRTY2VuZShjb250ZXh0OiBUZ2RDb250ZXh0LCB7IGFzc2V0cywgcm9vdCwgdGV4dHVyZXMgfTogUmVmcywgc2V0dGluZ3M6IFNldHRpbmdzKTogUmVmcyB7XG4gICAgLy8gRGVsZXRlcyB0aGUgcGFpbnRlcnMgdG9vLlxuICAgIHJvb3QucmVtb3ZlQWxsKClcbiAgICBmb3IgKGNvbnN0IHRleHR1cmUgb2YgdGV4dHVyZXMpIHRleHR1cmUuZGVsZXRlKClcbiAgICByZXR1cm4gYnVpbGRTY2VuZShjb250ZXh0LCBhc3NldHMsIHJvb3QsIHNldHRpbmdzKVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gYWN0aXZhdGVHcm91cHMoKVxuLyoqXG4gKiBPbmx5IHRoZSBncm91cCBvZiB0aGUgY3VycmVudCBgbW9kZWAgaXMgYWN0aXZlLlxuICogVGhlIGNvcHkgb2YgdGV4dHVyZUFPIGlzIG9ubHkgbmVlZGVkIHdoZW4gd2UgYmx1ciBpdCAoYGJsdXIgPiAwYCkuXG4gKi9cbmZ1bmN0aW9uIGFjdGl2YXRlR3JvdXBzKHsgZ3JvdXBzLCBncm91cHNCbHVyLCBjb3B5IH06IFJlZnMsIG1vZGU6IE1vZGUsIGJsdXI6IG51bWJlcikge1xuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGdyb3VwcykgYXMgTW9kZVtdKSB7XG4gICAgICAgIGdyb3Vwc1trZXldLmFjdGl2ZSA9IGZhbHNlXG4gICAgICAgIGdyb3Vwc0JsdXJba2V5XS5hY3RpdmUgPSBmYWxzZVxuICAgIH1cbiAgICA7KGJsdXIgPiAwID8gZ3JvdXBzQmx1ciA6IGdyb3VwcylbbW9kZV0uYWN0aXZlID0gdHJ1ZVxuICAgIGNvcHkuYWN0aXZlID0gYmx1ciA+IDAgJiYgbW9kZSAhPT0gXCJzY2VuZVwiXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBhcHBseVNjYWxlKClcbmZ1bmN0aW9uIGFwcGx5U2NhbGUoeyBhbywgYmx1cnMgfTogUmVmcywgc2NhbGU6IFNjYWxlKSB7XG4gICAgLy8gdGV4dHVyZUFPIHdpbGwgYmUgcmVzaXplZCBvbiBuZXh0IHBhaW50LlxuICAgIGFvLnZpZXdwb3J0TWF0Y2hpbmdTY2FsZSA9IE51bWJlcihzY2FsZSlcbiAgICAvLyBUaGUgYmx1ciBpcyBhcHBsaWVkIGF0IGZ1bGwgcmVzb2x1dGlvbjogd2Ugd2lkZW4gaXQgdG8gY292ZXIgdGhlIHNhbWUgbnVtYmVyIG9mIEFPIHBpeGVscy5cbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBibHVycykgZmlsdGVyLnN0cmVuZ3RoID0gMSAvIE51bWJlcihzY2FsZSlcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIG1ha2VCb3VuY2UoKVxuLyoqXG4gKiBTdXphbm5lIGJvdW5jZXMgZnJvbSBoZXIgY3VycmVudCBZIHRvIFkgKyAxLCBhbmQgYmFjaywgaW4gb25lIHNlY29uZC5cbiAqL1xuZnVuY3Rpb24gbWFrZUJvdW5jZShtZXNoOiBUZ2RNZXNoKSB7XG4gICAgY29uc3QgW3gsIHksIHpdID0gbWVzaC50cmFuc2ZvLnBvc2l0aW9uXG4gICAgcmV0dXJuICh0aW1lOiBudW1iZXIpID0+IHtcbiAgICAgICAgbWVzaC50cmFuc2ZvLnNldFBvc2l0aW9uKHgsIHkgKyBNYXRoLmFicyhNYXRoLnNpbihNYXRoLlBJICogdGltZSkpLCB6KVxuICAgIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIG1ha2VDdWJlKClcbi8qKlxuICogQSBjdWJlIG9mIHNpemUgMSBmbG9hdGluZyBgR0FQYCBhYm92ZSB0aGUgcGxhbmUsXG4gKiByb3RhdGVkIGJ5IGBhbmdsZWAgcmFkaWFucyBhcm91bmQgdGhlIFkgYXhpcy5cbiAqL1xuZnVuY3Rpb24gbWFrZUN1YmUobWF0ZXJpYWw6IFRnZE1hdGVyaWFsRGlmZnVzZSwgW3gsIHksIHpdOiBBcnJheU51bWJlcjMsIGFuZ2xlOiBudW1iZXIpOiBUZ2RNZXNoIHtcbiAgICBjb25zdCB0cmFuc2ZvID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogW3gsIHkgKyAwLjUgKyBHQVAsIHpdIH0pXG4gICAgdHJhbnNmby5vcmJpdEFyb3VuZFkoYW5nbGUpXG4gICAgcmV0dXJuIHtcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCgpLFxuICAgICAgICB0cmFuc2ZvLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICBtYXRlcmlhbCxcbiAgICB9XG59XG4vLyAjZW5kXG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9hbWJpZW50LW9jY2x1c2lvbi1zY3JlZW4tc3BhY2UuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCIgICAgY29uc3Qgcm9vdCA9IG5ldyBUZ2RQYWludGVyR3JvdXAoKVxcbiAgICBjb250ZXh0LmFkZChyb290KVxcbiAgICByZWZSZWZzLmN1cnJlbnQgPSBidWlsZFNjZW5lKGNvbnRleHQsIGFzc2V0cywgcm9vdCwgc2V0dGluZ3MpXFxuICAgIGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcXG4gICAgY29udGV4dC5jYW1lcmEuZmFyID0gNTBcXG4gICAgY29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFszLCA0LCA1XSB9KS5sb29rQXQoWzAsIDAsIDBdKS5vcmllbnRhdGlvblxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYsIDYpXFxuICAgIGNvbnRleHQucGxheSgpXCIsXCJidWlsZFNjZW5lKClcIjpcIi8qKlxcbiAqIENyZWF0ZSBhbGwgdGhlIHBhaW50ZXJzIG9mIHRoZSBzY2VuZSBhbmQgYWRkIHRoZW0gdG8gYHJvb3RgLlxcbiAqL1xcbmZ1bmN0aW9uIGJ1aWxkU2NlbmUoXFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXFxuICAgIGFzc2V0czogQXNzZXRzLFxcbiAgICByb290OiBUZ2RQYWludGVyR3JvdXAsXFxuICAgIHsgbW9kZSwgc2NhbGUsIGJsdXIsIHJhZGl1cywgcXVhbGl0eSB9OiBTZXR0aW5ncyxcXG4pOiBSZWZzIHtcXG4gICAgY29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG4gICAgICAgIGNvbG9yOiBcXFwicmdiKDI1NSwgMjE1LCAxNzUpXFxcIixcXG4gICAgICAgIGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XFxuICAgICAgICAgICAgY29sb3I6IFswLjUsIDAuNSwgMC41LCAxXSxcXG4gICAgICAgIH0pLFxcbiAgICB9KVxcbiAgICAvLyBUaGUgcGxhbmUgbGllcyBhdCB5ID0gMCwgZmFjaW5nICtZLlxcbiAgICBjb25zdCBwbGFuZTogVGdkTWVzaCA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiAxMiwgc2l6ZVk6IDEyLCB2ZWNYOiBbMSwgMCwgMF0sIHZlY1k6IFswLCAwLCAtMV0gfSksXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICB9XFxuICAgIGNvbnN0IHN1emFubmVHZW9tZXRyeSA9IGFzc2V0cy5nbGIuc3V6YW5uZS5tYWtlR2VvbWV0cnkoKVxcbiAgICBjb25zdCBbLCBzdXphbm5lTWluWV0gPSBzdXphbm5lR2VvbWV0cnkuY29tcHV0ZUJvdW5kaW5nQm94KCkubWluXFxuICAgIGNvbnN0IHN1emFubmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogc3V6YW5uZUdlb21ldHJ5LFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIEdBUCAtIHN1emFubmVNaW5ZLCAwXSwgc2NhbGU6IFsxLjIsIDEsIDEuMl0gfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWwsXFxuICAgIH1cXG4gICAgY29uc3QgY3ViZXMgPSBbXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWy0yLjUsIDAsIC0xXSwgMC4zKSxcXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMi4yLCAwLCAtMS41XSwgLTAuNSksXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWy0xLjUsIDAsIDJdLCAwLjkpLFxcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFsyLCAwLCAxLjhdLCAwKSxcXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMCwgMCwgLTNdLCAwLjIpLFxcbiAgICBdXFxuICAgIGNvbnN0IG1lc2hlcyA9IFtwbGFuZSwgc3V6YW5uZSwgLi4uY3ViZXNdXFxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcXG4gICAgY29uc3QgYW8gPSBuZXcgVGdkUGFpbnRlckFtYmllbnRPY2NsdXNpb25TY3JlZW5TcGFjZShjb250ZXh0LCB7XFxuICAgICAgICB0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuICAgICAgICB0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG4gICAgICAgIHF1YWxpdHksXFxuICAgICAgICByYWRpdXMsXFxuICAgICAgICBiaWFzOiAwLjAyLFxcbiAgICAgICAgdmlld3BvcnRNYXRjaGluZ1NjYWxlOiAxLFxcbiAgICB9KVxcbiAgICAvLyBUaGUgc2NlbmUgaXMgcmVuZGVyZWQgaW50byBhIHRleHR1cmUsIHRvIGJlIGNvbWJpbmVkIHdpdGggdGV4dHVyZUFPIGxhdGVyLlxcbiAgICBjb25zdCB0ZXh0dXJlU2NlbmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpXFxuICAgIGNvbnN0IGZyYW1lYnVmZmVyID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XFxuICAgICAgICB0ZXh0dXJlQ29sb3IwOiB0ZXh0dXJlU2NlbmUsXFxuICAgICAgICBkZXB0aEJ1ZmZlcjogdHJ1ZSxcXG4gICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4xLCAwLjIyLCAwLjMsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgZGVwdGg6IFxcXCJsZXNzT3JFcXVhbFxcXCIsXFxuICAgICAgICAgICAgICAgIGN1bGw6IFxcXCJiYWNrXFxcIixcXG4gICAgICAgICAgICAgICAgYmxlbmQ6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgICAgICBjaGlsZHJlbjogW25ldyBUZ2RQYWludGVyTWVzaGVzKGNvbnRleHQsIHsgbWVzaGVzIH0pXSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgIF0sXFxuICAgIH0pXFxuICAgIC8vIHRleHR1cmVBTyBoYXMgYSBzaW5nbGUgY2hhbm5lbCAoUjMyRik6IHdlIGRpc3BsYXkgaXQgaW4gc2hhZGVzIG9mIGdyZXkuXFxuICAgIGNvbnN0IGZpbHRlckdyZXkgPSBuZXcgVGdkRmlsdGVyKHtcXG4gICAgICAgIGZyYWdtZW50U2hhZGVyQ29kZTogW1xcXCJmbG9hdCBhbyA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpLnI7XFxcIiwgXFxcIkZyYWdDb2xvciA9IHZlYzQodmVjMyhhbyksIDEuMCk7XFxcIl0sXFxuICAgIH0pXFxuICAgIC8vIEFwcGx5IHRoZSBhbWJpZW50IG9jY2x1c2lvbiB0byB0aGUgc2NlbmUgYnkgbXVsdGlwbHlpbmcgdGhlIGNvbG9ycy5cXG4gICAgY29uc3QgZmlsdGVyQm90aCA9IG5ldyBUZ2RGaWx0ZXIoe1xcbiAgICAgICAgdGV4dHVyZXM6IHsgdW5pVGV4dHVyZUFPOiBhby50ZXh0dXJlQU8gfSxcXG4gICAgICAgIGZyYWdtZW50U2hhZGVyQ29kZTogW1xcbiAgICAgICAgICAgIFxcXCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVik7XFxcIixcXG4gICAgICAgICAgICBcXFwiZmxvYXQgYW8gPSB0ZXh0dXJlKHVuaVRleHR1cmVBTywgdmFyVVYpLnI7XFxcIixcXG4gICAgICAgICAgICBcXFwiRnJhZ0NvbG9yID0gdmVjNChjb2xvci5yZ2IgKiBhbywgY29sb3IuYSk7XFxcIixcXG4gICAgICAgIF0sXFxuICAgIH0pXFxuICAgIGNvbnN0IGdyb3VwczogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD4gPSB7XFxuICAgICAgICBzY2VuZTogbmV3IFRnZFBhaW50ZXJHcm91cChbbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiB0ZXh0dXJlU2NlbmUsIGZsaXBZOiB0cnVlIH0pXSksXFxuICAgICAgICBhbzogbmV3IFRnZFBhaW50ZXJHcm91cChbXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwgeyB0ZXh0dXJlOiBhby50ZXh0dXJlQU8sIGZpbHRlcnM6IFtmaWx0ZXJHcmV5XSwgZmxpcFk6IHRydWUgfSksXFxuICAgICAgICBdKSxcXG4gICAgICAgIGJvdGg6IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogdGV4dHVyZVNjZW5lLCBmaWx0ZXJzOiBbZmlsdGVyQm90aF0sIGZsaXBZOiB0cnVlIH0pLFxcbiAgICAgICAgXSksXFxuICAgIH1cXG4gICAgLy8gdGV4dHVyZUFPIHVzZXMgUjMyRiB3aXRoIE5FQVJFU1QgZmlsdGVyaW5nLCBidXQgdGhlIGJsdXIgcmVsaWVzIG9uIGJpbGluZWFyIGludGVycG9sYXRpb24uXFxuICAgIC8vIFNvIHdlIGNvcHkgaXQgaW50byBhIFJHQkE4IHRleHR1cmUgd2l0aCBMSU5FQVIgZmlsdGVyaW5nIGZpcnN0LlxcbiAgICBjb25zdCB0ZXh0dXJlQU9MaW5lYXIgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgIHBhcmFtczoge1xcbiAgICAgICAgICAgIG1hZ0ZpbHRlcjogXFxcIkxJTkVBUlxcXCIsXFxuICAgICAgICAgICAgbWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG4gICAgICAgICAgICB3cmFwUzogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcbiAgICAgICAgICAgIHdyYXBUOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuICAgICAgICB9LFxcbiAgICB9KVxcbiAgICBjb25zdCBjb3B5ID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XFxuICAgICAgICB0ZXh0dXJlQ29sb3IwOiB0ZXh0dXJlQU9MaW5lYXIsXFxuICAgICAgICBjaGlsZHJlbjogW25ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogYW8udGV4dHVyZUFPLCBmbGlwWTogdHJ1ZSB9KV0sXFxuICAgIH0pXFxuICAgIC8vIEhvcml6b250YWwgYW5kIHZlcnRpY2FsIGJsdXJzLlxcbiAgICBjb25zdCBibHVycyA9IFRnZEZpbHRlckJsdXIuY3JlYXRlUGFpcih7IHNpemU6IGJsdXIgfSlcXG4gICAgLy8gSGVyZSwgdW5pVGV4dHVyZSBpcyB0aGUgYmx1cnJlZCB0ZXh0dXJlQU8uXFxuICAgIGNvbnN0IGZpbHRlckJvdGhCbHVyID0gbmV3IFRnZEZpbHRlcih7XFxuICAgICAgICB0ZXh0dXJlczogeyB1bmlUZXh0dXJlU2NlbmU6IHRleHR1cmVTY2VuZSB9LFxcbiAgICAgICAgZnJhZ21lbnRTaGFkZXJDb2RlOiBbXFxuICAgICAgICAgICAgXFxcInZlYzQgY29sb3IgPSB0ZXh0dXJlKHVuaVRleHR1cmVTY2VuZSwgdmFyVVYpO1xcXCIsXFxuICAgICAgICAgICAgXFxcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVikucjtcXFwiLFxcbiAgICAgICAgICAgIFxcXCJGcmFnQ29sb3IgPSB2ZWM0KGNvbG9yLnJnYiAqIGFvLCBjb2xvci5hKTtcXFwiLFxcbiAgICAgICAgXSxcXG4gICAgfSlcXG4gICAgY29uc3QgZ3JvdXBzQmx1cjogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD4gPSB7XFxuICAgICAgICBzY2VuZTogZ3JvdXBzLnNjZW5lLFxcbiAgICAgICAgYW86IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogdGV4dHVyZUFPTGluZWFyLCBmaWx0ZXJzOiBbLi4uYmx1cnMsIGZpbHRlckdyZXldLCBmbGlwWTogdHJ1ZSB9KSxcXG4gICAgICAgIF0pLFxcbiAgICAgICAgYm90aDogbmV3IFRnZFBhaW50ZXJHcm91cChbXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcbiAgICAgICAgICAgICAgICB0ZXh0dXJlOiB0ZXh0dXJlQU9MaW5lYXIsXFxuICAgICAgICAgICAgICAgIGZpbHRlcnM6IFsuLi5ibHVycywgZmlsdGVyQm90aEJsdXJdLFxcbiAgICAgICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgIF0pLFxcbiAgICB9XFxuICAgIGNvbnN0IHJlZnM6IFJlZnMgPSB7XFxuICAgICAgICBhc3NldHMsXFxuICAgICAgICByb290LFxcbiAgICAgICAgdGV4dHVyZXM6IFt0ZXh0dXJlU2NlbmUsIHRleHR1cmVBT0xpbmVhcl0sXFxuICAgICAgICBncm91cHMsXFxuICAgICAgICBncm91cHNCbHVyLFxcbiAgICAgICAgY29weSxcXG4gICAgICAgIGJsdXJzLFxcbiAgICAgICAgYW8sXFxuICAgIH1cXG4gICAgLy8gU3RhcnQgd2l0aCB0aGUgaW5pdGlhbCB2YWx1ZXMgb2YgdGhlIFVJIGNvbnRyb2xzLlxcbiAgICBhY3RpdmF0ZUdyb3VwcyhyZWZzLCBtb2RlLCBibHVyKVxcbiAgICBhcHBseVNjYWxlKHJlZnMsIHNjYWxlKVxcbiAgICByb290LmFkZChcXG4gICAgICAgIC8vIE11c3QgY29tZSBmaXJzdDogdGhlIG1lc2hlcyBoYXZlIHRvIG1vdmUgYmVmb3JlIGJlaW5nIHBhaW50ZWQuXFxuICAgICAgICBtYWtlQm91bmNlKHN1emFubmUpLFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBhbyxcXG4gICAgICAgIGZyYW1lYnVmZmVyLFxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICAgICAgZGVwdGg6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGN1bGw6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGJsZW5kOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBjaGlsZHJlbjogW2NvcHksIGdyb3Vwcy5zY2VuZSwgZ3JvdXBzLmFvLCBncm91cHMuYm90aCwgZ3JvdXBzQmx1ci5hbywgZ3JvdXBzQmx1ci5ib3RoXSxcXG4gICAgICAgIH0pLFxcbiAgICApXFxuICAgIHJldHVybiByZWZzXFxufVwiLFwicmVidWlsZFNjZW5lKClcIjpcIi8qKlxcbiAqIFJlbGVhc2UgYWxsIHRoZSBHUFUgcmVzb3VyY2VzIG9mIHRoZSBzY2VuZSwgYW5kIGJ1aWxkIGl0IGFnYWluLlxcbiAqL1xcbmZ1bmN0aW9uIHJlYnVpbGRTY2VuZShjb250ZXh0OiBUZ2RDb250ZXh0LCB7IGFzc2V0cywgcm9vdCwgdGV4dHVyZXMgfTogUmVmcywgc2V0dGluZ3M6IFNldHRpbmdzKTogUmVmcyB7XFxuICAgIC8vIERlbGV0ZXMgdGhlIHBhaW50ZXJzIHRvby5cXG4gICAgcm9vdC5yZW1vdmVBbGwoKVxcbiAgICBmb3IgKGNvbnN0IHRleHR1cmUgb2YgdGV4dHVyZXMpIHRleHR1cmUuZGVsZXRlKClcXG4gICAgcmV0dXJuIGJ1aWxkU2NlbmUoY29udGV4dCwgYXNzZXRzLCByb290LCBzZXR0aW5ncylcXG59XCIsXCJhY3RpdmF0ZUdyb3VwcygpXCI6XCIvKipcXG4gKiBPbmx5IHRoZSBncm91cCBvZiB0aGUgY3VycmVudCBgbW9kZWAgaXMgYWN0aXZlLlxcbiAqIFRoZSBjb3B5IG9mIHRleHR1cmVBTyBpcyBvbmx5IG5lZWRlZCB3aGVuIHdlIGJsdXIgaXQgKGBibHVyID4gMGApLlxcbiAqL1xcbmZ1bmN0aW9uIGFjdGl2YXRlR3JvdXBzKHsgZ3JvdXBzLCBncm91cHNCbHVyLCBjb3B5IH06IFJlZnMsIG1vZGU6IE1vZGUsIGJsdXI6IG51bWJlcikge1xcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhncm91cHMpIGFzIE1vZGVbXSkge1xcbiAgICAgICAgZ3JvdXBzW2tleV0uYWN0aXZlID0gZmFsc2VcXG4gICAgICAgIGdyb3Vwc0JsdXJba2V5XS5hY3RpdmUgPSBmYWxzZVxcbiAgICB9XFxuICAgIDsoYmx1ciA+IDAgPyBncm91cHNCbHVyIDogZ3JvdXBzKVttb2RlXS5hY3RpdmUgPSB0cnVlXFxuICAgIGNvcHkuYWN0aXZlID0gYmx1ciA+IDAgJiYgbW9kZSAhPT0gXFxcInNjZW5lXFxcIlxcbn1cIixcImFwcGx5U2NhbGUoKVwiOlwiZnVuY3Rpb24gYXBwbHlTY2FsZSh7IGFvLCBibHVycyB9OiBSZWZzLCBzY2FsZTogU2NhbGUpIHtcXG4gICAgLy8gdGV4dHVyZUFPIHdpbGwgYmUgcmVzaXplZCBvbiBuZXh0IHBhaW50LlxcbiAgICBhby52aWV3cG9ydE1hdGNoaW5nU2NhbGUgPSBOdW1iZXIoc2NhbGUpXFxuICAgIC8vIFRoZSBibHVyIGlzIGFwcGxpZWQgYXQgZnVsbCByZXNvbHV0aW9uOiB3ZSB3aWRlbiBpdCB0byBjb3ZlciB0aGUgc2FtZSBudW1iZXIgb2YgQU8gcGl4ZWxzLlxcbiAgICBmb3IgKGNvbnN0IGZpbHRlciBvZiBibHVycykgZmlsdGVyLnN0cmVuZ3RoID0gMSAvIE51bWJlcihzY2FsZSlcXG59XCIsXCJtYWtlQm91bmNlKClcIjpcIi8qKlxcbiAqIFN1emFubmUgYm91bmNlcyBmcm9tIGhlciBjdXJyZW50IFkgdG8gWSArIDEsIGFuZCBiYWNrLCBpbiBvbmUgc2Vjb25kLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VCb3VuY2UobWVzaDogVGdkTWVzaCkge1xcbiAgICBjb25zdCBbeCwgeSwgel0gPSBtZXNoLnRyYW5zZm8ucG9zaXRpb25cXG4gICAgcmV0dXJuICh0aW1lOiBudW1iZXIpID0+IHtcXG4gICAgICAgIG1lc2gudHJhbnNmby5zZXRQb3NpdGlvbih4LCB5ICsgTWF0aC5hYnMoTWF0aC5zaW4oTWF0aC5QSSAqIHRpbWUpKSwgeilcXG4gICAgfVxcbn1cIixcIm1ha2VDdWJlKClcIjpcIi8qKlxcbiAqIEEgY3ViZSBvZiBzaXplIDEgZmxvYXRpbmcgYEdBUGAgYWJvdmUgdGhlIHBsYW5lLFxcbiAqIHJvdGF0ZWQgYnkgYGFuZ2xlYCByYWRpYW5zIGFyb3VuZCB0aGUgWSBheGlzLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VDdWJlKG1hdGVyaWFsOiBUZ2RNYXRlcmlhbERpZmZ1c2UsIFt4LCB5LCB6XTogQXJyYXlOdW1iZXIzLCBhbmdsZTogbnVtYmVyKTogVGdkTWVzaCB7XFxuICAgIGNvbnN0IHRyYW5zZm8gPSBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbeCwgeSArIDAuNSArIEdBUCwgel0gfSlcXG4gICAgdHJhbnNmby5vcmJpdEFyb3VuZFkoYW5nbGUpXFxuICAgIHJldHVybiB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXFxuICAgICAgICB0cmFuc2ZvLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICB9XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG4gICAgdHlwZSBBcnJheU51bWJlcjMsXFxuICAgIHR5cGUgVGdkQ29udGV4dCxcXG4gICAgVGdkRmlsdGVyLFxcbiAgICBUZ2RGaWx0ZXJCbHVyLFxcbiAgICBUZ2RHZW9tZXRyeUJveCxcXG4gICAgVGdkR2VvbWV0cnlQbGFuZSxcXG4gICAgVGdkTGlnaHQsXFxuICAgIFRnZE1hdGVyaWFsRGlmZnVzZSxcXG4gICAgdHlwZSBUZ2RNZXNoLFxcbiAgICBUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlLFxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXFxuICAgIFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcixcXG4gICAgVGdkUGFpbnRlckdyb3VwLFxcbiAgICBUZ2RQYWludGVyTWVzaGVzLFxcbiAgICBUZ2RQYWludGVyU3RhdGUsXFxuICAgIFRnZFRleHR1cmUyRCxcXG4gICAgVGdkVHJhbnNmbyxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTbGlkZXIgfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCJcXG5pbXBvcnQgU3V6YW5uZVVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXFxcIlxcblxcbnR5cGUgTW9kZSA9IFxcXCJzY2VuZVxcXCIgfCBcXFwiYW9cXFwiIHwgXFxcImJvdGhcXFwiXFxudHlwZSBTY2FsZSA9IFxcXCIxXFxcIiB8IFxcXCIwLjVcXFwiIHwgXFxcIjAuMjVcXFwiIHwgXFxcIjAuMTI1XFxcIlxcbnR5cGUgUXVhbGl0eSA9IFxcXCJsb3dcXFwiIHwgXFxcIm1lZGl1bVxcXCIgfCBcXFwiaGlnaFxcXCJcXG5cXG4vKiogQ3VycmVudCB2YWx1ZXMgb2YgdGhlIFVJIGNvbnRyb2xzLiAqL1xcbmludGVyZmFjZSBTZXR0aW5ncyB7XFxuICAgIG1vZGU6IE1vZGVcXG4gICAgc2NhbGU6IFNjYWxlXFxuICAgIC8qKiBTaXplIG9mIHRoZSBibHVyIGFwcGxpZWQgdG8gdGV4dHVyZUFPICgwIG1lYW5zIG5vIGJsdXIpLiAqL1xcbiAgICBibHVyOiBudW1iZXJcXG4gICAgcmFkaXVzOiBudW1iZXJcXG4gICAgcXVhbGl0eTogUXVhbGl0eVxcbn1cXG5cXG5pbnRlcmZhY2UgUmVmcyB7XFxuICAgIGFzc2V0czogQXNzZXRzXFxuICAgIC8qKiBIb2xkcyB0aGUgd2hvbGUgc2NlbmUsIHNvIHdlIGNhbiByZWJ1aWxkIGl0IHdoZW4gYHF1YWxpdHlgIG9yIGBibHVyYCBjaGFuZ2VzLiAqL1xcbiAgICByb290OiBUZ2RQYWludGVyR3JvdXBcXG4gICAgLyoqIFRleHR1cmVzIHRoYXQgYXJlIG5vdCBvd25lZCBieSBhbnkgcGFpbnRlci4gKi9cXG4gICAgdGV4dHVyZXM6IFRnZFRleHR1cmUyRFtdXFxuICAgIC8qKiBPbmUgZ3JvdXAgcGVyIG1vZGU6IG9ubHkgdGhlIG9uZSBvZiB0aGUgY3VycmVudCBtb2RlIGlzIGFjdGl2ZS4gKi9cXG4gICAgZ3JvdXBzOiBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckdyb3VwPlxcbiAgICAvKiogU2FtZSBhcyBgZ3JvdXBzYCwgYnV0IHdpdGggYSBibHVycmVkIHRleHR1cmVBTy4gKi9cXG4gICAgZ3JvdXBzQmx1cjogUmVjb3JkPE1vZGUsIFRnZFBhaW50ZXJHcm91cD5cXG4gICAgLyoqIENvcHkgb2YgdGV4dHVyZUFPIGludG8gYSB0ZXh0dXJlIHRoYXQgY2FuIGJlIHNhbXBsZWQgd2l0aCBiaWxpbmVhciBpbnRlcnBvbGF0aW9uLiAqL1xcbiAgICBjb3B5OiBUZ2RQYWludGVyRnJhbWVidWZmZXJcXG4gICAgYmx1cnM6IFRnZEZpbHRlckJsdXJbXVxcbiAgICBhbzogVGdkUGFpbnRlckFtYmllbnRPY2NsdXNpb25TY3JlZW5TcGFjZVxcbn1cXG5cXG4vKiogU3BhY2UgYmV0d2VlbiB0aGUgcGxhbmUgYW5kIHRoZSBvYmplY3RzLiAqL1xcbmNvbnN0IEdBUCA9IDAuMDVcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzLCByZWZSZWZzOiB7IGN1cnJlbnQ6IFJlZnMgfCBudWxsIH0sIHNldHRpbmdzOiBTZXR0aW5ncykge1xcbiAgICBjb25zdCByb290ID0gbmV3IFRnZFBhaW50ZXJHcm91cCgpXFxuICAgIGNvbnRleHQuYWRkKHJvb3QpXFxuICAgIHJlZlJlZnMuY3VycmVudCA9IGJ1aWxkU2NlbmUoY29udGV4dCwgYXNzZXRzLCByb290LCBzZXR0aW5ncylcXG4gICAgY29udGV4dC5jYW1lcmEubmVhciA9IDAuMVxcbiAgICBjb250ZXh0LmNhbWVyYS5mYXIgPSA1MFxcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzMsIDQsIDVdIH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNiwgNilcXG4gICAgY29udGV4dC5wbGF5KClcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgcmVmQ29udGV4dCA9IFJlYWN0LnVzZVJlZjxUZ2RDb250ZXh0IHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgcmVmUmVmcyA9IFJlYWN0LnVzZVJlZjxSZWZzIHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgW21vZGUsIHNldE1vZGVdID0gUmVhY3QudXNlU3RhdGU8TW9kZT4oXFxcImJvdGhcXFwiKVxcbiAgICBjb25zdCBbc2NhbGUsIHNldFNjYWxlXSA9IFJlYWN0LnVzZVN0YXRlPFNjYWxlPihcXFwiMVxcXCIpXFxuICAgIGNvbnN0IFtibHVyLCBzZXRCbHVyXSA9IFJlYWN0LnVzZVN0YXRlKDIpXFxuICAgIGNvbnN0IFtyYWRpdXMsIHNldFJhZGl1c10gPSBSZWFjdC51c2VTdGF0ZSgwLjUpXFxuICAgIC8vIFNhbWUgZGVmYXVsdCBhcyBUZ2RQYWludGVyQW1iaWVudE9jY2x1c2lvblNjcmVlblNwYWNlLlxcbiAgICBjb25zdCBbcXVhbGl0eSwgc2V0UXVhbGl0eV0gPSBSZWFjdC51c2VTdGF0ZTxRdWFsaXR5PihcXFwibWVkaXVtXFxcIilcXG4gICAgY29uc3QgaGFuZGxlTW9kZUNoYW5nZSA9ICh2YWx1ZTogTW9kZSkgPT4ge1xcbiAgICAgICAgc2V0TW9kZSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHJlZnMgPSByZWZSZWZzLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXFxuXFxuICAgICAgICBhY3RpdmF0ZUdyb3VwcyhyZWZzLCB2YWx1ZSwgYmx1cilcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZUJsdXJDaGFuZ2UgPSAodmFsdWU6IG51bWJlcikgPT4ge1xcbiAgICAgICAgc2V0Qmx1cih2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHJlZnMgPSByZWZSZWZzLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXFxuXFxuICAgICAgICAvLyBUaGUgc2l6ZSBvZiB0aGUgYmx1ciBpcyBiYWtlZCBpbiB0aGUgc2hhZGVyOiB3ZSBuZWVkIG5ldyBmaWx0ZXJzLlxcbiAgICAgICAgcmVmUmVmcy5jdXJyZW50ID0gcmVidWlsZFNjZW5lKGNvbnRleHQsIHJlZnMsIHsgbW9kZSwgc2NhbGUsIGJsdXI6IHZhbHVlLCByYWRpdXMsIHF1YWxpdHkgfSlcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIGNvbnN0IGhhbmRsZVJhZGl1c0NoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XFxuICAgICAgICBzZXRSYWRpdXModmFsdWUpXFxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XFxuICAgICAgICBjb25zdCByZWZzID0gcmVmUmVmcy5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXJlZnMpIHJldHVyblxcblxcbiAgICAgICAgcmVmcy5hby5yYWRpdXMgPSB2YWx1ZVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlU2NhbGVDaGFuZ2UgPSAodmFsdWU6IFNjYWxlKSA9PiB7XFxuICAgICAgICBzZXRTY2FsZSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHJlZnMgPSByZWZSZWZzLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXFxuXFxuICAgICAgICBhcHBseVNjYWxlKHJlZnMsIHZhbHVlKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlUXVhbGl0eUNoYW5nZSA9ICh2YWx1ZTogUXVhbGl0eSkgPT4ge1xcbiAgICAgICAgc2V0UXVhbGl0eSh2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHJlZnMgPSByZWZSZWZzLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhcmVmcykgcmV0dXJuXFxuXFxuICAgICAgICAvLyBUaGUgbnVtYmVyIG9mIHNhbXBsZXMgaXMgYmFrZWQgaW4gdGhlIHNoYWRlcjogd2UgbmVlZCBhIG5ldyBwYWludGVyLlxcbiAgICAgICAgcmVmUmVmcy5jdXJyZW50ID0gcmVidWlsZFNjZW5lKGNvbnRleHQsIHJlZnMsIHsgbW9kZSwgc2NhbGUsIGJsdXIsIHJhZGl1cywgcXVhbGl0eTogdmFsdWUgfSlcXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIHJldHVybiAoXFxuICAgICAgICA8Vmlld1xcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xcbiAgICAgICAgICAgICAgICByZWZDb250ZXh0LmN1cnJlbnQgPSBjb250ZXh0XFxuICAgICAgICAgICAgICAgIGluaXQoY29udGV4dCwgYXNzZXRzLCByZWZSZWZzLCB7IG1vZGUsIHNjYWxlLCBibHVyLCByYWRpdXMsIHF1YWxpdHkgfSlcXG4gICAgICAgICAgICB9fVxcbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XFxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG4gICAgICAgICAgICBnaXptbz5cXG4gICAgICAgICAgICA8Vmlld1BhbmVsXFxuICAgICAgICAgICAgICAgIGRpc3BsYXk9XFxcImZsZXhcXFwiXFxuICAgICAgICAgICAgICAgIGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiXFxuICAgICAgICAgICAgICAgIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCJcXG4gICAgICAgICAgICAgICAgZmxleFdyYXA9XFxcIndyYXBcXFwiXFxuICAgICAgICAgICAgICAgIGdhcD1cXFwiU1xcXCJcXG4gICAgICAgICAgICAgICAgd2lkdGg9XFxcIjY0MHB4XFxcIlxcbiAgICAgICAgICAgICAgICBtYXhXaWR0aD1cXFwiMTAwJVxcXCI+XFxuICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyB2YWx1ZT17bW9kZX0gb25DaGFuZ2U9e2hhbmRsZU1vZGVDaGFuZ2V9IGxhYmVsPVxcXCJWaWV3XFxcIj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJzY2VuZVxcXCI+c2NlbmU8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJhb1xcXCI+dGV4dHVyZUFPPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiYm90aFxcXCI+Ym90aDwvZGl2PlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxcbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgbGFiZWw9XFxcInF1YWxpdHlcXFwiIHZhbHVlPXtxdWFsaXR5fSBvbkNoYW5nZT17aGFuZGxlUXVhbGl0eUNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwibG93XFxcIj5sb3c8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJtZWRpdW1cXFwiPm1lZGl1bTwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcImhpZ2hcXFwiPmhpZ2g8L2Rpdj5cXG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cXG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIGxhYmVsPVxcXCJ2aWV3cG9ydE1hdGNoaW5nU2NhbGVcXFwiIHZhbHVlPXtzY2FsZX0gb25DaGFuZ2U9e2hhbmRsZVNjYWxlQ2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCIyXFxcIj4yPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiMVxcXCI+MTwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIjAuNVxcXCI+MS8yPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiMC4yNVxcXCI+MS80PC9kaXY+XFxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogXFxcImZsZXhcXFwiLCBnYXA6IFxcXCIxZW1cXFwiLCB3aWR0aDogXFxcIjEwMCVcXFwiIH19PlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTbGlkZXJcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17Ymx1cn1cXG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlQmx1ckNoYW5nZX1cXG4gICAgICAgICAgICAgICAgICAgICAgICBtaW49ezB9XFxuICAgICAgICAgICAgICAgICAgICAgICAgbWF4PXszMn1cXG4gICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXsxfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ9eyh2YWx1ZSkgPT4gYGJsdXI6ICR7dmFsdWV9YH1cXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWRlXFxuICAgICAgICAgICAgICAgICAgICAvPlxcbiAgICAgICAgICAgICAgICAgICAgPFZpZXdTbGlkZXJcXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17cmFkaXVzfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVSYWRpdXNDaGFuZ2V9XFxuICAgICAgICAgICAgICAgICAgICAgICAgbWluPXswfVxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1heD17NX1cXG4gICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXswLjF9XFxuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dD17KHZhbHVlKSA9PiBgcmFkaXVzOiAke3ZhbHVlLnRvRml4ZWQoMSl9YH1cXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWRlXFxuICAgICAgICAgICAgICAgICAgICAvPlxcbiAgICAgICAgICAgICAgICA8L2Rpdj5cXG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgIDwvVmlldz5cXG4gICAgKVxcbn1cXG5cXG4vKipcXG4gKiBDcmVhdGUgYWxsIHRoZSBwYWludGVycyBvZiB0aGUgc2NlbmUgYW5kIGFkZCB0aGVtIHRvIGByb290YC5cXG4gKi9cXG5mdW5jdGlvbiBidWlsZFNjZW5lKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBhc3NldHM6IEFzc2V0cyxcXG4gICAgcm9vdDogVGdkUGFpbnRlckdyb3VwLFxcbiAgICB7IG1vZGUsIHNjYWxlLCBibHVyLCByYWRpdXMsIHF1YWxpdHkgfTogU2V0dGluZ3MsXFxuKTogUmVmcyB7XFxuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICBjb2xvcjogXFxcInJnYigyNTUsIDIxNSwgMTc1KVxcXCIsXFxuICAgICAgICBhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xcbiAgICAgICAgICAgIGNvbG9yOiBbMC41LCAwLjUsIDAuNSwgMV0sXFxuICAgICAgICB9KSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIHBsYW5lIGxpZXMgYXQgeSA9IDAsIGZhY2luZyArWS5cXG4gICAgY29uc3QgcGxhbmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoeyBzaXplWDogMTIsIHNpemVZOiAxMiwgdmVjWDogWzEsIDAsIDBdLCB2ZWNZOiBbMCwgMCwgLTFdIH0pLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfVxcbiAgICBjb25zdCBzdXphbm5lR2VvbWV0cnkgPSBhc3NldHMuZ2xiLnN1emFubmUubWFrZUdlb21ldHJ5KClcXG4gICAgY29uc3QgWywgc3V6YW5uZU1pblldID0gc3V6YW5uZUdlb21ldHJ5LmNvbXB1dGVCb3VuZGluZ0JveCgpLm1pblxcbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoID0ge1xcbiAgICAgICAgZ2VvbWV0cnk6IHN1emFubmVHZW9tZXRyeSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCBHQVAgLSBzdXphbm5lTWluWSwgMF0sIHNjYWxlOiBbMS4yLCAxLCAxLjJdIH0pLFxcbiAgICAgICAgdmlzaWJsZTogdHJ1ZSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICB9XFxuICAgIGNvbnN0IGN1YmVzID0gW1xcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFstMi41LCAwLCAtMV0sIDAuMyksXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzIuMiwgMCwgLTEuNV0sIC0wLjUpLFxcbiAgICAgICAgbWFrZUN1YmUobWF0ZXJpYWwsIFstMS41LCAwLCAyXSwgMC45KSxcXG4gICAgICAgIG1ha2VDdWJlKG1hdGVyaWFsLCBbMiwgMCwgMS44XSwgMCksXFxuICAgICAgICBtYWtlQ3ViZShtYXRlcmlhbCwgWzAsIDAsIC0zXSwgMC4yKSxcXG4gICAgXVxcbiAgICBjb25zdCBtZXNoZXMgPSBbcGxhbmUsIHN1emFubmUsIC4uLmN1YmVzXVxcbiAgICBjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXFxuICAgIGNvbnN0IGFvID0gbmV3IFRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2UoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcbiAgICAgICAgdGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuICAgICAgICBxdWFsaXR5LFxcbiAgICAgICAgcmFkaXVzLFxcbiAgICAgICAgYmlhczogMC4wMixcXG4gICAgICAgIHZpZXdwb3J0TWF0Y2hpbmdTY2FsZTogMSxcXG4gICAgfSlcXG4gICAgLy8gVGhlIHNjZW5lIGlzIHJlbmRlcmVkIGludG8gYSB0ZXh0dXJlLCB0byBiZSBjb21iaW5lZCB3aXRoIHRleHR1cmVBTyBsYXRlci5cXG4gICAgY29uc3QgdGV4dHVyZVNjZW5lID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KVxcbiAgICBjb25zdCBmcmFtZWJ1ZmZlciA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZUNvbG9yMDogdGV4dHVyZVNjZW5lLFxcbiAgICAgICAgZGVwdGhCdWZmZXI6IHRydWUsXFxuICAgICAgICBjaGlsZHJlbjogW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMSwgMC4yMiwgMC4zLCAxXSwgZGVwdGg6IDEgfSksXFxuICAgICAgICAgICAgbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGRlcHRoOiBcXFwibGVzc09yRXF1YWxcXFwiLFxcbiAgICAgICAgICAgICAgICBjdWxsOiBcXFwiYmFja1xcXCIsXFxuICAgICAgICAgICAgICAgIGJsZW5kOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICAgICAgY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlck1lc2hlcyhjb250ZXh0LCB7IG1lc2hlcyB9KV0sXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICBdLFxcbiAgICB9KVxcbiAgICAvLyB0ZXh0dXJlQU8gaGFzIGEgc2luZ2xlIGNoYW5uZWwgKFIzMkYpOiB3ZSBkaXNwbGF5IGl0IGluIHNoYWRlcyBvZiBncmV5LlxcbiAgICBjb25zdCBmaWx0ZXJHcmV5ID0gbmV3IFRnZEZpbHRlcih7XFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXFwiZmxvYXQgYW8gPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1xcXCIsIFxcXCJGcmFnQ29sb3IgPSB2ZWM0KHZlYzMoYW8pLCAxLjApO1xcXCJdLFxcbiAgICB9KVxcbiAgICAvLyBBcHBseSB0aGUgYW1iaWVudCBvY2NsdXNpb24gdG8gdGhlIHNjZW5lIGJ5IG11bHRpcGx5aW5nIHRoZSBjb2xvcnMuXFxuICAgIGNvbnN0IGZpbHRlckJvdGggPSBuZXcgVGdkRmlsdGVyKHtcXG4gICAgICAgIHRleHR1cmVzOiB7IHVuaVRleHR1cmVBTzogYW8udGV4dHVyZUFPIH0sXFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXG4gICAgICAgICAgICBcXFwidmVjNCBjb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpO1xcXCIsXFxuICAgICAgICAgICAgXFxcImZsb2F0IGFvID0gdGV4dHVyZSh1bmlUZXh0dXJlQU8sIHZhclVWKS5yO1xcXCIsXFxuICAgICAgICAgICAgXFxcIkZyYWdDb2xvciA9IHZlYzQoY29sb3IucmdiICogYW8sIGNvbG9yLmEpO1xcXCIsXFxuICAgICAgICBdLFxcbiAgICB9KVxcbiAgICBjb25zdCBncm91cHM6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+ID0ge1xcbiAgICAgICAgc2NlbmU6IG5ldyBUZ2RQYWludGVyR3JvdXAoW25ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogdGV4dHVyZVNjZW5lLCBmbGlwWTogdHJ1ZSB9KV0pLFxcbiAgICAgICAgYW86IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHsgdGV4dHVyZTogYW8udGV4dHVyZUFPLCBmaWx0ZXJzOiBbZmlsdGVyR3JleV0sIGZsaXBZOiB0cnVlIH0pLFxcbiAgICAgICAgXSksXFxuICAgICAgICBib3RoOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVTY2VuZSwgZmlsdGVyczogW2ZpbHRlckJvdGhdLCBmbGlwWTogdHJ1ZSB9KSxcXG4gICAgICAgIF0pLFxcbiAgICB9XFxuICAgIC8vIHRleHR1cmVBTyB1c2VzIFIzMkYgd2l0aCBORUFSRVNUIGZpbHRlcmluZywgYnV0IHRoZSBibHVyIHJlbGllcyBvbiBiaWxpbmVhciBpbnRlcnBvbGF0aW9uLlxcbiAgICAvLyBTbyB3ZSBjb3B5IGl0IGludG8gYSBSR0JBOCB0ZXh0dXJlIHdpdGggTElORUFSIGZpbHRlcmluZyBmaXJzdC5cXG4gICAgY29uc3QgdGV4dHVyZUFPTGluZWFyID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICBwYXJhbXM6IHtcXG4gICAgICAgICAgICBtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcbiAgICAgICAgICAgIG1pbkZpbHRlcjogXFxcIkxJTkVBUlxcXCIsXFxuICAgICAgICAgICAgd3JhcFM6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG4gICAgICAgICAgICB3cmFwVDogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcbiAgICAgICAgfSxcXG4gICAgfSlcXG4gICAgY29uc3QgY29weSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcbiAgICAgICAgdGV4dHVyZUNvbG9yMDogdGV4dHVyZUFPTGluZWFyLFxcbiAgICAgICAgY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IGFvLnRleHR1cmVBTywgZmxpcFk6IHRydWUgfSldLFxcbiAgICB9KVxcbiAgICAvLyBIb3Jpem9udGFsIGFuZCB2ZXJ0aWNhbCBibHVycy5cXG4gICAgY29uc3QgYmx1cnMgPSBUZ2RGaWx0ZXJCbHVyLmNyZWF0ZVBhaXIoeyBzaXplOiBibHVyIH0pXFxuICAgIC8vIEhlcmUsIHVuaVRleHR1cmUgaXMgdGhlIGJsdXJyZWQgdGV4dHVyZUFPLlxcbiAgICBjb25zdCBmaWx0ZXJCb3RoQmx1ciA9IG5ldyBUZ2RGaWx0ZXIoe1xcbiAgICAgICAgdGV4dHVyZXM6IHsgdW5pVGV4dHVyZVNjZW5lOiB0ZXh0dXJlU2NlbmUgfSxcXG4gICAgICAgIGZyYWdtZW50U2hhZGVyQ29kZTogW1xcbiAgICAgICAgICAgIFxcXCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlU2NlbmUsIHZhclVWKTtcXFwiLFxcbiAgICAgICAgICAgIFxcXCJmbG9hdCBhbyA9IHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpLnI7XFxcIixcXG4gICAgICAgICAgICBcXFwiRnJhZ0NvbG9yID0gdmVjNChjb2xvci5yZ2IgKiBhbywgY29sb3IuYSk7XFxcIixcXG4gICAgICAgIF0sXFxuICAgIH0pXFxuICAgIGNvbnN0IGdyb3Vwc0JsdXI6IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+ID0ge1xcbiAgICAgICAgc2NlbmU6IGdyb3Vwcy5zY2VuZSxcXG4gICAgICAgIGFvOiBuZXcgVGdkUGFpbnRlckdyb3VwKFtcXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7IHRleHR1cmU6IHRleHR1cmVBT0xpbmVhciwgZmlsdGVyczogWy4uLmJsdXJzLCBmaWx0ZXJHcmV5XSwgZmxpcFk6IHRydWUgfSksXFxuICAgICAgICBdKSxcXG4gICAgICAgIGJvdGg6IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgdGV4dHVyZTogdGV4dHVyZUFPTGluZWFyLFxcbiAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbLi4uYmx1cnMsIGZpbHRlckJvdGhCbHVyXSxcXG4gICAgICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICBdKSxcXG4gICAgfVxcbiAgICBjb25zdCByZWZzOiBSZWZzID0ge1xcbiAgICAgICAgYXNzZXRzLFxcbiAgICAgICAgcm9vdCxcXG4gICAgICAgIHRleHR1cmVzOiBbdGV4dHVyZVNjZW5lLCB0ZXh0dXJlQU9MaW5lYXJdLFxcbiAgICAgICAgZ3JvdXBzLFxcbiAgICAgICAgZ3JvdXBzQmx1cixcXG4gICAgICAgIGNvcHksXFxuICAgICAgICBibHVycyxcXG4gICAgICAgIGFvLFxcbiAgICB9XFxuICAgIC8vIFN0YXJ0IHdpdGggdGhlIGluaXRpYWwgdmFsdWVzIG9mIHRoZSBVSSBjb250cm9scy5cXG4gICAgYWN0aXZhdGVHcm91cHMocmVmcywgbW9kZSwgYmx1cilcXG4gICAgYXBwbHlTY2FsZShyZWZzLCBzY2FsZSlcXG4gICAgcm9vdC5hZGQoXFxuICAgICAgICAvLyBNdXN0IGNvbWUgZmlyc3Q6IHRoZSBtZXNoZXMgaGF2ZSB0byBtb3ZlIGJlZm9yZSBiZWluZyBwYWludGVkLlxcbiAgICAgICAgbWFrZUJvdW5jZShzdXphbm5lKSxcXG4gICAgICAgIGRlZmVycmVkLFxcbiAgICAgICAgYW8sXFxuICAgICAgICBmcmFtZWJ1ZmZlcixcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBjdWxsOiBcXFwib2ZmXFxcIixcXG4gICAgICAgICAgICBibGVuZDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtjb3B5LCBncm91cHMuc2NlbmUsIGdyb3Vwcy5hbywgZ3JvdXBzLmJvdGgsIGdyb3Vwc0JsdXIuYW8sIGdyb3Vwc0JsdXIuYm90aF0sXFxuICAgICAgICB9KSxcXG4gICAgKVxcbiAgICByZXR1cm4gcmVmc1xcbn1cXG5cXG4vKipcXG4gKiBSZWxlYXNlIGFsbCB0aGUgR1BVIHJlc291cmNlcyBvZiB0aGUgc2NlbmUsIGFuZCBidWlsZCBpdCBhZ2Fpbi5cXG4gKi9cXG5mdW5jdGlvbiByZWJ1aWxkU2NlbmUoY29udGV4dDogVGdkQ29udGV4dCwgeyBhc3NldHMsIHJvb3QsIHRleHR1cmVzIH06IFJlZnMsIHNldHRpbmdzOiBTZXR0aW5ncyk6IFJlZnMge1xcbiAgICAvLyBEZWxldGVzIHRoZSBwYWludGVycyB0b28uXFxuICAgIHJvb3QucmVtb3ZlQWxsKClcXG4gICAgZm9yIChjb25zdCB0ZXh0dXJlIG9mIHRleHR1cmVzKSB0ZXh0dXJlLmRlbGV0ZSgpXFxuICAgIHJldHVybiBidWlsZFNjZW5lKGNvbnRleHQsIGFzc2V0cywgcm9vdCwgc2V0dGluZ3MpXFxufVxcblxcbi8qKlxcbiAqIE9ubHkgdGhlIGdyb3VwIG9mIHRoZSBjdXJyZW50IGBtb2RlYCBpcyBhY3RpdmUuXFxuICogVGhlIGNvcHkgb2YgdGV4dHVyZUFPIGlzIG9ubHkgbmVlZGVkIHdoZW4gd2UgYmx1ciBpdCAoYGJsdXIgPiAwYCkuXFxuICovXFxuZnVuY3Rpb24gYWN0aXZhdGVHcm91cHMoeyBncm91cHMsIGdyb3Vwc0JsdXIsIGNvcHkgfTogUmVmcywgbW9kZTogTW9kZSwgYmx1cjogbnVtYmVyKSB7XFxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGdyb3VwcykgYXMgTW9kZVtdKSB7XFxuICAgICAgICBncm91cHNba2V5XS5hY3RpdmUgPSBmYWxzZVxcbiAgICAgICAgZ3JvdXBzQmx1cltrZXldLmFjdGl2ZSA9IGZhbHNlXFxuICAgIH1cXG4gICAgOyhibHVyID4gMCA/IGdyb3Vwc0JsdXIgOiBncm91cHMpW21vZGVdLmFjdGl2ZSA9IHRydWVcXG4gICAgY29weS5hY3RpdmUgPSBibHVyID4gMCAmJiBtb2RlICE9PSBcXFwic2NlbmVcXFwiXFxufVxcblxcbmZ1bmN0aW9uIGFwcGx5U2NhbGUoeyBhbywgYmx1cnMgfTogUmVmcywgc2NhbGU6IFNjYWxlKSB7XFxuICAgIC8vIHRleHR1cmVBTyB3aWxsIGJlIHJlc2l6ZWQgb24gbmV4dCBwYWludC5cXG4gICAgYW8udmlld3BvcnRNYXRjaGluZ1NjYWxlID0gTnVtYmVyKHNjYWxlKVxcbiAgICAvLyBUaGUgYmx1ciBpcyBhcHBsaWVkIGF0IGZ1bGwgcmVzb2x1dGlvbjogd2Ugd2lkZW4gaXQgdG8gY292ZXIgdGhlIHNhbWUgbnVtYmVyIG9mIEFPIHBpeGVscy5cXG4gICAgZm9yIChjb25zdCBmaWx0ZXIgb2YgYmx1cnMpIGZpbHRlci5zdHJlbmd0aCA9IDEgLyBOdW1iZXIoc2NhbGUpXFxufVxcblxcbi8qKlxcbiAqIFN1emFubmUgYm91bmNlcyBmcm9tIGhlciBjdXJyZW50IFkgdG8gWSArIDEsIGFuZCBiYWNrLCBpbiBvbmUgc2Vjb25kLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VCb3VuY2UobWVzaDogVGdkTWVzaCkge1xcbiAgICBjb25zdCBbeCwgeSwgel0gPSBtZXNoLnRyYW5zZm8ucG9zaXRpb25cXG4gICAgcmV0dXJuICh0aW1lOiBudW1iZXIpID0+IHtcXG4gICAgICAgIG1lc2gudHJhbnNmby5zZXRQb3NpdGlvbih4LCB5ICsgTWF0aC5hYnMoTWF0aC5zaW4oTWF0aC5QSSAqIHRpbWUpKSwgeilcXG4gICAgfVxcbn1cXG5cXG4vKipcXG4gKiBBIGN1YmUgb2Ygc2l6ZSAxIGZsb2F0aW5nIGBHQVBgIGFib3ZlIHRoZSBwbGFuZSxcXG4gKiByb3RhdGVkIGJ5IGBhbmdsZWAgcmFkaWFucyBhcm91bmQgdGhlIFkgYXhpcy5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlQ3ViZShtYXRlcmlhbDogVGdkTWF0ZXJpYWxEaWZmdXNlLCBbeCwgeSwgel06IEFycmF5TnVtYmVyMywgYW5nbGU6IG51bWJlcik6IFRnZE1lc2gge1xcbiAgICBjb25zdCB0cmFuc2ZvID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogW3gsIHkgKyAwLjUgKyBHQVAsIHpdIH0pXFxuICAgIHRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ2xlKVxcbiAgICByZXR1cm4ge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCgpLFxcbiAgICAgICAgdHJhbnNmbyxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIlRnZEZpbHRlciIsIlRnZEZpbHRlckJsdXIiLCJUZ2RHZW9tZXRyeUJveCIsIlRnZEdlb21ldHJ5UGxhbmUiLCJUZ2RMaWdodCIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZFBhaW50ZXJBbWJpZW50T2NjbHVzaW9uU2NyZWVuU3BhY2UiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJGcmFtZWJ1ZmZlciIsIlRnZFBhaW50ZXJHcm91cCIsIlRnZFBhaW50ZXJNZXNoZXMiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RUcmFuc2ZvIiwiVmlld09wdGlvbnMiLCJWaWV3UGFuZWwiLCJWaWV3U2xpZGVyIiwiUmVhY3QiLCJWaWV3IiwiU3V6YW5uZVVSTCIsIkdBUCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwicmVmUmVmcyIsInNldHRpbmdzIiwicm9vdCIsImJ1aWxkU2NlbmUiLCJEZW1vIiwicmVmQ29udGV4dCIsIl9SZWFjdF91c2VTdGF0ZSIsIm1vZGUiLCJzZXRNb2RlIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNjYWxlIiwic2V0U2NhbGUiLCJfUmVhY3RfdXNlU3RhdGUyIiwiYmx1ciIsInNldEJsdXIiLCJfUmVhY3RfdXNlU3RhdGUzIiwicmFkaXVzIiwic2V0UmFkaXVzIiwiX1JlYWN0X3VzZVN0YXRlNCIsInF1YWxpdHkiLCJzZXRRdWFsaXR5IiwiaGFuZGxlTW9kZUNoYW5nZSIsInZhbHVlIiwicmVmcyIsImFjdGl2YXRlR3JvdXBzIiwiaGFuZGxlQmx1ckNoYW5nZSIsInJlYnVpbGRTY2VuZSIsImhhbmRsZVJhZGl1c0NoYW5nZSIsImhhbmRsZVNjYWxlQ2hhbmdlIiwiYXBwbHlTY2FsZSIsImhhbmRsZVF1YWxpdHlDaGFuZ2UiLCJvblJlYWR5IiwidGV4dCIsInBhcmFtIiwibWF0ZXJpYWwiLCJwbGFuZSIsInN1emFubmVHZW9tZXRyeSIsIl9zdXphbm5lR2VvbWV0cnlfY29tcHV0ZUJvdW5kaW5nQm94X21pbiIsInN1emFubmVNaW5ZIiwic3V6YW5uZSIsImN1YmVzIiwibWFrZUN1YmUiLCJtZXNoZXMiLCJkZWZlcnJlZCIsImFvIiwidGV4dHVyZVNjZW5lIiwiZnJhbWVidWZmZXIiLCJmaWx0ZXJHcmV5IiwiZmlsdGVyQm90aCIsImdyb3VwcyIsInRleHR1cmVBT0xpbmVhciIsImNvcHkiLCJibHVycyIsImZpbHRlckJvdGhCbHVyIiwiZ3JvdXBzQmx1ciIsIm1ha2VCb3VuY2UiLCJ0ZXh0dXJlcyIsIl9pdGVyYXRvckVycm9yIiwidGV4dHVyZSIsIk9iamVjdCIsImtleSIsIk51bWJlciIsImZpbHRlciIsIm1lc2giLCJfbWVzaF90cmFuc2ZvX3Bvc2l0aW9uIiwieCIsInkiLCJ6IiwidGltZSIsIk1hdGgiLCJfcGFyYW0iLCJhbmdsZSIsInRyYW5zZm8iLCJEZW1vQ29kZSIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJWaWV3QnV0dG9uIiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBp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