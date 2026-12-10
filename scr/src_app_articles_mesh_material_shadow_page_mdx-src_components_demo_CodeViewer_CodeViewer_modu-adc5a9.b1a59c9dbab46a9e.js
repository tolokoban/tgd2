"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_material_shadow_page_mdx-src_components_demo_CodeViewer_CodeViewer_modu-adc5a9"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
86252(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/whale-1024.c7eb89e7ce4772d7.webp";

},
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
74576(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
/* import */ var _assets_image_whale_1024_webp__rspack_import_6 = __webpack_require__(86252);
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







function init(context, assets, refScene) {
    // #begin Initializing WebGL
    // The light looks at (0,0,0) from the opposite side of the corner,
    // so the shadow of Suzanne falls on the three planes.
    var light = new _tolokoban_tgd__rspack_import_1.TgdCameraOrthographic({
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            distance: 0,
            position: [
                -4.5,
                6,
                -6
            ]
        }),
        // Half of the height of the visible area.
        spaceHeight: 5,
        near: 0.1,
        far: 30
    });
    light.transfo.lookAt([
        0,
        0,
        0
    ]);
    // Square shadow texture.
    light.screenWidth = 1;
    light.screenHeight = 1;
    // The diffuse materials are lit from the same direction.
    // The light camera looks toward its -Z axis.
    var _light_transfo_axisZ = _sliced_to_array(light.transfo.axisZ, 3), lx = _light_transfo_axisZ[0], ly = _light_transfo_axisZ[1], lz = _light_transfo_axisZ[2];
    var diffuseLight = new _tolokoban_tgd__rspack_import_1.TgdLight({
        direction: [
            -lx,
            -ly,
            -lz
        ]
    });
    var suzanne = {
        geometry: assets.glb.suzanne.makeGeometry(),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: "#e99",
            light: diffuseLight
        }),
        // Slightly moved toward the camera.
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                -0.31,
                0.25,
                -0.31
            ],
            scale: [
                1.5,
                1.5,
                1.5
            ]
        }),
        visible: true
    };
    // Shared between all the shaders, so we load it only once.
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(assets.image.grid);
    var scene = {
        light: light,
        diffuseLight: diffuseLight,
        suzanne: suzanne,
        texture: texture
    };
    refScene.current = scene;
    addPainters(context, "multiply", false, scene);
    // Look into the corner formed by the three planes,
    // a bit from the right to see the shadow behind Suzanne.
    var _ref = [
        -1.4,
        0.8,
        -0.5
    ], cx = _ref[0], cy = _ref[1], cz = _ref[2];
    context.camera.transfo.orientation = new _tolokoban_tgd__rspack_import_1.TgdTransfo({
        position: [
            cx,
            cy,
            cz
        ]
    }).lookAt([
        0,
        0,
        0
    ]).orientation;
    context.camera.fitSpaceAtTarget(7, 7);
    // Suzanne faces +Z, and `lookAt()` makes -Z point to the target,
    // so we look away from the camera to make her face it.
    var _suzanne_transfo_position = _sliced_to_array(suzanne.transfo.position, 3), sx = _suzanne_transfo_position[0], sy = _suzanne_transfo_position[1], sz = _suzanne_transfo_position[2];
    suzanne.transfo.lookAt([
        sx - cx,
        sy - cy,
        sz - cz
    ]);
    context.play();
// #end
}
function Demo() {
    var refContext = react__rspack_import_3_default().useRef(null);
    var refScene = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState("multiply"), 2), shader = _React_useState[0], setShader = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), inverted = _React_useState1[0], setInverted = _React_useState1[1];
    var handleShaderChange = function handleShaderChange(value) {
        setShader(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        addPainters(context, value, inverted, scene);
        context.paint();
    };
    var handleInvertedChange = function handleInvertedChange(value) {
        setInverted(value);
        var context = refContext.current;
        var scene = refScene.current;
        if (!context || !scene) return;
        addPainters(context, shader, value, scene);
        context.paint();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
        onReady: function onReady(context, assets) {
            refContext.current = context;
            init(context, assets, refScene);
        },
        assets: {
            glb: {
                suzanne: _assets_mesh_suzanne_glb__rspack_import_5
            },
            image: {
                grid: _assets_image_whale_1024_webp__rspack_import_6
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
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                    value: shader,
                    onChange: handleShaderChange,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "multiply"
                        }, "multiply", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                            lineNumber: 118,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "color"
                        }, "color", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                            lineNumber: 119,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "add"
                        }, "add", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                            lineNumber: 120,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "halftone"
                        }, "halftone", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                            lineNumber: 121,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "discard"
                        }, "discard", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                            lineNumber: 122,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                    lineNumber: 117,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSwitch, {
                    value: inverted,
                    onChange: handleInvertedChange,
                    children: "Inverted"
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
                    lineNumber: 124,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
            lineNumber: 116,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/corner.demo.tsx",
        lineNumber: 105,
        columnNumber: 9
    }, this);
}
// #begin addPainters()
/**
 * Clear the context and recreate the painters that depend on `shader`.
 */ function addPainters(context, shader, inverted, param) {
    var light = param.light, diffuseLight = param.diffuseLight, suzanne = param.suzanne, texture = param.texture;
    context.removeAll();
    // Only Suzanne casts a shadow.
    var shadow = new _tolokoban_tgd__rspack_import_1.TgdPainterShadow(context, {
        camera: light,
        meshes: [
            suzanne
        ],
        resolution: 1024
    });
    // Only the planes catch the shadow.
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialShadow({
        camera: light,
        texture: shadow.texture,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: texture,
            light: diffuseLight
        }),
        shader: shader,
        inverted: inverted
    });
    var planes = [
        // Facing +Y
        makePlane(material, [
            0,
            -3,
            0
        ], [
            1,
            0,
            0
        ], [
            0,
            0,
            -1
        ]),
        // Facing -X
        makePlane(material, [
            3,
            0,
            0
        ], [
            0,
            0,
            1
        ], [
            0,
            1,
            0
        ]),
        // Facing -Z
        makePlane(material, [
            0,
            0,
            3
        ], [
            -1,
            0,
            0
        ], [
            0,
            1,
            0
        ])
    ];
    context.add(shadow, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.2,
            0.4,
            0.8,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterMeshes(context, {
                meshes: [
                    suzanne
                ].concat(_to_consumable_array(planes))
            })
        ]
    }), function(time) {
        var y = Math.abs(Math.sin(time)) * 2 - 1.5;
        suzanne.transfo.setPosition(-0.31, y, -0.31);
    });
}
// #end
// #begin makePlane()
var SIZE = 6;
/**
 * The normal of a plane is `vecX ^ vecY`.
 */ function makePlane(material, position, vecX, vecY) {
    return {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryPlane({
            sizeX: SIZE,
            sizeY: SIZE,
            vecX: vecX,
            vecY: vecY
        }),
        material: material,
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: position
        }),
        visible: true
    };
} // #end


},
86805(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _corner_demo__rspack_import_2 = __webpack_require__(74576);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "    // The light looks at (0,0,0) from the opposite side of the corner,\n    // so the shadow of Suzanne falls on the three planes.\n    const light = new TgdCameraOrthographic({\n        transfo: new TgdTransfo({ distance: 0, position: [-4.5, 6, -6] }),\n        // Half of the height of the visible area.\n        spaceHeight: 5,\n        near: 0.1,\n        far: 30,\n    })\n    light.transfo.lookAt([0, 0, 0])\n    // Square shadow texture.\n    light.screenWidth = 1\n    light.screenHeight = 1\n    // The diffuse materials are lit from the same direction.\n    // The light camera looks toward its -Z axis.\n    const [lx, ly, lz] = light.transfo.axisZ\n    const diffuseLight = new TgdLight({ direction: [-lx, -ly, -lz] })\n    const suzanne: TgdMesh = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        material: new TgdMaterialDiffuse({\n            color: \"#e99\",\n            light: diffuseLight,\n        }),\n        // Slightly moved toward the camera.\n        transfo: new TgdTransfo({ position: [-0.31, 0.25, -0.31], scale: [1.5, 1.5, 1.5] }),\n        visible: true,\n    }\n    // Shared between all the shaders, so we load it only once.\n    const texture = new TgdTexture2D(context).loadBitmap(assets.image.grid)\n    const scene: Scene = { light, diffuseLight, suzanne, texture }\n    refScene.current = scene\n    addPainters(context, \"multiply\", false, scene)\n    // Look into the corner formed by the three planes,\n    // a bit from the right to see the shadow behind Suzanne.\n    const [cx, cy, cz] = [-1.4, 0.8, -0.5]\n    context.camera.transfo.orientation = new TgdTransfo({ position: [cx, cy, cz] }).lookAt([0, 0, 0]).orientation\n    context.camera.fitSpaceAtTarget(7, 7)\n    // Suzanne faces +Z, and `lookAt()` makes -Z point to the target,\n    // so we look away from the camera to make her face it.\n    const [sx, sy, sz] = suzanne.transfo.position\n    suzanne.transfo.lookAt([sx - cx, sy - cy, sz - cz])\n    context.play()",
    "addPainters()": "/**\n * Clear the context and recreate the painters that depend on `shader`.\n */\nfunction addPainters(\n    context: TgdContext,\n    shader: Shader,\n    inverted: boolean,\n    { light, diffuseLight, suzanne, texture }: Scene,\n) {\n    context.removeAll()\n    // Only Suzanne casts a shadow.\n    const shadow = new TgdPainterShadow(context, {\n        camera: light,\n        meshes: [suzanne],\n        resolution: 1024,\n    })\n    // Only the planes catch the shadow.\n    const material = new TgdMaterialShadow({\n        camera: light,\n        texture: shadow.texture,\n        material: new TgdMaterialDiffuse({\n            color: texture,\n            light: diffuseLight,\n        }),\n        shader,\n        inverted,\n    })\n    const planes = [\n        // Facing +Y\n        makePlane(material, [0, -3, 0], [1, 0, 0], [0, 0, -1]),\n        // Facing -X\n        makePlane(material, [3, 0, 0], [0, 0, 1], [0, 1, 0]),\n        // Facing -Z\n        makePlane(material, [0, 0, 3], [-1, 0, 0], [0, 1, 0]),\n    ]\n    context.add(\n        shadow,\n        new TgdPainterClear(context, { color: [0.2, 0.4, 0.8, 1], depth: 1 }),\n        new TgdPainterState(context, {\n            depth: \"less\",\n            cull: \"back\",\n            children: [\n                new TgdPainterMeshes(context, {\n                    meshes: [suzanne, ...planes],\n                }),\n            ],\n        }),\n        (time) => {\n            const y = Math.abs(Math.sin(time)) * 2 - 1.5\n            suzanne.transfo.setPosition(-0.31, y, -0.31)\n        },\n    )\n}",
    "makePlane()": "const SIZE = 6\n\n/**\n * The normal of a plane is `vecX ^ vecY`.\n */\nfunction makePlane(\n    material: TgdMaterialShadow,\n    position: ArrayNumber3,\n    vecX: ArrayNumber3,\n    vecY: ArrayNumber3,\n): TgdMesh {\n    return {\n        geometry: new TgdGeometryPlane({ sizeX: SIZE, sizeY: SIZE, vecX, vecY }),\n        material,\n        transfo: new TgdTransfo({ position }),\n        visible: true,\n    }\n}"
};
var FULL = "import {\n    type ArrayNumber3,\n    TgdCameraOrthographic,\n    type TgdContext,\n    TgdGeometryPlane,\n    TgdLight,\n    TgdMaterialDiffuse,\n    TgdMaterialShadow,\n    type TgdMesh,\n    TgdPainterClear,\n    TgdPainterMeshes,\n    TgdPainterShadow,\n    TgdPainterState,\n    TgdTexture2D,\n    TgdTransfo,\n} from \"@tolokoban/tgd\"\nimport { ViewOptions, ViewPanel, ViewSwitch } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\n\nimport SuzanneURL from \"@/assets/mesh/suzanne.glb\"\nimport UVGridURL from \"@/assets/image/whale-1024.webp\"\n\ntype Shader = \"multiply\" | \"color\" | \"add\" | \"halftone\"\n\n/** Everything that does not depend on `shader`. */\ninterface Scene {\n    light: TgdCameraOrthographic\n    diffuseLight: TgdLight\n    suzanne: TgdMesh\n    texture: TgdTexture2D\n}\n\nfunction init(context: TgdContext, assets: Assets, refScene: { current: Scene | null }) {\n    // The light looks at (0,0,0) from the opposite side of the corner,\n    // so the shadow of Suzanne falls on the three planes.\n    const light = new TgdCameraOrthographic({\n        transfo: new TgdTransfo({ distance: 0, position: [-4.5, 6, -6] }),\n        // Half of the height of the visible area.\n        spaceHeight: 5,\n        near: 0.1,\n        far: 30,\n    })\n    light.transfo.lookAt([0, 0, 0])\n    // Square shadow texture.\n    light.screenWidth = 1\n    light.screenHeight = 1\n    // The diffuse materials are lit from the same direction.\n    // The light camera looks toward its -Z axis.\n    const [lx, ly, lz] = light.transfo.axisZ\n    const diffuseLight = new TgdLight({ direction: [-lx, -ly, -lz] })\n    const suzanne: TgdMesh = {\n        geometry: assets.glb.suzanne.makeGeometry(),\n        material: new TgdMaterialDiffuse({\n            color: \"#e99\",\n            light: diffuseLight,\n        }),\n        // Slightly moved toward the camera.\n        transfo: new TgdTransfo({ position: [-0.31, 0.25, -0.31], scale: [1.5, 1.5, 1.5] }),\n        visible: true,\n    }\n    // Shared between all the shaders, so we load it only once.\n    const texture = new TgdTexture2D(context).loadBitmap(assets.image.grid)\n    const scene: Scene = { light, diffuseLight, suzanne, texture }\n    refScene.current = scene\n    addPainters(context, \"multiply\", false, scene)\n    // Look into the corner formed by the three planes,\n    // a bit from the right to see the shadow behind Suzanne.\n    const [cx, cy, cz] = [-1.4, 0.8, -0.5]\n    context.camera.transfo.orientation = new TgdTransfo({ position: [cx, cy, cz] }).lookAt([0, 0, 0]).orientation\n    context.camera.fitSpaceAtTarget(7, 7)\n    // Suzanne faces +Z, and `lookAt()` makes -Z point to the target,\n    // so we look away from the camera to make her face it.\n    const [sx, sy, sz] = suzanne.transfo.position\n    suzanne.transfo.lookAt([sx - cx, sy - cy, sz - cz])\n    context.play()\n}\n\nexport default function Demo() {\n    const refContext = React.useRef<TgdContext | null>(null)\n    const refScene = React.useRef<Scene | null>(null)\n    const [shader, setShader] = React.useState<Shader>(\"multiply\")\n    const [inverted, setInverted] = React.useState(false)\n    const handleShaderChange = (value: Shader) => {\n        setShader(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        addPainters(context, value, inverted, scene)\n        context.paint()\n    }\n    const handleInvertedChange = (value: boolean) => {\n        setInverted(value)\n        const context = refContext.current\n        const scene = refScene.current\n        if (!context || !scene) return\n\n        addPainters(context, shader, value, scene)\n        context.paint()\n    }\n    return (\n        <View\n            onReady={(context: TgdContext, assets: Assets) => {\n                refContext.current = context\n                init(context, assets, refScene)\n            }}\n            assets={{\n                glb: { suzanne: SuzanneURL },\n                image: { grid: UVGridURL },\n            }}\n            controller={{ inertiaOrbit: 1000 }}\n            gizmo>\n            <ViewPanel display=\"flex\" justifyContent=\"space-around\" alignItems=\"center\" flexWrap=\"wrap\">\n                <ViewOptions value={shader} onChange={handleShaderChange}>\n                    <div key=\"multiply\">multiply</div>\n                    <div key=\"color\">color</div>\n                    <div key=\"add\">add</div>\n                    <div key=\"halftone\">halftone</div>\n                    <div key=\"discard\">discard</div>\n                </ViewOptions>\n                <ViewSwitch value={inverted} onChange={handleInvertedChange}>\n                    Inverted\n                </ViewSwitch>\n            </ViewPanel>\n        </View>\n    )\n}\n\n/**\n * Clear the context and recreate the painters that depend on `shader`.\n */\nfunction addPainters(\n    context: TgdContext,\n    shader: Shader,\n    inverted: boolean,\n    { light, diffuseLight, suzanne, texture }: Scene,\n) {\n    context.removeAll()\n    // Only Suzanne casts a shadow.\n    const shadow = new TgdPainterShadow(context, {\n        camera: light,\n        meshes: [suzanne],\n        resolution: 1024,\n    })\n    // Only the planes catch the shadow.\n    const material = new TgdMaterialShadow({\n        camera: light,\n        texture: shadow.texture,\n        material: new TgdMaterialDiffuse({\n            color: texture,\n            light: diffuseLight,\n        }),\n        shader,\n        inverted,\n    })\n    const planes = [\n        // Facing +Y\n        makePlane(material, [0, -3, 0], [1, 0, 0], [0, 0, -1]),\n        // Facing -X\n        makePlane(material, [3, 0, 0], [0, 0, 1], [0, 1, 0]),\n        // Facing -Z\n        makePlane(material, [0, 0, 3], [-1, 0, 0], [0, 1, 0]),\n    ]\n    context.add(\n        shadow,\n        new TgdPainterClear(context, { color: [0.2, 0.4, 0.8, 1], depth: 1 }),\n        new TgdPainterState(context, {\n            depth: \"less\",\n            cull: \"back\",\n            children: [\n                new TgdPainterMeshes(context, {\n                    meshes: [suzanne, ...planes],\n                }),\n            ],\n        }),\n        (time) => {\n            const y = Math.abs(Math.sin(time)) * 2 - 1.5\n            suzanne.transfo.setPosition(-0.31, y, -0.31)\n        },\n    )\n}\n\nconst SIZE = 6\n\n/**\n * The normal of a plane is `vecX ^ vecY`.\n */\nfunction makePlane(\n    material: TgdMaterialShadow,\n    position: ArrayNumber3,\n    vecX: ArrayNumber3,\n    vecY: ArrayNumber3,\n): TgdMesh {\n    return {\n        geometry: new TgdGeometryPlane({ sizeX: SIZE, sizeY: SIZE, vecX, vecY }),\n        material,\n        transfo: new TgdTransfo({ position }),\n        visible: true,\n    }\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_corner_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/_corner/index.tsx",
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
54579(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _corner__rspack_import_1 = __webpack_require__(86805);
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
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdMaterialShadow.html",
                    children: "TgdMaterialShadow"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Wrap a material to tint the fragments that are hidden from a light.\nThe distances from the light are read from a texture computed by a\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/painter/shadow",
                        children: "TgdPainterShadow"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                        lineNumber: 7,
                        columnNumber: 1
                    }, this),
                    " using the same camera."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_corner__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Who casts, who catches"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Casting and catching shadows are independent:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Only the meshes given to the ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "TgdPainterShadow"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                                lineNumber: 16,
                                columnNumber: 32
                            }, this),
                            " ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "cast"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                                lineNumber: 16,
                                columnNumber: 51
                            }, this),
                            " a shadow."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "Only the meshes using a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "TgdMaterialShadow"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                                lineNumber: 17,
                                columnNumber: 27
                            }, this),
                            " ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                                children: "catch"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                                lineNumber: 17,
                                columnNumber: 47
                            }, this),
                            " a shadow."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 16,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Here, only Suzanne casts a shadow, and only the three planes catch it."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 19,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                    lineNumber: 23,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
                lineNumber: 23,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/shadow/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9zaGFkb3dfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdS1hZGM1YTkuYjFhNTljOWRiYWI0NmE5ZS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9zaGFkb3cvX2Nvcm5lci9jb3JuZXIuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvc2hhZG93L19jb3JuZXIvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL3NoYWRvdy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHtcbiAgICB0eXBlIEFycmF5TnVtYmVyMyxcbiAgICBUZ2RDYW1lcmFPcnRob2dyYXBoaWMsXG4gICAgdHlwZSBUZ2RDb250ZXh0LFxuICAgIFRnZEdlb21ldHJ5UGxhbmUsXG4gICAgVGdkTGlnaHQsXG4gICAgVGdkTWF0ZXJpYWxEaWZmdXNlLFxuICAgIFRnZE1hdGVyaWFsU2hhZG93LFxuICAgIHR5cGUgVGdkTWVzaCxcbiAgICBUZ2RQYWludGVyQ2xlYXIsXG4gICAgVGdkUGFpbnRlck1lc2hlcyxcbiAgICBUZ2RQYWludGVyU2hhZG93LFxuICAgIFRnZFBhaW50ZXJTdGF0ZSxcbiAgICBUZ2RUZXh0dXJlMkQsXG4gICAgVGdkVHJhbnNmbyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwsIFZpZXdTd2l0Y2ggfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXCJcbmltcG9ydCBVVkdyaWRVUkwgZnJvbSBcIkAvYXNzZXRzL2ltYWdlL3doYWxlLTEwMjQud2VicFwiXG5cbnR5cGUgU2hhZGVyID0gXCJtdWx0aXBseVwiIHwgXCJjb2xvclwiIHwgXCJhZGRcIiB8IFwiaGFsZnRvbmVcIlxuXG4vKiogRXZlcnl0aGluZyB0aGF0IGRvZXMgbm90IGRlcGVuZCBvbiBgc2hhZGVyYC4gKi9cbmludGVyZmFjZSBTY2VuZSB7XG4gICAgbGlnaHQ6IFRnZENhbWVyYU9ydGhvZ3JhcGhpY1xuICAgIGRpZmZ1c2VMaWdodDogVGdkTGlnaHRcbiAgICBzdXphbm5lOiBUZ2RNZXNoXG4gICAgdGV4dHVyZTogVGdkVGV4dHVyZTJEXG59XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIHJlZlNjZW5lOiB7IGN1cnJlbnQ6IFNjZW5lIHwgbnVsbCB9KSB7XG4gICAgLy8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuICAgIC8vIFRoZSBsaWdodCBsb29rcyBhdCAoMCwwLDApIGZyb20gdGhlIG9wcG9zaXRlIHNpZGUgb2YgdGhlIGNvcm5lcixcbiAgICAvLyBzbyB0aGUgc2hhZG93IG9mIFN1emFubmUgZmFsbHMgb24gdGhlIHRocmVlIHBsYW5lcy5cbiAgICBjb25zdCBsaWdodCA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoe1xuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbjogWy00LjUsIDYsIC02XSB9KSxcbiAgICAgICAgLy8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXG4gICAgICAgIHNwYWNlSGVpZ2h0OiA1LFxuICAgICAgICBuZWFyOiAwLjEsXG4gICAgICAgIGZhcjogMzAsXG4gICAgfSlcbiAgICBsaWdodC50cmFuc2ZvLmxvb2tBdChbMCwgMCwgMF0pXG4gICAgLy8gU3F1YXJlIHNoYWRvdyB0ZXh0dXJlLlxuICAgIGxpZ2h0LnNjcmVlbldpZHRoID0gMVxuICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcbiAgICAvLyBUaGUgZGlmZnVzZSBtYXRlcmlhbHMgYXJlIGxpdCBmcm9tIHRoZSBzYW1lIGRpcmVjdGlvbi5cbiAgICAvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cbiAgICBjb25zdCBbbHgsIGx5LCBsel0gPSBsaWdodC50cmFuc2ZvLmF4aXNaXG4gICAgY29uc3QgZGlmZnVzZUxpZ2h0ID0gbmV3IFRnZExpZ2h0KHsgZGlyZWN0aW9uOiBbLWx4LCAtbHksIC1sel0gfSlcbiAgICBjb25zdCBzdXphbm5lOiBUZ2RNZXNoID0ge1xuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XG4gICAgICAgICAgICBjb2xvcjogXCIjZTk5XCIsXG4gICAgICAgICAgICBsaWdodDogZGlmZnVzZUxpZ2h0LFxuICAgICAgICB9KSxcbiAgICAgICAgLy8gU2xpZ2h0bHkgbW92ZWQgdG93YXJkIHRoZSBjYW1lcmEuXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFstMC4zMSwgMC4yNSwgLTAuMzFdLCBzY2FsZTogWzEuNSwgMS41LCAxLjVdIH0pLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgIH1cbiAgICAvLyBTaGFyZWQgYmV0d2VlbiBhbGwgdGhlIHNoYWRlcnMsIHNvIHdlIGxvYWQgaXQgb25seSBvbmNlLlxuICAgIGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLmdyaWQpXG4gICAgY29uc3Qgc2NlbmU6IFNjZW5lID0geyBsaWdodCwgZGlmZnVzZUxpZ2h0LCBzdXphbm5lLCB0ZXh0dXJlIH1cbiAgICByZWZTY2VuZS5jdXJyZW50ID0gc2NlbmVcbiAgICBhZGRQYWludGVycyhjb250ZXh0LCBcIm11bHRpcGx5XCIsIGZhbHNlLCBzY2VuZSlcbiAgICAvLyBMb29rIGludG8gdGhlIGNvcm5lciBmb3JtZWQgYnkgdGhlIHRocmVlIHBsYW5lcyxcbiAgICAvLyBhIGJpdCBmcm9tIHRoZSByaWdodCB0byBzZWUgdGhlIHNoYWRvdyBiZWhpbmQgU3V6YW5uZS5cbiAgICBjb25zdCBbY3gsIGN5LCBjel0gPSBbLTEuNCwgMC44LCAtMC41XVxuICAgIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb24gPSBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbY3gsIGN5LCBjel0gfSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cbiAgICBjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDcsIDcpXG4gICAgLy8gU3V6YW5uZSBmYWNlcyArWiwgYW5kIGBsb29rQXQoKWAgbWFrZXMgLVogcG9pbnQgdG8gdGhlIHRhcmdldCxcbiAgICAvLyBzbyB3ZSBsb29rIGF3YXkgZnJvbSB0aGUgY2FtZXJhIHRvIG1ha2UgaGVyIGZhY2UgaXQuXG4gICAgY29uc3QgW3N4LCBzeSwgc3pdID0gc3V6YW5uZS50cmFuc2ZvLnBvc2l0aW9uXG4gICAgc3V6YW5uZS50cmFuc2ZvLmxvb2tBdChbc3ggLSBjeCwgc3kgLSBjeSwgc3ogLSBjel0pXG4gICAgY29udGV4dC5wbGF5KClcbiAgICAvLyAjZW5kXG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG4gICAgY29uc3QgcmVmQ29udGV4dCA9IFJlYWN0LnVzZVJlZjxUZ2RDb250ZXh0IHwgbnVsbD4obnVsbClcbiAgICBjb25zdCByZWZTY2VuZSA9IFJlYWN0LnVzZVJlZjxTY2VuZSB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgW3NoYWRlciwgc2V0U2hhZGVyXSA9IFJlYWN0LnVzZVN0YXRlPFNoYWRlcj4oXCJtdWx0aXBseVwiKVxuICAgIGNvbnN0IFtpbnZlcnRlZCwgc2V0SW52ZXJ0ZWRdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG4gICAgY29uc3QgaGFuZGxlU2hhZGVyQ2hhbmdlID0gKHZhbHVlOiBTaGFkZXIpID0+IHtcbiAgICAgICAgc2V0U2hhZGVyKHZhbHVlKVxuICAgICAgICBjb25zdCBjb250ZXh0ID0gcmVmQ29udGV4dC5jdXJyZW50XG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cblxuICAgICAgICBhZGRQYWludGVycyhjb250ZXh0LCB2YWx1ZSwgaW52ZXJ0ZWQsIHNjZW5lKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgY29uc3QgaGFuZGxlSW52ZXJ0ZWRDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcbiAgICAgICAgc2V0SW52ZXJ0ZWQodmFsdWUpXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XG4gICAgICAgIGlmICghY29udGV4dCB8fCAhc2NlbmUpIHJldHVyblxuXG4gICAgICAgIGFkZFBhaW50ZXJzKGNvbnRleHQsIHNoYWRlciwgdmFsdWUsIHNjZW5lKVxuICAgICAgICBjb250ZXh0LnBhaW50KClcbiAgICB9XG4gICAgcmV0dXJuIChcbiAgICAgICAgPFZpZXdcbiAgICAgICAgICAgIG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xuICAgICAgICAgICAgICAgIHJlZkNvbnRleHQuY3VycmVudCA9IGNvbnRleHRcbiAgICAgICAgICAgICAgICBpbml0KGNvbnRleHQsIGFzc2V0cywgcmVmU2NlbmUpXG4gICAgICAgICAgICB9fVxuICAgICAgICAgICAgYXNzZXRzPXt7XG4gICAgICAgICAgICAgICAgZ2xiOiB7IHN1emFubmU6IFN1emFubmVVUkwgfSxcbiAgICAgICAgICAgICAgICBpbWFnZTogeyBncmlkOiBVVkdyaWRVUkwgfSxcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fVxuICAgICAgICAgICAgZ2l6bW8+XG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XCJmbGV4XCIganVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1hcm91bmRcIiBhbGlnbkl0ZW1zPVwiY2VudGVyXCIgZmxleFdyYXA9XCJ3cmFwXCI+XG4gICAgICAgICAgICAgICAgPFZpZXdPcHRpb25zIHZhbHVlPXtzaGFkZXJ9IG9uQ2hhbmdlPXtoYW5kbGVTaGFkZXJDaGFuZ2V9PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIm11bHRpcGx5XCI+bXVsdGlwbHk8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJjb2xvclwiPmNvbG9yPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiYWRkXCI+YWRkPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiaGFsZnRvbmVcIj5oYWxmdG9uZTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cImRpc2NhcmRcIj5kaXNjYXJkPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgICAgICA8Vmlld1N3aXRjaCB2YWx1ZT17aW52ZXJ0ZWR9IG9uQ2hhbmdlPXtoYW5kbGVJbnZlcnRlZENoYW5nZX0+XG4gICAgICAgICAgICAgICAgICAgIEludmVydGVkXG4gICAgICAgICAgICAgICAgPC9WaWV3U3dpdGNoPlxuICAgICAgICAgICAgPC9WaWV3UGFuZWw+XG4gICAgICAgIDwvVmlldz5cbiAgICApXG59XG5cbi8vICNiZWdpbiBhZGRQYWludGVycygpXG4vKipcbiAqIENsZWFyIHRoZSBjb250ZXh0IGFuZCByZWNyZWF0ZSB0aGUgcGFpbnRlcnMgdGhhdCBkZXBlbmQgb24gYHNoYWRlcmAuXG4gKi9cbmZ1bmN0aW9uIGFkZFBhaW50ZXJzKFxuICAgIGNvbnRleHQ6IFRnZENvbnRleHQsXG4gICAgc2hhZGVyOiBTaGFkZXIsXG4gICAgaW52ZXJ0ZWQ6IGJvb2xlYW4sXG4gICAgeyBsaWdodCwgZGlmZnVzZUxpZ2h0LCBzdXphbm5lLCB0ZXh0dXJlIH06IFNjZW5lLFxuKSB7XG4gICAgY29udGV4dC5yZW1vdmVBbGwoKVxuICAgIC8vIE9ubHkgU3V6YW5uZSBjYXN0cyBhIHNoYWRvdy5cbiAgICBjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XG4gICAgICAgIGNhbWVyYTogbGlnaHQsXG4gICAgICAgIG1lc2hlczogW3N1emFubmVdLFxuICAgICAgICByZXNvbHV0aW9uOiAxMDI0LFxuICAgIH0pXG4gICAgLy8gT25seSB0aGUgcGxhbmVzIGNhdGNoIHRoZSBzaGFkb3cuXG4gICAgY29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxTaGFkb3coe1xuICAgICAgICBjYW1lcmE6IGxpZ2h0LFxuICAgICAgICB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuICAgICAgICAgICAgY29sb3I6IHRleHR1cmUsXG4gICAgICAgICAgICBsaWdodDogZGlmZnVzZUxpZ2h0LFxuICAgICAgICB9KSxcbiAgICAgICAgc2hhZGVyLFxuICAgICAgICBpbnZlcnRlZCxcbiAgICB9KVxuICAgIGNvbnN0IHBsYW5lcyA9IFtcbiAgICAgICAgLy8gRmFjaW5nICtZXG4gICAgICAgIG1ha2VQbGFuZShtYXRlcmlhbCwgWzAsIC0zLCAwXSwgWzEsIDAsIDBdLCBbMCwgMCwgLTFdKSxcbiAgICAgICAgLy8gRmFjaW5nIC1YXG4gICAgICAgIG1ha2VQbGFuZShtYXRlcmlhbCwgWzMsIDAsIDBdLCBbMCwgMCwgMV0sIFswLCAxLCAwXSksXG4gICAgICAgIC8vIEZhY2luZyAtWlxuICAgICAgICBtYWtlUGxhbmUobWF0ZXJpYWwsIFswLCAwLCAzXSwgWy0xLCAwLCAwXSwgWzAsIDEsIDBdKSxcbiAgICBdXG4gICAgY29udGV4dC5hZGQoXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4yLCAwLjQsIDAuOCwgMV0sIGRlcHRoOiAxIH0pLFxuICAgICAgICBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcbiAgICAgICAgICAgIGRlcHRoOiBcImxlc3NcIixcbiAgICAgICAgICAgIGN1bGw6IFwiYmFja1wiLFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICBuZXcgVGdkUGFpbnRlck1lc2hlcyhjb250ZXh0LCB7XG4gICAgICAgICAgICAgICAgICAgIG1lc2hlczogW3N1emFubmUsIC4uLnBsYW5lc10sXG4gICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgICAgKHRpbWUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHkgPSBNYXRoLmFicyhNYXRoLnNpbih0aW1lKSkgKiAyIC0gMS41XG4gICAgICAgICAgICBzdXphbm5lLnRyYW5zZm8uc2V0UG9zaXRpb24oLTAuMzEsIHksIC0wLjMxKVxuICAgICAgICB9LFxuICAgIClcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIG1ha2VQbGFuZSgpXG5jb25zdCBTSVpFID0gNlxuXG4vKipcbiAqIFRoZSBub3JtYWwgb2YgYSBwbGFuZSBpcyBgdmVjWCBeIHZlY1lgLlxuICovXG5mdW5jdGlvbiBtYWtlUGxhbmUoXG4gICAgbWF0ZXJpYWw6IFRnZE1hdGVyaWFsU2hhZG93LFxuICAgIHBvc2l0aW9uOiBBcnJheU51bWJlcjMsXG4gICAgdmVjWDogQXJyYXlOdW1iZXIzLFxuICAgIHZlY1k6IEFycmF5TnVtYmVyMyxcbik6IFRnZE1lc2gge1xuICAgIHJldHVybiB7XG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiBTSVpFLCBzaXplWTogU0laRSwgdmVjWCwgdmVjWSB9KSxcbiAgICAgICAgbWF0ZXJpYWwsXG4gICAgICAgIHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb24gfSksXG4gICAgICAgIHZpc2libGU6IHRydWUsXG4gICAgfVxufVxuLy8gI2VuZFxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vY29ybmVyLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiICAgIC8vIFRoZSBsaWdodCBsb29rcyBhdCAoMCwwLDApIGZyb20gdGhlIG9wcG9zaXRlIHNpZGUgb2YgdGhlIGNvcm5lcixcXG4gICAgLy8gc28gdGhlIHNoYWRvdyBvZiBTdXphbm5lIGZhbGxzIG9uIHRoZSB0aHJlZSBwbGFuZXMuXFxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbjogWy00LjUsIDYsIC02XSB9KSxcXG4gICAgICAgIC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxcbiAgICAgICAgc3BhY2VIZWlnaHQ6IDUsXFxuICAgICAgICBuZWFyOiAwLjEsXFxuICAgICAgICBmYXI6IDMwLFxcbiAgICB9KVxcbiAgICBsaWdodC50cmFuc2ZvLmxvb2tBdChbMCwgMCwgMF0pXFxuICAgIC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG4gICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG4gICAgLy8gVGhlIGRpZmZ1c2UgbWF0ZXJpYWxzIGFyZSBsaXQgZnJvbSB0aGUgc2FtZSBkaXJlY3Rpb24uXFxuICAgIC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxcbiAgICBjb25zdCBbbHgsIGx5LCBsel0gPSBsaWdodC50cmFuc2ZvLmF4aXNaXFxuICAgIGNvbnN0IGRpZmZ1c2VMaWdodCA9IG5ldyBUZ2RMaWdodCh7IGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pXFxuICAgIGNvbnN0IHN1emFubmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcbiAgICAgICAgICAgIGNvbG9yOiBcXFwiI2U5OVxcXCIsXFxuICAgICAgICAgICAgbGlnaHQ6IGRpZmZ1c2VMaWdodCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgLy8gU2xpZ2h0bHkgbW92ZWQgdG93YXJkIHRoZSBjYW1lcmEuXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbLTAuMzEsIDAuMjUsIC0wLjMxXSwgc2NhbGU6IFsxLjUsIDEuNSwgMS41XSB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG4gICAgLy8gU2hhcmVkIGJldHdlZW4gYWxsIHRoZSBzaGFkZXJzLCBzbyB3ZSBsb2FkIGl0IG9ubHkgb25jZS5cXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UuZ3JpZClcXG4gICAgY29uc3Qgc2NlbmU6IFNjZW5lID0geyBsaWdodCwgZGlmZnVzZUxpZ2h0LCBzdXphbm5lLCB0ZXh0dXJlIH1cXG4gICAgcmVmU2NlbmUuY3VycmVudCA9IHNjZW5lXFxuICAgIGFkZFBhaW50ZXJzKGNvbnRleHQsIFxcXCJtdWx0aXBseVxcXCIsIGZhbHNlLCBzY2VuZSlcXG4gICAgLy8gTG9vayBpbnRvIHRoZSBjb3JuZXIgZm9ybWVkIGJ5IHRoZSB0aHJlZSBwbGFuZXMsXFxuICAgIC8vIGEgYml0IGZyb20gdGhlIHJpZ2h0IHRvIHNlZSB0aGUgc2hhZG93IGJlaGluZCBTdXphbm5lLlxcbiAgICBjb25zdCBbY3gsIGN5LCBjel0gPSBbLTEuNCwgMC44LCAtMC41XVxcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogW2N4LCBjeSwgY3pdIH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNywgNylcXG4gICAgLy8gU3V6YW5uZSBmYWNlcyArWiwgYW5kIGBsb29rQXQoKWAgbWFrZXMgLVogcG9pbnQgdG8gdGhlIHRhcmdldCxcXG4gICAgLy8gc28gd2UgbG9vayBhd2F5IGZyb20gdGhlIGNhbWVyYSB0byBtYWtlIGhlciBmYWNlIGl0LlxcbiAgICBjb25zdCBbc3gsIHN5LCBzel0gPSBzdXphbm5lLnRyYW5zZm8ucG9zaXRpb25cXG4gICAgc3V6YW5uZS50cmFuc2ZvLmxvb2tBdChbc3ggLSBjeCwgc3kgLSBjeSwgc3ogLSBjel0pXFxuICAgIGNvbnRleHQucGxheSgpXCIsXCJhZGRQYWludGVycygpXCI6XCIvKipcXG4gKiBDbGVhciB0aGUgY29udGV4dCBhbmQgcmVjcmVhdGUgdGhlIHBhaW50ZXJzIHRoYXQgZGVwZW5kIG9uIGBzaGFkZXJgLlxcbiAqL1xcbmZ1bmN0aW9uIGFkZFBhaW50ZXJzKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBzaGFkZXI6IFNoYWRlcixcXG4gICAgaW52ZXJ0ZWQ6IGJvb2xlYW4sXFxuICAgIHsgbGlnaHQsIGRpZmZ1c2VMaWdodCwgc3V6YW5uZSwgdGV4dHVyZSB9OiBTY2VuZSxcXG4pIHtcXG4gICAgY29udGV4dC5yZW1vdmVBbGwoKVxcbiAgICAvLyBPbmx5IFN1emFubmUgY2FzdHMgYSBzaGFkb3cuXFxuICAgIGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcXG4gICAgICAgIGNhbWVyYTogbGlnaHQsXFxuICAgICAgICBtZXNoZXM6IFtzdXphbm5lXSxcXG4gICAgICAgIHJlc29sdXRpb246IDEwMjQsXFxuICAgIH0pXFxuICAgIC8vIE9ubHkgdGhlIHBsYW5lcyBjYXRjaCB0aGUgc2hhZG93LlxcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbFNoYWRvdyh7XFxuICAgICAgICBjYW1lcmE6IGxpZ2h0LFxcbiAgICAgICAgdGV4dHVyZTogc2hhZG93LnRleHR1cmUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICAgICAgY29sb3I6IHRleHR1cmUsXFxuICAgICAgICAgICAgbGlnaHQ6IGRpZmZ1c2VMaWdodCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgc2hhZGVyLFxcbiAgICAgICAgaW52ZXJ0ZWQsXFxuICAgIH0pXFxuICAgIGNvbnN0IHBsYW5lcyA9IFtcXG4gICAgICAgIC8vIEZhY2luZyArWVxcbiAgICAgICAgbWFrZVBsYW5lKG1hdGVyaWFsLCBbMCwgLTMsIDBdLCBbMSwgMCwgMF0sIFswLCAwLCAtMV0pLFxcbiAgICAgICAgLy8gRmFjaW5nIC1YXFxuICAgICAgICBtYWtlUGxhbmUobWF0ZXJpYWwsIFszLCAwLCAwXSwgWzAsIDAsIDFdLCBbMCwgMSwgMF0pLFxcbiAgICAgICAgLy8gRmFjaW5nIC1aXFxuICAgICAgICBtYWtlUGxhbmUobWF0ZXJpYWwsIFswLCAwLCAzXSwgWy0xLCAwLCAwXSwgWzAsIDEsIDBdKSxcXG4gICAgXVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIHNoYWRvdyxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMiwgMC40LCAwLjgsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcImJhY2tcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyTWVzaGVzKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgICAgIG1lc2hlczogW3N1emFubmUsIC4uLnBsYW5lc10sXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIF0sXFxuICAgICAgICB9KSxcXG4gICAgICAgICh0aW1lKSA9PiB7XFxuICAgICAgICAgICAgY29uc3QgeSA9IE1hdGguYWJzKE1hdGguc2luKHRpbWUpKSAqIDIgLSAxLjVcXG4gICAgICAgICAgICBzdXphbm5lLnRyYW5zZm8uc2V0UG9zaXRpb24oLTAuMzEsIHksIC0wLjMxKVxcbiAgICAgICAgfSxcXG4gICAgKVxcbn1cIixcIm1ha2VQbGFuZSgpXCI6XCJjb25zdCBTSVpFID0gNlxcblxcbi8qKlxcbiAqIFRoZSBub3JtYWwgb2YgYSBwbGFuZSBpcyBgdmVjWCBeIHZlY1lgLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VQbGFuZShcXG4gICAgbWF0ZXJpYWw6IFRnZE1hdGVyaWFsU2hhZG93LFxcbiAgICBwb3NpdGlvbjogQXJyYXlOdW1iZXIzLFxcbiAgICB2ZWNYOiBBcnJheU51bWJlcjMsXFxuICAgIHZlY1k6IEFycmF5TnVtYmVyMyxcXG4pOiBUZ2RNZXNoIHtcXG4gICAgcmV0dXJuIHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiBTSVpFLCBzaXplWTogU0laRSwgdmVjWCwgdmVjWSB9KSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbiB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcbiAgICB0eXBlIEFycmF5TnVtYmVyMyxcXG4gICAgVGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxcbiAgICB0eXBlIFRnZENvbnRleHQsXFxuICAgIFRnZEdlb21ldHJ5UGxhbmUsXFxuICAgIFRnZExpZ2h0LFxcbiAgICBUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuICAgIFRnZE1hdGVyaWFsU2hhZG93LFxcbiAgICB0eXBlIFRnZE1lc2gsXFxuICAgIFRnZFBhaW50ZXJDbGVhcixcXG4gICAgVGdkUGFpbnRlck1lc2hlcyxcXG4gICAgVGdkUGFpbnRlclNoYWRvdyxcXG4gICAgVGdkUGFpbnRlclN0YXRlLFxcbiAgICBUZ2RUZXh0dXJlMkQsXFxuICAgIFRnZFRyYW5zZm8sXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQgeyBWaWV3T3B0aW9ucywgVmlld1BhbmVsLCBWaWV3U3dpdGNoIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuaW1wb3J0IFN1emFubmVVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9zdXphbm5lLmdsYlxcXCJcXG5pbXBvcnQgVVZHcmlkVVJMIGZyb20gXFxcIkAvYXNzZXRzL2ltYWdlL3doYWxlLTEwMjQud2VicFxcXCJcXG5cXG50eXBlIFNoYWRlciA9IFxcXCJtdWx0aXBseVxcXCIgfCBcXFwiY29sb3JcXFwiIHwgXFxcImFkZFxcXCIgfCBcXFwiaGFsZnRvbmVcXFwiXFxuXFxuLyoqIEV2ZXJ5dGhpbmcgdGhhdCBkb2VzIG5vdCBkZXBlbmQgb24gYHNoYWRlcmAuICovXFxuaW50ZXJmYWNlIFNjZW5lIHtcXG4gICAgbGlnaHQ6IFRnZENhbWVyYU9ydGhvZ3JhcGhpY1xcbiAgICBkaWZmdXNlTGlnaHQ6IFRnZExpZ2h0XFxuICAgIHN1emFubmU6IFRnZE1lc2hcXG4gICAgdGV4dHVyZTogVGdkVGV4dHVyZTJEXFxufVxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIHJlZlNjZW5lOiB7IGN1cnJlbnQ6IFNjZW5lIHwgbnVsbCB9KSB7XFxuICAgIC8vIFRoZSBsaWdodCBsb29rcyBhdCAoMCwwLDApIGZyb20gdGhlIG9wcG9zaXRlIHNpZGUgb2YgdGhlIGNvcm5lcixcXG4gICAgLy8gc28gdGhlIHNoYWRvdyBvZiBTdXphbm5lIGZhbGxzIG9uIHRoZSB0aHJlZSBwbGFuZXMuXFxuICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbjogWy00LjUsIDYsIC02XSB9KSxcXG4gICAgICAgIC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxcbiAgICAgICAgc3BhY2VIZWlnaHQ6IDUsXFxuICAgICAgICBuZWFyOiAwLjEsXFxuICAgICAgICBmYXI6IDMwLFxcbiAgICB9KVxcbiAgICBsaWdodC50cmFuc2ZvLmxvb2tBdChbMCwgMCwgMF0pXFxuICAgIC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG4gICAgbGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuICAgIGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG4gICAgLy8gVGhlIGRpZmZ1c2UgbWF0ZXJpYWxzIGFyZSBsaXQgZnJvbSB0aGUgc2FtZSBkaXJlY3Rpb24uXFxuICAgIC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxcbiAgICBjb25zdCBbbHgsIGx5LCBsel0gPSBsaWdodC50cmFuc2ZvLmF4aXNaXFxuICAgIGNvbnN0IGRpZmZ1c2VMaWdodCA9IG5ldyBUZ2RMaWdodCh7IGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pXFxuICAgIGNvbnN0IHN1emFubmU6IFRnZE1lc2ggPSB7XFxuICAgICAgICBnZW9tZXRyeTogYXNzZXRzLmdsYi5zdXphbm5lLm1ha2VHZW9tZXRyeSgpLFxcbiAgICAgICAgbWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcbiAgICAgICAgICAgIGNvbG9yOiBcXFwiI2U5OVxcXCIsXFxuICAgICAgICAgICAgbGlnaHQ6IGRpZmZ1c2VMaWdodCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgLy8gU2xpZ2h0bHkgbW92ZWQgdG93YXJkIHRoZSBjYW1lcmEuXFxuICAgICAgICB0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbLTAuMzEsIDAuMjUsIC0wLjMxXSwgc2NhbGU6IFsxLjUsIDEuNSwgMS41XSB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG4gICAgLy8gU2hhcmVkIGJldHdlZW4gYWxsIHRoZSBzaGFkZXJzLCBzbyB3ZSBsb2FkIGl0IG9ubHkgb25jZS5cXG4gICAgY29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UuZ3JpZClcXG4gICAgY29uc3Qgc2NlbmU6IFNjZW5lID0geyBsaWdodCwgZGlmZnVzZUxpZ2h0LCBzdXphbm5lLCB0ZXh0dXJlIH1cXG4gICAgcmVmU2NlbmUuY3VycmVudCA9IHNjZW5lXFxuICAgIGFkZFBhaW50ZXJzKGNvbnRleHQsIFxcXCJtdWx0aXBseVxcXCIsIGZhbHNlLCBzY2VuZSlcXG4gICAgLy8gTG9vayBpbnRvIHRoZSBjb3JuZXIgZm9ybWVkIGJ5IHRoZSB0aHJlZSBwbGFuZXMsXFxuICAgIC8vIGEgYml0IGZyb20gdGhlIHJpZ2h0IHRvIHNlZSB0aGUgc2hhZG93IGJlaGluZCBTdXphbm5lLlxcbiAgICBjb25zdCBbY3gsIGN5LCBjel0gPSBbLTEuNCwgMC44LCAtMC41XVxcbiAgICBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogW2N4LCBjeSwgY3pdIH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXFxuICAgIGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNywgNylcXG4gICAgLy8gU3V6YW5uZSBmYWNlcyArWiwgYW5kIGBsb29rQXQoKWAgbWFrZXMgLVogcG9pbnQgdG8gdGhlIHRhcmdldCxcXG4gICAgLy8gc28gd2UgbG9vayBhd2F5IGZyb20gdGhlIGNhbWVyYSB0byBtYWtlIGhlciBmYWNlIGl0LlxcbiAgICBjb25zdCBbc3gsIHN5LCBzel0gPSBzdXphbm5lLnRyYW5zZm8ucG9zaXRpb25cXG4gICAgc3V6YW5uZS50cmFuc2ZvLmxvb2tBdChbc3ggLSBjeCwgc3kgLSBjeSwgc3ogLSBjel0pXFxuICAgIGNvbnRleHQucGxheSgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuICAgIGNvbnN0IHJlZkNvbnRleHQgPSBSZWFjdC51c2VSZWY8VGdkQ29udGV4dCB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IHJlZlNjZW5lID0gUmVhY3QudXNlUmVmPFNjZW5lIHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgW3NoYWRlciwgc2V0U2hhZGVyXSA9IFJlYWN0LnVzZVN0YXRlPFNoYWRlcj4oXFxcIm11bHRpcGx5XFxcIilcXG4gICAgY29uc3QgW2ludmVydGVkLCBzZXRJbnZlcnRlZF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcXG4gICAgY29uc3QgaGFuZGxlU2hhZGVyQ2hhbmdlID0gKHZhbHVlOiBTaGFkZXIpID0+IHtcXG4gICAgICAgIHNldFNoYWRlcih2YWx1ZSlcXG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSByZWZDb250ZXh0LmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IHNjZW5lID0gcmVmU2NlbmUuY3VycmVudFxcbiAgICAgICAgaWYgKCFjb250ZXh0IHx8ICFzY2VuZSkgcmV0dXJuXFxuXFxuICAgICAgICBhZGRQYWludGVycyhjb250ZXh0LCB2YWx1ZSwgaW52ZXJ0ZWQsIHNjZW5lKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgY29uc3QgaGFuZGxlSW52ZXJ0ZWRDaGFuZ2UgPSAodmFsdWU6IGJvb2xlYW4pID0+IHtcXG4gICAgICAgIHNldEludmVydGVkKHZhbHVlKVxcbiAgICAgICAgY29uc3QgY29udGV4dCA9IHJlZkNvbnRleHQuY3VycmVudFxcbiAgICAgICAgY29uc3Qgc2NlbmUgPSByZWZTY2VuZS5jdXJyZW50XFxuICAgICAgICBpZiAoIWNvbnRleHQgfHwgIXNjZW5lKSByZXR1cm5cXG5cXG4gICAgICAgIGFkZFBhaW50ZXJzKGNvbnRleHQsIHNoYWRlciwgdmFsdWUsIHNjZW5lKVxcbiAgICAgICAgY29udGV4dC5wYWludCgpXFxuICAgIH1cXG4gICAgcmV0dXJuIChcXG4gICAgICAgIDxWaWV3XFxuICAgICAgICAgICAgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuICAgICAgICAgICAgICAgIHJlZkNvbnRleHQuY3VycmVudCA9IGNvbnRleHRcXG4gICAgICAgICAgICAgICAgaW5pdChjb250ZXh0LCBhc3NldHMsIHJlZlNjZW5lKVxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgYXNzZXRzPXt7XFxuICAgICAgICAgICAgICAgIGdsYjogeyBzdXphbm5lOiBTdXphbm5lVVJMIH0sXFxuICAgICAgICAgICAgICAgIGltYWdlOiB7IGdyaWQ6IFVWR3JpZFVSTCB9LFxcbiAgICAgICAgICAgIH19XFxuICAgICAgICAgICAgY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX1cXG4gICAgICAgICAgICBnaXptbz5cXG4gICAgICAgICAgICA8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGp1c3RpZnlDb250ZW50PVxcXCJzcGFjZS1hcm91bmRcXFwiIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCIgZmxleFdyYXA9XFxcIndyYXBcXFwiPlxcbiAgICAgICAgICAgICAgICA8Vmlld09wdGlvbnMgdmFsdWU9e3NoYWRlcn0gb25DaGFuZ2U9e2hhbmRsZVNoYWRlckNoYW5nZX0+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwibXVsdGlwbHlcXFwiPm11bHRpcGx5PC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiY29sb3JcXFwiPmNvbG9yPC9kaXY+XFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiYWRkXFxcIj5hZGQ8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJoYWxmdG9uZVxcXCI+aGFsZnRvbmU8L2Rpdj5cXG4gICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PVxcXCJkaXNjYXJkXFxcIj5kaXNjYXJkPC9kaXY+XFxuICAgICAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgICAgIDxWaWV3U3dpdGNoIHZhbHVlPXtpbnZlcnRlZH0gb25DaGFuZ2U9e2hhbmRsZUludmVydGVkQ2hhbmdlfT5cXG4gICAgICAgICAgICAgICAgICAgIEludmVydGVkXFxuICAgICAgICAgICAgICAgIDwvVmlld1N3aXRjaD5cXG4gICAgICAgICAgICA8L1ZpZXdQYW5lbD5cXG4gICAgICAgIDwvVmlldz5cXG4gICAgKVxcbn1cXG5cXG4vKipcXG4gKiBDbGVhciB0aGUgY29udGV4dCBhbmQgcmVjcmVhdGUgdGhlIHBhaW50ZXJzIHRoYXQgZGVwZW5kIG9uIGBzaGFkZXJgLlxcbiAqL1xcbmZ1bmN0aW9uIGFkZFBhaW50ZXJzKFxcbiAgICBjb250ZXh0OiBUZ2RDb250ZXh0LFxcbiAgICBzaGFkZXI6IFNoYWRlcixcXG4gICAgaW52ZXJ0ZWQ6IGJvb2xlYW4sXFxuICAgIHsgbGlnaHQsIGRpZmZ1c2VMaWdodCwgc3V6YW5uZSwgdGV4dHVyZSB9OiBTY2VuZSxcXG4pIHtcXG4gICAgY29udGV4dC5yZW1vdmVBbGwoKVxcbiAgICAvLyBPbmx5IFN1emFubmUgY2FzdHMgYSBzaGFkb3cuXFxuICAgIGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcXG4gICAgICAgIGNhbWVyYTogbGlnaHQsXFxuICAgICAgICBtZXNoZXM6IFtzdXphbm5lXSxcXG4gICAgICAgIHJlc29sdXRpb246IDEwMjQsXFxuICAgIH0pXFxuICAgIC8vIE9ubHkgdGhlIHBsYW5lcyBjYXRjaCB0aGUgc2hhZG93LlxcbiAgICBjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbFNoYWRvdyh7XFxuICAgICAgICBjYW1lcmE6IGxpZ2h0LFxcbiAgICAgICAgdGV4dHVyZTogc2hhZG93LnRleHR1cmUsXFxuICAgICAgICBtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuICAgICAgICAgICAgY29sb3I6IHRleHR1cmUsXFxuICAgICAgICAgICAgbGlnaHQ6IGRpZmZ1c2VMaWdodCxcXG4gICAgICAgIH0pLFxcbiAgICAgICAgc2hhZGVyLFxcbiAgICAgICAgaW52ZXJ0ZWQsXFxuICAgIH0pXFxuICAgIGNvbnN0IHBsYW5lcyA9IFtcXG4gICAgICAgIC8vIEZhY2luZyArWVxcbiAgICAgICAgbWFrZVBsYW5lKG1hdGVyaWFsLCBbMCwgLTMsIDBdLCBbMSwgMCwgMF0sIFswLCAwLCAtMV0pLFxcbiAgICAgICAgLy8gRmFjaW5nIC1YXFxuICAgICAgICBtYWtlUGxhbmUobWF0ZXJpYWwsIFszLCAwLCAwXSwgWzAsIDAsIDFdLCBbMCwgMSwgMF0pLFxcbiAgICAgICAgLy8gRmFjaW5nIC1aXFxuICAgICAgICBtYWtlUGxhbmUobWF0ZXJpYWwsIFswLCAwLCAzXSwgWy0xLCAwLCAwXSwgWzAsIDEsIDBdKSxcXG4gICAgXVxcbiAgICBjb250ZXh0LmFkZChcXG4gICAgICAgIHNoYWRvdyxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMiwgMC40LCAwLjgsIDFdLCBkZXB0aDogMSB9KSxcXG4gICAgICAgIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcbiAgICAgICAgICAgIGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuICAgICAgICAgICAgY3VsbDogXFxcImJhY2tcXFwiLFxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXFxuICAgICAgICAgICAgICAgIG5ldyBUZ2RQYWludGVyTWVzaGVzKGNvbnRleHQsIHtcXG4gICAgICAgICAgICAgICAgICAgIG1lc2hlczogW3N1emFubmUsIC4uLnBsYW5lc10sXFxuICAgICAgICAgICAgICAgIH0pLFxcbiAgICAgICAgICAgIF0sXFxuICAgICAgICB9KSxcXG4gICAgICAgICh0aW1lKSA9PiB7XFxuICAgICAgICAgICAgY29uc3QgeSA9IE1hdGguYWJzKE1hdGguc2luKHRpbWUpKSAqIDIgLSAxLjVcXG4gICAgICAgICAgICBzdXphbm5lLnRyYW5zZm8uc2V0UG9zaXRpb24oLTAuMzEsIHksIC0wLjMxKVxcbiAgICAgICAgfSxcXG4gICAgKVxcbn1cXG5cXG5jb25zdCBTSVpFID0gNlxcblxcbi8qKlxcbiAqIFRoZSBub3JtYWwgb2YgYSBwbGFuZSBpcyBgdmVjWCBeIHZlY1lgLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VQbGFuZShcXG4gICAgbWF0ZXJpYWw6IFRnZE1hdGVyaWFsU2hhZG93LFxcbiAgICBwb3NpdGlvbjogQXJyYXlOdW1iZXIzLFxcbiAgICB2ZWNYOiBBcnJheU51bWJlcjMsXFxuICAgIHZlY1k6IEFycmF5TnVtYmVyMyxcXG4pOiBUZ2RNZXNoIHtcXG4gICAgcmV0dXJuIHtcXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7IHNpemVYOiBTSVpFLCBzaXplWTogU0laRSwgdmVjWCwgdmVjWSB9KSxcXG4gICAgICAgIG1hdGVyaWFsLFxcbiAgICAgICAgdHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbiB9KSxcXG4gICAgICAgIHZpc2libGU6IHRydWUsXFxuICAgIH1cXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJUZ2RDYW1lcmFPcnRob2dyYXBoaWMiLCJUZ2RHZW9tZXRyeVBsYW5lIiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RNYXRlcmlhbFNoYWRvdyIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoZXMiLCJUZ2RQYWludGVyU2hhZG93IiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVHJhbnNmbyIsIlZpZXdPcHRpb25zIiwiVmlld1BhbmVsIiwiVmlld1N3aXRjaCIsIlJlYWN0IiwiVmlldyIsIlN1emFubmVVUkwiLCJVVkdyaWRVUkwiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsInJlZlNjZW5lIiwibGlnaHQiLCJfbGlnaHRfdHJhbnNmb19heGlzWiIsImx4IiwibHkiLCJseiIsImRpZmZ1c2VMaWdodCIsInN1emFubmUiLCJ0ZXh0dXJlIiwic2NlbmUiLCJhZGRQYWludGVycyIsIl9yZWYiLCJjeCIsImN5IiwiY3oiLCJfc3V6YW5uZV90cmFuc2ZvX3Bvc2l0aW9uIiwic3giLCJzeSIsInN6IiwiRGVtbyIsInJlZkNvbnRleHQiLCJfUmVhY3RfdXNlU3RhdGUiLCJzaGFkZXIiLCJzZXRTaGFkZXIiLCJfUmVhY3RfdXNlU3RhdGUxIiwiaW52ZXJ0ZWQiLCJzZXRJbnZlcnRlZCIsImhhbmRsZVNoYWRlckNoYW5nZSIsInZhbHVlIiwiaGFuZGxlSW52ZXJ0ZWRDaGFuZ2UiLCJvblJlYWR5IiwicGFyYW0iLCJzaGFkb3ciLCJtYXRlcmlhbCIsInBsYW5lcyIsIm1ha2VQbGFuZSIsInRpbWUiLCJ5IiwiTWF0aCIsIlNJWkUiLCJwb3NpdGlvbiIsInZlY1giLCJ2ZWNZIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNjM0k7QUFDMkM7QUFDekM7QUFDZ0M7QUFFUDtBQUNJO0FBWXRELFNBQVNrQixLQUFLQyxPQUFtQixFQUFFQyxNQUFjLEVBQUVDLFFBQW1DO0lBQ2xGLDRCQUE0QjtJQUM1QixtRUFBbUU7SUFDbkUsc0RBQXNEO0lBQ3RELElBQU1DLFFBQVEsSUFBSXRCLHFEQUFxQkEsQ0FBQztRQUNwQyxTQUFTLElBQUlVLDBDQUFVQSxDQUFDO1lBQUUsVUFBVTtZQUFHLFVBQVU7Z0JBQUMsQ0FBQztnQkFBSztnQkFBRyxDQUFDO2FBQUU7UUFBQztRQUMvRCwwQ0FBMEM7UUFDMUMsYUFBYTtRQUNiLE1BQU07UUFDTixLQUFLO0lBQ1Q7SUFDQVksTUFBTSxPQUFPLENBQUMsTUFBTSxDQUFDO1FBQUM7UUFBRztRQUFHO0tBQUU7SUFDOUIseUJBQXlCO0lBQ3pCQSxNQUFNLFdBQVcsR0FBRztJQUNwQkEsTUFBTSxZQUFZLEdBQUc7SUFDckIseURBQXlEO0lBQ3pELDZDQUE2QztJQUM3QyxJQUFxQkMsd0NBQUFBLE1BQU0sT0FBTyxDQUFDLEtBQUssTUFBakNDLEtBQWNELHlCQUFWRSxLQUFVRix5QkFBTkcsS0FBTUg7SUFDckIsSUFBTUksZUFBZSxJQUFJekIsd0NBQVFBLENBQUM7UUFBRSxXQUFXO1lBQUMsQ0FBQ3NCO1lBQUksQ0FBQ0M7WUFBSSxDQUFDQztTQUFHO0lBQUM7SUFDL0QsSUFBTUUsVUFBbUI7UUFDckIsVUFBVVIsT0FBTyxHQUFHLENBQUMsT0FBTyxDQUFDLFlBQVk7UUFDekMsVUFBVSxJQUFJakIsa0RBQWtCQSxDQUFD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