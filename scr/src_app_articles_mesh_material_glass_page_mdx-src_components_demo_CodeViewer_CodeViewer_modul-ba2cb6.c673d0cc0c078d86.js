"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_material_glass_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-ba2cb6"], {
51746(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/specimen.65584ec4a9a7b42d.glb";

},
48905(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne-glass.9ff51970b62c6c3f.glb";

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
1438(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_mesh_suzanne_glass_glb__rspack_import_3 = __webpack_require__(48905);
/* import */ var _assets_cubemap_sky_contrast_posX_webp__rspack_import_4 = __webpack_require__(10618);
/* import */ var _assets_cubemap_sky_contrast_posY_webp__rspack_import_5 = __webpack_require__(24645);
/* import */ var _assets_cubemap_sky_contrast_posZ_webp__rspack_import_6 = __webpack_require__(85720);
/* import */ var _assets_cubemap_sky_contrast_negX_webp__rspack_import_7 = __webpack_require__(28814);
/* import */ var _assets_cubemap_sky_contrast_negY_webp__rspack_import_8 = __webpack_require__(51561);
/* import */ var _assets_cubemap_sky_contrast_negZ_webp__rspack_import_9 = __webpack_require__(30892);










function init(context, assets) {
    context.camera.fitSpaceAtTarget(2.5, 2.5);
    // #begin Initializing WebGL
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.posX,
        imagePosY: assets.image.posY,
        imagePosZ: assets.image.posZ,
        imageNegX: assets.image.negX,
        imageNegY: assets.image.negY,
        imageNegZ: assets.image.negZ
    });
    // The glTF material uses KHR_materials_transmission,
    // so the default material is a TgdMaterialGlass.
    var suzanne = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.suzanne,
        skybox: skybox
    });
    // #end
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        camera: context.camera,
        texture: skybox
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            suzanne
        ]
    }));
    context.paint();
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_glass_glb__rspack_import_3
            },
            image: {
                posX: _assets_cubemap_sky_contrast_posX_webp__rspack_import_4,
                posY: _assets_cubemap_sky_contrast_posY_webp__rspack_import_5,
                posZ: _assets_cubemap_sky_contrast_posZ_webp__rspack_import_6,
                negX: _assets_cubemap_sky_contrast_negX_webp__rspack_import_7,
                negY: _assets_cubemap_sky_contrast_negY_webp__rspack_import_8,
                negZ: _assets_cubemap_sky_contrast_negZ_webp__rspack_import_9
            }
        },
        options: {
            alpha: false
        },
        controller: {
            inertiaOrbit: 1000
        },
        gizmo: true
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_gltf/gltf.demo.tsx",
        lineNumber: 54,
        columnNumber: 3
    }, this);
}


},
90132(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _gltf_demo__rspack_import_2 = __webpack_require__(1438);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\t// The glTF material uses KHR_materials_transmission,\n\t// so the default material is a TgdMaterialGlass.\n\tconst suzanne = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzanne,\n\t\tskybox,\n\t});"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterMeshGltf,\n\tTgdPainterSkybox,\n\tTgdPainterState,\n\tTgdTextureCube,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport SuzanneGlassURL from \"@/assets/mesh/suzanne-glass.glb\";\nimport PosX from \"@/assets/cubemap/sky/contrast/posX.webp\";\nimport PosY from \"@/assets/cubemap/sky/contrast/posY.webp\";\nimport PosZ from \"@/assets/cubemap/sky/contrast/posZ.webp\";\nimport NegX from \"@/assets/cubemap/sky/contrast/negX.webp\";\nimport NegY from \"@/assets/cubemap/sky/contrast/negY.webp\";\nimport NegZ from \"@/assets/cubemap/sky/contrast/negZ.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.fitSpaceAtTarget(2.5, 2.5);\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\t// The glTF material uses KHR_materials_transmission,\n\t// so the default material is a TgdMaterialGlass.\n\tconst suzanne = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzanne,\n\t\tskybox,\n\t});\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { depth: 1 }),\n\t\tnew TgdPainterSkybox(context, {\n\t\t\tcamera: context.camera,\n\t\t\ttexture: skybox,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [suzanne],\n\t\t}),\n\t);\n\tcontext.paint();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\tglb: { suzanne: SuzanneGlassURL },\n\t\t\t\timage: {\n\t\t\t\t\tposX: PosX,\n\t\t\t\t\tposY: PosY,\n\t\t\t\t\tposZ: PosZ,\n\t\t\t\t\tnegX: NegX,\n\t\t\t\t\tnegY: NegY,\n\t\t\t\t\tnegZ: NegZ,\n\t\t\t\t},\n\t\t\t}}\n\t\t\toptions={{ alpha: false }}\n\t\t\tcontroller={{ inertiaOrbit: 1000 }}\n\t\t\tgizmo\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_gltf_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_gltf/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_gltf/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_gltf/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
77681(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _utils_hooks_float__rspack_import_4 = __webpack_require__(24429);
/* import */ var _tolokoban_ui__rspack_import_5 = __webpack_require__(62430);
/* import */ var _assets_mesh_specimen_glb__rspack_import_6 = __webpack_require__(51746);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_7 = __webpack_require__(21278);
/* import */ var _assets_cubemap_sky_contrast_posX_webp__rspack_import_8 = __webpack_require__(10618);
/* import */ var _assets_cubemap_sky_contrast_posY_webp__rspack_import_9 = __webpack_require__(24645);
/* import */ var _assets_cubemap_sky_contrast_posZ_webp__rspack_import_10 = __webpack_require__(85720);
/* import */ var _assets_cubemap_sky_contrast_negX_webp__rspack_import_11 = __webpack_require__(28814);
/* import */ var _assets_cubemap_sky_contrast_negY_webp__rspack_import_12 = __webpack_require__(51561);
/* import */ var _assets_cubemap_sky_contrast_negZ_webp__rspack_import_13 = __webpack_require__(30892);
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














function init(context, assets) {
    context.camera.fitSpaceAtTarget(13, 1.1);
    // #begin Initializing WebGL
    var color = [
        0.4,
        0.8,
        1,
        0.1
    ];
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.posX,
        imagePosY: assets.image.posY,
        imagePosZ: assets.image.posZ,
        imageNegX: assets.image.negX,
        imageNegY: assets.image.negY,
        imageNegZ: assets.image.negZ
    });
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialGlass({
        color: color,
        ambientColor: skybox,
        lights: [
            new _tolokoban_tgd__rspack_import_1.TgdLight({
                color: [
                    1,
                    0.9,
                    0.7,
                    1
                ],
                direction: [
                    -1,
                    -0.5,
                    -1
                ]
            })
        ]
    });
    var specimen = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.specimen,
        material: material
    });
    var suzanne = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.suzanne,
        material: material
    });
    var sphere = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometrySphereIco({
            subdivisions: 3
        }),
        material: material
    });
    var cube = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox(),
        material: material
    });
    // #end
    var meshes = {
        specimen: specimen,
        suzanne: suzanne,
        sphere: sphere,
        cube: cube
    };
    var size = computeSize(specimen);
    fitSize(suzanne, size);
    fitSize(sphere, size);
    fitSize(cube, size);
    activateMesh(meshes, "specimen");
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.2,
            0.3,
            1
        ],
        depth: 1
    });
    context.add(clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            specimen,
            suzanne,
            sphere,
            cube
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time) {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = Object.values(meshes)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var mesh = _step.value;
                mesh.transfo.setEulerRotation(0, Math.sin(time) * 20, 0);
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
        var color = _tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(time * 0.1, 0.7, 0.1);
        clear.red = color.R;
        clear.green = color.G;
        clear.blue = color.B;
    }));
    context.play();
    return {
        shape: function shape(value) {
            activateMesh(meshes, value);
            context.paint();
        },
        specularExponent: function specularExponent(value) {
            material.specularExponent = value;
            context.paint();
        },
        specularIntensity: function specularIntensity(value) {
            material.specularIntensity = value;
            context.paint();
        },
        opacityMin: function opacityMin(value) {
            material.color.w = value;
            context.paint();
        },
        opacityMax: function opacityMax(value) {
            material.opacityMax = value;
            context.paint();
        },
        roughness: function roughness(value) {
            material.roughness = value;
            context.paint();
        },
        ior: function ior(value) {
            material.ior = value;
            context.paint();
        }
    };
}
function Demo() {
    var ref = react__rspack_import_3_default().useRef(null);
    var srv = ref.current;
    var _useFloat = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(2.2, srv === null || srv === void 0 ? void 0 : srv.specularExponent), 2), specularExponent = _useFloat[0], setSpecularExponent = _useFloat[1];
    var _useFloat1 = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(2, srv === null || srv === void 0 ? void 0 : srv.specularIntensity), 2), specularIntensity = _useFloat1[0], setSpecularIntensity = _useFloat1[1];
    var _useFloat2 = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(0.1, srv === null || srv === void 0 ? void 0 : srv.opacityMin), 2), opacityMin = _useFloat2[0], setOpacityMin = _useFloat2[1];
    var _useFloat3 = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(0.6, srv === null || srv === void 0 ? void 0 : srv.opacityMax), 2), opacityMax = _useFloat3[0], setOpacityMax = _useFloat3[1];
    var _useFloat4 = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(0.05, srv === null || srv === void 0 ? void 0 : srv.roughness), 2), roughness = _useFloat4[0], setRoughness = _useFloat4[1];
    var _useFloat5 = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(1.5, srv === null || srv === void 0 ? void 0 : srv.ior), 2), ior = _useFloat5[0], setIor = _useFloat5[1];
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState("specimen"), 2), shape = _React_useState[0], setShape = _React_useState[1];
    var handleShapeChange = function handleShapeChange(value) {
        var _ref_current;
        setShape(value);
        (_ref_current = ref.current) === null || _ref_current === void 0 ? void 0 : _ref_current.shape(value);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
            onReady: function onReady(scene, assets) {
                ref.current = init(scene, assets);
            },
            assets: {
                glb: {
                    specimen: _assets_mesh_specimen_glb__rspack_import_6,
                    suzanne: _assets_mesh_suzanne_glb__rspack_import_7
                },
                image: {
                    posX: _assets_cubemap_sky_contrast_posX_webp__rspack_import_8,
                    posY: _assets_cubemap_sky_contrast_posY_webp__rspack_import_9,
                    posZ: _assets_cubemap_sky_contrast_posZ_webp__rspack_import_10,
                    negX: _assets_cubemap_sky_contrast_negX_webp__rspack_import_11,
                    negY: _assets_cubemap_sky_contrast_negY_webp__rspack_import_12,
                    negZ: _assets_cubemap_sky_contrast_negZ_webp__rspack_import_13
                }
            },
            controller: {
                inertiaOrbit: 1000
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewOptions, {
                    value: shape,
                    onChange: handleShapeChange,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "specimen"
                        }, "specimen", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 183,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "suzanne"
                        }, "suzanne", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 184,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "sphere"
                        }, "sphere", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 185,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "cube"
                        }, "cube", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 186,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                    lineNumber: 182,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewPanel, {
                    display: "flex",
                    "flex-wrap": "wrap",
                    justifyContent: "space-around",
                    alignItems: "center",
                    gap: "S",
                    width: "600px",
                    maxWidth: "600px",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "specularExponent",
                            value: specularExponent,
                            onChange: setSpecularExponent
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 197,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "specularIntensity",
                            value: specularIntensity,
                            onChange: setSpecularIntensity
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 202,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                    lineNumber: 188,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewPanel, {
                    display: "flex",
                    "flex-wrap": "wrap",
                    justifyContent: "space-around",
                    alignItems: "center",
                    gap: "S",
                    width: "600px",
                    maxWidth: "600px",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "color alpha",
                            value: opacityMin,
                            onChange: setOpacityMin
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 217,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "opacityMax",
                            value: opacityMax,
                            onChange: setOpacityMax
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 222,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                    lineNumber: 208,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewPanel, {
                    display: "flex",
                    "flex-wrap": "wrap",
                    justifyContent: "space-around",
                    alignItems: "center",
                    gap: "S",
                    width: "600px",
                    maxWidth: "600px",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "roughness",
                            value: roughness,
                            onChange: setRoughness
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 237,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "ior",
                            value: ior,
                            onChange: setIor
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                            lineNumber: 242,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
                    lineNumber: 228,
                    columnNumber: 5
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
            lineNumber: 160,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/_material.demo.tsx",
        lineNumber: 159,
        columnNumber: 3
    }, this);
}
// #begin activateMesh()
function activateMesh(meshes, shape) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.keys(meshes)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var key = _step.value;
            meshes[key].active = key === shape;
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
// #begin computeSize()
function computeSize(mesh) {
    var _mesh_computeBoundingBox = mesh.computeBoundingBox(), min = _mesh_computeBoundingBox.min, max = _mesh_computeBoundingBox.max;
    return Math.max(max.x - min.x, max.y - min.y, max.z - min.z);
}
// #end
// #begin fitSize()
/**
 * Scale the mesh to make its biggest dimension equal to `size`.
 */ function fitSize(mesh, size) {
    var scale = size / computeSize(mesh);
    mesh.transfo.setScale(scale, scale, scale);
} // #end


},
67080(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _material_demo__rspack_import_2 = __webpack_require__(77681);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst color: ArrayNumber4 = [0.4, 0.8, 1, 0.1];\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\tconst material = new TgdMaterialGlass({\n\t\tcolor,\n\t\tambientColor: skybox,\n\t\tlights: [\n\t\t\tnew TgdLight({\n\t\t\t\tcolor: [1, 0.9, 0.7, 1],\n\t\t\t\tdirection: [-1, -0.5, -1],\n\t\t\t}),\n\t\t],\n\t});\n\tconst specimen = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.specimen,\n\t\tmaterial,\n\t});\n\tconst suzanne = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzanne,\n\t\tmaterial,\n\t});\n\tconst sphere = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometrySphereIco({ subdivisions: 3 }),\n\t\tmaterial,\n\t});\n\tconst cube = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometryBox(),\n\t\tmaterial,\n\t});",
    "activateMesh()": "function activateMesh(meshes: Record<Shape, TgdPainterMesh>, shape: Shape) {\n\tfor (const key of Object.keys(meshes) as Shape[]) {\n\t\tmeshes[key].active = key === shape;\n\t}\n}",
    "computeSize()": "function computeSize(mesh: TgdPainterMesh): number {\n\tconst { min, max } = mesh.computeBoundingBox();\n\treturn Math.max(max.x - min.x, max.y - min.y, max.z - min.z);\n}",
    "fitSize()": "/**\n * Scale the mesh to make its biggest dimension equal to `size`.\n */\nfunction fitSize(mesh: TgdPainterMesh, size: number) {\n\tconst scale = size / computeSize(mesh);\n\tmesh.transfo.setScale(scale, scale, scale);\n}"
};
var FULL = "import {\n\ttype ArrayNumber4,\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\ttgdCalcRandom3,\n\twebglPresetDepth,\n\tTgdTextureCube,\n\tTgdPainterLogic,\n\tTgdPainterSkybox,\n\tTgdMaterialGlass,\n\tTgdColor,\n\tTgdLight,\n\tTgdPainterMesh,\n\tTgdGeometrySphereIco,\n\tTgdGeometryBox,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport React from \"react\";\nimport { useFloat } from \"@/utils/hooks/float\";\nimport { ViewInputNumber, ViewOptions, ViewPanel } from \"@tolokoban/ui\";\n\nimport SpecimenURL from \"@/assets/mesh/specimen.glb\";\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\";\nimport PosX from \"@/assets/cubemap/sky/contrast/posX.webp\";\nimport PosY from \"@/assets/cubemap/sky/contrast/posY.webp\";\nimport PosZ from \"@/assets/cubemap/sky/contrast/posZ.webp\";\nimport NegX from \"@/assets/cubemap/sky/contrast/negX.webp\";\nimport NegY from \"@/assets/cubemap/sky/contrast/negY.webp\";\nimport NegZ from \"@/assets/cubemap/sky/contrast/negZ.webp\";\n\ntype Shape = \"specimen\" | \"suzanne\" | \"sphere\" | \"cube\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.fitSpaceAtTarget(13, 1.1);\n\tconst color: ArrayNumber4 = [0.4, 0.8, 1, 0.1];\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\tconst material = new TgdMaterialGlass({\n\t\tcolor,\n\t\tambientColor: skybox,\n\t\tlights: [\n\t\t\tnew TgdLight({\n\t\t\t\tcolor: [1, 0.9, 0.7, 1],\n\t\t\t\tdirection: [-1, -0.5, -1],\n\t\t\t}),\n\t\t],\n\t});\n\tconst specimen = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.specimen,\n\t\tmaterial,\n\t});\n\tconst suzanne = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzanne,\n\t\tmaterial,\n\t});\n\tconst sphere = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometrySphereIco({ subdivisions: 3 }),\n\t\tmaterial,\n\t});\n\tconst cube = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometryBox(),\n\t\tmaterial,\n\t});\n\tconst meshes: Record<Shape, TgdPainterMesh> = {\n\t\tspecimen,\n\t\tsuzanne,\n\t\tsphere,\n\t\tcube,\n\t};\n\tconst size = computeSize(specimen);\n\tfitSize(suzanne, size);\n\tfitSize(sphere, size);\n\tfitSize(cube, size);\n\tactivateMesh(meshes, \"specimen\");\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.2, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [specimen, suzanne, sphere, cube],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tfor (const mesh of Object.values(meshes)) {\n\t\t\t\tmesh.transfo.setEulerRotation(0, Math.sin(time) * 20, 0);\n\t\t\t}\n\t\t\tconst color = TgdColor.fromHSL(time * 0.1, 0.7, 0.1);\n\t\t\tclear.red = color.R;\n\t\t\tclear.green = color.G;\n\t\t\tclear.blue = color.B;\n\t\t}),\n\t);\n\tcontext.play();\n\treturn {\n\t\tshape(value: Shape) {\n\t\t\tactivateMesh(meshes, value);\n\t\t\tcontext.paint();\n\t\t},\n\t\tspecularExponent(value: number) {\n\t\t\tmaterial.specularExponent = value;\n\t\t\tcontext.paint();\n\t\t},\n\t\tspecularIntensity(value: number) {\n\t\t\tmaterial.specularIntensity = value;\n\t\t\tcontext.paint();\n\t\t},\n\t\topacityMin(value: number) {\n\t\t\tmaterial.color.w = value;\n\t\t\tcontext.paint();\n\t\t},\n\t\topacityMax(value: number) {\n\t\t\tmaterial.opacityMax = value;\n\t\t\tcontext.paint();\n\t\t},\n\t\troughness(value: number) {\n\t\t\tmaterial.roughness = value;\n\t\t\tcontext.paint();\n\t\t},\n\t\tior(value: number) {\n\t\t\tmaterial.ior = value;\n\t\t\tcontext.paint();\n\t\t},\n\t};\n}\n\nexport default function Demo() {\n\tconst ref = React.useRef<ReturnType<typeof init> | null>(null);\n\tconst srv = ref.current;\n\tconst [specularExponent, setSpecularExponent] = useFloat(\n\t\t2.2,\n\t\tsrv?.specularExponent,\n\t);\n\tconst [specularIntensity, setSpecularIntensity] = useFloat(\n\t\t2,\n\t\tsrv?.specularIntensity,\n\t);\n\tconst [opacityMin, setOpacityMin] = useFloat(0.1, srv?.opacityMin);\n\tconst [opacityMax, setOpacityMax] = useFloat(0.6, srv?.opacityMax);\n\tconst [roughness, setRoughness] = useFloat(0.05, srv?.roughness);\n\tconst [ior, setIor] = useFloat(1.5, srv?.ior);\n\tconst [shape, setShape] = React.useState<Shape>(\"specimen\");\n\tconst handleShapeChange = (value: Shape) => {\n\t\tsetShape(value);\n\t\tref.current?.shape(value);\n\t};\n\treturn (\n\t\t<div>\n\t\t\t<View\n\t\t\t\tonReady={(scene: TgdContext, assets: Assets) => {\n\t\t\t\t\tref.current = init(scene, assets);\n\t\t\t\t}}\n\t\t\t\tassets={{\n\t\t\t\t\tglb: {\n\t\t\t\t\t\tspecimen: SpecimenURL,\n\t\t\t\t\t\tsuzanne: SuzanneURL,\n\t\t\t\t\t},\n\t\t\t\t\timage: {\n\t\t\t\t\t\tposX: PosX,\n\t\t\t\t\t\tposY: PosY,\n\t\t\t\t\t\tposZ: PosZ,\n\t\t\t\t\t\tnegX: NegX,\n\t\t\t\t\t\tnegY: NegY,\n\t\t\t\t\t\tnegZ: NegZ,\n\t\t\t\t\t},\n\t\t\t\t}}\n\t\t\t\tcontroller={{\n\t\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\t}}\n\t\t\t>\n\t\t\t\t<ViewOptions value={shape} onChange={handleShapeChange}>\n\t\t\t\t\t<div key=\"specimen\">specimen</div>\n\t\t\t\t\t<div key=\"suzanne\">suzanne</div>\n\t\t\t\t\t<div key=\"sphere\">sphere</div>\n\t\t\t\t\t<div key=\"cube\">cube</div>\n\t\t\t\t</ViewOptions>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tflex-wrap=\"wrap\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t\tgap=\"S\"\n\t\t\t\t\twidth=\"600px\"\n\t\t\t\t\tmaxWidth=\"600px\"\n\t\t\t\t>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"specularExponent\"\n\t\t\t\t\t\tvalue={specularExponent}\n\t\t\t\t\t\tonChange={setSpecularExponent}\n\t\t\t\t\t/>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"specularIntensity\"\n\t\t\t\t\t\tvalue={specularIntensity}\n\t\t\t\t\t\tonChange={setSpecularIntensity}\n\t\t\t\t\t/>\n\t\t\t\t</ViewPanel>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tflex-wrap=\"wrap\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t\tgap=\"S\"\n\t\t\t\t\twidth=\"600px\"\n\t\t\t\t\tmaxWidth=\"600px\"\n\t\t\t\t>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"color alpha\"\n\t\t\t\t\t\tvalue={opacityMin}\n\t\t\t\t\t\tonChange={setOpacityMin}\n\t\t\t\t\t/>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"opacityMax\"\n\t\t\t\t\t\tvalue={opacityMax}\n\t\t\t\t\t\tonChange={setOpacityMax}\n\t\t\t\t\t/>\n\t\t\t\t</ViewPanel>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tflex-wrap=\"wrap\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t\tgap=\"S\"\n\t\t\t\t\twidth=\"600px\"\n\t\t\t\t\tmaxWidth=\"600px\"\n\t\t\t\t>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"roughness\"\n\t\t\t\t\t\tvalue={roughness}\n\t\t\t\t\t\tonChange={setRoughness}\n\t\t\t\t\t/>\n\t\t\t\t\t<ViewInputNumber label=\"ior\" value={ior} onChange={setIor} />\n\t\t\t\t</ViewPanel>\n\t\t\t</View>\n\t\t</div>\n\t);\n}\n\nfunction activateMesh(meshes: Record<Shape, TgdPainterMesh>, shape: Shape) {\n\tfor (const key of Object.keys(meshes) as Shape[]) {\n\t\tmeshes[key].active = key === shape;\n\t}\n}\n\nfunction computeSize(mesh: TgdPainterMesh): number {\n\tconst { min, max } = mesh.computeBoundingBox();\n\treturn Math.max(max.x - min.x, max.y - min.y, max.z - min.z);\n}\n\n/**\n * Scale the mesh to make its biggest dimension equal to `size`.\n */\nfunction fitSize(mesh: TgdPainterMesh, size: number) {\n\tconst scale = size / computeSize(mesh);\n\tmesh.transfo.setScale(scale, scale, scale);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/_material/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
56287(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _material__rspack_import_1 = __webpack_require__(67080);
/* import */ var _gltf__rspack_import_2 = __webpack_require__(90132);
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
        p: "p",
        strong: "strong",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Glass material"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The glass material is rendered in a single pass, with a premultiplied alpha blending."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "Fresnel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 8,
                                columnNumber: 3
                            }, this),
                            ": the glass reflects about 4% of the environment when you look at it straight on (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "ior = 1.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 8,
                                columnNumber: 96
                            }, this),
                            "), and almost everything at grazing angles."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 8,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "Reflections"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 9,
                                columnNumber: 3
                            }, this),
                            " of ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "ambientColor"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 9,
                                columnNumber: 22
                            }, this),
                            " (usually the skybox) and of the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "lights"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 9,
                                columnNumber: 69
                            }, this),
                            " are not tinted by ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "color"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 9,
                                columnNumber: 96
                            }, this),
                            ", and don't hide what is behind the glass."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 9,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "Thickness"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 10,
                                columnNumber: 3
                            }, this),
                            ": the tint opacity grows from the alpha of ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "color"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 10,
                                columnNumber: 59
                            }, this),
                            " (facing the camera) up to ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "opacityMax"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 10,
                                columnNumber: 93
                            }, this),
                            " near the silhouette."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 10,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "Roughness"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 11,
                                columnNumber: 3
                            }, this),
                            ": blurs the reflections (frosted glass) and widens the highlights of the lights."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 11,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The depth is tested but not written, so paint the glass after the opaque objects."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "From a glTF file"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 17,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterMeshGltf"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    " uses a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdMaterialGlass"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 19,
                        columnNumber: 29
                    }, this),
                    " by default when the glTF material has the\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_transmission",
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                            children: "KHR_materials_transmission"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                            lineNumber: 20,
                            columnNumber: 2
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 20,
                        columnNumber: 1
                    }, this),
                    "\nextension with a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "transmissionFactor"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 21,
                        columnNumber: 18
                    }, this),
                    " greater than 0. Blender exports it when the\n\"Transmission Weight\" of the Principled BSDF is not 0."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 19,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "color"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 24,
                                columnNumber: 3
                            }, this),
                            " is the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "baseColorFactor"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 24,
                                columnNumber: 18
                            }, this),
                            " (or the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "baseColorTexture"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 24,
                                columnNumber: 44
                            }, this),
                            ", multiplied by ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "baseColorFactor"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 24,
                                columnNumber: 78
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 24,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The alpha of ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "color"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 25,
                                columnNumber: 16
                            }, this),
                            " (the minimal opacity of the tint) is ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "1 - 0.9 * transmissionFactor"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 25,
                                columnNumber: 61
                            }, this),
                            ", so 0.1 for a full transmission."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 25,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "ior"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 26,
                                columnNumber: 3
                            }, this),
                            " comes from the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "KHR_materials_ior"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 26,
                                columnNumber: 24
                            }, this),
                            " extension (default 1.5)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 26,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "roughness"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 27,
                                columnNumber: 3
                            }, this),
                            " is the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "roughnessFactor"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 27,
                                columnNumber: 22
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 27,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "normalMap"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 28,
                                columnNumber: 3
                            }, this),
                            " is the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "normalTexture"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 28,
                                columnNumber: 22
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 28,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "ambientColor"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 29,
                                columnNumber: 3
                            }, this),
                            " is the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "skybox"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                                lineNumber: 29,
                                columnNumber: 25
                            }, this),
                            " option of the painter."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 29,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 24,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "There is no light, so you only get the reflections of the environment.\nTo add lights, pass your own ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "material"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 32,
                        columnNumber: 30
                    }, this),
                    " function: it receives the\ndescription of the glTF material, with a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "transmission"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                        lineNumber: 33,
                        columnNumber: 42
                    }, this),
                    " attribute for glass."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 31,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_gltf__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 35,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 37,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                    lineNumber: 39,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
                lineNumber: 39,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/glass/page.mdx"
    }, this) : _createMdxContent(props);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9nbGFzc19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC1iYTJjYjYuYzY3M2QwY2MwYzA3OGQ4Ni5qcyIsInNvdXJjZXMiOlsiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsYXNzL19nbHRmL2dsdGYuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvZ2xhc3MvX2dsdGYvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsYXNzL19tYXRlcmlhbC9fbWF0ZXJpYWwuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvZ2xhc3MvX21hdGVyaWFsL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9nbGFzcy9wYWdlLm1keCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2hHbHRmLFxuXHRUZ2RQYWludGVyU2t5Ym94LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmVDdWJlLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgU3V6YW5uZUdsYXNzVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUtZ2xhc3MuZ2xiXCI7XG5pbXBvcnQgUG9zWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWC53ZWJwXCI7XG5pbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXCI7XG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXCI7XG5pbXBvcnQgTmVnWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWC53ZWJwXCI7XG5pbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXCI7XG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLjUsIDIuNSk7XG5cdC8vICNiZWdpbiBJbml0aWFsaXppbmcgV2ViR0xcblx0Y29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcblx0XHRpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxuXHRcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXG5cdFx0aW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UucG9zWixcblx0XHRpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxuXHRcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXG5cdFx0aW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UubmVnWixcblx0fSk7XG5cdC8vIFRoZSBnbFRGIG1hdGVyaWFsIHVzZXMgS0hSX21hdGVyaWFsc190cmFuc21pc3Npb24sXG5cdC8vIHNvIHRoZSBkZWZhdWx0IG1hdGVyaWFsIGlzIGEgVGdkTWF0ZXJpYWxHbGFzcy5cblx0Y29uc3Qgc3V6YW5uZSA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xuXHRcdGFzc2V0OiBhc3NldHMuZ2xiLnN1emFubmUsXG5cdFx0c2t5Ym94LFxuXHR9KTtcblx0Ly8gI2VuZFxuXHRjb250ZXh0LmFkZChcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgZGVwdGg6IDEgfSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xuXHRcdFx0Y2FtZXJhOiBjb250ZXh0LmNhbWVyYSxcblx0XHRcdHRleHR1cmU6IHNreWJveCxcblx0XHR9KSxcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRjaGlsZHJlbjogW3N1emFubmVdLFxuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBhaW50KCk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0Z2xiOiB7IHN1emFubmU6IFN1emFubmVHbGFzc1VSTCB9LFxuXHRcdFx0XHRpbWFnZToge1xuXHRcdFx0XHRcdHBvc1g6IFBvc1gsXG5cdFx0XHRcdFx0cG9zWTogUG9zWSxcblx0XHRcdFx0XHRwb3NaOiBQb3NaLFxuXHRcdFx0XHRcdG5lZ1g6IE5lZ1gsXG5cdFx0XHRcdFx0bmVnWTogTmVnWSxcblx0XHRcdFx0XHRuZWdaOiBOZWdaLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHRcdG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19XG5cdFx0XHRjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuXHRcdFx0Z2l6bW9cblx0XHQvPlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vZ2x0Zi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuXFx0XFx0aW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcXG5cXHRcXHRpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5wb3NZLFxcblxcdFxcdGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXFxuXFx0XFx0aW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcXG5cXHRcXHRpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5uZWdZLFxcblxcdFxcdGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXFxuXFx0fSk7XFxuXFx0Ly8gVGhlIGdsVEYgbWF0ZXJpYWwgdXNlcyBLSFJfbWF0ZXJpYWxzX3RyYW5zbWlzc2lvbixcXG5cXHQvLyBzbyB0aGUgZGVmYXVsdCBtYXRlcmlhbCBpcyBhIFRnZE1hdGVyaWFsR2xhc3MuXFxuXFx0Y29uc3Qgc3V6YW5uZSA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLnN1emFubmUsXFxuXFx0XFx0c2t5Ym94LFxcblxcdH0pO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU2t5Ym94LFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUZXh0dXJlQ3ViZSxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgU3V6YW5uZUdsYXNzVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS1nbGFzcy5nbGJcXFwiO1xcbmltcG9ydCBQb3NYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1gud2VicFxcXCI7XFxuaW1wb3J0IFBvc1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NaLndlYnBcXFwiO1xcbmltcG9ydCBOZWdYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1gud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdaLndlYnBcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuNSwgMi41KTtcXG5cXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcblxcdFxcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXFxuXFx0XFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG5cXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcblxcdFxcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXFxuXFx0XFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG5cXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcblxcdH0pO1xcblxcdC8vIFRoZSBnbFRGIG1hdGVyaWFsIHVzZXMgS0hSX21hdGVyaWFsc190cmFuc21pc3Npb24sXFxuXFx0Ly8gc28gdGhlIGRlZmF1bHQgbWF0ZXJpYWwgaXMgYSBUZ2RNYXRlcmlhbEdsYXNzLlxcblxcdGNvbnN0IHN1emFubmUgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldDogYXNzZXRzLmdsYi5zdXphbm5lLFxcblxcdFxcdHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xcblxcdFxcdFxcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXFxuXFx0XFx0XFx0dGV4dHVyZTogc2t5Ym94LFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtzdXphbm5lXSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRnbGI6IHsgc3V6YW5uZTogU3V6YW5uZUdsYXNzVVJMIH0sXFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRwb3NYOiBQb3NYLFxcblxcdFxcdFxcdFxcdFxcdHBvc1k6IFBvc1ksXFxuXFx0XFx0XFx0XFx0XFx0cG9zWjogUG9zWixcXG5cXHRcXHRcXHRcXHRcXHRuZWdYOiBOZWdYLFxcblxcdFxcdFxcdFxcdFxcdG5lZ1k6IE5lZ1ksXFxuXFx0XFx0XFx0XFx0XFx0bmVnWjogTmVnWixcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0b3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX1cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaEdsdGYsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0dGdkQ2FsY1JhbmRvbTMsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG5cdFRnZFRleHR1cmVDdWJlLFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJTa3lib3gsXG5cdFRnZE1hdGVyaWFsR2xhc3MsXG5cdFRnZENvbG9yLFxuXHRUZ2RMaWdodCxcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZEdlb21ldHJ5U3BoZXJlSWNvLFxuXHRUZ2RHZW9tZXRyeUJveCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IHVzZUZsb2F0IH0gZnJvbSBcIkAvdXRpbHMvaG9va3MvZmxvYXRcIjtcbmltcG9ydCB7IFZpZXdJbnB1dE51bWJlciwgVmlld09wdGlvbnMsIFZpZXdQYW5lbCB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCI7XG5cbmltcG9ydCBTcGVjaW1lblVSTCBmcm9tIFwiQC9hc3NldHMvbWVzaC9zcGVjaW1lbi5nbGJcIjtcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXCI7XG5pbXBvcnQgUG9zWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWC53ZWJwXCI7XG5pbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXCI7XG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXCI7XG5pbXBvcnQgTmVnWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWC53ZWJwXCI7XG5pbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXCI7XG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXCI7XG5cbnR5cGUgU2hhcGUgPSBcInNwZWNpbWVuXCIgfCBcInN1emFubmVcIiB8IFwic3BoZXJlXCIgfCBcImN1YmVcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEzLCAxLjEpO1xuXHQvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG5cdGNvbnN0IGNvbG9yOiBBcnJheU51bWJlcjQgPSBbMC40LCAwLjgsIDEsIDAuMV07XG5cdGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XG5cdFx0aW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcblx0XHRpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5wb3NZLFxuXHRcdGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXG5cdFx0aW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcblx0XHRpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5uZWdZLFxuXHRcdGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXG5cdH0pO1xuXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsYXNzKHtcblx0XHRjb2xvcixcblx0XHRhbWJpZW50Q29sb3I6IHNreWJveCxcblx0XHRsaWdodHM6IFtcblx0XHRcdG5ldyBUZ2RMaWdodCh7XG5cdFx0XHRcdGNvbG9yOiBbMSwgMC45LCAwLjcsIDFdLFxuXHRcdFx0XHRkaXJlY3Rpb246IFstMSwgLTAuNSwgLTFdLFxuXHRcdFx0fSksXG5cdFx0XSxcblx0fSk7XG5cdGNvbnN0IHNwZWNpbWVuID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XG5cdFx0YXNzZXQ6IGFzc2V0cy5nbGIuc3BlY2ltZW4sXG5cdFx0bWF0ZXJpYWwsXG5cdH0pO1xuXHRjb25zdCBzdXphbm5lID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XG5cdFx0YXNzZXQ6IGFzc2V0cy5nbGIuc3V6YW5uZSxcblx0XHRtYXRlcmlhbCxcblx0fSk7XG5cdGNvbnN0IHNwaGVyZSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG5cdFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHN1YmRpdmlzaW9uczogMyB9KSxcblx0XHRtYXRlcmlhbCxcblx0fSk7XG5cdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xuXHRcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcblx0XHRtYXRlcmlhbCxcblx0fSk7XG5cdC8vICNlbmRcblx0Y29uc3QgbWVzaGVzOiBSZWNvcmQ8U2hhcGUsIFRnZFBhaW50ZXJNZXNoPiA9IHtcblx0XHRzcGVjaW1lbixcblx0XHRzdXphbm5lLFxuXHRcdHNwaGVyZSxcblx0XHRjdWJlLFxuXHR9O1xuXHRjb25zdCBzaXplID0gY29tcHV0ZVNpemUoc3BlY2ltZW4pO1xuXHRmaXRTaXplKHN1emFubmUsIHNpemUpO1xuXHRmaXRTaXplKHNwaGVyZSwgc2l6ZSk7XG5cdGZpdFNpemUoY3ViZSwgc2l6ZSk7XG5cdGFjdGl2YXRlTWVzaChtZXNoZXMsIFwic3BlY2ltZW5cIik7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLjEsIDAuMiwgMC4zLCAxXSxcblx0XHRkZXB0aDogMSxcblx0fSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdGNsZWFyLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGNoaWxkcmVuOiBbc3BlY2ltZW4sIHN1emFubmUsIHNwaGVyZSwgY3ViZV0sXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xuXHRcdFx0Zm9yIChjb25zdCBtZXNoIG9mIE9iamVjdC52YWx1ZXMobWVzaGVzKSkge1xuXHRcdFx0XHRtZXNoLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCBNYXRoLnNpbih0aW1lKSAqIDIwLCAwKTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGNvbG9yID0gVGdkQ29sb3IuZnJvbUhTTCh0aW1lICogMC4xLCAwLjcsIDAuMSk7XG5cdFx0XHRjbGVhci5yZWQgPSBjb2xvci5SO1xuXHRcdFx0Y2xlYXIuZ3JlZW4gPSBjb2xvci5HO1xuXHRcdFx0Y2xlYXIuYmx1ZSA9IGNvbG9yLkI7XG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGxheSgpO1xuXHRyZXR1cm4ge1xuXHRcdHNoYXBlKHZhbHVlOiBTaGFwZSkge1xuXHRcdFx0YWN0aXZhdGVNZXNoKG1lc2hlcywgdmFsdWUpO1xuXHRcdFx0Y29udGV4dC5wYWludCgpO1xuXHRcdH0sXG5cdFx0c3BlY3VsYXJFeHBvbmVudCh2YWx1ZTogbnVtYmVyKSB7XG5cdFx0XHRtYXRlcmlhbC5zcGVjdWxhckV4cG9uZW50ID0gdmFsdWU7XG5cdFx0XHRjb250ZXh0LnBhaW50KCk7XG5cdFx0fSxcblx0XHRzcGVjdWxhckludGVuc2l0eSh2YWx1ZTogbnVtYmVyKSB7XG5cdFx0XHRtYXRlcmlhbC5zcGVjdWxhckludGVuc2l0eSA9IHZhbHVlO1xuXHRcdFx0Y29udGV4dC5wYWludCgpO1xuXHRcdH0sXG5cdFx0b3BhY2l0eU1pbih2YWx1ZTogbnVtYmVyKSB7XG5cdFx0XHRtYXRlcmlhbC5jb2xvci53ID0gdmFsdWU7XG5cdFx0XHRjb250ZXh0LnBhaW50KCk7XG5cdFx0fSxcblx0XHRvcGFjaXR5TWF4KHZhbHVlOiBudW1iZXIpIHtcblx0XHRcdG1hdGVyaWFsLm9wYWNpdHlNYXggPSB2YWx1ZTtcblx0XHRcdGNvbnRleHQucGFpbnQoKTtcblx0XHR9LFxuXHRcdHJvdWdobmVzcyh2YWx1ZTogbnVtYmVyKSB7XG5cdFx0XHRtYXRlcmlhbC5yb3VnaG5lc3MgPSB2YWx1ZTtcblx0XHRcdGNvbnRleHQucGFpbnQoKTtcblx0XHR9LFxuXHRcdGlvcih2YWx1ZTogbnVtYmVyKSB7XG5cdFx0XHRtYXRlcmlhbC5pb3IgPSB2YWx1ZTtcblx0XHRcdGNvbnRleHQucGFpbnQoKTtcblx0XHR9LFxuXHR9O1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8UmV0dXJuVHlwZTx0eXBlb2YgaW5pdD4gfCBudWxsPihudWxsKTtcblx0Y29uc3Qgc3J2ID0gcmVmLmN1cnJlbnQ7XG5cdGNvbnN0IFtzcGVjdWxhckV4cG9uZW50LCBzZXRTcGVjdWxhckV4cG9uZW50XSA9IHVzZUZsb2F0KFxuXHRcdDIuMixcblx0XHRzcnY/LnNwZWN1bGFyRXhwb25lbnQsXG5cdCk7XG5cdGNvbnN0IFtzcGVjdWxhckludGVuc2l0eSwgc2V0U3BlY3VsYXJJbnRlbnNpdHldID0gdXNlRmxvYXQoXG5cdFx0Mixcblx0XHRzcnY/LnNwZWN1bGFySW50ZW5zaXR5LFxuXHQpO1xuXHRjb25zdCBbb3BhY2l0eU1pbiwgc2V0T3BhY2l0eU1pbl0gPSB1c2VGbG9hdCgwLjEsIHNydj8ub3BhY2l0eU1pbik7XG5cdGNvbnN0IFtvcGFjaXR5TWF4LCBzZXRPcGFjaXR5TWF4XSA9IHVzZUZsb2F0KDAuNiwgc3J2Py5vcGFjaXR5TWF4KTtcblx0Y29uc3QgW3JvdWdobmVzcywgc2V0Um91Z2huZXNzXSA9IHVzZUZsb2F0KDAuMDUsIHNydj8ucm91Z2huZXNzKTtcblx0Y29uc3QgW2lvciwgc2V0SW9yXSA9IHVzZUZsb2F0KDEuNSwgc3J2Py5pb3IpO1xuXHRjb25zdCBbc2hhcGUsIHNldFNoYXBlXSA9IFJlYWN0LnVzZVN0YXRlPFNoYXBlPihcInNwZWNpbWVuXCIpO1xuXHRjb25zdCBoYW5kbGVTaGFwZUNoYW5nZSA9ICh2YWx1ZTogU2hhcGUpID0+IHtcblx0XHRzZXRTaGFwZSh2YWx1ZSk7XG5cdFx0cmVmLmN1cnJlbnQ/LnNoYXBlKHZhbHVlKTtcblx0fTtcblx0cmV0dXJuIChcblx0XHQ8ZGl2PlxuXHRcdFx0PFZpZXdcblx0XHRcdFx0b25SZWFkeT17KHNjZW5lOiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xuXHRcdFx0XHRcdHJlZi5jdXJyZW50ID0gaW5pdChzY2VuZSwgYXNzZXRzKTtcblx0XHRcdFx0fX1cblx0XHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdFx0Z2xiOiB7XG5cdFx0XHRcdFx0XHRzcGVjaW1lbjogU3BlY2ltZW5VUkwsXG5cdFx0XHRcdFx0XHRzdXphbm5lOiBTdXphbm5lVVJMLFxuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0aW1hZ2U6IHtcblx0XHRcdFx0XHRcdHBvc1g6IFBvc1gsXG5cdFx0XHRcdFx0XHRwb3NZOiBQb3NZLFxuXHRcdFx0XHRcdFx0cG9zWjogUG9zWixcblx0XHRcdFx0XHRcdG5lZ1g6IE5lZ1gsXG5cdFx0XHRcdFx0XHRuZWdZOiBOZWdZLFxuXHRcdFx0XHRcdFx0bmVnWjogTmVnWixcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHR9fVxuXHRcdFx0XHRjb250cm9sbGVyPXt7XG5cdFx0XHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdFx0XHR9fVxuXHRcdFx0PlxuXHRcdFx0XHQ8Vmlld09wdGlvbnMgdmFsdWU9e3NoYXBlfSBvbkNoYW5nZT17aGFuZGxlU2hhcGVDaGFuZ2V9PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwic3BlY2ltZW5cIj5zcGVjaW1lbjwvZGl2PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwic3V6YW5uZVwiPnN1emFubmU8L2Rpdj5cblx0XHRcdFx0XHQ8ZGl2IGtleT1cInNwaGVyZVwiPnNwaGVyZTwvZGl2PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwiY3ViZVwiPmN1YmU8L2Rpdj5cblx0XHRcdFx0PC9WaWV3T3B0aW9ucz5cblx0XHRcdFx0PFZpZXdQYW5lbFxuXHRcdFx0XHRcdGRpc3BsYXk9XCJmbGV4XCJcblx0XHRcdFx0XHRmbGV4LXdyYXA9XCJ3cmFwXCJcblx0XHRcdFx0XHRqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiXG5cdFx0XHRcdFx0YWxpZ25JdGVtcz1cImNlbnRlclwiXG5cdFx0XHRcdFx0Z2FwPVwiU1wiXG5cdFx0XHRcdFx0d2lkdGg9XCI2MDBweFwiXG5cdFx0XHRcdFx0bWF4V2lkdGg9XCI2MDBweFwiXG5cdFx0XHRcdD5cblx0XHRcdFx0XHQ8Vmlld0lucHV0TnVtYmVyXG5cdFx0XHRcdFx0XHRsYWJlbD1cInNwZWN1bGFyRXhwb25lbnRcIlxuXHRcdFx0XHRcdFx0dmFsdWU9e3NwZWN1bGFyRXhwb25lbnR9XG5cdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0U3BlY3VsYXJFeHBvbmVudH1cblx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdDxWaWV3SW5wdXROdW1iZXJcblx0XHRcdFx0XHRcdGxhYmVsPVwic3BlY3VsYXJJbnRlbnNpdHlcIlxuXHRcdFx0XHRcdFx0dmFsdWU9e3NwZWN1bGFySW50ZW5zaXR5fVxuXHRcdFx0XHRcdFx0b25DaGFuZ2U9e3NldFNwZWN1bGFySW50ZW5zaXR5fVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0XHQ8Vmlld1BhbmVsXG5cdFx0XHRcdFx0ZGlzcGxheT1cImZsZXhcIlxuXHRcdFx0XHRcdGZsZXgtd3JhcD1cIndyYXBcIlxuXHRcdFx0XHRcdGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCJcblx0XHRcdFx0XHRhbGlnbkl0ZW1zPVwiY2VudGVyXCJcblx0XHRcdFx0XHRnYXA9XCJTXCJcblx0XHRcdFx0XHR3aWR0aD1cIjYwMHB4XCJcblx0XHRcdFx0XHRtYXhXaWR0aD1cIjYwMHB4XCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxWaWV3SW5wdXROdW1iZXJcblx0XHRcdFx0XHRcdGxhYmVsPVwiY29sb3IgYWxwaGFcIlxuXHRcdFx0XHRcdFx0dmFsdWU9e29wYWNpdHlNaW59XG5cdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0T3BhY2l0eU1pbn1cblx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdDxWaWV3SW5wdXROdW1iZXJcblx0XHRcdFx0XHRcdGxhYmVsPVwib3BhY2l0eU1heFwiXG5cdFx0XHRcdFx0XHR2YWx1ZT17b3BhY2l0eU1heH1cblx0XHRcdFx0XHRcdG9uQ2hhbmdlPXtzZXRPcGFjaXR5TWF4fVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0XHQ8Vmlld1BhbmVsXG5cdFx0XHRcdFx0ZGlzcGxheT1cImZsZXhcIlxuXHRcdFx0XHRcdGZsZXgtd3JhcD1cIndyYXBcIlxuXHRcdFx0XHRcdGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCJcblx0XHRcdFx0XHRhbGlnbkl0ZW1zPVwiY2VudGVyXCJcblx0XHRcdFx0XHRnYXA9XCJTXCJcblx0XHRcdFx0XHR3aWR0aD1cIjYwMHB4XCJcblx0XHRcdFx0XHRtYXhXaWR0aD1cIjYwMHB4XCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxWaWV3SW5wdXROdW1iZXJcblx0XHRcdFx0XHRcdGxhYmVsPVwicm91Z2huZXNzXCJcblx0XHRcdFx0XHRcdHZhbHVlPXtyb3VnaG5lc3N9XG5cdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0Um91Z2huZXNzfVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0PFZpZXdJbnB1dE51bWJlciBsYWJlbD1cImlvclwiIHZhbHVlPXtpb3J9IG9uQ2hhbmdlPXtzZXRJb3J9IC8+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0PC9WaWV3PlxuXHRcdDwvZGl2PlxuXHQpO1xufVxuXG4vLyAjYmVnaW4gYWN0aXZhdGVNZXNoKClcbmZ1bmN0aW9uIGFjdGl2YXRlTWVzaChtZXNoZXM6IFJlY29yZDxTaGFwZSwgVGdkUGFpbnRlck1lc2g+LCBzaGFwZTogU2hhcGUpIHtcblx0Zm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMobWVzaGVzKSBhcyBTaGFwZVtdKSB7XG5cdFx0bWVzaGVzW2tleV0uYWN0aXZlID0ga2V5ID09PSBzaGFwZTtcblx0fVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gY29tcHV0ZVNpemUoKVxuZnVuY3Rpb24gY29tcHV0ZVNpemUobWVzaDogVGdkUGFpbnRlck1lc2gpOiBudW1iZXIge1xuXHRjb25zdCB7IG1pbiwgbWF4IH0gPSBtZXNoLmNvbXB1dGVCb3VuZGluZ0JveCgpO1xuXHRyZXR1cm4gTWF0aC5tYXgobWF4LnggLSBtaW4ueCwgbWF4LnkgLSBtaW4ueSwgbWF4LnogLSBtaW4ueik7XG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBmaXRTaXplKClcbi8qKlxuICogU2NhbGUgdGhlIG1lc2ggdG8gbWFrZSBpdHMgYmlnZ2VzdCBkaW1lbnNpb24gZXF1YWwgdG8gYHNpemVgLlxuICovXG5mdW5jdGlvbiBmaXRTaXplKG1lc2g6IFRnZFBhaW50ZXJNZXNoLCBzaXplOiBudW1iZXIpIHtcblx0Y29uc3Qgc2NhbGUgPSBzaXplIC8gY29tcHV0ZVNpemUobWVzaCk7XG5cdG1lc2gudHJhbnNmby5zZXRTY2FsZShzY2FsZSwgc2NhbGUsIHNjYWxlKTtcbn1cbi8vICNlbmRcbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL19tYXRlcmlhbC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnN0IGNvbG9yOiBBcnJheU51bWJlcjQgPSBbMC40LCAwLjgsIDEsIDAuMV07XFxuXFx0Y29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcXG5cXHRcXHRpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxcblxcdFxcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXFxuXFx0XFx0aW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UucG9zWixcXG5cXHRcXHRpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxcblxcdFxcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXFxuXFx0XFx0aW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UubmVnWixcXG5cXHR9KTtcXG5cXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsYXNzKHtcXG5cXHRcXHRjb2xvcixcXG5cXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHRcXHRsaWdodHM6IFtcXG5cXHRcXHRcXHRuZXcgVGdkTGlnaHQoe1xcblxcdFxcdFxcdFxcdGNvbG9yOiBbMSwgMC45LCAwLjcsIDFdLFxcblxcdFxcdFxcdFxcdGRpcmVjdGlvbjogWy0xLCAtMC41LCAtMV0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzcGVjaW1lbiA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLnNwZWNpbWVuLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnN0IHN1emFubmUgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldDogYXNzZXRzLmdsYi5zdXphbm5lLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnN0IHNwaGVyZSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHN1YmRpdmlzaW9uczogMyB9KSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcXG5cXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSk7XCIsXCJhY3RpdmF0ZU1lc2goKVwiOlwiZnVuY3Rpb24gYWN0aXZhdGVNZXNoKG1lc2hlczogUmVjb3JkPFNoYXBlLCBUZ2RQYWludGVyTWVzaD4sIHNoYXBlOiBTaGFwZSkge1xcblxcdGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKG1lc2hlcykgYXMgU2hhcGVbXSkge1xcblxcdFxcdG1lc2hlc1trZXldLmFjdGl2ZSA9IGtleSA9PT0gc2hhcGU7XFxuXFx0fVxcbn1cIixcImNvbXB1dGVTaXplKClcIjpcImZ1bmN0aW9uIGNvbXB1dGVTaXplKG1lc2g6IFRnZFBhaW50ZXJNZXNoKTogbnVtYmVyIHtcXG5cXHRjb25zdCB7IG1pbiwgbWF4IH0gPSBtZXNoLmNvbXB1dGVCb3VuZGluZ0JveCgpO1xcblxcdHJldHVybiBNYXRoLm1heChtYXgueCAtIG1pbi54LCBtYXgueSAtIG1pbi55LCBtYXgueiAtIG1pbi56KTtcXG59XCIsXCJmaXRTaXplKClcIjpcIi8qKlxcbiAqIFNjYWxlIHRoZSBtZXNoIHRvIG1ha2UgaXRzIGJpZ2dlc3QgZGltZW5zaW9uIGVxdWFsIHRvIGBzaXplYC5cXG4gKi9cXG5mdW5jdGlvbiBmaXRTaXplKG1lc2g6IFRnZFBhaW50ZXJNZXNoLCBzaXplOiBudW1iZXIpIHtcXG5cXHRjb25zdCBzY2FsZSA9IHNpemUgLyBjb21wdXRlU2l6ZShtZXNoKTtcXG5cXHRtZXNoLnRyYW5zZm8uc2V0U2NhbGUoc2NhbGUsIHNjYWxlLCBzY2FsZSk7XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0dGdkQ2FsY1JhbmRvbTMsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG5cXHRUZ2RUZXh0dXJlQ3ViZSxcXG5cXHRUZ2RQYWludGVyTG9naWMsXFxuXFx0VGdkUGFpbnRlclNreWJveCxcXG5cXHRUZ2RNYXRlcmlhbEdsYXNzLFxcblxcdFRnZENvbG9yLFxcblxcdFRnZExpZ2h0LFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZEdlb21ldHJ5U3BoZXJlSWNvLFxcblxcdFRnZEdlb21ldHJ5Qm94LFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiO1xcbmltcG9ydCB7IHVzZUZsb2F0IH0gZnJvbSBcXFwiQC91dGlscy9ob29rcy9mbG9hdFxcXCI7XFxuaW1wb3J0IHsgVmlld0lucHV0TnVtYmVyLCBWaWV3T3B0aW9ucywgVmlld1BhbmVsIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCI7XFxuXFxuaW1wb3J0IFNwZWNpbWVuVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3BlY2ltZW4uZ2xiXFxcIjtcXG5pbXBvcnQgU3V6YW5uZVVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXFxcIjtcXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcXFwiO1xcbmltcG9ydCBQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1kud2VicFxcXCI7XFxuaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcXFwiO1xcbmltcG9ydCBOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1kud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXFxcIjtcXG5cXG50eXBlIFNoYXBlID0gXFxcInNwZWNpbWVuXFxcIiB8IFxcXCJzdXphbm5lXFxcIiB8IFxcXCJzcGhlcmVcXFwiIHwgXFxcImN1YmVcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEzLCAxLjEpO1xcblxcdGNvbnN0IGNvbG9yOiBBcnJheU51bWJlcjQgPSBbMC40LCAwLjgsIDEsIDAuMV07XFxuXFx0Y29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcXG5cXHRcXHRpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxcblxcdFxcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXFxuXFx0XFx0aW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UucG9zWixcXG5cXHRcXHRpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxcblxcdFxcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXFxuXFx0XFx0aW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UubmVnWixcXG5cXHR9KTtcXG5cXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsYXNzKHtcXG5cXHRcXHRjb2xvcixcXG5cXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHRcXHRsaWdodHM6IFtcXG5cXHRcXHRcXHRuZXcgVGdkTGlnaHQoe1xcblxcdFxcdFxcdFxcdGNvbG9yOiBbMSwgMC45LCAwLjcsIDFdLFxcblxcdFxcdFxcdFxcdGRpcmVjdGlvbjogWy0xLCAtMC41LCAtMV0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzcGVjaW1lbiA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLnNwZWNpbWVuLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnN0IHN1emFubmUgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldDogYXNzZXRzLmdsYi5zdXphbm5lLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnN0IHNwaGVyZSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVNwaGVyZUljbyh7IHN1YmRpdmlzaW9uczogMyB9KSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcXG5cXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWVzaGVzOiBSZWNvcmQ8U2hhcGUsIFRnZFBhaW50ZXJNZXNoPiA9IHtcXG5cXHRcXHRzcGVjaW1lbixcXG5cXHRcXHRzdXphbm5lLFxcblxcdFxcdHNwaGVyZSxcXG5cXHRcXHRjdWJlLFxcblxcdH07XFxuXFx0Y29uc3Qgc2l6ZSA9IGNvbXB1dGVTaXplKHNwZWNpbWVuKTtcXG5cXHRmaXRTaXplKHN1emFubmUsIHNpemUpO1xcblxcdGZpdFNpemUoc3BoZXJlLCBzaXplKTtcXG5cXHRmaXRTaXplKGN1YmUsIHNpemUpO1xcblxcdGFjdGl2YXRlTWVzaChtZXNoZXMsIFxcXCJzcGVjaW1lblxcXCIpO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjEsIDAuMiwgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbc3BlY2ltZW4sIHN1emFubmUsIHNwaGVyZSwgY3ViZV0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xcblxcdFxcdFxcdGZvciAoY29uc3QgbWVzaCBvZiBPYmplY3QudmFsdWVzKG1lc2hlcykpIHtcXG5cXHRcXHRcXHRcXHRtZXNoLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCBNYXRoLnNpbih0aW1lKSAqIDIwLCAwKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0Y29uc3QgY29sb3IgPSBUZ2RDb2xvci5mcm9tSFNMKHRpbWUgKiAwLjEsIDAuNywgMC4xKTtcXG5cXHRcXHRcXHRjbGVhci5yZWQgPSBjb2xvci5SO1xcblxcdFxcdFxcdGNsZWFyLmdyZWVuID0gY29sb3IuRztcXG5cXHRcXHRcXHRjbGVhci5ibHVlID0gY29sb3IuQjtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1xcblxcdHJldHVybiB7XFxuXFx0XFx0c2hhcGUodmFsdWU6IFNoYXBlKSB7XFxuXFx0XFx0XFx0YWN0aXZhdGVNZXNoKG1lc2hlcywgdmFsdWUpO1xcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRcXHR9LFxcblxcdFxcdHNwZWN1bGFyRXhwb25lbnQodmFsdWU6IG51bWJlcikge1xcblxcdFxcdFxcdG1hdGVyaWFsLnNwZWN1bGFyRXhwb25lbnQgPSB2YWx1ZTtcXG5cXHRcXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0XFx0fSxcXG5cXHRcXHRzcGVjdWxhckludGVuc2l0eSh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0bWF0ZXJpYWwuc3BlY3VsYXJJbnRlbnNpdHkgPSB2YWx1ZTtcXG5cXHRcXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0XFx0fSxcXG5cXHRcXHRvcGFjaXR5TWluKHZhbHVlOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRtYXRlcmlhbC5jb2xvci53ID0gdmFsdWU7XFxuXFx0XFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdFxcdH0sXFxuXFx0XFx0b3BhY2l0eU1heCh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0bWF0ZXJpYWwub3BhY2l0eU1heCA9IHZhbHVlO1xcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRcXHR9LFxcblxcdFxcdHJvdWdobmVzcyh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0bWF0ZXJpYWwucm91Z2huZXNzID0gdmFsdWU7XFxuXFx0XFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdFxcdH0sXFxuXFx0XFx0aW9yKHZhbHVlOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRtYXRlcmlhbC5pb3IgPSB2YWx1ZTtcXG5cXHRcXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0XFx0fSxcXG5cXHR9O1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxSZXR1cm5UeXBlPHR5cGVvZiBpbml0PiB8IG51bGw+KG51bGwpO1xcblxcdGNvbnN0IHNydiA9IHJlZi5jdXJyZW50O1xcblxcdGNvbnN0IFtzcGVjdWxhckV4cG9uZW50LCBzZXRTcGVjdWxhckV4cG9uZW50XSA9IHVzZUZsb2F0KFxcblxcdFxcdDIuMixcXG5cXHRcXHRzcnY/LnNwZWN1bGFyRXhwb25lbnQsXFxuXFx0KTtcXG5cXHRjb25zdCBbc3BlY3VsYXJJbnRlbnNpdHksIHNldFNwZWN1bGFySW50ZW5zaXR5XSA9IHVzZUZsb2F0KFxcblxcdFxcdDIsXFxuXFx0XFx0c3J2Py5zcGVjdWxhckludGVuc2l0eSxcXG5cXHQpO1xcblxcdGNvbnN0IFtvcGFjaXR5TWluLCBzZXRPcGFjaXR5TWluXSA9IHVzZUZsb2F0KDAuMSwgc3J2Py5vcGFjaXR5TWluKTtcXG5cXHRjb25zdCBbb3BhY2l0eU1heCwgc2V0T3BhY2l0eU1heF0gPSB1c2VGbG9hdCgwLjYsIHNydj8ub3BhY2l0eU1heCk7XFxuXFx0Y29uc3QgW3JvdWdobmVzcywgc2V0Um91Z2huZXNzXSA9IHVzZUZsb2F0KDAuMDUsIHNydj8ucm91Z2huZXNzKTtcXG5cXHRjb25zdCBbaW9yLCBzZXRJb3JdID0gdXNlRmxvYXQoMS41LCBzcnY/Lmlvcik7XFxuXFx0Y29uc3QgW3NoYXBlLCBzZXRTaGFwZV0gPSBSZWFjdC51c2VTdGF0ZTxTaGFwZT4oXFxcInNwZWNpbWVuXFxcIik7XFxuXFx0Y29uc3QgaGFuZGxlU2hhcGVDaGFuZ2UgPSAodmFsdWU6IFNoYXBlKSA9PiB7XFxuXFx0XFx0c2V0U2hhcGUodmFsdWUpO1xcblxcdFxcdHJlZi5jdXJyZW50Py5zaGFwZSh2YWx1ZSk7XFxuXFx0fTtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxkaXY+XFxuXFx0XFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRcXHRvblJlYWR5PXsoc2NlbmU6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuXFx0XFx0XFx0XFx0XFx0cmVmLmN1cnJlbnQgPSBpbml0KHNjZW5lLCBhc3NldHMpO1xcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0XFx0Z2xiOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0c3BlY2ltZW46IFNwZWNpbWVuVVJMLFxcblxcdFxcdFxcdFxcdFxcdFxcdHN1emFubmU6IFN1emFubmVVUkwsXFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZToge1xcblxcdFxcdFxcdFxcdFxcdFxcdHBvc1g6IFBvc1gsXFxuXFx0XFx0XFx0XFx0XFx0XFx0cG9zWTogUG9zWSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRwb3NaOiBQb3NaLFxcblxcdFxcdFxcdFxcdFxcdFxcdG5lZ1g6IE5lZ1gsXFxuXFx0XFx0XFx0XFx0XFx0XFx0bmVnWTogTmVnWSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRuZWdaOiBOZWdaLFxcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdDxWaWV3T3B0aW9ucyB2YWx1ZT17c2hhcGV9IG9uQ2hhbmdlPXtoYW5kbGVTaGFwZUNoYW5nZX0+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcInNwZWNpbWVuXFxcIj5zcGVjaW1lbjwvZGl2PlxcblxcdFxcdFxcdFxcdFxcdDxkaXYga2V5PVxcXCJzdXphbm5lXFxcIj5zdXphbm5lPC9kaXY+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcInNwaGVyZVxcXCI+c3BoZXJlPC9kaXY+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcImN1YmVcXFwiPmN1YmU8L2Rpdj5cXG5cXHRcXHRcXHRcXHQ8L1ZpZXdPcHRpb25zPlxcblxcdFxcdFxcdFxcdDxWaWV3UGFuZWxcXG5cXHRcXHRcXHRcXHRcXHRkaXNwbGF5PVxcXCJmbGV4XFxcIlxcblxcdFxcdFxcdFxcdFxcdGZsZXgtd3JhcD1cXFwid3JhcFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIlxcblxcdFxcdFxcdFxcdFxcdGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCJcXG5cXHRcXHRcXHRcXHRcXHRnYXA9XFxcIlNcXFwiXFxuXFx0XFx0XFx0XFx0XFx0d2lkdGg9XFxcIjYwMHB4XFxcIlxcblxcdFxcdFxcdFxcdFxcdG1heFdpZHRoPVxcXCI2MDBweFxcXCJcXG5cXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdJbnB1dE51bWJlclxcblxcdFxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJzcGVjdWxhckV4cG9uZW50XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdHZhbHVlPXtzcGVjdWxhckV4cG9uZW50fVxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRTcGVjdWxhckV4cG9uZW50fVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdJbnB1dE51bWJlclxcblxcdFxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJzcGVjdWxhckludGVuc2l0eVxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHR2YWx1ZT17c3BlY3VsYXJJbnRlbnNpdHl9XFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DaGFuZ2U9e3NldFNwZWN1bGFySW50ZW5zaXR5fVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0PC9WaWV3UGFuZWw+XFxuXFx0XFx0XFx0XFx0PFZpZXdQYW5lbFxcblxcdFxcdFxcdFxcdFxcdGRpc3BsYXk9XFxcImZsZXhcXFwiXFxuXFx0XFx0XFx0XFx0XFx0ZmxleC13cmFwPVxcXCJ3cmFwXFxcIlxcblxcdFxcdFxcdFxcdFxcdGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0YWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIlxcblxcdFxcdFxcdFxcdFxcdGdhcD1cXFwiU1xcXCJcXG5cXHRcXHRcXHRcXHRcXHR3aWR0aD1cXFwiNjAwcHhcXFwiXFxuXFx0XFx0XFx0XFx0XFx0bWF4V2lkdGg9XFxcIjYwMHB4XFxcIlxcblxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0lucHV0TnVtYmVyXFxuXFx0XFx0XFx0XFx0XFx0XFx0bGFiZWw9XFxcImNvbG9yIGFscGhhXFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdHZhbHVlPXtvcGFjaXR5TWlufVxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRPcGFjaXR5TWlufVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdJbnB1dE51bWJlclxcblxcdFxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJvcGFjaXR5TWF4XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdHZhbHVlPXtvcGFjaXR5TWF4fVxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRPcGFjaXR5TWF4fVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0PC9WaWV3UGFuZWw+XFxuXFx0XFx0XFx0XFx0PFZpZXdQYW5lbFxcblxcdFxcdFxcdFxcdFxcdGRpc3BsYXk9XFxcImZsZXhcXFwiXFxuXFx0XFx0XFx0XFx0XFx0ZmxleC13cmFwPVxcXCJ3cmFwXFxcIlxcblxcdFxcdFxcdFxcdFxcdGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0YWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIlxcblxcdFxcdFxcdFxcdFxcdGdhcD1cXFwiU1xcXCJcXG5cXHRcXHRcXHRcXHRcXHR3aWR0aD1cXFwiNjAwcHhcXFwiXFxuXFx0XFx0XFx0XFx0XFx0bWF4V2lkdGg9XFxcIjYwMHB4XFxcIlxcblxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0lucHV0TnVtYmVyXFxuXFx0XFx0XFx0XFx0XFx0XFx0bGFiZWw9XFxcInJvdWdobmVzc1xcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHR2YWx1ZT17cm91Z2huZXNzfVxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRSb3VnaG5lc3N9XFxuXFx0XFx0XFx0XFx0XFx0Lz5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0lucHV0TnVtYmVyIGxhYmVsPVxcXCJpb3JcXFwiIHZhbHVlPXtpb3J9IG9uQ2hhbmdlPXtzZXRJb3J9IC8+XFxuXFx0XFx0XFx0XFx0PC9WaWV3UGFuZWw+XFxuXFx0XFx0XFx0PC9WaWV3PlxcblxcdFxcdDwvZGl2PlxcblxcdCk7XFxufVxcblxcbmZ1bmN0aW9uIGFjdGl2YXRlTWVzaChtZXNoZXM6IFJlY29yZDxTaGFwZSwgVGdkUGFpbnRlck1lc2g+LCBzaGFwZTogU2hhcGUpIHtcXG5cXHRmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhtZXNoZXMpIGFzIFNoYXBlW10pIHtcXG5cXHRcXHRtZXNoZXNba2V5XS5hY3RpdmUgPSBrZXkgPT09IHNoYXBlO1xcblxcdH1cXG59XFxuXFxuZnVuY3Rpb24gY29tcHV0ZVNpemUobWVzaDogVGdkUGFpbnRlck1lc2gpOiBudW1iZXIge1xcblxcdGNvbnN0IHsgbWluLCBtYXggfSA9IG1lc2guY29tcHV0ZUJvdW5kaW5nQm94KCk7XFxuXFx0cmV0dXJuIE1hdGgubWF4KG1heC54IC0gbWluLngsIG1heC55IC0gbWluLnksIG1heC56IC0gbWluLnopO1xcbn1cXG5cXG4vKipcXG4gKiBTY2FsZSB0aGUgbWVzaCB0byBtYWtlIGl0cyBiaWdnZXN0IGRpbWVuc2lvbiBlcXVhbCB0byBgc2l6ZWAuXFxuICovXFxuZnVuY3Rpb24gZml0U2l6ZShtZXNoOiBUZ2RQYWludGVyTWVzaCwgc2l6ZTogbnVtYmVyKSB7XFxuXFx0Y29uc3Qgc2NhbGUgPSBzaXplIC8gY29tcHV0ZVNpemUobWVzaCk7XFxuXFx0bWVzaC50cmFuc2ZvLnNldFNjYWxlKHNjYWxlLCBzY2FsZSwgc2NhbGUpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiIl0sIm5hbWVzIjpbIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoR2x0ZiIsIlRnZFBhaW50ZXJTa3lib3giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlQ3ViZSIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiU3V6YW5uZUdsYXNzVVJMIiwiUG9zWCIsIlBvc1kiLCJQb3NaIiwiTmVnWCIsIk5lZ1kiLCJOZWdaIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJza3lib3giLCJzdXphbm5lIiwiRGVtbyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZFBhaW50ZXJMb2dpYyIsIlRnZE1hdGVyaWFsR2xhc3MiLCJUZ2RDb2xvciIsIlRnZExpZ2h0IiwiVGdkUGFpbnRlck1lc2giLCJUZ2RHZW9tZXRyeVNwaGVyZUljbyIsIlRnZEdlb21ldHJ5Qm94IiwiUmVhY3QiLCJ1c2VGbG9hdCIsIlZpZXdJbnB1dE51bWJlciIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiU3BlY2ltZW5VUkwiLCJTdXphbm5lVVJMIiwiY29sb3IiLCJtYXRlcmlhbCIsInNwZWNpbWVuIiwic3BoZXJlIiwiY3ViZSIsIm1lc2hlcyIsInNpemUiLCJjb21wdXRlU2l6ZSIsImZpdFNpemUiLCJhY3RpdmF0ZU1lc2giLCJjbGVhciIsInRpbWUiLCJfaXRlcmF0b3JFcnJvciIsIk9iamVjdCIsIm1lc2giLCJNYXRoIiwic2hhcGUiLCJ2YWx1ZSIsInNwZWN1bGFyRXhwb25lbnQiLCJzcGVjdWxhckludGVuc2l0eSIsIm9wYWNpdHlNaW4iLCJvcGFjaXR5TWF4Iiwicm91Z2huZXNzIiwiaW9yIiwicmVmIiwic3J2IiwiX3VzZUZsb2F0Iiwic2V0U3BlY3VsYXJFeHBvbmVudCIsIl91c2VGbG9hdDEiLCJzZXRTcGVjdWxhckludGVuc2l0eSIsIl91c2VGbG9hdDIiLCJzZXRPcGFjaXR5TWluIiwiX3VzZUZsb2F0MyIsInNldE9wYWNpdHlNYXgiLCJfdXNlRmxvYXQ0Iiwic2V0Um91Z2huZXNzIiwiX3VzZUZsb2F0NSIsInNldElvciIsIl9SZWFjdF91c2VTdGF0ZSIsInNldFNoYXBlIiwiaGFuZGxlU2hhcGVDaGFuZ2UiLCJfcmVmX2N1cnJlbnQiLCJvblJlYWR5Iiwic2NlbmUiLCJrZXkiLCJfbWVzaF9jb21wdXRlQm91bmRpbmdCb3giLCJtaW4iLCJtYXgiLCJzY2FsZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBUXdCO0FBQ2tDO0FBRUk7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFFM0QsU0FBU2MsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztJQUNoREQsUUFBUSxNQUFNLENBQUMsZ0JBQWdCLENBQUMsS0FBSztJQUNyQyw0QkFBNEI7SUFDNUIsSUFBTUUsU0FBUyxJQUFJYiw4Q0FBY0EsQ0FBQ1csU0FBUztRQUMxQyxXQUFXQyxPQUFPLEtBQUssQ0FBQyxJQUFJO1FBQzVCLFdBQVdBLE9BQU8sS0FBSyxDQUFDLElBQUk7UUFDNUIsV0FBV0EsT0FBTyxLQUFLLENBQUMsSUFBSTtRQUM1QixXQUFXQSxPQUFPLEtBQUssQ0FBQyxJQUFJO1FBQzVCLFdBQVdBLE9BQU8sS0FBSyxDQUFDLElBQUk7UUFDNUIsV0FBV0EsT0FBTyxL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aEMsa0RBQUNDLHFEQUFRQTtnQkFBQyxPQUFPQztnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNkaUI7QUFDSTs7Ozs7Ozs7Ozs7Ozs7OzswQkFFbkI7Ozs7Ozs7OzBCQUVGOzs7Ozs7Ozs7Ozs7OzBDQUVJOzs7Ozs7NEJBQVM7NEJBQUE7MENBQWtGOzs7Ozs7NEJBQVc7eUJBQUE7Ozs7Ozs7Ozs7MENBQ3RHOzs7Ozs7NEJBQWE7NEJBQUE7MENBQUk7Ozs7Ozs0QkFBYzs0QkFBQTswQ0FBaUM7Ozs7Ozs0QkFBUTs0QkFBQTswQ0FBbUI7Ozs7Ozs0QkFBTzt5QkFBQTs7Ozs7Ozs7OzswQ0FDbEc7Ozs7Ozs0QkFBVzs0QkFBQTswQ0FBMkM7Ozs7Ozs0QkFBTzs0QkFBQTswQ0FBMkI7Ozs7Ozs0QkFBWTt5QkFBQTs7Ozs7Ozs7OzswQ0FDcEc7Ozs7Ozs0QkFBVzt5QkFBQTs7Ozs7Ozs7Ozs7Ozs7OzBCQUVmOzs7Ozs7Ozs7Ozs7OzswQkFJRzs7Ozs7Ozs7OztrQ0FFSDs7Ozs7O29CQUFvQjtvQkFBQTtrQ0FBUTs7Ozs7O29CQUFrQjtvQkFBQTs7O3NDQUM3Qzs7Ozs7Ozs7Ozs7b0JBQStIO29CQUFBO2tDQUMvRzs7Ozs7O29CQUFvQjtpQkFBQTs7Ozs7Ozs7Ozs7OzswQ0FHbkM7Ozs7Ozs0QkFBTzs0QkFBQTswQ0FBUTs7Ozs7OzRCQUFpQjs0QkFBQTswQ0FBUzs7Ozs7OzRCQUFrQjs0QkFBQTswQ0FBZ0I7Ozs7Ozs0QkFBaUI7eUJBQUE7Ozs7Ozs7Ozs0QkFDNUY7NEJBQUE7MENBQWE7Ozs7Ozs0QkFBTzs0QkFBQTswQ0FBc0M7Ozs7Ozs0QkFBOEI7eUJBQUE7Ozs7Ozs7Ozs7MENBQ3hGOzs7Ozs7NEJBQUs7NEJBQUE7MENBQWdCOzs7Ozs7NEJBQW1CO3lCQUFBOzs7Ozs7Ozs7OzBDQUN4Qzs7Ozs7OzRCQUFXOzRCQUFBOzBDQUFROzs7Ozs7NEJBQWlCO3lCQUFBOzs7Ozs7Ozs7OzBDQUNwQzs7Ozs7OzRCQUFXOzRCQUFBOzBDQUFROzs7Ozs7NEJBQWU7eUJBQUE7Ozs7Ozs7Ozs7MENBQ2xDOzs7Ozs7NEJBQWM7NEJBQUE7MENBQVE7Ozs7Ozs0QkFBUTt5QkFBQTs7Ozs7Ozs7Ozs7Ozs7OztvQkFFaEM7b0JBQUE7a0NBQzZCOzs7Ozs7b0JBQVU7b0JBQUE7a0NBQ0U7Ozs7OztvQkFBYztpQkFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4QkFNdEQifQ==