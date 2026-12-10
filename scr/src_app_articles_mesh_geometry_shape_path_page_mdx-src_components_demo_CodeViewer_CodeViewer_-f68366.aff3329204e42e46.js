"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_path_page_mdx-src_components_demo_CodeViewer_CodeViewer_-f68366"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
57503(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/uv-grid.0665e1a40d7dcc63.webp";

},
63608(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(90254);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n    const clear = new TgdPainterClear(context, {\n        color: [0.1, 0.1, 0.1, 1],\n        depth: 1,\n    })\n    const texture = new TgdTexture2D(context, {\n        load: assets.image.uvGrid,\n    })\n    // The skybox is not painted: it is only used for the reflections.\n    const skybox = new TgdTextureCube(context, {\n        imagePosX: assets.image.posX,\n        imagePosY: assets.image.posY,\n        imagePosZ: assets.image.posZ,\n        imageNegX: assets.image.negX,\n        imageNegY: assets.image.negY,\n        imageNegZ: assets.image.negZ,\n    })\n    const material = new TgdMaterialGlobal({\n        color: texture,\n        ambientColor: skybox,\n    })\n    // Brushed metal.\n    material.specularExponent = 1\n    material.specularIntensity = 1.5\n    const group = new TgdPainterState(context, {\n        depth: \"less\",\n        cull: \"back\",\n    })\n    fillGroup(context, group, material, SHAPES.ghost, \"evenodd\")\n    context.add(clear, group)\n    context.camera.fitSpaceAtTarget(6.5, 6.5)\n    context.paint()\n    new TgdControllerCameraOrbit(context, {\n        inertiaOrbit: 1000,\n        inertiaZoom: 1000,\n    })\n    return { context, group, material }\n}",
    "fillGroup()": "/**\n * Replace the content of `group` with the same path in four versions:\n * flat, with a thickness, with a round bevel and with a concave bevel.\n */\nfunction fillGroup(\n    context: TgdContext,\n    group: TgdPainterState,\n    material: TgdMaterial,\n    path: string,\n    fillRule: TgdGeometryPathFillRule,\n) {\n    // The previous meshes are deleted, but not the material they share.\n    group.removeAll()\n    group.add(\n        // Flat.\n        createShape(context, material, path, -1.5, +1.5, { flipY: true, fillRule }),\n        // With a thickness.\n        createShape(context, material, path, +1.5, +1.5, {\n            flipY: true,\n            fillRule,\n            thickness: 4,\n        }),\n        // With a round bevel.\n        createShape(context, material, path, -1.5, -1.5, {\n            flipY: true,\n            fillRule,\n            thickness: 4,\n            bevel: { width: 0.8, segments: 8 },\n        }),\n        // With a concave bevel.\n        createShape(context, material, path, +1.5, -1.5, {\n            flipY: true,\n            fillRule,\n            thickness: 4,\n            bevel: { width: 0.8, segments: 32, profileShape: 0.125 },\n        }),\n    )\n}",
    "createShape()": "/**\n * The icons are 24x24. Once flipped, it goes from (0, -24) to (24, 0),\n * so we center it on (x, y).\n */\nfunction createShape(\n    context: TgdContext,\n    material: TgdMaterial,\n    path: string,\n    x: number,\n    y: number,\n    options: TgdGeometryPathOptions,\n) {\n    const scale = 0.1\n    const mesh = new TgdPainterMesh(context, {\n        geometry: new TgdGeometryPath(path, options),\n        material,\n    })\n    mesh.transfo.setScale(scale)\n    mesh.transfo.setPosition(x - 12 * scale, y + 12 * scale, 0)\n    return mesh\n}"
};
var FULL = "import {\n    type TgdContext,\n    TgdControllerCameraOrbit,\n    TgdGeometryPath,\n    type TgdGeometryPathFillRule,\n    type TgdGeometryPathOptions,\n    type TgdMaterial,\n    TgdMaterialGlobal,\n    TgdPainterClear,\n    TgdPainterMesh,\n    TgdPainterState,\n    TgdTexture2D,\n    TgdTextureCube,\n} from \"@tolokoban/tgd\"\nimport { ViewOptions, ViewPanel } from \"@tolokoban/ui\"\nimport React from \"react\"\n\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport UVGridURL from \"@/assets/image/uv-grid.webp\"\nimport PosX from \"@/assets/cubemap/sky/contrast/posX.webp\"\nimport PosY from \"@/assets/cubemap/sky/contrast/posY.webp\"\nimport PosZ from \"@/assets/cubemap/sky/contrast/posZ.webp\"\nimport NegX from \"@/assets/cubemap/sky/contrast/negX.webp\"\nimport NegY from \"@/assets/cubemap/sky/contrast/negY.webp\"\nimport NegZ from \"@/assets/cubemap/sky/contrast/negZ.webp\"\n\nconst GHOST =\n    \"M12,2A9,9 0 0,0 3,11V22L6,19L9,22L12,19L15,22L18,19L21,22V11A9,9 0 0,0 12,2M9,8A2,2 0 0,1 11,10A2,2 0 0,1 9,12A2,2 0 0,1 7,10A2,2 0 0,1 9,8M15,8A2,2 0 0,1 17,10A2,2 0 0,1 15,12A2,2 0 0,1 13,10A2,2 0 0,1 15,8Z\"\n/**\n * Three concentric circles, all turning in the same direction.\n * With \"evenodd\", the middle one is a hole. With \"nonzero\", it is a full disc.\n */\nconst TARGET =\n    \"M2,12A10,10 0 1,1 22,12A10,10 0 1,1 2,12ZM6,12A6,6 0 1,1 18,12A6,6 0 1,1 6,12ZM10,12A2,2 0 1,1 14,12A2,2 0 1,1 10,12Z\"\nconst SHAPES = { ghost: GHOST, target: TARGET }\n\ntype Shape = keyof typeof SHAPES\n\nfunction init(context: TgdContext, assets: Assets) {\n    const clear = new TgdPainterClear(context, {\n        color: [0.1, 0.1, 0.1, 1],\n        depth: 1,\n    })\n    const texture = new TgdTexture2D(context, {\n        load: assets.image.uvGrid,\n    })\n    // The skybox is not painted: it is only used for the reflections.\n    const skybox = new TgdTextureCube(context, {\n        imagePosX: assets.image.posX,\n        imagePosY: assets.image.posY,\n        imagePosZ: assets.image.posZ,\n        imageNegX: assets.image.negX,\n        imageNegY: assets.image.negY,\n        imageNegZ: assets.image.negZ,\n    })\n    const material = new TgdMaterialGlobal({\n        color: texture,\n        ambientColor: skybox,\n    })\n    // Brushed metal.\n    material.specularExponent = 1\n    material.specularIntensity = 1.5\n    const group = new TgdPainterState(context, {\n        depth: \"less\",\n        cull: \"back\",\n    })\n    fillGroup(context, group, material, SHAPES.ghost, \"evenodd\")\n    context.add(clear, group)\n    context.camera.fitSpaceAtTarget(6.5, 6.5)\n    context.paint()\n    new TgdControllerCameraOrbit(context, {\n        inertiaOrbit: 1000,\n        inertiaZoom: 1000,\n    })\n    return { context, group, material }\n}\n\nexport default function Demo() {\n    const ref = React.useRef<ReturnType<typeof init> | null>(null)\n    const [shape, setShape] = React.useState<Shape>(\"ghost\")\n    const [fillRule, setFillRule] = React.useState<TgdGeometryPathFillRule>(\"evenodd\")\n    const update = (shape: Shape, fillRule: TgdGeometryPathFillRule) => {\n        setShape(shape)\n        setFillRule(fillRule)\n        const scene = ref.current\n        if (!scene) return\n\n        fillGroup(scene.context, scene.group, scene.material, SHAPES[shape], fillRule)\n        scene.context.paint()\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                ref.current = init(context, assets)\n            }}\n            assets={{\n                image: {\n                    uvGrid: UVGridURL,\n                    posX: PosX,\n                    posY: PosY,\n                    posZ: PosZ,\n                    negX: NegX,\n                    negY: NegY,\n                    negZ: NegZ,\n                },\n            }}\n            gizmo>\n            <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" gap=\"S\">\n                <ViewOptions label=\"Shape\" value={shape} onChange={(value: Shape) => update(value, fillRule)}>\n                    <div key=\"ghost\">ghost</div>\n                    <div key=\"target\">target</div>\n                </ViewOptions>\n                <ViewOptions\n                    label=\"fillRule\"\n                    value={fillRule}\n                    onChange={(value: TgdGeometryPathFillRule) => update(shape, value)}>\n                    <div key=\"evenodd\">evenodd</div>\n                    <div key=\"nonzero\">nonzero</div>\n                </ViewOptions>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * Replace the content of `group` with the same path in four versions:\n * flat, with a thickness, with a round bevel and with a concave bevel.\n */\nfunction fillGroup(\n    context: TgdContext,\n    group: TgdPainterState,\n    material: TgdMaterial,\n    path: string,\n    fillRule: TgdGeometryPathFillRule,\n) {\n    // The previous meshes are deleted, but not the material they share.\n    group.removeAll()\n    group.add(\n        // Flat.\n        createShape(context, material, path, -1.5, +1.5, { flipY: true, fillRule }),\n        // With a thickness.\n        createShape(context, material, path, +1.5, +1.5, {\n            flipY: true,\n            fillRule,\n            thickness: 4,\n        }),\n        // With a round bevel.\n        createShape(context, material, path, -1.5, -1.5, {\n            flipY: true,\n            fillRule,\n            thickness: 4,\n            bevel: { width: 0.8, segments: 8 },\n        }),\n        // With a concave bevel.\n        createShape(context, material, path, +1.5, -1.5, {\n            flipY: true,\n            fillRule,\n            thickness: 4,\n            bevel: { width: 0.8, segments: 32, profileShape: 0.125 },\n        }),\n    )\n}\n\n/**\n * The icons are 24x24. Once flipped, it goes from (0, -24) to (24, 0),\n * so we center it on (x, y).\n */\nfunction createShape(\n    context: TgdContext,\n    material: TgdMaterial,\n    path: string,\n    x: number,\n    y: number,\n    options: TgdGeometryPathOptions,\n) {\n    const scale = 0.1\n    const mesh = new TgdPainterMesh(context, {\n        geometry: new TgdGeometryPath(path, options),\n        material,\n    })\n    mesh.transfo.setScale(scale)\n    mesh.transfo.setPosition(x - 12 * scale, y + 12 * scale, 0)\n    return mesh\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
90254(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
/* import */ var _assets_image_uv_grid_webp__rspack_import_5 = __webpack_require__(57503);
/* import */ var _assets_cubemap_sky_contrast_posX_webp__rspack_import_6 = __webpack_require__(10618);
/* import */ var _assets_cubemap_sky_contrast_posY_webp__rspack_import_7 = __webpack_require__(24645);
/* import */ var _assets_cubemap_sky_contrast_posZ_webp__rspack_import_8 = __webpack_require__(85720);
/* import */ var _assets_cubemap_sky_contrast_negX_webp__rspack_import_9 = __webpack_require__(28814);
/* import */ var _assets_cubemap_sky_contrast_negY_webp__rspack_import_10 = __webpack_require__(51561);
/* import */ var _assets_cubemap_sky_contrast_negZ_webp__rspack_import_11 = __webpack_require__(30892);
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












var GHOST = "M12,2A9,9 0 0,0 3,11V22L6,19L9,22L12,19L15,22L18,19L21,22V11A9,9 0 0,0 12,2M9,8A2,2 0 0,1 11,10A2,2 0 0,1 9,12A2,2 0 0,1 7,10A2,2 0 0,1 9,8M15,8A2,2 0 0,1 17,10A2,2 0 0,1 15,12A2,2 0 0,1 13,10A2,2 0 0,1 15,8Z";
/**
 * Three concentric circles, all turning in the same direction.
 * With "evenodd", the middle one is a hole. With "nonzero", it is a full disc.
 */ var TARGET = "M2,12A10,10 0 1,1 22,12A10,10 0 1,1 2,12ZM6,12A6,6 0 1,1 18,12A6,6 0 1,1 6,12ZM10,12A2,2 0 1,1 14,12A2,2 0 1,1 10,12Z";
var SHAPES = {
    ghost: GHOST,
    target: TARGET
};
// #begin
function init(context, assets) {
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.1,
            0.1,
            1
        ],
        depth: 1
    });
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        load: assets.image.uvGrid
    });
    // The skybox is not painted: it is only used for the reflections.
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.posX,
        imagePosY: assets.image.posY,
        imagePosZ: assets.image.posZ,
        imageNegX: assets.image.negX,
        imageNegY: assets.image.negY,
        imageNegZ: assets.image.negZ
    });
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialGlobal({
        color: texture,
        ambientColor: skybox
    });
    // Brushed metal.
    material.specularExponent = 1;
    material.specularIntensity = 1.5;
    var group = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back"
    });
    fillGroup(context, group, material, SHAPES.ghost, "evenodd");
    context.add(clear, group);
    context.camera.fitSpaceAtTarget(6.5, 6.5);
    context.paint();
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 1000,
        inertiaZoom: 1000
    });
    return {
        context: context,
        group: group,
        material: material
    };
}
// #end
function Demo() {
    var ref = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState("ghost"), 2), shape = _React_useState[0], setShape = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState("evenodd"), 2), fillRule = _React_useState1[0], setFillRule = _React_useState1[1];
    var update = function update(shape, fillRule) {
        setShape(shape);
        setFillRule(fillRule);
        var scene = ref.current;
        if (!scene) return;
        fillGroup(scene.context, scene.group, scene.material, SHAPES[shape], fillRule);
        scene.context.paint();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            ref.current = init(context, assets);
        },
        assets: {
            image: {
                uvGrid: _assets_image_uv_grid_webp__rspack_import_5,
                posX: _assets_cubemap_sky_contrast_posX_webp__rspack_import_6,
                posY: _assets_cubemap_sky_contrast_posY_webp__rspack_import_7,
                posZ: _assets_cubemap_sky_contrast_posZ_webp__rspack_import_8,
                negX: _assets_cubemap_sky_contrast_negX_webp__rspack_import_9,
                negY: _assets_cubemap_sky_contrast_negY_webp__rspack_import_10,
                negZ: _assets_cubemap_sky_contrast_negZ_webp__rspack_import_11
            }
        },
        gizmo: true,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            gap: "S",
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    label: "Shape",
                    value: shape,
                    onChange: function onChange(value) {
                        return update(value, fillRule);
                    },
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "ghost"
                        }, "ghost", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
                            lineNumber: 112,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "target"
                        }, "target", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
                            lineNumber: 113,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
                    lineNumber: 111,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    label: "fillRule",
                    value: fillRule,
                    onChange: function onChange(value) {
                        return update(shape, value);
                    },
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "evenodd"
                        }, "evenodd", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
                            lineNumber: 119,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "nonzero"
                        }, "nonzero", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
                            lineNumber: 120,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
                    lineNumber: 115,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
            lineNumber: 110,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/_/main.demo/main.demo.tsx",
        lineNumber: 94,
        columnNumber: 9
    }, this);
}
// #begin fillGroup()
/**
 * Replace the content of `group` with the same path in four versions:
 * flat, with a thickness, with a round bevel and with a concave bevel.
 */ function fillGroup(context, group, material, path, fillRule) {
    // The previous meshes are deleted, but not the material they share.
    group.removeAll();
    group.add(// Flat.
    createShape(context, material, path, -1.5, +1.5, {
        flipY: true,
        fillRule: fillRule
    }), // With a thickness.
    createShape(context, material, path, +1.5, +1.5, {
        flipY: true,
        fillRule: fillRule,
        thickness: 4
    }), // With a round bevel.
    createShape(context, material, path, -1.5, -1.5, {
        flipY: true,
        fillRule: fillRule,
        thickness: 4,
        bevel: {
            width: 0.8,
            segments: 8
        }
    }), // With a concave bevel.
    createShape(context, material, path, +1.5, -1.5, {
        flipY: true,
        fillRule: fillRule,
        thickness: 4,
        bevel: {
            width: 0.8,
            segments: 32,
            profileShape: 0.125
        }
    }));
}
// #end
// #begin createShape()
/**
 * The icons are 24x24. Once flipped, it goes from (0, -24) to (24, 0),
 * so we center it on (x, y).
 */ function createShape(context, material, path, x, y, options) {
    var scale = 0.1;
    var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryPath(path, options),
        material: material
    });
    mesh.transfo.setScale(scale);
    mesh.transfo.setPosition(x - 12 * scale, y + 12 * scale, 0);
    return mesh;
} // #end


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
51305(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(63608);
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
        ol: "ol",
        p: "p",
        pre: "pre",
        span: "span",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdGeometryPath.html",
                    children: "TgdGeometryPath"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "A shape filled from an ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/d",
                        children: "SVG path"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 7,
                        columnNumber: 24
                    }, this),
                    ".\nIt is flat (Z = 0), unless you give it a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "thickness"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 8,
                        columnNumber: 42
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 7,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdGeometryPath"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"M0,0 L4,0 L4,4 L0,4 Z M1,1 L3,1 L2,3 Z\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx"
                        }, this),
                        ")\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                    lineNumber: 10,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "The demo shows the same SVG path four times:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ol, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: "Flat."
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "With a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "thickness"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 17,
                                columnNumber: 11
                            }, this),
                            " of 4."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "With a thickness and a round ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "bevel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 18,
                                columnNumber: 33
                            }, this),
                            " of 8 segments."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "With a thickness and a concave ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "bevel"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 19,
                                columnNumber: 35
                            }, this),
                            " of 32 segments and a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "profileShape"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 19,
                                columnNumber: 64
                            }, this),
                            " of 0.125."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 16,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Use the controls to switch between two paths and between the two ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "fillRule"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 21,
                        columnNumber: 66
                    }, this),
                    ":\nthe ghost looks the same with both rules, because its eyes turn in the other direction,\nbut the middle circle of the target disappears with ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "\"nonzero\""
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 23,
                        columnNumber: 53
                    }, this),
                    ", because all its circles turn in the same direction."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "All the SVG path commands are supported, with their lowercase (relative) versions:\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "M"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 26,
                        columnNumber: 1
                    }, this),
                    " (move), ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "L"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 26,
                        columnNumber: 13
                    }, this),
                    " (line), ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "H"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 26,
                        columnNumber: 25
                    }, this),
                    " (horizontal line), ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "V"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 26,
                        columnNumber: 48
                    }, this),
                    " (vertical line),\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "Q"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 27,
                        columnNumber: 1
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "T"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    " (quadratic Bézier curve), ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "C"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 27,
                        columnNumber: 39
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "S"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 27,
                        columnNumber: 47
                    }, this),
                    " (cubic Bézier curve),\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "A"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 28,
                        columnNumber: 1
                    }, this),
                    " (elliptical arc) and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "Z"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 28,
                        columnNumber: 26
                    }, this),
                    " (close).\nEach subpath is a closed contour, even without ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "Z"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 29,
                        columnNumber: 48
                    }, this),
                    ".\nHoles depend on the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "fillRule"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 30,
                        columnNumber: 21
                    }, this),
                    " option, like the SVG ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill-rule",
                        children: "fill-rule"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 30,
                        columnNumber: 53
                    }, this),
                    " attribute."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 25,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Options:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 32,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                                children: [
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "curveSegments"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 34,
                                        columnNumber: 3
                                    }, this),
                                    ": number of segments used to approximate each Bézier curve,\nor each quarter turn of an arc (default to ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "16"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 35,
                                        columnNumber: 46
                                    }, this),
                                    ")."
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 34,
                                columnNumber: 3
                            }, this),
                            "\n"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 34,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                                children: [
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "flipY"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 36,
                                        columnNumber: 3
                                    }, this),
                                    ": the Y axis points down in SVG, but up in WebGL. Set it to ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "true"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 36,
                                        columnNumber: 70
                                    }, this),
                                    " to see\nthe shape as in an SVG image (default to ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "false"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 37,
                                        columnNumber: 44
                                    }, this),
                                    ")."
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 36,
                                columnNumber: 3
                            }, this),
                            "\n"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 36,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                                children: [
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "fillRule"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 38,
                                        columnNumber: 3
                                    }, this),
                                    ": which parts of the path are inside the shape (default to ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "\"evenodd\""
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 38,
                                        columnNumber: 72
                                    }, this),
                                    "):"
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 38,
                                columnNumber: 3
                            }, this),
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                                children: [
                                    "\n",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                                        children: [
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "\"evenodd\""
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 39,
                                                columnNumber: 5
                                            }, this),
                                            ": a contour inside an odd number of other contours is a hole."
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 39,
                                        columnNumber: 3
                                    }, this),
                                    "\n",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                                        children: [
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "\"nonzero\""
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 40,
                                                columnNumber: 5
                                            }, this),
                                            ": contours turning in the same direction are merged, and a contour\nturning the other way inside them is a hole. Use it for font glyphs, whose contours\noften overlap (the bar and the stem of a \"T\" are often two overlapping rectangles)."
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 40,
                                        columnNumber: 3
                                    }, this),
                                    "\n"
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 39,
                                columnNumber: 3
                            }, this),
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                                children: "With both rules, the contours can cross themselves and each other:\nthe geometry only keeps the outline of the filled area, so there are no hidden faces inside the volume."
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 44,
                                columnNumber: 3
                            }, this),
                            "\n"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 38,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                                children: [
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "thickness"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 46,
                                        columnNumber: 3
                                    }, this),
                                    ": if greater than 0, the shape is extruded along Z, from ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "-thickness / 2"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 46,
                                        columnNumber: 71
                                    }, this),
                                    "\nto ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "+thickness / 2"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 47,
                                        columnNumber: 6
                                    }, this),
                                    " (default to ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "0"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 47,
                                        columnNumber: 35
                                    }, this),
                                    ", a flat shape at Z = 0)."
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 46,
                                columnNumber: 3
                            }, this),
                            "\n"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 46,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                                children: [
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "bevel"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 48,
                                        columnNumber: 3
                                    }, this),
                                    ": rounds the edges of the front and back faces, like the Bevel modifier of Blender\n(only with a ",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                        children: "thickness"
                                    }, undefined, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 49,
                                        columnNumber: 16
                                    }, this),
                                    "):"
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 48,
                                columnNumber: 3
                            }, this),
                            "\n",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                                children: [
                                    "\n",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                                        children: [
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "width"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 50,
                                                columnNumber: 5
                                            }, this),
                                            ": bevel amount, no more than half the thickness. Keep it smaller than the\ndetails of the shape (thin parts, small holes...), or the faces will overlap themselves."
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 50,
                                        columnNumber: 3
                                    }, this),
                                    "\n",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                                        children: [
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "segments"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 52,
                                                columnNumber: 5
                                            }, this),
                                            ": number of segments of the curved edges."
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 52,
                                        columnNumber: 3
                                    }, this),
                                    "\n",
                                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                                        children: [
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "profileShape"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 53,
                                                columnNumber: 5
                                            }, this),
                                            ": superellipse factor, ",
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "0.25"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 53,
                                                columnNumber: 42
                                            }, this),
                                            " for a straight chamfer, ",
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "0.5"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 53,
                                                columnNumber: 73
                                            }, this),
                                            " for a\ncircular arc (default), towards ",
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "1"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 54,
                                                columnNumber: 37
                                            }, this),
                                            " for a square corner, and towards ",
                                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                                children: "0"
                                            }, undefined, false, {
                                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                                lineNumber: 54,
                                                columnNumber: 74
                                            }, this),
                                            " for a concave one."
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                        lineNumber: 53,
                                        columnNumber: 3
                                    }, this),
                                    "\n"
                                ]
                            }, undefined, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                                lineNumber: 50,
                                columnNumber: 3
                            }, this),
                            "\n"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 48,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 34,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The geometry provides ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "POSITION"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 56,
                        columnNumber: 23
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "NORMAL"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 56,
                        columnNumber: 35
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TEXCOORD_0"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 56,
                        columnNumber: 48
                    }, this),
                    " attributes.\nOn the front and back faces, the UVs go from ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "[0, 1]"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 57,
                        columnNumber: 46
                    }, this),
                    " (bottom left) to ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "[1, 0]"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                        lineNumber: 57,
                        columnNumber: 72
                    }, this),
                    " (top right)\nover the bounding box of the shape.\nOn the sides, U goes from 0 to 1 along the contour, and V from 1 (front) to 0 (back).\nThe normals of the sides are smooth along the curves, but sharp on corners of more than 30°."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 56,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 62,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/geometry",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                    lineNumber: 64,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
                lineNumber: 64,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/path/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9wYXRoX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyXy1mNjgzNjYuYWZmMzMyOTIwNGU0MmU0Ni5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9wYXRoL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9wYXRoL18vbWFpbi5kZW1vL21haW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvcGF0aC9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcImZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG4gICAgY29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG4gICAgICAgIGNvbG9yOiBbMC4xLCAwLjEsIDAuMSwgMV0sXFxuICAgICAgICBkZXB0aDogMSxcXG4gICAgfSlcXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcbiAgICAgICAgbG9hZDogYXNzZXRzLmltYWdlLnV2R3JpZCxcXG4gICAgfSlcXG4gICAgLy8gVGhlIHNreWJveCBpcyBub3QgcGFpbnRlZDogaXQgaXMgb25seSB1c2VkIGZvciB0aGUgcmVmbGVjdGlvbnMuXFxuICAgIGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuICAgICAgICBpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxcbiAgICAgICAgaW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG4gICAgICAgIGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXFxuICAgICAgICBpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxcbiAgICAgICAgaW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG4gICAgICAgIGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXFxuICAgIH0pXFxuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG4gICAgICAgIGNvbG9yOiB0ZXh0dXJlLFxcbiAgICAgICAgYW1iaWVudENvbG9yOiBza3lib3gsXFxuICAgIH0pXFxuICAgIC8vIEJydXNoZWQgbWV0YWwuXFxuICAgIG1hdGVyaWFsLnNwZWN1bGFyRXhwb25lbnQgPSAxXFxuICAgIG1hdGVyaWFsLnNwZWN1bGFySW50ZW5zaXR5ID0gMS41XFxuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICBkZXB0aDogXFxcImxlc3NcXFwiLFxcbiAgICAgICAgY3VsbDogXFxcImJhY2tcXFwiLFxcbiAgICB9KVxcbiAgICBmaWxsR3JvdXAoY29udGV4dCwgZ3JvdXAsIG1hdGVyaWFsLCBTSEFQRVMuZ2hvc3QsIFxcXCJldmVub2RkXFxcIilcXG4gICAgY29udGV4dC5hZGQoY2xlYXIsIGdyb3VwKVxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYuNSwgNi41KVxcbiAgICBjb250ZXh0LnBhaW50KClcXG4gICAgbmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuICAgICAgICBpbmVydGlhT3JiaXQ6IDEwMDAsXFxuICAgICAgICBpbmVydGlhWm9vbTogMTAwMCxcXG4gICAgfSlcXG4gICAgcmV0dXJuIHsgY29udGV4dCwgZ3JvdXAsIG1hdGVyaWFsIH1cXG59XCIsXCJmaWxsR3JvdXAoKVwiOlwiLyoqXFxuICogUmVwbGFjZSB0aGUgY29udGVudCBvZiBgZ3JvdXBgIHdpdGggdGhlIHNhbWUgcGF0aCBpbiBmb3VyIHZlcnNpb25zOlxcbiAqIGZsYXQsIHdpdGggYSB0aGlja25lc3MsIHdpdGggYSByb3VuZCBiZXZlbCBhbmQgd2l0aCBhIGNvbmNhdmUgYmV2ZWwuXFxuICovXFxuZnVuY3Rpb24gZmlsbEdyb3VwKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBncm91cDogVGdkUGFpbnRlclN0YXRlLFxcbiAgICBtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuICAgIHBhdGg6IHN0cmluZyxcXG4gICAgZmlsbFJ1bGU6IFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlLFxcbikge1xcbiAgICAvLyBUaGUgcHJldmlvdXMgbWVzaGVzIGFyZSBkZWxldGVkLCBidXQgbm90IHRoZSBtYXRlcmlhbCB0aGV5IHNoYXJlLlxcbiAgICBncm91cC5yZW1vdmVBbGwoKVxcbiAgICBncm91cC5hZGQoXFxuICAgICAgICAvLyBGbGF0LlxcbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsIC0xLjUsICsxLjUsIHsgZmxpcFk6IHRydWUsIGZpbGxSdWxlIH0pLFxcbiAgICAgICAgLy8gV2l0aCBhIHRoaWNrbmVzcy5cXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCArMS41LCArMS41LCB7XFxuICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgZmlsbFJ1bGUsXFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxcbiAgICAgICAgfSksXFxuICAgICAgICAvLyBXaXRoIGEgcm91bmQgYmV2ZWwuXFxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgLTEuNSwgLTEuNSwge1xcbiAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICAgICAgICAgIGZpbGxSdWxlLFxcbiAgICAgICAgICAgIHRoaWNrbmVzczogNCxcXG4gICAgICAgICAgICBiZXZlbDogeyB3aWR0aDogMC44LCBzZWdtZW50czogOCB9LFxcbiAgICAgICAgfSksXFxuICAgICAgICAvLyBXaXRoIGEgY29uY2F2ZSBiZXZlbC5cXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCArMS41LCAtMS41LCB7XFxuICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgZmlsbFJ1bGUsXFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxcbiAgICAgICAgICAgIGJldmVsOiB7IHdpZHRoOiAwLjgsIHNlZ21lbnRzOiAzMiwgcHJvZmlsZVNoYXBlOiAwLjEyNSB9LFxcbiAgICAgICAgfSksXFxuICAgIClcXG59XCIsXCJjcmVhdGVTaGFwZSgpXCI6XCIvKipcXG4gKiBUaGUgaWNvbnMgYXJlIDI0eDI0LiBPbmNlIGZsaXBwZWQsIGl0IGdvZXMgZnJvbSAoMCwgLTI0KSB0byAoMjQsIDApLFxcbiAqIHNvIHdlIGNlbnRlciBpdCBvbiAoeCwgeSkuXFxuICovXFxuZnVuY3Rpb24gY3JlYXRlU2hhcGUoXFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXFxuICAgIG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcXG4gICAgcGF0aDogc3RyaW5nLFxcbiAgICB4OiBudW1iZXIsXFxuICAgIHk6IG51bWJlcixcXG4gICAgb3B0aW9uczogVGdkR2VvbWV0cnlQYXRoT3B0aW9ucyxcXG4pIHtcXG4gICAgY29uc3Qgc2NhbGUgPSAwLjFcXG4gICAgY29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGF0aChwYXRoLCBvcHRpb25zKSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICB9KVxcbiAgICBtZXNoLnRyYW5zZm8uc2V0U2NhbGUoc2NhbGUpXFxuICAgIG1lc2gudHJhbnNmby5zZXRQb3NpdGlvbih4IC0gMTIgKiBzY2FsZSwgeSArIDEyICogc2NhbGUsIDApXFxuICAgIHJldHVybiBtZXNoXFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG4gICAgdHlwZSBUZ2RDb250ZXh0LFxcbiAgICBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuICAgIFRnZEdlb21ldHJ5UGF0aCxcXG4gICAgdHlwZSBUZ2RHZW9tZXRyeVBhdGhGaWxsUnVsZSxcXG4gICAgdHlwZSBUZ2RHZW9tZXRyeVBhdGhPcHRpb25zLFxcbiAgICB0eXBlIFRnZE1hdGVyaWFsLFxcbiAgICBUZ2RNYXRlcmlhbEdsb2JhbCxcXG4gICAgVGdkUGFpbnRlckNsZWFyLFxcbiAgICBUZ2RQYWludGVyTWVzaCxcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RUZXh0dXJlMkQsXFxuICAgIFRnZFRleHR1cmVDdWJlLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IHsgVmlld09wdGlvbnMsIFZpZXdQYW5lbCB9IGZyb20gXFxcIkB0b2xva29iYW4vdWlcXFwiXFxuaW1wb3J0IFJlYWN0IGZyb20gXFxcInJlYWN0XFxcIlxcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcbmltcG9ydCBVVkdyaWRVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC53ZWJwXFxcIlxcbmltcG9ydCBQb3NYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1gud2VicFxcXCJcXG5pbXBvcnQgUG9zWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NZLndlYnBcXFwiXFxuaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXFxcIlxcbmltcG9ydCBOZWdYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1gud2VicFxcXCJcXG5pbXBvcnQgTmVnWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdZLndlYnBcXFwiXFxuaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXFxcIlxcblxcbmNvbnN0IEdIT1NUID1cXG4gICAgXFxcIk0xMiwyQTksOSAwIDAsMCAzLDExVjIyTDYsMTlMOSwyMkwxMiwxOUwxNSwyMkwxOCwxOUwyMSwyMlYxMUE5LDkgMCAwLDAgMTIsMk05LDhBMiwyIDAgMCwxIDExLDEwQTIsMiAwIDAsMSA5LDEyQTIsMiAwIDAsMSA3LDEwQTIsMiAwIDAsMSA5LDhNMTUsOEEyLDIgMCAwLDEgMTcsMTBBMiwyIDAgMCwxIDE1LDEyQTIsMiAwIDAsMSAxMywxMEEyLDIgMCAwLDEgMTUsOFpcXFwiXFxuLyoqXFxuICogVGhyZWUgY29uY2VudHJpYyBjaXJjbGVzLCBhbGwgdHVybmluZyBpbiB0aGUgc2FtZSBkaXJlY3Rpb24uXFxuICogV2l0aCBcXFwiZXZlbm9kZFxcXCIsIHRoZSBtaWRkbGUgb25lIGlzIGEgaG9sZS4gV2l0aCBcXFwibm9uemVyb1xcXCIsIGl0IGlzIGEgZnVsbCBkaXNjLlxcbiAqL1xcbmNvbnN0IFRBUkdFVCA9XFxuICAgIFxcXCJNMiwxMkExMCwxMCAwIDEsMSAyMiwxMkExMCwxMCAwIDEsMSAyLDEyWk02LDEyQTYsNiAwIDEsMSAxOCwxMkE2LDYgMCAxLDEgNiwxMlpNMTAsMTJBMiwyIDAgMSwxIDE0LDEyQTIsMiAwIDEsMSAxMCwxMlpcXFwiXFxuY29uc3QgU0hBUEVTID0geyBnaG9zdDogR0hPU1QsIHRhcmdldDogVEFSR0VUIH1cXG5cXG50eXBlIFNoYXBlID0ga2V5b2YgdHlwZW9mIFNIQVBFU1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG4gICAgY29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG4gICAgICAgIGNvbG9yOiBbMC4xLCAwLjEsIDAuMSwgMV0sXFxuICAgICAgICBkZXB0aDogMSxcXG4gICAgfSlcXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcbiAgICAgICAgbG9hZDogYXNzZXRzLmltYWdlLnV2R3JpZCxcXG4gICAgfSlcXG4gICAgLy8gVGhlIHNreWJveCBpcyBub3QgcGFpbnRlZDogaXQgaXMgb25seSB1c2VkIGZvciB0aGUgcmVmbGVjdGlvbnMuXFxuICAgIGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuICAgICAgICBpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5wb3NYLFxcbiAgICAgICAgaW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG4gICAgICAgIGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXFxuICAgICAgICBpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5uZWdYLFxcbiAgICAgICAgaW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG4gICAgICAgIGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXFxuICAgIH0pXFxuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG4gICAgICAgIGNvbG9yOiB0ZXh0dXJlLFxcbiAgICAgICAgYW1iaWVudENvbG9yOiBza3lib3gsXFxuICAgIH0pXFxuICAgIC8vIEJydXNoZWQgbWV0YWwuXFxuICAgIG1hdGVyaWFsLnNwZWN1bGFyRXhwb25lbnQgPSAxXFxuICAgIG1hdGVyaWFsLnNwZWN1bGFySW50ZW5zaXR5ID0gMS41XFxuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuICAgICAgICBkZXB0aDogXFxcImxlc3NcXFwiLFxcbiAgICAgICAgY3VsbDogXFxcImJhY2tcXFwiLFxcbiAgICB9KVxcbiAgICBmaWxsR3JvdXAoY29udGV4dCwgZ3JvdXAsIG1hdGVyaWFsLCBTSEFQRVMuZ2hvc3QsIFxcXCJldmVub2RkXFxcIilcXG4gICAgY29udGV4dC5hZGQoY2xlYXIsIGdyb3VwKVxcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYuNSwgNi41KVxcbiAgICBjb250ZXh0LnBhaW50KClcXG4gICAgbmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuICAgICAgICBpbmVydGlhT3JiaXQ6IDEwMDAsXFxuICAgICAgICBpbmVydGlhWm9vbTogMTAwMCxcXG4gICAgfSlcXG4gICAgcmV0dXJuIHsgY29udGV4dCwgZ3JvdXAsIG1hdGVyaWFsIH1cXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgcmVmID0gUmVhY3QudXNlUmVmPFJldHVyblR5cGU8dHlwZW9mIGluaXQ+IHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgW3NoYXBlLCBzZXRTaGFwZV0gPSBSZWFjdC51c2VTdGF0ZTxTaGFwZT4oXFxcImdob3N0XFxcIilcXG4gICAgY29uc3QgW2ZpbGxSdWxlLCBzZXRGaWxsUnVsZV0gPSBSZWFjdC51c2VTdGF0ZTxUZ2RHZW9tZXRyeVBhdGhGaWxsUnVsZT4oXFxcImV2ZW5vZGRcXFwiKVxcbiAgICBjb25zdCB1cGRhdGUgPSAoc2hhcGU6IFNoYXBlLCBmaWxsUnVsZTogVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUpID0+IHtcXG4gICAgICAgIHNldFNoYXBlKHNoYXBlKVxcbiAgICAgICAgc2V0RmlsbFJ1bGUoZmlsbFJ1bGUpXFxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZi5jdXJyZW50XFxuICAgICAgICBpZiAoIXNjZW5lKSByZXR1cm5cXG5cXG4gICAgICAgIGZpbGxHcm91cChzY2VuZS5jb250ZXh0LCBzY2VuZS5ncm91cCwgc2NlbmUubWF0ZXJpYWwsIFNIQVBFU1tzaGFwZV0sIGZpbGxSdWxlKVxcbiAgICAgICAgc2NlbmUuY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuICAgICAgICAgICAgICAgIHJlZi5jdXJyZW50ID0gaW5pdChjb250ZXh0LCBhc3NldHMpXFxuICAgICAgICAgICAgfX1cXG4gICAgICAgICAgICBhc3NldHM9e3tcXG4gICAgICAgICAgICAgICAgaW1hZ2U6IHtcXG4gICAgICAgICAgICAgICAgICAgIHV2R3JpZDogVVZHcmlkVVJMLFxcbiAgICAgICAgICAgICAgICAgICAgcG9zWDogUG9zWCxcXG4gICAgICAgICAgICAgICAgICAgIHBvc1k6IFBvc1ksXFxuICAgICAgICAgICAgICAgICAgICBwb3NaOiBQb3NaLFxcbiAgICAgICAgICAgICAgICAgICAgbmVnWDogTmVnWCxcXG4gICAgICAgICAgICAgICAgICAgIG5lZ1k6IE5lZ1ksXFxuICAgICAgICAgICAgICAgICAgICBuZWdaOiBOZWdaLFxcbiAgICAgICAgICAgICAgICB9LFxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgZ2l6bW8+XFxuICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVxcXCJmbGV4XFxcIiBqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYXJvdW5kXFxcIiBhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiIGdhcD1cXFwiU1xcXCI+XFxuICAgICAgICAgICAgICAgIDxWaWV3T3B0aW9ucyBsYWJlbD1cXFwiU2hhcGVcXFwiIHZhbHVlPXtzaGFwZX0gb25DaGFuZ2U9eyh2YWx1ZTogU2hhcGUpID0+IHVwZGF0ZSh2YWx1ZSwgZmlsbFJ1bGUpfT5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJnaG9zdFxcXCI+Z2hvc3Q8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJ0YXJnZXRcXFwiPnRhcmdldDwvZGl2PlxcbiAgICAgICAgICAgICAgICA8L1ZpZXdPcHRpb25zPlxcbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnNcXG4gICAgICAgICAgICAgICAgICAgIGxhYmVsPVxcXCJmaWxsUnVsZVxcXCJcXG4gICAgICAgICAgICAgICAgICAgIHZhbHVlPXtmaWxsUnVsZX1cXG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWU6IFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlKSA9PiB1cGRhdGUoc2hhcGUsIHZhbHVlKX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiZXZlbm9kZFxcXCI+ZXZlbm9kZDwvZGl2PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIm5vbnplcm9cXFwiPm5vbnplcm88L2Rpdj5cXG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cXG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgIDwvVmlldz5cXG4gICAgKVxcbn1cXG5cXG4vKipcXG4gKiBSZXBsYWNlIHRoZSBjb250ZW50IG9mIGBncm91cGAgd2l0aCB0aGUgc2FtZSBwYXRoIGluIGZvdXIgdmVyc2lvbnM6XFxuICogZmxhdCwgd2l0aCBhIHRoaWNrbmVzcywgd2l0aCBhIHJvdW5kIGJldmVsIGFuZCB3aXRoIGEgY29uY2F2ZSBiZXZlbC5cXG4gKi9cXG5mdW5jdGlvbiBmaWxsR3JvdXAoXFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXFxuICAgIGdyb3VwOiBUZ2RQYWludGVyU3RhdGUsXFxuICAgIG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcXG4gICAgcGF0aDogc3RyaW5nLFxcbiAgICBmaWxsUnVsZTogVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUsXFxuKSB7XFxuICAgIC8vIFRoZSBwcmV2aW91cyBtZXNoZXMgYXJlIGRlbGV0ZWQsIGJ1dCBub3QgdGhlIG1hdGVyaWFsIHRoZXkgc2hhcmUuXFxuICAgIGdyb3VwLnJlbW92ZUFsbCgpXFxuICAgIGdyb3VwLmFkZChcXG4gICAgICAgIC8vIEZsYXQuXFxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgLTEuNSwgKzEuNSwgeyBmbGlwWTogdHJ1ZSwgZmlsbFJ1bGUgfSksXFxuICAgICAgICAvLyBXaXRoIGEgdGhpY2tuZXNzLlxcbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsICsxLjUsICsxLjUsIHtcXG4gICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICBmaWxsUnVsZSxcXG4gICAgICAgICAgICB0aGlja25lc3M6IDQsXFxuICAgICAgICB9KSxcXG4gICAgICAgIC8vIFdpdGggYSByb3VuZCBiZXZlbC5cXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCAtMS41LCAtMS41LCB7XFxuICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgZmlsbFJ1bGUsXFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxcbiAgICAgICAgICAgIGJldmVsOiB7IHdpZHRoOiAwLjgsIHNlZ21lbnRzOiA4IH0sXFxuICAgICAgICB9KSxcXG4gICAgICAgIC8vIFdpdGggYSBjb25jYXZlIGJldmVsLlxcbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsICsxLjUsIC0xLjUsIHtcXG4gICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICBmaWxsUnVsZSxcXG4gICAgICAgICAgICB0aGlja25lc3M6IDQsXFxuICAgICAgICAgICAgYmV2ZWw6IHsgd2lkdGg6IDAuOCwgc2VnbWVudHM6IDMyLCBwcm9maWxlU2hhcGU6IDAuMTI1IH0sXFxuICAgICAgICB9KSxcXG4gICAgKVxcbn1cXG5cXG4vKipcXG4gKiBUaGUgaWNvbnMgYXJlIDI0eDI0LiBPbmNlIGZsaXBwZWQsIGl0IGdvZXMgZnJvbSAoMCwgLTI0KSB0byAoMjQsIDApLFxcbiAqIHNvIHdlIGNlbnRlciBpdCBvbiAoeCwgeSkuXFxuICovXFxuZnVuY3Rpb24gY3JlYXRlU2hhcGUoXFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXFxuICAgIG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcXG4gICAgcGF0aDogc3RyaW5nLFxcbiAgICB4OiBudW1iZXIsXFxuICAgIHk6IG51bWJlcixcXG4gICAgb3B0aW9uczogVGdkR2VvbWV0cnlQYXRoT3B0aW9ucyxcXG4pIHtcXG4gICAgY29uc3Qgc2NhbGUgPSAwLjFcXG4gICAgY29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuICAgICAgICBnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGF0aChwYXRoLCBvcHRpb25zKSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICB9KVxcbiAgICBtZXNoLnRyYW5zZm8uc2V0U2NhbGUoc2NhbGUpXFxuICAgIG1lc2gudHJhbnNmby5zZXRQb3NpdGlvbih4IC0gMTIgKiBzY2FsZSwgeSArIDEyICogc2NhbGUsIDApXFxuICAgIHJldHVybiBtZXNoXFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuICAgIHR5cGUgVGdkQ29udGV4dCxcbiAgICBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXG4gICAgVGdkR2VvbWV0cnlQYXRoLFxuICAgIHR5cGUgVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUsXG4gICAgdHlwZSBUZ2RHZW9tZXRyeVBhdGhPcHRpb25zLFxuICAgIHR5cGUgVGdkTWF0ZXJpYWwsXG4gICAgVGdkTWF0ZXJpYWxHbG9iYWwsXG4gICAgVGdkUGFpbnRlckNsZWFyLFxuICAgIFRnZFBhaW50ZXJNZXNoLFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RUZXh0dXJlMkQsXG4gICAgVGdkVGV4dHVyZUN1YmUsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgeyBWaWV3T3B0aW9ucywgVmlld1BhbmVsIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5cbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5pbXBvcnQgVVZHcmlkVVJMIGZyb20gXCJAL2Fzc2V0cy9pbWFnZS91di1ncmlkLndlYnBcIlxuaW1wb3J0IFBvc1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1gud2VicFwiXG5pbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXCJcbmltcG9ydCBQb3NaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NaLndlYnBcIlxuaW1wb3J0IE5lZ1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1gud2VicFwiXG5pbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXCJcbmltcG9ydCBOZWdaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdaLndlYnBcIlxuXG5jb25zdCBHSE9TVCA9XG4gICAgXCJNMTIsMkE5LDkgMCAwLDAgMywxMVYyMkw2LDE5TDksMjJMMTIsMTlMMTUsMjJMMTgsMTlMMjEsMjJWMTFBOSw5IDAgMCwwIDEyLDJNOSw4QTIsMiAwIDAsMSAxMSwxMEEyLDIgMCAwLDEgOSwxMkEyLDIgMCAwLDEgNywxMEEyLDIgMCAwLDEgOSw4TTE1LDhBMiwyIDAgMCwxIDE3LDEwQTIsMiAwIDAsMSAxNSwxMkEyLDIgMCAwLDEgMTMsMTBBMiwyIDAgMCwxIDE1LDhaXCJcbi8qKlxuICogVGhyZWUgY29uY2VudHJpYyBjaXJjbGVzLCBhbGwgdHVybmluZyBpbiB0aGUgc2FtZSBkaXJlY3Rpb24uXG4gKiBXaXRoIFwiZXZlbm9kZFwiLCB0aGUgbWlkZGxlIG9uZSBpcyBhIGhvbGUuIFdpdGggXCJub256ZXJvXCIsIGl0IGlzIGEgZnVsbCBkaXNjLlxuICovXG5jb25zdCBUQVJHRVQgPVxuICAgIFwiTTIsMTJBMTAsMTAgMCAxLDEgMjIsMTJBMTAsMTAgMCAxLDEgMiwxMlpNNiwxMkE2LDYgMCAxLDEgMTgsMTJBNiw2IDAgMSwxIDYsMTJaTTEwLDEyQTIsMiAwIDEsMSAxNCwxMkEyLDIgMCAxLDEgMTAsMTJaXCJcbmNvbnN0IFNIQVBFUyA9IHsgZ2hvc3Q6IEdIT1NULCB0YXJnZXQ6IFRBUkdFVCB9XG5cbnR5cGUgU2hhcGUgPSBrZXlvZiB0eXBlb2YgU0hBUEVTXG5cbi8vICNiZWdpblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuICAgIGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG4gICAgICAgIGNvbG9yOiBbMC4xLCAwLjEsIDAuMSwgMV0sXG4gICAgICAgIGRlcHRoOiAxLFxuICAgIH0pXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuICAgICAgICBsb2FkOiBhc3NldHMuaW1hZ2UudXZHcmlkLFxuICAgIH0pXG4gICAgLy8gVGhlIHNreWJveCBpcyBub3QgcGFpbnRlZDogaXQgaXMgb25seSB1c2VkIGZvciB0aGUgcmVmbGVjdGlvbnMuXG4gICAgY29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcbiAgICAgICAgaW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcbiAgICAgICAgaW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcbiAgICAgICAgaW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UucG9zWixcbiAgICAgICAgaW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcbiAgICAgICAgaW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcbiAgICAgICAgaW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UubmVnWixcbiAgICB9KVxuICAgIGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcbiAgICAgICAgY29sb3I6IHRleHR1cmUsXG4gICAgICAgIGFtYmllbnRDb2xvcjogc2t5Ym94LFxuICAgIH0pXG4gICAgLy8gQnJ1c2hlZCBtZXRhbC5cbiAgICBtYXRlcmlhbC5zcGVjdWxhckV4cG9uZW50ID0gMVxuICAgIG1hdGVyaWFsLnNwZWN1bGFySW50ZW5zaXR5ID0gMS41XG4gICAgY29uc3QgZ3JvdXAgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcbiAgICAgICAgZGVwdGg6IFwibGVzc1wiLFxuICAgICAgICBjdWxsOiBcImJhY2tcIixcbiAgICB9KVxuICAgIGZpbGxHcm91cChjb250ZXh0LCBncm91cCwgbWF0ZXJpYWwsIFNIQVBFUy5naG9zdCwgXCJldmVub2RkXCIpXG4gICAgY29udGV4dC5hZGQoY2xlYXIsIGdyb3VwKVxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNi41LCA2LjUpXG4gICAgY29udGV4dC5wYWludCgpXG4gICAgbmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XG4gICAgICAgIGluZXJ0aWFPcmJpdDogMTAwMCxcbiAgICAgICAgaW5lcnRpYVpvb206IDEwMDAsXG4gICAgfSlcbiAgICByZXR1cm4geyBjb250ZXh0LCBncm91cCwgbWF0ZXJpYWwgfVxufVxuLy8gI2VuZFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxSZXR1cm5UeXBlPHR5cGVvZiBpbml0PiB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgW3NoYXBlLCBzZXRTaGFwZV0gPSBSZWFjdC51c2VTdGF0ZTxTaGFwZT4oXCJnaG9zdFwiKVxuICAgIGNvbnN0IFtmaWxsUnVsZSwgc2V0RmlsbFJ1bGVdID0gUmVhY3QudXNlU3RhdGU8VGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGU+KFwiZXZlbm9kZFwiKVxuICAgIGNvbnN0IHVwZGF0ZSA9IChzaGFwZTogU2hhcGUsIGZpbGxSdWxlOiBUZ2RHZW9tZXRyeVBhdGhGaWxsUnVsZSkgPT4ge1xuICAgICAgICBzZXRTaGFwZShzaGFwZSlcbiAgICAgICAgc2V0RmlsbFJ1bGUoZmlsbFJ1bGUpXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmLmN1cnJlbnRcbiAgICAgICAgaWYgKCFzY2VuZSkgcmV0dXJuXG5cbiAgICAgICAgZmlsbEdyb3VwKHNjZW5lLmNvbnRleHQsIHNjZW5lLmdyb3VwLCBzY2VuZS5tYXRlcmlhbCwgU0hBUEVTW3NoYXBlXSwgZmlsbFJ1bGUpXG4gICAgICAgIHNjZW5lLmNvbnRleHQucGFpbnQoKVxuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICA8Vmlld1xuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVmLmN1cnJlbnQgPSBpbml0KGNvbnRleHQsIGFzc2V0cylcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBhc3NldHM9e3tcbiAgICAgICAgICAgICAgICBpbWFnZToge1xuICAgICAgICAgICAgICAgICAgICB1dkdyaWQ6IFVWR3JpZFVSTCxcbiAgICAgICAgICAgICAgICAgICAgcG9zWDogUG9zWCxcbiAgICAgICAgICAgICAgICAgICAgcG9zWTogUG9zWSxcbiAgICAgICAgICAgICAgICAgICAgcG9zWjogUG9zWixcbiAgICAgICAgICAgICAgICAgICAgbmVnWDogTmVnWCxcbiAgICAgICAgICAgICAgICAgICAgbmVnWTogTmVnWSxcbiAgICAgICAgICAgICAgICAgICAgbmVnWjogTmVnWixcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGdpem1vPlxuICAgICAgICAgICAgPFZpZXdQYW5lbCBkaXNwbGF5PVwiZmxleFwiIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCIgYWxpZ25JdGVtcz1cImNlbnRlclwiIGdhcD1cIlNcIj5cbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgbGFiZWw9XCJTaGFwZVwiIHZhbHVlPXtzaGFwZX0gb25DaGFuZ2U9eyh2YWx1ZTogU2hhcGUpID0+IHVwZGF0ZSh2YWx1ZSwgZmlsbFJ1bGUpfT5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJnaG9zdFwiPmdob3N0PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwidGFyZ2V0XCI+dGFyZ2V0PC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnNcbiAgICAgICAgICAgICAgICAgICAgbGFiZWw9XCJmaWxsUnVsZVwiXG4gICAgICAgICAgICAgICAgICAgIHZhbHVlPXtmaWxsUnVsZX1cbiAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyh2YWx1ZTogVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUpID0+IHVwZGF0ZShzaGFwZSwgdmFsdWUpfT5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJldmVub2RkXCI+ZXZlbm9kZDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIm5vbnplcm9cIj5ub256ZXJvPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgIDwvVmlld1BhbmVsPlxuICAgICAgICA8L1ZpZXc+XG4gICAgKVxufVxuXG4vLyAjYmVnaW4gZmlsbEdyb3VwKClcbi8qKlxuICogUmVwbGFjZSB0aGUgY29udGVudCBvZiBgZ3JvdXBgIHdpdGggdGhlIHNhbWUgcGF0aCBpbiBmb3VyIHZlcnNpb25zOlxuICogZmxhdCwgd2l0aCBhIHRoaWNrbmVzcywgd2l0aCBhIHJvdW5kIGJldmVsIGFuZCB3aXRoIGEgY29uY2F2ZSBiZXZlbC5cbiAqL1xuZnVuY3Rpb24gZmlsbEdyb3VwKFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXG4gICAgZ3JvdXA6IFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIGZpbGxSdWxlOiBUZ2RHZW9tZXRyeVBhdGhGaWxsUnVsZSxcbikge1xuICAgIC8vIFRoZSBwcmV2aW91cyBtZXNoZXMgYXJlIGRlbGV0ZWQsIGJ1dCBub3QgdGhlIG1hdGVyaWFsIHRoZXkgc2hhcmUuXG4gICAgZ3JvdXAucmVtb3ZlQWxsKClcbiAgICBncm91cC5hZGQoXG4gICAgICAgIC8vIEZsYXQuXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCAtMS41LCArMS41LCB7IGZsaXBZOiB0cnVlLCBmaWxsUnVsZSB9KSxcbiAgICAgICAgLy8gV2l0aCBhIHRoaWNrbmVzcy5cbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsICsxLjUsICsxLjUsIHtcbiAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxuICAgICAgICAgICAgZmlsbFJ1bGUsXG4gICAgICAgICAgICB0aGlja25lc3M6IDQsXG4gICAgICAgIH0pLFxuICAgICAgICAvLyBXaXRoIGEgcm91bmQgYmV2ZWwuXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCAtMS41LCAtMS41LCB7XG4gICAgICAgICAgICBmbGlwWTogdHJ1ZSxcbiAgICAgICAgICAgIGZpbGxSdWxlLFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxuICAgICAgICAgICAgYmV2ZWw6IHsgd2lkdGg6IDAuOCwgc2VnbWVudHM6IDggfSxcbiAgICAgICAgfSksXG4gICAgICAgIC8vIFdpdGggYSBjb25jYXZlIGJldmVsLlxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgKzEuNSwgLTEuNSwge1xuICAgICAgICAgICAgZmxpcFk6IHRydWUsXG4gICAgICAgICAgICBmaWxsUnVsZSxcbiAgICAgICAgICAgIHRoaWNrbmVzczogNCxcbiAgICAgICAgICAgIGJldmVsOiB7IHdpZHRoOiAwLjgsIHNlZ21lbnRzOiAzMiwgcHJvZmlsZVNoYXBlOiAwLjEyNSB9LFxuICAgICAgICB9KSxcbiAgICApXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBjcmVhdGVTaGFwZSgpXG4vKipcbiAqIFRoZSBpY29ucyBhcmUgMjR4MjQuIE9uY2UgZmxpcHBlZCwgaXQgZ29lcyBmcm9tICgwLCAtMjQpIHRvICgyNCwgMCksXG4gKiBzbyB3ZSBjZW50ZXIgaXQgb24gKHgsIHkpLlxuICovXG5mdW5jdGlvbiBjcmVhdGVTaGFwZShcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxuICAgIG1hdGVyaWFsOiBUZ2RNYXRlcmlhbCxcbiAgICBwYXRoOiBzdHJpbmcsXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICBvcHRpb25zOiBUZ2RHZW9tZXRyeVBhdGhPcHRpb25zLFxuKSB7XG4gICAgY29uc3Qgc2NhbGUgPSAwLjFcbiAgICBjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBhdGgocGF0aCwgb3B0aW9ucyksXG4gICAgICAgIG1hdGVyaWFsLFxuICAgIH0pXG4gICAgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHNjYWxlKVxuICAgIG1lc2gudHJhbnNmby5zZXRQb3NpdGlvbih4IC0gMTIgKiBzY2FsZSwgeSArIDEyICogc2NhbGUsIDApXG4gICAgcmV0dXJuIG1lc2hcbn1cbi8vICNlbmRcbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkR2VvbWV0cnlQYXRoIiwiVGdkTWF0ZXJpYWxHbG9iYWwiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIlRnZFRleHR1cmVDdWJlIiwiVmlld09wdGlvbnMiLCJWaWV3UGFuZWwiLCJSZWFjdCIsIlZpZXciLCJVVkdyaWRVUkwiLCJQb3NYIiwiUG9zWSIsIlBvc1oiLCJOZWdYIiwiTmVnWSIsIk5lZ1oiLCJHSE9TVCIsIlRBUkdFVCIsIlNIQVBFUyIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY2xlYXIiLCJ0ZXh0dXJlIiwic2t5Ym94IiwibWF0ZXJpYWwiLCJncm91cCIsImZpbGxHcm91cCIsInJlZiIsIl9SZWFjdF91c2VTdGF0ZSIsInNoYXBlIiwic2V0U2hhcGUiLCJfUmVhY3RfdXNlU3RhdGUxIiwiZmlsbFJ1bGUiLCJzZXRGaWxsUnVsZSIsInVwZGF0ZSIsInNjZW5lIiwib25SZWFkeSIsIm9uQ2hhbmdlIiwidmFsdWUiLCJwYXRoIiwiY3JlYXRlU2hhcGUiLCJ4IiwieSIsIm9wdGlvbnMiLCJzY2FsZSIsIm1lc2giLCJWaWV3QnV0dG9uIiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93IiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ25CO0FBRTlCLElBQU1FLFFBQVE7SUFBQyxhQUFZO0lBQTZ1QyxlQUFjO0lBQThyQyxpQkFBZ0I7QUFBNmlCO0FBQ2poRyxJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHNDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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