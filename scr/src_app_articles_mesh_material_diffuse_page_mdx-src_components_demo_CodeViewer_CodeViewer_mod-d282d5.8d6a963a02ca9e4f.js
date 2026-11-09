"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_material_diffuse_page_mdx-src_components_demo_CodeViewer_CodeViewer_mod-d282d5"], {
57503(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/uv-grid.0665e1a40d7dcc63.webp";

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
17787(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _assets_image_uv_grid_webp__rspack_import_4 = __webpack_require__(57503);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_5 = __webpack_require__(21278);
/* import */ var _components_demo_Tgd__rspack_import_6 = __webpack_require__(43475);
/* import */ var _utils_hooks_float__rspack_import_7 = __webpack_require__(24429);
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
    var color = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(assets.image.grid);
    var material1 = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
        color: color,
        ambient: new _tolokoban_tgd__rspack_import_1.TgdLight({
            color: [
                0.8,
                0.8,
                0.8,
                0
            ]
        })
    });
    var mesh1 = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.suzane,
        material: material1
    });
    var ring1 = makeRing(context, material1);
    var node1 = new _tolokoban_tgd__rspack_import_1.TgdPainterNode({
        children: [
            mesh1,
            ring1
        ]
    });
    var material2 = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
        color: color,
        lockLightsToCamera: true,
        ambient: new _tolokoban_tgd__rspack_import_1.TgdLight({
            color: [
                0.8,
                0.8,
                0.8,
                1
            ]
        })
    });
    // const material2 = new TgdMaterialNormals()
    var mesh2 = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.suzane,
        material: material2
    });
    var ring2 = makeRing(context, material2);
    var node2 = new _tolokoban_tgd__rspack_import_1.TgdPainterNode({
        children: [
            mesh2,
            ring2
        ]
    });
    // #end
    var scissor1 = new _tolokoban_tgd__rspack_import_1.TgdPainterScissor(context, {
        children: [
            node1
        ],
        x: 0,
        y: 0,
        width: 0.5,
        height: 1
    });
    var scissor2 = new _tolokoban_tgd__rspack_import_1.TgdPainterScissor(context, {
        children: [
            node2
        ],
        x: 0.5,
        y: 0,
        width: 0.5,
        height: 1
    });
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        cull: _tolokoban_tgd__rspack_import_1.webglPresetCull.back,
        children: [
            scissor1,
            scissor2
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time, delta) {
        var speed = 0.1;
        var angX = delta * 0.49541 * speed;
        var angY = delta * 0.31789 * speed;
        var angZ = delta * 0.57892 * speed;
        node1.transfo.orbitAroundX(angX);
        node1.transfo.orbitAroundY(angY);
        node1.transfo.orbitAroundZ(angZ);
        node2.transfo.orbitAroundX(angX);
        node2.transfo.orbitAroundY(angY);
        node2.transfo.orbitAroundZ(angZ);
    }));
    ring2.debug();
    context.play();
    return {
        specularExponent: function specularExponent(value) {
            material1.specularExponent = value;
            material2.specularExponent = value;
            context.paint();
        },
        specularIntensity: function specularIntensity(value) {
            material1.specularIntensity = value;
            material2.specularIntensity = value;
            context.paint();
        },
        split: function split(value) {
            var a = (0,_tolokoban_tgd__rspack_import_1.tgdCalcClamp)(value, 0, 1);
            scissor1.x = 0;
            scissor1.width = a;
            scissor2.x = a;
            scissor2.width = 1 - a;
            context.paint();
        }
    };
}
function makeRing(context, material) {
    var data = new _tolokoban_tgd__rspack_import_1.TgdPainterSegmentsData();
    var count = 16;
    var y = -1.5;
    var r = 0.2;
    var R = 1;
    for(var i = 0; i < count; i++){
        var x0 = R * Math.cos(i * Math.PI * 2 / count);
        var z0 = R * Math.sin(i * Math.PI * 2 / count);
        var x1 = R * Math.cos((i + 1) * Math.PI * 2 / count);
        var z1 = R * Math.sin((i + 1) * Math.PI * 2 / count);
        var u0 = i / count;
        var u1 = (i + 1) / count;
        data.add([
            x0,
            y,
            z0,
            r
        ], [
            x1,
            y,
            z1,
            r
        ], [
            u0,
            u0
        ], [
            u1,
            u1
        ]);
    }
    // return new TgdPainterSegments(context, {
    //     roundness: 5,
    //     material,
    //     dataset: data.makeDataset(),
    // })
    return new _tolokoban_tgd__rspack_import_1.TgdPainterSegmentsMorphing(context, {
        roundness: 5,
        material: material,
        datasetsPairs: [
            [
                data.makeDataset(),
                data.makeDataset()
            ]
        ]
    });
}
function Demo() {
    var ref = react__rspack_import_3_default().useRef(null);
    var srv = ref.current;
    var _useFloat = _sliced_to_array((0,_utils_hooks_float__rspack_import_7.useFloat)(20, srv === null || srv === void 0 ? void 0 : srv.specularExponent), 2), specularExponent = _useFloat[0], setSpecularExponent = _useFloat[1];
    var _useFloat1 = _sliced_to_array((0,_utils_hooks_float__rspack_import_7.useFloat)(1, srv === null || srv === void 0 ? void 0 : srv.specularIntensity), 2), specularIntensity = _useFloat1[0], setSpecularIntensity = _useFloat1[1];
    var _useFloat2 = _sliced_to_array((0,_utils_hooks_float__rspack_import_7.useFloat)(0.1, srv === null || srv === void 0 ? void 0 : srv.split), 2), split = _useFloat2[0], setSplit = _useFloat2[1];
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_6["default"], {
            onReady: function onReady(scene, assets) {
                ref.current = init(scene, assets);
            },
            assets: {
                glb: {
                    suzane: _assets_mesh_suzanne_glb__rspack_import_5
                },
                image: {
                    grid: _assets_image_uv_grid_webp__rspack_import_4
                }
            },
            gizmo: true,
            controller: {
                inertiaOrbit: 1000
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                    value: split,
                    onChange: setSplit,
                    min: 0,
                    max: 1,
                    step: 1e-2
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                    lineNumber: 190,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "specularExponent",
                            value: specularExponent,
                            onChange: setSpecularExponent
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                            lineNumber: 202,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                            label: "specularIntensity",
                            value: specularIntensity,
                            onChange: setSpecularIntensity
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                            lineNumber: 207,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                    lineNumber: 197,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(1);
                                setSpecularIntensity(0.5);
                            },
                            children: "Brushed Metal"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                            lineNumber: 218,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(0.25);
                                setSpecularIntensity(0.125);
                            },
                            children: "Soft Light"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                            lineNumber: 228,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularExponent(50);
                                setSpecularIntensity(2);
                            },
                            children: "Car Paint"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                            lineNumber: 238,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            variant: "text",
                            color: "primary-5",
                            onClick: function onClick() {
                                setSpecularIntensity(0);
                            },
                            children: "Plastic"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                            lineNumber: 248,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
                    lineNumber: 213,
                    columnNumber: 5
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
            lineNumber: 173,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/_material.demo.tsx",
        lineNumber: 172,
        columnNumber: 3
    }, this);
}


},
93418(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _material_demo__rspack_import_2 = __webpack_require__(17787);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst color = new TgdTexture2D(context).loadBitmap(assets.image.grid)\n\tconst material1 = new TgdMaterialDiffuse({\n\t\tcolor,\n\t\tambient: new TgdLight({\n\t\t\tcolor: [0.8, 0.8, 0.8, 0],\n\t\t}),\n\t})\n\tconst mesh1 = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial: material1,\n\t})\n\tconst ring1 = makeRing(context, material1)\n\tconst node1 = new TgdPainterNode({\n\t\tchildren: [mesh1, ring1],\n\t})\n\tconst material2 = new TgdMaterialDiffuse({\n\t\tcolor,\n\t\tlockLightsToCamera: true,\n\t\tambient: new TgdLight({\n\t\t\tcolor: [0.8, 0.8, 0.8, 1],\n\t\t}),\n\t})\n\t// const material2 = new TgdMaterialNormals()\n\tconst mesh2 = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial: material2,\n\t})\n\tconst ring2 = makeRing(context, material2)\n\tconst node2 = new TgdPainterNode({\n\t\tchildren: [mesh2, ring2],\n\t})"
};
var FULL = "import {\n\ttype ArrayNumber4,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdLight,\n\ttype TgdMaterial,\n\tTgdMaterialDiffuse,\n\tTgdMaterialFaceOrientation,\n\tTgdMaterialNormals,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMeshGltf,\n\tTgdPainterNode,\n\tTgdPainterScissor,\n\tTgdPainterSegments,\n\tTgdPainterSegmentsData,\n\tTgdPainterSegmentsMorphing,\n\tTgdPainterState,\n\tTgdTexture2D,\n\ttgdCalcClamp,\n\ttgdCalcRandom3,\n\twebglPresetCull,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\"\nimport {\n\tViewButton,\n\tViewInputNumber,\n\tViewPanel,\n\tViewSlider,\n} from \"@tolokoban/ui\"\nimport React from \"react\"\nimport UVGridURL from \"@/assets/image/uv-grid.webp\"\nimport SuzaneURL from \"@/assets/mesh/suzanne.glb\"\nimport View, { Assets } from \"@/components/demo/Tgd\"\nimport { useFloat } from \"@/utils/hooks/float\"\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst color = new TgdTexture2D(context).loadBitmap(assets.image.grid)\n\tconst material1 = new TgdMaterialDiffuse({\n\t\tcolor,\n\t\tambient: new TgdLight({\n\t\t\tcolor: [0.8, 0.8, 0.8, 0],\n\t\t}),\n\t})\n\tconst mesh1 = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial: material1,\n\t})\n\tconst ring1 = makeRing(context, material1)\n\tconst node1 = new TgdPainterNode({\n\t\tchildren: [mesh1, ring1],\n\t})\n\tconst material2 = new TgdMaterialDiffuse({\n\t\tcolor,\n\t\tlockLightsToCamera: true,\n\t\tambient: new TgdLight({\n\t\t\tcolor: [0.8, 0.8, 0.8, 1],\n\t\t}),\n\t})\n\t// const material2 = new TgdMaterialNormals()\n\tconst mesh2 = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial: material2,\n\t})\n\tconst ring2 = makeRing(context, material2)\n\tconst node2 = new TgdPainterNode({\n\t\tchildren: [mesh2, ring2],\n\t})\n\tconst scissor1 = new TgdPainterScissor(context, {\n\t\tchildren: [node1],\n\t\tx: 0,\n\t\ty: 0,\n\t\twidth: 0.5,\n\t\theight: 1,\n\t})\n\tconst scissor2 = new TgdPainterScissor(context, {\n\t\tchildren: [node2],\n\t\tx: 0.5,\n\t\ty: 0,\n\t\twidth: 0.5,\n\t\theight: 1,\n\t})\n\tcontext.add(\n\t\tnew TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tcull: webglPresetCull.back,\n\t\t\tchildren: [scissor1, scissor2],\n\t\t}),\n\t\tnew TgdPainterLogic((time, delta) => {\n\t\t\tconst speed = 0.1\n\t\t\tconst angX = delta * 0.49541 * speed\n\t\t\tconst angY = delta * 0.31789 * speed\n\t\t\tconst angZ = delta * 0.57892 * speed\n\t\t\tnode1.transfo.orbitAroundX(angX)\n\t\t\tnode1.transfo.orbitAroundY(angY)\n\t\t\tnode1.transfo.orbitAroundZ(angZ)\n\t\t\tnode2.transfo.orbitAroundX(angX)\n\t\t\tnode2.transfo.orbitAroundY(angY)\n\t\t\tnode2.transfo.orbitAroundZ(angZ)\n\t\t}),\n\t)\n\tring2.debug()\n\tcontext.play()\n\treturn {\n\t\tspecularExponent(value: number) {\n\t\t\tmaterial1.specularExponent = value\n\t\t\tmaterial2.specularExponent = value\n\t\t\tcontext.paint()\n\t\t},\n\t\tspecularIntensity(value: number) {\n\t\t\tmaterial1.specularIntensity = value\n\t\t\tmaterial2.specularIntensity = value\n\t\t\tcontext.paint()\n\t\t},\n\t\tsplit(value: number) {\n\t\t\tconst a = tgdCalcClamp(value, 0, 1)\n\t\t\tscissor1.x = 0\n\t\t\tscissor1.width = a\n\t\t\tscissor2.x = a\n\t\t\tscissor2.width = 1 - a\n\t\t\tcontext.paint()\n\t\t},\n\t}\n}\n\nfunction makeRing(context: TgdContext, material: TgdMaterial) {\n\tconst data = new TgdPainterSegmentsData()\n\tconst count = 16\n\tconst y = -1.5\n\tconst r = 0.2\n\tconst R = 1\n\tfor (let i = 0; i < count; i++) {\n\t\tconst x0 = R * Math.cos((i * Math.PI * 2) / count)\n\t\tconst z0 = R * Math.sin((i * Math.PI * 2) / count)\n\t\tconst x1 = R * Math.cos(((i + 1) * Math.PI * 2) / count)\n\t\tconst z1 = R * Math.sin(((i + 1) * Math.PI * 2) / count)\n\t\tconst u0 = i / count\n\t\tconst u1 = (i + 1) / count\n\t\tdata.add([x0, y, z0, r], [x1, y, z1, r], [u0, u0], [u1, u1])\n\t}\n\t// return new TgdPainterSegments(context, {\n\t//     roundness: 5,\n\t//     material,\n\t//     dataset: data.makeDataset(),\n\t// })\n\treturn new TgdPainterSegmentsMorphing(context, {\n\t\troundness: 5,\n\t\tmaterial,\n\t\tdatasetsPairs: [[data.makeDataset(), data.makeDataset()]],\n\t})\n}\n\nexport default function Demo() {\n\tconst ref = React.useRef<ReturnType<typeof init> | null>(null)\n\tconst srv = ref.current\n\tconst [specularExponent, setSpecularExponent] = useFloat(\n\t\t20,\n\t\tsrv?.specularExponent,\n\t)\n\tconst [specularIntensity, setSpecularIntensity] = useFloat(\n\t\t1,\n\t\tsrv?.specularIntensity,\n\t)\n\tconst [split, setSplit] = useFloat(0.1, srv?.split)\n\treturn (\n\t\t<div>\n\t\t\t<View\n\t\t\t\tonReady={(scene: TgdContext, assets: Assets) => {\n\t\t\t\t\tref.current = init(scene, assets)\n\t\t\t\t}}\n\t\t\t\tassets={{\n\t\t\t\t\tglb: {\n\t\t\t\t\t\tsuzane: SuzaneURL,\n\t\t\t\t\t},\n\t\t\t\t\timage: {\n\t\t\t\t\t\tgrid: UVGridURL,\n\t\t\t\t\t},\n\t\t\t\t}}\n\t\t\t\tgizmo\n\t\t\t\tcontroller={{\n\t\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\t}}\n\t\t\t>\n\t\t\t\t<ViewSlider\n\t\t\t\t\tvalue={split}\n\t\t\t\t\tonChange={setSplit}\n\t\t\t\t\tmin={0}\n\t\t\t\t\tmax={1}\n\t\t\t\t\tstep={1e-2}\n\t\t\t\t/>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"specularExponent\"\n\t\t\t\t\t\tvalue={specularExponent}\n\t\t\t\t\t\tonChange={setSpecularExponent}\n\t\t\t\t\t/>\n\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\tlabel=\"specularIntensity\"\n\t\t\t\t\t\tvalue={specularIntensity}\n\t\t\t\t\t\tonChange={setSpecularIntensity}\n\t\t\t\t\t/>\n\t\t\t\t</ViewPanel>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(1)\n\t\t\t\t\t\t\tsetSpecularIntensity(0.5)\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tBrushed Metal\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(0.25)\n\t\t\t\t\t\t\tsetSpecularIntensity(0.125)\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tSoft Light\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularExponent(50)\n\t\t\t\t\t\t\tsetSpecularIntensity(2)\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tCar Paint\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"primary-5\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetSpecularIntensity(0)\n\t\t\t\t\t\t}}\n\t\t\t\t\t>\n\t\t\t\t\t\tPlastic\n\t\t\t\t\t</ViewButton>\n\t\t\t\t</ViewPanel>\n\t\t\t</View>\n\t\t</div>\n\t)\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/_material/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
37533(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _material__rspack_import_1 = __webpack_require__(93418);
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
                children: "Diffuse material"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "To the left, the light is static, but to the right it's stuck to the camera."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
                    lineNumber: 11,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/diffuse/page.mdx"
    }, this) : _createMdxContent(props);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9kaWZmdXNlX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZC1kMjgyZDUuOGQ2YTk2M2EwMmNhOWU0Zi5qcyIsInNvdXJjZXMiOlsiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL2RpZmZ1c2UvX21hdGVyaWFsL19tYXRlcmlhbC5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9kaWZmdXNlL19tYXRlcmlhbC9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvZGlmZnVzZS9wYWdlLm1keCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXG5cdFRnZExpZ2h0LFxuXHR0eXBlIFRnZE1hdGVyaWFsLFxuXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXG5cdFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxuXHRUZ2RNYXRlcmlhbE5vcm1hbHMsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlckxvZ2ljLFxuXHRUZ2RQYWludGVyTWVzaEdsdGYsXG5cdFRnZFBhaW50ZXJOb2RlLFxuXHRUZ2RQYWludGVyU2Npc3Nvcixcblx0VGdkUGFpbnRlclNlZ21lbnRzLFxuXHRUZ2RQYWludGVyU2VnbWVudHNEYXRhLFxuXHRUZ2RQYWludGVyU2VnbWVudHNNb3JwaGluZyxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHRnZENhbGNDbGFtcCxcblx0dGdkQ2FsY1JhbmRvbTMsXG5cdHdlYmdsUHJlc2V0Q3VsbCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7XG5cdFZpZXdCdXR0b24sXG5cdFZpZXdJbnB1dE51bWJlcixcblx0Vmlld1BhbmVsLFxuXHRWaWV3U2xpZGVyLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBVVkdyaWRVUkwgZnJvbSBcIkAvYXNzZXRzL2ltYWdlL3V2LWdyaWQud2VicFwiXG5pbXBvcnQgU3V6YW5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXCJcbmltcG9ydCBWaWV3LCB7IEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuaW1wb3J0IHsgdXNlRmxvYXQgfSBmcm9tIFwiQC91dGlscy9ob29rcy9mbG9hdFwiXG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Ly8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuXHRjb25zdCBjb2xvciA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UuZ3JpZClcblx0Y29uc3QgbWF0ZXJpYWwxID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XG5cdFx0Y29sb3IsXG5cdFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcblx0XHRcdGNvbG9yOiBbMC44LCAwLjgsIDAuOCwgMF0sXG5cdFx0fSksXG5cdH0pXG5cdGNvbnN0IG1lc2gxID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XG5cdFx0YXNzZXQ6IGFzc2V0cy5nbGIuc3V6YW5lLFxuXHRcdG1hdGVyaWFsOiBtYXRlcmlhbDEsXG5cdH0pXG5cdGNvbnN0IHJpbmcxID0gbWFrZVJpbmcoY29udGV4dCwgbWF0ZXJpYWwxKVxuXHRjb25zdCBub2RlMSA9IG5ldyBUZ2RQYWludGVyTm9kZSh7XG5cdFx0Y2hpbGRyZW46IFttZXNoMSwgcmluZzFdLFxuXHR9KVxuXHRjb25zdCBtYXRlcmlhbDIgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcblx0XHRjb2xvcixcblx0XHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXG5cdFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcblx0XHRcdGNvbG9yOiBbMC44LCAwLjgsIDAuOCwgMV0sXG5cdFx0fSksXG5cdH0pXG5cdC8vIGNvbnN0IG1hdGVyaWFsMiA9IG5ldyBUZ2RNYXRlcmlhbE5vcm1hbHMoKVxuXHRjb25zdCBtZXNoMiA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xuXHRcdGFzc2V0OiBhc3NldHMuZ2xiLnN1emFuZSxcblx0XHRtYXRlcmlhbDogbWF0ZXJpYWwyLFxuXHR9KVxuXHRjb25zdCByaW5nMiA9IG1ha2VSaW5nKGNvbnRleHQsIG1hdGVyaWFsMilcblx0Y29uc3Qgbm9kZTIgPSBuZXcgVGdkUGFpbnRlck5vZGUoe1xuXHRcdGNoaWxkcmVuOiBbbWVzaDIsIHJpbmcyXSxcblx0fSlcblx0Ly8gI2VuZFxuXHRjb25zdCBzY2lzc29yMSA9IG5ldyBUZ2RQYWludGVyU2Npc3Nvcihjb250ZXh0LCB7XG5cdFx0Y2hpbGRyZW46IFtub2RlMV0sXG5cdFx0eDogMCxcblx0XHR5OiAwLFxuXHRcdHdpZHRoOiAwLjUsXG5cdFx0aGVpZ2h0OiAxLFxuXHR9KVxuXHRjb25zdCBzY2lzc29yMiA9IG5ldyBUZ2RQYWludGVyU2Npc3Nvcihjb250ZXh0LCB7XG5cdFx0Y2hpbGRyZW46IFtub2RlMl0sXG5cdFx0eDogMC41LFxuXHRcdHk6IDAsXG5cdFx0d2lkdGg6IDAuNSxcblx0XHRoZWlnaHQ6IDEsXG5cdH0pXG5cdGNvbnRleHQuYWRkKFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcblx0XHRcdGRlcHRoOiAxLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxuXHRcdFx0Y2hpbGRyZW46IFtzY2lzc29yMSwgc2Npc3NvcjJdLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUsIGRlbHRhKSA9PiB7XG5cdFx0XHRjb25zdCBzcGVlZCA9IDAuMVxuXHRcdFx0Y29uc3QgYW5nWCA9IGRlbHRhICogMC40OTU0MSAqIHNwZWVkXG5cdFx0XHRjb25zdCBhbmdZID0gZGVsdGEgKiAwLjMxNzg5ICogc3BlZWRcblx0XHRcdGNvbnN0IGFuZ1ogPSBkZWx0YSAqIDAuNTc4OTIgKiBzcGVlZFxuXHRcdFx0bm9kZTEudHJhbnNmby5vcmJpdEFyb3VuZFgoYW5nWClcblx0XHRcdG5vZGUxLnRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ1kpXG5cdFx0XHRub2RlMS50cmFuc2ZvLm9yYml0QXJvdW5kWihhbmdaKVxuXHRcdFx0bm9kZTIudHJhbnNmby5vcmJpdEFyb3VuZFgoYW5nWClcblx0XHRcdG5vZGUyLnRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ1kpXG5cdFx0XHRub2RlMi50cmFuc2ZvLm9yYml0QXJvdW5kWihhbmdaKVxuXHRcdH0pLFxuXHQpXG5cdHJpbmcyLmRlYnVnKClcblx0Y29udGV4dC5wbGF5KClcblx0cmV0dXJuIHtcblx0XHRzcGVjdWxhckV4cG9uZW50KHZhbHVlOiBudW1iZXIpIHtcblx0XHRcdG1hdGVyaWFsMS5zcGVjdWxhckV4cG9uZW50ID0gdmFsdWVcblx0XHRcdG1hdGVyaWFsMi5zcGVjdWxhckV4cG9uZW50ID0gdmFsdWVcblx0XHRcdGNvbnRleHQucGFpbnQoKVxuXHRcdH0sXG5cdFx0c3BlY3VsYXJJbnRlbnNpdHkodmFsdWU6IG51bWJlcikge1xuXHRcdFx0bWF0ZXJpYWwxLnNwZWN1bGFySW50ZW5zaXR5ID0gdmFsdWVcblx0XHRcdG1hdGVyaWFsMi5zcGVjdWxhckludGVuc2l0eSA9IHZhbHVlXG5cdFx0XHRjb250ZXh0LnBhaW50KClcblx0XHR9LFxuXHRcdHNwbGl0KHZhbHVlOiBudW1iZXIpIHtcblx0XHRcdGNvbnN0IGEgPSB0Z2RDYWxjQ2xhbXAodmFsdWUsIDAsIDEpXG5cdFx0XHRzY2lzc29yMS54ID0gMFxuXHRcdFx0c2Npc3NvcjEud2lkdGggPSBhXG5cdFx0XHRzY2lzc29yMi54ID0gYVxuXHRcdFx0c2Npc3NvcjIud2lkdGggPSAxIC0gYVxuXHRcdFx0Y29udGV4dC5wYWludCgpXG5cdFx0fSxcblx0fVxufVxuXG5mdW5jdGlvbiBtYWtlUmluZyhjb250ZXh0OiBUZ2RDb250ZXh0LCBtYXRlcmlhbDogVGdkTWF0ZXJpYWwpIHtcblx0Y29uc3QgZGF0YSA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHNEYXRhKClcblx0Y29uc3QgY291bnQgPSAxNlxuXHRjb25zdCB5ID0gLTEuNVxuXHRjb25zdCByID0gMC4yXG5cdGNvbnN0IFIgPSAxXG5cdGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuXHRcdGNvbnN0IHgwID0gUiAqIE1hdGguY29zKChpICogTWF0aC5QSSAqIDIpIC8gY291bnQpXG5cdFx0Y29uc3QgejAgPSBSICogTWF0aC5zaW4oKGkgKiBNYXRoLlBJICogMikgLyBjb3VudClcblx0XHRjb25zdCB4MSA9IFIgKiBNYXRoLmNvcygoKGkgKyAxKSAqIE1hdGguUEkgKiAyKSAvIGNvdW50KVxuXHRcdGNvbnN0IHoxID0gUiAqIE1hdGguc2luKCgoaSArIDEpICogTWF0aC5QSSAqIDIpIC8gY291bnQpXG5cdFx0Y29uc3QgdTAgPSBpIC8gY291bnRcblx0XHRjb25zdCB1MSA9IChpICsgMSkgLyBjb3VudFxuXHRcdGRhdGEuYWRkKFt4MCwgeSwgejAsIHJdLCBbeDEsIHksIHoxLCByXSwgW3UwLCB1MF0sIFt1MSwgdTFdKVxuXHR9XG5cdC8vIHJldHVybiBuZXcgVGdkUGFpbnRlclNlZ21lbnRzKGNvbnRleHQsIHtcblx0Ly8gICAgIHJvdW5kbmVzczogNSxcblx0Ly8gICAgIG1hdGVyaWFsLFxuXHQvLyAgICAgZGF0YXNldDogZGF0YS5tYWtlRGF0YXNldCgpLFxuXHQvLyB9KVxuXHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJTZWdtZW50c01vcnBoaW5nKGNvbnRleHQsIHtcblx0XHRyb3VuZG5lc3M6IDUsXG5cdFx0bWF0ZXJpYWwsXG5cdFx0ZGF0YXNldHNQYWlyczogW1tkYXRhLm1ha2VEYXRhc2V0KCksIGRhdGEubWFrZURhdGFzZXQoKV1dLFxuXHR9KVxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8UmV0dXJuVHlwZTx0eXBlb2YgaW5pdD4gfCBudWxsPihudWxsKVxuXHRjb25zdCBzcnYgPSByZWYuY3VycmVudFxuXHRjb25zdCBbc3BlY3VsYXJFeHBvbmVudCwgc2V0U3BlY3VsYXJFeHBvbmVudF0gPSB1c2VGbG9hdChcblx0XHQyMCxcblx0XHRzcnY/LnNwZWN1bGFyRXhwb25lbnQsXG5cdClcblx0Y29uc3QgW3NwZWN1bGFySW50ZW5zaXR5LCBzZXRTcGVjdWxhckludGVuc2l0eV0gPSB1c2VGbG9hdChcblx0XHQxLFxuXHRcdHNydj8uc3BlY3VsYXJJbnRlbnNpdHksXG5cdClcblx0Y29uc3QgW3NwbGl0LCBzZXRTcGxpdF0gPSB1c2VGbG9hdCgwLjEsIHNydj8uc3BsaXQpXG5cdHJldHVybiAoXG5cdFx0PGRpdj5cblx0XHRcdDxWaWV3XG5cdFx0XHRcdG9uUmVhZHk9eyhzY2VuZTogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpID0+IHtcblx0XHRcdFx0XHRyZWYuY3VycmVudCA9IGluaXQoc2NlbmUsIGFzc2V0cylcblx0XHRcdFx0fX1cblx0XHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdFx0Z2xiOiB7XG5cdFx0XHRcdFx0XHRzdXphbmU6IFN1emFuZVVSTCxcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdGltYWdlOiB7XG5cdFx0XHRcdFx0XHRncmlkOiBVVkdyaWRVUkwsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fX1cblx0XHRcdFx0Z2l6bW9cblx0XHRcdFx0Y29udHJvbGxlcj17e1xuXHRcdFx0XHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRcdFx0fX1cblx0XHRcdD5cblx0XHRcdFx0PFZpZXdTbGlkZXJcblx0XHRcdFx0XHR2YWx1ZT17c3BsaXR9XG5cdFx0XHRcdFx0b25DaGFuZ2U9e3NldFNwbGl0fVxuXHRcdFx0XHRcdG1pbj17MH1cblx0XHRcdFx0XHRtYXg9ezF9XG5cdFx0XHRcdFx0c3RlcD17MWUtMn1cblx0XHRcdFx0Lz5cblx0XHRcdFx0PFZpZXdQYW5lbFxuXHRcdFx0XHRcdGRpc3BsYXk9XCJmbGV4XCJcblx0XHRcdFx0XHRqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiXG5cdFx0XHRcdFx0YWxpZ25JdGVtcz1cImNlbnRlclwiXG5cdFx0XHRcdD5cblx0XHRcdFx0XHQ8Vmlld0lucHV0TnVtYmVyXG5cdFx0XHRcdFx0XHRsYWJlbD1cInNwZWN1bGFyRXhwb25lbnRcIlxuXHRcdFx0XHRcdFx0dmFsdWU9e3NwZWN1bGFyRXhwb25lbnR9XG5cdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0U3BlY3VsYXJFeHBvbmVudH1cblx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdDxWaWV3SW5wdXROdW1iZXJcblx0XHRcdFx0XHRcdGxhYmVsPVwic3BlY3VsYXJJbnRlbnNpdHlcIlxuXHRcdFx0XHRcdFx0dmFsdWU9e3NwZWN1bGFySW50ZW5zaXR5fVxuXHRcdFx0XHRcdFx0b25DaGFuZ2U9e3NldFNwZWN1bGFySW50ZW5zaXR5fVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0XHQ8Vmlld1BhbmVsXG5cdFx0XHRcdFx0ZGlzcGxheT1cImZsZXhcIlxuXHRcdFx0XHRcdGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCJcblx0XHRcdFx0XHRhbGlnbkl0ZW1zPVwiY2VudGVyXCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uXG5cdFx0XHRcdFx0XHR2YXJpYW50PVwidGV4dFwiXG5cdFx0XHRcdFx0XHRjb2xvcj1cInByaW1hcnktNVwiXG5cdFx0XHRcdFx0XHRvbkNsaWNrPXsoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHNldFNwZWN1bGFyRXhwb25lbnQoMSlcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMC41KVxuXHRcdFx0XHRcdFx0fX1cblx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRCcnVzaGVkIE1ldGFsXG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uXG5cdFx0XHRcdFx0XHR2YXJpYW50PVwidGV4dFwiXG5cdFx0XHRcdFx0XHRjb2xvcj1cInByaW1hcnktNVwiXG5cdFx0XHRcdFx0XHRvbkNsaWNrPXsoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHNldFNwZWN1bGFyRXhwb25lbnQoMC4yNSlcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMC4xMjUpXG5cdFx0XHRcdFx0XHR9fVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFNvZnQgTGlnaHRcblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdFx0PFZpZXdCdXR0b25cblx0XHRcdFx0XHRcdHZhcmlhbnQ9XCJ0ZXh0XCJcblx0XHRcdFx0XHRcdGNvbG9yPVwicHJpbWFyeS01XCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHtcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJFeHBvbmVudCg1MClcblx0XHRcdFx0XHRcdFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMilcblx0XHRcdFx0XHRcdH19XG5cdFx0XHRcdFx0PlxuXHRcdFx0XHRcdFx0Q2FyIFBhaW50XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uXG5cdFx0XHRcdFx0XHR2YXJpYW50PVwidGV4dFwiXG5cdFx0XHRcdFx0XHRjb2xvcj1cInByaW1hcnktNVwiXG5cdFx0XHRcdFx0XHRvbkNsaWNrPXsoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHNldFNwZWN1bGFySW50ZW5zaXR5KDApXG5cdFx0XHRcdFx0XHR9fVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFBsYXN0aWNcblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0PC9WaWV3PlxuXHRcdDwvZGl2PlxuXHQpXG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9fbWF0ZXJpYWwuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCJcXHRjb25zdCBjb2xvciA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UuZ3JpZClcXG5cXHRjb25zdCBtYXRlcmlhbDEgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRjb2xvcixcXG5cXHRcXHRhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xcblxcdFxcdFxcdGNvbG9yOiBbMC44LCAwLjgsIDAuOCwgMF0sXFxuXFx0XFx0fSksXFxuXFx0fSlcXG5cXHRjb25zdCBtZXNoMSA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLnN1emFuZSxcXG5cXHRcXHRtYXRlcmlhbDogbWF0ZXJpYWwxLFxcblxcdH0pXFxuXFx0Y29uc3QgcmluZzEgPSBtYWtlUmluZyhjb250ZXh0LCBtYXRlcmlhbDEpXFxuXFx0Y29uc3Qgbm9kZTEgPSBuZXcgVGdkUGFpbnRlck5vZGUoe1xcblxcdFxcdGNoaWxkcmVuOiBbbWVzaDEsIHJpbmcxXSxcXG5cXHR9KVxcblxcdGNvbnN0IG1hdGVyaWFsMiA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcblxcdFxcdGNvbG9yLFxcblxcdFxcdGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcXG5cXHRcXHRhbWJpZW50OiBuZXcgVGdkTGlnaHQoe1xcblxcdFxcdFxcdGNvbG9yOiBbMC44LCAwLjgsIDAuOCwgMV0sXFxuXFx0XFx0fSksXFxuXFx0fSlcXG5cXHQvLyBjb25zdCBtYXRlcmlhbDIgPSBuZXcgVGdkTWF0ZXJpYWxOb3JtYWxzKClcXG5cXHRjb25zdCBtZXNoMiA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdGFzc2V0OiBhc3NldHMuZ2xiLnN1emFuZSxcXG5cXHRcXHRtYXRlcmlhbDogbWF0ZXJpYWwyLFxcblxcdH0pXFxuXFx0Y29uc3QgcmluZzIgPSBtYWtlUmluZyhjb250ZXh0LCBtYXRlcmlhbDIpXFxuXFx0Y29uc3Qgbm9kZTIgPSBuZXcgVGdkUGFpbnRlck5vZGUoe1xcblxcdFxcdGNoaWxkcmVuOiBbbWVzaDIsIHJpbmcyXSxcXG5cXHR9KVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcblxcdFRnZExpZ2h0LFxcblxcdHR5cGUgVGdkTWF0ZXJpYWwsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxcblxcdFRnZE1hdGVyaWFsTm9ybWFscyxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckxvZ2ljLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyTm9kZSxcXG5cXHRUZ2RQYWludGVyU2Npc3NvcixcXG5cXHRUZ2RQYWludGVyU2VnbWVudHMsXFxuXFx0VGdkUGFpbnRlclNlZ21lbnRzRGF0YSxcXG5cXHRUZ2RQYWludGVyU2VnbWVudHNNb3JwaGluZyxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHRnZENhbGNDbGFtcCxcXG5cXHR0Z2RDYWxjUmFuZG9tMyxcXG5cXHR3ZWJnbFByZXNldEN1bGwsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7XFxuXFx0Vmlld0J1dHRvbixcXG5cXHRWaWV3SW5wdXROdW1iZXIsXFxuXFx0Vmlld1BhbmVsLFxcblxcdFZpZXdTbGlkZXIsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5pbXBvcnQgVVZHcmlkVVJMIGZyb20gXFxcIkAvYXNzZXRzL2ltYWdlL3V2LWdyaWQud2VicFxcXCJcXG5pbXBvcnQgU3V6YW5lVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcXFwiXFxuaW1wb3J0IFZpZXcsIHsgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcbmltcG9ydCB7IHVzZUZsb2F0IH0gZnJvbSBcXFwiQC91dGlscy9ob29rcy9mbG9hdFxcXCJcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgY29sb3IgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLmdyaWQpXFxuXFx0Y29uc3QgbWF0ZXJpYWwxID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0Y29sb3IsXFxuXFx0XFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRjb2xvcjogWzAuOCwgMC44LCAwLjgsIDBdLFxcblxcdFxcdH0pLFxcblxcdH0pXFxuXFx0Y29uc3QgbWVzaDEgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldDogYXNzZXRzLmdsYi5zdXphbmUsXFxuXFx0XFx0bWF0ZXJpYWw6IG1hdGVyaWFsMSxcXG5cXHR9KVxcblxcdGNvbnN0IHJpbmcxID0gbWFrZVJpbmcoY29udGV4dCwgbWF0ZXJpYWwxKVxcblxcdGNvbnN0IG5vZGUxID0gbmV3IFRnZFBhaW50ZXJOb2RlKHtcXG5cXHRcXHRjaGlsZHJlbjogW21lc2gxLCByaW5nMV0sXFxuXFx0fSlcXG5cXHRjb25zdCBtYXRlcmlhbDIgPSBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRjb2xvcixcXG5cXHRcXHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXFxuXFx0XFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRjb2xvcjogWzAuOCwgMC44LCAwLjgsIDFdLFxcblxcdFxcdH0pLFxcblxcdH0pXFxuXFx0Ly8gY29uc3QgbWF0ZXJpYWwyID0gbmV3IFRnZE1hdGVyaWFsTm9ybWFscygpXFxuXFx0Y29uc3QgbWVzaDIgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldDogYXNzZXRzLmdsYi5zdXphbmUsXFxuXFx0XFx0bWF0ZXJpYWw6IG1hdGVyaWFsMixcXG5cXHR9KVxcblxcdGNvbnN0IHJpbmcyID0gbWFrZVJpbmcoY29udGV4dCwgbWF0ZXJpYWwyKVxcblxcdGNvbnN0IG5vZGUyID0gbmV3IFRnZFBhaW50ZXJOb2RlKHtcXG5cXHRcXHRjaGlsZHJlbjogW21lc2gyLCByaW5nMl0sXFxuXFx0fSlcXG5cXHRjb25zdCBzY2lzc29yMSA9IG5ldyBUZ2RQYWludGVyU2Npc3Nvcihjb250ZXh0LCB7XFxuXFx0XFx0Y2hpbGRyZW46IFtub2RlMV0sXFxuXFx0XFx0eDogMCxcXG5cXHRcXHR5OiAwLFxcblxcdFxcdHdpZHRoOiAwLjUsXFxuXFx0XFx0aGVpZ2h0OiAxLFxcblxcdH0pXFxuXFx0Y29uc3Qgc2Npc3NvcjIgPSBuZXcgVGdkUGFpbnRlclNjaXNzb3IoY29udGV4dCwge1xcblxcdFxcdGNoaWxkcmVuOiBbbm9kZTJdLFxcblxcdFxcdHg6IDAuNSxcXG5cXHRcXHR5OiAwLFxcblxcdFxcdHdpZHRoOiAwLjUsXFxuXFx0XFx0aGVpZ2h0OiAxLFxcblxcdH0pXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRcXHRkZXB0aDogMSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbc2Npc3NvcjEsIHNjaXNzb3IyXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWx0YSkgPT4ge1xcblxcdFxcdFxcdGNvbnN0IHNwZWVkID0gMC4xXFxuXFx0XFx0XFx0Y29uc3QgYW5nWCA9IGRlbHRhICogMC40OTU0MSAqIHNwZWVkXFxuXFx0XFx0XFx0Y29uc3QgYW5nWSA9IGRlbHRhICogMC4zMTc4OSAqIHNwZWVkXFxuXFx0XFx0XFx0Y29uc3QgYW5nWiA9IGRlbHRhICogMC41Nzg5MiAqIHNwZWVkXFxuXFx0XFx0XFx0bm9kZTEudHJhbnNmby5vcmJpdEFyb3VuZFgoYW5nWClcXG5cXHRcXHRcXHRub2RlMS50cmFuc2ZvLm9yYml0QXJvdW5kWShhbmdZKVxcblxcdFxcdFxcdG5vZGUxLnRyYW5zZm8ub3JiaXRBcm91bmRaKGFuZ1opXFxuXFx0XFx0XFx0bm9kZTIudHJhbnNmby5vcmJpdEFyb3VuZFgoYW5nWClcXG5cXHRcXHRcXHRub2RlMi50cmFuc2ZvLm9yYml0QXJvdW5kWShhbmdZKVxcblxcdFxcdFxcdG5vZGUyLnRyYW5zZm8ub3JiaXRBcm91bmRaKGFuZ1opXFxuXFx0XFx0fSksXFxuXFx0KVxcblxcdHJpbmcyLmRlYnVnKClcXG5cXHRjb250ZXh0LnBsYXkoKVxcblxcdHJldHVybiB7XFxuXFx0XFx0c3BlY3VsYXJFeHBvbmVudCh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0bWF0ZXJpYWwxLnNwZWN1bGFyRXhwb25lbnQgPSB2YWx1ZVxcblxcdFxcdFxcdG1hdGVyaWFsMi5zcGVjdWxhckV4cG9uZW50ID0gdmFsdWVcXG5cXHRcXHRcXHRjb250ZXh0LnBhaW50KClcXG5cXHRcXHR9LFxcblxcdFxcdHNwZWN1bGFySW50ZW5zaXR5KHZhbHVlOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRtYXRlcmlhbDEuc3BlY3VsYXJJbnRlbnNpdHkgPSB2YWx1ZVxcblxcdFxcdFxcdG1hdGVyaWFsMi5zcGVjdWxhckludGVuc2l0eSA9IHZhbHVlXFxuXFx0XFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0XFx0fSxcXG5cXHRcXHRzcGxpdCh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0Y29uc3QgYSA9IHRnZENhbGNDbGFtcCh2YWx1ZSwgMCwgMSlcXG5cXHRcXHRcXHRzY2lzc29yMS54ID0gMFxcblxcdFxcdFxcdHNjaXNzb3IxLndpZHRoID0gYVxcblxcdFxcdFxcdHNjaXNzb3IyLnggPSBhXFxuXFx0XFx0XFx0c2Npc3NvcjIud2lkdGggPSAxIC0gYVxcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKVxcblxcdFxcdH0sXFxuXFx0fVxcbn1cXG5cXG5mdW5jdGlvbiBtYWtlUmluZyhjb250ZXh0OiBUZ2RDb250ZXh0LCBtYXRlcmlhbDogVGdkTWF0ZXJpYWwpIHtcXG5cXHRjb25zdCBkYXRhID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50c0RhdGEoKVxcblxcdGNvbnN0IGNvdW50ID0gMTZcXG5cXHRjb25zdCB5ID0gLTEuNVxcblxcdGNvbnN0IHIgPSAwLjJcXG5cXHRjb25zdCBSID0gMVxcblxcdGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xcblxcdFxcdGNvbnN0IHgwID0gUiAqIE1hdGguY29zKChpICogTWF0aC5QSSAqIDIpIC8gY291bnQpXFxuXFx0XFx0Y29uc3QgejAgPSBSICogTWF0aC5zaW4oKGkgKiBNYXRoLlBJICogMikgLyBjb3VudClcXG5cXHRcXHRjb25zdCB4MSA9IFIgKiBNYXRoLmNvcygoKGkgKyAxKSAqIE1hdGguUEkgKiAyKSAvIGNvdW50KVxcblxcdFxcdGNvbnN0IHoxID0gUiAqIE1hdGguc2luKCgoaSArIDEpICogTWF0aC5QSSAqIDIpIC8gY291bnQpXFxuXFx0XFx0Y29uc3QgdTAgPSBpIC8gY291bnRcXG5cXHRcXHRjb25zdCB1MSA9IChpICsgMSkgLyBjb3VudFxcblxcdFxcdGRhdGEuYWRkKFt4MCwgeSwgejAsIHJdLCBbeDEsIHksIHoxLCByXSwgW3UwLCB1MF0sIFt1MSwgdTFdKVxcblxcdH1cXG5cXHQvLyByZXR1cm4gbmV3IFRnZFBhaW50ZXJTZWdtZW50cyhjb250ZXh0LCB7XFxuXFx0Ly8gICAgIHJvdW5kbmVzczogNSxcXG5cXHQvLyAgICAgbWF0ZXJpYWwsXFxuXFx0Ly8gICAgIGRhdGFzZXQ6IGRhdGEubWFrZURhdGFzZXQoKSxcXG5cXHQvLyB9KVxcblxcdHJldHVybiBuZXcgVGdkUGFpbnRlclNlZ21lbnRzTW9ycGhpbmcoY29udGV4dCwge1xcblxcdFxcdHJvdW5kbmVzczogNSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHRcXHRkYXRhc2V0c1BhaXJzOiBbW2RhdGEubWFrZURhdGFzZXQoKSwgZGF0YS5tYWtlRGF0YXNldCgpXV0sXFxuXFx0fSlcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8UmV0dXJuVHlwZTx0eXBlb2YgaW5pdD4gfCBudWxsPihudWxsKVxcblxcdGNvbnN0IHNydiA9IHJlZi5jdXJyZW50XFxuXFx0Y29uc3QgW3NwZWN1bGFyRXhwb25lbnQsIHNldFNwZWN1bGFyRXhwb25lbnRdID0gdXNlRmxvYXQoXFxuXFx0XFx0MjAsXFxuXFx0XFx0c3J2Py5zcGVjdWxhckV4cG9uZW50LFxcblxcdClcXG5cXHRjb25zdCBbc3BlY3VsYXJJbnRlbnNpdHksIHNldFNwZWN1bGFySW50ZW5zaXR5XSA9IHVzZUZsb2F0KFxcblxcdFxcdDEsXFxuXFx0XFx0c3J2Py5zcGVjdWxhckludGVuc2l0eSxcXG5cXHQpXFxuXFx0Y29uc3QgW3NwbGl0LCBzZXRTcGxpdF0gPSB1c2VGbG9hdCgwLjEsIHNydj8uc3BsaXQpXFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8ZGl2PlxcblxcdFxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0XFx0b25SZWFkeT17KHNjZW5lOiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xcblxcdFxcdFxcdFxcdFxcdHJlZi5jdXJyZW50ID0gaW5pdChzY2VuZSwgYXNzZXRzKVxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0XFx0Z2xiOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0c3V6YW5lOiBTdXphbmVVUkwsXFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZToge1xcblxcdFxcdFxcdFxcdFxcdFxcdGdyaWQ6IFVWR3JpZFVSTCxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdDxWaWV3U2xpZGVyXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU9e3NwbGl0fVxcblxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRTcGxpdH1cXG5cXHRcXHRcXHRcXHRcXHRtaW49ezB9XFxuXFx0XFx0XFx0XFx0XFx0bWF4PXsxfVxcblxcdFxcdFxcdFxcdFxcdHN0ZXA9ezFlLTJ9XFxuXFx0XFx0XFx0XFx0Lz5cXG5cXHRcXHRcXHRcXHQ8Vmlld1BhbmVsXFxuXFx0XFx0XFx0XFx0XFx0ZGlzcGxheT1cXFwiZmxleFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIlxcblxcdFxcdFxcdFxcdFxcdGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCJcXG5cXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdJbnB1dE51bWJlclxcblxcdFxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJzcGVjdWxhckV4cG9uZW50XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdHZhbHVlPXtzcGVjdWxhckV4cG9uZW50fVxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRTcGVjdWxhckV4cG9uZW50fVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdJbnB1dE51bWJlclxcblxcdFxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJzcGVjdWxhckludGVuc2l0eVxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHR2YWx1ZT17c3BlY3VsYXJJbnRlbnNpdHl9XFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DaGFuZ2U9e3NldFNwZWN1bGFySW50ZW5zaXR5fVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0PC9WaWV3UGFuZWw+XFxuXFx0XFx0XFx0XFx0PFZpZXdQYW5lbFxcblxcdFxcdFxcdFxcdFxcdGRpc3BsYXk9XFxcImZsZXhcXFwiXFxuXFx0XFx0XFx0XFx0XFx0anVzdGlmeUNvbnRlbnQ9XFxcInNwYWNlLWFyb3VuZFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiXFxuXFx0XFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdFxcdDxWaWV3QnV0dG9uXFxuXFx0XFx0XFx0XFx0XFx0XFx0dmFyaWFudD1cXFwidGV4dFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcj1cXFwicHJpbWFyeS01XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2xpY2s9eygpID0+IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRzZXRTcGVjdWxhckV4cG9uZW50KDEpXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0c2V0U3BlY3VsYXJJbnRlbnNpdHkoMC41KVxcblxcdFxcdFxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdFxcdFxcdEJydXNoZWQgTWV0YWxcXG5cXHRcXHRcXHRcXHRcXHQ8L1ZpZXdCdXR0b24+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdCdXR0b25cXG5cXHRcXHRcXHRcXHRcXHRcXHR2YXJpYW50PVxcXCJ0ZXh0XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdGNvbG9yPVxcXCJwcmltYXJ5LTVcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DbGljaz17KCkgPT4ge1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdHNldFNwZWN1bGFyRXhwb25lbnQoMC4yNSlcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRzZXRTcGVjdWxhckludGVuc2l0eSgwLjEyNSlcXG5cXHRcXHRcXHRcXHRcXHRcXHR9fVxcblxcdFxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHRcXHRTb2Z0IExpZ2h0XFxuXFx0XFx0XFx0XFx0XFx0PC9WaWV3QnV0dG9uPlxcblxcdFxcdFxcdFxcdFxcdDxWaWV3QnV0dG9uXFxuXFx0XFx0XFx0XFx0XFx0XFx0dmFyaWFudD1cXFwidGV4dFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcj1cXFwicHJpbWFyeS01XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2xpY2s9eygpID0+IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRzZXRTcGVjdWxhckV4cG9uZW50KDUwKVxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdHNldFNwZWN1bGFySW50ZW5zaXR5KDIpXFxuXFx0XFx0XFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0XFx0Q2FyIFBhaW50XFxuXFx0XFx0XFx0XFx0XFx0PC9WaWV3QnV0dG9uPlxcblxcdFxcdFxcdFxcdFxcdDxWaWV3QnV0dG9uXFxuXFx0XFx0XFx0XFx0XFx0XFx0dmFyaWFudD1cXFwidGV4dFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcj1cXFwicHJpbWFyeS01XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2xpY2s9eygpID0+IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRzZXRTcGVjdWxhckludGVuc2l0eSgwKVxcblxcdFxcdFxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdFxcdFxcdFBsYXN0aWNcXG5cXHRcXHRcXHRcXHRcXHQ8L1ZpZXdCdXR0b24+XFxuXFx0XFx0XFx0XFx0PC9WaWV3UGFuZWw+XFxuXFx0XFx0XFx0PC9WaWV3PlxcblxcdFxcdDwvZGl2PlxcblxcdClcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsIiJdLCJuYW1lcyI6WyJUZ2RMaWdodCIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJMb2dpYyIsIlRnZFBhaW50ZXJNZXNoR2x0ZiIsIlRnZFBhaW50ZXJOb2RlIiwiVGdkUGFpbnRlclNjaXNzb3IiLCJUZ2RQYWludGVyU2VnbWVudHNEYXRhIiwiVGdkUGFpbnRlclNlZ21lbnRzTW9ycGhpbmciLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJ0Z2RDYWxjQ2xhbXAiLCJ3ZWJnbFByZXNldEN1bGwiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlld0J1dHRvbiIsIlZpZXdJbnB1dE51bWJlciIsIlZpZXdQYW5lbCIsIlZpZXdTbGlkZXIiLCJSZWFjdCIsIlVWR3JpZFVSTCIsIlN1emFuZVVSTCIsIlZpZXciLCJ1c2VGbG9hdCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY29sb3IiLCJtYXRlcmlhbDEiLCJtZXNoMSIsInJpbmcxIiwibWFrZVJpbmciLCJub2RlMSIsIm1hdGVyaWFsMiIsIm1lc2gyIiwicmluZzIiLCJub2RlMiIsInNjaXNzb3IxIiwic2Npc3NvcjIiLCJ0aW1lIiwiZGVsdGEiLCJzcGVlZCIsImFuZ1giLCJhbmdZIiwiYW5nWiIsInNwZWN1bGFyRXhwb25lbnQiLCJ2YWx1ZSIsInNwZWN1bGFySW50ZW5zaXR5Iiwic3BsaXQiLCJhIiwibWF0ZXJpYWwiLCJkYXRhIiwiY291bnQiLCJ5IiwiciIsIlIiLCJpIiwieDAiLCJNYXRoIiwiejAiLCJ4MSIsInoxIiwidTAiLCJ1MSIsIkRlbW8iLCJyZWYiLCJzcnYiLCJfdXNlRmxvYXQiLCJzZXRTcGVjdWxhckV4cG9uZW50IiwiX3VzZUZsb2F0MSIsInNldFNwZWN1bGFySW50ZW5zaXR5IiwiX3VzZUZsb2F0MiIsInNldFNwbGl0Iiwib25SZWFkeSIsInNjZW5lIiwib25DbGljayIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUF1QnVCO0FBTUQ7QUFDRztBQUMwQjtBQUNGO0FBQ0c7QUFDTjtBQUU5QyxTQUFTdUIsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztJQUNoRCw0QkFBNEI7SUFDNUIsSUFBTUMsUUFBUSxJQUFJaEIsNENBQVlBLENBQUNjLFNBQVMsVUFBVSxDQUFDQyxPQUFPLEtBQUssQ0FBQyxJQUFJO0lBQ3BFLElBQU1FLFlBQVksSUFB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