"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_material_gltf_page_mdx-src_components_demo_CodeViewer_CodeViewer_module-b00259"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
56735(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negX.6997b22ac1d3c989.webp";

},
12444(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negY.4360b2d7fd824d08.webp";

},
29305(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negZ.9ede69dc0bde1bb1.webp";

},
12599(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posX.4083d9709c18bba2.webp";

},
70740(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posY.25febb9fa4b1da65.webp";

},
68081(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posZ.2c62d2ea48ae91f6.webp";

},
74167(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/helmet.d635f1c712b5efea.glb";

},
91805(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_mesh_helmet_glb__rspack_import_3 = __webpack_require__(74167);
/* import */ var _assets_cubemap_1024_warehouse_posX_webp__rspack_import_4 = __webpack_require__(12599);
/* import */ var _assets_cubemap_1024_warehouse_posY_webp__rspack_import_5 = __webpack_require__(70740);
/* import */ var _assets_cubemap_1024_warehouse_posZ_webp__rspack_import_6 = __webpack_require__(68081);
/* import */ var _assets_cubemap_1024_warehouse_negX_webp__rspack_import_7 = __webpack_require__(56735);
/* import */ var _assets_cubemap_1024_warehouse_negY_webp__rspack_import_8 = __webpack_require__(12444);
/* import */ var _assets_cubemap_1024_warehouse_negZ_webp__rspack_import_9 = __webpack_require__(29305);










function init(context, assets) {
    // #begin Initializing WebGL
    var skybox = _tolokoban_tgd__rspack_import_1.TgdTextureCube.lazyLoad(context, {
        size: 1024,
        posX: _assets_cubemap_1024_warehouse_posX_webp__rspack_import_4,
        posY: _assets_cubemap_1024_warehouse_posY_webp__rspack_import_5,
        posZ: _assets_cubemap_1024_warehouse_posZ_webp__rspack_import_6,
        negX: _assets_cubemap_1024_warehouse_negX_webp__rspack_import_7,
        negY: _assets_cubemap_1024_warehouse_negY_webp__rspack_import_8,
        negZ: _assets_cubemap_1024_warehouse_negZ_webp__rspack_import_9
    });
    var _assets_glb = assets.glb, data = _assets_glb.helmet;
    // All the textures are read from the glTF material
    // of the first primitive of the first mesh.
    var material = _tolokoban_tgd__rspack_import_1.TgdMaterialGltf.from(context, {
        data: data,
        meshIndexOrName: 0,
        primitiveIndex: 0,
        skybox: skybox
    });
    var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: data.makeGeometry(),
        transfo: data.createTransfoFromNode(data.getNode(0)),
        material: material
    });
    // #end
    context.camera.fitSpaceAtTarget(2.2, 2.2);
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        camera: context.camera,
        texture: skybox
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            mesh
        ]
    }));
    context.paint();
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            glb: {
                helmet: _assets_mesh_helmet_glb__rspack_import_3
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
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_from/from.demo.tsx",
        lineNumber: 64,
        columnNumber: 3
    }, this);
}


},
69994(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _from_demo__rspack_import_2 = __webpack_require__(91805);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 1024,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t});\n\tconst { helmet: data } = assets.glb;\n\t// All the textures are read from the glTF material\n\t// of the first primitive of the first mesh.\n\tconst material = TgdMaterialGltf.from(context, {\n\t\tdata,\n\t\tmeshIndexOrName: 0,\n\t\tprimitiveIndex: 0,\n\t\tskybox,\n\t});\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry: data.makeGeometry(),\n\t\ttransfo: data.createTransfoFromNode(data.getNode(0)),\n\t\tmaterial,\n\t});"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdMaterialGltf,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterSkybox,\n\tTgdPainterState,\n\tTgdTextureCube,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport HelmetURL from \"@/assets/mesh/helmet.glb\";\nimport PosX from \"@/assets/cubemap/1024/warehouse/posX.webp\";\nimport PosY from \"@/assets/cubemap/1024/warehouse/posY.webp\";\nimport PosZ from \"@/assets/cubemap/1024/warehouse/posZ.webp\";\nimport NegX from \"@/assets/cubemap/1024/warehouse/negX.webp\";\nimport NegY from \"@/assets/cubemap/1024/warehouse/negY.webp\";\nimport NegZ from \"@/assets/cubemap/1024/warehouse/negZ.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 1024,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t});\n\tconst { helmet: data } = assets.glb;\n\t// All the textures are read from the glTF material\n\t// of the first primitive of the first mesh.\n\tconst material = TgdMaterialGltf.from(context, {\n\t\tdata,\n\t\tmeshIndexOrName: 0,\n\t\tprimitiveIndex: 0,\n\t\tskybox,\n\t});\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry: data.makeGeometry(),\n\t\ttransfo: data.createTransfoFromNode(data.getNode(0)),\n\t\tmaterial,\n\t});\n\tcontext.camera.fitSpaceAtTarget(2.2, 2.2);\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { depth: 1 }),\n\t\tnew TgdPainterSkybox(context, {\n\t\t\tcamera: context.camera,\n\t\t\ttexture: skybox,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [mesh],\n\t\t}),\n\t);\n\tcontext.paint();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{ glb: { helmet: HelmetURL } }}\n\t\t\toptions={{ alpha: false }}\n\t\t\tcontroller={{ inertiaOrbit: 1000 }}\n\t\t\tgizmo\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_from_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_from/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_from/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_from/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
57971(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_mesh_helmet_glb__rspack_import_3 = __webpack_require__(74167);
/* import */ var _assets_cubemap_1024_warehouse_posX_webp__rspack_import_4 = __webpack_require__(12599);
/* import */ var _assets_cubemap_1024_warehouse_posY_webp__rspack_import_5 = __webpack_require__(70740);
/* import */ var _assets_cubemap_1024_warehouse_posZ_webp__rspack_import_6 = __webpack_require__(68081);
/* import */ var _assets_cubemap_1024_warehouse_negX_webp__rspack_import_7 = __webpack_require__(56735);
/* import */ var _assets_cubemap_1024_warehouse_negY_webp__rspack_import_8 = __webpack_require__(12444);
/* import */ var _assets_cubemap_1024_warehouse_negZ_webp__rspack_import_9 = __webpack_require__(29305);










function init(context, assets) {
    var _ref, _ref1, _ref2, _ref3, _ref4;
    var _pbr_baseColorTexture, _pbr_metallicRoughnessTexture, _gltfMaterial_normalTexture, _gltfMaterial_occlusionTexture, _gltfMaterial_emissiveTexture;
    // #begin Initializing WebGL
    var skybox = _tolokoban_tgd__rspack_import_1.TgdTextureCube.lazyLoad(context, {
        size: 1024,
        posX: _assets_cubemap_1024_warehouse_posX_webp__rspack_import_4,
        posY: _assets_cubemap_1024_warehouse_posY_webp__rspack_import_5,
        posZ: _assets_cubemap_1024_warehouse_posZ_webp__rspack_import_6,
        negX: _assets_cubemap_1024_warehouse_negX_webp__rspack_import_7,
        negY: _assets_cubemap_1024_warehouse_negY_webp__rspack_import_8,
        negZ: _assets_cubemap_1024_warehouse_negZ_webp__rspack_import_9
    });
    var _assets_glb = assets.glb, asset = _assets_glb.helmet;
    var gltfMaterial = asset.getMaterial(0);
    var pbr = gltfMaterial.pbrMetallicRoughness;
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialGltf({
        textures: {
            albedo: asset.createTexture2D(context, (_ref = pbr === null || pbr === void 0 ? void 0 : (_pbr_baseColorTexture = pbr.baseColorTexture) === null || _pbr_baseColorTexture === void 0 ? void 0 : _pbr_baseColorTexture.index) !== null && _ref !== void 0 ? _ref : 0),
            // glTF stores roughness in GREEN and metallic in BLUE.
            metallicRoughness: asset.createTexture2D(context, (_ref1 = pbr === null || pbr === void 0 ? void 0 : (_pbr_metallicRoughnessTexture = pbr.metallicRoughnessTexture) === null || _pbr_metallicRoughnessTexture === void 0 ? void 0 : _pbr_metallicRoughnessTexture.index) !== null && _ref1 !== void 0 ? _ref1 : 0),
            normal: asset.createTexture2D(context, (_ref2 = (_gltfMaterial_normalTexture = gltfMaterial.normalTexture) === null || _gltfMaterial_normalTexture === void 0 ? void 0 : _gltfMaterial_normalTexture.index) !== null && _ref2 !== void 0 ? _ref2 : 0),
            occlusion: asset.createTexture2D(context, (_ref3 = (_gltfMaterial_occlusionTexture = gltfMaterial.occlusionTexture) === null || _gltfMaterial_occlusionTexture === void 0 ? void 0 : _gltfMaterial_occlusionTexture.index) !== null && _ref3 !== void 0 ? _ref3 : 0),
            emission: asset.createTexture2D(context, (_ref4 = (_gltfMaterial_emissiveTexture = gltfMaterial.emissiveTexture) === null || _gltfMaterial_emissiveTexture === void 0 ? void 0 : _gltfMaterial_emissiveTexture.index) !== null && _ref4 !== void 0 ? _ref4 : 0),
            skybox: skybox
        }
    });
    var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: asset.makeGeometry(),
        transfo: asset.createTransfoFromNode(asset.getNode(0)),
        material: material
    });
    // #end
    context.camera.fitSpaceAtTarget(2.2, 2.2);
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        camera: context.camera,
        texture: skybox
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            mesh
        ]
    }));
    context.paint();
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            glb: {
                helmet: _assets_mesh_helmet_glb__rspack_import_3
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
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_gltf/gltf.demo.tsx",
        lineNumber: 72,
        columnNumber: 3
    }, this);
}


},
91241(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _gltf_demo__rspack_import_2 = __webpack_require__(57971);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 1024,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t});\n\tconst { helmet: asset } = assets.glb;\n\tconst gltfMaterial = asset.getMaterial(0);\n\tconst pbr = gltfMaterial.pbrMetallicRoughness;\n\tconst material = new TgdMaterialGltf({\n\t\ttextures: {\n\t\t\talbedo: asset.createTexture2D(context, pbr?.baseColorTexture?.index ?? 0),\n\t\t\t// glTF stores roughness in GREEN and metallic in BLUE.\n\t\t\tmetallicRoughness: asset.createTexture2D(\n\t\t\t\tcontext,\n\t\t\t\tpbr?.metallicRoughnessTexture?.index ?? 0,\n\t\t\t),\n\t\t\tnormal: asset.createTexture2D(context, gltfMaterial.normalTexture?.index ?? 0),\n\t\t\tocclusion: asset.createTexture2D(context, gltfMaterial.occlusionTexture?.index ?? 0),\n\t\t\temission: asset.createTexture2D(context, gltfMaterial.emissiveTexture?.index ?? 0),\n\t\t\tskybox,\n\t\t},\n\t});\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry: asset.makeGeometry(),\n\t\ttransfo: asset.createTransfoFromNode(asset.getNode(0)),\n\t\tmaterial,\n\t});"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdMaterialGltf,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterSkybox,\n\tTgdPainterState,\n\tTgdTextureCube,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport HelmetURL from \"@/assets/mesh/helmet.glb\";\nimport PosX from \"@/assets/cubemap/1024/warehouse/posX.webp\";\nimport PosY from \"@/assets/cubemap/1024/warehouse/posY.webp\";\nimport PosZ from \"@/assets/cubemap/1024/warehouse/posZ.webp\";\nimport NegX from \"@/assets/cubemap/1024/warehouse/negX.webp\";\nimport NegY from \"@/assets/cubemap/1024/warehouse/negY.webp\";\nimport NegZ from \"@/assets/cubemap/1024/warehouse/negZ.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 1024,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t});\n\tconst { helmet: asset } = assets.glb;\n\tconst gltfMaterial = asset.getMaterial(0);\n\tconst pbr = gltfMaterial.pbrMetallicRoughness;\n\tconst material = new TgdMaterialGltf({\n\t\ttextures: {\n\t\t\talbedo: asset.createTexture2D(context, pbr?.baseColorTexture?.index ?? 0),\n\t\t\t// glTF stores roughness in GREEN and metallic in BLUE.\n\t\t\tmetallicRoughness: asset.createTexture2D(\n\t\t\t\tcontext,\n\t\t\t\tpbr?.metallicRoughnessTexture?.index ?? 0,\n\t\t\t),\n\t\t\tnormal: asset.createTexture2D(context, gltfMaterial.normalTexture?.index ?? 0),\n\t\t\tocclusion: asset.createTexture2D(context, gltfMaterial.occlusionTexture?.index ?? 0),\n\t\t\temission: asset.createTexture2D(context, gltfMaterial.emissiveTexture?.index ?? 0),\n\t\t\tskybox,\n\t\t},\n\t});\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry: asset.makeGeometry(),\n\t\ttransfo: asset.createTransfoFromNode(asset.getNode(0)),\n\t\tmaterial,\n\t});\n\tcontext.camera.fitSpaceAtTarget(2.2, 2.2);\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { depth: 1 }),\n\t\tnew TgdPainterSkybox(context, {\n\t\t\tcamera: context.camera,\n\t\t\ttexture: skybox,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [mesh],\n\t\t}),\n\t);\n\tcontext.paint();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{ glb: { helmet: HelmetURL } }}\n\t\t\toptions={{ alpha: false }}\n\t\t\tcontroller={{ inertiaOrbit: 1000 }}\n\t\t\tgizmo\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_gltf_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_gltf/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_gltf/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/_gltf/index.tsx",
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
58982(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _gltf__rspack_import_1 = __webpack_require__(91241);
/* import */ var _from__rspack_import_2 = __webpack_require__(69994);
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
        p: "p",
        pre: "pre",
        span: "span"
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "glTF material"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdMaterialGltf"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 6,
                        columnNumber: 1
                    }, this),
                    " is a physically based material that uses the textures of a glTF file\n(albedo, normal, metallic/roughness, occlusion and emission) and a cube texture for the\nimage based lighting."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "It is the default material of ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterMeshGltf"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 10,
                        columnNumber: 31
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "There are two ways of creating this material."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "With the constructor"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "You give every texture yourself. This is the way to go if you want to pick\nthe textures from different places, or to replace some of them."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 16,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_gltf__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 19,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: [
                    "With ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdMaterialGltf.from()"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The static function ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "from()"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 23,
                        columnNumber: 21
                    }, this),
                    " reads the glTF material of a mesh primitive\nand creates all the textures for you. You just tell it which mesh\n(",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "meshIndexOrName"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 25,
                        columnNumber: 2
                    }, this),
                    ", defaults to ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "0"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 25,
                        columnNumber: 33
                    }, this),
                    ") and which primitive (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "primitiveIndex"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 25,
                        columnNumber: 59
                    }, this),
                    ", defaults to ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "0"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 25,
                        columnNumber: 89
                    }, this),
                    ") to use."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 23,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Textures missing in the asset are replaced by 1x1 textures filled with sensible defaults\n(the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "baseColorFactor"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 28,
                        columnNumber: 6
                    }, this),
                    " for the albedo, a flat normal, no emission, ...).\nIf you don't provide a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "skybox"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                        lineNumber: 29,
                        columnNumber: 24
                    }, this),
                    ", a random bluish one is created."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 27,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        " material = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdMaterialGltf"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "from"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        "(context, {\n\tdata,\n\t",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "meshIndexOrName"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        ",\n\t",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "primitiveIndex"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
                        }, this),
                        ",\n\tskybox,\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                    lineNumber: 31,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 31,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_from__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 40,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 42,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                    lineNumber: 44,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
                lineNumber: 44,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/gltf/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9nbHRmX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZS1iMDAyNTkuZGJhODQ5MWMwNjMzMzNlNy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvZ2x0Zi9fZnJvbS9mcm9tLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsdGYvX2Zyb20vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsdGYvX2dsdGYvZ2x0Zi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9nbHRmL19nbHRmL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9nbHRmL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZE1hdGVyaWFsR2x0Zixcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclNreWJveCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlQ3ViZSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IEhlbG1ldFVSTCBmcm9tIFwiQC9hc3NldHMvbWVzaC9oZWxtZXQuZ2xiXCI7XG5pbXBvcnQgUG9zWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NYLndlYnBcIjtcbmltcG9ydCBQb3NZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1kud2VicFwiO1xuaW1wb3J0IFBvc1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWi53ZWJwXCI7XG5pbXBvcnQgTmVnWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdYLndlYnBcIjtcbmltcG9ydCBOZWdZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1kud2VicFwiO1xuaW1wb3J0IE5lZ1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWi53ZWJwXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Ly8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuXHRjb25zdCBza3lib3ggPSBUZ2RUZXh0dXJlQ3ViZS5sYXp5TG9hZChjb250ZXh0LCB7XG5cdFx0c2l6ZTogMTAyNCxcblx0XHRwb3NYOiBQb3NYLFxuXHRcdHBvc1k6IFBvc1ksXG5cdFx0cG9zWjogUG9zWixcblx0XHRuZWdYOiBOZWdYLFxuXHRcdG5lZ1k6IE5lZ1ksXG5cdFx0bmVnWjogTmVnWixcblx0fSk7XG5cdGNvbnN0IHsgaGVsbWV0OiBkYXRhIH0gPSBhc3NldHMuZ2xiO1xuXHQvLyBBbGwgdGhlIHRleHR1cmVzIGFyZSByZWFkIGZyb20gdGhlIGdsVEYgbWF0ZXJpYWxcblx0Ly8gb2YgdGhlIGZpcnN0IHByaW1pdGl2ZSBvZiB0aGUgZmlyc3QgbWVzaC5cblx0Y29uc3QgbWF0ZXJpYWwgPSBUZ2RNYXRlcmlhbEdsdGYuZnJvbShjb250ZXh0LCB7XG5cdFx0ZGF0YSxcblx0XHRtZXNoSW5kZXhPck5hbWU6IDAsXG5cdFx0cHJpbWl0aXZlSW5kZXg6IDAsXG5cdFx0c2t5Ym94LFxuXHR9KTtcblx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG5cdFx0Z2VvbWV0cnk6IGRhdGEubWFrZUdlb21ldHJ5KCksXG5cdFx0dHJhbnNmbzogZGF0YS5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoZGF0YS5nZXROb2RlKDApKSxcblx0XHRtYXRlcmlhbCxcblx0fSk7XG5cdC8vICNlbmRcblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLjIsIDIuMik7XG5cdGNvbnRleHQuYWRkKFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcblx0XHRuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7XG5cdFx0XHRjYW1lcmE6IGNvbnRleHQuY2FtZXJhLFxuXHRcdFx0dGV4dHVyZTogc2t5Ym94LFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwibGVzc1wiLFxuXHRcdFx0Y3VsbDogXCJiYWNrXCIsXG5cdFx0XHRjaGlsZHJlbjogW21lc2hdLFxuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBhaW50KCk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3sgZ2xiOiB7IGhlbG1ldDogSGVsbWV0VVJMIH0gfX1cblx0XHRcdG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19XG5cdFx0XHRjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuXHRcdFx0Z2l6bW9cblx0XHQvPlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vZnJvbS5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcXG5cXHRcXHRzaXplOiAxMDI0LFxcblxcdFxcdHBvc1g6IFBvc1gsXFxuXFx0XFx0cG9zWTogUG9zWSxcXG5cXHRcXHRwb3NaOiBQb3NaLFxcblxcdFxcdG5lZ1g6IE5lZ1gsXFxuXFx0XFx0bmVnWTogTmVnWSxcXG5cXHRcXHRuZWdaOiBOZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IHsgaGVsbWV0OiBkYXRhIH0gPSBhc3NldHMuZ2xiO1xcblxcdC8vIEFsbCB0aGUgdGV4dHVyZXMgYXJlIHJlYWQgZnJvbSB0aGUgZ2xURiBtYXRlcmlhbFxcblxcdC8vIG9mIHRoZSBmaXJzdCBwcmltaXRpdmUgb2YgdGhlIGZpcnN0IG1lc2guXFxuXFx0Y29uc3QgbWF0ZXJpYWwgPSBUZ2RNYXRlcmlhbEdsdGYuZnJvbShjb250ZXh0LCB7XFxuXFx0XFx0ZGF0YSxcXG5cXHRcXHRtZXNoSW5kZXhPck5hbWU6IDAsXFxuXFx0XFx0cHJpbWl0aXZlSW5kZXg6IDAsXFxuXFx0XFx0c2t5Ym94LFxcblxcdH0pO1xcblxcdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdGdlb21ldHJ5OiBkYXRhLm1ha2VHZW9tZXRyeSgpLFxcblxcdFxcdHRyYW5zZm86IGRhdGEuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGRhdGEuZ2V0Tm9kZSgwKSksXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RNYXRlcmlhbEdsdGYsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTa3lib3gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmVDdWJlLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvaGVsbWV0LmdsYlxcXCI7XFxuaW1wb3J0IFBvc1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NYLndlYnBcXFwiO1xcbmltcG9ydCBQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWS53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1oud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdYLndlYnBcXFwiO1xcbmltcG9ydCBOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWS53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1oud2VicFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcXG5cXHRcXHRzaXplOiAxMDI0LFxcblxcdFxcdHBvc1g6IFBvc1gsXFxuXFx0XFx0cG9zWTogUG9zWSxcXG5cXHRcXHRwb3NaOiBQb3NaLFxcblxcdFxcdG5lZ1g6IE5lZ1gsXFxuXFx0XFx0bmVnWTogTmVnWSxcXG5cXHRcXHRuZWdaOiBOZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IHsgaGVsbWV0OiBkYXRhIH0gPSBhc3NldHMuZ2xiO1xcblxcdC8vIEFsbCB0aGUgdGV4dHVyZXMgYXJlIHJlYWQgZnJvbSB0aGUgZ2xURiBtYXRlcmlhbFxcblxcdC8vIG9mIHRoZSBmaXJzdCBwcmltaXRpdmUgb2YgdGhlIGZpcnN0IG1lc2guXFxuXFx0Y29uc3QgbWF0ZXJpYWwgPSBUZ2RNYXRlcmlhbEdsdGYuZnJvbShjb250ZXh0LCB7XFxuXFx0XFx0ZGF0YSxcXG5cXHRcXHRtZXNoSW5kZXhPck5hbWU6IDAsXFxuXFx0XFx0cHJpbWl0aXZlSW5kZXg6IDAsXFxuXFx0XFx0c2t5Ym94LFxcblxcdH0pO1xcblxcdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdGdlb21ldHJ5OiBkYXRhLm1ha2VHZW9tZXRyeSgpLFxcblxcdFxcdHRyYW5zZm86IGRhdGEuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGRhdGEuZ2V0Tm9kZSgwKSksXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLjIsIDIuMik7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcXG5cXHRcXHRcXHRjYW1lcmE6IGNvbnRleHQuY2FtZXJhLFxcblxcdFxcdFxcdHRleHR1cmU6IHNreWJveCxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJiYWNrXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW21lc2hdLFxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGFzc2V0cz17eyBnbGI6IHsgaGVsbWV0OiBIZWxtZXRVUkwgfSB9fVxcblxcdFxcdFxcdG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19XFxuXFx0XFx0XFx0Y29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG5cXHRcXHRcXHRnaXptb1xcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkTWF0ZXJpYWxHbHRmLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU2t5Ym94LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmVDdWJlLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL2hlbG1ldC5nbGJcIjtcbmltcG9ydCBQb3NYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1gud2VicFwiO1xuaW1wb3J0IFBvc1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWS53ZWJwXCI7XG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NaLndlYnBcIjtcbmltcG9ydCBOZWdYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1gud2VicFwiO1xuaW1wb3J0IE5lZ1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWS53ZWJwXCI7XG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdaLndlYnBcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG5cdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcblx0XHRzaXplOiAxMDI0LFxuXHRcdHBvc1g6IFBvc1gsXG5cdFx0cG9zWTogUG9zWSxcblx0XHRwb3NaOiBQb3NaLFxuXHRcdG5lZ1g6IE5lZ1gsXG5cdFx0bmVnWTogTmVnWSxcblx0XHRuZWdaOiBOZWdaLFxuXHR9KTtcblx0Y29uc3QgeyBoZWxtZXQ6IGFzc2V0IH0gPSBhc3NldHMuZ2xiO1xuXHRjb25zdCBnbHRmTWF0ZXJpYWwgPSBhc3NldC5nZXRNYXRlcmlhbCgwKTtcblx0Y29uc3QgcGJyID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzO1xuXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsdGYoe1xuXHRcdHRleHR1cmVzOiB7XG5cdFx0XHRhbGJlZG86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBwYnI/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDApLFxuXHRcdFx0Ly8gZ2xURiBzdG9yZXMgcm91Z2huZXNzIGluIEdSRUVOIGFuZCBtZXRhbGxpYyBpbiBCTFVFLlxuXHRcdFx0bWV0YWxsaWNSb3VnaG5lc3M6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChcblx0XHRcdFx0Y29udGV4dCxcblx0XHRcdFx0cGJyPy5tZXRhbGxpY1JvdWdobmVzc1RleHR1cmU/LmluZGV4ID8/IDAsXG5cdFx0XHQpLFxuXHRcdFx0bm9ybWFsOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDApLFxuXHRcdFx0b2NjbHVzaW9uOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDApLFxuXHRcdFx0ZW1pc3Npb246IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwuZW1pc3NpdmVUZXh0dXJlPy5pbmRleCA/PyAwKSxcblx0XHRcdHNreWJveCxcblx0XHR9LFxuXHR9KTtcblx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG5cdFx0Z2VvbWV0cnk6IGFzc2V0Lm1ha2VHZW9tZXRyeSgpLFxuXHRcdHRyYW5zZm86IGFzc2V0LmNyZWF0ZVRyYW5zZm9Gcm9tTm9kZShhc3NldC5nZXROb2RlKDApKSxcblx0XHRtYXRlcmlhbCxcblx0fSk7XG5cdC8vICNlbmRcblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLjIsIDIuMik7XG5cdGNvbnRleHQuYWRkKFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcblx0XHRuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7XG5cdFx0XHRjYW1lcmE6IGNvbnRleHQuY2FtZXJhLFxuXHRcdFx0dGV4dHVyZTogc2t5Ym94LFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwibGVzc1wiLFxuXHRcdFx0Y3VsbDogXCJiYWNrXCIsXG5cdFx0XHRjaGlsZHJlbjogW21lc2hdLFxuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBhaW50KCk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3sgZ2xiOiB7IGhlbG1ldDogSGVsbWV0VVJMIH0gfX1cblx0XHRcdG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19XG5cdFx0XHRjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuXHRcdFx0Z2l6bW9cblx0XHQvPlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vZ2x0Zi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcXG5cXHRcXHRzaXplOiAxMDI0LFxcblxcdFxcdHBvc1g6IFBvc1gsXFxuXFx0XFx0cG9zWTogUG9zWSxcXG5cXHRcXHRwb3NaOiBQb3NaLFxcblxcdFxcdG5lZ1g6IE5lZ1gsXFxuXFx0XFx0bmVnWTogTmVnWSxcXG5cXHRcXHRuZWdaOiBOZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IHsgaGVsbWV0OiBhc3NldCB9ID0gYXNzZXRzLmdsYjtcXG5cXHRjb25zdCBnbHRmTWF0ZXJpYWwgPSBhc3NldC5nZXRNYXRlcmlhbCgwKTtcXG5cXHRjb25zdCBwYnIgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M7XFxuXFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxHbHRmKHtcXG5cXHRcXHR0ZXh0dXJlczoge1xcblxcdFxcdFxcdGFsYmVkbzogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIHBicj8uYmFzZUNvbG9yVGV4dHVyZT8uaW5kZXggPz8gMCksXFxuXFx0XFx0XFx0Ly8gZ2xURiBzdG9yZXMgcm91Z2huZXNzIGluIEdSRUVOIGFuZCBtZXRhbGxpYyBpbiBCTFVFLlxcblxcdFxcdFxcdG1ldGFsbGljUm91Z2huZXNzOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoXFxuXFx0XFx0XFx0XFx0Y29udGV4dCxcXG5cXHRcXHRcXHRcXHRwYnI/Lm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZT8uaW5kZXggPz8gMCxcXG5cXHRcXHRcXHQpLFxcblxcdFxcdFxcdG5vcm1hbDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGdsdGZNYXRlcmlhbC5ub3JtYWxUZXh0dXJlPy5pbmRleCA/PyAwKSxcXG5cXHRcXHRcXHRvY2NsdXNpb246IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwub2NjbHVzaW9uVGV4dHVyZT8uaW5kZXggPz8gMCksXFxuXFx0XFx0XFx0ZW1pc3Npb246IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwuZW1pc3NpdmVUZXh0dXJlPy5pbmRleCA/PyAwKSxcXG5cXHRcXHRcXHRza3lib3gsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuXFx0XFx0dHJhbnNmbzogYXNzZXQuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGFzc2V0LmdldE5vZGUoMCkpLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkTWF0ZXJpYWxHbHRmLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU2t5Ym94LFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUZXh0dXJlQ3ViZSxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuaW1wb3J0IEhlbG1ldFVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL2hlbG1ldC5nbGJcXFwiO1xcbmltcG9ydCBQb3NYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWC53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1kud2VicFxcXCI7XFxuaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NaLndlYnBcXFwiO1xcbmltcG9ydCBOZWdYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWC53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1kud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdaLndlYnBcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBza3lib3ggPSBUZ2RUZXh0dXJlQ3ViZS5sYXp5TG9hZChjb250ZXh0LCB7XFxuXFx0XFx0c2l6ZTogMTAyNCxcXG5cXHRcXHRwb3NYOiBQb3NYLFxcblxcdFxcdHBvc1k6IFBvc1ksXFxuXFx0XFx0cG9zWjogUG9zWixcXG5cXHRcXHRuZWdYOiBOZWdYLFxcblxcdFxcdG5lZ1k6IE5lZ1ksXFxuXFx0XFx0bmVnWjogTmVnWixcXG5cXHR9KTtcXG5cXHRjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGI7XFxuXFx0Y29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMCk7XFxuXFx0Y29uc3QgcGJyID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzO1xcblxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2x0Zih7XFxuXFx0XFx0dGV4dHVyZXM6IHtcXG5cXHRcXHRcXHRhbGJlZG86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBwYnI/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDApLFxcblxcdFxcdFxcdC8vIGdsVEYgc3RvcmVzIHJvdWdobmVzcyBpbiBHUkVFTiBhbmQgbWV0YWxsaWMgaW4gQkxVRS5cXG5cXHRcXHRcXHRtZXRhbGxpY1JvdWdobmVzczogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKFxcblxcdFxcdFxcdFxcdGNvbnRleHQsXFxuXFx0XFx0XFx0XFx0cGJyPy5tZXRhbGxpY1JvdWdobmVzc1RleHR1cmU/LmluZGV4ID8/IDAsXFxuXFx0XFx0XFx0KSxcXG5cXHRcXHRcXHRub3JtYWw6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwubm9ybWFsVGV4dHVyZT8uaW5kZXggPz8gMCksXFxuXFx0XFx0XFx0b2NjbHVzaW9uOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDApLFxcblxcdFxcdFxcdGVtaXNzaW9uOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgZ2x0Zk1hdGVyaWFsLmVtaXNzaXZlVGV4dHVyZT8uaW5kZXggPz8gMCksXFxuXFx0XFx0XFx0c2t5Ym94LFxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnk6IGFzc2V0Lm1ha2VHZW9tZXRyeSgpLFxcblxcdFxcdHRyYW5zZm86IGFzc2V0LmNyZWF0ZVRyYW5zZm9Gcm9tTm9kZShhc3NldC5nZXROb2RlKDApKSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuMiwgMi4yKTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xcblxcdFxcdFxcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXFxuXFx0XFx0XFx0dGV4dHVyZTogc2t5Ym94LFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcImJhY2tcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbbWVzaF0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7IGdsYjogeyBoZWxtZXQ6IEhlbG1ldFVSTCB9IH19XFxuXFx0XFx0XFx0b3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX1cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIlRnZE1hdGVyaWFsR2x0ZiIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoIiwiVGdkUGFpbnRlclNreWJveCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmVDdWJlIiwiVmlldyIsIkhlbG1ldFVSTCIsIlBvc1giLCJQb3NZIiwiUG9zWiIsIk5lZ1giLCJOZWdZIiwiTmVnWiIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwic2t5Ym94IiwiX2Fzc2V0c19nbGIiLCJkYXRhIiwibWF0ZXJpYWwiLCJtZXNoIiwiRGVtbyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIl9wYnJfYmFzZUNvbG9yVGV4dHVyZSIsIl9wYnJfbWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9ub3JtYWxUZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9vY2NsdXNpb25UZXh0dXJlIiwiX2dsdGZNYXRlcmlhbF9lbWlzc2l2ZVRleHR1cmUiLCJhc3NldCIsImdsdGZNYXRlcmlhbCIsInBiciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNPMUk7QUFDa0M7QUFFVDtBQUNZO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUU3RCxTQUFTYyxLQUFLQyxPQUFtQixFQUFFQyxNQUFjO0lBQ2hELDRCQUE0QjtJQUM1QixJQUFNQyxTQUFTWix1REFBdUIsQ0FBQ1UsU0FBUztRQUMvQyxNQUFNO1FBQ04sTUFBTVAseURBQUlBO1FBQ1YsTUFBTUMseURBQUlBO1FBQ1YsTUFBTUMseURBQUlBO1FBQ1YsTUFBTUMseURBQUlBO1FBQ1YsTUFBTUMseURBQUlBO1FBQ1YsTUFBTUMseURBQUlBO0lBQ1g7SUFDQSxJQUF5QkssY0FBQUEsT0FBTyxHQUFHLEVBQW5CQyxPQUFTRCxZQUFqQjtJQUNSLG1EQUFtRDtJQUNuRCw0Q0FBNEM7SUFDNUMsSUFBTUUsV0FBV3BCLG9EQUFvQixDQUFDZSxTQUFTO1FBQzlDSSxNQUFBQTtRQUNBLGlCQUFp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