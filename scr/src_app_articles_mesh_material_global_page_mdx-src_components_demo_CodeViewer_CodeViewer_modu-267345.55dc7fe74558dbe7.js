"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_material_global_page_mdx-src_components_demo_CodeViewer_CodeViewer_modu-267345"], {
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
83976(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
/* import */ var _assets_mesh_suzanne_glb__rspack_import_6 = __webpack_require__(21278);
/* import */ var _assets_cubemap_sky_contrast_posX_webp__rspack_import_7 = __webpack_require__(10618);
/* import */ var _assets_cubemap_sky_contrast_posY_webp__rspack_import_8 = __webpack_require__(24645);
/* import */ var _assets_cubemap_sky_contrast_posZ_webp__rspack_import_9 = __webpack_require__(85720);
/* import */ var _assets_cubemap_sky_contrast_negX_webp__rspack_import_10 = __webpack_require__(28814);
/* import */ var _assets_cubemap_sky_contrast_negY_webp__rspack_import_11 = __webpack_require__(51561);
/* import */ var _assets_cubemap_sky_contrast_negZ_webp__rspack_import_12 = __webpack_require__(30892);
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
    // #begin Initializing WebGL
    var color = _tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(Math.random(), 1, 0.8).toArayNumber4();
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.posX,
        imagePosY: assets.image.posY,
        imagePosZ: assets.image.posZ,
        imageNegX: assets.image.negX,
        imageNegY: assets.image.negY,
        imageNegZ: assets.image.negZ
    });
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialGlobal({
        color: color,
        ambientColor: skybox
    });
    var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.suzane,
        material: material
    });
    // #end
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        camera: context.camera,
        texture: {
            imagePosX: assets.image.posX,
            imagePosY: assets.image.posY,
            imagePosZ: assets.image.posZ,
            imageNegX: assets.image.negX,
            imageNegY: assets.image.negY,
            imageNegZ: assets.image.negZ
        }
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            mesh
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time) {
        mesh.transfo.setEulerRotation(0, -time * 20, 0);
    }));
    context.play();
    return {
        specularExponent: function specularExponent(value) {
            material.specularExponent = value;
            context.paint();
        },
        specularIntensity: function specularIntensity(value) {
            material.specularIntensity = value;
            context.paint();
        }
    };
}
function Demo() {
    var ref = react__rspack_import_3_default().useRef(null);
    var srv = ref.current;
    var _useFloat = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(2.2, srv === null || srv === void 0 ? void 0 : srv.specularExponent), 2), specularExponent = _useFloat[0], setSpecularExponent = _useFloat[1];
    var _useFloat1 = _sliced_to_array((0,_utils_hooks_float__rspack_import_4.useFloat)(2, srv === null || srv === void 0 ? void 0 : srv.specularIntensity), 2), specularIntensity = _useFloat1[0], setSpecularIntensity = _useFloat1[1];
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
            onReady: function onReady(scene, assets) {
                ref.current = init(scene, assets);
            },
            assets: {
                glb: {
                    suzane: _assets_mesh_suzanne_glb__rspack_import_6
                },
                image: {
                    posX: _assets_cubemap_sky_contrast_posX_webp__rspack_import_7,
                    posY: _assets_cubemap_sky_contrast_posY_webp__rspack_import_8,
                    posZ: _assets_cubemap_sky_contrast_posZ_webp__rspack_import_9,
                    negX: _assets_cubemap_sky_contrast_negX_webp__rspack_import_10,
                    negY: _assets_cubemap_sky_contrast_negY_webp__rspack_import_11,
                    negZ: _assets_cubemap_sky_contrast_negZ_webp__rspack_import_12
                }
            },
            gizmo: true,
            controller: {
                inertiaOrbit: 1000
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "specularExponent",
                            value: specularExponent,
                            onChange: setSpecularExponent
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                            lineNumber: 129,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewInputNumber, {
                            label: "specularIntensity",
                            value: specularIntensity,
                            onChange: setSpecularIntensity
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                            lineNumber: 134,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                    lineNumber: 124,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(1);
                                setSpecularIntensity(1);
                            },
                            children: "Brushed Metal"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                            lineNumber: 145,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(0.25);
                                setSpecularIntensity(1.5);
                            },
                            children: "Soft Light"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                            lineNumber: 155,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(2.2);
                                setSpecularIntensity(2);
                            },
                            children: "Car Paint"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                            lineNumber: 165,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_5.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(0);
                                setSpecularIntensity(1);
                            },
                            children: "Plastic"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                            lineNumber: 175,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
                    lineNumber: 140,
                    columnNumber: 5
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
            lineNumber: 102,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/_material.demo.tsx",
        lineNumber: 101,
        columnNumber: 3
    }, this);
}


},
48139(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _material_demo__rspack_import_2 = __webpack_require__(83976);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst color: ArrayNumber4 = TgdColor.fromHSL(\n\t\tMath.random(),\n\t\t1,\n\t\t0.8,\n\t).toArayNumber4();\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\tconst material = new TgdMaterialGlobal({\n\t\tcolor,\n\t\tambientColor: skybox,\n\t});\n\tconst mesh = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});"
};
var FULL = "import {\n\ttype ArrayNumber4,\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\ttgdCalcRandom3,\n\twebglPresetDepth,\n\tTgdTextureCube,\n\tTgdPainterLogic,\n\tTgdPainterSkybox,\n\tTgdMaterialGlobal,\n\tTgdColor,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport React from \"react\";\nimport { useFloat } from \"@/utils/hooks/float\";\nimport { ViewButton, ViewInputNumber, ViewPanel } from \"@tolokoban/ui\";\n\nimport SuzaneURL from \"@/assets/mesh/suzanne.glb\";\nimport PosX from \"@/assets/cubemap/sky/contrast/posX.webp\";\nimport PosY from \"@/assets/cubemap/sky/contrast/posY.webp\";\nimport PosZ from \"@/assets/cubemap/sky/contrast/posZ.webp\";\nimport NegX from \"@/assets/cubemap/sky/contrast/negX.webp\";\nimport NegY from \"@/assets/cubemap/sky/contrast/negY.webp\";\nimport NegZ from \"@/assets/cubemap/sky/contrast/negZ.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst color: ArrayNumber4 = TgdColor.fromHSL(\n\t\tMath.random(),\n\t\t1,\n\t\t0.8,\n\t).toArayNumber4();\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\tconst material = new TgdMaterialGlobal({\n\t\tcolor,\n\t\tambientColor: skybox,\n\t});\n\tconst mesh = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});\n\tcontext.add(\n\t\tnew TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterSkybox(context, {\n\t\t\tcamera: context.camera,\n\t\t\ttexture: {\n\t\t\t\timagePosX: assets.image.posX,\n\t\t\t\timagePosY: assets.image.posY,\n\t\t\t\timagePosZ: assets.image.posZ,\n\t\t\t\timageNegX: assets.image.negX,\n\t\t\t\timageNegY: assets.image.negY,\n\t\t\t\timageNegZ: assets.image.negZ,\n\t\t\t},\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [mesh],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tmesh.transfo.setEulerRotation(0, -time * 20, 0);\n\t\t}),\n\t);\n\tcontext.play();\n\treturn {\n\t\tspecularExponent(value: number) {\n\t\t\tmaterial.specularExponent = value;\n\t\t\tcontext.paint();\n\t\t},\n\t\tspecularIntensity(value: number) {\n\t\t\tmaterial.specularIntensity = value;\n\t\t\tcontext.paint();\n\t\t},\n\t};\n}\n\nexport default function Demo() {\n\tconst ref = React.useRef<ReturnType<typeof init> | null>(null);\n\tconst srv = ref.current;\n\tconst [specularExponent, setSpecularExponent] = useFloat(\n\t\t2.2,\n\t\tsrv?.specularExponent,\n\t);\n\tconst [specularIntensity, setSpecularIntensity] = useFloat(\n\t\t2,\n\t\tsrv?.specularIntensity,\n\t);\n\treturn (\n\t\t<div>\n\t\t\t<View\n\t\t\t\tonReady={(scene: TgdContext, assets: Assets) => {\n\t\t\t\t\tref.current = init(scene, assets);\n\t\t\t\t}}\n\t\t\t\tassets={{\n\t\t\t\t\tglb: {\n\t\t\t\t\t\tsuzane: SuzaneURL,\n\t\t\t\t\t},\n\t\t\t\t\timage: {\n\t\t\t\t\t\tposX: PosX,\n\t\t\t\t\t\tposY: PosY,\n\t\t\t\t\t\tposZ: PosZ,\n\t\t\t\t\t\tnegX: NegX,\n\t\t\t\t\t\tnegY: NegY,\n\t\t\t\t\t\tnegZ: NegZ,\n\t\t\t\t\t},\n\t\t\t\t}}\n\t\t\t\tgizmo\n\t\t\t\tcontroller={{\n\t\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\t}}\n\t\t\t>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"specularExponent\"\n\t\t\t\t\t\tvalue={specularExponent}\n\t\t\t\t\t\tonChange={setSpecularExponent}\n\t\t\t\t\t/>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"specularIntensity\"\n\t\t\t\t\t\tvalue={specularIntensity}\n\t\t\t\t\t\tonChange={setSpecularIntensity}\n\t\t\t\t\t/>\n\t\t\t\t</ViewPanel>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(1);\n\t\t\t\t\t\t\tsetSpecularIntensity(1);\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tBrushed Metal\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(0.25);\n\t\t\t\t\t\t\tsetSpecularIntensity(1.5);\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tSoft Light\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(2.2);\n\t\t\t\t\t\t\tsetSpecularIntensity(2);\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tCar Paint\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(0);\n\t\t\t\t\t\t\tsetSpecularIntensity(1);\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tPlastic\n\t\t\t\t\t</ViewButton>\n\t\t\t\t</ViewPanel>\n\t\t\t</View>\n\t\t</div>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/_material/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
19524(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _material__rspack_import_1 = __webpack_require__(48139);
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
        h1: "h1",
        hr: "hr",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Global material"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "",
                        children: "Global material"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                        lineNumber: 9,
                        columnNumber: 5
                    }, this),
                    " is a versatile one, but one of the slowest because it relies on several textures."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                    lineNumber: 13,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/global/page.mdx"
    }, this) : _createMdxContent(props);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9nbG9iYWxfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdS0yNjczNDUuNTVkYzdmZTc0NTU4ZGJlNy5qcyIsInNvdXJjZXMiOlsiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsb2JhbC9fbWF0ZXJpYWwvX21hdGVyaWFsLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsb2JhbC9fbWF0ZXJpYWwvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsb2JhbC9wYWdlLm1keCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoR2x0Zixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR0Z2RDYWxjUmFuZG9tMyxcblx0d2ViZ2xQcmVzZXREZXB0aCxcblx0VGdkVGV4dHVyZUN1YmUsXG5cdFRnZFBhaW50ZXJMb2dpYyxcblx0VGdkUGFpbnRlclNreWJveCxcblx0VGdkTWF0ZXJpYWxHbG9iYWwsXG5cdFRnZENvbG9yLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgdXNlRmxvYXQgfSBmcm9tIFwiQC91dGlscy9ob29rcy9mbG9hdFwiO1xuaW1wb3J0IHsgVmlld0J1dHRvbiwgVmlld0lucHV0TnVtYmVyLCBWaWV3UGFuZWwgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiO1xuXG5pbXBvcnQgU3V6YW5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXCI7XG5pbXBvcnQgUG9zWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWC53ZWJwXCI7XG5pbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXCI7XG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXCI7XG5pbXBvcnQgTmVnWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWC53ZWJwXCI7XG5pbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXCI7XG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Ly8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuXHRjb25zdCBjb2xvcjogQXJyYXlOdW1iZXI0ID0gVGdkQ29sb3IuZnJvbUhTTChcblx0XHRNYXRoLnJhbmRvbSgpLFxuXHRcdDEsXG5cdFx0MC44LFxuXHQpLnRvQXJheU51bWJlcjQoKTtcblx0Y29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcblx0XHRpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxuXHRcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXG5cdFx0aW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UucG9zWixcblx0XHRpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxuXHRcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXG5cdFx0aW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UubmVnWixcblx0fSk7XG5cdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcblx0XHRjb2xvcixcblx0XHRhbWJpZW50Q29sb3I6IHNreWJveCxcblx0fSk7XG5cdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcblx0XHRhc3NldDogYXNzZXRzLmdsYi5zdXphbmUsXG5cdFx0bWF0ZXJpYWwsXG5cdH0pO1xuXHQvLyAjZW5kXG5cdGNvbnRleHQuYWRkKFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcblx0XHRcdGRlcHRoOiAxLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcblx0XHRcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXG5cdFx0XHR0ZXh0dXJlOiB7XG5cdFx0XHRcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXG5cdFx0XHRcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXG5cdFx0XHRcdGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXG5cdFx0XHRcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXG5cdFx0XHRcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXG5cdFx0XHRcdGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXG5cdFx0XHR9LFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGNoaWxkcmVuOiBbbWVzaF0sXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSkgPT4ge1xuXHRcdFx0bWVzaC50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oMCwgLXRpbWUgKiAyMCwgMCk7XG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGxheSgpO1xuXHRyZXR1cm4ge1xuXHRcdHNwZWN1bGFyRXhwb25lbnQodmFsdWU6IG51bWJlcikge1xuXHRcdFx0bWF0ZXJpYWwuc3BlY3VsYXJFeHBvbmVudCA9IHZhbHVlO1xuXHRcdFx0Y29udGV4dC5wYWludCgpO1xuXHRcdH0sXG5cdFx0c3BlY3VsYXJJbnRlbnNpdHkodmFsdWU6IG51bWJlcikge1xuXHRcdFx0bWF0ZXJpYWwuc3BlY3VsYXJJbnRlbnNpdHkgPSB2YWx1ZTtcblx0XHRcdGNvbnRleHQucGFpbnQoKTtcblx0XHR9LFxuXHR9O1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8UmV0dXJuVHlwZTx0eXBlb2YgaW5pdD4gfCBudWxsPihudWxsKTtcblx0Y29uc3Qgc3J2ID0gcmVmLmN1cnJlbnQ7XG5cdGNvbnN0IFtzcGVjdWxhckV4cG9uZW50LCBzZXRTcGVjdWxhckV4cG9uZW50XSA9IHVzZUZsb2F0KFxuXHRcdDIuMixcblx0XHRzcnY/LnNwZWN1bGFyRXhwb25lbnQsXG5cdCk7XG5cdGNvbnN0IFtzcGVjdWxhckludGVuc2l0eSwgc2V0U3BlY3VsYXJJbnRlbnNpdHldID0gdXNlRmxvYXQoXG5cdFx0Mixcblx0XHRzcnY/LnNwZWN1bGFySW50ZW5zaXR5LFxuXHQpO1xuXHRyZXR1cm4gKFxuXHRcdDxkaXY+XG5cdFx0XHQ8Vmlld1xuXHRcdFx0XHRvblJlYWR5PXsoc2NlbmU6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG5cdFx0XHRcdFx0cmVmLmN1cnJlbnQgPSBpbml0KHNjZW5lLCBhc3NldHMpO1xuXHRcdFx0XHR9fVxuXHRcdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0XHRnbGI6IHtcblx0XHRcdFx0XHRcdHN1emFuZTogU3V6YW5lVVJMLFxuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0aW1hZ2U6IHtcblx0XHRcdFx0XHRcdHBvc1g6IFBvc1gsXG5cdFx0XHRcdFx0XHRwb3NZOiBQb3NZLFxuXHRcdFx0XHRcdFx0cG9zWjogUG9zWixcblx0XHRcdFx0XHRcdG5lZ1g6IE5lZ1gsXG5cdFx0XHRcdFx0XHRuZWdZOiBOZWdZLFxuXHRcdFx0XHRcdFx0bmVnWjogTmVnWixcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHR9fVxuXHRcdFx0XHRnaXptb1xuXHRcdFx0XHRjb250cm9sbGVyPXt7XG5cdFx0XHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdFx0XHR9fVxuXHRcdFx0PlxuXHRcdFx0XHQ8Vmlld1BhbmVsXG5cdFx0XHRcdFx0ZGlzcGxheT1cImZsZXhcIlxuXHRcdFx0XHRcdGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCJcblx0XHRcdFx0XHRhbGlnbkl0ZW1zPVwiY2VudGVyXCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxWaWV3SW5wdXROdW1iZXJcblx0XHRcdFx0XHRcdGxhYmVsPVwic3BlY3VsYXJFeHBvbmVudFwiXG5cdFx0XHRcdFx0XHR2YWx1ZT17c3BlY3VsYXJFeHBvbmVudH1cblx0XHRcdFx0XHRcdG9uQ2hhbmdlPXtzZXRTcGVjdWxhckV4cG9uZW50fVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0PFZpZXdJbnB1dE51bWJlclxuXHRcdFx0XHRcdFx0bGFiZWw9XCJzcGVjdWxhckludGVuc2l0eVwiXG5cdFx0XHRcdFx0XHR2YWx1ZT17c3BlY3VsYXJJbnRlbnNpdHl9XG5cdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0U3BlY3VsYXJJbnRlbnNpdHl9XG5cdFx0XHRcdFx0Lz5cblx0XHRcdFx0PC9WaWV3UGFuZWw+XG5cdFx0XHRcdDxWaWV3UGFuZWxcblx0XHRcdFx0XHRkaXNwbGF5PVwiZmxleFwiXG5cdFx0XHRcdFx0anVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIlxuXHRcdFx0XHRcdGFsaWduSXRlbXM9XCJjZW50ZXJcIlxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0PFZpZXdCdXR0b25cblx0XHRcdFx0XHRcdHZhcmlhbnQ9XCJ0ZXh0XCJcblx0XHRcdFx0XHRcdGNvbG9yPVwicHJpbWFyeS01XCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJFeHBvbmVudCgxKTtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMSk7XG5cdFx0XHRcdFx0XHR9fVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdEJydXNoZWQgTWV0YWxcblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdFx0PFZpZXdCdXR0b25cblx0XHRcdFx0XHRcdHZhcmlhbnQ9XCJ0ZXh0XCJcblx0XHRcdFx0XHRcdGNvbG9yPVwicHJpbWFyeS01XCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJFeHBvbmVudCgwLjI1KTtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMS41KTtcblx0XHRcdFx0XHRcdH19XG5cdFx0XHRcdFx0PlxuXHRcdFx0XHRcdFx0U29mdCBMaWdodFxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0XHQ8Vmlld0J1dHRvblxuXHRcdFx0XHRcdFx0dmFyaWFudD1cInRleHRcIlxuXHRcdFx0XHRcdFx0Y29sb3I9XCJwcmltYXJ5LTVcIlxuXHRcdFx0XHRcdFx0b25DbGljaz17KCkgPT4ge1xuXHRcdFx0XHRcdFx0XHRzZXRTcGVjdWxhckV4cG9uZW50KDIuMik7XG5cdFx0XHRcdFx0XHRcdHNldFNwZWN1bGFySW50ZW5zaXR5KDIpO1xuXHRcdFx0XHRcdFx0fX1cblx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRDYXIgUGFpbnRcblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdFx0PFZpZXdCdXR0b25cblx0XHRcdFx0XHRcdHZhcmlhbnQ9XCJ0ZXh0XCJcblx0XHRcdFx0XHRcdGNvbG9yPVwicHJpbWFyeS01XCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJFeHBvbmVudCgwKTtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMSk7XG5cdFx0XHRcdFx0XHR9fVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFBsYXN0aWNcblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0PC9WaWV3PlxuXHRcdDwvZGl2PlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vX21hdGVyaWFsLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiXFx0Y29uc3QgY29sb3I6IEFycmF5TnVtYmVyNCA9IFRnZENvbG9yLmZyb21IU0woXFxuXFx0XFx0TWF0aC5yYW5kb20oKSxcXG5cXHRcXHQxLFxcblxcdFxcdDAuOCxcXG5cXHQpLnRvQXJheU51bWJlcjQoKTtcXG5cXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcblxcdFxcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXFxuXFx0XFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG5cXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcblxcdFxcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXFxuXFx0XFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG5cXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG5cXHRcXHRjb2xvcixcXG5cXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0YXNzZXQ6IGFzc2V0cy5nbGIuc3V6YW5lLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0dGdkQ2FsY1JhbmRvbTMsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG5cXHRUZ2RUZXh0dXJlQ3ViZSxcXG5cXHRUZ2RQYWludGVyTG9naWMsXFxuXFx0VGdkUGFpbnRlclNreWJveCxcXG5cXHRUZ2RNYXRlcmlhbEdsb2JhbCxcXG5cXHRUZ2RDb2xvcixcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuaW1wb3J0IFJlYWN0IGZyb20gXFxcInJlYWN0XFxcIjtcXG5pbXBvcnQgeyB1c2VGbG9hdCB9IGZyb20gXFxcIkAvdXRpbHMvaG9va3MvZmxvYXRcXFwiO1xcbmltcG9ydCB7IFZpZXdCdXR0b24sIFZpZXdJbnB1dE51bWJlciwgVmlld1BhbmVsIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCI7XFxuXFxuaW1wb3J0IFN1emFuZVVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXFxcIjtcXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcXFwiO1xcbmltcG9ydCBQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1kud2VicFxcXCI7XFxuaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcXFwiO1xcbmltcG9ydCBOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1kud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgY29sb3I6IEFycmF5TnVtYmVyNCA9IFRnZENvbG9yLmZyb21IU0woXFxuXFx0XFx0TWF0aC5yYW5kb20oKSxcXG5cXHRcXHQxLFxcblxcdFxcdDAuOCxcXG5cXHQpLnRvQXJheU51bWJlcjQoKTtcXG5cXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcblxcdFxcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXFxuXFx0XFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG5cXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcblxcdFxcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXFxuXFx0XFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG5cXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG5cXHRcXHRjb2xvcixcXG5cXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0YXNzZXQ6IGFzc2V0cy5nbGIuc3V6YW5lLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0sXFxuXFx0XFx0XFx0ZGVwdGg6IDEsXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xcblxcdFxcdFxcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXFxuXFx0XFx0XFx0dGV4dHVyZToge1xcblxcdFxcdFxcdFxcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXFxuXFx0XFx0XFx0XFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG5cXHRcXHRcXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcblxcdFxcdFxcdFxcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXFxuXFx0XFx0XFx0XFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG5cXHRcXHRcXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW21lc2hdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHRtZXNoLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCAtdGltZSAqIDIwLCAwKTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1xcblxcdHJldHVybiB7XFxuXFx0XFx0c3BlY3VsYXJFeHBvbmVudCh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0bWF0ZXJpYWwuc3BlY3VsYXJFeHBvbmVudCA9IHZhbHVlO1xcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRcXHR9LFxcblxcdFxcdHNwZWN1bGFySW50ZW5zaXR5KHZhbHVlOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRtYXRlcmlhbC5zcGVjdWxhckludGVuc2l0eSA9IHZhbHVlO1xcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRcXHR9LFxcblxcdH07XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0Y29uc3QgcmVmID0gUmVhY3QudXNlUmVmPFJldHVyblR5cGU8dHlwZW9mIGluaXQ+IHwgbnVsbD4obnVsbCk7XFxuXFx0Y29uc3Qgc3J2ID0gcmVmLmN1cnJlbnQ7XFxuXFx0Y29uc3QgW3NwZWN1bGFyRXhwb25lbnQsIHNldFNwZWN1bGFyRXhwb25lbnRdID0gdXNlRmxvYXQoXFxuXFx0XFx0Mi4yLFxcblxcdFxcdHNydj8uc3BlY3VsYXJFeHBvbmVudCxcXG5cXHQpO1xcblxcdGNvbnN0IFtzcGVjdWxhckludGVuc2l0eSwgc2V0U3BlY3VsYXJJbnRlbnNpdHldID0gdXNlRmxvYXQoXFxuXFx0XFx0MixcXG5cXHRcXHRzcnY/LnNwZWN1bGFySW50ZW5zaXR5LFxcblxcdCk7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8ZGl2PlxcblxcdFxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0XFx0b25SZWFkeT17KHNjZW5lOiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xcblxcdFxcdFxcdFxcdFxcdHJlZi5jdXJyZW50ID0gaW5pdChzY2VuZSwgYXNzZXRzKTtcXG5cXHRcXHRcXHRcXHR9fVxcblxcdFxcdFxcdFxcdGFzc2V0cz17e1xcblxcdFxcdFxcdFxcdFxcdGdsYjoge1xcblxcdFxcdFxcdFxcdFxcdFxcdHN1emFuZTogU3V6YW5lVVJMLFxcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRwb3NYOiBQb3NYLFxcblxcdFxcdFxcdFxcdFxcdFxcdHBvc1k6IFBvc1ksXFxuXFx0XFx0XFx0XFx0XFx0XFx0cG9zWjogUG9zWixcXG5cXHRcXHRcXHRcXHRcXHRcXHRuZWdYOiBOZWdYLFxcblxcdFxcdFxcdFxcdFxcdFxcdG5lZ1k6IE5lZ1ksXFxuXFx0XFx0XFx0XFx0XFx0XFx0bmVnWjogTmVnWixcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdDxWaWV3UGFuZWxcXG5cXHRcXHRcXHRcXHRcXHRkaXNwbGF5PVxcXCJmbGV4XFxcIlxcblxcdFxcdFxcdFxcdFxcdGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0YWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIlxcblxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0lucHV0TnVtYmVyXFxuXFx0XFx0XFx0XFx0XFx0XFx0bGFiZWw9XFxcInNwZWN1bGFyRXhwb25lbnRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0dmFsdWU9e3NwZWN1bGFyRXhwb25lbnR9XFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DaGFuZ2U9e3NldFNwZWN1bGFyRXhwb25lbnR9XFxuXFx0XFx0XFx0XFx0XFx0Lz5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0lucHV0TnVtYmVyXFxuXFx0XFx0XFx0XFx0XFx0XFx0bGFiZWw9XFxcInNwZWN1bGFySW50ZW5zaXR5XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdHZhbHVlPXtzcGVjdWxhckludGVuc2l0eX1cXG5cXHRcXHRcXHRcXHRcXHRcXHRvbkNoYW5nZT17c2V0U3BlY3VsYXJJbnRlbnNpdHl9XFxuXFx0XFx0XFx0XFx0XFx0Lz5cXG5cXHRcXHRcXHRcXHQ8L1ZpZXdQYW5lbD5cXG5cXHRcXHRcXHRcXHQ8Vmlld1BhbmVsXFxuXFx0XFx0XFx0XFx0XFx0ZGlzcGxheT1cXFwiZmxleFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIlxcblxcdFxcdFxcdFxcdFxcdGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCJcXG5cXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdCdXR0b25cXG5cXHRcXHRcXHRcXHRcXHRcXHR2YXJpYW50PVxcXCJ0ZXh0XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yPVxcXCJwcmltYXJ5LTVcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DbGljaz17KCkgPT4ge1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdHNldFNwZWN1bGFyRXhwb25lbnQoMSk7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMSk7XFxuXFx0XFx0XFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0XFx0QnJ1c2hlZCBNZXRhbFxcblxcdFxcdFxcdFxcdFxcdDwvVmlld0J1dHRvbj5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0J1dHRvblxcblxcdFxcdFxcdFxcdFxcdFxcdHZhcmlhbnQ9XFxcInRleHRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I9XFxcInByaW1hcnktNVxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHRvbkNsaWNrPXsoKSA9PiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0c2V0U3BlY3VsYXJFeHBvbmVudCgwLjI1KTtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRzZXRTcGVjdWxhckludGVuc2l0eSgxLjUpO1xcblxcdFxcdFxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdFxcdFxcdFNvZnQgTGlnaHRcXG5cXHRcXHRcXHRcXHRcXHQ8L1ZpZXdCdXR0b24+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdCdXR0b25cXG5cXHRcXHRcXHRcXHRcXHRcXHR2YXJpYW50PVxcXCJ0ZXh0XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yPVxcXCJwcmltYXJ5LTVcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DbGljaz17KCkgPT4ge1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdHNldFNwZWN1bGFyRXhwb25lbnQoMi4yKTtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRzZXRTcGVjdWxhckludGVuc2l0eSgyKTtcXG5cXHRcXHRcXHRcXHRcXHRcXHR9fVxcblxcdFxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHRcXHRDYXIgUGFpbnRcXG5cXHRcXHRcXHRcXHRcXHQ8L1ZpZXdCdXR0b24+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdCdXR0b25cXG5cXHRcXHRcXHRcXHRcXHRcXHR2YXJpYW50PVxcXCJ0ZXh0XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yPVxcXCJwcmltYXJ5LTVcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DbGljaz17KCkgPT4ge1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdHNldFNwZWN1bGFyRXhwb25lbnQoMCk7XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMSk7XFxuXFx0XFx0XFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0XFx0UGxhc3RpY1xcblxcdFxcdFxcdFxcdFxcdDwvVmlld0J1dHRvbj5cXG5cXHRcXHRcXHRcXHQ8L1ZpZXdQYW5lbD5cXG5cXHRcXHRcXHQ8L1ZpZXc+XFxuXFx0XFx0PC9kaXY+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsIiJdLCJuYW1lcyI6WyJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaEdsdGYiLCJUZ2RQYWludGVyU3RhdGUiLCJ3ZWJnbFByZXNldERlcHRoIiwiVGdkVGV4dHVyZUN1YmUiLCJUZ2RQYWludGVyTG9naWMiLCJUZ2RQYWludGVyU2t5Ym94IiwiVGdkTWF0ZXJpYWxHbG9iYWwiLCJUZ2RDb2xvciIsIlZpZXciLCJSZWFjdCIsInVzZUZsb2F0IiwiVmlld0J1dHRvbiIsIlZpZXdJbnB1dE51bWJlciIsIlZpZXdQYW5lbCIsIlN1emFuZVVSTCIsIlBvc1giLCJQb3NZIiwiUG9zWiIsIk5lZ1giLCJOZWdZIiwiTmVnWiIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY29sb3IiLCJNYXRoIiwic2t5Ym94IiwibWF0ZXJpYWwiLCJtZXNoIiwidGltZSIsInNwZWN1bGFyRXhwb25lbnQiLCJ2YWx1ZSIsInNwZWN1bGFySW50ZW5zaXR5IiwiRGVtbyIsInJlZiIsInNydiIsIl91c2VGbG9hdCIsInNldFNwZWN1bGFyRXhwb25lbnQiLCJfdXNlRmxvYXQxIiwic2V0U3BlY3VsYXJJbnRlbnNpdHkiLCJvblJlYWR5Iiwic2NlbmUiLCJvbkNsaWNrIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFhd0I7QUFDa0M7QUFDaEM7QUFDcUI7QUFDd0I7QUFFckI7QUFDUztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFFM0QsU0FBU3NCLEtBQUtDLE9BQW1CLEVBQUVDLE1BQWM7SUFDaEQsNEJBQTRCO0lBQzVCLElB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REFBQ1Asd0NBQVNBO29CQUNULFNBQVE7b0JBQ1IsZ0JBQWU7b0JBQ2YsWUFBVzs7c0NBRVgsa0RBQUNELDhDQUFlQTs0QkFDZixPQUFNOzRCQUNOLE9BQU9rQjs0QkFDUCxVQUFVTzs7Ozs7O3NDQUVYLGtEQUFDekIsOENBQWVBOzRCQUNmLE9BQU07NEJBQ04sT0FBT29COzRCQUNQLFVBQVVPOzs7Ozs7Ozs7Ozs7OEJBR1osa0RBQUMxQix3Q0FBU0E7b0JBQ1QsU0FBUTtvQkFDUixnQkFBZTtvQkFDZixZQUFXOztzQ0FFWCxrREFBQ0YseUNBQVVBOzRCQUNWLFNBQVE7NEJBQ1IsT0FBTTs0QkFDTitCLFNBQVMsU0FBVEE7Z0NBQ0NMLG9CQUFvQjtnQ0FDcEJFLHFCQUFxQjs0QkFDdEI7c0NBQ0E7Ozs7OztzQ0FHRCxrREFBQzVCLHlDQUFVQTs0QkFDVixTQUFROzRCQUNSLE9BQU07NEJBQ04rQixTQUFTLFNBQVRBO2dDQUNDTCxvQkFBb0I7Z0NBQ3BCRSxxQkFBcUI7NEJBQ3RCO3NDQUNBOzs7Ozs7c0NBR0Qsa0RBQUM1Qix5Q0FBVUE7NEJBQ1YsU0FBUTs0QkFDUixPQUFNOzRCQUNOK0IsU0FBUyxTQUFUQTtnQ0FDQ0wsb0JBQW9CO2dDQUNwQkUscUJBQXFCOzRCQUN0QjtzQ0FDQTs7Ozs7O3NDQUdELGtEQUFDNUIseUNBQVVBOzRCQUNWLFNBQVE7NEJBQ1IsT0FBTTs0QkFDTitCLFNBQVMsU0FBVEE7Z0NBQ0NMLG9CQUFvQjtnQ0FDcEJFLHFCQUFxQjs0QkFDdEI7c0NBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBT047Ozs7Ozs7Ozs7Ozs7QUM1TEE7O0NBRUMsR0FDZ0Q7QUFDZDtBQUVuQyxJQUFNSyxRQUFRO0lBQUMsc0JBQXFCO0FBQXVqQjtBQUMzbEIsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDYiwwQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDVSxxREFBUUE7Z0JBQUMsT0FBT0M7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNkaUI7Ozs7Ozs7Ozs7OzBCQUVmOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7b0JBTUY7b0JBQUE7O2tDQUFLOzs7Ozs7b0JBQWtCO2lCQUFBOzs7Ozs7Ozs7Ozs7Ozs7OzhCQUl0QiJ9