"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_tetrahedron_page_mdx-src_components_demo_CodeViewer_Code-30fd15"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
6137(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(16379);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext) {\n\tconst solid: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryTetrahedron({ scale: 1 }),\n\t\ttransfo: new TgdTransfo({ position: [0, 1.5, 0] }),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: [1, 0.6, 0.2, 1] }),\n\t}\n\t// The floor receives the shadow of the solid.\n\tconst floor: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryPlane({\n\t\t\tsizeX: 20,\n\t\t\tsizeY: 20,\n\t\t\tvecX: [1, 0, 0],\n\t\t\tvecY: [0, 0, -1],\n\t\t}),\n\t\ttransfo: new TgdTransfo(),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: BACKGROUND }),\n\t}\n\tconst meshes = [solid, floor]\n\tconst deferred = new TgdPainterDeferredShading(context, { meshes })\n\tconst target: ArrayNumber3 = [0, 1, 0]\n\tconst shadow = new TgdPainterShadow(context, {\n\t\tcamera: makeShadowCamera(target),\n\t\tmeshes,\n\t\tresolution: 2048,\n\t})\n\t// The light camera looks toward its -Z axis.\n\tconst [lx, ly, lz] = shadow.camera.transfo.axisZ\n\tconst filter = new TgdFilterDeferredShading(context, {\n\t\ttextureNormals: deferred.textureNormals,\n\t\ttextureDepth: deferred.textureDepth,\n\t\ttextureMetallicRoughnessSpecularBakedAO:\n\t\t\tdeferred.textureMetallicRoughnessSpecularBakedAO,\n\t\tskyboxTexture: \"#ccc\",\n\t\tlight: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),\n\t\tshadow: { camera: shadow.camera, texture: shadow.texture },\n\t\t// Light ridges and dark valleys reveal the edges of the faces.\n\t\tcavity: { ridge: 1, valley: 1 },\n\t})\n\tcontext.camera.near = 0.1\n\tcontext.camera.far = 100\n\tcontext.camera.transfo.setPosition(...target)\n\tcontext.camera.transfo.orientation = new TgdTransfo({\n\t\tposition: [0, 2, 6],\n\t}).lookAt([0, 0, 0]).orientation\n\tcontext.camera.fitSpaceAtTarget(4, 4)\n\tcontext.add(\n\t\tshadow,\n\t\tdeferred,\n\t\tnew TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"off\",\n\t\t\tcull: \"off\",\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\t\ttexture: deferred.textureAlbedo,\n\t\t\t\t\tfilters: [filter],\n\t\t\t\t\tflipY: true,\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t\t(_time, delta) => {\n\t\t\tsolid.transfo.orbitAroundY(delta * 0.5)\n\t\t\tsolid.transfo.orbitAroundX(delta * 0.3)\n\t\t},\n\t)\n\tcontext.play()\n}",
    "makeShadowCamera()": "/**\n * The light is at the top left of the solid, in front of it,\n * and looks at `target`.\n */\nfunction makeShadowCamera(target: ArrayNumber3) {\n\tconst position = new TgdVec3(-4, 6, 3)\n\tconst distance = new TgdVec3(position).subtract(new TgdVec3(target)).size\n\tconst light = new TgdCameraOrthographic({\n\t\ttransfo: new TgdTransfo({ distance: 0, position }),\n\t\t// Half of the height of the visible area.\n\t\tspaceHeight: 3,\n\t\tnear: Math.max(0.1, distance - 4),\n\t\tfar: distance + 8,\n\t})\n\tlight.transfo.lookAt(target)\n\t// Square shadow texture.\n\tlight.screenWidth = 1\n\tlight.screenHeight = 1\n\treturn light\n}"
};
var FULL = "import {\n\ttype ArrayNumber3,\n\ttype ArrayNumber4,\n\tTgdCameraOrthographic,\n\ttype TgdContext,\n\tTgdFilterDeferredShading,\n\tTgdGeometryTetrahedron,\n\tTgdGeometryPlane,\n\tTgdLight,\n\tTgdMaterialFlat,\n\ttype TgdMeshWithTextures,\n\tTgdPainterClear,\n\tTgdPainterDeferredShading,\n\tTgdPainterFilter,\n\tTgdPainterShadow,\n\tTgdPainterState,\n\tTgdTransfo,\n\tTgdVec3,\n} from \"@tolokoban/tgd\"\n\nimport View from \"@/components/demo/Tgd\"\n\nconst BACKGROUND: ArrayNumber4 = [0.68, 0.85, 1, 1]\n\nfunction init(context: TgdContext) {\n\tconst solid: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryTetrahedron({ scale: 1 }),\n\t\ttransfo: new TgdTransfo({ position: [0, 1.5, 0] }),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: [1, 0.6, 0.2, 1] }),\n\t}\n\t// The floor receives the shadow of the solid.\n\tconst floor: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryPlane({\n\t\t\tsizeX: 20,\n\t\t\tsizeY: 20,\n\t\t\tvecX: [1, 0, 0],\n\t\t\tvecY: [0, 0, -1],\n\t\t}),\n\t\ttransfo: new TgdTransfo(),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: BACKGROUND }),\n\t}\n\tconst meshes = [solid, floor]\n\tconst deferred = new TgdPainterDeferredShading(context, { meshes })\n\tconst target: ArrayNumber3 = [0, 1, 0]\n\tconst shadow = new TgdPainterShadow(context, {\n\t\tcamera: makeShadowCamera(target),\n\t\tmeshes,\n\t\tresolution: 2048,\n\t})\n\t// The light camera looks toward its -Z axis.\n\tconst [lx, ly, lz] = shadow.camera.transfo.axisZ\n\tconst filter = new TgdFilterDeferredShading(context, {\n\t\ttextureNormals: deferred.textureNormals,\n\t\ttextureDepth: deferred.textureDepth,\n\t\ttextureMetallicRoughnessSpecularBakedAO:\n\t\t\tdeferred.textureMetallicRoughnessSpecularBakedAO,\n\t\tskyboxTexture: \"#ccc\",\n\t\tlight: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),\n\t\tshadow: { camera: shadow.camera, texture: shadow.texture },\n\t\t// Light ridges and dark valleys reveal the edges of the faces.\n\t\tcavity: { ridge: 1, valley: 1 },\n\t})\n\tcontext.camera.near = 0.1\n\tcontext.camera.far = 100\n\tcontext.camera.transfo.setPosition(...target)\n\tcontext.camera.transfo.orientation = new TgdTransfo({\n\t\tposition: [0, 2, 6],\n\t}).lookAt([0, 0, 0]).orientation\n\tcontext.camera.fitSpaceAtTarget(4, 4)\n\tcontext.add(\n\t\tshadow,\n\t\tdeferred,\n\t\tnew TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"off\",\n\t\t\tcull: \"off\",\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\t\ttexture: deferred.textureAlbedo,\n\t\t\t\t\tfilters: [filter],\n\t\t\t\t\tflipY: true,\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t\t(_time, delta) => {\n\t\t\tsolid.transfo.orbitAroundY(delta * 0.5)\n\t\t\tsolid.transfo.orbitAroundX(delta * 0.3)\n\t\t},\n\t)\n\tcontext.play()\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} controller={{ inertiaOrbit: 1000 }} />\n}\n\n/**\n * The light is at the top left of the solid, in front of it,\n * and looks at `target`.\n */\nfunction makeShadowCamera(target: ArrayNumber3) {\n\tconst position = new TgdVec3(-4, 6, 3)\n\tconst distance = new TgdVec3(position).subtract(new TgdVec3(target)).size\n\tconst light = new TgdCameraOrthographic({\n\t\ttransfo: new TgdTransfo({ distance: 0, position }),\n\t\t// Half of the height of the visible area.\n\t\tspaceHeight: 3,\n\t\tnear: Math.max(0.1, distance - 4),\n\t\tfar: distance + 8,\n\t})\n\tlight.transfo.lookAt(target)\n\t// Square shadow texture.\n\tlight.screenWidth = 1\n\tlight.screenHeight = 1\n\treturn light\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
16379(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryTetrahedron({
            scale: 1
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
                1,
                0.6,
                0.2,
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
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/_/main.demo/main.demo.tsx",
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
58872(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(6137);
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
                children: "TgdGeometryTetrahedron"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "A regular tetrahedron, one of the five ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://en.wikipedia.org/wiki/Platonic_solid",
                        children: "Platonic solids"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                        lineNumber: 7,
                        columnNumber: 40
                    }, this),
                    ":\n4 faces (triangles), 4 vertices and 6 edges.\nEvery other corner of a cube."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdGeometryTetrahedron"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        "({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Optional, default to 1."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// A number scales uniformly, an array or a TgdVec3 scales each axis."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "scale"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        ": [",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        "],\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Optional, default to [0, 0, 0]."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "center"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        ": [",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
                        }, this),
                        "],\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                    lineNumber: 11,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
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
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 18
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "NORMAL"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 30
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TEXCOORD_0"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 43
                    }, this),
                    " attributes:\neach face is mapped on a regular polygon inscribed in the circle of center (0.5, 0.5) and radius 0.5."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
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
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                        lineNumber: 27,
                        columnNumber: 45
                    }, this),
                    " effect,\nand a floor that receives the shadow of the solid."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/tetrahedron/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV90ZXRyYWhlZHJvbl9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZS0zMGZkMTUuYWZiMjJjMmExNTE3NmFiNi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS90ZXRyYWhlZHJvbi9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvdGV0cmFoZWRyb24vXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS90ZXRyYWhlZHJvbi9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcImZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IHNvbGlkOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlUZXRyYWhlZHJvbih7IHNjYWxlOiAxIH0pLFxcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAxLjUsIDBdIH0pLFxcblxcdFxcdHZpc2libGU6IHRydWUsXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzEsIDAuNiwgMC4yLCAxXSB9KSxcXG5cXHR9XFxuXFx0Ly8gVGhlIGZsb29yIHJlY2VpdmVzIHRoZSBzaGFkb3cgb2YgdGhlIHNvbGlkLlxcblxcdGNvbnN0IGZsb29yOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7XFxuXFx0XFx0XFx0c2l6ZVg6IDIwLFxcblxcdFxcdFxcdHNpemVZOiAyMCxcXG5cXHRcXHRcXHR2ZWNYOiBbMSwgMCwgMF0sXFxuXFx0XFx0XFx0dmVjWTogWzAsIDAsIC0xXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcblxcdFxcdHZpc2libGU6IHRydWUsXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogQkFDS0dST1VORCB9KSxcXG5cXHR9XFxuXFx0Y29uc3QgbWVzaGVzID0gW3NvbGlkLCBmbG9vcl1cXG5cXHRjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXFxuXFx0Y29uc3QgdGFyZ2V0OiBBcnJheU51bWJlcjMgPSBbMCwgMSwgMF1cXG5cXHRjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XFxuXFx0XFx0Y2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldCksXFxuXFx0XFx0bWVzaGVzLFxcblxcdFxcdHJlc29sdXRpb246IDIwNDgsXFxuXFx0fSlcXG5cXHQvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cXG5cXHRjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcXG5cXHRjb25zdCBmaWx0ZXIgPSBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuXFx0XFx0dGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuXFx0XFx0dGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOlxcblxcdFxcdFxcdGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcXG5cXHRcXHRza3lib3hUZXh0dXJlOiBcXFwiI2NjY1xcXCIsXFxuXFx0XFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMSwgMSwgMV0sIGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pLFxcblxcdFxcdHNoYWRvdzogeyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH0sXFxuXFx0XFx0Ly8gTGlnaHQgcmlkZ2VzIGFuZCBkYXJrIHZhbGxleXMgcmV2ZWFsIHRoZSBlZGdlcyBvZiB0aGUgZmFjZXMuXFxuXFx0XFx0Y2F2aXR5OiB7IHJpZGdlOiAxLCB2YWxsZXk6IDEgfSxcXG5cXHR9KVxcblxcdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcXG5cXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAxMDBcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKC4uLnRhcmdldClcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oe1xcblxcdFxcdHBvc2l0aW9uOiBbMCwgMiwgNl0sXFxuXFx0fSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0c2hhZG93LFxcblxcdFxcdGRlZmVycmVkLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogQkFDS0dST1VORCwgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuXFx0XFx0XFx0XFx0XFx0ZmlsdGVyczogW2ZpbHRlcl0sXFxuXFx0XFx0XFx0XFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHRcXHQoX3RpbWUsIGRlbHRhKSA9PiB7XFxuXFx0XFx0XFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjUpXFxuXFx0XFx0XFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjMpXFxuXFx0XFx0fSxcXG5cXHQpXFxuXFx0Y29udGV4dC5wbGF5KClcXG59XCIsXCJtYWtlU2hhZG93Q2FtZXJhKClcIjpcIi8qKlxcbiAqIFRoZSBsaWdodCBpcyBhdCB0aGUgdG9wIGxlZnQgb2YgdGhlIHNvbGlkLCBpbiBmcm9udCBvZiBpdCxcXG4gKiBhbmQgbG9va3MgYXQgYHRhcmdldGAuXFxuICovXFxuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQ6IEFycmF5TnVtYmVyMykge1xcblxcdGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzMoLTQsIDYsIDMpXFxuXFx0Y29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QobmV3IFRnZFZlYzModGFyZ2V0KSkuc2l6ZVxcblxcdGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXFxuXFx0XFx0Ly8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuXFx0XFx0c3BhY2VIZWlnaHQ6IDMsXFxuXFx0XFx0bmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDQpLFxcblxcdFxcdGZhcjogZGlzdGFuY2UgKyA4LFxcblxcdH0pXFxuXFx0bGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxcblxcdC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG5cXHRsaWdodC5zY3JlZW5XaWR0aCA9IDFcXG5cXHRsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuXFx0cmV0dXJuIGxpZ2h0XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyMyxcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHRUZ2RDYW1lcmFPcnRob2dyYXBoaWMsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyxcXG5cXHRUZ2RHZW9tZXRyeVRldHJhaGVkcm9uLFxcblxcdFRnZEdlb21ldHJ5UGxhbmUsXFxuXFx0VGdkTGlnaHQsXFxuXFx0VGdkTWF0ZXJpYWxGbGF0LFxcblxcdHR5cGUgVGdkTWVzaFdpdGhUZXh0dXJlcyxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyxcXG5cXHRUZ2RQYWludGVyRmlsdGVyLFxcblxcdFRnZFBhaW50ZXJTaGFkb3csXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRyYW5zZm8sXFxuXFx0VGdkVmVjMyxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcblxcbmltcG9ydCBWaWV3IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCJcXG5cXG5jb25zdCBCQUNLR1JPVU5EOiBBcnJheU51bWJlcjQgPSBbMC42OCwgMC44NSwgMSwgMV1cXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb25zdCBzb2xpZDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5VGV0cmFoZWRyb24oeyBzY2FsZTogMSB9KSxcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMS41LCAwXSB9KSxcXG5cXHRcXHR2aXNpYmxlOiB0cnVlLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFsxLCAwLjYsIDAuMiwgMV0gfSksXFxuXFx0fVxcblxcdC8vIFRoZSBmbG9vciByZWNlaXZlcyB0aGUgc2hhZG93IG9mIHRoZSBzb2xpZC5cXG5cXHRjb25zdCBmbG9vcjogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoe1xcblxcdFxcdFxcdHNpemVYOiAyMCxcXG5cXHRcXHRcXHRzaXplWTogMjAsXFxuXFx0XFx0XFx0dmVjWDogWzEsIDAsIDBdLFxcblxcdFxcdFxcdHZlY1k6IFswLCAwLCAtMV0sXFxuXFx0XFx0fSksXFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG5cXHRcXHR2aXNpYmxlOiB0cnVlLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IEJBQ0tHUk9VTkQgfSksXFxuXFx0fVxcblxcdGNvbnN0IG1lc2hlcyA9IFtzb2xpZCwgZmxvb3JdXFxuXFx0Y29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxcblxcdGNvbnN0IHRhcmdldDogQXJyYXlOdW1iZXIzID0gWzAsIDEsIDBdXFxuXFx0Y29uc3Qgc2hhZG93ID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xcblxcdFxcdGNhbWVyYTogbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQpLFxcblxcdFxcdG1lc2hlcyxcXG5cXHRcXHRyZXNvbHV0aW9uOiAyMDQ4LFxcblxcdH0pXFxuXFx0Ly8gVGhlIGxpZ2h0IGNhbWVyYSBsb29rcyB0b3dhcmQgaXRzIC1aIGF4aXMuXFxuXFx0Y29uc3QgW2x4LCBseSwgbHpdID0gc2hhZG93LmNhbWVyYS50cmFuc2ZvLmF4aXNaXFxuXFx0Y29uc3QgZmlsdGVyID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcblxcdFxcdHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcblxcdFxcdHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzpcXG5cXHRcXHRcXHRkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuXFx0XFx0c2t5Ym94VGV4dHVyZTogXFxcIiNjY2NcXFwiLFxcblxcdFxcdGxpZ2h0OiBuZXcgVGdkTGlnaHQoeyBjb2xvcjogWzEsIDEsIDEsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KSxcXG5cXHRcXHRzaGFkb3c6IHsgY2FtZXJhOiBzaGFkb3cuY2FtZXJhLCB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSB9LFxcblxcdFxcdC8vIExpZ2h0IHJpZGdlcyBhbmQgZGFyayB2YWxsZXlzIHJldmVhbCB0aGUgZWRnZXMgb2YgdGhlIGZhY2VzLlxcblxcdFxcdGNhdml0eTogeyByaWRnZTogMSwgdmFsbGV5OiAxIH0sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXFxuXFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwXFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbiguLi50YXJnZXQpXFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHtcXG5cXHRcXHRwb3NpdGlvbjogWzAsIDIsIDZdLFxcblxcdH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdHNoYWRvdyxcXG5cXHRcXHRkZWZlcnJlZCxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRibGVuZDogXFxcImFscGhhXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHR0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxcblxcdFxcdFxcdFxcdFxcdGZpbHRlcnM6IFtmaWx0ZXJdLFxcblxcdFxcdFxcdFxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSksXFxuXFx0XFx0KF90aW1lLCBkZWx0YSkgPT4ge1xcblxcdFxcdFxcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRZKGRlbHRhICogMC41KVxcblxcdFxcdFxcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC4zKVxcblxcdFxcdH0sXFxuXFx0KVxcblxcdGNvbnRleHQucGxheSgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19IC8+XFxufVxcblxcbi8qKlxcbiAqIFRoZSBsaWdodCBpcyBhdCB0aGUgdG9wIGxlZnQgb2YgdGhlIHNvbGlkLCBpbiBmcm9udCBvZiBpdCxcXG4gKiBhbmQgbG9va3MgYXQgYHRhcmdldGAuXFxuICovXFxuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQ6IEFycmF5TnVtYmVyMykge1xcblxcdGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzMoLTQsIDYsIDMpXFxuXFx0Y29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QobmV3IFRnZFZlYzModGFyZ2V0KSkuc2l6ZVxcblxcdGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXFxuXFx0XFx0Ly8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuXFx0XFx0c3BhY2VIZWlnaHQ6IDMsXFxuXFx0XFx0bmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDQpLFxcblxcdFxcdGZhcjogZGlzdGFuY2UgKyA4LFxcblxcdH0pXFxuXFx0bGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxcblxcdC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG5cXHRsaWdodC5zY3JlZW5XaWR0aCA9IDFcXG5cXHRsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuXFx0cmV0dXJuIGxpZ2h0XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyMyxcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXG5cdFRnZEdlb21ldHJ5VGV0cmFoZWRyb24sXG5cdFRnZEdlb21ldHJ5UGxhbmUsXG5cdFRnZExpZ2h0LFxuXHRUZ2RNYXRlcmlhbEZsYXQsXG5cdHR5cGUgVGdkTWVzaFdpdGhUZXh0dXJlcyxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxuXHRUZ2RQYWludGVyRmlsdGVyLFxuXHRUZ2RQYWludGVyU2hhZG93LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRyYW5zZm8sXG5cdFRnZFZlYzMsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5cbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuXG5jb25zdCBCQUNLR1JPVU5EOiBBcnJheU51bWJlcjQgPSBbMC42OCwgMC44NSwgMSwgMV1cblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0Y29uc3Qgc29saWQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XG5cdFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVRldHJhaGVkcm9uKHsgc2NhbGU6IDEgfSksXG5cdFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDEuNSwgMF0gfSksXG5cdFx0dmlzaWJsZTogdHJ1ZSxcblx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMSwgMC42LCAwLjIsIDFdIH0pLFxuXHR9XG5cdC8vIFRoZSBmbG9vciByZWNlaXZlcyB0aGUgc2hhZG93IG9mIHRoZSBzb2xpZC5cblx0Y29uc3QgZmxvb3I6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XG5cdFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHtcblx0XHRcdHNpemVYOiAyMCxcblx0XHRcdHNpemVZOiAyMCxcblx0XHRcdHZlY1g6IFsxLCAwLCAwXSxcblx0XHRcdHZlY1k6IFswLCAwLCAtMV0sXG5cdFx0fSksXG5cdFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcblx0XHR2aXNpYmxlOiB0cnVlLFxuXHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IEJBQ0tHUk9VTkQgfSksXG5cdH1cblx0Y29uc3QgbWVzaGVzID0gW3NvbGlkLCBmbG9vcl1cblx0Y29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxuXHRjb25zdCB0YXJnZXQ6IEFycmF5TnVtYmVyMyA9IFswLCAxLCAwXVxuXHRjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XG5cdFx0Y2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldCksXG5cdFx0bWVzaGVzLFxuXHRcdHJlc29sdXRpb246IDIwNDgsXG5cdH0pXG5cdC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxuXHRjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcblx0Y29uc3QgZmlsdGVyID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XG5cdFx0dGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxuXHRcdHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxuXHRcdHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzpcblx0XHRcdGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcblx0XHRza3lib3hUZXh0dXJlOiBcIiNjY2NcIixcblx0XHRsaWdodDogbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAxLCAxLCAxXSwgZGlyZWN0aW9uOiBbLWx4LCAtbHksIC1sel0gfSksXG5cdFx0c2hhZG93OiB7IGNhbWVyYTogc2hhZG93LmNhbWVyYSwgdGV4dHVyZTogc2hhZG93LnRleHR1cmUgfSxcblx0XHQvLyBMaWdodCByaWRnZXMgYW5kIGRhcmsgdmFsbGV5cyByZXZlYWwgdGhlIGVkZ2VzIG9mIHRoZSBmYWNlcy5cblx0XHRjYXZpdHk6IHsgcmlkZ2U6IDEsIHZhbGxleTogMSB9LFxuXHR9KVxuXHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXG5cdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMFxuXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKC4uLnRhcmdldClcblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHtcblx0XHRwb3NpdGlvbjogWzAsIDIsIDZdLFxuXHR9KS5sb29rQXQoWzAsIDAsIDBdKS5vcmllbnRhdGlvblxuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXG5cdGNvbnRleHQuYWRkKFxuXHRcdHNoYWRvdyxcblx0XHRkZWZlcnJlZCxcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwib2ZmXCIsXG5cdFx0XHRjdWxsOiBcIm9mZlwiLFxuXHRcdFx0YmxlbmQ6IFwiYWxwaGFcIixcblx0XHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcblx0XHRcdFx0XHR0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxuXHRcdFx0XHRcdGZpbHRlcnM6IFtmaWx0ZXJdLFxuXHRcdFx0XHRcdGZsaXBZOiB0cnVlLFxuXHRcdFx0XHR9KSxcblx0XHRcdF0sXG5cdFx0fSksXG5cdFx0KF90aW1lLCBkZWx0YSkgPT4ge1xuXHRcdFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjUpXG5cdFx0XHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMylcblx0XHR9LFxuXHQpXG5cdGNvbnRleHQucGxheSgpXG59XG4vLyAjZW5kXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fSAvPlxufVxuXG4vLyAjYmVnaW4gbWFrZVNoYWRvd0NhbWVyYSgpXG4vKipcbiAqIFRoZSBsaWdodCBpcyBhdCB0aGUgdG9wIGxlZnQgb2YgdGhlIHNvbGlkLCBpbiBmcm9udCBvZiBpdCxcbiAqIGFuZCBsb29rcyBhdCBgdGFyZ2V0YC5cbiAqL1xuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQ6IEFycmF5TnVtYmVyMykge1xuXHRjb25zdCBwb3NpdGlvbiA9IG5ldyBUZ2RWZWMzKC00LCA2LCAzKVxuXHRjb25zdCBkaXN0YW5jZSA9IG5ldyBUZ2RWZWMzKHBvc2l0aW9uKS5zdWJ0cmFjdChuZXcgVGdkVmVjMyh0YXJnZXQpKS5zaXplXG5cdGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XG5cdFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXG5cdFx0Ly8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXG5cdFx0c3BhY2VIZWlnaHQ6IDMsXG5cdFx0bmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDQpLFxuXHRcdGZhcjogZGlzdGFuY2UgKyA4LFxuXHR9KVxuXHRsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXG5cdC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cblx0bGlnaHQuc2NyZWVuV2lkdGggPSAxXG5cdGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcblx0cmV0dXJuIGxpZ2h0XG59XG4vLyAjZW5kXG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENhbWVyYU9ydGhvZ3JhcGhpYyIsIlRnZEZpbHRlckRlZmVycmVkU2hhZGluZyIsIlRnZEdlb21ldHJ5VGV0cmFoZWRyb24iLCJUZ2RHZW9tZXRyeVBsYW5lIiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbEZsYXQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJTaGFkb3ciLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUcmFuc2ZvIiwiVGdkVmVjMyIsIlZpZXciLCJCQUNLR1JPVU5EIiwiaW5pdCIsImNvbnRleHQiLCJfY29udGV4dF9jYW1lcmFfdHJhbnNmbyIsInNvbGlkIiwiZmxvb3IiLCJtZXNoZXMiLCJkZWZlcnJlZCIsInRhcmdldCIsInNoYWRvdyIsIm1ha2VTaGFkb3dDYW1lcmEiLCJfc2hhZG93X2NhbWVyYV90cmFuc2ZvX2F4aXNaIiwibHgiLCJseSIsImx6IiwiZmlsdGVyIiwiX3RpbWUiLCJkZWx0YSIsInBvc2l0aW9uIiwiZGlzdGFuY2UiLCJsaWdodCIsIk1hdGgiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsYUFBWTtJQUEwekUsc0JBQXFCO0FBQWtvQjtBQUM1K0YsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0l1QjtBQUVpQjtBQUV4QyxJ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