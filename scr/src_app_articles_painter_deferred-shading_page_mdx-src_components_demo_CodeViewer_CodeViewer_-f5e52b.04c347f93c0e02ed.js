"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_deferred-shading_page_mdx-src_components_demo_CodeViewer_CodeViewer_-f5e52b"], {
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
63458(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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






function init(context, assets, refGroups) {
    var _ref, _ref1, _ref2, _ref3;
    var _gltfMaterial_pbrMetallicRoughness_baseColorTexture, _gltfMaterial_pbrMetallicRoughness, _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture, _gltfMaterial_pbrMetallicRoughness1, _gltfMaterial_occlusionTexture, _gltfMaterial_normalTexture, _gltfMaterial_emissiveTexture;
    // #begin Initializing WebGL
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialFaceOrientation();
    // Metallic grows from left to right, and specular from top to bottom.
    // Roughness and baked AO keep their default values (0.5 and 1.0).
    var box = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox(),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                0,
                0
            ],
            distance: 2
        }),
        visible: true,
        material: material,
        textures: {
            metallic: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
                load: (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateGradientHorizontal)(64, [
                    "#000",
                    "#fff"
                ])
            }),
            specular: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
                load: (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateCreateGradientvertical)(64, [
                    "#000",
                    "#fff"
                ])
            })
        }
    };
    // The helmet comes with glTF PBR textures:
    // - metallicRoughnessTexture: metallic in BLUE, roughness in GREEN.
    // - occlusionTexture: baked ambient occlusion in RED.
    // - normalTexture: normal map that bends the normals to simulate bumps.
    // - emissiveTexture: color of the light emitted by the surface.
    //   The geometry has no tangents, so they are computed from the UV coordinates.
    // The `...Channel` attributes tell which channel to read in each texture (RED by default).
    // There is no specular texture in this file: the default value (0.5) is used.
    var _assets_glb = assets.glb, asset = _assets_glb.helmet;
    var gltfMaterial = asset.getMaterial(0);
    var indexBaseColor = (_ref = (_gltfMaterial_pbrMetallicRoughness = gltfMaterial.pbrMetallicRoughness) === null || _gltfMaterial_pbrMetallicRoughness === void 0 ? void 0 : (_gltfMaterial_pbrMetallicRoughness_baseColorTexture = _gltfMaterial_pbrMetallicRoughness.baseColorTexture) === null || _gltfMaterial_pbrMetallicRoughness_baseColorTexture === void 0 ? void 0 : _gltfMaterial_pbrMetallicRoughness_baseColorTexture.index) !== null && _ref !== void 0 ? _ref : 0;
    var indexMetallicRoughness = (_ref1 = (_gltfMaterial_pbrMetallicRoughness1 = gltfMaterial.pbrMetallicRoughness) === null || _gltfMaterial_pbrMetallicRoughness1 === void 0 ? void 0 : (_gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture = _gltfMaterial_pbrMetallicRoughness1.metallicRoughnessTexture) === null || _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture === void 0 ? void 0 : _gltfMaterial_pbrMetallicRoughness_metallicRoughnessTexture.index) !== null && _ref1 !== void 0 ? _ref1 : 0;
    var indexOcclusion = (_ref2 = (_gltfMaterial_occlusionTexture = gltfMaterial.occlusionTexture) === null || _gltfMaterial_occlusionTexture === void 0 ? void 0 : _gltfMaterial_occlusionTexture.index) !== null && _ref2 !== void 0 ? _ref2 : 0;
    var indexNormals = (_ref3 = (_gltfMaterial_normalTexture = gltfMaterial.normalTexture) === null || _gltfMaterial_normalTexture === void 0 ? void 0 : _gltfMaterial_normalTexture.index) !== null && _ref3 !== void 0 ? _ref3 : 0;
    // The emission texture is optional in glTF.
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
    var meshes = [
        box,
        helmet
    ];
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: meshes
    });
    var makeBackground = function makeBackground(texture) {
        return new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterBackground(context, {
                texture: texture,
                scaleY: -1
            })
        ]);
    };
    var groups = {
        scene: makeBackground(deferred.textureAlbedo),
        normals: makeBackground(deferred.textureNormals),
        depth: new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: deferred.textureDepth,
                filters: [
                    makeFilterLinearDepth(context)
                ],
                flipY: true
            })
        ]),
        albedo: makeBackground(deferred.textureAlbedo),
        material: makeBackground(deferred.textureMetallicRoughnessSpecularBakedAO),
        emission: makeBackground(deferred.textureEmission)
    };
    refGroups.current = groups;
    applyMode(groups, "scene");
    context.add(deferred, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.22,
            0,
            1
        ],
        depth: 1
    }), // The scene is the albedo texture, blended over the clear color.
    new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "alpha",
        children: [
            groups.scene
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "off",
        children: [
            groups.depth,
            groups.normals,
            groups.albedo,
            groups.material,
            groups.emission
        ]
    }), function(_time, delta) {
        box.transfo.orbitAroundX(delta * 0.71).orbitAroundY(delta * 0.94);
    });
    // A short depth range makes the linearized depth easier to see.
    context.camera.near = 1;
    context.camera.far = 20;
    context.camera.fitSpaceAtTarget(5, 5);
    context.play();
// #end
}
function Demo() {
    var refContext = react__rspack_import_3_default().useRef(null);
    var refGroups = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState("scene"), 2), mode = _React_useState[0], setMode = _React_useState[1];
    var handleModeChange = function handleModeChange(value) {
        setMode(value);
        var context = refContext.current;
        var groups = refGroups.current;
        if (!context || !groups) return;
        applyMode(groups, value);
        context.paint();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            refContext.current = context;
            init(context, assets, refGroups);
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
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                value: mode,
                onChange: handleModeChange,
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "scene"
                    }, "scene", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                        lineNumber: 154,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "normals"
                    }, "normals", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                        lineNumber: 155,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "depth"
                    }, "depth", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                        lineNumber: 156,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "albedo"
                    }, "albedo", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                        lineNumber: 157,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "material"
                    }, "material", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                        lineNumber: 158,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "emission"
                    }, "emission", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                        lineNumber: 159,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
                lineNumber: 153,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
            lineNumber: 152,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/deferred-shading.demo.tsx",
        lineNumber: 144,
        columnNumber: 9
    }, this);
}
// #begin applyMode()
/**
 * Show the scene, or one of the textures of the deferred shading.
 */ function applyMode(groups, mode) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.keys(groups)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var key = _step.value;
            groups[key].active = key === mode;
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
// #begin makeFilterLinearDepth()
/**
 * The depth texture is not linear with a perspective camera.
 * This filter unprojects it to show the distance from the camera
 * between 0 (near plane) and 1 (far plane).
 */ function makeFilterLinearDepth(context) {
    return new _tolokoban_tgd__rspack_import_1.TgdFilter({
        uniforms: {
            uniProjectionMatrixInverse: "mat4",
            uniNear: "float",
            uniFar: "float"
        },
        fragmentShaderCode: [
            "float depth = texture(uniTexture, varUV).r;",
            "vec4 p = uniProjectionMatrixInverse * vec4(0.0, 0.0, depth * 2.0 - 1.0, 1.0);",
            "float z = (-p.z / p.w - uniNear) / (uniFar - uniNear);",
            "FragColor = vec4(vec3(z), 1.0);"
        ],
        setUniforms: function setUniforms(param) {
            var program = param.program;
            var camera = context.camera;
            program.uniformMatrix4fv("uniProjectionMatrixInverse", camera.matrixProjectionInverse);
            program.uniform1f("uniNear", camera.near);
            program.uniform1f("uniFar", camera.far);
        }
    });
} // #end


},
71445(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _deferred_shading_demo__rspack_import_2 = __webpack_require__(63458);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    const material = new TgdMaterialFaceOrientation()\n    // Metallic grows from left to right, and specular from top to bottom.\n    // Roughness and baked AO keep their default values (0.5 and 1.0).\n    const box: TgdMeshWithTextures = {\n        geometry: new TgdGeometryBox(),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 2 }),\n        visible: true,\n        material,\n        textures: {\n            metallic: new TgdTexture2D(context, {\n                load: tgdCanvasCreateGradientHorizontal(64, [\"#000\", \"#fff\"]),\n            }),\n            specular: new TgdTexture2D(context, {\n                load: tgdCanvasCreateCreateGradientvertical(64, [\"#000\", \"#fff\"]),\n            }),\n        },\n    }\n    // The helmet comes with glTF PBR textures:\n    // - metallicRoughnessTexture: metallic in BLUE, roughness in GREEN.\n    // - occlusionTexture: baked ambient occlusion in RED.\n    // - normalTexture: normal map that bends the normals to simulate bumps.\n    // - emissiveTexture: color of the light emitted by the surface.\n    //   The geometry has no tangents, so they are computed from the UV coordinates.\n    // The `...Channel` attributes tell which channel to read in each texture (RED by default).\n    // There is no specular texture in this file: the default value (0.5) is used.\n    const { helmet: asset } = assets.glb\n    const gltfMaterial = asset.getMaterial(0)\n    const indexBaseColor = gltfMaterial.pbrMetallicRoughness?.baseColorTexture?.index ?? 0\n    const indexMetallicRoughness = gltfMaterial.pbrMetallicRoughness?.metallicRoughnessTexture?.index ?? 0\n    const indexOcclusion = gltfMaterial.occlusionTexture?.index ?? 0\n    const indexNormals = gltfMaterial.normalTexture?.index ?? 0\n    // The emission texture is optional in glTF.\n    const indexEmission = gltfMaterial.emissiveTexture?.index\n    const textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness)\n    const helmet: TgdMeshWithTextures = {\n        geometry: asset.makeGeometry(),\n        transfo: asset.createTransfoFromNode(asset.getNode(0)),\n        visible: true,\n        material: new TgdMaterialFlatTexture({\n            texture: asset.createTexture2D(context, indexBaseColor),\n        }),\n        textures: {\n            normals: asset.createTexture2D(context, indexNormals),\n            metallic: textureMetallicRoughness,\n            metallicChannel: \"b\",\n            roughness: textureMetallicRoughness,\n            roughnessChannel: \"g\",\n            bakedAO: asset.createTexture2D(context, indexOcclusion),\n            bakedAOChannel: \"r\",\n            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission),\n        },\n    }\n    const meshes = [box, helmet]\n    const deferred = new TgdPainterDeferredShading(context, { meshes })\n    const makeBackground = (texture: TgdTexture2D) =>\n        new TgdPainterGroup([new TgdPainterBackground(context, { texture, scaleY: -1 })])\n    const groups: Groups = {\n        scene: makeBackground(deferred.textureAlbedo),\n        normals: makeBackground(deferred.textureNormals),\n        depth: new TgdPainterGroup([\n            new TgdPainterFilter(context, {\n                texture: deferred.textureDepth,\n                filters: [makeFilterLinearDepth(context)],\n                flipY: true,\n            }),\n        ]),\n        albedo: makeBackground(deferred.textureAlbedo),\n        material: makeBackground(deferred.textureMetallicRoughnessSpecularBakedAO),\n        emission: makeBackground(deferred.textureEmission),\n    }\n    refGroups.current = groups\n    applyMode(groups, \"scene\")\n    context.add(\n        deferred,\n        new TgdPainterClear(context, { color: [0.3, 0.22, 0, 1], depth: 1 }),\n        // The scene is the albedo texture, blended over the clear color.\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [groups.scene],\n        }),\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"off\",\n            children: [groups.depth, groups.normals, groups.albedo, groups.material, groups.emission],\n        }),\n        (_time, delta) => {\n            box.transfo.orbitAroundX(delta * 0.71).orbitAroundY(delta * 0.94)\n        },\n    )\n    // A short depth range makes the linearized depth easier to see.\n    context.camera.near = 1\n    context.camera.far = 20\n    context.camera.fitSpaceAtTarget(5, 5)\n    context.play()",
    "applyMode()": "/**\n * Show the scene, or one of the textures of the deferred shading.\n */\nfunction applyMode(groups: Groups, mode: Mode) {\n    for (const key of Object.keys(groups) as Mode[]) {\n        groups[key].active = key === mode\n    }\n}",
    "makeFilterLinearDepth()": "/**\n * The depth texture is not linear with a perspective camera.\n * This filter unprojects it to show the distance from the camera\n * between 0 (near plane) and 1 (far plane).\n */\nfunction makeFilterLinearDepth(context: TgdContext) {\n    return new TgdFilter({\n        uniforms: {\n            uniProjectionMatrixInverse: \"mat4\",\n            uniNear: \"float\",\n            uniFar: \"float\",\n        },\n        fragmentShaderCode: [\n            \"float depth = texture(uniTexture, varUV).r;\",\n            \"vec4 p = uniProjectionMatrixInverse * vec4(0.0, 0.0, depth * 2.0 - 1.0, 1.0);\",\n            \"float z = (-p.z / p.w - uniNear) / (uniFar - uniNear);\",\n            \"FragColor = vec4(vec3(z), 1.0);\",\n        ],\n        setUniforms: ({ program }) => {\n            const { camera } = context\n            program.uniformMatrix4fv(\"uniProjectionMatrixInverse\", camera.matrixProjectionInverse)\n            program.uniform1f(\"uniNear\", camera.near)\n            program.uniform1f(\"uniFar\", camera.far)\n        },\n    })\n}"
};
var FULL = "import {\n    type TgdContext,\n    TgdFilter,\n    TgdGeometryBox,\n    TgdMaterialFaceOrientation,\n    TgdMaterialFlatTexture,\n    type TgdMeshWithTextures,\n    TgdPainterBackground,\n    TgdPainterClear,\n    TgdPainterDeferredShading,\n    TgdPainterFilter,\n    TgdPainterGroup,\n    TgdPainterState,\n    TgdTexture2D,\n    TgdTransfo,\n    tgdCanvasCreateCreateGradientvertical,\n    tgdCanvasCreateGradientHorizontal,\n} from \"@tolokoban/tgd\"\nimport { ViewOptions, ViewPanel } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport HelmetURL from \"@/assets/mesh/helmet.glb\"\n\ntype Mode = \"scene\" | \"normals\" | \"depth\" | \"albedo\" | \"material\" | \"emission\"\n\ntype Groups = Record<Mode, TgdPainterGroup>\n\nfunction init(context: TgdContext, assets: Assets, refGroups: { current: Groups | null }) {\n    const material = new TgdMaterialFaceOrientation()\n    // Metallic grows from left to right, and specular from top to bottom.\n    // Roughness and baked AO keep their default values (0.5 and 1.0).\n    const box: TgdMeshWithTextures = {\n        geometry: new TgdGeometryBox(),\n        transfo: new TgdTransfo({ position: [0, 0, 0], distance: 2 }),\n        visible: true,\n        material,\n        textures: {\n            metallic: new TgdTexture2D(context, {\n                load: tgdCanvasCreateGradientHorizontal(64, [\"#000\", \"#fff\"]),\n            }),\n            specular: new TgdTexture2D(context, {\n                load: tgdCanvasCreateCreateGradientvertical(64, [\"#000\", \"#fff\"]),\n            }),\n        },\n    }\n    // The helmet comes with glTF PBR textures:\n    // - metallicRoughnessTexture: metallic in BLUE, roughness in GREEN.\n    // - occlusionTexture: baked ambient occlusion in RED.\n    // - normalTexture: normal map that bends the normals to simulate bumps.\n    // - emissiveTexture: color of the light emitted by the surface.\n    //   The geometry has no tangents, so they are computed from the UV coordinates.\n    // The `...Channel` attributes tell which channel to read in each texture (RED by default).\n    // There is no specular texture in this file: the default value (0.5) is used.\n    const { helmet: asset } = assets.glb\n    const gltfMaterial = asset.getMaterial(0)\n    const indexBaseColor = gltfMaterial.pbrMetallicRoughness?.baseColorTexture?.index ?? 0\n    const indexMetallicRoughness = gltfMaterial.pbrMetallicRoughness?.metallicRoughnessTexture?.index ?? 0\n    const indexOcclusion = gltfMaterial.occlusionTexture?.index ?? 0\n    const indexNormals = gltfMaterial.normalTexture?.index ?? 0\n    // The emission texture is optional in glTF.\n    const indexEmission = gltfMaterial.emissiveTexture?.index\n    const textureMetallicRoughness = asset.createTexture2D(context, indexMetallicRoughness)\n    const helmet: TgdMeshWithTextures = {\n        geometry: asset.makeGeometry(),\n        transfo: asset.createTransfoFromNode(asset.getNode(0)),\n        visible: true,\n        material: new TgdMaterialFlatTexture({\n            texture: asset.createTexture2D(context, indexBaseColor),\n        }),\n        textures: {\n            normals: asset.createTexture2D(context, indexNormals),\n            metallic: textureMetallicRoughness,\n            metallicChannel: \"b\",\n            roughness: textureMetallicRoughness,\n            roughnessChannel: \"g\",\n            bakedAO: asset.createTexture2D(context, indexOcclusion),\n            bakedAOChannel: \"r\",\n            emission: indexEmission === undefined ? undefined : asset.createTexture2D(context, indexEmission),\n        },\n    }\n    const meshes = [box, helmet]\n    const deferred = new TgdPainterDeferredShading(context, { meshes })\n    const makeBackground = (texture: TgdTexture2D) =>\n        new TgdPainterGroup([new TgdPainterBackground(context, { texture, scaleY: -1 })])\n    const groups: Groups = {\n        scene: makeBackground(deferred.textureAlbedo),\n        normals: makeBackground(deferred.textureNormals),\n        depth: new TgdPainterGroup([\n            new TgdPainterFilter(context, {\n                texture: deferred.textureDepth,\n                filters: [makeFilterLinearDepth(context)],\n                flipY: true,\n            }),\n        ]),\n        albedo: makeBackground(deferred.textureAlbedo),\n        material: makeBackground(deferred.textureMetallicRoughnessSpecularBakedAO),\n        emission: makeBackground(deferred.textureEmission),\n    }\n    refGroups.current = groups\n    applyMode(groups, \"scene\")\n    context.add(\n        deferred,\n        new TgdPainterClear(context, { color: [0.3, 0.22, 0, 1], depth: 1 }),\n        // The scene is the albedo texture, blended over the clear color.\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"alpha\",\n            children: [groups.scene],\n        }),\n        new TgdPainterState(context, {\n            depth: \"off\",\n            cull: \"off\",\n            blend: \"off\",\n            children: [groups.depth, groups.normals, groups.albedo, groups.material, groups.emission],\n        }),\n        (_time, delta) => {\n            box.transfo.orbitAroundX(delta * 0.71).orbitAroundY(delta * 0.94)\n        },\n    )\n    // A short depth range makes the linearized depth easier to see.\n    context.camera.near = 1\n    context.camera.far = 20\n    context.camera.fitSpaceAtTarget(5, 5)\n    context.play()\n}\n\nexport default function Demo() {\n    const refContext = React.useRef<TgdContext | null>(null)\n    const refGroups = React.useRef<Groups | null>(null)\n    const [mode, setMode] = React.useState<Mode>(\"scene\")\n    const handleModeChange = (value: Mode) => {\n        setMode(value)\n        const context = refContext.current\n        const groups = refGroups.current\n        if (!context || !groups) return\n\n        applyMode(groups, value)\n        context.paint()\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                refContext.current = context\n                init(context, assets, refGroups)\n            }}\n            assets={{ glb: { helmet: HelmetURL } }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\">\n                <ViewOptions value={mode} onChange={handleModeChange}>\n                    <div key=\"scene\">scene</div>\n                    <div key=\"normals\">normals</div>\n                    <div key=\"depth\">depth</div>\n                    <div key=\"albedo\">albedo</div>\n                    <div key=\"material\">material</div>\n                    <div key=\"emission\">emission</div>\n                </ViewOptions>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * Show the scene, or one of the textures of the deferred shading.\n */\nfunction applyMode(groups: Groups, mode: Mode) {\n    for (const key of Object.keys(groups) as Mode[]) {\n        groups[key].active = key === mode\n    }\n}\n\n/**\n * The depth texture is not linear with a perspective camera.\n * This filter unprojects it to show the distance from the camera\n * between 0 (near plane) and 1 (far plane).\n */\nfunction makeFilterLinearDepth(context: TgdContext) {\n    return new TgdFilter({\n        uniforms: {\n            uniProjectionMatrixInverse: \"mat4\",\n            uniNear: \"float\",\n            uniFar: \"float\",\n        },\n        fragmentShaderCode: [\n            \"float depth = texture(uniTexture, varUV).r;\",\n            \"vec4 p = uniProjectionMatrixInverse * vec4(0.0, 0.0, depth * 2.0 - 1.0, 1.0);\",\n            \"float z = (-p.z / p.w - uniNear) / (uniFar - uniNear);\",\n            \"FragColor = vec4(vec3(z), 1.0);\",\n        ],\n        setUniforms: ({ program }) => {\n            const { camera } = context\n            program.uniformMatrix4fv(\"uniProjectionMatrixInverse\", camera.matrixProjectionInverse)\n            program.uniform1f(\"uniNear\", camera.near)\n            program.uniform1f(\"uniFar\", camera.far)\n        },\n    })\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_deferred_shading_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/_deferred-shading/index.tsx",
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
31427(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _deferred_shading__rspack_import_1 = __webpack_require__(71445);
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
        strong: "strong",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterDeferredShading.html",
                    children: "TgdPainterDeferredShading"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Framebuffer that holds the surface normals, the depth, the albedo, the material parameters and the emission of meshes,\nseen from the camera of the context. The five textures are rendered in a single pass.\nIt is the first pass of a deferred shading pipeline."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_deferred_shading__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureNormals"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 11,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "RGB10_A2"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 11,
                                columnNumber: 21
                            }, this),
                            ") holds the normals in the camera space, encoded as ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "N * 0.5 + 0.5"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 11,
                                columnNumber: 83
                            }, this),
                            ".\nThe alpha channel is 1 where a mesh has been painted, and 0 elsewhere."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 11,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureDepth"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 13,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "DEPTH_COMPONENT24"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 13,
                                columnNumber: 19
                            }, this),
                            ") is the depth buffer of the pass. It holds the window depth,\nbetween 0 (near plane) and 1 (far plane), which is ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "not linear"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 14,
                                columnNumber: 54
                            }, this),
                            " with a perspective camera.\nUnproject it with the inverse projection matrix to get the position in the camera space:\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "vec4 p = uniProjectionMatrixInverse * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0); vec3 pos = p.xyz / p.w;"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 16,
                                columnNumber: 3
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 13,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureAlbedo"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 17,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "RGBA8"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 17,
                                columnNumber: 20
                            }, this),
                            ") holds the color computed by the material of each mesh.\nUse an unlit material if you want the pure albedo, without any lighting."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureMetallicRoughnessSpecularBakedAO"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 19,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "RGBA8"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 19,
                                columnNumber: 46
                            }, this),
                            ") holds the metallic (R), roughness (G),\nspecular (B) and baked ambient occlusion (A) of each mesh. They are read from the optional ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textures"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 20,
                                columnNumber: 94
                            }, this),
                            "\nof a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "TgdMeshWithTextures"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 21,
                                columnNumber: 8
                            }, this),
                            ", in the RED channel unless ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "metallicChannel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 21,
                                columnNumber: 57
                            }, this),
                            ", ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "roughnessChannel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 21,
                                columnNumber: 76
                            }, this),
                            ",\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "specularChannel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 22,
                                columnNumber: 3
                            }, this),
                            " or ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "bakedAOChannel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 22,
                                columnNumber: 24
                            }, this),
                            " says otherwise. A missing texture uses the default value:\nmetallic 0.0, roughness 0.5, specular 0.5 and baked AO 1.0."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "textureEmission"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 24,
                                columnNumber: 3
                            }, this),
                            " (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "RGBA8"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 24,
                                columnNumber: 22
                            }, this),
                            ") holds the color of the light emitted by each mesh, read from the optional\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "emission"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 25,
                                columnNumber: 3
                            }, this),
                            " texture of a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "TgdMeshWithTextures"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 25,
                                columnNumber: 27
                            }, this),
                            ". It is ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "(0, 0, 0, 1)"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                                lineNumber: 25,
                                columnNumber: 56
                            }, this),
                            " when the texture is missing."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 24,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "As in ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainterMeshes"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 27,
                        columnNumber: 7
                    }, this),
                    ", a mesh without ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "material"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 27,
                        columnNumber: 42
                    }, this),
                    " uses the one of its closest ancestor,\nand it is not painted if there is none."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Use the buttons to see the scene, the normals, the depth (linearized), the albedo, the material parameters or the emission.\nThe box has a metallic texture (from left to right) and a specular one (from top to bottom),\nwhile the helmet takes its metallic, roughness, baked AO and emission from the textures of its GLB file.\nglTF stores metallic in the BLUE channel and roughness in the GREEN channel of the same image,\nso the demo uses this texture twice, with ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "metallicChannel: \"b\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 34,
                        columnNumber: 43
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "roughnessChannel: \"g\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 34,
                        columnNumber: 70
                    }, this),
                    ".\nThe GLB file has no specular texture, so the helmet uses the default specular value."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 30,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Use ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/deferred-shading/lighting",
                        children: "TgdFilterDeferredShading"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 37,
                        columnNumber: 5
                    }, this),
                    " to compute the lighting from these textures."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 37,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Set the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "enableIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    " option to write the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "id"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 39,
                        columnNumber: 41
                    }, this),
                    " of the meshes in ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "textureIDs"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 39,
                        columnNumber: 63
                    }, this),
                    ", for ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/deferred-shading/picking",
                        children: "object picking"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                        lineNumber: 39,
                        columnNumber: 81
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 39,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 41,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/painter",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                    lineNumber: 43,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
                lineNumber: 43,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/deferred-shading/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9kZWZlcnJlZC1zaGFkaW5nX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyXy1mNWU1MmIuMDRjMzQ3ZjkzYzBlMDJlZC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9kZWZlcnJlZC1zaGFkaW5nL19kZWZlcnJlZC1zaGFkaW5nL2RlZmVycmVkLXNoYWRpbmcuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZGVmZXJyZWQtc2hhZGluZy9fZGVmZXJyZWQtc2hhZGluZy9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvZGVmZXJyZWQtc2hhZGluZy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkRmlsdGVyLFxuICAgIFRnZEdlb21ldHJ5Qm94LFxuICAgIFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxuICAgIFRnZE1hdGVyaWFsRmxhdFRleHR1cmUsXG4gICAgdHlwZSBUZ2RNZXNoV2l0aFRleHR1cmVzLFxuICAgIFRnZFBhaW50ZXJCYWNrZ3JvdW5kLFxuICAgIFRnZFBhaW50ZXJDbGVhcixcbiAgICBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXG4gICAgVGdkUGFpbnRlckdyb3VwLFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RUZXh0dXJlMkQsXG4gICAgVGdkVHJhbnNmbyxcbiAgICB0Z2RDYW52YXNDcmVhdGVDcmVhdGVHcmFkaWVudHZlcnRpY2FsLFxuICAgIHRnZENhbnZhc0NyZWF0ZUdyYWRpZW50SG9yaXpvbnRhbCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL2hlbG1ldC5nbGJcIlxuXG50eXBlIE1vZGUgPSBcInNjZW5lXCIgfCBcIm5vcm1hbHNcIiB8IFwiZGVwdGhcIiB8IFwiYWxiZWRvXCIgfCBcIm1hdGVyaWFsXCIgfCBcImVtaXNzaW9uXCJcblxudHlwZSBHcm91cHMgPSBSZWNvcmQ8TW9kZSwgVGdkUGFpbnRlckdyb3VwPlxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzLCByZWZHcm91cHM6IHsgY3VycmVudDogR3JvdXBzIHwgbnVsbCB9KSB7XG4gICAgLy8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKClcbiAgICAvLyBNZXRhbGxpYyBncm93cyBmcm9tIGxlZnQgdG8gcmlnaHQsIGFuZCBzcGVjdWxhciBmcm9tIHRvcCB0byBib3R0b20uXG4gICAgLy8gUm91Z2huZXNzIGFuZCBiYWtlZCBBTyBrZWVwIHRoZWlyIGRlZmF1bHQgdmFsdWVzICgwLjUgYW5kIDEuMCkuXG4gICAgY29uc3QgYm94OiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICAgIG1hdGVyaWFsLFxuICAgICAgICB0ZXh0dXJlczoge1xuICAgICAgICAgICAgbWV0YWxsaWM6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuICAgICAgICAgICAgICAgIGxvYWQ6IHRnZENhbnZhc0NyZWF0ZUdyYWRpZW50SG9yaXpvbnRhbCg2NCwgW1wiIzAwMFwiLCBcIiNmZmZcIl0pLFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBzcGVjdWxhcjogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCg2NCwgW1wiIzAwMFwiLCBcIiNmZmZcIl0pLFxuICAgICAgICAgICAgfSksXG4gICAgICAgIH0sXG4gICAgfVxuICAgIC8vIFRoZSBoZWxtZXQgY29tZXMgd2l0aCBnbFRGIFBCUiB0ZXh0dXJlczpcbiAgICAvLyAtIG1ldGFsbGljUm91Z2huZXNzVGV4dHVyZTogbWV0YWxsaWMgaW4gQkxVRSwgcm91Z2huZXNzIGluIEdSRUVOLlxuICAgIC8vIC0gb2NjbHVzaW9uVGV4dHVyZTogYmFrZWQgYW1iaWVudCBvY2NsdXNpb24gaW4gUkVELlxuICAgIC8vIC0gbm9ybWFsVGV4dHVyZTogbm9ybWFsIG1hcCB0aGF0IGJlbmRzIHRoZSBub3JtYWxzIHRvIHNpbXVsYXRlIGJ1bXBzLlxuICAgIC8vIC0gZW1pc3NpdmVUZXh0dXJlOiBjb2xvciBvZiB0aGUgbGlnaHQgZW1pdHRlZCBieSB0aGUgc3VyZmFjZS5cbiAgICAvLyAgIFRoZSBnZW9tZXRyeSBoYXMgbm8gdGFuZ2VudHMsIHNvIHRoZXkgYXJlIGNvbXB1dGVkIGZyb20gdGhlIFVWIGNvb3JkaW5hdGVzLlxuICAgIC8vIFRoZSBgLi4uQ2hhbm5lbGAgYXR0cmlidXRlcyB0ZWxsIHdoaWNoIGNoYW5uZWwgdG8gcmVhZCBpbiBlYWNoIHRleHR1cmUgKFJFRCBieSBkZWZhdWx0KS5cbiAgICAvLyBUaGVyZSBpcyBubyBzcGVjdWxhciB0ZXh0dXJlIGluIHRoaXMgZmlsZTogdGhlIGRlZmF1bHQgdmFsdWUgKDAuNSkgaXMgdXNlZC5cbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcbiAgICBjb25zdCBnbHRmTWF0ZXJpYWwgPSBhc3NldC5nZXRNYXRlcmlhbCgwKVxuICAgIGNvbnN0IGluZGV4QmFzZUNvbG9yID0gZ2x0Zk1hdGVyaWFsLnBick1ldGFsbGljUm91Z2huZXNzPy5iYXNlQ29sb3JUZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgY29uc3QgaW5kZXhPY2NsdXNpb24gPSBnbHRmTWF0ZXJpYWwub2NjbHVzaW9uVGV4dHVyZT8uaW5kZXggPz8gMFxuICAgIGNvbnN0IGluZGV4Tm9ybWFscyA9IGdsdGZNYXRlcmlhbC5ub3JtYWxUZXh0dXJlPy5pbmRleCA/PyAwXG4gICAgLy8gVGhlIGVtaXNzaW9uIHRleHR1cmUgaXMgb3B0aW9uYWwgaW4gZ2xURi5cbiAgICBjb25zdCBpbmRleEVtaXNzaW9uID0gZ2x0Zk1hdGVyaWFsLmVtaXNzaXZlVGV4dHVyZT8uaW5kZXhcbiAgICBjb25zdCB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MgPSBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhNZXRhbGxpY1JvdWdobmVzcylcbiAgICBjb25zdCBoZWxtZXQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XG4gICAgICAgIGdlb21ldHJ5OiBhc3NldC5tYWtlR2VvbWV0cnkoKSxcbiAgICAgICAgdHJhbnNmbzogYXNzZXQuY3JlYXRlVHJhbnNmb0Zyb21Ob2RlKGFzc2V0LmdldE5vZGUoMCkpLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdFRleHR1cmUoe1xuICAgICAgICAgICAgdGV4dHVyZTogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4QmFzZUNvbG9yKSxcbiAgICAgICAgfSksXG4gICAgICAgIHRleHR1cmVzOiB7XG4gICAgICAgICAgICBub3JtYWxzOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhOb3JtYWxzKSxcbiAgICAgICAgICAgIG1ldGFsbGljOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXG4gICAgICAgICAgICBtZXRhbGxpY0NoYW5uZWw6IFwiYlwiLFxuICAgICAgICAgICAgcm91Z2huZXNzOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXG4gICAgICAgICAgICByb3VnaG5lc3NDaGFubmVsOiBcImdcIixcbiAgICAgICAgICAgIGJha2VkQU86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE9jY2x1c2lvbiksXG4gICAgICAgICAgICBiYWtlZEFPQ2hhbm5lbDogXCJyXCIsXG4gICAgICAgICAgICBlbWlzc2lvbjogaW5kZXhFbWlzc2lvbiA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4RW1pc3Npb24pLFxuICAgICAgICB9LFxuICAgIH1cbiAgICBjb25zdCBtZXNoZXMgPSBbYm94LCBoZWxtZXRdXG4gICAgY29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxuICAgIGNvbnN0IG1ha2VCYWNrZ3JvdW5kID0gKHRleHR1cmU6IFRnZFRleHR1cmUyRCkgPT5cbiAgICAgICAgbmV3IFRnZFBhaW50ZXJHcm91cChbbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHsgdGV4dHVyZSwgc2NhbGVZOiAtMSB9KV0pXG4gICAgY29uc3QgZ3JvdXBzOiBHcm91cHMgPSB7XG4gICAgICAgIHNjZW5lOiBtYWtlQmFja2dyb3VuZChkZWZlcnJlZC50ZXh0dXJlQWxiZWRvKSxcbiAgICAgICAgbm9ybWFsczogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMpLFxuICAgICAgICBkZXB0aDogbmV3IFRnZFBhaW50ZXJHcm91cChbXG4gICAgICAgICAgICBuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxuICAgICAgICAgICAgICAgIGZpbHRlcnM6IFttYWtlRmlsdGVyTGluZWFyRGVwdGgoY29udGV4dCldLFxuICAgICAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxuICAgICAgICAgICAgfSksXG4gICAgICAgIF0pLFxuICAgICAgICBhbGJlZG86IG1ha2VCYWNrZ3JvdW5kKGRlZmVycmVkLnRleHR1cmVBbGJlZG8pLFxuICAgICAgICBtYXRlcmlhbDogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPKSxcbiAgICAgICAgZW1pc3Npb246IG1ha2VCYWNrZ3JvdW5kKGRlZmVycmVkLnRleHR1cmVFbWlzc2lvbiksXG4gICAgfVxuICAgIHJlZkdyb3Vwcy5jdXJyZW50ID0gZ3JvdXBzXG4gICAgYXBwbHlNb2RlKGdyb3VwcywgXCJzY2VuZVwiKVxuICAgIGNvbnRleHQuYWRkKFxuICAgICAgICBkZWZlcnJlZCxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4zLCAwLjIyLCAwLCAxXSwgZGVwdGg6IDEgfSksXG4gICAgICAgIC8vIFRoZSBzY2VuZSBpcyB0aGUgYWxiZWRvIHRleHR1cmUsIGJsZW5kZWQgb3ZlciB0aGUgY2xlYXIgY29sb3IuXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuICAgICAgICAgICAgZGVwdGg6IFwib2ZmXCIsXG4gICAgICAgICAgICBjdWxsOiBcIm9mZlwiLFxuICAgICAgICAgICAgYmxlbmQ6IFwiYWxwaGFcIixcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbZ3JvdXBzLnNjZW5lXSxcbiAgICAgICAgfSksXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuICAgICAgICAgICAgZGVwdGg6IFwib2ZmXCIsXG4gICAgICAgICAgICBjdWxsOiBcIm9mZlwiLFxuICAgICAgICAgICAgYmxlbmQ6IFwib2ZmXCIsXG4gICAgICAgICAgICBjaGlsZHJlbjogW2dyb3Vwcy5kZXB0aCwgZ3JvdXBzLm5vcm1hbHMsIGdyb3Vwcy5hbGJlZG8sIGdyb3Vwcy5tYXRlcmlhbCwgZ3JvdXBzLmVtaXNzaW9uXSxcbiAgICAgICAgfSksXG4gICAgICAgIChfdGltZSwgZGVsdGEpID0+IHtcbiAgICAgICAgICAgIGJveC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuNzEpLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuOTQpXG4gICAgICAgIH0sXG4gICAgKVxuICAgIC8vIEEgc2hvcnQgZGVwdGggcmFuZ2UgbWFrZXMgdGhlIGxpbmVhcml6ZWQgZGVwdGggZWFzaWVyIHRvIHNlZS5cbiAgICBjb250ZXh0LmNhbWVyYS5uZWFyID0gMVxuICAgIGNvbnRleHQuY2FtZXJhLmZhciA9IDIwXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg1LCA1KVxuICAgIGNvbnRleHQucGxheSgpXG4gICAgLy8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgcmVmR3JvdXBzID0gUmVhY3QudXNlUmVmPEdyb3VwcyB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgW21vZGUsIHNldE1vZGVdID0gUmVhY3QudXNlU3RhdGU8TW9kZT4oXCJzY2VuZVwiKVxuICAgIGNvbnN0IGhhbmRsZU1vZGVDaGFuZ2UgPSAodmFsdWU6IE1vZGUpID0+IHtcbiAgICAgICAgc2V0TW9kZSh2YWx1ZSlcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxuICAgICAgICBjb25zdCBncm91cHMgPSByZWZHcm91cHMuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIWdyb3VwcykgcmV0dXJuXG5cbiAgICAgICAgYXBwbHlNb2RlKGdyb3VwcywgdmFsdWUpXG4gICAgICAgIGNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICA8Vmlld1xuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVmQ29udGV4dC5jdXJyZW50ID0gY29udGV4dFxuICAgICAgICAgICAgICAgIGluaXQoY29udGV4dCwgYXNzZXRzLCByZWZHcm91cHMpXG4gICAgICAgICAgICB9fVxuICAgICAgICAgICAgYXNzZXRzPXt7IGdsYjogeyBoZWxtZXQ6IEhlbG1ldFVSTCB9IH19XG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuICAgICAgICAgICAgZ2l6bW8+XG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XCJmbGV4XCIganVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIiBhbGlnbkl0ZW1zPVwiY2VudGVyXCIgZmxleFdyYXA9XCJ3cmFwXCI+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXttb2RlfSBvbkNoYW5nZT17aGFuZGxlTW9kZUNoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwic2NlbmVcIj5zY2VuZTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIm5vcm1hbHNcIj5ub3JtYWxzPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiZGVwdGhcIj5kZXB0aDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImFsYmVkb1wiPmFsYmVkbzwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIm1hdGVyaWFsXCI+bWF0ZXJpYWw8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJlbWlzc2lvblwiPmVtaXNzaW9uPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICA8L1ZpZXc+XG4gICAgKVxufVxuXG4vLyAjYmVnaW4gYXBwbHlNb2RlKClcbi8qKlxuICogU2hvdyB0aGUgc2NlbmUsIG9yIG9uZSBvZiB0aGUgdGV4dHVyZXMgb2YgdGhlIGRlZmVycmVkIHNoYWRpbmcuXG4gKi9cbmZ1bmN0aW9uIGFwcGx5TW9kZShncm91cHM6IEdyb3VwcywgbW9kZTogTW9kZSkge1xuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGdyb3VwcykgYXMgTW9kZVtdKSB7XG4gICAgICAgIGdyb3Vwc1trZXldLmFjdGl2ZSA9IGtleSA9PT0gbW9kZVxuICAgIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIG1ha2VGaWx0ZXJMaW5lYXJEZXB0aCgpXG4vKipcbiAqIFRoZSBkZXB0aCB0ZXh0dXJlIGlzIG5vdCBsaW5lYXIgd2l0aCBhIHBlcnNwZWN0aXZlIGNhbWVyYS5cbiAqIFRoaXMgZmlsdGVyIHVucHJvamVjdHMgaXQgdG8gc2hvdyB0aGUgZGlzdGFuY2UgZnJvbSB0aGUgY2FtZXJhXG4gKiBiZXR3ZWVuIDAgKG5lYXIgcGxhbmUpIGFuZCAxIChmYXIgcGxhbmUpLlxuICovXG5mdW5jdGlvbiBtYWtlRmlsdGVyTGluZWFyRGVwdGgoY29udGV4dDogVGdkQ29udGV4dCkge1xuICAgIHJldHVybiBuZXcgVGdkRmlsdGVyKHtcbiAgICAgICAgdW5pZm9ybXM6IHtcbiAgICAgICAgICAgIHVuaVByb2plY3Rpb25NYXRyaXhJbnZlcnNlOiBcIm1hdDRcIixcbiAgICAgICAgICAgIHVuaU5lYXI6IFwiZmxvYXRcIixcbiAgICAgICAgICAgIHVuaUZhcjogXCJmbG9hdFwiLFxuICAgICAgICB9LFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcbiAgICAgICAgICAgIFwiZmxvYXQgZGVwdGggPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1wiLFxuICAgICAgICAgICAgXCJ2ZWM0IHAgPSB1bmlQcm9qZWN0aW9uTWF0cml4SW52ZXJzZSAqIHZlYzQoMC4wLCAwLjAsIGRlcHRoICogMi4wIC0gMS4wLCAxLjApO1wiLFxuICAgICAgICAgICAgXCJmbG9hdCB6ID0gKC1wLnogLyBwLncgLSB1bmlOZWFyKSAvICh1bmlGYXIgLSB1bmlOZWFyKTtcIixcbiAgICAgICAgICAgIFwiRnJhZ0NvbG9yID0gdmVjNCh2ZWMzKHopLCAxLjApO1wiLFxuICAgICAgICBdLFxuICAgICAgICBzZXRVbmlmb3JtczogKHsgcHJvZ3JhbSB9KSA9PiB7XG4gICAgICAgICAgICBjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dFxuICAgICAgICAgICAgcHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFwidW5pUHJvamVjdGlvbk1hdHJpeEludmVyc2VcIiwgY2FtZXJhLm1hdHJpeFByb2plY3Rpb25JbnZlcnNlKVxuICAgICAgICAgICAgcHJvZ3JhbS51bmlmb3JtMWYoXCJ1bmlOZWFyXCIsIGNhbWVyYS5uZWFyKVxuICAgICAgICAgICAgcHJvZ3JhbS51bmlmb3JtMWYoXCJ1bmlGYXJcIiwgY2FtZXJhLmZhcilcbiAgICAgICAgfSxcbiAgICB9KVxufVxuLy8gI2VuZFxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vZGVmZXJyZWQtc2hhZGluZy5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbigpXFxuICAgIC8vIE1ldGFsbGljIGdyb3dzIGZyb20gbGVmdCB0byByaWdodCwgYW5kIHNwZWN1bGFyIGZyb20gdG9wIHRvIGJvdHRvbS5cXG4gICAgLy8gUm91Z2huZXNzIGFuZCBiYWtlZCBBTyBrZWVwIHRoZWlyIGRlZmF1bHQgdmFsdWVzICgwLjUgYW5kIDEuMCkuXFxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWwsXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG1ldGFsbGljOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlR3JhZGllbnRIb3Jpem9udGFsKDY0LCBbXFxcIiMwMDBcXFwiLCBcXFwiI2ZmZlxcXCJdKSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICBzcGVjdWxhcjogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGxvYWQ6IHRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwoNjQsIFtcXFwiIzAwMFxcXCIsIFxcXCIjZmZmXFxcIl0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICAvLyBUaGUgaGVsbWV0IGNvbWVzIHdpdGggZ2xURiBQQlIgdGV4dHVyZXM6XFxuICAgIC8vIC0gbWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlOiBtZXRhbGxpYyBpbiBCTFVFLCByb3VnaG5lc3MgaW4gR1JFRU4uXFxuICAgIC8vIC0gb2NjbHVzaW9uVGV4dHVyZTogYmFrZWQgYW1iaWVudCBvY2NsdXNpb24gaW4gUkVELlxcbiAgICAvLyAtIG5vcm1hbFRleHR1cmU6IG5vcm1hbCBtYXAgdGhhdCBiZW5kcyB0aGUgbm9ybWFscyB0byBzaW11bGF0ZSBidW1wcy5cXG4gICAgLy8gLSBlbWlzc2l2ZVRleHR1cmU6IGNvbG9yIG9mIHRoZSBsaWdodCBlbWl0dGVkIGJ5IHRoZSBzdXJmYWNlLlxcbiAgICAvLyAgIFRoZSBnZW9tZXRyeSBoYXMgbm8gdGFuZ2VudHMsIHNvIHRoZXkgYXJlIGNvbXB1dGVkIGZyb20gdGhlIFVWIGNvb3JkaW5hdGVzLlxcbiAgICAvLyBUaGUgYC4uLkNoYW5uZWxgIGF0dHJpYnV0ZXMgdGVsbCB3aGljaCBjaGFubmVsIHRvIHJlYWQgaW4gZWFjaCB0ZXh0dXJlIChSRUQgYnkgZGVmYXVsdCkuXFxuICAgIC8vIFRoZXJlIGlzIG5vIHNwZWN1bGFyIHRleHR1cmUgaW4gdGhpcyBmaWxlOiB0aGUgZGVmYXVsdCB2YWx1ZSAoMC41KSBpcyB1c2VkLlxcbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcXG4gICAgY29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMClcXG4gICAgY29uc3QgaW5kZXhCYXNlQ29sb3IgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4T2NjbHVzaW9uID0gZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhOb3JtYWxzID0gZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgLy8gVGhlIGVtaXNzaW9uIHRleHR1cmUgaXMgb3B0aW9uYWwgaW4gZ2xURi5cXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XFxuICAgIGNvbnN0IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyA9IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE1ldGFsbGljUm91Z2huZXNzKVxcbiAgICBjb25zdCBoZWxtZXQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhCYXNlQ29sb3IpLFxcbiAgICAgICAgfSksXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG5vcm1hbHM6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE5vcm1hbHMpLFxcbiAgICAgICAgICAgIG1ldGFsbGljOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcXFwiYlxcXCIsXFxuICAgICAgICAgICAgcm91Z2huZXNzOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXFxcImdcXFwiLFxcbiAgICAgICAgICAgIGJha2VkQU86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE9jY2x1c2lvbiksXFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFxcXCJyXFxcIixcXG4gICAgICAgICAgICBlbWlzc2lvbjogaW5kZXhFbWlzc2lvbiA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4RW1pc3Npb24pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICBjb25zdCBtZXNoZXMgPSBbYm94LCBoZWxtZXRdXFxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcXG4gICAgY29uc3QgbWFrZUJhY2tncm91bmQgPSAodGV4dHVyZTogVGdkVGV4dHVyZTJEKSA9PlxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJHcm91cChbbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHsgdGV4dHVyZSwgc2NhbGVZOiAtMSB9KV0pXFxuICAgIGNvbnN0IGdyb3VwczogR3JvdXBzID0ge1xcbiAgICAgICAgc2NlbmU6IG1ha2VCYWNrZ3JvdW5kKGRlZmVycmVkLnRleHR1cmVBbGJlZG8pLFxcbiAgICAgICAgbm9ybWFsczogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMpLFxcbiAgICAgICAgZGVwdGg6IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcbiAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbbWFrZUZpbHRlckxpbmVhckRlcHRoKGNvbnRleHQpXSxcXG4gICAgICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICBdKSxcXG4gICAgICAgIGFsYmVkbzogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZUFsYmVkbyksXFxuICAgICAgICBtYXRlcmlhbDogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPKSxcXG4gICAgICAgIGVtaXNzaW9uOiBtYWtlQmFja2dyb3VuZChkZWZlcnJlZC50ZXh0dXJlRW1pc3Npb24pLFxcbiAgICB9XFxuICAgIHJlZkdyb3Vwcy5jdXJyZW50ID0gZ3JvdXBzXFxuICAgIGFwcGx5TW9kZShncm91cHMsIFxcXCJzY2VuZVxcXCIpXFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjMsIDAuMjIsIDAsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgIC8vIFRoZSBzY2VuZSBpcyB0aGUgYWxiZWRvIHRleHR1cmUsIGJsZW5kZWQgb3ZlciB0aGUgY2xlYXIgY29sb3IuXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtncm91cHMuc2NlbmVdLFxcbiAgICAgICAgfSksXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbZ3JvdXBzLmRlcHRoLCBncm91cHMubm9ybWFscywgZ3JvdXBzLmFsYmVkbywgZ3JvdXBzLm1hdGVyaWFsLCBncm91cHMuZW1pc3Npb25dLFxcbiAgICAgICAgfSksXFxuICAgICAgICAoX3RpbWUsIGRlbHRhKSA9PiB7XFxuICAgICAgICAgICAgYm94LnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC43MSkub3JiaXRBcm91bmRZKGRlbHRhICogMC45NClcXG4gICAgICAgIH0sXFxuICAgIClcXG4gICAgLy8gQSBzaG9ydCBkZXB0aCByYW5nZSBtYWtlcyB0aGUgbGluZWFyaXplZCBkZXB0aCBlYXNpZXIgdG8gc2VlLlxcbiAgICBjb250ZXh0LmNhbWVyYS5uZWFyID0gMVxcbiAgICBjb250ZXh0LmNhbWVyYS5mYXIgPSAyMFxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDUsIDUpXFxuICAgIGNvbnRleHQucGxheSgpXCIsXCJhcHBseU1vZGUoKVwiOlwiLyoqXFxuICogU2hvdyB0aGUgc2NlbmUsIG9yIG9uZSBvZiB0aGUgdGV4dHVyZXMgb2YgdGhlIGRlZmVycmVkIHNoYWRpbmcuXFxuICovXFxuZnVuY3Rpb24gYXBwbHlNb2RlKGdyb3VwczogR3JvdXBzLCBtb2RlOiBNb2RlKSB7XFxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGdyb3VwcykgYXMgTW9kZVtdKSB7XFxuICAgICAgICBncm91cHNba2V5XS5hY3RpdmUgPSBrZXkgPT09IG1vZGVcXG4gICAgfVxcbn1cIixcIm1ha2VGaWx0ZXJMaW5lYXJEZXB0aCgpXCI6XCIvKipcXG4gKiBUaGUgZGVwdGggdGV4dHVyZSBpcyBub3QgbGluZWFyIHdpdGggYSBwZXJzcGVjdGl2ZSBjYW1lcmEuXFxuICogVGhpcyBmaWx0ZXIgdW5wcm9qZWN0cyBpdCB0byBzaG93IHRoZSBkaXN0YW5jZSBmcm9tIHRoZSBjYW1lcmFcXG4gKiBiZXR3ZWVuIDAgKG5lYXIgcGxhbmUpIGFuZCAxIChmYXIgcGxhbmUpLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VGaWx0ZXJMaW5lYXJEZXB0aChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuICAgIHJldHVybiBuZXcgVGdkRmlsdGVyKHtcXG4gICAgICAgIHVuaWZvcm1zOiB7XFxuICAgICAgICAgICAgdW5pUHJvamVjdGlvbk1hdHJpeEludmVyc2U6IFxcXCJtYXQ0XFxcIixcXG4gICAgICAgICAgICB1bmlOZWFyOiBcXFwiZmxvYXRcXFwiLFxcbiAgICAgICAgICAgIHVuaUZhcjogXFxcImZsb2F0XFxcIixcXG4gICAgICAgIH0sXFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXG4gICAgICAgICAgICBcXFwiZmxvYXQgZGVwdGggPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1xcXCIsXFxuICAgICAgICAgICAgXFxcInZlYzQgcCA9IHVuaVByb2plY3Rpb25NYXRyaXhJbnZlcnNlICogdmVjNCgwLjAsIDAuMCwgZGVwdGggKiAyLjAgLSAxLjAsIDEuMCk7XFxcIixcXG4gICAgICAgICAgICBcXFwiZmxvYXQgeiA9ICgtcC56IC8gcC53IC0gdW5pTmVhcikgLyAodW5pRmFyIC0gdW5pTmVhcik7XFxcIixcXG4gICAgICAgICAgICBcXFwiRnJhZ0NvbG9yID0gdmVjNCh2ZWMzKHopLCAxLjApO1xcXCIsXFxuICAgICAgICBdLFxcbiAgICAgICAgc2V0VW5pZm9ybXM6ICh7IHByb2dyYW0gfSkgPT4ge1xcbiAgICAgICAgICAgIGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0XFxuICAgICAgICAgICAgcHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFxcXCJ1bmlQcm9qZWN0aW9uTWF0cml4SW52ZXJzZVxcXCIsIGNhbWVyYS5tYXRyaXhQcm9qZWN0aW9uSW52ZXJzZSlcXG4gICAgICAgICAgICBwcm9ncmFtLnVuaWZvcm0xZihcXFwidW5pTmVhclxcXCIsIGNhbWVyYS5uZWFyKVxcbiAgICAgICAgICAgIHByb2dyYW0udW5pZm9ybTFmKFxcXCJ1bmlGYXJcXFwiLCBjYW1lcmEuZmFyKVxcbiAgICAgICAgfSxcXG4gICAgfSlcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcbiAgICB0eXBlIFRnZENvbnRleHQsXFxuICAgIFRnZEZpbHRlcixcXG4gICAgVGdkR2VvbWV0cnlCb3gsXFxuICAgIFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxcbiAgICBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlLFxcbiAgICB0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXFxuICAgIFRnZFBhaW50ZXJCYWNrZ3JvdW5kLFxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXFxuICAgIFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXFxuICAgIFRnZFBhaW50ZXJGaWx0ZXIsXFxuICAgIFRnZFBhaW50ZXJHcm91cCxcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RUZXh0dXJlMkQsXFxuICAgIFRnZFRyYW5zZm8sXFxuICAgIHRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwsXFxuICAgIHRnZENhbnZhc0NyZWF0ZUdyYWRpZW50SG9yaXpvbnRhbCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwgfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCJcXG5pbXBvcnQgSGVsbWV0VVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvaGVsbWV0LmdsYlxcXCJcXG5cXG50eXBlIE1vZGUgPSBcXFwic2NlbmVcXFwiIHwgXFxcIm5vcm1hbHNcXFwiIHwgXFxcImRlcHRoXFxcIiB8IFxcXCJhbGJlZG9cXFwiIHwgXFxcIm1hdGVyaWFsXFxcIiB8IFxcXCJlbWlzc2lvblxcXCJcXG5cXG50eXBlIEdyb3VwcyA9IFJlY29yZDxNb2RlLCBUZ2RQYWludGVyR3JvdXA+XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cywgcmVmR3JvdXBzOiB7IGN1cnJlbnQ6IEdyb3VwcyB8IG51bGwgfSkge1xcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbigpXFxuICAgIC8vIE1ldGFsbGljIGdyb3dzIGZyb20gbGVmdCB0byByaWdodCwgYW5kIHNwZWN1bGFyIGZyb20gdG9wIHRvIGJvdHRvbS5cXG4gICAgLy8gUm91Z2huZXNzIGFuZCBiYWtlZCBBTyBrZWVwIHRoZWlyIGRlZmF1bHQgdmFsdWVzICgwLjUgYW5kIDEuMCkuXFxuICAgIGNvbnN0IGJveDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goKSxcXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAwLCAwXSwgZGlzdGFuY2U6IDIgfSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWwsXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG1ldGFsbGljOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgbG9hZDogdGdkQ2FudmFzQ3JlYXRlR3JhZGllbnRIb3Jpem9udGFsKDY0LCBbXFxcIiMwMDBcXFwiLCBcXFwiI2ZmZlxcXCJdKSxcXG4gICAgICAgICAgICB9KSxcXG4gICAgICAgICAgICBzcGVjdWxhcjogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuICAgICAgICAgICAgICAgIGxvYWQ6IHRnZENhbnZhc0NyZWF0ZUNyZWF0ZUdyYWRpZW50dmVydGljYWwoNjQsIFtcXFwiIzAwMFxcXCIsIFxcXCIjZmZmXFxcIl0pLFxcbiAgICAgICAgICAgIH0pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICAvLyBUaGUgaGVsbWV0IGNvbWVzIHdpdGggZ2xURiBQQlIgdGV4dHVyZXM6XFxuICAgIC8vIC0gbWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlOiBtZXRhbGxpYyBpbiBCTFVFLCByb3VnaG5lc3MgaW4gR1JFRU4uXFxuICAgIC8vIC0gb2NjbHVzaW9uVGV4dHVyZTogYmFrZWQgYW1iaWVudCBvY2NsdXNpb24gaW4gUkVELlxcbiAgICAvLyAtIG5vcm1hbFRleHR1cmU6IG5vcm1hbCBtYXAgdGhhdCBiZW5kcyB0aGUgbm9ybWFscyB0byBzaW11bGF0ZSBidW1wcy5cXG4gICAgLy8gLSBlbWlzc2l2ZVRleHR1cmU6IGNvbG9yIG9mIHRoZSBsaWdodCBlbWl0dGVkIGJ5IHRoZSBzdXJmYWNlLlxcbiAgICAvLyAgIFRoZSBnZW9tZXRyeSBoYXMgbm8gdGFuZ2VudHMsIHNvIHRoZXkgYXJlIGNvbXB1dGVkIGZyb20gdGhlIFVWIGNvb3JkaW5hdGVzLlxcbiAgICAvLyBUaGUgYC4uLkNoYW5uZWxgIGF0dHJpYnV0ZXMgdGVsbCB3aGljaCBjaGFubmVsIHRvIHJlYWQgaW4gZWFjaCB0ZXh0dXJlIChSRUQgYnkgZGVmYXVsdCkuXFxuICAgIC8vIFRoZXJlIGlzIG5vIHNwZWN1bGFyIHRleHR1cmUgaW4gdGhpcyBmaWxlOiB0aGUgZGVmYXVsdCB2YWx1ZSAoMC41KSBpcyB1c2VkLlxcbiAgICBjb25zdCB7IGhlbG1ldDogYXNzZXQgfSA9IGFzc2V0cy5nbGJcXG4gICAgY29uc3QgZ2x0Zk1hdGVyaWFsID0gYXNzZXQuZ2V0TWF0ZXJpYWwoMClcXG4gICAgY29uc3QgaW5kZXhCYXNlQ29sb3IgPSBnbHRmTWF0ZXJpYWwucGJyTWV0YWxsaWNSb3VnaG5lc3M/LmJhc2VDb2xvclRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhNZXRhbGxpY1JvdWdobmVzcyA9IGdsdGZNYXRlcmlhbC5wYnJNZXRhbGxpY1JvdWdobmVzcz8ubWV0YWxsaWNSb3VnaG5lc3NUZXh0dXJlPy5pbmRleCA/PyAwXFxuICAgIGNvbnN0IGluZGV4T2NjbHVzaW9uID0gZ2x0Zk1hdGVyaWFsLm9jY2x1c2lvblRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgY29uc3QgaW5kZXhOb3JtYWxzID0gZ2x0Zk1hdGVyaWFsLm5vcm1hbFRleHR1cmU/LmluZGV4ID8/IDBcXG4gICAgLy8gVGhlIGVtaXNzaW9uIHRleHR1cmUgaXMgb3B0aW9uYWwgaW4gZ2xURi5cXG4gICAgY29uc3QgaW5kZXhFbWlzc2lvbiA9IGdsdGZNYXRlcmlhbC5lbWlzc2l2ZVRleHR1cmU/LmluZGV4XFxuICAgIGNvbnN0IHRleHR1cmVNZXRhbGxpY1JvdWdobmVzcyA9IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE1ldGFsbGljUm91Z2huZXNzKVxcbiAgICBjb25zdCBoZWxtZXQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXQubWFrZUdlb21ldHJ5KCksXFxuICAgICAgICB0cmFuc2ZvOiBhc3NldC5jcmVhdGVUcmFuc2ZvRnJvbU5vZGUoYXNzZXQuZ2V0Tm9kZSgwKSksXFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXRUZXh0dXJlKHtcXG4gICAgICAgICAgICB0ZXh0dXJlOiBhc3NldC5jcmVhdGVUZXh0dXJlMkQoY29udGV4dCwgaW5kZXhCYXNlQ29sb3IpLFxcbiAgICAgICAgfSksXFxuICAgICAgICB0ZXh0dXJlczoge1xcbiAgICAgICAgICAgIG5vcm1hbHM6IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE5vcm1hbHMpLFxcbiAgICAgICAgICAgIG1ldGFsbGljOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgbWV0YWxsaWNDaGFubmVsOiBcXFwiYlxcXCIsXFxuICAgICAgICAgICAgcm91Z2huZXNzOiB0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3MsXFxuICAgICAgICAgICAgcm91Z2huZXNzQ2hhbm5lbDogXFxcImdcXFwiLFxcbiAgICAgICAgICAgIGJha2VkQU86IGFzc2V0LmNyZWF0ZVRleHR1cmUyRChjb250ZXh0LCBpbmRleE9jY2x1c2lvbiksXFxuICAgICAgICAgICAgYmFrZWRBT0NoYW5uZWw6IFxcXCJyXFxcIixcXG4gICAgICAgICAgICBlbWlzc2lvbjogaW5kZXhFbWlzc2lvbiA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXNzZXQuY3JlYXRlVGV4dHVyZTJEKGNvbnRleHQsIGluZGV4RW1pc3Npb24pLFxcbiAgICAgICAgfSxcXG4gICAgfVxcbiAgICBjb25zdCBtZXNoZXMgPSBbYm94LCBoZWxtZXRdXFxuICAgIGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcXG4gICAgY29uc3QgbWFrZUJhY2tncm91bmQgPSAodGV4dHVyZTogVGdkVGV4dHVyZTJEKSA9PlxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJHcm91cChbbmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHsgdGV4dHVyZSwgc2NhbGVZOiAtMSB9KV0pXFxuICAgIGNvbnN0IGdyb3VwczogR3JvdXBzID0ge1xcbiAgICAgICAgc2NlbmU6IG1ha2VCYWNrZ3JvdW5kKGRlZmVycmVkLnRleHR1cmVBbGJlZG8pLFxcbiAgICAgICAgbm9ybWFsczogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMpLFxcbiAgICAgICAgZGVwdGg6IG5ldyBUZ2RQYWludGVyR3JvdXAoW1xcbiAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgdGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcbiAgICAgICAgICAgICAgICBmaWx0ZXJzOiBbbWFrZUZpbHRlckxpbmVhckRlcHRoKGNvbnRleHQpXSxcXG4gICAgICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgfSksXFxuICAgICAgICBdKSxcXG4gICAgICAgIGFsYmVkbzogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZUFsYmVkbyksXFxuICAgICAgICBtYXRlcmlhbDogbWFrZUJhY2tncm91bmQoZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPKSxcXG4gICAgICAgIGVtaXNzaW9uOiBtYWtlQmFja2dyb3VuZChkZWZlcnJlZC50ZXh0dXJlRW1pc3Npb24pLFxcbiAgICB9XFxuICAgIHJlZkdyb3Vwcy5jdXJyZW50ID0gZ3JvdXBzXFxuICAgIGFwcGx5TW9kZShncm91cHMsIFxcXCJzY2VuZVxcXCIpXFxuICAgIGNvbnRleHQuYWRkKFxcbiAgICAgICAgZGVmZXJyZWQsXFxuICAgICAgICBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjMsIDAuMjIsIDAsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgIC8vIFRoZSBzY2VuZSBpcyB0aGUgYWxiZWRvIHRleHR1cmUsIGJsZW5kZWQgb3ZlciB0aGUgY2xlYXIgY29sb3IuXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuICAgICAgICAgICAgY2hpbGRyZW46IFtncm91cHMuc2NlbmVdLFxcbiAgICAgICAgfSksXFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG4gICAgICAgICAgICBkZXB0aDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcIm9mZlxcXCIsXFxuICAgICAgICAgICAgYmxlbmQ6IFxcXCJvZmZcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbZ3JvdXBzLmRlcHRoLCBncm91cHMubm9ybWFscywgZ3JvdXBzLmFsYmVkbywgZ3JvdXBzLm1hdGVyaWFsLCBncm91cHMuZW1pc3Npb25dLFxcbiAgICAgICAgfSksXFxuICAgICAgICAoX3RpbWUsIGRlbHRhKSA9PiB7XFxuICAgICAgICAgICAgYm94LnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC43MSkub3JiaXRBcm91bmRZKGRlbHRhICogMC45NClcXG4gICAgICAgIH0sXFxuICAgIClcXG4gICAgLy8gQSBzaG9ydCBkZXB0aCByYW5nZSBtYWtlcyB0aGUgbGluZWFyaXplZCBkZXB0aCBlYXNpZXIgdG8gc2VlLlxcbiAgICBjb250ZXh0LmNhbWVyYS5uZWFyID0gMVxcbiAgICBjb250ZXh0LmNhbWVyYS5mYXIgPSAyMFxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDUsIDUpXFxuICAgIGNvbnRleHQucGxheSgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IHJlZkdyb3VwcyA9IFJlYWN0LnVzZVJlZjxHcm91cHMgfCBudWxsPihudWxsKVxcbiAgICBjb25zdCBbbW9kZSwgc2V0TW9kZV0gPSBSZWFjdC51c2VTdGF0ZTxNb2RlPihcXFwic2NlbmVcXFwiKVxcbiAgICBjb25zdCBoYW5kbGVNb2RlQ2hhbmdlID0gKHZhbHVlOiBNb2RlKSA9PiB7XFxuICAgICAgICBzZXRNb2RlKHZhbHVlKVxcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxcbiAgICAgICAgY29uc3QgZ3JvdXBzID0gcmVmR3JvdXBzLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGV4dCB8fCAhZ3JvdXBzKSByZXR1cm5cXG5cXG4gICAgICAgIGFwcGx5TW9kZShncm91cHMsIHZhbHVlKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuICAgICAgICAgICAgICAgIHJlZkNvbnRleHQuY3VycmVudCA9IGNvbnRleHRcXG4gICAgICAgICAgICAgICAgaW5pdChjb250ZXh0LCBhc3NldHMsIHJlZkdyb3VwcylcXG4gICAgICAgICAgICB9fVxcbiAgICAgICAgICAgIGFzc2V0cz17eyBnbGI6IHsgaGVsbWV0OiBIZWxtZXRVUkwgfSB9fVxcbiAgICAgICAgICAgIGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19XFxuICAgICAgICAgICAgZ2l6bW8+XFxuICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVxcXCJmbGV4XFxcIiBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIiBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiIGZsZXhXcmFwPVxcXCJ3cmFwXFxcIj5cXG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXttb2RlfSBvbkNoYW5nZT17aGFuZGxlTW9kZUNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwic2NlbmVcXFwiPnNjZW5lPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwibm9ybWFsc1xcXCI+bm9ybWFsczwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcImRlcHRoXFxcIj5kZXB0aDwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcImFsYmVkb1xcXCI+YWxiZWRvPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwibWF0ZXJpYWxcXFwiPm1hdGVyaWFsPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiZW1pc3Npb25cXFwiPmVtaXNzaW9uPC9kaXY+XFxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XFxuICAgICAgICA8L1ZpZXc+XFxuICAgIClcXG59XFxuXFxuLyoqXFxuICogU2hvdyB0aGUgc2NlbmUsIG9yIG9uZSBvZiB0aGUgdGV4dHVyZXMgb2YgdGhlIGRlZmVycmVkIHNoYWRpbmcuXFxuICovXFxuZnVuY3Rpb24gYXBwbHlNb2RlKGdyb3VwczogR3JvdXBzLCBtb2RlOiBNb2RlKSB7XFxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGdyb3VwcykgYXMgTW9kZVtdKSB7XFxuICAgICAgICBncm91cHNba2V5XS5hY3RpdmUgPSBrZXkgPT09IG1vZGVcXG4gICAgfVxcbn1cXG5cXG4vKipcXG4gKiBUaGUgZGVwdGggdGV4dHVyZSBpcyBub3QgbGluZWFyIHdpdGggYSBwZXJzcGVjdGl2ZSBjYW1lcmEuXFxuICogVGhpcyBmaWx0ZXIgdW5wcm9qZWN0cyBpdCB0byBzaG93IHRoZSBkaXN0YW5jZSBmcm9tIHRoZSBjYW1lcmFcXG4gKiBiZXR3ZWVuIDAgKG5lYXIgcGxhbmUpIGFuZCAxIChmYXIgcGxhbmUpLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VGaWx0ZXJMaW5lYXJEZXB0aChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuICAgIHJldHVybiBuZXcgVGdkRmlsdGVyKHtcXG4gICAgICAgIHVuaWZvcm1zOiB7XFxuICAgICAgICAgICAgdW5pUHJvamVjdGlvbk1hdHJpeEludmVyc2U6IFxcXCJtYXQ0XFxcIixcXG4gICAgICAgICAgICB1bmlOZWFyOiBcXFwiZmxvYXRcXFwiLFxcbiAgICAgICAgICAgIHVuaUZhcjogXFxcImZsb2F0XFxcIixcXG4gICAgICAgIH0sXFxuICAgICAgICBmcmFnbWVudFNoYWRlckNvZGU6IFtcXG4gICAgICAgICAgICBcXFwiZmxvYXQgZGVwdGggPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKS5yO1xcXCIsXFxuICAgICAgICAgICAgXFxcInZlYzQgcCA9IHVuaVByb2plY3Rpb25NYXRyaXhJbnZlcnNlICogdmVjNCgwLjAsIDAuMCwgZGVwdGggKiAyLjAgLSAxLjAsIDEuMCk7XFxcIixcXG4gICAgICAgICAgICBcXFwiZmxvYXQgeiA9ICgtcC56IC8gcC53IC0gdW5pTmVhcikgLyAodW5pRmFyIC0gdW5pTmVhcik7XFxcIixcXG4gICAgICAgICAgICBcXFwiRnJhZ0NvbG9yID0gdmVjNCh2ZWMzKHopLCAxLjApO1xcXCIsXFxuICAgICAgICBdLFxcbiAgICAgICAgc2V0VW5pZm9ybXM6ICh7IHByb2dyYW0gfSkgPT4ge1xcbiAgICAgICAgICAgIGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0XFxuICAgICAgICAgICAgcHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFxcXCJ1bmlQcm9qZWN0aW9uTWF0cml4SW52ZXJzZVxcXCIsIGNhbWVyYS5tYXRyaXhQcm9qZWN0aW9uSW52ZXJzZSlcXG4gICAgICAgICAgICBwcm9ncmFtLnVuaWZvcm0xZihcXFwidW5pTmVhclxcXCIsIGNhbWVyYS5uZWFyKVxcbiAgICAgICAgICAgIHByb2dyYW0udW5pZm9ybTFmKFxcXCJ1bmlGYXJcXFwiLCBjYW1lcmEuZmFyKVxcbiAgICAgICAgfSxcXG4gICAgfSlcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJUZ2RGaWx0ZXIiLCJUZ2RHZW9tZXRyeUJveCIsIlRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uIiwiVGdkTWF0ZXJpYWxGbGF0VGV4dHVyZSIsIlRnZFBhaW50ZXJCYWNrZ3JvdW5kIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyIsIlRnZFBhaW50ZXJGaWx0ZXIiLCJUZ2RQYWludGVyR3JvdXAiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RUcmFuc2ZvIiwidGdkQ2FudmFzQ3JlYXRlQ3JlYXRlR3JhZGllbnR2ZXJ0aWNhbCIsInRnZENhbnZhc0NyZWF0ZUdyYWRpZW50SG9yaXpvbnRhbCIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiUmVhY3QiLCJWaWV3IiwiSGVsbWV0VVJMIiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJyZWZHcm91cHMiLCJfZ2x0Zk1hdGVyaWFsX3Bick1ldGFsbGljUm91Z2huZXNzX2Jhc2VDb2xvclRleHR1cmUiLCJfZ2x0Zk1hdGVyaWFsX3Bick1ldGFsbGljUm91Z2huZXNzX21ldGFsbGljUm91Z2huZXNzVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfb2NjbHVzaW9uVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfbm9ybWFsVGV4dHVyZSIsIl9nbHRmTWF0ZXJpYWxfZW1pc3NpdmVUZXh0dXJlIiwibWF0ZXJpYWwiLCJib3giLCJfYXNzZXRzX2dsYiIsImFzc2V0IiwiZ2x0Zk1hdGVyaWFsIiwiaW5kZXhCYXNlQ29sb3IiLCJpbmRleE1ldGFsbGljUm91Z2huZXNzIiwiaW5kZXhPY2NsdXNpb24iLCJpbmRleE5vcm1hbHMiLCJpbmRleEVtaXNzaW9uIiwidGV4dHVyZU1ldGFsbGljUm91Z2huZXNzIiwiaGVsbWV0IiwidW5kZWZpbmVkIiwibWVzaGVzIiwiZGVmZXJyZWQiLCJtYWtlQmFja2dyb3VuZCIsInRleHR1cmUiLCJncm91cHMiLCJtYWtlRmlsdGVyTGluZWFyRGVwdGgiLCJhcHBseU1vZGUiLCJfdGltZSIsImRlbHRhIiwiRGVtbyIsInJlZkNvbnRleHQiLCJfUmVhY3RfdXNlU3RhdGUiLCJtb2RlIiwic2V0TW9kZSIsImhhbmRsZU1vZGVDaGFuZ2UiLCJ2YWx1ZSIsIm9uUmVhZHkiLCJfaXRlcmF0b3JFcnJvciIsIk9iamVjdCIsImtleSIsInNldFVuaWZvcm1zIiwicHJvZ3JhbSIsImNhbWVyYSIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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