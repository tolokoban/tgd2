"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_material_gltf_page_mdx-src_components_demo_CodeViewer_CodeViewer_module-b00259"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9nbHRmX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZS1iMDAyNTkuYjAwNGU0ZmZiZmI2YzI5Zi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9nbHRmL19mcm9tL2Zyb20uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvZ2x0Zi9fZnJvbS9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvZ2x0Zi9fZ2x0Zi9nbHRmLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsdGYvX2dsdGYvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2dsdGYvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkTWF0ZXJpYWxHbHRmLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU2t5Ym94LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmVDdWJlLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL2hlbG1ldC5nbGJcIjtcbmltcG9ydCBQb3NYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1gud2VicFwiO1xuaW1wb3J0IFBvc1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWS53ZWJwXCI7XG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NaLndlYnBcIjtcbmltcG9ydCBOZWdYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1gud2VicFwiO1xuaW1wb3J0IE5lZ1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWS53ZWJwXCI7XG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdaLndlYnBcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG5cdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcblx0XHRzaXplOiAxMDI0LFxuXHRcdHBvc1g6IFBvc1gsXG5cdFx0cG9zWTogUG9zWSxcblx0XHRwb3NaOiBQb3NaLFxuXHRcdG5lZ1g6IE5lZ1gsXG5cdFx0bmVnWTogTmVnWSxcblx0XHRuZWdaOiBOZWdaLFxuXHR9KTtcblx0Y29uc3QgeyBoZWxtZXQ6IGRhdGEgfSA9IGFzc2V0cy5nbGI7XG5cdC8vIEFsbCB0aGUgdGV4dHVyZXMgYXJlIHJlYWQgZnJvbSB0aGUgZ2xURiBtYXRlcmlhbFxuXHQvLyBvZiB0aGUgZmlyc3QgcHJpbWl0aXZlIG9mIHRoZSBmaXJzdCBtZXNoLlxuXHRjb25zdCBtYXRlcmlhbCA9IFRnZE1hdGVyaWFsR2x0Zi5mcm9tKGNvbnRleHQsIHtcblx0XHRkYXRhLFxuXHRcdG1lc2hJbmRleE9yTmFtZTogMCxcblx0XHRwcmltaXRpdmVJbmRleDogMCxcblx0XHRza3lib3gsXG5cdH0pO1xuXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRnZW9tZXRyeTogZGF0YS5tYWtlR2VvbWV0cnkoKSxcblx0XHR0cmFuc2ZvOiBkYXRhLmNyZWF0ZVRyYW5zZm9Gcm9tTm9kZShkYXRhLmdldE5vZGUoMCkpLFxuXHRcdG1hdGVyaWFsLFxuXHR9KTtcblx0Ly8gI2VuZFxuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuMiwgMi4yKTtcblx0Y29udGV4dC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcblx0XHRcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXG5cdFx0XHR0ZXh0dXJlOiBza3lib3gsXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0XHRjdWxsOiBcImJhY2tcIixcblx0XHRcdGNoaWxkcmVuOiBbbWVzaF0sXG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGFpbnQoKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17eyBnbGI6IHsgaGVsbWV0OiBIZWxtZXRVUkwgfSB9fVxuXHRcdFx0b3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX1cblx0XHRcdGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XG5cdFx0XHRnaXptb1xuXHRcdC8+XG5cdCk7XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9mcm9tLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiXFx0Y29uc3Qgc2t5Ym94ID0gVGdkVGV4dHVyZUN1YmUubGF6eUxvYWQoY29udGV4dCwge1xcblxcdFxcdHNpemU6IDEwMjQsXFxuXFx0XFx0cG9zWDogUG9zWCxcXG5cXHRcXHRwb3NZOiBQb3NZLFxcblxcdFxcdHBvc1o6IFBvc1osXFxuXFx0XFx0bmVnWDogTmVnWCxcXG5cXHRcXHRuZWdZOiBOZWdZLFxcblxcdFxcdG5lZ1o6IE5lZ1osXFxuXFx0fSk7XFxuXFx0Y29uc3QgeyBoZWxtZXQ6IGRhdGEgfSA9IGFzc2V0cy5nbGI7XFxuXFx0Ly8gQWxsIHRoZSB0ZXh0dXJlcyBhcmUgcmVhZCBmcm9tIHRoZSBnbFRGIG1hdGVyaWFsXFxuXFx0Ly8gb2YgdGhlIGZpcnN0IHByaW1pdGl2ZSBvZiB0aGUgZmlyc3QgbWVzaC5cXG5cXHRjb25zdCBtYXRlcmlhbCA9IFRnZE1hdGVyaWFsR2x0Zi5mcm9tKGNvbnRleHQsIHtcXG5cXHRcXHRkYXRhLFxcblxcdFxcdG1lc2hJbmRleE9yTmFtZTogMCxcXG5cXHRcXHRwcmltaXRpdmVJbmRleDogMCxcXG5cXHRcXHRza3lib3gsXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnk6IGRhdGEubWFrZUdlb21ldHJ5KCksXFxuXFx0XFx0dHJhbnNmbzogZGF0YS5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoZGF0YS5nZXROb2RlKDApKSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZE1hdGVyaWFsR2x0ZixcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclNreWJveCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZUN1YmUsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmltcG9ydCBIZWxtZXRVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9oZWxtZXQuZ2xiXFxcIjtcXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1gud2VicFxcXCI7XFxuaW1wb3J0IFBvc1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NZLndlYnBcXFwiO1xcbmltcG9ydCBQb3NaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWi53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1gud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdZLndlYnBcXFwiO1xcbmltcG9ydCBOZWdaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWi53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3Qgc2t5Ym94ID0gVGdkVGV4dHVyZUN1YmUubGF6eUxvYWQoY29udGV4dCwge1xcblxcdFxcdHNpemU6IDEwMjQsXFxuXFx0XFx0cG9zWDogUG9zWCxcXG5cXHRcXHRwb3NZOiBQb3NZLFxcblxcdFxcdHBvc1o6IFBvc1osXFxuXFx0XFx0bmVnWDogTmVnWCxcXG5cXHRcXHRuZWdZOiBOZWdZLFxcblxcdFxcdG5lZ1o6IE5lZ1osXFxuXFx0fSk7XFxuXFx0Y29uc3QgeyBoZWxtZXQ6IGRhdGEgfSA9IGFzc2V0cy5nbGI7XFxuXFx0Ly8gQWxsIHRoZSB0ZXh0dXJlcyBhcmUgcmVhZCBmcm9tIHRoZSBnbFRGIG1hdGVyaWFsXFxuXFx0Ly8gb2YgdGhlIGZpcnN0IHByaW1pdGl2ZSBvZiB0aGUgZmlyc3QgbWVzaC5cXG5cXHRjb25zdCBtYXRlcmlhbCA9IFRnZE1hdGVyaWFsR2x0Zi5mcm9tKGNvbnRleHQsIHtcXG5cXHRcXHRkYXRhLFxcblxcdFxcdG1lc2hJbmRleE9yTmFtZTogMCxcXG5cXHRcXHRwcmltaXRpdmVJbmRleDogMCxcXG5cXHRcXHRza3lib3gsXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnk6IGRhdGEubWFrZUdlb21ldHJ5KCksXFxuXFx0XFx0dHJhbnNmbzogZGF0YS5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoZGF0YS5nZXROb2RlKDApKSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuMiwgMi4yKTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xcblxcdFxcdFxcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXFxuXFx0XFx0XFx0dGV4dHVyZTogc2t5Ym94LFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcImJhY2tcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbbWVzaF0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7IGdsYjogeyBoZWxtZXQ6IEhlbG1ldFVSTCB9IH19XFxuXFx0XFx0XFx0b3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX1cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RNYXRlcmlhbEdsdGYsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJTa3lib3gsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGV4dHVyZUN1YmUsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmltcG9ydCBIZWxtZXRVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvaGVsbWV0LmdsYlwiO1xuaW1wb3J0IFBvc1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWC53ZWJwXCI7XG5pbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NZLndlYnBcIjtcbmltcG9ydCBQb3NaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1oud2VicFwiO1xuaW1wb3J0IE5lZ1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWC53ZWJwXCI7XG5pbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdZLndlYnBcIjtcbmltcG9ydCBOZWdaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1oud2VicFwiO1xuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdC8vICNiZWdpbiBJbml0aWFsaXppbmcgV2ViR0xcblx0Y29uc3Qgc2t5Ym94ID0gVGdkVGV4dHVyZUN1YmUubGF6eUxvYWQoY29udGV4dCwge1xuXHRcdHNpemU6IDEwMjQsXG5cdFx0cG9zWDogUG9zWCxcblx0XHRwb3NZOiBQb3NZLFxuXHRcdHBvc1o6IFBvc1osXG5cdFx0bmVnWDogTmVnWCxcblx0XHRuZWdZOiBOZWdZLFxuXHRcdG5lZ1o6IE5lZ1osXG5cdH0pO1xuXHRjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGI7XG5cdGNvbnN0IGdsdGZNYXRlcmlhbCA9IGFzc2V0LmdldE1hdGVyaWFsKDApO1xuXHRjb25zdCBwYnIgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M7XG5cdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2x0Zih7XG5cdFx0dGV4dHVyZXM6IHtcblx0XHRcdGFsYmVkbzogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIHBicj8uYmFzZUNvbG9yVGV4dHVyZT8uaW5kZXggPz8gMCksXG5cdFx0XHQvLyBnbFRGIHN0b3JlcyByb3VnaG5lc3MgaW4gR1JFRU4gYW5kIG1ldGFsbGljIGluIEJMVUUuXG5cdFx0XHRtZXRhbGxpY1JvdWdobmVzczogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKFxuXHRcdFx0XHRjb250ZXh0LFxuXHRcdFx0XHRwYnI/Lm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZT8uaW5kZXggPz8gMCxcblx0XHRcdCksXG5cdFx0XHRub3JtYWw6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwubm9ybWFsVGV4dHVyZT8uaW5kZXggPz8gMCksXG5cdFx0XHRvY2NsdXNpb246IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwub2NjbHVzaW9uVGV4dHVyZT8uaW5kZXggPz8gMCksXG5cdFx0XHRlbWlzc2lvbjogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4ID8/IDApLFxuXHRcdFx0c2t5Ym94LFxuXHRcdH0sXG5cdH0pO1xuXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXG5cdFx0dHJhbnNmbzogYXNzZXQuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGFzc2V0LmdldE5vZGUoMCkpLFxuXHRcdG1hdGVyaWFsLFxuXHR9KTtcblx0Ly8gI2VuZFxuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDIuMiwgMi4yKTtcblx0Y29udGV4dC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcblx0XHRcdGNhbWVyYTogY29udGV4dC5jYW1lcmEsXG5cdFx0XHR0ZXh0dXJlOiBza3lib3gsXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0XHRjdWxsOiBcImJhY2tcIixcblx0XHRcdGNoaWxkcmVuOiBbbWVzaF0sXG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGFpbnQoKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17eyBnbGI6IHsgaGVsbWV0OiBIZWxtZXRVUkwgfSB9fVxuXHRcdFx0b3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX1cblx0XHRcdGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XG5cdFx0XHRnaXptb1xuXHRcdC8+XG5cdCk7XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9nbHRmLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiXFx0Y29uc3Qgc2t5Ym94ID0gVGdkVGV4dHVyZUN1YmUubGF6eUxvYWQoY29udGV4dCwge1xcblxcdFxcdHNpemU6IDEwMjQsXFxuXFx0XFx0cG9zWDogUG9zWCxcXG5cXHRcXHRwb3NZOiBQb3NZLFxcblxcdFxcdHBvc1o6IFBvc1osXFxuXFx0XFx0bmVnWDogTmVnWCxcXG5cXHRcXHRuZWdZOiBOZWdZLFxcblxcdFxcdG5lZ1o6IE5lZ1osXFxuXFx0fSk7XFxuXFx0Y29uc3QgeyBoZWxtZXQ6IGFzc2V0IH0gPSBhc3NldHMuZ2xiO1xcblxcdGNvbnN0IGdsdGZNYXRlcmlhbCA9IGFzc2V0LmdldE1hdGVyaWFsKDApO1xcblxcdGNvbnN0IHBiciA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcztcXG5cXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsdGYoe1xcblxcdFxcdHRleHR1cmVzOiB7XFxuXFx0XFx0XFx0YWxiZWRvOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgcGJyPy5iYXNlQ29sb3JUZXh0dXJlPy5pbmRleCA/PyAwKSxcXG5cXHRcXHRcXHQvLyBnbFRGIHN0b3JlcyByb3VnaG5lc3MgaW4gR1JFRU4gYW5kIG1ldGFsbGljIGluIEJMVUUuXFxuXFx0XFx0XFx0bWV0YWxsaWNSb3VnaG5lc3M6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChcXG5cXHRcXHRcXHRcXHRjb250ZXh0LFxcblxcdFxcdFxcdFxcdHBicj8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwLFxcblxcdFxcdFxcdCksXFxuXFx0XFx0XFx0bm9ybWFsOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDApLFxcblxcdFxcdFxcdG9jY2x1c2lvbjogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGdsdGZNYXRlcmlhbC5vY2NsdXNpb25UZXh0dXJlPy5pbmRleCA/PyAwKSxcXG5cXHRcXHRcXHRlbWlzc2lvbjogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4ID8/IDApLFxcblxcdFxcdFxcdHNreWJveCxcXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdGdlb21ldHJ5OiBhc3NldC5tYWtlR2VvbWV0cnkoKSxcXG5cXHRcXHR0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RNYXRlcmlhbEdsdGYsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTa3lib3gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmVDdWJlLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvaGVsbWV0LmdsYlxcXCI7XFxuaW1wb3J0IFBvc1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NYLndlYnBcXFwiO1xcbmltcG9ydCBQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWS53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1oud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdYLndlYnBcXFwiO1xcbmltcG9ydCBOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWS53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1oud2VicFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcXG5cXHRcXHRzaXplOiAxMDI0LFxcblxcdFxcdHBvc1g6IFBvc1gsXFxuXFx0XFx0cG9zWTogUG9zWSxcXG5cXHRcXHRwb3NaOiBQb3NaLFxcblxcdFxcdG5lZ1g6IE5lZ1gsXFxuXFx0XFx0bmVnWTogTmVnWSxcXG5cXHRcXHRuZWdaOiBOZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IHsgaGVsbWV0OiBhc3NldCB9ID0gYXNzZXRzLmdsYjtcXG5cXHRjb25zdCBnbHRmTWF0ZXJpYWwgPSBhc3NldC5nZXRNYXRlcmlhbCgwKTtcXG5cXHRjb25zdCBwYnIgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M7XFxuXFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxHbHRmKHtcXG5cXHRcXHR0ZXh0dXJlczoge1xcblxcdFxcdFxcdGFsYmVkbzogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIHBicj8uYmFzZUNvbG9yVGV4dHVyZT8uaW5kZXggPz8gMCksXFxuXFx0XFx0XFx0Ly8gZ2xURiBzdG9yZXMgcm91Z2huZXNzIGluIEdSRUVOIGFuZCBtZXRhbGxpYyBpbiBCTFVFLlxcblxcdFxcdFxcdG1ldGFsbGljUm91Z2huZXNzOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoXFxuXFx0XFx0XFx0XFx0Y29udGV4dCxcXG5cXHRcXHRcXHRcXHRwYnI/Lm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZT8uaW5kZXggPz8gMCxcXG5cXHRcXHRcXHQpLFxcblxcdFxcdFxcdG5vcm1hbDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGdsdGZNYXRlcmlhbC5ub3JtYWxUZXh0dXJlPy5pbmRleCA/PyAwKSxcXG5cXHRcXHRcXHRvY2NsdXNpb246IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwub2NjbHVzaW9uVGV4dHVyZT8uaW5kZXggPz8gMCksXFxuXFx0XFx0XFx0ZW1pc3Npb246IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBnbHRmTWF0ZXJpYWwuZW1pc3NpdmVUZXh0dXJlPy5pbmRleCA/PyAwKSxcXG5cXHRcXHRcXHRza3lib3gsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuXFx0XFx0dHJhbnNmbzogYXNzZXQuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGFzc2V0LmdldE5vZGUoMCkpLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMi4yLCAyLjIpO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7XFxuXFx0XFx0XFx0Y2FtZXJhOiBjb250ZXh0LmNhbWVyYSxcXG5cXHRcXHRcXHR0ZXh0dXJlOiBza3lib3gsXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwiYmFja1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFttZXNoXSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRhc3NldHM9e3sgZ2xiOiB7IGhlbG1ldDogSGVsbWV0VVJMIH0gfX1cXG5cXHRcXHRcXHRvcHRpb25zPXt7IGFscGhhOiBmYWxzZSB9fVxcblxcdFxcdFxcdGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiVGdkTWF0ZXJpYWxHbHRmIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU2t5Ym94IiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZUN1YmUiLCJWaWV3IiwiSGVsbWV0VVJMIiwiUG9zWCIsIlBvc1kiLCJQb3NaIiwiTmVnWCIsIk5lZ1kiLCJOZWdaIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJza3lib3giLCJfYXNzZXRzX2dsYiIsImRhdGEiLCJtYXRlcmlhbCIsIm1lc2giLCJEZW1vIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiX3Bicl9iYXNlQ29sb3JUZXh0dXJlIiwiX3Bicl9tZXRhbGxpY1JvdWdobmVzc1RleHR1cmUiLCJfZ2x0Zk1hdGVyaWFsX25vcm1hbFRleHR1cmUiLCJfZ2x0Zk1hdGVyaWFsX29jY2x1c2lvblRleHR1cmUiLCJfZ2x0Zk1hdGVyaWFsX2VtaXNzaXZlVGV4dHVyZSIsImFzc2V0IiwiZ2x0Zk1hdGVyaWFsIiwicGJyIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ08xSTtBQUNrQztBQUVUO0FBQ1k7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBRTdELFNBQVNjLEtBQUtDLE9BQW1CLEVBQUVDLE1BQWM7SUFDaEQsNEJBQTRCO0lBQzVCLElBQU1DLFNBQVNaLHVEQUF1QixDQUFDVSxTQUFTO1FBQy9DLE1BQU07UUFDTixNQUFNUCx5REFBSUE7UUFDVixNQUFNQyx5REFBSUE7UUFDVixNQUFNQyx5REFBSUE7UUFDVixNQUFNQyx5REFBSUE7UUFDVixNQUFNQyx5REFBSUE7UUFDVixNQUFNQyx5REFBSUE7SUFDWDtJQUNBLElBQXlCSyxjQUFBQSxPQUFPLEdBQUcsRUFBbkJDLE9BQVNELFlBQWpCO0lBQ1IsbURBQW1EO0lBQ25ELDRDQUE0QztJQUM1QyxJQUFNRSxXQUFXcEIsb0RBQW9CLENBQUNlLFNBQVM7UUFDOUNJLE1BQUFBO1FBQ0EsaUJBQWlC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