"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_geometry_shape_dodecahedron_page_mdx-src_components_demo_CodeViewer_Cod-36c214"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9nZW9tZXRyeV9zaGFwZV9kb2RlY2FoZWRyb25fcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZC0zNmMyMTQuYzRjOGQ5YWYxMzFmMzI5Mi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvZ2VvbWV0cnkvc2hhcGUvZG9kZWNhaGVkcm9uL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9kb2RlY2FoZWRyb24vXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9nZW9tZXRyeS9zaGFwZS9kb2RlY2FoZWRyb24vcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb25zdCBzb2xpZDogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5RG9kZWNhaGVkcm9uKHsgc2NhbGU6IDEgfSksXFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBwb3NpdGlvbjogWzAsIDEuNSwgMF0gfSksXFxuXFx0XFx0dmlzaWJsZTogdHJ1ZSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmxhdCh7IGNvbG9yOiBbMC42LCAwLjQsIDAuOSwgMV0gfSksXFxuXFx0fVxcblxcdC8vIFRoZSBmbG9vciByZWNlaXZlcyB0aGUgc2hhZG93IG9mIHRoZSBzb2xpZC5cXG5cXHRjb25zdCBmbG9vcjogVGdkTWVzaFdpdGhUZXh0dXJlcyA9IHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5UGxhbmUoe1xcblxcdFxcdFxcdHNpemVYOiAyMCxcXG5cXHRcXHRcXHRzaXplWTogMjAsXFxuXFx0XFx0XFx0dmVjWDogWzEsIDAsIDBdLFxcblxcdFxcdFxcdHZlY1k6IFswLCAwLCAtMV0sXFxuXFx0XFx0fSksXFxuXFx0XFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcXG5cXHRcXHR2aXNpYmxlOiB0cnVlLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IEJBQ0tHUk9VTkQgfSksXFxuXFx0fVxcblxcdGNvbnN0IG1lc2hlcyA9IFtzb2xpZCwgZmxvb3JdXFxuXFx0Y29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxcblxcdGNvbnN0IHRhcmdldDogQXJyYXlOdW1iZXIzID0gWzAsIDEsIDBdXFxuXFx0Y29uc3Qgc2hhZG93ID0gbmV3IFRnZFBhaW50ZXJTaGFkb3coY29udGV4dCwge1xcblxcdFxcdGNhbWVyYTogbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQpLFxcblxcdFxcdG1lc2hlcyxcXG5cXHRcXHRyZXNvbHV0aW9uOiAyMDQ4LFxcblxcdH0pXFxuXFx0Ly8gVGhlIGxpZ2h0IGNhbWVyYSBsb29rcyB0b3dhcmQgaXRzIC1aIGF4aXMuXFxuXFx0Y29uc3QgW2x4LCBseSwgbHpdID0gc2hhZG93LmNhbWVyYS50cmFuc2ZvLmF4aXNaXFxuXFx0Y29uc3QgZmlsdGVyID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxcblxcdFxcdHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxcblxcdFxcdHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzpcXG5cXHRcXHRcXHRkZWZlcnJlZC50ZXh0dXJlTWV0YWxsaWNSb3VnaG5lc3NTcGVjdWxhckJha2VkQU8sXFxuXFx0XFx0c2t5Ym94VGV4dHVyZTogXFxcIiNjY2NcXFwiLFxcblxcdFxcdGxpZ2h0OiBuZXcgVGdkTGlnaHQoeyBjb2xvcjogWzEsIDEsIDEsIDFdLCBkaXJlY3Rpb246IFstbHgsIC1seSwgLWx6XSB9KSxcXG5cXHRcXHRzaGFkb3c6IHsgY2FtZXJhOiBzaGFkb3cuY2FtZXJhLCB0ZXh0dXJlOiBzaGFkb3cudGV4dHVyZSB9LFxcblxcdFxcdC8vIExpZ2h0IHJpZGdlcyBhbmQgZGFyayB2YWxsZXlzIHJldmVhbCB0aGUgZWRnZXMgb2YgdGhlIGZhY2VzLlxcblxcdFxcdGNhdml0eTogeyByaWRnZTogMSwgdmFsbGV5OiAxIH0sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXFxuXFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAwXFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbiguLi50YXJnZXQpXFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHtcXG5cXHRcXHRwb3NpdGlvbjogWzAsIDIsIDZdLFxcblxcdH0pLmxvb2tBdChbMCwgMCwgMF0pLm9yaWVudGF0aW9uXFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdHNoYWRvdyxcXG5cXHRcXHRkZWZlcnJlZCxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHRibGVuZDogXFxcImFscGhhXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHR0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxcblxcdFxcdFxcdFxcdFxcdGZpbHRlcnM6IFtmaWx0ZXJdLFxcblxcdFxcdFxcdFxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSksXFxuXFx0XFx0KF90aW1lLCBkZWx0YSkgPT4ge1xcblxcdFxcdFxcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRZKGRlbHRhICogMC41KVxcblxcdFxcdFxcdHNvbGlkLnRyYW5zZm8ub3JiaXRBcm91bmRYKGRlbHRhICogMC4zKVxcblxcdFxcdH0sXFxuXFx0KVxcblxcdGNvbnRleHQucGxheSgpXFxufVwiLFwibWFrZVNoYWRvd0NhbWVyYSgpXCI6XCIvKipcXG4gKiBUaGUgbGlnaHQgaXMgYXQgdGhlIHRvcCBsZWZ0IG9mIHRoZSBzb2xpZCwgaW4gZnJvbnQgb2YgaXQsXFxuICogYW5kIGxvb2tzIGF0IGB0YXJnZXRgLlxcbiAqL1xcbmZ1bmN0aW9uIG1ha2VTaGFkb3dDYW1lcmEodGFyZ2V0OiBBcnJheU51bWJlcjMpIHtcXG5cXHRjb25zdCBwb3NpdGlvbiA9IG5ldyBUZ2RWZWMzKC00LCA2LCAzKVxcblxcdGNvbnN0IGRpc3RhbmNlID0gbmV3IFRnZFZlYzMocG9zaXRpb24pLnN1YnRyYWN0KG5ldyBUZ2RWZWMzKHRhcmdldCkpLnNpemVcXG5cXHRjb25zdCBsaWdodCA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoe1xcblxcdFxcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgZGlzdGFuY2U6IDAsIHBvc2l0aW9uIH0pLFxcblxcdFxcdC8vIEhhbGYgb2YgdGhlIGhlaWdodCBvZiB0aGUgdmlzaWJsZSBhcmVhLlxcblxcdFxcdHNwYWNlSGVpZ2h0OiAzLFxcblxcdFxcdG5lYXI6IE1hdGgubWF4KDAuMSwgZGlzdGFuY2UgLSA0KSxcXG5cXHRcXHRmYXI6IGRpc3RhbmNlICsgOCxcXG5cXHR9KVxcblxcdGxpZ2h0LnRyYW5zZm8ubG9va0F0KHRhcmdldClcXG5cXHQvLyBTcXVhcmUgc2hhZG93IHRleHR1cmUuXFxuXFx0bGlnaHQuc2NyZWVuV2lkdGggPSAxXFxuXFx0bGlnaHQuc2NyZWVuSGVpZ2h0ID0gMVxcblxcdHJldHVybiBsaWdodFxcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBBcnJheU51bWJlcjMsXFxuXFx0dHlwZSBBcnJheU51bWJlcjQsXFxuXFx0VGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RGaWx0ZXJEZWZlcnJlZFNoYWRpbmcsXFxuXFx0VGdkR2VvbWV0cnlEb2RlY2FoZWRyb24sXFxuXFx0VGdkR2VvbWV0cnlQbGFuZSxcXG5cXHRUZ2RMaWdodCxcXG5cXHRUZ2RNYXRlcmlhbEZsYXQsXFxuXFx0dHlwZSBUZ2RNZXNoV2l0aFRleHR1cmVzLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxcblxcdFRnZFBhaW50ZXJGaWx0ZXIsXFxuXFx0VGdkUGFpbnRlclNoYWRvdyxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVHJhbnNmbyxcXG5cXHRUZ2RWZWMzLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuXFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcblxcbmNvbnN0IEJBQ0tHUk9VTkQ6IEFycmF5TnVtYmVyNCA9IFswLjY4LCAwLjg1LCAxLCAxXVxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IHNvbGlkOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlEb2RlY2FoZWRyb24oeyBzY2FsZTogMSB9KSxcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IHBvc2l0aW9uOiBbMCwgMS41LCAwXSB9KSxcXG5cXHRcXHR2aXNpYmxlOiB0cnVlLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IFswLjYsIDAuNCwgMC45LCAxXSB9KSxcXG5cXHR9XFxuXFx0Ly8gVGhlIGZsb29yIHJlY2VpdmVzIHRoZSBzaGFkb3cgb2YgdGhlIHNvbGlkLlxcblxcdGNvbnN0IGZsb29yOiBUZ2RNZXNoV2l0aFRleHR1cmVzID0ge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlQbGFuZSh7XFxuXFx0XFx0XFx0c2l6ZVg6IDIwLFxcblxcdFxcdFxcdHNpemVZOiAyMCxcXG5cXHRcXHRcXHR2ZWNYOiBbMSwgMCwgMF0sXFxuXFx0XFx0XFx0dmVjWTogWzAsIDAsIC0xXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbygpLFxcblxcdFxcdHZpc2libGU6IHRydWUsXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogQkFDS0dST1VORCB9KSxcXG5cXHR9XFxuXFx0Y29uc3QgbWVzaGVzID0gW3NvbGlkLCBmbG9vcl1cXG5cXHRjb25zdCBkZWZlcnJlZCA9IG5ldyBUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHsgbWVzaGVzIH0pXFxuXFx0Y29uc3QgdGFyZ2V0OiBBcnJheU51bWJlcjMgPSBbMCwgMSwgMF1cXG5cXHRjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XFxuXFx0XFx0Y2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldCksXFxuXFx0XFx0bWVzaGVzLFxcblxcdFxcdHJlc29sdXRpb246IDIwNDgsXFxuXFx0fSlcXG5cXHQvLyBUaGUgbGlnaHQgY2FtZXJhIGxvb2tzIHRvd2FyZCBpdHMgLVogYXhpcy5cXG5cXHRjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcXG5cXHRjb25zdCBmaWx0ZXIgPSBuZXcgVGdkRmlsdGVyRGVmZXJyZWRTaGFkaW5nKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlTm9ybWFsczogZGVmZXJyZWQudGV4dHVyZU5vcm1hbHMsXFxuXFx0XFx0dGV4dHVyZURlcHRoOiBkZWZlcnJlZC50ZXh0dXJlRGVwdGgsXFxuXFx0XFx0dGV4dHVyZU1ldGFsbGljUm91Z2huZXNzU3BlY3VsYXJCYWtlZEFPOlxcblxcdFxcdFxcdGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcXG5cXHRcXHRza3lib3hUZXh0dXJlOiBcXFwiI2NjY1xcXCIsXFxuXFx0XFx0bGlnaHQ6IG5ldyBUZ2RMaWdodCh7IGNvbG9yOiBbMSwgMSwgMSwgMV0sIGRpcmVjdGlvbjogWy1seCwgLWx5LCAtbHpdIH0pLFxcblxcdFxcdHNoYWRvdzogeyBjYW1lcmE6IHNoYWRvdy5jYW1lcmEsIHRleHR1cmU6IHNoYWRvdy50ZXh0dXJlIH0sXFxuXFx0XFx0Ly8gTGlnaHQgcmlkZ2VzIGFuZCBkYXJrIHZhbGxleXMgcmV2ZWFsIHRoZSBlZGdlcyBvZiB0aGUgZmFjZXMuXFxuXFx0XFx0Y2F2aXR5OiB7IHJpZGdlOiAxLCB2YWxsZXk6IDEgfSxcXG5cXHR9KVxcblxcdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAwLjFcXG5cXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAxMDBcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKC4uLnRhcmdldClcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gbmV3IFRnZFRyYW5zZm8oe1xcblxcdFxcdHBvc2l0aW9uOiBbMCwgMiwgNl0sXFxuXFx0fSkubG9va0F0KFswLCAwLCAwXSkub3JpZW50YXRpb25cXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0c2hhZG93LFxcblxcdFxcdGRlZmVycmVkLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogQkFDS0dST1VORCwgZGVwdGg6IDEgfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdHRleHR1cmU6IGRlZmVycmVkLnRleHR1cmVBbGJlZG8sXFxuXFx0XFx0XFx0XFx0XFx0ZmlsdGVyczogW2ZpbHRlcl0sXFxuXFx0XFx0XFx0XFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHRcXHQoX3RpbWUsIGRlbHRhKSA9PiB7XFxuXFx0XFx0XFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjUpXFxuXFx0XFx0XFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFgoZGVsdGEgKiAwLjMpXFxuXFx0XFx0fSxcXG5cXHQpXFxuXFx0Y29udGV4dC5wbGF5KClcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gY29udHJvbGxlcj17eyBpbmVydGlhT3JiaXQ6IDEwMDAgfX0gLz5cXG59XFxuXFxuLyoqXFxuICogVGhlIGxpZ2h0IGlzIGF0IHRoZSB0b3AgbGVmdCBvZiB0aGUgc29saWQsIGluIGZyb250IG9mIGl0LFxcbiAqIGFuZCBsb29rcyBhdCBgdGFyZ2V0YC5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldDogQXJyYXlOdW1iZXIzKSB7XFxuXFx0Y29uc3QgcG9zaXRpb24gPSBuZXcgVGdkVmVjMygtNCwgNiwgMylcXG5cXHRjb25zdCBkaXN0YW5jZSA9IG5ldyBUZ2RWZWMzKHBvc2l0aW9uKS5zdWJ0cmFjdChuZXcgVGdkVmVjMyh0YXJnZXQpKS5zaXplXFxuXFx0Y29uc3QgbGlnaHQgPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHtcXG5cXHRcXHR0cmFuc2ZvOiBuZXcgVGdkVHJhbnNmbyh7IGRpc3RhbmNlOiAwLCBwb3NpdGlvbiB9KSxcXG5cXHRcXHQvLyBIYWxmIG9mIHRoZSBoZWlnaHQgb2YgdGhlIHZpc2libGUgYXJlYS5cXG5cXHRcXHRzcGFjZUhlaWdodDogMyxcXG5cXHRcXHRuZWFyOiBNYXRoLm1heCgwLjEsIGRpc3RhbmNlIC0gNCksXFxuXFx0XFx0ZmFyOiBkaXN0YW5jZSArIDgsXFxuXFx0fSlcXG5cXHRsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXFxuXFx0Ly8gU3F1YXJlIHNoYWRvdyB0ZXh0dXJlLlxcblxcdGxpZ2h0LnNjcmVlbldpZHRoID0gMVxcblxcdGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcXG5cXHRyZXR1cm4gbGlnaHRcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgQXJyYXlOdW1iZXIzLFxuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0VGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyxcblx0VGdkR2VvbWV0cnlEb2RlY2FoZWRyb24sXG5cdFRnZEdlb21ldHJ5UGxhbmUsXG5cdFRnZExpZ2h0LFxuXHRUZ2RNYXRlcmlhbEZsYXQsXG5cdHR5cGUgVGdkTWVzaFdpdGhUZXh0dXJlcyxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyRGVmZXJyZWRTaGFkaW5nLFxuXHRUZ2RQYWludGVyRmlsdGVyLFxuXHRUZ2RQYWludGVyU2hhZG93LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRyYW5zZm8sXG5cdFRnZFZlYzMsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5cbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuXG5jb25zdCBCQUNLR1JPVU5EOiBBcnJheU51bWJlcjQgPSBbMC42OCwgMC44NSwgMSwgMV1cblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0Y29uc3Qgc29saWQ6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XG5cdFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeURvZGVjYWhlZHJvbih7IHNjYWxlOiAxIH0pLFxuXHRcdHRyYW5zZm86IG5ldyBUZ2RUcmFuc2ZvKHsgcG9zaXRpb246IFswLCAxLjUsIDBdIH0pLFxuXHRcdHZpc2libGU6IHRydWUsXG5cdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZsYXQoeyBjb2xvcjogWzAuNiwgMC40LCAwLjksIDFdIH0pLFxuXHR9XG5cdC8vIFRoZSBmbG9vciByZWNlaXZlcyB0aGUgc2hhZG93IG9mIHRoZSBzb2xpZC5cblx0Y29uc3QgZmxvb3I6IFRnZE1lc2hXaXRoVGV4dHVyZXMgPSB7XG5cdFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeVBsYW5lKHtcblx0XHRcdHNpemVYOiAyMCxcblx0XHRcdHNpemVZOiAyMCxcblx0XHRcdHZlY1g6IFsxLCAwLCAwXSxcblx0XHRcdHZlY1k6IFswLCAwLCAtMV0sXG5cdFx0fSksXG5cdFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oKSxcblx0XHR2aXNpYmxlOiB0cnVlLFxuXHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGbGF0KHsgY29sb3I6IEJBQ0tHUk9VTkQgfSksXG5cdH1cblx0Y29uc3QgbWVzaGVzID0gW3NvbGlkLCBmbG9vcl1cblx0Y29uc3QgZGVmZXJyZWQgPSBuZXcgVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7IG1lc2hlcyB9KVxuXHRjb25zdCB0YXJnZXQ6IEFycmF5TnVtYmVyMyA9IFswLCAxLCAwXVxuXHRjb25zdCBzaGFkb3cgPSBuZXcgVGdkUGFpbnRlclNoYWRvdyhjb250ZXh0LCB7XG5cdFx0Y2FtZXJhOiBtYWtlU2hhZG93Q2FtZXJhKHRhcmdldCksXG5cdFx0bWVzaGVzLFxuXHRcdHJlc29sdXRpb246IDIwNDgsXG5cdH0pXG5cdC8vIFRoZSBsaWdodCBjYW1lcmEgbG9va3MgdG93YXJkIGl0cyAtWiBheGlzLlxuXHRjb25zdCBbbHgsIGx5LCBsel0gPSBzaGFkb3cuY2FtZXJhLnRyYW5zZm8uYXhpc1pcblx0Y29uc3QgZmlsdGVyID0gbmV3IFRnZEZpbHRlckRlZmVycmVkU2hhZGluZyhjb250ZXh0LCB7XG5cdFx0dGV4dHVyZU5vcm1hbHM6IGRlZmVycmVkLnRleHR1cmVOb3JtYWxzLFxuXHRcdHRleHR1cmVEZXB0aDogZGVmZXJyZWQudGV4dHVyZURlcHRoLFxuXHRcdHRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTzpcblx0XHRcdGRlZmVycmVkLnRleHR1cmVNZXRhbGxpY1JvdWdobmVzc1NwZWN1bGFyQmFrZWRBTyxcblx0XHRza3lib3hUZXh0dXJlOiBcIiNjY2NcIixcblx0XHRsaWdodDogbmV3IFRnZExpZ2h0KHsgY29sb3I6IFsxLCAxLCAxLCAxXSwgZGlyZWN0aW9uOiBbLWx4LCAtbHksIC1sel0gfSksXG5cdFx0c2hhZG93OiB7IGNhbWVyYTogc2hhZG93LmNhbWVyYSwgdGV4dHVyZTogc2hhZG93LnRleHR1cmUgfSxcblx0XHQvLyBMaWdodCByaWRnZXMgYW5kIGRhcmsgdmFsbGV5cyByZXZlYWwgdGhlIGVkZ2VzIG9mIHRoZSBmYWNlcy5cblx0XHRjYXZpdHk6IHsgcmlkZ2U6IDEsIHZhbGxleTogMSB9LFxuXHR9KVxuXHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMC4xXG5cdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwMFxuXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKC4uLnRhcmdldClcblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IG5ldyBUZ2RUcmFuc2ZvKHtcblx0XHRwb3NpdGlvbjogWzAsIDIsIDZdLFxuXHR9KS5sb29rQXQoWzAsIDAsIDBdKS5vcmllbnRhdGlvblxuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDQsIDQpXG5cdGNvbnRleHQuYWRkKFxuXHRcdHNoYWRvdyxcblx0XHRkZWZlcnJlZCxcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IEJBQ0tHUk9VTkQsIGRlcHRoOiAxIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwib2ZmXCIsXG5cdFx0XHRjdWxsOiBcIm9mZlwiLFxuXHRcdFx0YmxlbmQ6IFwiYWxwaGFcIixcblx0XHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcblx0XHRcdFx0XHR0ZXh0dXJlOiBkZWZlcnJlZC50ZXh0dXJlQWxiZWRvLFxuXHRcdFx0XHRcdGZpbHRlcnM6IFtmaWx0ZXJdLFxuXHRcdFx0XHRcdGZsaXBZOiB0cnVlLFxuXHRcdFx0XHR9KSxcblx0XHRcdF0sXG5cdFx0fSksXG5cdFx0KF90aW1lLCBkZWx0YSkgPT4ge1xuXHRcdFx0c29saWQudHJhbnNmby5vcmJpdEFyb3VuZFkoZGVsdGEgKiAwLjUpXG5cdFx0XHRzb2xpZC50cmFuc2ZvLm9yYml0QXJvdW5kWChkZWx0YSAqIDAuMylcblx0XHR9LFxuXHQpXG5cdGNvbnRleHQucGxheSgpXG59XG4vLyAjZW5kXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSBjb250cm9sbGVyPXt7IGluZXJ0aWFPcmJpdDogMTAwMCB9fSAvPlxufVxuXG4vLyAjYmVnaW4gbWFrZVNoYWRvd0NhbWVyYSgpXG4vKipcbiAqIFRoZSBsaWdodCBpcyBhdCB0aGUgdG9wIGxlZnQgb2YgdGhlIHNvbGlkLCBpbiBmcm9udCBvZiBpdCxcbiAqIGFuZCBsb29rcyBhdCBgdGFyZ2V0YC5cbiAqL1xuZnVuY3Rpb24gbWFrZVNoYWRvd0NhbWVyYSh0YXJnZXQ6IEFycmF5TnVtYmVyMykge1xuXHRjb25zdCBwb3NpdGlvbiA9IG5ldyBUZ2RWZWMzKC00LCA2LCAzKVxuXHRjb25zdCBkaXN0YW5jZSA9IG5ldyBUZ2RWZWMzKHBvc2l0aW9uKS5zdWJ0cmFjdChuZXcgVGdkVmVjMyh0YXJnZXQpKS5zaXplXG5cdGNvbnN0IGxpZ2h0ID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7XG5cdFx0dHJhbnNmbzogbmV3IFRnZFRyYW5zZm8oeyBkaXN0YW5jZTogMCwgcG9zaXRpb24gfSksXG5cdFx0Ly8gSGFsZiBvZiB0aGUgaGVpZ2h0IG9mIHRoZSB2aXNpYmxlIGFyZWEuXG5cdFx0c3BhY2VIZWlnaHQ6IDMsXG5cdFx0bmVhcjogTWF0aC5tYXgoMC4xLCBkaXN0YW5jZSAtIDQpLFxuXHRcdGZhcjogZGlzdGFuY2UgKyA4LFxuXHR9KVxuXHRsaWdodC50cmFuc2ZvLmxvb2tBdCh0YXJnZXQpXG5cdC8vIFNxdWFyZSBzaGFkb3cgdGV4dHVyZS5cblx0bGlnaHQuc2NyZWVuV2lkdGggPSAxXG5cdGxpZ2h0LnNjcmVlbkhlaWdodCA9IDFcblx0cmV0dXJuIGxpZ2h0XG59XG4vLyAjZW5kXG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENhbWVyYU9ydGhvZ3JhcGhpYyIsIlRnZEZpbHRlckRlZmVycmVkU2hhZGluZyIsIlRnZEdlb21ldHJ5RG9kZWNhaGVkcm9uIiwiVGdkR2VvbWV0cnlQbGFuZSIsIlRnZExpZ2h0IiwiVGdkTWF0ZXJpYWxGbGF0IiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckRlZmVycmVkU2hhZGluZyIsIlRnZFBhaW50ZXJGaWx0ZXIiLCJUZ2RQYWludGVyU2hhZG93IiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVHJhbnNmbyIsIlRnZFZlYzMiLCJWaWV3IiwiQkFDS0dST1VORCIsImluaXQiLCJjb250ZXh0IiwiX2NvbnRleHRfY2FtZXJhX3RyYW5zZm8iLCJzb2xpZCIsImZsb29yIiwibWVzaGVzIiwiZGVmZXJyZWQiLCJ0YXJnZXQiLCJzaGFkb3ciLCJtYWtlU2hhZG93Q2FtZXJhIiwiX3NoYWRvd19jYW1lcmFfdHJhbnNmb19heGlzWiIsImx4IiwibHkiLCJseiIsImZpbHRlciIsIl90aW1lIiwiZGVsdGEiLCJwb3NpdGlvbiIsImRpc3RhbmNlIiwibGlnaHQiLCJNYXRoIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDbkI7QUFFOUIsSUFBTUUsUUFBUTtJQUFDLGFBQVk7SUFBNnpFLHNCQUFxQjtBQUFrb0I7QUFDLytGLElBQU1DLE9BQU87QUFFRSxTQUFTQztJQUNwQixxQkFBTzs7MEJBQ0gsa0RBQUM7Z0JBQUksV0FBVTswQkFBWSxnRUFBQ0gsc0NBQUlBOzs7Ozs7Ozs7OzBCQUNoQyxrREFBQ0QscURBQVFBO2dCQUFDLE9BQU9FO2dCQUFPLE1BQU1DOzs7Ozs7OztBQUV0Qzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNJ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