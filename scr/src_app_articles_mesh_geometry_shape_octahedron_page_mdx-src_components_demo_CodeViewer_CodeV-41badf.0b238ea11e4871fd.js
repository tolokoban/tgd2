"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_octahedron_page_mdx-src_components_demo_CodeViewer_CodeV-41badf"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
54930(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(62208);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext) {\n\tconst solid: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryOctahedron({ scale: [1, 1.2, 1] }),\n\t\ttransfo: new TgdTransfo({ position: [0, 1.5, 0] }),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: [0.3, 0.8, 0.4, 1] }),\n\t}\n\t// The floor receives the shadow of the solid.\n\tconst floor: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryPlane({\n\t\t\tsizeX: 20,\n\t\t\tsizeY: 20,\n\t\t\tvecX: [1, 0, 0],\n\t\t\tvecY: [0, 0, -1],\n\t\t}),\n\t\ttransfo: new TgdTransfo(),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: BACKGROUND }),\n\t}\n\tconst meshes = [solid, floor]\n\tconst deferred = new TgdPainterDeferredShading(context, { meshes })\n\tconst target: ArrayNumber3 = [0, 1, 0]\n\tconst shadow = new TgdPainterShadow(context, {\n\t\tcamera: makeShadowCamera(target),\n\t\tmeshes,\n\t\tresolution: 2048,\n\t})\n\t// The light camera looks toward its -Z axis.\n\tconst [lx, ly, lz] = shadow.camera.transfo.axisZ\n\tconst filter = new TgdFilterDeferredShading(context, {\n\t\ttextureNormals: deferred.textureNormals,\n\t\ttextureDepth: deferred.textureDepth,\n\t\ttextureMetallicRoughnessSpecularBakedAO:\n\t\t\tdeferred.textureMetallicRoughnessSpecularBakedAO,\n\t\tskyboxTexture: \"#ccc\",\n\t\tlight: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),\n\t\tshadow: { camera: shadow.camera, texture: shadow.texture },\n\t\t// Light ridges and dark valleys reveal the edges of the faces.\n\t\tcavity: { ridge: 1, valley: 1 },\n\t})\n\tcontext.camera.near = 0.1\n\tcontext.camera.far = 100\n\tcontext.camera.transfo.setPosition(...target)\n\tcontext.camera.transfo.orientation = new TgdTransfo({\n\t\tposition: [0, 2, 6],\n\t}).lookAt([0, 0, 0]).orientation\n\tcontext.camera.fitSpaceAtTarget(4, 4)\n\tcontext.add(\n\t\tshadow,\n\t\tdeferred,\n\t\tnew TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"off\",\n\t\t\tcull: \"off\",\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\t\ttexture: deferred.textureAlbedo,\n\t\t\t\t\tfilters: [filter],\n\t\t\t\t\tflipY: true,\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t\t(_time, delta) => {\n\t\t\tsolid.transfo.orbitAroundY(delta * 0.5)\n\t\t\tsolid.transfo.orbitAroundX(delta * 0.3)\n\t\t},\n\t)\n\tcontext.play()\n}",
    "makeShadowCamera()": "/**\n * The light is at the top left of the solid, in front of it,\n * and looks at `target`.\n */\nfunction makeShadowCamera(target: ArrayNumber3) {\n\tconst position = new TgdVec3(-4, 6, 3)\n\tconst distance = new TgdVec3(position).subtract(new TgdVec3(target)).size\n\tconst light = new TgdCameraOrthographic({\n\t\ttransfo: new TgdTransfo({ distance: 0, position }),\n\t\t// Half of the height of the visible area.\n\t\tspaceHeight: 3,\n\t\tnear: Math.max(0.1, distance - 4),\n\t\tfar: distance + 8,\n\t})\n\tlight.transfo.lookAt(target)\n\t// Square shadow texture.\n\tlight.screenWidth = 1\n\tlight.screenHeight = 1\n\treturn light\n}"
};
var FULL = "import {\n\ttype ArrayNumber3,\n\ttype ArrayNumber4,\n\tTgdCameraOrthographic,\n\ttype TgdContext,\n\tTgdFilterDeferredShading,\n\tTgdGeometryOctahedron,\n\tTgdGeometryPlane,\n\tTgdLight,\n\tTgdMaterialFlat,\n\ttype TgdMeshWithTextures,\n\tTgdPainterClear,\n\tTgdPainterDeferredShading,\n\tTgdPainterFilter,\n\tTgdPainterShadow,\n\tTgdPainterState,\n\tTgdTransfo,\n\tTgdVec3,\n} from \"@tolokoban/tgd\"\n\nimport View from \"@/components/demo/Tgd\"\n\nconst BACKGROUND: ArrayNumber4 = [0.68, 0.85, 1, 1]\n\nfunction init(context: TgdContext) {\n\tconst solid: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryOctahedron({ scale: [1, 1.2, 1] }),\n\t\ttransfo: new TgdTransfo({ position: [0, 1.5, 0] }),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: [0.3, 0.8, 0.4, 1] }),\n\t}\n\t// The floor receives the shadow of the solid.\n\tconst floor: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryPlane({\n\t\t\tsizeX: 20,\n\t\t\tsizeY: 20,\n\t\t\tvecX: [1, 0, 0],\n\t\t\tvecY: [0, 0, -1],\n\t\t}),\n\t\ttransfo: new TgdTransfo(),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: BACKGROUND }),\n\t}\n\tconst meshes = [solid, floor]\n\tconst deferred = new TgdPainterDeferredShading(context, { meshes })\n\tconst target: ArrayNumber3 = [0, 1, 0]\n\tconst shadow = new TgdPainterShadow(context, {\n\t\tcamera: makeShadowCamera(target),\n\t\tmeshes,\n\t\tresolution: 2048,\n\t})\n\t// The light camera looks toward its -Z axis.\n\tconst [lx, ly, lz] = shadow.camera.transfo.axisZ\n\tconst filter = new TgdFilterDeferredShading(context, {\n\t\ttextureNormals: deferred.textureNormals,\n\t\ttextureDepth: deferred.textureDepth,\n\t\ttextureMetallicRoughnessSpecularBakedAO:\n\t\t\tdeferred.textureMetallicRoughnessSpecularBakedAO,\n\t\tskyboxTexture: \"#ccc\",\n\t\tlight: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),\n\t\tshadow: { camera: shadow.camera, texture: shadow.texture },\n\t\t// Light ridges and dark valleys reveal the edges of the faces.\n\t\tcavity: { ridge: 1, valley: 1 },\n\t})\n\tcontext.camera.near = 0.1\n\tcontext.camera.far = 100\n\tcontext.camera.transfo.setPosition(...target)\n\tcontext.camera.transfo.orientation = new TgdTransfo({\n\t\tposition: [0, 2, 6],\n\t}).lookAt([0, 0, 0]).orientation\n\tcontext.camera.fitSpaceAtTarget(4, 4)\n\tcontext.add(\n\t\tshadow,\n\t\tdeferred,\n\t\tnew TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"off\",\n\t\t\tcull: \"off\",\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\t\ttexture: deferred.textureAlbedo,\n\t\t\t\t\tfilters: [filter],\n\t\t\t\t\tflipY: true,\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t\t(_time, delta) => {\n\t\t\tsolid.transfo.orbitAroundY(delta * 0.5)\n\t\t\tsolid.transfo.orbitAroundX(delta * 0.3)\n\t\t},\n\t)\n\tcontext.play()\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} controller={{ inertiaOrbit: 1000 }} />\n}\n\n/**\n * The light is at the top left of the solid, in front of it,\n * and looks at `target`.\n */\nfunction makeShadowCamera(target: ArrayNumber3) {\n\tconst position = new TgdVec3(-4, 6, 3)\n\tconst distance = new TgdVec3(position).subtract(new TgdVec3(target)).size\n\tconst light = new TgdCameraOrthographic({\n\t\ttransfo: new TgdTransfo({ distance: 0, position }),\n\t\t// Half of the height of the visible area.\n\t\tspaceHeight: 3,\n\t\tnear: Math.max(0.1, distance - 4),\n\t\tfar: distance + 8,\n\t})\n\tlight.transfo.lookAt(target)\n\t// Square shadow texture.\n\tlight.screenWidth = 1\n\tlight.screenHeight = 1\n\treturn light\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
62208(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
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



var BACKGROUND = [
    0.68,
    0.85,
    1,
    1
];
// #begin
function init(context) {
    var _context_camera_transfo;
    var solid = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryOctahedron({
            scale: [
                1,
                1.2,
                1
            ]
        }),
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            position: [
                0,
                1.5,
                0
            ]
        }),
        visible: true,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
            color: [
                0.3,
                0.8,
                0.4,
                1
            ]
        })
    };
    // The floor receives the shadow of the solid.
    var floor = {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryPlane({
            sizeX: 20,
            sizeY: 20,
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
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFlat({
            color: BACKGROUND
        })
    };
    var meshes = [
        solid,
        floor
    ];
    var deferred = new _tolokoban_tgd__rspack_import_1.TgdPainterDeferredShading(context, {
        meshes: meshes
    });
    var target = [
        0,
        1,
        0
    ];
    var shadow = new _tolokoban_tgd__rspack_import_1.TgdPainterShadow(context, {
        camera: makeShadowCamera(target),
        meshes: meshes,
        resolution: 2048
    });
    // The light camera looks toward its -Z axis.
    var _shadow_camera_transfo_axisZ = _sliced_to_array(shadow.camera.transfo.axisZ, 3), lx = _shadow_camera_transfo_axisZ[0], ly = _shadow_camera_transfo_axisZ[1], lz = _shadow_camera_transfo_axisZ[2];
    var filter = new _tolokoban_tgd__rspack_import_1.TgdFilterDeferredShading(context, {
        textureNormals: deferred.textureNormals,
        textureDepth: deferred.textureDepth,
        textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
        skyboxTexture: "#ccc",
        light: new _tolokoban_tgd__rspack_import_1.TgdLight({
            color: [
                1,
                1,
                1,
                1
            ],
            direction: [
                -lx,
                -ly,
                -lz
            ]
        }),
        shadow: {
            camera: shadow.camera,
            texture: shadow.texture
        },
        // Light ridges and dark valleys reveal the edges of the faces.
        cavity: {
            ridge: 1,
            valley: 1
        }
    });
    context.camera.near = 0.1;
    context.camera.far = 100;
    (_context_camera_transfo = context.camera.transfo).setPosition.apply(_context_camera_transfo, _to_consumable_array(target));
    context.camera.transfo.orientation = new _tolokoban_tgd__rspack_import_1.TgdTransfo({
        position: [
            0,
            2,
            6
        ]
    }).lookAt([
        0,
        0,
        0
    ]).orientation;
    context.camera.fitSpaceAtTarget(4, 4);
    context.add(shadow, deferred, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: BACKGROUND,
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "off",
        cull: "off",
        blend: "alpha",
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: deferred.textureAlbedo,
                filters: [
                    filter
                ],
                flipY: true
            })
        ]
    }), function(_time, delta) {
        solid.transfo.orbitAroundY(delta * 0.5);
        solid.transfo.orbitAroundX(delta * 0.3);
    });
    context.play();
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        controller: {
            inertiaOrbit: 1000
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/_/main.demo/main.demo.tsx",
        lineNumber: 99,
        columnNumber: 9
    }, this);
}
// #begin makeShadowCamera()
/**
 * The light is at the top left of the solid, in front of it,
 * and looks at `target`.
 */ function makeShadowCamera(target) {
    var position = new _tolokoban_tgd__rspack_import_1.TgdVec3(-4, 6, 3);
    var distance = new _tolokoban_tgd__rspack_import_1.TgdVec3(position).subtract(new _tolokoban_tgd__rspack_import_1.TgdVec3(target)).size;
    var light = new _tolokoban_tgd__rspack_import_1.TgdCameraOrthographic({
        transfo: new _tolokoban_tgd__rspack_import_1.TgdTransfo({
            distance: 0,
            position: position
        }),
        // Half of the height of the visible area.
        spaceHeight: 3,
        near: Math.max(0.1, distance - 4),
        far: distance + 8
    });
    light.transfo.lookAt(target);
    // Square shadow texture.
    light.screenWidth = 1;
    light.screenHeight = 1;
    return light;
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
11495(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(54930);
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
        p: "p",
        pre: "pre",
        span: "span"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "TgdGeometryOctahedron"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "A regular octahedron, one of the five ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://en.wikipedia.org/wiki/Platonic_solid",
                        children: "Platonic solids"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                        lineNumber: 7,
                        columnNumber: 39
                    }, this),
                    ":\n8 faces (triangles), 6 vertices and 12 edges.\nIts vertices are on the X, Y and Z axes."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdGeometryOctahedron"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        "({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Optional, default to 1."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// A number scales uniformly, an array or a TgdVec3 scales each axis."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "scale"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        ": [",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        "],\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Optional, default to [0, 0, 0]."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "center"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        ": [",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
                        }, this),
                        "],\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                    lineNumber: 11,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Before scaling, all the vertices lie on a sphere of radius 1.\nEvery face has its own vertices, so the shading is flat.\nThe normals stay perpendicular to the faces, even with a non-uniform scale.\nThe geometry has ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "POSITION"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 18
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "NORMAL"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 30
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TEXCOORD_0"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 43
                    }, this),
                    " attributes:\neach face is mapped on a regular polygon inscribed in the circle of center (0.5, 0.5) and radius 0.5."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The demo uses the deferred shading with the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "cavity"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                        lineNumber: 27,
                        columnNumber: 45
                    }, this),
                    " effect,\nand a floor that receives the shadow of the solid."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/octahedron/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9vY3RhaGVkcm9uX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVi00MWJhZGYuMGIyMzhlYTExZTQ4NzFmZC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9vY3RhaGVkcm9uL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9vY3RhaGVkcm9uL18vbWFpbi5kZW1vL21haW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvb2N0YWhlZHJvbi9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcImZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IHNvbGlkOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlPY3RhaGVkcm9uKHsgc2NhbGU6IFsxLCAxLjIsIDFdIH0pLFxcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAxLjUsIDBdIH0pLFxcblxcdFxcdHZpc2libGU6IHRydWUsXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuMywgMC44LCAwLjQsIDFdIH0pLFxcblxcdH1cXG5cXHQvLyBUaGUgZmxvb3IgcmVjZWl2ZXMgdGhlIHNoYWRvdyBvZiB0aGUgc29saWQuXFxuXFx0Y29uc3QgZmxvb3I6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHtcXG5cXHRcXHRcXHRzaXplWDogMjAsXFxuXFx0XFx0XFx0c2l6ZVk6IDIwLFxcblxcdFxcdFxcdHZlY1g6IFsxLCAwLCAwXSxcXG5cXHRcXHRcXHR2ZWNZOiBbMCwgMCwgLTFdLFxcblxcdFxcdH0pLFxcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXFxuXFx0XFx0dmlzaWJsZTogdHJ1ZSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBCQUNLR1JPVU5EIH0pLFxcblxcdH1cXG5cXHRjb25zdCBtZXNoZXMgPSBbc29saWQsIGZsb29yXVxcblxcdGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcXG5cXHRjb25zdCB0YXJnZXQ6IEFycmF5TnVtYmVyMyA9IFswLCAxLCAwXVxcblxcdGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcXG5cXHRcXHRjYW1lcmE6IG1ha2VTaGFkb3dDYW1lcmEodGFyZ2V0KSxcXG5cXHRcXHRtZXNoZXMsXFxuXFx0XFx0cmVzb2x1dGlvbjogMjA0OCxcXG5cXHR9KVxcblxcdC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxcblxcdGNvbnN0IFtseCwgbHksIGx6XSA9IHNoYWRvdy5jYW1lcmEudHJhbnNmby5heGlzWlxcblxcdGNvbnN0IGZpbHRlciA9IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcXG5cXHRcXHR0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG5cXHRcXHR0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86XFxuXFx0XFx0XFx0ZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxcblxcdFxcdHNreWJveFRleHR1cmU6IFxcXCIjY2NjXFxcIixcXG5cXHRcXHRsaWdodDogbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAxLCAxLCAxXSwgZGlyZWN0aW9uOiBbLWx4LCAtbHksIC1sel0gfSksXFxuXFx0XFx0c2hhZG93OiB7IGNhbWVyYTogc2hhZG93LmNhbWVyYSwgdGV4dHVyZTogc2hhZG93LnRleHR1cmUgfSxcXG5cXHRcXHQvLyBMaWdodCByaWRnZXMgYW5kIGRhcmsgdmFsbGV5cyByZXZlYWwgdGhlIGVkZ2VzIG9mIHRoZSBmYWNlcy5cXG5cXHRcXHRjYXZpdHk6IHsgcmlkZ2U6IDEsIHZhbGxleTogMSB9LFxcblxcdH0pXFxuXFx0Y29udGV4dC5jYW1lcmEubmVhciA9IDAuMVxcblxcdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMFxcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oLi4udGFyZ2V0KVxcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb24gPSBuZXcgVGdkVHJhbnNmbyh7XFxuXFx0XFx0cG9zaXRpb246IFswLCAyLCA2XSxcXG5cXHR9KS5sb29rQXQoWzAsIDAsIDBdKS5vcmllbnRhdGlvblxcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgNClcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRzaGFkb3csXFxuXFx0XFx0ZGVmZXJyZWQsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBCQUNLR1JPVU5ELCBkZXB0aDogMSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0YmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0dGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcXG5cXHRcXHRcXHRcXHRcXHRmaWx0ZXJzOiBbZmlsdGVyXSxcXG5cXHRcXHRcXHRcXHRcXHRmbGlwWTogdHJ1ZSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRdLFxcblxcdFxcdH0pLFxcblxcdFxcdChfdGltZSwgZGVsdGEpID0+IHtcXG5cXHRcXHRcXHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuNSlcXG5cXHRcXHRcXHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMylcXG5cXHRcXHR9LFxcblxcdClcXG5cXHRjb250ZXh0LnBsYXkoKVxcbn1cIixcIm1ha2VTaGFkb3dDYW1lcmEoKVwiOlwiLyoqXFxuICogVGhlIGxpZ2h0IGlzIGF0IHRoZSB0b3AgbGVmdCBvZiB0aGUgc29saWQsIGluIGZyb250IG9mIGl0LFxcbiAqIGFuZCBsb29rcyBhdCBgdGFyZ2V0YC5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldDogQXJyYXlOdW1iZXIzKSB7XFxuXFx0Y29uc3QgcG9zaXRpb24gPSBuZXcgVGdkVmVjMygtNCwgNiwgMylcXG5cXHRjb25zdCBkaXN0YW5jZSA9IG5ldyBUZ2RWZWMzKHBvc2l0aW9uKS5zdWJ0cmFjdChuZXcgVGdkVmVjMyh0YXJnZXQpKS5zaXplXFxuXFx0Y29uc3QgbGlnaHQgPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHtcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbiB9KSxcXG5cXHRcXHQvLyBIYWxmIG9mIHRoZSBoZWlnaHQgb2YgdGhlIHZpc2libGUgYXJlYS5cXG5cXHRcXHRzcGFjZUhlaWdodDogMyxcXG5cXHRcXHRuZWFyOiBNYXRoLm1heCgwLjEsIGRpc3RhbmNlIC0gNCksXFxuXFx0XFx0ZmFyOiBkaXN0YW5jZSArIDgsXFxuXFx0fSlcXG5cXHRsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXFxuXFx0Ly8gU3F1YXJlIHNoYWRvdyB0ZXh0dXJlLlxcblxcdGxpZ2h0LnNjcmVlbldpZHRoID0gMVxcblxcdGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG5cXHRyZXR1cm4gbGlnaHRcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXIzLFxcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxcblxcdFRnZEdlb21ldHJ5T2N0YWhlZHJvbixcXG5cXHRUZ2RHZW9tZXRyeVBsYW5lLFxcblxcdFRnZExpZ2h0LFxcblxcdFRnZE1hdGVyaWFsRmxhdCxcXG5cXHR0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXFxuXFx0VGdkUGFpbnRlckZpbHRlcixcXG5cXHRUZ2RQYWludGVyU2hhZG93LFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUcmFuc2ZvLFxcblxcdFRnZFZlYzMsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5cXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuY29uc3QgQkFDS0dST1VORDogQXJyYXlOdW1iZXI0ID0gWzAuNjgsIDAuODUsIDEsIDFdXFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29uc3Qgc29saWQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeU9jdGFoZWRyb24oeyBzY2FsZTogWzEsIDEuMiwgMV0gfSksXFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDEuNSwgMF0gfSksXFxuXFx0XFx0dmlzaWJsZTogdHJ1ZSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMC4zLCAwLjgsIDAuNCwgMV0gfSksXFxuXFx0fVxcblxcdC8vIFRoZSBmbG9vciByZWNlaXZlcyB0aGUgc2hhZG93IG9mIHRoZSBzb2xpZC5cXG5cXHRjb25zdCBmbG9vcjogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoe1xcblxcdFxcdFxcdHNpemVYOiAyMCxcXG5cXHRcXHRcXHRzaXplWTogMjAsXFxuXFx0XFx0XFx0dmVjWDogWzEsIDAsIDBdLFxcblxcdFxcdFxcdHZlY1k6IFswLCAwLCAtMV0sXFxuXFx0XFx0fSksXFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG5cXHRcXHR2aXNpYmxlOiB0cnVlLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IEJBQ0tHUk9VTkQgfSksXFxuXFx0fVxcblxcdGNvbnN0IG1lc2hlcyA9IFtzb2xpZCwgZmxvb3JdXFxuXFx0Y29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxcblxcdGNvbnN0IHRhcmdldDogQXJyYXlOdW1iZXIzID0gWzAsIDEsIDBdXFxuXFx0Y29uc3Qgc2hhZG93ID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xcblxcdFxcdGNhbWVyYTogbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQpLFxcblxcdFxcdG1lc2hlcyxcXG5cXHRcXHRyZXNvbHV0aW9uOiAyMDQ4LFxcblxcdH0pXFxuXFx0Ly8gVGhlIGxpZ2h0IGNhbWVyYSBsb29rcyB0b3dhcmQgaXRzIC1aIGF4aXMuXFxuXFx0Y29uc3QgW2x4LCBseSwgbHpdID0gc2hhZG93LmNhbWVyYS50cmFuc2ZvLmF4aXNaXFxuXFx0Y29uc3QgZmlsdGVyID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcblxcdFxcdHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcblxcdFxcdHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzpcXG5cXHRcXHRcXHRkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuXFx0XFx0c2t5Ym94VGV4dHVyZTogXFxcIiNjY2NcXFwiLFxcblxcdFxcdGxpZ2h0OiBuZXcgVGdkTGlnaHQoeyBjb2xvcjogWzEsIDEsIDEsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KSxcXG5cXHRcXHRzaGFkb3c6IHsgY2FtZXJhOiBzaGFkb3cuY2FtZXJhLCB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSB9LFxcblxcdFxcdC8vIExpZ2h0IHJpZGdlcyBhbmQgZGFyayB2YWxsZXlzIHJldmVhbCB0aGUgZWRnZXMgb2YgdGhlIGZhY2VzLlxcblxcdFxcdGNhdml0eTogeyByaWRnZTogMSwgdmFsbGV5OiAxIH0sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXFxuXFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwXFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbiguLi50YXJnZXQpXFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHtcXG5cXHRcXHRwb3NpdGlvbjogWzAsIDIsIDZdLFxcblxcdH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdHNoYWRvdyxcXG5cXHRcXHRkZWZlcnJlZCxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRibGVuZDogXFxcImFscGhhXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHR0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxcblxcdFxcdFxcdFxcdFxcdGZpbHRlcnM6IFtmaWx0ZXJdLFxcblxcdFxcdFxcdFxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSksXFxuXFx0XFx0KF90aW1lLCBkZWx0YSkgPT4ge1xcblxcdFxcdFxcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRZKGRlbHRhICogMC41KVxcblxcdFxcdFxcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC4zKVxcblxcdFxcdH0sXFxuXFx0KVxcblxcdGNvbnRleHQucGxheSgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19IC8+XFxufVxcblxcbi8qKlxcbiAqIFRoZSBsaWdodCBpcyBhdCB0aGUgdG9wIGxlZnQgb2YgdGhlIHNvbGlkLCBpbiBmcm9udCBvZiBpdCxcXG4gKiBhbmQgbG9va3MgYXQgYHRhcmdldGAuXFxuICovXFxuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQ6IEFycmF5TnVtYmVyMykge1xcblxcdGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzMoLTQsIDYsIDMpXFxuXFx0Y29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QobmV3IFRnZFZlYzModGFyZ2V0KSkuc2l6ZVxcblxcdGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXFxuXFx0XFx0Ly8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuXFx0XFx0c3BhY2VIZWlnaHQ6IDMsXFxuXFx0XFx0bmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDQpLFxcblxcdFxcdGZhcjogZGlzdGFuY2UgKyA4LFxcblxcdH0pXFxuXFx0bGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxcblxcdC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG5cXHRsaWdodC5zY3JlZW5XaWR0aCA9IDFcXG5cXHRsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuXFx0cmV0dXJuIGxpZ2h0XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyMyxcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXG5cdFRnZEdlb21ldHJ5T2N0YWhlZHJvbixcblx0VGdkR2VvbWV0cnlQbGFuZSxcblx0VGdkTGlnaHQsXG5cdFRnZE1hdGVyaWFsRmxhdCxcblx0dHlwZSBUZ2RNZXNoV2l0aFRleHR1cmVzLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXG5cdFRnZFBhaW50ZXJGaWx0ZXIsXG5cdFRnZFBhaW50ZXJTaGFkb3csXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVHJhbnNmbyxcblx0VGdkVmVjMyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcblxuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbmNvbnN0IEJBQ0tHUk9VTkQ6IEFycmF5TnVtYmVyNCA9IFswLjY4LCAwLjg1LCAxLCAxXVxuXG4vLyAjYmVnaW5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuXHRjb25zdCBzb2xpZDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcblx0XHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5T2N0YWhlZHJvbih7IHNjYWxlOiBbMSwgMS4yLCAxXSB9KSxcblx0XHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMS41LCAwXSB9KSxcblx0XHR2aXNpYmxlOiB0cnVlLFxuXHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjMsIDAuOCwgMC40LCAxXSB9KSxcblx0fVxuXHQvLyBUaGUgZmxvb3IgcmVjZWl2ZXMgdGhlIHNoYWRvdyBvZiB0aGUgc29saWQuXG5cdGNvbnN0IGZsb29yOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xuXHRcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7XG5cdFx0XHRzaXplWDogMjAsXG5cdFx0XHRzaXplWTogMjAsXG5cdFx0XHR2ZWNYOiBbMSwgMCwgMF0sXG5cdFx0XHR2ZWNZOiBbMCwgMCwgLTFdLFxuXHRcdH0pLFxuXHRcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXG5cdFx0dmlzaWJsZTogdHJ1ZSxcblx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBCQUNLR1JPVU5EIH0pLFxuXHR9XG5cdGNvbnN0IG1lc2hlcyA9IFtzb2xpZCwgZmxvb3JdXG5cdGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcblx0Y29uc3QgdGFyZ2V0OiBBcnJheU51bWJlcjMgPSBbMCwgMSwgMF1cblx0Y29uc3Qgc2hhZG93ID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xuXHRcdGNhbWVyYTogbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQpLFxuXHRcdG1lc2hlcyxcblx0XHRyZXNvbHV0aW9uOiAyMDQ4LFxuXHR9KVxuXHQvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cblx0Y29uc3QgW2x4LCBseSwgbHpdID0gc2hhZG93LmNhbWVyYS50cmFuc2ZvLmF4aXNaXG5cdGNvbnN0IGZpbHRlciA9IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xuXHRcdHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcblx0XHR0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcblx0XHR0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86XG5cdFx0XHRkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXG5cdFx0c2t5Ym94VGV4dHVyZTogXCIjY2NjXCIsXG5cdFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMSwgMSwgMV0sIGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pLFxuXHRcdHNoYWRvdzogeyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH0sXG5cdFx0Ly8gTGlnaHQgcmlkZ2VzIGFuZCBkYXJrIHZhbGxleXMgcmV2ZWFsIHRoZSBlZGdlcyBvZiB0aGUgZmFjZXMuXG5cdFx0Y2F2aXR5OiB7IHJpZGdlOiAxLCB2YWxsZXk6IDEgfSxcblx0fSlcblx0Y29udGV4dC5jYW1lcmEubmVhciA9IDAuMVxuXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAxMDBcblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbiguLi50YXJnZXQpXG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb24gPSBuZXcgVGdkVHJhbnNmbyh7XG5cdFx0cG9zaXRpb246IFswLCAyLCA2XSxcblx0fSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxuXHRjb250ZXh0LmFkZChcblx0XHRzaGFkb3csXG5cdFx0ZGVmZXJyZWQsXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBCQUNLR1JPVU5ELCBkZXB0aDogMSB9KSxcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiBcIm9mZlwiLFxuXHRcdFx0Y3VsbDogXCJvZmZcIixcblx0XHRcdGJsZW5kOiBcImFscGhhXCIsXG5cdFx0XHRjaGlsZHJlbjogW1xuXHRcdFx0XHRuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XG5cdFx0XHRcdFx0dGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcblx0XHRcdFx0XHRmaWx0ZXJzOiBbZmlsdGVyXSxcblx0XHRcdFx0XHRmbGlwWTogdHJ1ZSxcblx0XHRcdFx0fSksXG5cdFx0XHRdLFxuXHRcdH0pLFxuXHRcdChfdGltZSwgZGVsdGEpID0+IHtcblx0XHRcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRZKGRlbHRhICogMC41KVxuXHRcdFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjMpXG5cdFx0fSxcblx0KVxuXHRjb250ZXh0LnBsYXkoKVxufVxuLy8gI2VuZFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX0gLz5cbn1cblxuLy8gI2JlZ2luIG1ha2VTaGFkb3dDYW1lcmEoKVxuLyoqXG4gKiBUaGUgbGlnaHQgaXMgYXQgdGhlIHRvcCBsZWZ0IG9mIHRoZSBzb2xpZCwgaW4gZnJvbnQgb2YgaXQsXG4gKiBhbmQgbG9va3MgYXQgYHRhcmdldGAuXG4gKi9cbmZ1bmN0aW9uIG1ha2VTaGFkb3dDYW1lcmEodGFyZ2V0OiBBcnJheU51bWJlcjMpIHtcblx0Y29uc3QgcG9zaXRpb24gPSBuZXcgVGdkVmVjMygtNCwgNiwgMylcblx0Y29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QobmV3IFRnZFZlYzModGFyZ2V0KSkuc2l6ZVxuXHRjb25zdCBsaWdodCA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoe1xuXHRcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAsIHBvc2l0aW9uIH0pLFxuXHRcdC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxuXHRcdHNwYWNlSGVpZ2h0OiAzLFxuXHRcdG5lYXI6IE1hdGgubWF4KDAuMSwgZGlzdGFuY2UgLSA0KSxcblx0XHRmYXI6IGRpc3RhbmNlICsgOCxcblx0fSlcblx0bGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxuXHQvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXG5cdGxpZ2h0LnNjcmVlbldpZHRoID0gMVxuXHRsaWdodC5zY3JlZW5IZWlnaHQgPSAxXG5cdHJldHVybiBsaWdodFxufVxuLy8gI2VuZFxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RDYW1lcmFPcnRob2dyYXBoaWMiLCJUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmciLCJUZ2RHZW9tZXRyeU9jdGFoZWRyb24iLCJUZ2RHZW9tZXRyeVBsYW5lIiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbEZsYXQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJTaGFkb3ciLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUcmFuc2ZvIiwiVGdkVmVjMyIsIlZpZXciLCJCQUNLR1JPVU5EIiwiaW5pdCIsImNvbnRleHQiLCJfY29udGV4dF9jYW1lcmFfdHJhbnNmbyIsInNvbGlkIiwiZmxvb3IiLCJtZXNoZXMiLCJkZWZlcnJlZCIsInRhcmdldCIsInNoYWRvdyIsIm1ha2VTaGFkb3dDYW1lcmEiLCJfc2hhZG93X2NhbWVyYV90cmFuc2ZvX2F4aXNaIiwibHgiLCJseSIsImx6IiwiZmlsdGVyIiwiX3RpbWUiLCJkZWx0YSIsInBvc2l0aW9uIiwiZGlzdGFuY2UiLCJsaWdodCIsIk1hdGgiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsYUFBWTtJQUFxMEUsc0JBQXFCO0FBQWtvQjtBQUN2L0YsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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