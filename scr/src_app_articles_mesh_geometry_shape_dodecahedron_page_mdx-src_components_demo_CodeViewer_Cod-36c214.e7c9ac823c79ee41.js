"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_dodecahedron_page_mdx-src_components_demo_CodeViewer_Cod-36c214"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
41703(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(98585);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext) {\n\tconst solid: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryDodecahedron({ scale: 1 }),\n\t\ttransfo: new TgdTransfo({ position: [0, 1.5, 0] }),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: [0.6, 0.4, 0.9, 1] }),\n\t}\n\t// The floor receives the shadow of the solid.\n\tconst floor: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryPlane({\n\t\t\tsizeX: 20,\n\t\t\tsizeY: 20,\n\t\t\tvecX: [1, 0, 0],\n\t\t\tvecY: [0, 0, -1],\n\t\t}),\n\t\ttransfo: new TgdTransfo(),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: BACKGROUND }),\n\t}\n\tconst meshes = [solid, floor]\n\tconst deferred = new TgdPainterDeferredShading(context, { meshes })\n\tconst target: ArrayNumber3 = [0, 1, 0]\n\tconst shadow = new TgdPainterShadow(context, {\n\t\tcamera: makeShadowCamera(target),\n\t\tmeshes,\n\t\tresolution: 2048,\n\t})\n\t// The light camera looks toward its -Z axis.\n\tconst [lx, ly, lz] = shadow.camera.transfo.axisZ\n\tconst filter = new TgdFilterDeferredShading(context, {\n\t\ttextureNormals: deferred.textureNormals,\n\t\ttextureDepth: deferred.textureDepth,\n\t\ttextureMetallicRoughnessSpecularBakedAO:\n\t\t\tdeferred.textureMetallicRoughnessSpecularBakedAO,\n\t\tskyboxTexture: \"#ccc\",\n\t\tlight: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),\n\t\tshadow: { camera: shadow.camera, texture: shadow.texture },\n\t\t// Light ridges and dark valleys reveal the edges of the faces.\n\t\tcavity: { ridge: 1, valley: 1 },\n\t})\n\tcontext.camera.near = 0.1\n\tcontext.camera.far = 100\n\tcontext.camera.transfo.setPosition(...target)\n\tcontext.camera.transfo.orientation = new TgdTransfo({\n\t\tposition: [0, 2, 6],\n\t}).lookAt([0, 0, 0]).orientation\n\tcontext.camera.fitSpaceAtTarget(4, 4)\n\tcontext.add(\n\t\tshadow,\n\t\tdeferred,\n\t\tnew TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"off\",\n\t\t\tcull: \"off\",\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\t\ttexture: deferred.textureAlbedo,\n\t\t\t\t\tfilters: [filter],\n\t\t\t\t\tflipY: true,\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t\t(_time, delta) => {\n\t\t\tsolid.transfo.orbitAroundY(delta * 0.5)\n\t\t\tsolid.transfo.orbitAroundX(delta * 0.3)\n\t\t},\n\t)\n\tcontext.play()\n}",
    "makeShadowCamera()": "/**\n * The light is at the top left of the solid, in front of it,\n * and looks at `target`.\n */\nfunction makeShadowCamera(target: ArrayNumber3) {\n\tconst position = new TgdVec3(-4, 6, 3)\n\tconst distance = new TgdVec3(position).subtract(new TgdVec3(target)).size\n\tconst light = new TgdCameraOrthographic({\n\t\ttransfo: new TgdTransfo({ distance: 0, position }),\n\t\t// Half of the height of the visible area.\n\t\tspaceHeight: 3,\n\t\tnear: Math.max(0.1, distance - 4),\n\t\tfar: distance + 8,\n\t})\n\tlight.transfo.lookAt(target)\n\t// Square shadow texture.\n\tlight.screenWidth = 1\n\tlight.screenHeight = 1\n\treturn light\n}"
};
var FULL = "import {\n\ttype ArrayNumber3,\n\ttype ArrayNumber4,\n\tTgdCameraOrthographic,\n\ttype TgdContext,\n\tTgdFilterDeferredShading,\n\tTgdGeometryDodecahedron,\n\tTgdGeometryPlane,\n\tTgdLight,\n\tTgdMaterialFlat,\n\ttype TgdMeshWithTextures,\n\tTgdPainterClear,\n\tTgdPainterDeferredShading,\n\tTgdPainterFilter,\n\tTgdPainterShadow,\n\tTgdPainterState,\n\tTgdTransfo,\n\tTgdVec3,\n} from \"@tolokoban/tgd\"\n\nimport View from \"@/components/demo/Tgd\"\n\nconst BACKGROUND: ArrayNumber4 = [0.68, 0.85, 1, 1]\n\nfunction init(context: TgdContext) {\n\tconst solid: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryDodecahedron({ scale: 1 }),\n\t\ttransfo: new TgdTransfo({ position: [0, 1.5, 0] }),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: [0.6, 0.4, 0.9, 1] }),\n\t}\n\t// The floor receives the shadow of the solid.\n\tconst floor: TgdMeshWithTextures = {\n\t\tgeometry: new TgdGeometryPlane({\n\t\t\tsizeX: 20,\n\t\t\tsizeY: 20,\n\t\t\tvecX: [1, 0, 0],\n\t\t\tvecY: [0, 0, -1],\n\t\t}),\n\t\ttransfo: new TgdTransfo(),\n\t\tvisible: true,\n\t\tmaterial: new TgdMaterialFlat({ color: BACKGROUND }),\n\t}\n\tconst meshes = [solid, floor]\n\tconst deferred = new TgdPainterDeferredShading(context, { meshes })\n\tconst target: ArrayNumber3 = [0, 1, 0]\n\tconst shadow = new TgdPainterShadow(context, {\n\t\tcamera: makeShadowCamera(target),\n\t\tmeshes,\n\t\tresolution: 2048,\n\t})\n\t// The light camera looks toward its -Z axis.\n\tconst [lx, ly, lz] = shadow.camera.transfo.axisZ\n\tconst filter = new TgdFilterDeferredShading(context, {\n\t\ttextureNormals: deferred.textureNormals,\n\t\ttextureDepth: deferred.textureDepth,\n\t\ttextureMetallicRoughnessSpecularBakedAO:\n\t\t\tdeferred.textureMetallicRoughnessSpecularBakedAO,\n\t\tskyboxTexture: \"#ccc\",\n\t\tlight: new TgdLight({ color: [1, 1, 1, 1], direction: [-lx, -ly, -lz] }),\n\t\tshadow: { camera: shadow.camera, texture: shadow.texture },\n\t\t// Light ridges and dark valleys reveal the edges of the faces.\n\t\tcavity: { ridge: 1, valley: 1 },\n\t})\n\tcontext.camera.near = 0.1\n\tcontext.camera.far = 100\n\tcontext.camera.transfo.setPosition(...target)\n\tcontext.camera.transfo.orientation = new TgdTransfo({\n\t\tposition: [0, 2, 6],\n\t}).lookAt([0, 0, 0]).orientation\n\tcontext.camera.fitSpaceAtTarget(4, 4)\n\tcontext.add(\n\t\tshadow,\n\t\tdeferred,\n\t\tnew TgdPainterClear(context, { color: BACKGROUND, depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"off\",\n\t\t\tcull: \"off\",\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\t\ttexture: deferred.textureAlbedo,\n\t\t\t\t\tfilters: [filter],\n\t\t\t\t\tflipY: true,\n\t\t\t\t}),\n\t\t\t],\n\t\t}),\n\t\t(_time, delta) => {\n\t\t\tsolid.transfo.orbitAroundY(delta * 0.5)\n\t\t\tsolid.transfo.orbitAroundX(delta * 0.3)\n\t\t},\n\t)\n\tcontext.play()\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} controller={{ inertiaOrbit: 1000 }} />\n}\n\n/**\n * The light is at the top left of the solid, in front of it,\n * and looks at `target`.\n */\nfunction makeShadowCamera(target: ArrayNumber3) {\n\tconst position = new TgdVec3(-4, 6, 3)\n\tconst distance = new TgdVec3(position).subtract(new TgdVec3(target)).size\n\tconst light = new TgdCameraOrthographic({\n\t\ttransfo: new TgdTransfo({ distance: 0, position }),\n\t\t// Half of the height of the visible area.\n\t\tspaceHeight: 3,\n\t\tnear: Math.max(0.1, distance - 4),\n\t\tfar: distance + 8,\n\t})\n\tlight.transfo.lookAt(target)\n\t// Square shadow texture.\n\tlight.screenWidth = 1\n\tlight.screenHeight = 1\n\treturn light\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
98585(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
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
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryDodecahedron({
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
                0.6,
                0.4,
                0.9,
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
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/_/main.demo/main.demo.tsx",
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
35980(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(41703);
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
                children: "TgdGeometryDodecahedron"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "A regular dodecahedron, one of the five ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://en.wikipedia.org/wiki/Platonic_solid",
                        children: "Platonic solids"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                        lineNumber: 7,
                        columnNumber: 41
                    }, this),
                    ":\n12 faces (pentagons), 20 vertices and 30 edges.\nIt is the dual of the icosahedron: a vertex for each face of the icosahedron, and a face for each of its vertices."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdGeometryDodecahedron"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        "({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Optional, default to 1."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// A number scales uniformly, an array or a TgdVec3 scales each axis."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "scale"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        ": [",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        "],\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Optional, default to [0, 0, 0]."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "center"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        ": [",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
                        }, this),
                        "],\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                    lineNumber: 11,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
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
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 18
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "NORMAL"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 30
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TEXCOORD_0"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                        lineNumber: 24,
                        columnNumber: 43
                    }, this),
                    " attributes:\neach face is mapped on a regular polygon inscribed in the circle of center (0.5, 0.5) and radius 0.5."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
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
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                        lineNumber: 27,
                        columnNumber: 45
                    }, this),
                    " effect,\nand a floor that receives the shadow of the solid."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/geometry/shape/dodecahedron/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9kb2RlY2FoZWRyb25fcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZC0zNmMyMTQuZTdjOWFjODIzYzc5ZWU0MS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9kb2RlY2FoZWRyb24vXy9tYWluLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL2dlb21ldHJ5L3NoYXBlL2RvZGVjYWhlZHJvbi9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL2dlb21ldHJ5L3NoYXBlL2RvZGVjYWhlZHJvbi9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcImZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IHNvbGlkOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlEb2RlY2FoZWRyb24oeyBzY2FsZTogMSB9KSxcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMS41LCAwXSB9KSxcXG5cXHRcXHR2aXNpYmxlOiB0cnVlLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjYsIDAuNCwgMC45LCAxXSB9KSxcXG5cXHR9XFxuXFx0Ly8gVGhlIGZsb29yIHJlY2VpdmVzIHRoZSBzaGFkb3cgb2YgdGhlIHNvbGlkLlxcblxcdGNvbnN0IGZsb29yOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7XFxuXFx0XFx0XFx0c2l6ZVg6IDIwLFxcblxcdFxcdFxcdHNpemVZOiAyMCxcXG5cXHRcXHRcXHR2ZWNYOiBbMSwgMCwgMF0sXFxuXFx0XFx0XFx0dmVjWTogWzAsIDAsIC0xXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcblxcdFxcdHZpc2libGU6IHRydWUsXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogQkFDS0dST1VORCB9KSxcXG5cXHR9XFxuXFx0Y29uc3QgbWVzaGVzID0gW3NvbGlkLCBmbG9vcl1cXG5cXHRjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXFxuXFx0Y29uc3QgdGFyZ2V0OiBBcnJheU51bWJlcjMgPSBbMCwgMSwgMF1cXG5cXHRjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XFxuXFx0XFx0Y2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldCksXFxuXFx0XFx0bWVzaGVzLFxcblxcdFxcdHJlc29sdXRpb246IDIwNDgsXFxuXFx0fSlcXG5cXHQvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cXG5cXHRjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcXG5cXHRjb25zdCBmaWx0ZXIgPSBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuXFx0XFx0dGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuXFx0XFx0dGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOlxcblxcdFxcdFxcdGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcXG5cXHRcXHRza3lib3hUZXh0dXJlOiBcXFwiI2NjY1xcXCIsXFxuXFx0XFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMSwgMSwgMV0sIGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pLFxcblxcdFxcdHNoYWRvdzogeyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH0sXFxuXFx0XFx0Ly8gTGlnaHQgcmlkZ2VzIGFuZCBkYXJrIHZhbGxleXMgcmV2ZWFsIHRoZSBlZGdlcyBvZiB0aGUgZmFjZXMuXFxuXFx0XFx0Y2F2aXR5OiB7IHJpZGdlOiAxLCB2YWxsZXk6IDEgfSxcXG5cXHR9KVxcblxcdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcXG5cXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAxMDBcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKC4uLnRhcmdldClcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oe1xcblxcdFxcdHBvc2l0aW9uOiBbMCwgMiwgNl0sXFxuXFx0fSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0c2hhZG93LFxcblxcdFxcdGRlZmVycmVkLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogQkFDS0dST1VORCwgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuXFx0XFx0XFx0XFx0XFx0ZmlsdGVyczogW2ZpbHRlcl0sXFxuXFx0XFx0XFx0XFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHRcXHQoX3RpbWUsIGRlbHRhKSA9PiB7XFxuXFx0XFx0XFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjUpXFxuXFx0XFx0XFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjMpXFxuXFx0XFx0fSxcXG5cXHQpXFxuXFx0Y29udGV4dC5wbGF5KClcXG59XCIsXCJtYWtlU2hhZG93Q2FtZXJhKClcIjpcIi8qKlxcbiAqIFRoZSBsaWdodCBpcyBhdCB0aGUgdG9wIGxlZnQgb2YgdGhlIHNvbGlkLCBpbiBmcm9udCBvZiBpdCxcXG4gKiBhbmQgbG9va3MgYXQgYHRhcmdldGAuXFxuICovXFxuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQ6IEFycmF5TnVtYmVyMykge1xcblxcdGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzMoLTQsIDYsIDMpXFxuXFx0Y29uc3QgZGlzdGFuY2UgPSBuZXcgVGdkVmVjMyhwb3NpdGlvbikuc3VidHJhY3QobmV3IFRnZFZlYzModGFyZ2V0KSkuc2l6ZVxcblxcdGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXFxuXFx0XFx0Ly8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXFxuXFx0XFx0c3BhY2VIZWlnaHQ6IDMsXFxuXFx0XFx0bmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDQpLFxcblxcdFxcdGZhcjogZGlzdGFuY2UgKyA4LFxcblxcdH0pXFxuXFx0bGlnaHQudHJhbnNmby5sb29rQXQodGFyZ2V0KVxcblxcdC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cXG5cXHRsaWdodC5zY3JlZW5XaWR0aCA9IDFcXG5cXHRsaWdodC5zY3JlZW5IZWlnaHQgPSAxXFxuXFx0cmV0dXJuIGxpZ2h0XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyMyxcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHRUZ2RDYW1lcmFPcnRob2dyYXBoaWMsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyxcXG5cXHRUZ2RHZW9tZXRyeURvZGVjYWhlZHJvbixcXG5cXHRUZ2RHZW9tZXRyeVBsYW5lLFxcblxcdFRnZExpZ2h0LFxcblxcdFRnZE1hdGVyaWFsRmxhdCxcXG5cXHR0eXBlIFRnZE1lc2hXaXRoVGV4dHVyZXMsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXFxuXFx0VGdkUGFpbnRlckZpbHRlcixcXG5cXHRUZ2RQYWludGVyU2hhZG93LFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUcmFuc2ZvLFxcblxcdFRnZFZlYzMsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5cXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuY29uc3QgQkFDS0dST1VORDogQXJyYXlOdW1iZXI0ID0gWzAuNjgsIDAuODUsIDEsIDFdXFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29uc3Qgc29saWQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeURvZGVjYWhlZHJvbih7IHNjYWxlOiAxIH0pLFxcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAxLjUsIDBdIH0pLFxcblxcdFxcdHZpc2libGU6IHRydWUsXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuNiwgMC40LCAwLjksIDFdIH0pLFxcblxcdH1cXG5cXHQvLyBUaGUgZmxvb3IgcmVjZWl2ZXMgdGhlIHNoYWRvdyBvZiB0aGUgc29saWQuXFxuXFx0Y29uc3QgZmxvb3I6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHtcXG5cXHRcXHRcXHRzaXplWDogMjAsXFxuXFx0XFx0XFx0c2l6ZVk6IDIwLFxcblxcdFxcdFxcdHZlY1g6IFsxLCAwLCAwXSxcXG5cXHRcXHRcXHR2ZWNZOiBbMCwgMCwgLTFdLFxcblxcdFxcdH0pLFxcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKCksXFxuXFx0XFx0dmlzaWJsZTogdHJ1ZSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBCQUNLR1JPVU5EIH0pLFxcblxcdH1cXG5cXHRjb25zdCBtZXNoZXMgPSBbc29saWQsIGZsb29yXVxcblxcdGNvbnN0IGRlZmVycmVkID0gbmV3IFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwgeyBtZXNoZXMgfSlcXG5cXHRjb25zdCB0YXJnZXQ6IEFycmF5TnVtYmVyMyA9IFswLCAxLCAwXVxcblxcdGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcXG5cXHRcXHRjYW1lcmE6IG1ha2VTaGFkb3dDYW1lcmEodGFyZ2V0KSxcXG5cXHRcXHRtZXNoZXMsXFxuXFx0XFx0cmVzb2x1dGlvbjogMjA0OCxcXG5cXHR9KVxcblxcdC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxcblxcdGNvbnN0IFtseCwgbHksIGx6XSA9IHNoYWRvdy5jYW1lcmEudHJhbnNmby5heGlzWlxcblxcdGNvbnN0IGZpbHRlciA9IG5ldyBUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmVOb3JtYWxzOiBkZWZlcnJlZC50ZXh0dXJlTm9ybWFscyxcXG5cXHRcXHR0ZXh0dXJlRGVwdGg6IGRlZmVycmVkLnRleHR1cmVEZXB0aCxcXG5cXHRcXHR0ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU86XFxuXFx0XFx0XFx0ZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxcblxcdFxcdHNreWJveFRleHR1cmU6IFxcXCIjY2NjXFxcIixcXG5cXHRcXHRsaWdodDogbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAxLCAxLCAxXSwgZGlyZWN0aW9uOiBbLWx4LCAtbHksIC1sel0gfSksXFxuXFx0XFx0c2hhZG93OiB7IGNhbWVyYTogc2hhZG93LmNhbWVyYSwgdGV4dHVyZTogc2hhZG93LnRleHR1cmUgfSxcXG5cXHRcXHQvLyBMaWdodCByaWRnZXMgYW5kIGRhcmsgdmFsbGV5cyByZXZlYWwgdGhlIGVkZ2VzIG9mIHRoZSBmYWNlcy5cXG5cXHRcXHRjYXZpdHk6IHsgcmlkZ2U6IDEsIHZhbGxleTogMSB9LFxcblxcdH0pXFxuXFx0Y29udGV4dC5jYW1lcmEubmVhciA9IDAuMVxcblxcdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMFxcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oLi4udGFyZ2V0KVxcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb24gPSBuZXcgVGdkVHJhbnNmbyh7XFxuXFx0XFx0cG9zaXRpb246IFswLCAyLCA2XSxcXG5cXHR9KS5sb29rQXQoWzAsIDAsIDBdKS5vcmllbnRhdGlvblxcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgNClcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRzaGFkb3csXFxuXFx0XFx0ZGVmZXJyZWQsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBCQUNLR1JPVU5ELCBkZXB0aDogMSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0YmxlbmQ6IFxcXCJhbHBoYVxcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0dGV4dHVyZTogZGVmZXJyZWQudGV4dHVyZUFsYmVkbyxcXG5cXHRcXHRcXHRcXHRcXHRmaWx0ZXJzOiBbZmlsdGVyXSxcXG5cXHRcXHRcXHRcXHRcXHRmbGlwWTogdHJ1ZSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRdLFxcblxcdFxcdH0pLFxcblxcdFxcdChfdGltZSwgZGVsdGEpID0+IHtcXG5cXHRcXHRcXHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuNSlcXG5cXHRcXHRcXHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMylcXG5cXHRcXHR9LFxcblxcdClcXG5cXHRjb250ZXh0LnBsYXkoKVxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fSAvPlxcbn1cXG5cXG4vKipcXG4gKiBUaGUgbGlnaHQgaXMgYXQgdGhlIHRvcCBsZWZ0IG9mIHRoZSBzb2xpZCwgaW4gZnJvbnQgb2YgaXQsXFxuICogYW5kIGxvb2tzIGF0IGB0YXJnZXRgLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VTaGFkb3dDYW1lcmEodGFyZ2V0OiBBcnJheU51bWJlcjMpIHtcXG5cXHRjb25zdCBwb3NpdGlvbiA9IG5ldyBUZ2RWZWMzKC00LCA2LCAzKVxcblxcdGNvbnN0IGRpc3RhbmNlID0gbmV3IFRnZFZlYzMocG9zaXRpb24pLnN1YnRyYWN0KG5ldyBUZ2RWZWMzKHRhcmdldCkpLnNpemVcXG5cXHRjb25zdCBsaWdodCA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoe1xcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAsIHBvc2l0aW9uIH0pLFxcblxcdFxcdC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxcblxcdFxcdHNwYWNlSGVpZ2h0OiAzLFxcblxcdFxcdG5lYXI6IE1hdGgubWF4KDAuMSwgZGlzdGFuY2UgLSA0KSxcXG5cXHRcXHRmYXI6IGRpc3RhbmNlICsgOCxcXG5cXHR9KVxcblxcdGxpZ2h0LnRyYW5zZm8ubG9va0F0KHRhcmdldClcXG5cXHQvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXFxuXFx0bGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuXFx0bGlnaHQuc2NyZWVuSGVpZ2h0ID0gMVxcblxcdHJldHVybiBsaWdodFxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjMsXG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxuXHRUZ2RDYW1lcmFPcnRob2dyYXBoaWMsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nLFxuXHRUZ2RHZW9tZXRyeURvZGVjYWhlZHJvbixcblx0VGdkR2VvbWV0cnlQbGFuZSxcblx0VGdkTGlnaHQsXG5cdFRnZE1hdGVyaWFsRmxhdCxcblx0dHlwZSBUZ2RNZXNoV2l0aFRleHR1cmVzLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJEZWZlcnJlZFNoYWRpbmcsXG5cdFRnZFBhaW50ZXJGaWx0ZXIsXG5cdFRnZFBhaW50ZXJTaGFkb3csXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVHJhbnNmbyxcblx0VGdkVmVjMyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcblxuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiXG5cbmNvbnN0IEJBQ0tHUk9VTkQ6IEFycmF5TnVtYmVyNCA9IFswLjY4LCAwLjg1LCAxLCAxXVxuXG4vLyAjYmVnaW5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xuXHRjb25zdCBzb2xpZDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcblx0XHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5RG9kZWNhaGVkcm9uKHsgc2NhbGU6IDEgfSksXG5cdFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDEuNSwgMF0gfSksXG5cdFx0dmlzaWJsZTogdHJ1ZSxcblx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMC42LCAwLjQsIDAuOSwgMV0gfSksXG5cdH1cblx0Ly8gVGhlIGZsb29yIHJlY2VpdmVzIHRoZSBzaGFkb3cgb2YgdGhlIHNvbGlkLlxuXHRjb25zdCBmbG9vcjogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcblx0XHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoe1xuXHRcdFx0c2l6ZVg6IDIwLFxuXHRcdFx0c2l6ZVk6IDIwLFxuXHRcdFx0dmVjWDogWzEsIDAsIDBdLFxuXHRcdFx0dmVjWTogWzAsIDAsIC0xXSxcblx0XHR9KSxcblx0XHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxuXHRcdHZpc2libGU6IHRydWUsXG5cdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogQkFDS0dST1VORCB9KSxcblx0fVxuXHRjb25zdCBtZXNoZXMgPSBbc29saWQsIGZsb29yXVxuXHRjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXG5cdGNvbnN0IHRhcmdldDogQXJyYXlOdW1iZXIzID0gWzAsIDEsIDBdXG5cdGNvbnN0IHNoYWRvdyA9IG5ldyBUZ2RQYWludGVyU2hhZG93KGNvbnRleHQsIHtcblx0XHRjYW1lcmE6IG1ha2VTaGFkb3dDYW1lcmEodGFyZ2V0KSxcblx0XHRtZXNoZXMsXG5cdFx0cmVzb2x1dGlvbjogMjA0OCxcblx0fSlcblx0Ly8gVGhlIGxpZ2h0IGNhbWVyYSBsb29rcyB0b3dhcmQgaXRzIC1aIGF4aXMuXG5cdGNvbnN0IFtseCwgbHksIGx6XSA9IHNoYWRvdy5jYW1lcmEudHJhbnNmby5heGlzWlxuXHRjb25zdCBmaWx0ZXIgPSBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcblx0XHR0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXG5cdFx0dGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXG5cdFx0dGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOlxuXHRcdFx0ZGVmZXJyZWQudGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPLFxuXHRcdHNreWJveFRleHR1cmU6IFwiI2NjY1wiLFxuXHRcdGxpZ2h0OiBuZXcgVGdkTGlnaHQoeyBjb2xvcjogWzEsIDEsIDEsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KSxcblx0XHRzaGFkb3c6IHsgY2FtZXJhOiBzaGFkb3cuY2FtZXJhLCB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSB9LFxuXHRcdC8vIExpZ2h0IHJpZGdlcyBhbmQgZGFyayB2YWxsZXlzIHJldmVhbCB0aGUgZWRnZXMgb2YgdGhlIGZhY2VzLlxuXHRcdGNhdml0eTogeyByaWRnZTogMSwgdmFsbGV5OiAxIH0sXG5cdH0pXG5cdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcblx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwXG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oLi4udGFyZ2V0KVxuXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oe1xuXHRcdHBvc2l0aW9uOiBbMCwgMiwgNl0sXG5cdH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXG5cdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgNClcblx0Y29udGV4dC5hZGQoXG5cdFx0c2hhZG93LFxuXHRcdGRlZmVycmVkLFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogQkFDS0dST1VORCwgZGVwdGg6IDEgfSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJvZmZcIixcblx0XHRcdGN1bGw6IFwib2ZmXCIsXG5cdFx0XHRibGVuZDogXCJhbHBoYVwiLFxuXHRcdFx0Y2hpbGRyZW46IFtcblx0XHRcdFx0bmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xuXHRcdFx0XHRcdHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXG5cdFx0XHRcdFx0ZmlsdGVyczogW2ZpbHRlcl0sXG5cdFx0XHRcdFx0ZmxpcFk6IHRydWUsXG5cdFx0XHRcdH0pLFxuXHRcdFx0XSxcblx0XHR9KSxcblx0XHQoX3RpbWUsIGRlbHRhKSA9PiB7XG5cdFx0XHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWShkZWx0YSAqIDAuNSlcblx0XHRcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC4zKVxuXHRcdH0sXG5cdClcblx0Y29udGV4dC5wbGF5KClcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IGNvbnRyb2xsZXI9e3sgaW5lcnRpYU9yYml0OiAxMDAwIH19IC8+XG59XG5cbi8vICNiZWdpbiBtYWtlU2hhZG93Q2FtZXJhKClcbi8qKlxuICogVGhlIGxpZ2h0IGlzIGF0IHRoZSB0b3AgbGVmdCBvZiB0aGUgc29saWQsIGluIGZyb250IG9mIGl0LFxuICogYW5kIGxvb2tzIGF0IGB0YXJnZXRgLlxuICovXG5mdW5jdGlvbiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldDogQXJyYXlOdW1iZXIzKSB7XG5cdGNvbnN0IHBvc2l0aW9uID0gbmV3IFRnZFZlYzMoLTQsIDYsIDMpXG5cdGNvbnN0IGRpc3RhbmNlID0gbmV3IFRnZFZlYzMocG9zaXRpb24pLnN1YnRyYWN0KG5ldyBUZ2RWZWMzKHRhcmdldCkpLnNpemVcblx0Y29uc3QgbGlnaHQgPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHtcblx0XHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbiB9KSxcblx0XHQvLyBIYWxmIG9mIHRoZSBoZWlnaHQgb2YgdGhlIHZpc2libGUgYXJlYS5cblx0XHRzcGFjZUhlaWdodDogMyxcblx0XHRuZWFyOiBNYXRoLm1heCgwLjEsIGRpc3RhbmNlIC0gNCksXG5cdFx0ZmFyOiBkaXN0YW5jZSArIDgsXG5cdH0pXG5cdGxpZ2h0LnRyYW5zZm8ubG9va0F0KHRhcmdldClcblx0Ly8gU3F1YXJlIHNoYWRvdyB0ZXh0dXJlLlxuXHRsaWdodC5zY3JlZW5XaWR0aCA9IDFcblx0bGlnaHQuc2NyZWVuSGVpZ2h0ID0gMVxuXHRyZXR1cm4gbGlnaHRcbn1cbi8vICNlbmRcbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ2FtZXJhT3J0aG9ncmFwaGljIiwiVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkR2VvbWV0cnlEb2RlY2FoZWRyb24iLCJUZ2RHZW9tZXRyeVBsYW5lIiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbEZsYXQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJTaGFkb3ciLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUcmFuc2ZvIiwiVGdkVmVjMyIsIlZpZXciLCJCQUNLR1JPVU5EIiwiaW5pdCIsImNvbnRleHQiLCJfY29udGV4dF9jYW1lcmFfdHJhbnNmbyIsInNvbGlkIiwiZmxvb3IiLCJtZXNoZXMiLCJkZWZlcnJlZCIsInRhcmdldCIsInNoYWRvdyIsIm1ha2VTaGFkb3dDYW1lcmEiLCJfc2hhZG93X2NhbWVyYV90cmFuc2ZvX2F4aXNaIiwibHgiLCJseSIsImx6IiwiZmlsdGVyIiwiX3RpbWUiLCJkZWx0YSIsInBvc2l0aW9uIiwiZGlzdGFuY2UiLCJsaWdodCIsIk1hdGgiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsYUFBWTtJQUE2ekUsc0JBQXFCO0FBQWtvQjtBQUMvK0YsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0l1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