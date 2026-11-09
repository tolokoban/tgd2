"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_path_page_mdx-src_components_demo_CodeViewer_CodeViewer_-f68366"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9wYXRoX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyXy1mNjgzNjYuYjhmMmUzMWY5YWRiNjFkYS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvcGF0aC9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvcGF0aC9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL2dlb21ldHJ5L3NoYXBlL3BhdGgvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuICAgIGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuICAgICAgICBjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxcbiAgICAgICAgZGVwdGg6IDEsXFxuICAgIH0pXFxuICAgIGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgIGxvYWQ6IGFzc2V0cy5pbWFnZS51dkdyaWQsXFxuICAgIH0pXFxuICAgIC8vIFRoZSBza3lib3ggaXMgbm90IHBhaW50ZWQ6IGl0IGlzIG9ubHkgdXNlZCBmb3IgdGhlIHJlZmxlY3Rpb25zLlxcbiAgICBjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcbiAgICAgICAgaW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcXG4gICAgICAgIGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXFxuICAgICAgICBpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcbiAgICAgICAgaW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcXG4gICAgICAgIGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXFxuICAgICAgICBpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcbiAgICB9KVxcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsb2JhbCh7XFxuICAgICAgICBjb2xvcjogdGV4dHVyZSxcXG4gICAgICAgIGFtYmllbnRDb2xvcjogc2t5Ym94LFxcbiAgICB9KVxcbiAgICAvLyBCcnVzaGVkIG1ldGFsLlxcbiAgICBtYXRlcmlhbC5zcGVjdWxhckV4cG9uZW50ID0gMVxcbiAgICBtYXRlcmlhbC5zcGVjdWxhckludGVuc2l0eSA9IDEuNVxcbiAgICBjb25zdCBncm91cCA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgZGVwdGg6IFxcXCJsZXNzXFxcIixcXG4gICAgICAgIGN1bGw6IFxcXCJiYWNrXFxcIixcXG4gICAgfSlcXG4gICAgZmlsbEdyb3VwKGNvbnRleHQsIGdyb3VwLCBtYXRlcmlhbCwgU0hBUEVTLmdob3N0LCBcXFwiZXZlbm9kZFxcXCIpXFxuICAgIGNvbnRleHQuYWRkKGNsZWFyLCBncm91cClcXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LjUsIDYuNSlcXG4gICAgY29udGV4dC5wYWludCgpXFxuICAgIG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcbiAgICAgICAgaW5lcnRpYU9yYml0OiAxMDAwLFxcbiAgICAgICAgaW5lcnRpYVpvb206IDEwMDAsXFxuICAgIH0pXFxuICAgIHJldHVybiB7IGNvbnRleHQsIGdyb3VwLCBtYXRlcmlhbCB9XFxufVwiLFwiZmlsbEdyb3VwKClcIjpcIi8qKlxcbiAqIFJlcGxhY2UgdGhlIGNvbnRlbnQgb2YgYGdyb3VwYCB3aXRoIHRoZSBzYW1lIHBhdGggaW4gZm91ciB2ZXJzaW9uczpcXG4gKiBmbGF0LCB3aXRoIGEgdGhpY2tuZXNzLCB3aXRoIGEgcm91bmQgYmV2ZWwgYW5kIHdpdGggYSBjb25jYXZlIGJldmVsLlxcbiAqL1xcbmZ1bmN0aW9uIGZpbGxHcm91cChcXG4gICAgY29udGV4dDogVGdkQ29udGV4dCxcXG4gICAgZ3JvdXA6IFRnZFBhaW50ZXJTdGF0ZSxcXG4gICAgbWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxcbiAgICBwYXRoOiBzdHJpbmcsXFxuICAgIGZpbGxSdWxlOiBUZ2RHZW9tZXRyeVBhdGhGaWxsUnVsZSxcXG4pIHtcXG4gICAgLy8gVGhlIHByZXZpb3VzIG1lc2hlcyBhcmUgZGVsZXRlZCwgYnV0IG5vdCB0aGUgbWF0ZXJpYWwgdGhleSBzaGFyZS5cXG4gICAgZ3JvdXAucmVtb3ZlQWxsKClcXG4gICAgZ3JvdXAuYWRkKFxcbiAgICAgICAgLy8gRmxhdC5cXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCAtMS41LCArMS41LCB7IGZsaXBZOiB0cnVlLCBmaWxsUnVsZSB9KSxcXG4gICAgICAgIC8vIFdpdGggYSB0aGlja25lc3MuXFxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgKzEuNSwgKzEuNSwge1xcbiAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICAgICAgICAgIGZpbGxSdWxlLFxcbiAgICAgICAgICAgIHRoaWNrbmVzczogNCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgLy8gV2l0aCBhIHJvdW5kIGJldmVsLlxcbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsIC0xLjUsIC0xLjUsIHtcXG4gICAgICAgICAgICBmbGlwWTogdHJ1ZSxcXG4gICAgICAgICAgICBmaWxsUnVsZSxcXG4gICAgICAgICAgICB0aGlja25lc3M6IDQsXFxuICAgICAgICAgICAgYmV2ZWw6IHsgd2lkdGg6IDAuOCwgc2VnbWVudHM6IDggfSxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgLy8gV2l0aCBhIGNvbmNhdmUgYmV2ZWwuXFxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgKzEuNSwgLTEuNSwge1xcbiAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICAgICAgICAgIGZpbGxSdWxlLFxcbiAgICAgICAgICAgIHRoaWNrbmVzczogNCxcXG4gICAgICAgICAgICBiZXZlbDogeyB3aWR0aDogMC44LCBzZWdtZW50czogMzIsIHByb2ZpbGVTaGFwZTogMC4xMjUgfSxcXG4gICAgICAgIH0pLFxcbiAgICApXFxufVwiLFwiY3JlYXRlU2hhcGUoKVwiOlwiLyoqXFxuICogVGhlIGljb25zIGFyZSAyNHgyNC4gT25jZSBmbGlwcGVkLCBpdCBnb2VzIGZyb20gKDAsIC0yNCkgdG8gKDI0LCAwKSxcXG4gKiBzbyB3ZSBjZW50ZXIgaXQgb24gKHgsIHkpLlxcbiAqL1xcbmZ1bmN0aW9uIGNyZWF0ZVNoYXBlKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuICAgIHBhdGg6IHN0cmluZyxcXG4gICAgeDogbnVtYmVyLFxcbiAgICB5OiBudW1iZXIsXFxuICAgIG9wdGlvbnM6IFRnZEdlb21ldHJ5UGF0aE9wdGlvbnMsXFxuKSB7XFxuICAgIGNvbnN0IHNjYWxlID0gMC4xXFxuICAgIGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBhdGgocGF0aCwgb3B0aW9ucyksXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfSlcXG4gICAgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHNjYWxlKVxcbiAgICBtZXNoLnRyYW5zZm8uc2V0UG9zaXRpb24oeCAtIDEyICogc2NhbGUsIHkgKyAxMiAqIHNjYWxlLCAwKVxcbiAgICByZXR1cm4gbWVzaFxcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuICAgIHR5cGUgVGdkQ29udGV4dCxcXG4gICAgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcbiAgICBUZ2RHZW9tZXRyeVBhdGgsXFxuICAgIHR5cGUgVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUsXFxuICAgIHR5cGUgVGdkR2VvbWV0cnlQYXRoT3B0aW9ucyxcXG4gICAgdHlwZSBUZ2RNYXRlcmlhbCxcXG4gICAgVGdkTWF0ZXJpYWxHbG9iYWwsXFxuICAgIFRnZFBhaW50ZXJDbGVhcixcXG4gICAgVGdkUGFpbnRlck1lc2gsXFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcXG4gICAgVGdkVGV4dHVyZTJELFxcbiAgICBUZ2RUZXh0dXJlQ3ViZSxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwgfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5cXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCJcXG5pbXBvcnQgVVZHcmlkVVJMIGZyb20gXFxcIkAvYXNzZXRzL2ltYWdlL3V2LWdyaWQud2VicFxcXCJcXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcXFwiXFxuaW1wb3J0IFBvc1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWS53ZWJwXFxcIlxcbmltcG9ydCBQb3NaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1oud2VicFxcXCJcXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcXFwiXFxuaW1wb3J0IE5lZ1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWS53ZWJwXFxcIlxcbmltcG9ydCBOZWdaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1oud2VicFxcXCJcXG5cXG5jb25zdCBHSE9TVCA9XFxuICAgIFxcXCJNMTIsMkE5LDkgMCAwLDAgMywxMVYyMkw2LDE5TDksMjJMMTIsMTlMMTUsMjJMMTgsMTlMMjEsMjJWMTFBOSw5IDAgMCwwIDEyLDJNOSw4QTIsMiAwIDAsMSAxMSwxMEEyLDIgMCAwLDEgOSwxMkEyLDIgMCAwLDEgNywxMEEyLDIgMCAwLDEgOSw4TTE1LDhBMiwyIDAgMCwxIDE3LDEwQTIsMiAwIDAsMSAxNSwxMkEyLDIgMCAwLDEgMTMsMTBBMiwyIDAgMCwxIDE1LDhaXFxcIlxcbi8qKlxcbiAqIFRocmVlIGNvbmNlbnRyaWMgY2lyY2xlcywgYWxsIHR1cm5pbmcgaW4gdGhlIHNhbWUgZGlyZWN0aW9uLlxcbiAqIFdpdGggXFxcImV2ZW5vZGRcXFwiLCB0aGUgbWlkZGxlIG9uZSBpcyBhIGhvbGUuIFdpdGggXFxcIm5vbnplcm9cXFwiLCBpdCBpcyBhIGZ1bGwgZGlzYy5cXG4gKi9cXG5jb25zdCBUQVJHRVQgPVxcbiAgICBcXFwiTTIsMTJBMTAsMTAgMCAxLDEgMjIsMTJBMTAsMTAgMCAxLDEgMiwxMlpNNiwxMkE2LDYgMCAxLDEgMTgsMTJBNiw2IDAgMSwxIDYsMTJaTTEwLDEyQTIsMiAwIDEsMSAxNCwxMkEyLDIgMCAxLDEgMTAsMTJaXFxcIlxcbmNvbnN0IFNIQVBFUyA9IHsgZ2hvc3Q6IEdIT1NULCB0YXJnZXQ6IFRBUkdFVCB9XFxuXFxudHlwZSBTaGFwZSA9IGtleW9mIHR5cGVvZiBTSEFQRVNcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuICAgIGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuICAgICAgICBjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxcbiAgICAgICAgZGVwdGg6IDEsXFxuICAgIH0pXFxuICAgIGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG4gICAgICAgIGxvYWQ6IGFzc2V0cy5pbWFnZS51dkdyaWQsXFxuICAgIH0pXFxuICAgIC8vIFRoZSBza3lib3ggaXMgbm90IHBhaW50ZWQ6IGl0IGlzIG9ubHkgdXNlZCBmb3IgdGhlIHJlZmxlY3Rpb25zLlxcbiAgICBjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcbiAgICAgICAgaW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcXG4gICAgICAgIGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXFxuICAgICAgICBpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcbiAgICAgICAgaW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcXG4gICAgICAgIGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXFxuICAgICAgICBpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcbiAgICB9KVxcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsb2JhbCh7XFxuICAgICAgICBjb2xvcjogdGV4dHVyZSxcXG4gICAgICAgIGFtYmllbnRDb2xvcjogc2t5Ym94LFxcbiAgICB9KVxcbiAgICAvLyBCcnVzaGVkIG1ldGFsLlxcbiAgICBtYXRlcmlhbC5zcGVjdWxhckV4cG9uZW50ID0gMVxcbiAgICBtYXRlcmlhbC5zcGVjdWxhckludGVuc2l0eSA9IDEuNVxcbiAgICBjb25zdCBncm91cCA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgZGVwdGg6IFxcXCJsZXNzXFxcIixcXG4gICAgICAgIGN1bGw6IFxcXCJiYWNrXFxcIixcXG4gICAgfSlcXG4gICAgZmlsbEdyb3VwKGNvbnRleHQsIGdyb3VwLCBtYXRlcmlhbCwgU0hBUEVTLmdob3N0LCBcXFwiZXZlbm9kZFxcXCIpXFxuICAgIGNvbnRleHQuYWRkKGNsZWFyLCBncm91cClcXG4gICAgY29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg2LjUsIDYuNSlcXG4gICAgY29udGV4dC5wYWludCgpXFxuICAgIG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcbiAgICAgICAgaW5lcnRpYU9yYml0OiAxMDAwLFxcbiAgICAgICAgaW5lcnRpYVpvb206IDEwMDAsXFxuICAgIH0pXFxuICAgIHJldHVybiB7IGNvbnRleHQsIGdyb3VwLCBtYXRlcmlhbCB9XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxSZXR1cm5UeXBlPHR5cGVvZiBpbml0PiB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IFtzaGFwZSwgc2V0U2hhcGVdID0gUmVhY3QudXNlU3RhdGU8U2hhcGU+KFxcXCJnaG9zdFxcXCIpXFxuICAgIGNvbnN0IFtmaWxsUnVsZSwgc2V0RmlsbFJ1bGVdID0gUmVhY3QudXNlU3RhdGU8VGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGU+KFxcXCJldmVub2RkXFxcIilcXG4gICAgY29uc3QgdXBkYXRlID0gKHNoYXBlOiBTaGFwZSwgZmlsbFJ1bGU6IFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlKSA9PiB7XFxuICAgICAgICBzZXRTaGFwZShzaGFwZSlcXG4gICAgICAgIHNldEZpbGxSdWxlKGZpbGxSdWxlKVxcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWYuY3VycmVudFxcbiAgICAgICAgaWYgKCFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBmaWxsR3JvdXAoc2NlbmUuY29udGV4dCwgc2NlbmUuZ3JvdXAsIHNjZW5lLm1hdGVyaWFsLCBTSEFQRVNbc2hhcGVdLCBmaWxsUnVsZSlcXG4gICAgICAgIHNjZW5lLmNvbnRleHQucGFpbnQoKVxcbiAgICB9XFxuICAgIHJldHVybiAoXFxuICAgICAgICA8Vmlld1xcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xcbiAgICAgICAgICAgICAgICByZWYuY3VycmVudCA9IGluaXQoY29udGV4dCwgYXNzZXRzKVxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgYXNzZXRzPXt7XFxuICAgICAgICAgICAgICAgIGltYWdlOiB7XFxuICAgICAgICAgICAgICAgICAgICB1dkdyaWQ6IFVWR3JpZFVSTCxcXG4gICAgICAgICAgICAgICAgICAgIHBvc1g6IFBvc1gsXFxuICAgICAgICAgICAgICAgICAgICBwb3NZOiBQb3NZLFxcbiAgICAgICAgICAgICAgICAgICAgcG9zWjogUG9zWixcXG4gICAgICAgICAgICAgICAgICAgIG5lZ1g6IE5lZ1gsXFxuICAgICAgICAgICAgICAgICAgICBuZWdZOiBOZWdZLFxcbiAgICAgICAgICAgICAgICAgICAgbmVnWjogTmVnWixcXG4gICAgICAgICAgICAgICAgfSxcXG4gICAgICAgICAgICB9fVxcbiAgICAgICAgICAgIGdpem1vPlxcbiAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cXFwiZmxleFxcXCIganVzdGlmeUNvbnRlbnQ9XFxcInNwYWNlLWFyb3VuZFxcXCIgYWxpZ25JdGVtcz1cXFwiY2VudGVyXFxcIiBnYXA9XFxcIlNcXFwiPlxcbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgbGFiZWw9XFxcIlNoYXBlXFxcIiB2YWx1ZT17c2hhcGV9IG9uQ2hhbmdlPXsodmFsdWU6IFNoYXBlKSA9PiB1cGRhdGUodmFsdWUsIGZpbGxSdWxlKX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiZ2hvc3RcXFwiPmdob3N0PC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwidGFyZ2V0XFxcIj50YXJnZXQ8L2Rpdj5cXG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cXG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zXFxuICAgICAgICAgICAgICAgICAgICBsYWJlbD1cXFwiZmlsbFJ1bGVcXFwiXFxuICAgICAgICAgICAgICAgICAgICB2YWx1ZT17ZmlsbFJ1bGV9XFxuICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbHVlOiBUZ2RHZW9tZXRyeVBhdGhGaWxsUnVsZSkgPT4gdXBkYXRlKHNoYXBlLCB2YWx1ZSl9PlxcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcImV2ZW5vZGRcXFwiPmV2ZW5vZGQ8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJub256ZXJvXFxcIj5ub256ZXJvPC9kaXY+XFxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XFxuICAgICAgICA8L1ZpZXc+XFxuICAgIClcXG59XFxuXFxuLyoqXFxuICogUmVwbGFjZSB0aGUgY29udGVudCBvZiBgZ3JvdXBgIHdpdGggdGhlIHNhbWUgcGF0aCBpbiBmb3VyIHZlcnNpb25zOlxcbiAqIGZsYXQsIHdpdGggYSB0aGlja25lc3MsIHdpdGggYSByb3VuZCBiZXZlbCBhbmQgd2l0aCBhIGNvbmNhdmUgYmV2ZWwuXFxuICovXFxuZnVuY3Rpb24gZmlsbEdyb3VwKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBncm91cDogVGdkUGFpbnRlclN0YXRlLFxcbiAgICBtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuICAgIHBhdGg6IHN0cmluZyxcXG4gICAgZmlsbFJ1bGU6IFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlLFxcbikge1xcbiAgICAvLyBUaGUgcHJldmlvdXMgbWVzaGVzIGFyZSBkZWxldGVkLCBidXQgbm90IHRoZSBtYXRlcmlhbCB0aGV5IHNoYXJlLlxcbiAgICBncm91cC5yZW1vdmVBbGwoKVxcbiAgICBncm91cC5hZGQoXFxuICAgICAgICAvLyBGbGF0LlxcbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsIC0xLjUsICsxLjUsIHsgZmxpcFk6IHRydWUsIGZpbGxSdWxlIH0pLFxcbiAgICAgICAgLy8gV2l0aCBhIHRoaWNrbmVzcy5cXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCArMS41LCArMS41LCB7XFxuICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgZmlsbFJ1bGUsXFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxcbiAgICAgICAgfSksXFxuICAgICAgICAvLyBXaXRoIGEgcm91bmQgYmV2ZWwuXFxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgLTEuNSwgLTEuNSwge1xcbiAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxcbiAgICAgICAgICAgIGZpbGxSdWxlLFxcbiAgICAgICAgICAgIHRoaWNrbmVzczogNCxcXG4gICAgICAgICAgICBiZXZlbDogeyB3aWR0aDogMC44LCBzZWdtZW50czogOCB9LFxcbiAgICAgICAgfSksXFxuICAgICAgICAvLyBXaXRoIGEgY29uY2F2ZSBiZXZlbC5cXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCArMS41LCAtMS41LCB7XFxuICAgICAgICAgICAgZmxpcFk6IHRydWUsXFxuICAgICAgICAgICAgZmlsbFJ1bGUsXFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxcbiAgICAgICAgICAgIGJldmVsOiB7IHdpZHRoOiAwLjgsIHNlZ21lbnRzOiAzMiwgcHJvZmlsZVNoYXBlOiAwLjEyNSB9LFxcbiAgICAgICAgfSksXFxuICAgIClcXG59XFxuXFxuLyoqXFxuICogVGhlIGljb25zIGFyZSAyNHgyNC4gT25jZSBmbGlwcGVkLCBpdCBnb2VzIGZyb20gKDAsIC0yNCkgdG8gKDI0LCAwKSxcXG4gKiBzbyB3ZSBjZW50ZXIgaXQgb24gKHgsIHkpLlxcbiAqL1xcbmZ1bmN0aW9uIGNyZWF0ZVNoYXBlKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXFxuICAgIHBhdGg6IHN0cmluZyxcXG4gICAgeDogbnVtYmVyLFxcbiAgICB5OiBudW1iZXIsXFxuICAgIG9wdGlvbnM6IFRnZEdlb21ldHJ5UGF0aE9wdGlvbnMsXFxuKSB7XFxuICAgIGNvbnN0IHNjYWxlID0gMC4xXFxuICAgIGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBhdGgocGF0aCwgb3B0aW9ucyksXFxuICAgICAgICBtYXRlcmlhbCxcXG4gICAgfSlcXG4gICAgbWVzaC50cmFuc2ZvLnNldFNjYWxlKHNjYWxlKVxcbiAgICBtZXNoLnRyYW5zZm8uc2V0UG9zaXRpb24oeCAtIDEyICogc2NhbGUsIHkgKyAxMiAqIHNjYWxlLCAwKVxcbiAgICByZXR1cm4gbWVzaFxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcbiAgICB0eXBlIFRnZENvbnRleHQsXG4gICAgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuICAgIFRnZEdlb21ldHJ5UGF0aCxcbiAgICB0eXBlIFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlLFxuICAgIHR5cGUgVGdkR2VvbWV0cnlQYXRoT3B0aW9ucyxcbiAgICB0eXBlIFRnZE1hdGVyaWFsLFxuICAgIFRnZE1hdGVyaWFsR2xvYmFsLFxuICAgIFRnZFBhaW50ZXJDbGVhcixcbiAgICBUZ2RQYWludGVyTWVzaCxcbiAgICBUZ2RQYWludGVyU3RhdGUsXG4gICAgVGdkVGV4dHVyZTJELFxuICAgIFRnZFRleHR1cmVDdWJlLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHsgVmlld09wdGlvbnMsIFZpZXdQYW5lbCB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuaW1wb3J0IFVWR3JpZFVSTCBmcm9tIFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC53ZWJwXCJcbmltcG9ydCBQb3NYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcIlxuaW1wb3J0IFBvc1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1kud2VicFwiXG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXCJcbmltcG9ydCBOZWdYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcIlxuaW1wb3J0IE5lZ1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1kud2VicFwiXG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXCJcblxuY29uc3QgR0hPU1QgPVxuICAgIFwiTTEyLDJBOSw5IDAgMCwwIDMsMTFWMjJMNiwxOUw5LDIyTDEyLDE5TDE1LDIyTDE4LDE5TDIxLDIyVjExQTksOSAwIDAsMCAxMiwyTTksOEEyLDIgMCAwLDEgMTEsMTBBMiwyIDAgMCwxIDksMTJBMiwyIDAgMCwxIDcsMTBBMiwyIDAgMCwxIDksOE0xNSw4QTIsMiAwIDAsMSAxNywxMEEyLDIgMCAwLDEgMTUsMTJBMiwyIDAgMCwxIDEzLDEwQTIsMiAwIDAsMSAxNSw4WlwiXG4vKipcbiAqIFRocmVlIGNvbmNlbnRyaWMgY2lyY2xlcywgYWxsIHR1cm5pbmcgaW4gdGhlIHNhbWUgZGlyZWN0aW9uLlxuICogV2l0aCBcImV2ZW5vZGRcIiwgdGhlIG1pZGRsZSBvbmUgaXMgYSBob2xlLiBXaXRoIFwibm9uemVyb1wiLCBpdCBpcyBhIGZ1bGwgZGlzYy5cbiAqL1xuY29uc3QgVEFSR0VUID1cbiAgICBcIk0yLDEyQTEwLDEwIDAgMSwxIDIyLDEyQTEwLDEwIDAgMSwxIDIsMTJaTTYsMTJBNiw2IDAgMSwxIDE4LDEyQTYsNiAwIDEsMSA2LDEyWk0xMCwxMkEyLDIgMCAxLDEgMTQsMTJBMiwyIDAgMSwxIDEwLDEyWlwiXG5jb25zdCBTSEFQRVMgPSB7IGdob3N0OiBHSE9TVCwgdGFyZ2V0OiBUQVJHRVQgfVxuXG50eXBlIFNoYXBlID0ga2V5b2YgdHlwZW9mIFNIQVBFU1xuXG4vLyAjYmVnaW5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcbiAgICBjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuICAgICAgICBjb2xvcjogWzAuMSwgMC4xLCAwLjEsIDFdLFxuICAgICAgICBkZXB0aDogMSxcbiAgICB9KVxuICAgIGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcbiAgICAgICAgbG9hZDogYXNzZXRzLmltYWdlLnV2R3JpZCxcbiAgICB9KVxuICAgIC8vIFRoZSBza3lib3ggaXMgbm90IHBhaW50ZWQ6IGl0IGlzIG9ubHkgdXNlZCBmb3IgdGhlIHJlZmxlY3Rpb25zLlxuICAgIGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XG4gICAgICAgIGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXG4gICAgICAgIGltYWdlUG9zWTogYXNzZXRzLmltYWdlLnBvc1ksXG4gICAgICAgIGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXG4gICAgICAgIGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXG4gICAgICAgIGltYWdlTmVnWTogYXNzZXRzLmltYWdlLm5lZ1ksXG4gICAgICAgIGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXG4gICAgfSlcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsb2JhbCh7XG4gICAgICAgIGNvbG9yOiB0ZXh0dXJlLFxuICAgICAgICBhbWJpZW50Q29sb3I6IHNreWJveCxcbiAgICB9KVxuICAgIC8vIEJydXNoZWQgbWV0YWwuXG4gICAgbWF0ZXJpYWwuc3BlY3VsYXJFeHBvbmVudCA9IDFcbiAgICBtYXRlcmlhbC5zcGVjdWxhckludGVuc2l0eSA9IDEuNVxuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG4gICAgICAgIGRlcHRoOiBcImxlc3NcIixcbiAgICAgICAgY3VsbDogXCJiYWNrXCIsXG4gICAgfSlcbiAgICBmaWxsR3JvdXAoY29udGV4dCwgZ3JvdXAsIG1hdGVyaWFsLCBTSEFQRVMuZ2hvc3QsIFwiZXZlbm9kZFwiKVxuICAgIGNvbnRleHQuYWRkKGNsZWFyLCBncm91cClcbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDYuNSwgNi41KVxuICAgIGNvbnRleHQucGFpbnQoKVxuICAgIG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuICAgICAgICBpbmVydGlhT3JiaXQ6IDEwMDAsXG4gICAgICAgIGluZXJ0aWFab29tOiAxMDAwLFxuICAgIH0pXG4gICAgcmV0dXJuIHsgY29udGV4dCwgZ3JvdXAsIG1hdGVyaWFsIH1cbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcbiAgICBjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8UmV0dXJuVHlwZTx0eXBlb2YgaW5pdD4gfCBudWxsPihudWxsKVxuICAgIGNvbnN0IFtzaGFwZSwgc2V0U2hhcGVdID0gUmVhY3QudXNlU3RhdGU8U2hhcGU+KFwiZ2hvc3RcIilcbiAgICBjb25zdCBbZmlsbFJ1bGUsIHNldEZpbGxSdWxlXSA9IFJlYWN0LnVzZVN0YXRlPFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlPihcImV2ZW5vZGRcIilcbiAgICBjb25zdCB1cGRhdGUgPSAoc2hhcGU6IFNoYXBlLCBmaWxsUnVsZTogVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUpID0+IHtcbiAgICAgICAgc2V0U2hhcGUoc2hhcGUpXG4gICAgICAgIHNldEZpbGxSdWxlKGZpbGxSdWxlKVxuICAgICAgICBjb25zdCBzY2VuZSA9IHJlZi5jdXJyZW50XG4gICAgICAgIGlmICghc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGZpbGxHcm91cChzY2VuZS5jb250ZXh0LCBzY2VuZS5ncm91cCwgc2NlbmUubWF0ZXJpYWwsIFNIQVBFU1tzaGFwZV0sIGZpbGxSdWxlKVxuICAgICAgICBzY2VuZS5jb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgcmV0dXJuIChcbiAgICAgICAgPFZpZXdcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xuICAgICAgICAgICAgICAgIHJlZi5jdXJyZW50ID0gaW5pdChjb250ZXh0LCBhc3NldHMpXG4gICAgICAgICAgICB9fVxuICAgICAgICAgICAgYXNzZXRzPXt7XG4gICAgICAgICAgICAgICAgaW1hZ2U6IHtcbiAgICAgICAgICAgICAgICAgICAgdXZHcmlkOiBVVkdyaWRVUkwsXG4gICAgICAgICAgICAgICAgICAgIHBvc1g6IFBvc1gsXG4gICAgICAgICAgICAgICAgICAgIHBvc1k6IFBvc1ksXG4gICAgICAgICAgICAgICAgICAgIHBvc1o6IFBvc1osXG4gICAgICAgICAgICAgICAgICAgIG5lZ1g6IE5lZ1gsXG4gICAgICAgICAgICAgICAgICAgIG5lZ1k6IE5lZ1ksXG4gICAgICAgICAgICAgICAgICAgIG5lZ1o6IE5lZ1osXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBnaXptbz5cbiAgICAgICAgICAgIDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWFyb3VuZFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBnYXA9XCJTXCI+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIGxhYmVsPVwiU2hhcGVcIiB2YWx1ZT17c2hhcGV9IG9uQ2hhbmdlPXsodmFsdWU6IFNoYXBlKSA9PiB1cGRhdGUodmFsdWUsIGZpbGxSdWxlKX0+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiZ2hvc3RcIj5naG9zdDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cInRhcmdldFwiPnRhcmdldDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zXG4gICAgICAgICAgICAgICAgICAgIGxhYmVsPVwiZmlsbFJ1bGVcIlxuICAgICAgICAgICAgICAgICAgICB2YWx1ZT17ZmlsbFJ1bGV9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWU6IFRnZEdlb21ldHJ5UGF0aEZpbGxSdWxlKSA9PiB1cGRhdGUoc2hhcGUsIHZhbHVlKX0+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiZXZlbm9kZFwiPmV2ZW5vZGQ8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJub256ZXJvXCI+bm9uemVybzwvZGl2PlxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cbiAgICAgICAgPC9WaWV3PlxuICAgIClcbn1cblxuLy8gI2JlZ2luIGZpbGxHcm91cCgpXG4vKipcbiAqIFJlcGxhY2UgdGhlIGNvbnRlbnQgb2YgYGdyb3VwYCB3aXRoIHRoZSBzYW1lIHBhdGggaW4gZm91ciB2ZXJzaW9uczpcbiAqIGZsYXQsIHdpdGggYSB0aGlja25lc3MsIHdpdGggYSByb3VuZCBiZXZlbCBhbmQgd2l0aCBhIGNvbmNhdmUgYmV2ZWwuXG4gKi9cbmZ1bmN0aW9uIGZpbGxHcm91cChcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxuICAgIGdyb3VwOiBUZ2RQYWludGVyU3RhdGUsXG4gICAgbWF0ZXJpYWw6IFRnZE1hdGVyaWFsLFxuICAgIHBhdGg6IHN0cmluZyxcbiAgICBmaWxsUnVsZTogVGdkR2VvbWV0cnlQYXRoRmlsbFJ1bGUsXG4pIHtcbiAgICAvLyBUaGUgcHJldmlvdXMgbWVzaGVzIGFyZSBkZWxldGVkLCBidXQgbm90IHRoZSBtYXRlcmlhbCB0aGV5IHNoYXJlLlxuICAgIGdyb3VwLnJlbW92ZUFsbCgpXG4gICAgZ3JvdXAuYWRkKFxuICAgICAgICAvLyBGbGF0LlxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgLTEuNSwgKzEuNSwgeyBmbGlwWTogdHJ1ZSwgZmlsbFJ1bGUgfSksXG4gICAgICAgIC8vIFdpdGggYSB0aGlja25lc3MuXG4gICAgICAgIGNyZWF0ZVNoYXBlKGNvbnRleHQsIG1hdGVyaWFsLCBwYXRoLCArMS41LCArMS41LCB7XG4gICAgICAgICAgICBmbGlwWTogdHJ1ZSxcbiAgICAgICAgICAgIGZpbGxSdWxlLFxuICAgICAgICAgICAgdGhpY2tuZXNzOiA0LFxuICAgICAgICB9KSxcbiAgICAgICAgLy8gV2l0aCBhIHJvdW5kIGJldmVsLlxuICAgICAgICBjcmVhdGVTaGFwZShjb250ZXh0LCBtYXRlcmlhbCwgcGF0aCwgLTEuNSwgLTEuNSwge1xuICAgICAgICAgICAgZmxpcFk6IHRydWUsXG4gICAgICAgICAgICBmaWxsUnVsZSxcbiAgICAgICAgICAgIHRoaWNrbmVzczogNCxcbiAgICAgICAgICAgIGJldmVsOiB7IHdpZHRoOiAwLjgsIHNlZ21lbnRzOiA4IH0sXG4gICAgICAgIH0pLFxuICAgICAgICAvLyBXaXRoIGEgY29uY2F2ZSBiZXZlbC5cbiAgICAgICAgY3JlYXRlU2hhcGUoY29udGV4dCwgbWF0ZXJpYWwsIHBhdGgsICsxLjUsIC0xLjUsIHtcbiAgICAgICAgICAgIGZsaXBZOiB0cnVlLFxuICAgICAgICAgICAgZmlsbFJ1bGUsXG4gICAgICAgICAgICB0aGlja25lc3M6IDQsXG4gICAgICAgICAgICBiZXZlbDogeyB3aWR0aDogMC44LCBzZWdtZW50czogMzIsIHByb2ZpbGVTaGFwZTogMC4xMjUgfSxcbiAgICAgICAgfSksXG4gICAgKVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gY3JlYXRlU2hhcGUoKVxuLyoqXG4gKiBUaGUgaWNvbnMgYXJlIDI0eDI0LiBPbmNlIGZsaXBwZWQsIGl0IGdvZXMgZnJvbSAoMCwgLTI0KSB0byAoMjQsIDApLFxuICogc28gd2UgY2VudGVyIGl0IG9uICh4LCB5KS5cbiAqL1xuZnVuY3Rpb24gY3JlYXRlU2hhcGUoXG4gICAgY29udGV4dDogVGdkQ29udGV4dCxcbiAgICBtYXRlcmlhbDogVGdkTWF0ZXJpYWwsXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgb3B0aW9uczogVGdkR2VvbWV0cnlQYXRoT3B0aW9ucyxcbikge1xuICAgIGNvbnN0IHNjYWxlID0gMC4xXG4gICAgY29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQYXRoKHBhdGgsIG9wdGlvbnMpLFxuICAgICAgICBtYXRlcmlhbCxcbiAgICB9KVxuICAgIG1lc2gudHJhbnNmby5zZXRTY2FsZShzY2FsZSlcbiAgICBtZXNoLnRyYW5zZm8uc2V0UG9zaXRpb24oeCAtIDEyICogc2NhbGUsIHkgKyAxMiAqIHNjYWxlLCAwKVxuICAgIHJldHVybiBtZXNoXG59XG4vLyAjZW5kXG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsIlRnZEdlb21ldHJ5UGF0aCIsIlRnZE1hdGVyaWFsR2xvYmFsIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RUZXh0dXJlQ3ViZSIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiUmVhY3QiLCJWaWV3IiwiVVZHcmlkVVJMIiwiUG9zWCIsIlBvc1kiLCJQb3NaIiwiTmVnWCIsIk5lZ1kiLCJOZWdaIiwiR0hPU1QiLCJUQVJHRVQiLCJTSEFQRVMiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImNsZWFyIiwidGV4dHVyZSIsInNreWJveCIsIm1hdGVyaWFsIiwiZ3JvdXAiLCJmaWxsR3JvdXAiLCJyZWYiLCJfUmVhY3RfdXNlU3RhdGUiLCJzaGFwZSIsInNldFNoYXBlIiwiX1JlYWN0X3VzZVN0YXRlMSIsImZpbGxSdWxlIiwic2V0RmlsbFJ1bGUiLCJ1cGRhdGUiLCJzY2VuZSIsIm9uUmVhZHkiLCJvbkNoYW5nZSIsInZhbHVlIiwicGF0aCIsImNyZWF0ZVNoYXBlIiwieCIsInkiLCJvcHRpb25zIiwic2NhbGUiLCJtZXNoIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsYUFBWTtJQUE2dUMsZUFBYztJQUE4ckMsaUJBQWdCO0FBQTZpQjtBQUNqaEcsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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