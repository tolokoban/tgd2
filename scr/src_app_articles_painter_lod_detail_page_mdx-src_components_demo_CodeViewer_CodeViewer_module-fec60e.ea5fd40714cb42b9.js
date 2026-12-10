"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_lod_detail_page_mdx-src_components_demo_CodeViewer_CodeViewer_module-fec60e"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
35825(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(52003);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n\tcontext.camera.transfo.distance = 14;\n\tcontext.camera.near = 1e-2;\n\tcontext.camera.far = 20;\n\tconst color: ArrayNumber4 = [0.9, 0.5, 0.1, 1];\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\tconst COLORS: ArrayNumber4[] = tgdColorMakeHueWheel({\n\t\tsteps: 8,\n\t}).map((color) => [color.R, color.G, color.B, 1] as ArrayNumber4);\n\tconst materials = [0, 1, 2, 3, 4, 5].map(\n\t\t(level) =>\n\t\t\tnew TgdMaterialGlobal({\n\t\t\t\tcolor: COLORS[level],\n\t\t\t\tambientColor: skybox,\n\t\t\t}),\n\t);\n\tconst clear = new TgdPainterClear(context, { color: [0.3, 0.3, 0.3, 1] });\n\tconst bbox: {\n\t\tmin: Readonly<ArrayNumber3>;\n\t\tmax: Readonly<ArrayNumber3>;\n\t} = {\n\t\tmin: [-1.31195, -1.39747, -1.06093],\n\t\tmax: [1.312, 1.2265, 1.563],\n\t};\n\tconst lod = new TgdPainterLOD(context, {\n\t\tbbox,\n\t\tasync factory(x: number, y: number, z: number, level: number) {\n\t\t\tconst asset: TgdDataGlb | null = await loadGLB(x, y, z, level);\n\t\t\tif (!asset) return null;\n\n\t\t\treturn new TgdPainterMeshGltf(context, {\n\t\t\t\tasset,\n\t\t\t\tmaterial: materials[level],\n\t\t\t});\n\t\t},\n\t\tsubdivisions: 1,\n\t\t// subdivisions: 3,\n\t\t// surfaceThreshold: 0.8,\n\t});\n\tconst points = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {\n\t\tconst point = new TgdPainterDebugPoint(context);\n\t\tconst [R, G, B, A] = COLORS[i];\n\t\tpoint.color.x = R;\n\t\tpoint.color.y = G;\n\t\tpoint.color.z = B;\n\t\tpoint.color.w = A;\n\t\treturn point;\n\t});\n\tconst group = new TgdPainterGroup(points);\n\tconst wireCube = new WireCube(context);\n\tgroup.add(wireCube);\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tchildren: [lod, group],\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tcull: webglPresetCull.back,\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\t// const { transfo } = context.camera\n\t\t\t// transfo.setEulerRotation(\n\t\t\t// \tMath.sin(time) * 30,\n\t\t\t// \tMath.sin(time * 1.182) * 40,\n\t\t\t// \t0,\n\t\t\t// )\n\t\t\tconst bbox = {\n\t\t\t\tmin: [0.000025000000000052758, -1.39747, 0.251035],\n\t\t\t\tmax: [1.312, -0.08548500000000003, 1.563],\n\t\t\t};\n\t\t\tconst [x0, y0, z0] = bbox.min;\n\t\t\tconst [x1, y1, z1] = bbox.max;\n\t\t\tconst corners: ArrayNumber3[] = [\n\t\t\t\t[x0, y0, z0],\n\t\t\t\t[x0, y1, z0],\n\t\t\t\t[x1, y0, z0],\n\t\t\t\t[x1, y1, z0],\n\t\t\t\t[x0, y0, z1],\n\t\t\t\t[x0, y1, z1],\n\t\t\t\t[x1, y0, z1],\n\t\t\t\t[x1, y1, z1],\n\t\t\t];\n\t\t\tlet ptr = 0;\n\t\t\tfor (let i = 0; i < 8; i++) {\n\t\t\t\tconst [x, y, z, w] = context.camera.apply(corners[i]);\n\t\t\t\tconst painter = points[i];\n\t\t\t\tpainter.x = x;\n\t\t\t\tpainter.y = y;\n\t\t\t\tpainter.z = z;\n\t\t\t\tpainter.w = w;\n\t\t\t\tconst { data } = wireCube;\n\t\t\t\tdata[ptr++] = x;\n\t\t\t\tdata[ptr++] = y;\n\t\t\t\tdata[ptr++] = z;\n\t\t\t\tdata[ptr++] = w;\n\t\t\t}\n\t\t}),\n\t);\n\tcontext.inputs.keyboard.eventKeyPress.addListener((evt) => {\n\t\tif (evt.key === \"d\") {\n\t\t\tlod.debug();\n\t\t}\n\t});\n\tcontext.paint();\n}"
};
var FULL = "import {\n\ttype ArrayNumber3,\n\ttype ArrayNumber4,\n\ttype TgdContext,\n\ttype TgdDataGlb,\n\tTgdMaterialGlobal,\n\tTgdPainterClear,\n\tTgdPainterDebugPoint,\n\tTgdPainterGroup,\n\tTgdPainterLOD,\n\tTgdPainterLogic,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\tTgdTextureCube,\n\ttgdColorMakeHueWheel,\n\ttgdLoadGlb,\n\twebglPresetCull,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport NegX from \"@/assets/cubemap/sky/contrast/negX.webp\";\nimport NegY from \"@/assets/cubemap/sky/contrast/negY.webp\";\nimport NegZ from \"@/assets/cubemap/sky/contrast/negZ.webp\";\nimport PosX from \"@/assets/cubemap/sky/contrast/posX.webp\";\nimport PosY from \"@/assets/cubemap/sky/contrast/posY.webp\";\nimport PosZ from \"@/assets/cubemap/sky/contrast/posZ.webp\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport { WireCube } from \"./wire-cube\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.transfo.distance = 14;\n\tcontext.camera.near = 1e-2;\n\tcontext.camera.far = 20;\n\tconst color: ArrayNumber4 = [0.9, 0.5, 0.1, 1];\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.posX,\n\t\timagePosY: assets.image.posY,\n\t\timagePosZ: assets.image.posZ,\n\t\timageNegX: assets.image.negX,\n\t\timageNegY: assets.image.negY,\n\t\timageNegZ: assets.image.negZ,\n\t});\n\tconst COLORS: ArrayNumber4[] = tgdColorMakeHueWheel({\n\t\tsteps: 8,\n\t}).map((color) => [color.R, color.G, color.B, 1] as ArrayNumber4);\n\tconst materials = [0, 1, 2, 3, 4, 5].map(\n\t\t(level) =>\n\t\t\tnew TgdMaterialGlobal({\n\t\t\t\tcolor: COLORS[level],\n\t\t\t\tambientColor: skybox,\n\t\t\t}),\n\t);\n\tconst clear = new TgdPainterClear(context, { color: [0.3, 0.3, 0.3, 1] });\n\tconst bbox: {\n\t\tmin: Readonly<ArrayNumber3>;\n\t\tmax: Readonly<ArrayNumber3>;\n\t} = {\n\t\tmin: [-1.31195, -1.39747, -1.06093],\n\t\tmax: [1.312, 1.2265, 1.563],\n\t};\n\tconst lod = new TgdPainterLOD(context, {\n\t\tbbox,\n\t\tasync factory(x: number, y: number, z: number, level: number) {\n\t\t\tconst asset: TgdDataGlb | null = await loadGLB(x, y, z, level);\n\t\t\tif (!asset) return null;\n\n\t\t\treturn new TgdPainterMeshGltf(context, {\n\t\t\t\tasset,\n\t\t\t\tmaterial: materials[level],\n\t\t\t});\n\t\t},\n\t\tsubdivisions: 1,\n\t\t// subdivisions: 3,\n\t\t// surfaceThreshold: 0.8,\n\t});\n\tconst points = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {\n\t\tconst point = new TgdPainterDebugPoint(context);\n\t\tconst [R, G, B, A] = COLORS[i];\n\t\tpoint.color.x = R;\n\t\tpoint.color.y = G;\n\t\tpoint.color.z = B;\n\t\tpoint.color.w = A;\n\t\treturn point;\n\t});\n\tconst group = new TgdPainterGroup(points);\n\tconst wireCube = new WireCube(context);\n\tgroup.add(wireCube);\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tchildren: [lod, group],\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tcull: webglPresetCull.back,\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\t// const { transfo } = context.camera\n\t\t\t// transfo.setEulerRotation(\n\t\t\t// \tMath.sin(time) * 30,\n\t\t\t// \tMath.sin(time * 1.182) * 40,\n\t\t\t// \t0,\n\t\t\t// )\n\t\t\tconst bbox = {\n\t\t\t\tmin: [0.000025000000000052758, -1.39747, 0.251035],\n\t\t\t\tmax: [1.312, -0.08548500000000003, 1.563],\n\t\t\t};\n\t\t\tconst [x0, y0, z0] = bbox.min;\n\t\t\tconst [x1, y1, z1] = bbox.max;\n\t\t\tconst corners: ArrayNumber3[] = [\n\t\t\t\t[x0, y0, z0],\n\t\t\t\t[x0, y1, z0],\n\t\t\t\t[x1, y0, z0],\n\t\t\t\t[x1, y1, z0],\n\t\t\t\t[x0, y0, z1],\n\t\t\t\t[x0, y1, z1],\n\t\t\t\t[x1, y0, z1],\n\t\t\t\t[x1, y1, z1],\n\t\t\t];\n\t\t\tlet ptr = 0;\n\t\t\tfor (let i = 0; i < 8; i++) {\n\t\t\t\tconst [x, y, z, w] = context.camera.apply(corners[i]);\n\t\t\t\tconst painter = points[i];\n\t\t\t\tpainter.x = x;\n\t\t\t\tpainter.y = y;\n\t\t\t\tpainter.z = z;\n\t\t\t\tpainter.w = w;\n\t\t\t\tconst { data } = wireCube;\n\t\t\t\tdata[ptr++] = x;\n\t\t\t\tdata[ptr++] = y;\n\t\t\t\tdata[ptr++] = z;\n\t\t\t\tdata[ptr++] = w;\n\t\t\t}\n\t\t}),\n\t);\n\tcontext.inputs.keyboard.eventKeyPress.addListener((evt) => {\n\t\tif (evt.key === \"d\") {\n\t\t\tlod.debug();\n\t\t}\n\t});\n\tcontext.paint();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\tposX: PosX,\n\t\t\t\t\tposY: PosY,\n\t\t\t\t\tposZ: PosZ,\n\t\t\t\t\tnegX: NegX,\n\t\t\t\t\tnegY: NegY,\n\t\t\t\t\tnegZ: NegZ,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tgizmo\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\tinertiaZoom: 1000,\n\t\t\t\tspeedZoom: 0.8,\n\t\t\t}}\n\t\t/>\n\t);\n}\n\nfunction toBin(value: number, level: number): string {\n\treturn value.toString(2).padStart(level, \"0\");\n}\n\nasync function loadGLB(\n\tx: number,\n\ty: number,\n\tz: number,\n\tlevel: number,\n): Promise<TgdDataGlb | null> {\n\tconst url =\n\t\tlevel === 0\n\t\t\t? \"./assets/lod/Octree.glb\"\n\t\t\t: `./assets/lod/Octree${toBin(x, level)}${toBin(y, level)}${toBin(z, level)}.glb`;\n\tconsole.log(\"Loading LOD block:\", url);\n\tconst asset = await tgdLoadGlb(url);\n\treturn asset;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
52003(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _assets_cubemap_sky_contrast_negX_webp__rspack_import_2 = __webpack_require__(28814);
/* import */ var _assets_cubemap_sky_contrast_negY_webp__rspack_import_3 = __webpack_require__(51561);
/* import */ var _assets_cubemap_sky_contrast_negZ_webp__rspack_import_4 = __webpack_require__(30892);
/* import */ var _assets_cubemap_sky_contrast_posX_webp__rspack_import_5 = __webpack_require__(10618);
/* import */ var _assets_cubemap_sky_contrast_posY_webp__rspack_import_6 = __webpack_require__(24645);
/* import */ var _assets_cubemap_sky_contrast_posZ_webp__rspack_import_7 = __webpack_require__(85720);
/* import */ var _components_demo_Tgd__rspack_import_8 = __webpack_require__(43475);
/* import */ var _wire_cube__rspack_import_9 = __webpack_require__(56510);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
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
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype), d = Object.defineProperty;
    return d(g, "next", {
        value: verb(0)
    }), d(g, "throw", {
        value: verb(1)
    }), d(g, "return", {
        value: verb(2)
    }), typeof Symbol === "function" && d(g, Symbol.iterator, {
        value: function() {
            return this;
        }
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}










// #begin
function init(context, assets) {
    context.camera.transfo.distance = 14;
    context.camera.near = 1e-2;
    context.camera.far = 20;
    var color = [
        0.9,
        0.5,
        0.1,
        1
    ];
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.posX,
        imagePosY: assets.image.posY,
        imagePosZ: assets.image.posZ,
        imageNegX: assets.image.negX,
        imageNegY: assets.image.negY,
        imageNegZ: assets.image.negZ
    });
    var COLORS = (0,_tolokoban_tgd__rspack_import_1.tgdColorMakeHueWheel)({
        steps: 8
    }).map(function(color) {
        return [
            color.R,
            color.G,
            color.B,
            1
        ];
    });
    var materials = [
        0,
        1,
        2,
        3,
        4,
        5
    ].map(function(level) {
        return new _tolokoban_tgd__rspack_import_1.TgdMaterialGlobal({
            color: COLORS[level],
            ambientColor: skybox
        });
    });
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ]
    });
    var bbox = {
        min: [
            -1.31195,
            -1.39747,
            -1.06093
        ],
        max: [
            1.312,
            1.2265,
            1.563
        ]
    };
    var lod = new _tolokoban_tgd__rspack_import_1.TgdPainterLOD(context, {
        bbox: bbox,
        factory: function factory(x, y, z, level) {
            return _async_to_generator(function() {
                var asset;
                return _ts_generator(this, function(_state) {
                    switch(_state.label){
                        case 0:
                            return [
                                4,
                                loadGLB(x, y, z, level)
                            ];
                        case 1:
                            asset = _state.sent();
                            if (!asset) return [
                                2,
                                null
                            ];
                            return [
                                2,
                                new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
                                    asset: asset,
                                    material: materials[level]
                                })
                            ];
                    }
                });
            })();
        },
        subdivisions: 1
    });
    var points = [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
    ].map(function(i) {
        var point = new _tolokoban_tgd__rspack_import_1.TgdPainterDebugPoint(context);
        var _COLORS_i = _sliced_to_array(COLORS[i], 4), R = _COLORS_i[0], G = _COLORS_i[1], B = _COLORS_i[2], A = _COLORS_i[3];
        point.color.x = R;
        point.color.y = G;
        point.color.z = B;
        point.color.w = A;
        return point;
    });
    var group = new _tolokoban_tgd__rspack_import_1.TgdPainterGroup(points);
    var wireCube = new _wire_cube__rspack_import_9.WireCube(context);
    group.add(wireCube);
    context.add(clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        children: [
            lod,
            group
        ],
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        cull: _tolokoban_tgd__rspack_import_1.webglPresetCull.back
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time) {
        // const { transfo } = context.camera
        // transfo.setEulerRotation(
        // 	Math.sin(time) * 30,
        // 	Math.sin(time * 1.182) * 40,
        // 	0,
        // )
        var bbox = {
            min: [
                0.000025000000000052758,
                -1.39747,
                0.251035
            ],
            max: [
                1.312,
                -0.08548500000000003,
                1.563
            ]
        };
        var _bbox_min = _sliced_to_array(bbox.min, 3), x0 = _bbox_min[0], y0 = _bbox_min[1], z0 = _bbox_min[2];
        var _bbox_max = _sliced_to_array(bbox.max, 3), x1 = _bbox_max[0], y1 = _bbox_max[1], z1 = _bbox_max[2];
        var corners = [
            [
                x0,
                y0,
                z0
            ],
            [
                x0,
                y1,
                z0
            ],
            [
                x1,
                y0,
                z0
            ],
            [
                x1,
                y1,
                z0
            ],
            [
                x0,
                y0,
                z1
            ],
            [
                x0,
                y1,
                z1
            ],
            [
                x1,
                y0,
                z1
            ],
            [
                x1,
                y1,
                z1
            ]
        ];
        var ptr = 0;
        for(var i = 0; i < 8; i++){
            var _context_camera_apply = _sliced_to_array(context.camera.apply(corners[i]), 4), x = _context_camera_apply[0], y = _context_camera_apply[1], z = _context_camera_apply[2], w = _context_camera_apply[3];
            var painter = points[i];
            painter.x = x;
            painter.y = y;
            painter.z = z;
            painter.w = w;
            var data = wireCube.data;
            data[ptr++] = x;
            data[ptr++] = y;
            data[ptr++] = z;
            data[ptr++] = w;
        }
    }));
    context.inputs.keyboard.eventKeyPress.addListener(function(evt) {
        if (evt.key === "d") {
            lod.debug();
        }
    });
    context.paint();
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_8["default"], {
        onReady: init,
        assets: {
            image: {
                posX: _assets_cubemap_sky_contrast_posX_webp__rspack_import_5,
                posY: _assets_cubemap_sky_contrast_posY_webp__rspack_import_6,
                posZ: _assets_cubemap_sky_contrast_posZ_webp__rspack_import_7,
                negX: _assets_cubemap_sky_contrast_negX_webp__rspack_import_2,
                negY: _assets_cubemap_sky_contrast_negY_webp__rspack_import_3,
                negZ: _assets_cubemap_sky_contrast_negZ_webp__rspack_import_4
            }
        },
        gizmo: true,
        controller: {
            inertiaOrbit: 1000,
            inertiaZoom: 1000,
            speedZoom: 0.8
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/_/main.demo/main.demo.tsx",
        lineNumber: 146,
        columnNumber: 3
    }, this);
}
function toBin(value, level) {
    return value.toString(2).padStart(level, "0");
}
function loadGLB(x, y, z, level) {
    return _async_to_generator(function() {
        var url, asset;
        return _ts_generator(this, function(_state) {
            switch(_state.label){
                case 0:
                    url = level === 0 ? "./assets/lod/Octree.glb" : "./assets/lod/Octree".concat(toBin(x, level)).concat(toBin(y, level)).concat(toBin(z, level), ".glb");
                    console.log("Loading LOD block:", url);
                    return [
                        4,
                        (0,_tolokoban_tgd__rspack_import_1.tgdLoadGlb)(url)
                    ];
                case 1:
                    asset = _state.sent();
                    return [
                        2,
                        asset
                    ];
            }
        });
    })();
}


},
56510(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  WireCube: () => (WireCube)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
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
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
}
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}

var EPSILON = 1e-1; // 1e-3
var X0 = -1 + EPSILON;
var X1 = +1 - EPSILON;
var Y0 = -1 + EPSILON;
var Y1 = +1 - EPSILON;
var Z0 = 0 + EPSILON;
var Z1 = +1 - EPSILON;
var WireCube = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(WireCube, TgdPainter);
    function WireCube(context) {
        _class_call_check(this, WireCube);
        var _this;
        _this = _call_super(this, WireCube), _define_property(_this, "context", void 0), // prettier-ignore
        _define_property(_this, "data", void 0), _define_property(_this, "prg", void 0), _define_property(_this, "dataset", void 0), _define_property(_this, "vao", void 0), _this.context = context, _this.data = new Float32Array([
            X0,
            Y0,
            Z0,
            1,
            X0,
            Y1,
            Z0,
            1,
            X1,
            Y0,
            Z0,
            1,
            X1,
            Y1,
            Z0,
            1,
            X0,
            Y0,
            Z1,
            1,
            X0,
            Y1,
            Z1,
            1,
            X1,
            Y0,
            Z1,
            1,
            X1,
            Y1,
            Z1,
            1
        ]);
        var prg = new _tolokoban_tgd__rspack_import_0.TgdProgram(context.gl, {
            vert: new _tolokoban_tgd__rspack_import_0.TgdShaderVertex({
                attributes: {
                    attPosition: "vec4"
                },
                mainCode: [
                    "gl_Position = attPosition;"
                ]
            }).code,
            frag: new _tolokoban_tgd__rspack_import_0.TgdShaderFragment({
                outputs: {
                    FragColor: "vec4"
                },
                mainCode: "FragColor = vec4(1, 1, 1, 0.5);"
            }).code
        });
        _this.prg = prg;
        var dataset = new _tolokoban_tgd__rspack_import_0.TgdDataset({
            attPosition: "vec4"
        }, {
            usage: "DYNAMIC_DRAW"
        });
        dataset.count = 8;
        _this.dataset = dataset;
        // prettier-ignore
        var elements = new Uint8Array([
            0,
            1,
            0,
            2,
            0,
            4,
            1,
            3,
            1,
            5,
            2,
            3,
            2,
            6,
            3,
            7,
            4,
            5,
            4,
            6,
            5,
            7,
            6,
            7
        ]);
        var vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, prg, [
            dataset
        ], elements);
        _this.vao = vao;
        prg.debug();
        return _this;
    }
    _create_class(WireCube, [
        {
            key: "delete",
            value: function _delete() {
                this.prg.delete();
                this.vao.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, data = _this.data, prg = _this.prg, vao = _this.vao, dataset = _this.dataset;
                prg.use();
                var gl = context.gl;
                dataset.data = data.buffer;
                vao.updateDataset(dataset);
                vao.bind();
                gl.drawElements(gl.LINES, 24, gl.UNSIGNED_BYTE, 0);
                vao.unbind();
            }
        }
    ]);
    return WireCube;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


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
20578(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(35825);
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
        h2: "h2",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdPainterLOD.html",
                        children: "TgdPainterLOD"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
                        lineNumber: 3,
                        columnNumber: 3
                    }, this),
                    " (second demo)"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Dynamic level of details."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Example"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Move the camera around to see how the mesh reacts."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/detail/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9sb2RfZGV0YWlsX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZS1mZWM2MGUuZWE1ZmQ0MDcxNGNiNDJiOS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9sb2QvZGV0YWlsL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9sb2QvZGV0YWlsL18vbWFpbi5kZW1vL21haW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvbG9kL2RldGFpbC9fL21haW4uZGVtby93aXJlLWN1YmUudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvbG9kL2RldGFpbC9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFpbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcImZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMTQ7XFxuXFx0Y29udGV4dC5jYW1lcmEubmVhciA9IDFlLTI7XFxuXFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMjA7XFxuXFx0Y29uc3QgY29sb3I6IEFycmF5TnVtYmVyNCA9IFswLjksIDAuNSwgMC4xLCAxXTtcXG5cXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcblxcdFxcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXFxuXFx0XFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcXG5cXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxcblxcdFxcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXFxuXFx0XFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcXG5cXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IENPTE9SUzogQXJyYXlOdW1iZXI0W10gPSB0Z2RDb2xvck1ha2VIdWVXaGVlbCh7XFxuXFx0XFx0c3RlcHM6IDgsXFxuXFx0fSkubWFwKChjb2xvcikgPT4gW2NvbG9yLlIsIGNvbG9yLkcsIGNvbG9yLkIsIDFdIGFzIEFycmF5TnVtYmVyNCk7XFxuXFx0Y29uc3QgbWF0ZXJpYWxzID0gWzAsIDEsIDIsIDMsIDQsIDVdLm1hcChcXG5cXHRcXHQobGV2ZWwpID0+XFxuXFx0XFx0XFx0bmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG5cXHRcXHRcXHRcXHRjb2xvcjogQ09MT1JTW2xldmVsXSxcXG5cXHRcXHRcXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHRcXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0gfSk7XFxuXFx0Y29uc3QgYmJveDoge1xcblxcdFxcdG1pbjogUmVhZG9ubHk8QXJyYXlOdW1iZXIzPjtcXG5cXHRcXHRtYXg6IFJlYWRvbmx5PEFycmF5TnVtYmVyMz47XFxuXFx0fSA9IHtcXG5cXHRcXHRtaW46IFstMS4zMTE5NSwgLTEuMzk3NDcsIC0xLjA2MDkzXSxcXG5cXHRcXHRtYXg6IFsxLjMxMiwgMS4yMjY1LCAxLjU2M10sXFxuXFx0fTtcXG5cXHRjb25zdCBsb2QgPSBuZXcgVGdkUGFpbnRlckxPRChjb250ZXh0LCB7XFxuXFx0XFx0YmJveCxcXG5cXHRcXHRhc3luYyBmYWN0b3J5KHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGxldmVsOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRjb25zdCBhc3NldDogVGdkRGF0YUdsYiB8IG51bGwgPSBhd2FpdCBsb2FkR0xCKHgsIHksIHosIGxldmVsKTtcXG5cXHRcXHRcXHRpZiAoIWFzc2V0KSByZXR1cm4gbnVsbDtcXG5cXG5cXHRcXHRcXHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0YXNzZXQsXFxuXFx0XFx0XFx0XFx0bWF0ZXJpYWw6IG1hdGVyaWFsc1tsZXZlbF0sXFxuXFx0XFx0XFx0fSk7XFxuXFx0XFx0fSxcXG5cXHRcXHRzdWJkaXZpc2lvbnM6IDEsXFxuXFx0XFx0Ly8gc3ViZGl2aXNpb25zOiAzLFxcblxcdFxcdC8vIHN1cmZhY2VUaHJlc2hvbGQ6IDAuOCxcXG5cXHR9KTtcXG5cXHRjb25zdCBwb2ludHMgPSBbMCwgMSwgMiwgMywgNCwgNSwgNiwgN10ubWFwKChpKSA9PiB7XFxuXFx0XFx0Y29uc3QgcG9pbnQgPSBuZXcgVGdkUGFpbnRlckRlYnVnUG9pbnQoY29udGV4dCk7XFxuXFx0XFx0Y29uc3QgW1IsIEcsIEIsIEFdID0gQ09MT1JTW2ldO1xcblxcdFxcdHBvaW50LmNvbG9yLnggPSBSO1xcblxcdFxcdHBvaW50LmNvbG9yLnkgPSBHO1xcblxcdFxcdHBvaW50LmNvbG9yLnogPSBCO1xcblxcdFxcdHBvaW50LmNvbG9yLncgPSBBO1xcblxcdFxcdHJldHVybiBwb2ludDtcXG5cXHR9KTtcXG5cXHRjb25zdCBncm91cCA9IG5ldyBUZ2RQYWludGVyR3JvdXAocG9pbnRzKTtcXG5cXHRjb25zdCB3aXJlQ3ViZSA9IG5ldyBXaXJlQ3ViZShjb250ZXh0KTtcXG5cXHRncm91cC5hZGQod2lyZUN1YmUpO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGNoaWxkcmVuOiBbbG9kLCBncm91cF0sXFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjdWxsOiB3ZWJnbFByZXNldEN1bGwuYmFjayxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lKSA9PiB7XFxuXFx0XFx0XFx0Ly8gY29uc3QgeyB0cmFuc2ZvIH0gPSBjb250ZXh0LmNhbWVyYVxcblxcdFxcdFxcdC8vIHRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihcXG5cXHRcXHRcXHQvLyBcXHRNYXRoLnNpbih0aW1lKSAqIDMwLFxcblxcdFxcdFxcdC8vIFxcdE1hdGguc2luKHRpbWUgKiAxLjE4MikgKiA0MCxcXG5cXHRcXHRcXHQvLyBcXHQwLFxcblxcdFxcdFxcdC8vIClcXG5cXHRcXHRcXHRjb25zdCBiYm94ID0ge1xcblxcdFxcdFxcdFxcdG1pbjogWzAuMDAwMDI1MDAwMDAwMDAwMDUyNzU4LCAtMS4zOTc0NywgMC4yNTEwMzVdLFxcblxcdFxcdFxcdFxcdG1heDogWzEuMzEyLCAtMC4wODU0ODUwMDAwMDAwMDAwMywgMS41NjNdLFxcblxcdFxcdFxcdH07XFxuXFx0XFx0XFx0Y29uc3QgW3gwLCB5MCwgejBdID0gYmJveC5taW47XFxuXFx0XFx0XFx0Y29uc3QgW3gxLCB5MSwgejFdID0gYmJveC5tYXg7XFxuXFx0XFx0XFx0Y29uc3QgY29ybmVyczogQXJyYXlOdW1iZXIzW10gPSBbXFxuXFx0XFx0XFx0XFx0W3gwLCB5MCwgejBdLFxcblxcdFxcdFxcdFxcdFt4MCwgeTEsIHowXSxcXG5cXHRcXHRcXHRcXHRbeDEsIHkwLCB6MF0sXFxuXFx0XFx0XFx0XFx0W3gxLCB5MSwgejBdLFxcblxcdFxcdFxcdFxcdFt4MCwgeTAsIHoxXSxcXG5cXHRcXHRcXHRcXHRbeDAsIHkxLCB6MV0sXFxuXFx0XFx0XFx0XFx0W3gxLCB5MCwgejFdLFxcblxcdFxcdFxcdFxcdFt4MSwgeTEsIHoxXSxcXG5cXHRcXHRcXHRdO1xcblxcdFxcdFxcdGxldCBwdHIgPSAwO1xcblxcdFxcdFxcdGZvciAobGV0IGkgPSAwOyBpIDwgODsgaSsrKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgW3gsIHksIHosIHddID0gY29udGV4dC5jYW1lcmEuYXBwbHkoY29ybmVyc1tpXSk7XFxuXFx0XFx0XFx0XFx0Y29uc3QgcGFpbnRlciA9IHBvaW50c1tpXTtcXG5cXHRcXHRcXHRcXHRwYWludGVyLnggPSB4O1xcblxcdFxcdFxcdFxcdHBhaW50ZXIueSA9IHk7XFxuXFx0XFx0XFx0XFx0cGFpbnRlci56ID0gejtcXG5cXHRcXHRcXHRcXHRwYWludGVyLncgPSB3O1xcblxcdFxcdFxcdFxcdGNvbnN0IHsgZGF0YSB9ID0gd2lyZUN1YmU7XFxuXFx0XFx0XFx0XFx0ZGF0YVtwdHIrK10gPSB4O1xcblxcdFxcdFxcdFxcdGRhdGFbcHRyKytdID0geTtcXG5cXHRcXHRcXHRcXHRkYXRhW3B0cisrXSA9IHo7XFxuXFx0XFx0XFx0XFx0ZGF0YVtwdHIrK10gPSB3O1xcblxcdFxcdFxcdH1cXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQuaW5wdXRzLmtleWJvYXJkLmV2ZW50S2V5UHJlc3MuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xcblxcdFxcdGlmIChldnQua2V5ID09PSBcXFwiZFxcXCIpIHtcXG5cXHRcXHRcXHRsb2QuZGVidWcoKTtcXG5cXHRcXHR9XFxuXFx0fSk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBBcnJheU51bWJlcjMsXFxuXFx0dHlwZSBBcnJheU51bWJlcjQsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdHR5cGUgVGdkRGF0YUdsYixcXG5cXHRUZ2RNYXRlcmlhbEdsb2JhbCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckRlYnVnUG9pbnQsXFxuXFx0VGdkUGFpbnRlckdyb3VwLFxcblxcdFRnZFBhaW50ZXJMT0QsXFxuXFx0VGdkUGFpbnRlckxvZ2ljLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZUN1YmUsXFxuXFx0dGdkQ29sb3JNYWtlSHVlV2hlZWwsXFxuXFx0dGdkTG9hZEdsYixcXG5cXHR3ZWJnbFByZXNldEN1bGwsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcXFwiO1xcbmltcG9ydCBOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L25lZ1kud2VicFxcXCI7XFxuaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvbmVnWi53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcXFwiO1xcbmltcG9ydCBQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L2NvbnRyYXN0L3Bvc1kud2VicFxcXCI7XFxuaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvY29udHJhc3QvcG9zWi53ZWJwXFxcIjtcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuaW1wb3J0IHsgV2lyZUN1YmUgfSBmcm9tIFxcXCIuL3dpcmUtY3ViZVxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAxNDtcXG5cXHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMWUtMjtcXG5cXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAyMDtcXG5cXHRjb25zdCBjb2xvcjogQXJyYXlOdW1iZXI0ID0gWzAuOSwgMC41LCAwLjEsIDFdO1xcblxcdGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuXFx0XFx0aW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UucG9zWCxcXG5cXHRcXHRpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5wb3NZLFxcblxcdFxcdGltYWdlUG9zWjogYXNzZXRzLmltYWdlLnBvc1osXFxuXFx0XFx0aW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UubmVnWCxcXG5cXHRcXHRpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5uZWdZLFxcblxcdFxcdGltYWdlTmVnWjogYXNzZXRzLmltYWdlLm5lZ1osXFxuXFx0fSk7XFxuXFx0Y29uc3QgQ09MT1JTOiBBcnJheU51bWJlcjRbXSA9IHRnZENvbG9yTWFrZUh1ZVdoZWVsKHtcXG5cXHRcXHRzdGVwczogOCxcXG5cXHR9KS5tYXAoKGNvbG9yKSA9PiBbY29sb3IuUiwgY29sb3IuRywgY29sb3IuQiwgMV0gYXMgQXJyYXlOdW1iZXI0KTtcXG5cXHRjb25zdCBtYXRlcmlhbHMgPSBbMCwgMSwgMiwgMywgNCwgNV0ubWFwKFxcblxcdFxcdChsZXZlbCkgPT5cXG5cXHRcXHRcXHRuZXcgVGdkTWF0ZXJpYWxHbG9iYWwoe1xcblxcdFxcdFxcdFxcdGNvbG9yOiBDT0xPUlNbbGV2ZWxdLFxcblxcdFxcdFxcdFxcdGFtYmllbnRDb2xvcjogc2t5Ym94LFxcblxcdFxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSB9KTtcXG5cXHRjb25zdCBiYm94OiB7XFxuXFx0XFx0bWluOiBSZWFkb25seTxBcnJheU51bWJlcjM+O1xcblxcdFxcdG1heDogUmVhZG9ubHk8QXJyYXlOdW1iZXIzPjtcXG5cXHR9ID0ge1xcblxcdFxcdG1pbjogWy0xLjMxMTk1LCAtMS4zOTc0NywgLTEuMDYwOTNdLFxcblxcdFxcdG1heDogWzEuMzEyLCAxLjIyNjUsIDEuNTYzXSxcXG5cXHR9O1xcblxcdGNvbnN0IGxvZCA9IG5ldyBUZ2RQYWludGVyTE9EKGNvbnRleHQsIHtcXG5cXHRcXHRiYm94LFxcblxcdFxcdGFzeW5jIGZhY3RvcnkoeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgbGV2ZWw6IG51bWJlcikge1xcblxcdFxcdFxcdGNvbnN0IGFzc2V0OiBUZ2REYXRhR2xiIHwgbnVsbCA9IGF3YWl0IGxvYWRHTEIoeCwgeSwgeiwgbGV2ZWwpO1xcblxcdFxcdFxcdGlmICghYXNzZXQpIHJldHVybiBudWxsO1xcblxcblxcdFxcdFxcdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRhc3NldCxcXG5cXHRcXHRcXHRcXHRtYXRlcmlhbDogbWF0ZXJpYWxzW2xldmVsXSxcXG5cXHRcXHRcXHR9KTtcXG5cXHRcXHR9LFxcblxcdFxcdHN1YmRpdmlzaW9uczogMSxcXG5cXHRcXHQvLyBzdWJkaXZpc2lvbnM6IDMsXFxuXFx0XFx0Ly8gc3VyZmFjZVRocmVzaG9sZDogMC44LFxcblxcdH0pO1xcblxcdGNvbnN0IHBvaW50cyA9IFswLCAxLCAyLCAzLCA0LCA1LCA2LCA3XS5tYXAoKGkpID0+IHtcXG5cXHRcXHRjb25zdCBwb2ludCA9IG5ldyBUZ2RQYWludGVyRGVidWdQb2ludChjb250ZXh0KTtcXG5cXHRcXHRjb25zdCBbUiwgRywgQiwgQV0gPSBDT0xPUlNbaV07XFxuXFx0XFx0cG9pbnQuY29sb3IueCA9IFI7XFxuXFx0XFx0cG9pbnQuY29sb3IueSA9IEc7XFxuXFx0XFx0cG9pbnQuY29sb3IueiA9IEI7XFxuXFx0XFx0cG9pbnQuY29sb3IudyA9IEE7XFxuXFx0XFx0cmV0dXJuIHBvaW50O1xcblxcdH0pO1xcblxcdGNvbnN0IGdyb3VwID0gbmV3IFRnZFBhaW50ZXJHcm91cChwb2ludHMpO1xcblxcdGNvbnN0IHdpcmVDdWJlID0gbmV3IFdpcmVDdWJlKGNvbnRleHQpO1xcblxcdGdyb3VwLmFkZCh3aXJlQ3ViZSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtsb2QsIGdyb3VwXSxcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcXG5cXHRcXHRcXHQvLyBjb25zdCB7IHRyYW5zZm8gfSA9IGNvbnRleHQuY2FtZXJhXFxuXFx0XFx0XFx0Ly8gdHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKFxcblxcdFxcdFxcdC8vIFxcdE1hdGguc2luKHRpbWUpICogMzAsXFxuXFx0XFx0XFx0Ly8gXFx0TWF0aC5zaW4odGltZSAqIDEuMTgyKSAqIDQwLFxcblxcdFxcdFxcdC8vIFxcdDAsXFxuXFx0XFx0XFx0Ly8gKVxcblxcdFxcdFxcdGNvbnN0IGJib3ggPSB7XFxuXFx0XFx0XFx0XFx0bWluOiBbMC4wMDAwMjUwMDAwMDAwMDAwNTI3NTgsIC0xLjM5NzQ3LCAwLjI1MTAzNV0sXFxuXFx0XFx0XFx0XFx0bWF4OiBbMS4zMTIsIC0wLjA4NTQ4NTAwMDAwMDAwMDAzLCAxLjU2M10sXFxuXFx0XFx0XFx0fTtcXG5cXHRcXHRcXHRjb25zdCBbeDAsIHkwLCB6MF0gPSBiYm94Lm1pbjtcXG5cXHRcXHRcXHRjb25zdCBbeDEsIHkxLCB6MV0gPSBiYm94Lm1heDtcXG5cXHRcXHRcXHRjb25zdCBjb3JuZXJzOiBBcnJheU51bWJlcjNbXSA9IFtcXG5cXHRcXHRcXHRcXHRbeDAsIHkwLCB6MF0sXFxuXFx0XFx0XFx0XFx0W3gwLCB5MSwgejBdLFxcblxcdFxcdFxcdFxcdFt4MSwgeTAsIHowXSxcXG5cXHRcXHRcXHRcXHRbeDEsIHkxLCB6MF0sXFxuXFx0XFx0XFx0XFx0W3gwLCB5MCwgejFdLFxcblxcdFxcdFxcdFxcdFt4MCwgeTEsIHoxXSxcXG5cXHRcXHRcXHRcXHRbeDEsIHkwLCB6MV0sXFxuXFx0XFx0XFx0XFx0W3gxLCB5MSwgejFdLFxcblxcdFxcdFxcdF07XFxuXFx0XFx0XFx0bGV0IHB0ciA9IDA7XFxuXFx0XFx0XFx0Zm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBbeCwgeSwgeiwgd10gPSBjb250ZXh0LmNhbWVyYS5hcHBseShjb3JuZXJzW2ldKTtcXG5cXHRcXHRcXHRcXHRjb25zdCBwYWludGVyID0gcG9pbnRzW2ldO1xcblxcdFxcdFxcdFxcdHBhaW50ZXIueCA9IHg7XFxuXFx0XFx0XFx0XFx0cGFpbnRlci55ID0geTtcXG5cXHRcXHRcXHRcXHRwYWludGVyLnogPSB6O1xcblxcdFxcdFxcdFxcdHBhaW50ZXIudyA9IHc7XFxuXFx0XFx0XFx0XFx0Y29uc3QgeyBkYXRhIH0gPSB3aXJlQ3ViZTtcXG5cXHRcXHRcXHRcXHRkYXRhW3B0cisrXSA9IHg7XFxuXFx0XFx0XFx0XFx0ZGF0YVtwdHIrK10gPSB5O1xcblxcdFxcdFxcdFxcdGRhdGFbcHRyKytdID0gejtcXG5cXHRcXHRcXHRcXHRkYXRhW3B0cisrXSA9IHc7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5pbnB1dHMua2V5Ym9hcmQuZXZlbnRLZXlQcmVzcy5hZGRMaXN0ZW5lcigoZXZ0KSA9PiB7XFxuXFx0XFx0aWYgKGV2dC5rZXkgPT09IFxcXCJkXFxcIikge1xcblxcdFxcdFxcdGxvZC5kZWJ1ZygpO1xcblxcdFxcdH1cXG5cXHR9KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRwb3NYOiBQb3NYLFxcblxcdFxcdFxcdFxcdFxcdHBvc1k6IFBvc1ksXFxuXFx0XFx0XFx0XFx0XFx0cG9zWjogUG9zWixcXG5cXHRcXHRcXHRcXHRcXHRuZWdYOiBOZWdYLFxcblxcdFxcdFxcdFxcdFxcdG5lZ1k6IE5lZ1ksXFxuXFx0XFx0XFx0XFx0XFx0bmVnWjogTmVnWixcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdGluZXJ0aWFab29tOiAxMDAwLFxcblxcdFxcdFxcdFxcdHNwZWVkWm9vbTogMC44LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cXG5mdW5jdGlvbiB0b0Jpbih2YWx1ZTogbnVtYmVyLCBsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcXG5cXHRyZXR1cm4gdmFsdWUudG9TdHJpbmcoMikucGFkU3RhcnQobGV2ZWwsIFxcXCIwXFxcIik7XFxufVxcblxcbmFzeW5jIGZ1bmN0aW9uIGxvYWRHTEIoXFxuXFx0eDogbnVtYmVyLFxcblxcdHk6IG51bWJlcixcXG5cXHR6OiBudW1iZXIsXFxuXFx0bGV2ZWw6IG51bWJlcixcXG4pOiBQcm9taXNlPFRnZERhdGFHbGIgfCBudWxsPiB7XFxuXFx0Y29uc3QgdXJsID1cXG5cXHRcXHRsZXZlbCA9PT0gMFxcblxcdFxcdFxcdD8gXFxcIi4vYXNzZXRzL2xvZC9PY3RyZWUuZ2xiXFxcIlxcblxcdFxcdFxcdDogYC4vYXNzZXRzL2xvZC9PY3RyZWUke3RvQmluKHgsIGxldmVsKX0ke3RvQmluKHksIGxldmVsKX0ke3RvQmluKHosIGxldmVsKX0uZ2xiYDtcXG5cXHRjb25zb2xlLmxvZyhcXFwiTG9hZGluZyBMT0QgYmxvY2s6XFxcIiwgdXJsKTtcXG5cXHRjb25zdCBhc3NldCA9IGF3YWl0IHRnZExvYWRHbGIodXJsKTtcXG5cXHRyZXR1cm4gYXNzZXQ7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyMyxcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0dHlwZSBUZ2REYXRhR2xiLFxuXHRUZ2RNYXRlcmlhbEdsb2JhbCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyRGVidWdQb2ludCxcblx0VGdkUGFpbnRlckdyb3VwLFxuXHRUZ2RQYWludGVyTE9ELFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJNZXNoR2x0Zixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlQ3ViZSxcblx0dGdkQ29sb3JNYWtlSHVlV2hlZWwsXG5cdHRnZExvYWRHbGIsXG5cdHdlYmdsUHJlc2V0Q3VsbCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBOZWdYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdYLndlYnBcIjtcbmltcG9ydCBOZWdZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdZLndlYnBcIjtcbmltcG9ydCBOZWdaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9uZWdaLndlYnBcIjtcbmltcG9ydCBQb3NYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NYLndlYnBcIjtcbmltcG9ydCBQb3NZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NZLndlYnBcIjtcbmltcG9ydCBQb3NaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9jb250cmFzdC9wb3NaLndlYnBcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuaW1wb3J0IHsgV2lyZUN1YmUgfSBmcm9tIFwiLi93aXJlLWN1YmVcIjtcblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAxNDtcblx0Y29udGV4dC5jYW1lcmEubmVhciA9IDFlLTI7XG5cdGNvbnRleHQuY2FtZXJhLmZhciA9IDIwO1xuXHRjb25zdCBjb2xvcjogQXJyYXlOdW1iZXI0ID0gWzAuOSwgMC41LCAwLjEsIDFdO1xuXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xuXHRcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLnBvc1gsXG5cdFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UucG9zWSxcblx0XHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5wb3NaLFxuXHRcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLm5lZ1gsXG5cdFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UubmVnWSxcblx0XHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5uZWdaLFxuXHR9KTtcblx0Y29uc3QgQ09MT1JTOiBBcnJheU51bWJlcjRbXSA9IHRnZENvbG9yTWFrZUh1ZVdoZWVsKHtcblx0XHRzdGVwczogOCxcblx0fSkubWFwKChjb2xvcikgPT4gW2NvbG9yLlIsIGNvbG9yLkcsIGNvbG9yLkIsIDFdIGFzIEFycmF5TnVtYmVyNCk7XG5cdGNvbnN0IG1hdGVyaWFscyA9IFswLCAxLCAyLCAzLCA0LCA1XS5tYXAoXG5cdFx0KGxldmVsKSA9PlxuXHRcdFx0bmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcblx0XHRcdFx0Y29sb3I6IENPTE9SU1tsZXZlbF0sXG5cdFx0XHRcdGFtYmllbnRDb2xvcjogc2t5Ym94LFxuXHRcdFx0fSksXG5cdCk7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0gfSk7XG5cdGNvbnN0IGJib3g6IHtcblx0XHRtaW46IFJlYWRvbmx5PEFycmF5TnVtYmVyMz47XG5cdFx0bWF4OiBSZWFkb25seTxBcnJheU51bWJlcjM+O1xuXHR9ID0ge1xuXHRcdG1pbjogWy0xLjMxMTk1LCAtMS4zOTc0NywgLTEuMDYwOTNdLFxuXHRcdG1heDogWzEuMzEyLCAxLjIyNjUsIDEuNTYzXSxcblx0fTtcblx0Y29uc3QgbG9kID0gbmV3IFRnZFBhaW50ZXJMT0QoY29udGV4dCwge1xuXHRcdGJib3gsXG5cdFx0YXN5bmMgZmFjdG9yeSh4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBsZXZlbDogbnVtYmVyKSB7XG5cdFx0XHRjb25zdCBhc3NldDogVGdkRGF0YUdsYiB8IG51bGwgPSBhd2FpdCBsb2FkR0xCKHgsIHksIHosIGxldmVsKTtcblx0XHRcdGlmICghYXNzZXQpIHJldHVybiBudWxsO1xuXG5cdFx0XHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XG5cdFx0XHRcdGFzc2V0LFxuXHRcdFx0XHRtYXRlcmlhbDogbWF0ZXJpYWxzW2xldmVsXSxcblx0XHRcdH0pO1xuXHRcdH0sXG5cdFx0c3ViZGl2aXNpb25zOiAxLFxuXHRcdC8vIHN1YmRpdmlzaW9uczogMyxcblx0XHQvLyBzdXJmYWNlVGhyZXNob2xkOiAwLjgsXG5cdH0pO1xuXHRjb25zdCBwb2ludHMgPSBbMCwgMSwgMiwgMywgNCwgNSwgNiwgN10ubWFwKChpKSA9PiB7XG5cdFx0Y29uc3QgcG9pbnQgPSBuZXcgVGdkUGFpbnRlckRlYnVnUG9pbnQoY29udGV4dCk7XG5cdFx0Y29uc3QgW1IsIEcsIEIsIEFdID0gQ09MT1JTW2ldO1xuXHRcdHBvaW50LmNvbG9yLnggPSBSO1xuXHRcdHBvaW50LmNvbG9yLnkgPSBHO1xuXHRcdHBvaW50LmNvbG9yLnogPSBCO1xuXHRcdHBvaW50LmNvbG9yLncgPSBBO1xuXHRcdHJldHVybiBwb2ludDtcblx0fSk7XG5cdGNvbnN0IGdyb3VwID0gbmV3IFRnZFBhaW50ZXJHcm91cChwb2ludHMpO1xuXHRjb25zdCB3aXJlQ3ViZSA9IG5ldyBXaXJlQ3ViZShjb250ZXh0KTtcblx0Z3JvdXAuYWRkKHdpcmVDdWJlKTtcblx0Y29udGV4dC5hZGQoXG5cdFx0Y2xlYXIsXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRjaGlsZHJlbjogW2xvZCwgZ3JvdXBdLFxuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUpID0+IHtcblx0XHRcdC8vIGNvbnN0IHsgdHJhbnNmbyB9ID0gY29udGV4dC5jYW1lcmFcblx0XHRcdC8vIHRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihcblx0XHRcdC8vIFx0TWF0aC5zaW4odGltZSkgKiAzMCxcblx0XHRcdC8vIFx0TWF0aC5zaW4odGltZSAqIDEuMTgyKSAqIDQwLFxuXHRcdFx0Ly8gXHQwLFxuXHRcdFx0Ly8gKVxuXHRcdFx0Y29uc3QgYmJveCA9IHtcblx0XHRcdFx0bWluOiBbMC4wMDAwMjUwMDAwMDAwMDAwNTI3NTgsIC0xLjM5NzQ3LCAwLjI1MTAzNV0sXG5cdFx0XHRcdG1heDogWzEuMzEyLCAtMC4wODU0ODUwMDAwMDAwMDAwMywgMS41NjNdLFxuXHRcdFx0fTtcblx0XHRcdGNvbnN0IFt4MCwgeTAsIHowXSA9IGJib3gubWluO1xuXHRcdFx0Y29uc3QgW3gxLCB5MSwgejFdID0gYmJveC5tYXg7XG5cdFx0XHRjb25zdCBjb3JuZXJzOiBBcnJheU51bWJlcjNbXSA9IFtcblx0XHRcdFx0W3gwLCB5MCwgejBdLFxuXHRcdFx0XHRbeDAsIHkxLCB6MF0sXG5cdFx0XHRcdFt4MSwgeTAsIHowXSxcblx0XHRcdFx0W3gxLCB5MSwgejBdLFxuXHRcdFx0XHRbeDAsIHkwLCB6MV0sXG5cdFx0XHRcdFt4MCwgeTEsIHoxXSxcblx0XHRcdFx0W3gxLCB5MCwgejFdLFxuXHRcdFx0XHRbeDEsIHkxLCB6MV0sXG5cdFx0XHRdO1xuXHRcdFx0bGV0IHB0ciA9IDA7XG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IDg7IGkrKykge1xuXHRcdFx0XHRjb25zdCBbeCwgeSwgeiwgd10gPSBjb250ZXh0LmNhbWVyYS5hcHBseShjb3JuZXJzW2ldKTtcblx0XHRcdFx0Y29uc3QgcGFpbnRlciA9IHBvaW50c1tpXTtcblx0XHRcdFx0cGFpbnRlci54ID0geDtcblx0XHRcdFx0cGFpbnRlci55ID0geTtcblx0XHRcdFx0cGFpbnRlci56ID0gejtcblx0XHRcdFx0cGFpbnRlci53ID0gdztcblx0XHRcdFx0Y29uc3QgeyBkYXRhIH0gPSB3aXJlQ3ViZTtcblx0XHRcdFx0ZGF0YVtwdHIrK10gPSB4O1xuXHRcdFx0XHRkYXRhW3B0cisrXSA9IHk7XG5cdFx0XHRcdGRhdGFbcHRyKytdID0gejtcblx0XHRcdFx0ZGF0YVtwdHIrK10gPSB3O1xuXHRcdFx0fVxuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LmlucHV0cy5rZXlib2FyZC5ldmVudEtleVByZXNzLmFkZExpc3RlbmVyKChldnQpID0+IHtcblx0XHRpZiAoZXZ0LmtleSA9PT0gXCJkXCIpIHtcblx0XHRcdGxvZC5kZWJ1ZygpO1xuXHRcdH1cblx0fSk7XG5cdGNvbnRleHQucGFpbnQoKTtcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRpbWFnZToge1xuXHRcdFx0XHRcdHBvc1g6IFBvc1gsXG5cdFx0XHRcdFx0cG9zWTogUG9zWSxcblx0XHRcdFx0XHRwb3NaOiBQb3NaLFxuXHRcdFx0XHRcdG5lZ1g6IE5lZ1gsXG5cdFx0XHRcdFx0bmVnWTogTmVnWSxcblx0XHRcdFx0XHRuZWdaOiBOZWdaLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHRcdGdpem1vXG5cdFx0XHRjb250cm9sbGVyPXt7XG5cdFx0XHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRcdFx0aW5lcnRpYVpvb206IDEwMDAsXG5cdFx0XHRcdHNwZWVkWm9vbTogMC44LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuXG5mdW5jdGlvbiB0b0Jpbih2YWx1ZTogbnVtYmVyLCBsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcblx0cmV0dXJuIHZhbHVlLnRvU3RyaW5nKDIpLnBhZFN0YXJ0KGxldmVsLCBcIjBcIik7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGxvYWRHTEIoXG5cdHg6IG51bWJlcixcblx0eTogbnVtYmVyLFxuXHR6OiBudW1iZXIsXG5cdGxldmVsOiBudW1iZXIsXG4pOiBQcm9taXNlPFRnZERhdGFHbGIgfCBudWxsPiB7XG5cdGNvbnN0IHVybCA9XG5cdFx0bGV2ZWwgPT09IDBcblx0XHRcdD8gXCIuL2Fzc2V0cy9sb2QvT2N0cmVlLmdsYlwiXG5cdFx0XHQ6IGAuL2Fzc2V0cy9sb2QvT2N0cmVlJHt0b0Jpbih4LCBsZXZlbCl9JHt0b0Jpbih5LCBsZXZlbCl9JHt0b0Jpbih6LCBsZXZlbCl9LmdsYmA7XG5cdGNvbnNvbGUubG9nKFwiTG9hZGluZyBMT0QgYmxvY2s6XCIsIHVybCk7XG5cdGNvbnN0IGFzc2V0ID0gYXdhaXQgdGdkTG9hZEdsYih1cmwpO1xuXHRyZXR1cm4gYXNzZXQ7XG59XG4iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZERhdGFzZXQsXG5cdFRnZFBhaW50ZXIsXG5cdFRnZFByb2dyYW0sXG5cdFRnZFNoYWRlckZyYWdtZW50LFxuXHRUZ2RTaGFkZXJWZXJ0ZXgsXG5cdFRnZFZlcnRleEFycmF5LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuY29uc3QgRVBTSUxPTiA9IDFlLTE7IC8vIDFlLTNcbmNvbnN0IFgwID0gLTEgKyBFUFNJTE9OO1xuY29uc3QgWDEgPSArMSAtIEVQU0lMT047XG5jb25zdCBZMCA9IC0xICsgRVBTSUxPTjtcbmNvbnN0IFkxID0gKzEgLSBFUFNJTE9OO1xuY29uc3QgWjAgPSAwICsgRVBTSUxPTjtcbmNvbnN0IFoxID0gKzEgLSBFUFNJTE9OO1xuXG5leHBvcnQgY2xhc3MgV2lyZUN1YmUgZXh0ZW5kcyBUZ2RQYWludGVyIHtcblx0Ly8gcHJldHRpZXItaWdub3JlXG5cdHB1YmxpYyBkYXRhID0gbmV3IEZsb2F0MzJBcnJheShbXG5cdFx0WDAsXG5cdFx0WTAsXG5cdFx0WjAsXG5cdFx0MSwgLy8gMFxuXHRcdFgwLFxuXHRcdFkxLFxuXHRcdFowLFxuXHRcdDEsIC8vIDFcblx0XHRYMSxcblx0XHRZMCxcblx0XHRaMCxcblx0XHQxLCAvLyAyXG5cdFx0WDEsXG5cdFx0WTEsXG5cdFx0WjAsXG5cdFx0MSwgLy8gM1xuXHRcdFgwLFxuXHRcdFkwLFxuXHRcdFoxLFxuXHRcdDEsIC8vIDRcblx0XHRYMCxcblx0XHRZMSxcblx0XHRaMSxcblx0XHQxLCAvLyA1XG5cdFx0WDEsXG5cdFx0WTAsXG5cdFx0WjEsXG5cdFx0MSwgLy8gNlxuXHRcdFgxLFxuXHRcdFkxLFxuXHRcdFoxLFxuXHRcdDEsIC8vIDdcblx0XSk7XG5cblx0cHJpdmF0ZSByZWFkb25seSBwcmc6IFRnZFByb2dyYW07XG5cdHByaXZhdGUgcmVhZG9ubHkgZGF0YXNldDogVGdkRGF0YXNldDtcblx0cHJpdmF0ZSByZWFkb25seSB2YW86IFRnZFZlcnRleEFycmF5O1xuXG5cdGNvbnN0cnVjdG9yKHByaXZhdGUgcmVhZG9ubHkgY29udGV4dDogVGdkQ29udGV4dCkge1xuXHRcdHN1cGVyKCk7XG5cdFx0Y29uc3QgcHJnID0gbmV3IFRnZFByb2dyYW0oY29udGV4dC5nbCwge1xuXHRcdFx0dmVydDogbmV3IFRnZFNoYWRlclZlcnRleCh7XG5cdFx0XHRcdGF0dHJpYnV0ZXM6IHtcblx0XHRcdFx0XHRhdHRQb3NpdGlvbjogXCJ2ZWM0XCIsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdG1haW5Db2RlOiBbXCJnbF9Qb3NpdGlvbiA9IGF0dFBvc2l0aW9uO1wiXSxcblx0XHRcdH0pLmNvZGUsXG5cdFx0XHRmcmFnOiBuZXcgVGdkU2hhZGVyRnJhZ21lbnQoe1xuXHRcdFx0XHRvdXRwdXRzOiB7XG5cdFx0XHRcdFx0RnJhZ0NvbG9yOiBcInZlYzRcIixcblx0XHRcdFx0fSxcblx0XHRcdFx0bWFpbkNvZGU6IFwiRnJhZ0NvbG9yID0gdmVjNCgxLCAxLCAxLCAwLjUpO1wiLFxuXHRcdFx0fSkuY29kZSxcblx0XHR9KTtcblx0XHR0aGlzLnByZyA9IHByZztcblx0XHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoXG5cdFx0XHR7XG5cdFx0XHRcdGF0dFBvc2l0aW9uOiBcInZlYzRcIixcblx0XHRcdH0sXG5cdFx0XHR7XG5cdFx0XHRcdHVzYWdlOiBcIkRZTkFNSUNfRFJBV1wiLFxuXHRcdFx0fSxcblx0XHQpO1xuXHRcdGRhdGFzZXQuY291bnQgPSA4O1xuXHRcdHRoaXMuZGF0YXNldCA9IGRhdGFzZXQ7XG5cdFx0Ly8gcHJldHRpZXItaWdub3JlXG5cdFx0Y29uc3QgZWxlbWVudHMgPSBuZXcgVWludDhBcnJheShbXG5cdFx0XHQwLCAxLCAwLCAyLCAwLCA0LCAxLCAzLCAxLCA1LCAyLCAzLCAyLCA2LCAzLCA3LCA0LCA1LCA0LCA2LCA1LCA3LCA2LCA3LFxuXHRcdF0pO1xuXHRcdGNvbnN0IHZhbyA9IG5ldyBUZ2RWZXJ0ZXhBcnJheShjb250ZXh0LmdsLCBwcmcsIFtkYXRhc2V0XSwgZWxlbWVudHMpO1xuXHRcdHRoaXMudmFvID0gdmFvO1xuXHRcdHByZy5kZWJ1ZygpO1xuXHR9XG5cblx0ZGVsZXRlKCkge1xuXHRcdHRoaXMucHJnLmRlbGV0ZSgpO1xuXHRcdHRoaXMudmFvLmRlbGV0ZSgpO1xuXHR9XG5cblx0cGFpbnQoKSB7XG5cdFx0Y29uc3QgeyBjb250ZXh0LCBkYXRhLCBwcmcsIHZhbywgZGF0YXNldCB9ID0gdGhpcztcblx0XHRwcmcudXNlKCk7XG5cdFx0Y29uc3QgeyBnbCB9ID0gY29udGV4dDtcblx0XHRkYXRhc2V0LmRhdGEgPSBkYXRhLmJ1ZmZlcjtcblx0XHR2YW8udXBkYXRlRGF0YXNldChkYXRhc2V0KTtcblx0XHR2YW8uYmluZCgpO1xuXHRcdGdsLmRyYXdFbGVtZW50cyhnbC5MSU5FUywgMjQsIGdsLlVOU0lHTkVEX0JZVEUsIDApO1xuXHRcdHZhby51bmJpbmQoKTtcblx0fVxufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RNYXRlcmlhbEdsb2JhbCIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJEZWJ1Z1BvaW50IiwiVGdkUGFpbnRlckdyb3VwIiwiVGdkUGFpbnRlckxPRCIsIlRnZFBhaW50ZXJMb2dpYyIsIlRnZFBhaW50ZXJNZXNoR2x0ZiIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmVDdWJlIiwidGdkQ29sb3JNYWtlSHVlV2hlZWwiLCJ0Z2RMb2FkR2xiIiwid2ViZ2xQcmVzZXRDdWxsIiwid2ViZ2xQcmVzZXREZXB0aCIsIk5lZ1giLCJOZWdZIiwiTmVnWiIsIlBvc1giLCJQb3NZIiwiUG9zWiIsIlZpZXciLCJXaXJlQ3ViZSIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY29sb3IiLCJza3lib3giLCJDT0xPUlMiLCJtYXRlcmlhbHMiLCJsZXZlbCIsImNsZWFyIiwiYmJveCIsImxvZCIsImZhY3RvcnkiLCJ4IiwieSIsInoiLCJhc3NldCIsImxvYWRHTEIiLCJwb2ludHMiLCJpIiwicG9pbnQiLCJfQ09MT1JTX2kiLCJSIiwiRyIsIkIiLCJBIiwiZ3JvdXAiLCJ3aXJlQ3ViZSIsInRpbWUiLCJfYmJveF9taW4iLCJ4MCIsInkwIiwiejAiLCJfYmJveF9tYXgiLCJ4MSIsInkxIiwiejEiLCJjb3JuZXJzIiwicHRyIiwiX2NvbnRleHRfY2FtZXJhX2FwcGx5IiwidyIsInBhaW50ZXIiLCJkYXRhIiwiZXZ0IiwidG9CaW4iLCJ2YWx1ZSIsInVybCIsImNvbnNvbGUiLCJUZ2REYXRhc2V0IiwiVGdkUGFpbnRlciIsIlRnZFByb2dyYW0iLCJUZ2RTaGFkZXJGcmFnbWVudCIsIlRnZFNoYWRlclZlcnRleCIsIlRnZFZlcnRleEFycmF5IiwiRVBTSUxPTiIsIlgwIiwiWDEiLCJZMCIsIlkxIiwiWjAiLCJaMSIsIkZsb2F0MzJBcnJheSIsInByZyIsImRhdGFzZXQiLCJlbGVtZW50cyIsIlVpbnQ4QXJyYXkiLCJ2YW8iLCJfZGVsZXRlIiwicGFpbnQiLCJfdGhpcyIsImdsIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDbkI7QUFFOUIsSUFBTUUsUUFBUTtJQUFDLGFBQVk7QUFBd3NHO0FBQ251RyxJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHNDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSXdCO0FBRW1DO0FBQ0E7QUFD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