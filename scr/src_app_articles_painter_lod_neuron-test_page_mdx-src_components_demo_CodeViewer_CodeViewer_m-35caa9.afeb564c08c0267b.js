"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_lod_neuron-test_page_mdx-src_components_demo_CodeViewer_CodeViewer_m-35caa9"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
40814(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(23596);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n\tconst COLORS: ArrayNumber4[] = tgdColorMakeHueWheel({\n\t\tsteps: 6,\n\t}).map((color) => [color.R, color.G, color.B, 1] as ArrayNumber4);\n\tconst materials = [0, 1, 2, 3, 4, 5].map(\n\t\t(level) =>\n\t\t\tnew TgdMaterialDiffuse({\n\t\t\t\tcolor: COLORS[level],\n\t\t\t\tlockLightsToCamera: true,\n\t\t\t}),\n\t);\n\tconst clear = new TgdPainterClear(context, { color: [0.3, 0.3, 0.3, 1] });\n\tconst bbox = new TgdBoundingBox(\n\t\tOctreeInfo.bbox.min,\n\t\tOctreeInfo.bbox.max,\n\t).makeContainingCube();\n\tbbox.debug();\n\tconst vecMin = new TgdVec3(bbox.min);\n\tconst vecMax = new TgdVec3(bbox.max);\n\tconst vecDim = new TgdVec3(vecMax).subtract(vecMin);\n\tconst radius = Math.max(vecDim.x, vecDim.y, vecDim.z);\n\tconst center = new TgdVec3(vecMax).add(vecMin).scale(0.5);\n\tconst { camera } = context;\n\tcamera.transfo.position = center;\n\tcamera.near = 1;\n\tcamera.far = radius * 1;\n\tcamera.fitSpaceAtTarget(radius, radius);\n\tconst availableFiles = new Set<string>(OctreeInfo.files.split(\",\"));\n\tconst lod = new TgdPainterLOD(context, {\n\t\tbbox,\n\t\tasync factory(x: number, y: number, z: number, level: number) {\n\t\t\tconst geometry: TgdGeometry | null = await loadGeometry(\n\t\t\t\tx,\n\t\t\t\ty,\n\t\t\t\tz,\n\t\t\t\tlevel,\n\t\t\t\tavailableFiles,\n\t\t\t);\n\t\t\tif (!geometry) return null;\n\n\t\t\treturn new TgdPainterMesh(context, {\n\t\t\t\tgeometry,\n\t\t\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\t\t\tcolor: [Math.random(), Math.random(), Math.random(), 1],\n\t\t\t\t\tlockLightsToCamera: true,\n\t\t\t\t}), // materials[level], // new TgdMaterialFaceOrientation()\n\t\t\t});\n\t\t},\n\t\tsubdivisions: 4,\n\t\tsurfaceThreshold: 1,\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tchildren: [lod],\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\t// cull: webglPresetCull.back,\n\t\t}),\n\t);\n\tcontext.paint();\n\treturn (settings: { zoom: number }) => {\n\t\tconst { camera } = context;\n\t\tcamera.transfo.distance = tgdCalcMapRange(\n\t\t\tsettings.zoom,\n\t\t\t1,\n\t\t\tMAX_ZOOM,\n\t\t\tradius * 3,\n\t\t\t(radius * 3) / MAX_ZOOM,\n\t\t);\n\t\tcamera.near = Math.max(1, camera.transfo.distance - radius);\n\t\tcamera.far = camera.transfo.distance + radius;\n\t};\n}"
};
var FULL = "// import NegX from \"@/assets/cubemap/sky/negX.webp\"\n// import NegY from \"@/assets/cubemap/sky/negY.webp\"\n// import NegZ from \"@/assets/cubemap/sky/negZ.webp\"\n// import PosX from \"@/assets/cubemap/sky/posX.webp\"\n// import PosY from \"@/assets/cubemap/sky/posY.webp\"\n// import PosZ from \"@/assets/cubemap/sky/posZ.webp\"\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport {\n\ttype ArrayNumber4,\n\tTgdBoundingBox,\n\ttgdCalcMapRange,\n\ttgdColorMakeHueWheel,\n\ttype TgdContext,\n\tTgdDataset,\n\tTgdGeometry,\n\ttgdLoadArrayBuffer,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterLOD,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdVec3,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport { OctreeInfo } from \"./info\";\n\nconst MAX_ZOOM = 12;\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst COLORS: ArrayNumber4[] = tgdColorMakeHueWheel({\n\t\tsteps: 6,\n\t}).map((color) => [color.R, color.G, color.B, 1] as ArrayNumber4);\n\tconst materials = [0, 1, 2, 3, 4, 5].map(\n\t\t(level) =>\n\t\t\tnew TgdMaterialDiffuse({\n\t\t\t\tcolor: COLORS[level],\n\t\t\t\tlockLightsToCamera: true,\n\t\t\t}),\n\t);\n\tconst clear = new TgdPainterClear(context, { color: [0.3, 0.3, 0.3, 1] });\n\tconst bbox = new TgdBoundingBox(\n\t\tOctreeInfo.bbox.min,\n\t\tOctreeInfo.bbox.max,\n\t).makeContainingCube();\n\tbbox.debug();\n\tconst vecMin = new TgdVec3(bbox.min);\n\tconst vecMax = new TgdVec3(bbox.max);\n\tconst vecDim = new TgdVec3(vecMax).subtract(vecMin);\n\tconst radius = Math.max(vecDim.x, vecDim.y, vecDim.z);\n\tconst center = new TgdVec3(vecMax).add(vecMin).scale(0.5);\n\tconst { camera } = context;\n\tcamera.transfo.position = center;\n\tcamera.near = 1;\n\tcamera.far = radius * 1;\n\tcamera.fitSpaceAtTarget(radius, radius);\n\tconst availableFiles = new Set<string>(OctreeInfo.files.split(\",\"));\n\tconst lod = new TgdPainterLOD(context, {\n\t\tbbox,\n\t\tasync factory(x: number, y: number, z: number, level: number) {\n\t\t\tconst geometry: TgdGeometry | null = await loadGeometry(\n\t\t\t\tx,\n\t\t\t\ty,\n\t\t\t\tz,\n\t\t\t\tlevel,\n\t\t\t\tavailableFiles,\n\t\t\t);\n\t\t\tif (!geometry) return null;\n\n\t\t\treturn new TgdPainterMesh(context, {\n\t\t\t\tgeometry,\n\t\t\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\t\t\tcolor: [Math.random(), Math.random(), Math.random(), 1],\n\t\t\t\t\tlockLightsToCamera: true,\n\t\t\t\t}), // materials[level], // new TgdMaterialFaceOrientation()\n\t\t\t});\n\t\t},\n\t\tsubdivisions: 4,\n\t\tsurfaceThreshold: 1,\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tchildren: [lod],\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\t// cull: webglPresetCull.back,\n\t\t}),\n\t);\n\tcontext.paint();\n\treturn (settings: { zoom: number }) => {\n\t\tconst { camera } = context;\n\t\tcamera.transfo.distance = tgdCalcMapRange(\n\t\t\tsettings.zoom,\n\t\t\t1,\n\t\t\tMAX_ZOOM,\n\t\t\tradius * 3,\n\t\t\t(radius * 3) / MAX_ZOOM,\n\t\t);\n\t\tcamera.near = Math.max(1, camera.transfo.distance - radius);\n\t\tcamera.far = camera.transfo.distance + radius;\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tdisableDefaultDoubleTap\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\tinertiaZoom: 1000,\n\t\t\t\tspeedZoom: 0,\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\tzoom: {\n\t\t\t\t\tlabel: \"Zoom\",\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tmin: 1,\n\t\t\t\t\tmax: MAX_ZOOM,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n\nfunction toBin(value: number, level: number): string {\n\treturn value.toString(2).padStart(level, \"0\");\n}\n\nasync function loadGeometry(\n\tx: number,\n\ty: number,\n\tz: number,\n\tlevel: number,\n\tavailableFiles: Set<string>,\n): Promise<TgdGeometry | null> {\n\tconst id = `${toBin(x, level)}${toBin(y, level)}${toBin(z, level)}`;\n\tif (!availableFiles.has(id)) return null;\n\n\tconst url =\n\t\tlevel === 0 ? \"./assets/neuron/02/0.bin\" : `./assets/neuron/02/${id}.bin`;\n\tconsole.log(\"Loading LOD block:\", url);\n\tconst buffer = await tgdLoadArrayBuffer(url);\n\tif (!buffer) throw new Error(`Unable to load ${url}!`);\n\n\tconsole.debug(new Float32Array(buffer));\n\tconst data = buffer.slice(4);\n\tconst dataset = new TgdDataset(\n\t\t{\n\t\t\tPOSITION: \"vec3\",\n\t\t\tNORMAL: \"vec3\",\n\t\t},\n\t\t{\n\t\t\tdata,\n\t\t},\n\t);\n\tconst geometry = new TgdGeometry({\n\t\tdataset,\n\t\tattPosition: \"POSITION\",\n\t\tattNormal: \"NORMAL\",\n\t});\n\tgeometry.debug();\n\treturn geometry;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
51500(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  OctreeInfo: () => (OctreeInfo)
});
var OctreeInfo = {
    bbox: {
        min: [
            428.0160625,
            938.967875,
            842.6400625
        ],
        max: [
            570.432,
            1050.552125,
            930.640125
        ]
    },
    files: "000000101,000110101,100010011,000000100,000111,011010011,011011,100010010,111010001,011010,110100100,101100100,110101,110010001,0,011,111010,000001100,010010011,010100101,001110101,010100110,001010110,100101,010101110,100100100,001100101,001101101,011011100,001010101,110010010,110100,001110,101010010,111010010,110011011,010011100,000011101,101010,010101,001001101,001010,111001,110100011,001,010011101,011100100,010011011,001011110,010010100,010110,000011110,011011101,111,000110,000010,000111101,110,000001101,001011100,100,001011101,000,101010011"
};


},
23596(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_Tgd__rspack_import_1 = __webpack_require__(43475);
/* import */ var _tolokoban_tgd__rspack_import_2 = __webpack_require__(47578);
/* import */ var _info__rspack_import_3 = __webpack_require__(51500);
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

// import NegX from "@/assets/cubemap/sky/negX.webp"
// import NegY from "@/assets/cubemap/sky/negY.webp"
// import NegZ from "@/assets/cubemap/sky/negZ.webp"
// import PosX from "@/assets/cubemap/sky/posX.webp"
// import PosY from "@/assets/cubemap/sky/posY.webp"
// import PosZ from "@/assets/cubemap/sky/posZ.webp"



var MAX_ZOOM = 12;
// #begin
function init(context, assets) {
    var COLORS = (0,_tolokoban_tgd__rspack_import_2.tgdColorMakeHueWheel)({
        steps: 6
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
        return new _tolokoban_tgd__rspack_import_2.TgdMaterialDiffuse({
            color: COLORS[level],
            lockLightsToCamera: true
        });
    });
    var clear = new _tolokoban_tgd__rspack_import_2.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ]
    });
    var bbox = new _tolokoban_tgd__rspack_import_2.TgdBoundingBox(_info__rspack_import_3.OctreeInfo.bbox.min, _info__rspack_import_3.OctreeInfo.bbox.max).makeContainingCube();
    bbox.debug();
    var vecMin = new _tolokoban_tgd__rspack_import_2.TgdVec3(bbox.min);
    var vecMax = new _tolokoban_tgd__rspack_import_2.TgdVec3(bbox.max);
    var vecDim = new _tolokoban_tgd__rspack_import_2.TgdVec3(vecMax).subtract(vecMin);
    var radius = Math.max(vecDim.x, vecDim.y, vecDim.z);
    var center = new _tolokoban_tgd__rspack_import_2.TgdVec3(vecMax).add(vecMin).scale(0.5);
    var camera = context.camera;
    camera.transfo.position = center;
    camera.near = 1;
    camera.far = radius * 1;
    camera.fitSpaceAtTarget(radius, radius);
    var availableFiles = new Set(_info__rspack_import_3.OctreeInfo.files.split(","));
    var lod = new _tolokoban_tgd__rspack_import_2.TgdPainterLOD(context, {
        bbox: bbox,
        factory: function factory(x, y, z, level) {
            return _async_to_generator(function() {
                var geometry;
                return _ts_generator(this, function(_state) {
                    switch(_state.label){
                        case 0:
                            return [
                                4,
                                loadGeometry(x, y, z, level, availableFiles)
                            ];
                        case 1:
                            geometry = _state.sent();
                            if (!geometry) return [
                                2,
                                null
                            ];
                            return [
                                2,
                                new _tolokoban_tgd__rspack_import_2.TgdPainterMesh(context, {
                                    geometry: geometry,
                                    material: new _tolokoban_tgd__rspack_import_2.TgdMaterialDiffuse({
                                        color: [
                                            Math.random(),
                                            Math.random(),
                                            Math.random(),
                                            1
                                        ],
                                        lockLightsToCamera: true
                                    })
                                })
                            ];
                    }
                });
            })();
        },
        subdivisions: 4,
        surfaceThreshold: 1
    });
    context.add(clear, new _tolokoban_tgd__rspack_import_2.TgdPainterState(context, {
        children: [
            lod
        ],
        depth: _tolokoban_tgd__rspack_import_2.webglPresetDepth.less
    }));
    context.paint();
    return function(settings) {
        var camera = context.camera;
        camera.transfo.distance = (0,_tolokoban_tgd__rspack_import_2.tgdCalcMapRange)(settings.zoom, 1, MAX_ZOOM, radius * 3, radius * 3 / MAX_ZOOM);
        camera.near = Math.max(1, camera.transfo.distance - radius);
        camera.far = camera.transfo.distance + radius;
    };
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_1["default"], {
        disableDefaultDoubleTap: true,
        onReady: init,
        gizmo: true,
        controller: {
            inertiaOrbit: 1000,
            inertiaZoom: 1000,
            speedZoom: 0
        },
        settings: {
            zoom: {
                label: "Zoom",
                value: 1,
                min: 1,
                max: MAX_ZOOM
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/_/main.demo/main.demo.tsx",
        lineNumber: 107,
        columnNumber: 3
    }, this);
}
function toBin(value, level) {
    return value.toString(2).padStart(level, "0");
}
function loadGeometry(x, y, z, level, availableFiles) {
    return _async_to_generator(function() {
        var id, url, buffer, data, dataset, geometry;
        return _ts_generator(this, function(_state) {
            switch(_state.label){
                case 0:
                    id = "".concat(toBin(x, level)).concat(toBin(y, level)).concat(toBin(z, level));
                    if (!availableFiles.has(id)) return [
                        2,
                        null
                    ];
                    url = level === 0 ? "./assets/neuron/02/0.bin" : "./assets/neuron/02/".concat(id, ".bin");
                    console.log("Loading LOD block:", url);
                    return [
                        4,
                        (0,_tolokoban_tgd__rspack_import_2.tgdLoadArrayBuffer)(url)
                    ];
                case 1:
                    buffer = _state.sent();
                    if (!buffer) throw new Error("Unable to load ".concat(url, "!"));
                    console.debug(new Float32Array(buffer));
                    data = buffer.slice(4);
                    dataset = new _tolokoban_tgd__rspack_import_2.TgdDataset({
                        POSITION: "vec3",
                        NORMAL: "vec3"
                    }, {
                        data: data
                    });
                    geometry = new _tolokoban_tgd__rspack_import_2.TgdGeometry({
                        dataset: dataset,
                        attPosition: "POSITION",
                        attNormal: "NORMAL"
                    });
                    geometry.debug();
                    return [
                        2,
                        geometry
                    ];
            }
        });
    })();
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
50225(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(40814);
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
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx",
                        lineNumber: 3,
                        columnNumber: 3
                    }, this),
                    " (neuron test)"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Example"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Move the camera around to see how the mesh reacts."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/lod/neuron-test/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9sb2RfbmV1cm9uLXRlc3RfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbS0zNWNhYTkuYWZlYjU2NGMwOGMwMjY3Yi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvbG9kL25ldXJvbi10ZXN0L18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9sb2QvbmV1cm9uLXRlc3QvXy9tYWluLmRlbW8vaW5mby50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9sb2QvbmV1cm9uLXRlc3QvXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9sb2QvbmV1cm9uLXRlc3QvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgQ09MT1JTOiBBcnJheU51bWJlcjRbXSA9IHRnZENvbG9yTWFrZUh1ZVdoZWVsKHtcXG5cXHRcXHRzdGVwczogNixcXG5cXHR9KS5tYXAoKGNvbG9yKSA9PiBbY29sb3IuUiwgY29sb3IuRywgY29sb3IuQiwgMV0gYXMgQXJyYXlOdW1iZXI0KTtcXG5cXHRjb25zdCBtYXRlcmlhbHMgPSBbMCwgMSwgMiwgMywgNCwgNV0ubWFwKFxcblxcdFxcdChsZXZlbCkgPT5cXG5cXHRcXHRcXHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRjb2xvcjogQ09MT1JTW2xldmVsXSxcXG5cXHRcXHRcXHRcXHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXFxuXFx0XFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdIH0pO1xcblxcdGNvbnN0IGJib3ggPSBuZXcgVGdkQm91bmRpbmdCb3goXFxuXFx0XFx0T2N0cmVlSW5mby5iYm94Lm1pbixcXG5cXHRcXHRPY3RyZWVJbmZvLmJib3gubWF4LFxcblxcdCkubWFrZUNvbnRhaW5pbmdDdWJlKCk7XFxuXFx0YmJveC5kZWJ1ZygpO1xcblxcdGNvbnN0IHZlY01pbiA9IG5ldyBUZ2RWZWMzKGJib3gubWluKTtcXG5cXHRjb25zdCB2ZWNNYXggPSBuZXcgVGdkVmVjMyhiYm94Lm1heCk7XFxuXFx0Y29uc3QgdmVjRGltID0gbmV3IFRnZFZlYzModmVjTWF4KS5zdWJ0cmFjdCh2ZWNNaW4pO1xcblxcdGNvbnN0IHJhZGl1cyA9IE1hdGgubWF4KHZlY0RpbS54LCB2ZWNEaW0ueSwgdmVjRGltLnopO1xcblxcdGNvbnN0IGNlbnRlciA9IG5ldyBUZ2RWZWMzKHZlY01heCkuYWRkKHZlY01pbikuc2NhbGUoMC41KTtcXG5cXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRjYW1lcmEudHJhbnNmby5wb3NpdGlvbiA9IGNlbnRlcjtcXG5cXHRjYW1lcmEubmVhciA9IDE7XFxuXFx0Y2FtZXJhLmZhciA9IHJhZGl1cyAqIDE7XFxuXFx0Y2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQocmFkaXVzLCByYWRpdXMpO1xcblxcdGNvbnN0IGF2YWlsYWJsZUZpbGVzID0gbmV3IFNldDxzdHJpbmc+KE9jdHJlZUluZm8uZmlsZXMuc3BsaXQoXFxcIixcXFwiKSk7XFxuXFx0Y29uc3QgbG9kID0gbmV3IFRnZFBhaW50ZXJMT0QoY29udGV4dCwge1xcblxcdFxcdGJib3gsXFxuXFx0XFx0YXN5bmMgZmFjdG9yeSh4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBsZXZlbDogbnVtYmVyKSB7XFxuXFx0XFx0XFx0Y29uc3QgZ2VvbWV0cnk6IFRnZEdlb21ldHJ5IHwgbnVsbCA9IGF3YWl0IGxvYWRHZW9tZXRyeShcXG5cXHRcXHRcXHRcXHR4LFxcblxcdFxcdFxcdFxcdHksXFxuXFx0XFx0XFx0XFx0eixcXG5cXHRcXHRcXHRcXHRsZXZlbCxcXG5cXHRcXHRcXHRcXHRhdmFpbGFibGVGaWxlcyxcXG5cXHRcXHRcXHQpO1xcblxcdFxcdFxcdGlmICghZ2VvbWV0cnkpIHJldHVybiBudWxsO1xcblxcblxcdFxcdFxcdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRcXHRjb2xvcjogW01hdGgucmFuZG9tKCksIE1hdGgucmFuZG9tKCksIE1hdGgucmFuZG9tKCksIDFdLFxcblxcdFxcdFxcdFxcdFxcdGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcXG5cXHRcXHRcXHRcXHR9KSwgLy8gbWF0ZXJpYWxzW2xldmVsXSwgLy8gbmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKClcXG5cXHRcXHRcXHR9KTtcXG5cXHRcXHR9LFxcblxcdFxcdHN1YmRpdmlzaW9uczogNCxcXG5cXHRcXHRzdXJmYWNlVGhyZXNob2xkOiAxLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGNoaWxkcmVuOiBbbG9kXSxcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdC8vIGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcblxcdHJldHVybiAoc2V0dGluZ3M6IHsgem9vbTogbnVtYmVyIH0pID0+IHtcXG5cXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRcXHRjYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IHRnZENhbGNNYXBSYW5nZShcXG5cXHRcXHRcXHRzZXR0aW5ncy56b29tLFxcblxcdFxcdFxcdDEsXFxuXFx0XFx0XFx0TUFYX1pPT00sXFxuXFx0XFx0XFx0cmFkaXVzICogMyxcXG5cXHRcXHRcXHQocmFkaXVzICogMykgLyBNQVhfWk9PTSxcXG5cXHRcXHQpO1xcblxcdFxcdGNhbWVyYS5uZWFyID0gTWF0aC5tYXgoMSwgY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgLSByYWRpdXMpO1xcblxcdFxcdGNhbWVyYS5mYXIgPSBjYW1lcmEudHJhbnNmby5kaXN0YW5jZSArIHJhZGl1cztcXG5cXHR9O1xcbn1cIn1cbmNvbnN0IEZVTEwgPSBcIi8vIGltcG9ydCBOZWdYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L25lZ1gud2VicFxcXCJcXG4vLyBpbXBvcnQgTmVnWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9uZWdZLndlYnBcXFwiXFxuLy8gaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvbmVnWi53ZWJwXFxcIlxcbi8vIGltcG9ydCBQb3NYIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L3Bvc1gud2VicFxcXCJcXG4vLyBpbXBvcnQgUG9zWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9wb3NZLndlYnBcXFwiXFxuLy8gaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC9za3kvcG9zWi53ZWJwXFxcIlxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5pbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdFRnZEJvdW5kaW5nQm94LFxcblxcdHRnZENhbGNNYXBSYW5nZSxcXG5cXHR0Z2RDb2xvck1ha2VIdWVXaGVlbCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkRGF0YXNldCxcXG5cXHRUZ2RHZW9tZXRyeSxcXG5cXHR0Z2RMb2FkQXJyYXlCdWZmZXIsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTE9ELFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RWZWMzLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IHsgT2N0cmVlSW5mbyB9IGZyb20gXFxcIi4vaW5mb1xcXCI7XFxuXFxuY29uc3QgTUFYX1pPT00gPSAxMjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgQ09MT1JTOiBBcnJheU51bWJlcjRbXSA9IHRnZENvbG9yTWFrZUh1ZVdoZWVsKHtcXG5cXHRcXHRzdGVwczogNixcXG5cXHR9KS5tYXAoKGNvbG9yKSA9PiBbY29sb3IuUiwgY29sb3IuRywgY29sb3IuQiwgMV0gYXMgQXJyYXlOdW1iZXI0KTtcXG5cXHRjb25zdCBtYXRlcmlhbHMgPSBbMCwgMSwgMiwgMywgNCwgNV0ubWFwKFxcblxcdFxcdChsZXZlbCkgPT5cXG5cXHRcXHRcXHRuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRjb2xvcjogQ09MT1JTW2xldmVsXSxcXG5cXHRcXHRcXHRcXHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXFxuXFx0XFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdIH0pO1xcblxcdGNvbnN0IGJib3ggPSBuZXcgVGdkQm91bmRpbmdCb3goXFxuXFx0XFx0T2N0cmVlSW5mby5iYm94Lm1pbixcXG5cXHRcXHRPY3RyZWVJbmZvLmJib3gubWF4LFxcblxcdCkubWFrZUNvbnRhaW5pbmdDdWJlKCk7XFxuXFx0YmJveC5kZWJ1ZygpO1xcblxcdGNvbnN0IHZlY01pbiA9IG5ldyBUZ2RWZWMzKGJib3gubWluKTtcXG5cXHRjb25zdCB2ZWNNYXggPSBuZXcgVGdkVmVjMyhiYm94Lm1heCk7XFxuXFx0Y29uc3QgdmVjRGltID0gbmV3IFRnZFZlYzModmVjTWF4KS5zdWJ0cmFjdCh2ZWNNaW4pO1xcblxcdGNvbnN0IHJhZGl1cyA9IE1hdGgubWF4KHZlY0RpbS54LCB2ZWNEaW0ueSwgdmVjRGltLnopO1xcblxcdGNvbnN0IGNlbnRlciA9IG5ldyBUZ2RWZWMzKHZlY01heCkuYWRkKHZlY01pbikuc2NhbGUoMC41KTtcXG5cXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRjYW1lcmEudHJhbnNmby5wb3NpdGlvbiA9IGNlbnRlcjtcXG5cXHRjYW1lcmEubmVhciA9IDE7XFxuXFx0Y2FtZXJhLmZhciA9IHJhZGl1cyAqIDE7XFxuXFx0Y2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQocmFkaXVzLCByYWRpdXMpO1xcblxcdGNvbnN0IGF2YWlsYWJsZUZpbGVzID0gbmV3IFNldDxzdHJpbmc+KE9jdHJlZUluZm8uZmlsZXMuc3BsaXQoXFxcIixcXFwiKSk7XFxuXFx0Y29uc3QgbG9kID0gbmV3IFRnZFBhaW50ZXJMT0QoY29udGV4dCwge1xcblxcdFxcdGJib3gsXFxuXFx0XFx0YXN5bmMgZmFjdG9yeSh4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBsZXZlbDogbnVtYmVyKSB7XFxuXFx0XFx0XFx0Y29uc3QgZ2VvbWV0cnk6IFRnZEdlb21ldHJ5IHwgbnVsbCA9IGF3YWl0IGxvYWRHZW9tZXRyeShcXG5cXHRcXHRcXHRcXHR4LFxcblxcdFxcdFxcdFxcdHksXFxuXFx0XFx0XFx0XFx0eixcXG5cXHRcXHRcXHRcXHRsZXZlbCxcXG5cXHRcXHRcXHRcXHRhdmFpbGFibGVGaWxlcyxcXG5cXHRcXHRcXHQpO1xcblxcdFxcdFxcdGlmICghZ2VvbWV0cnkpIHJldHVybiBudWxsO1xcblxcblxcdFxcdFxcdHJldHVybiBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdFxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcXG5cXHRcXHRcXHRcXHRcXHRjb2xvcjogW01hdGgucmFuZG9tKCksIE1hdGgucmFuZG9tKCksIE1hdGgucmFuZG9tKCksIDFdLFxcblxcdFxcdFxcdFxcdFxcdGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcXG5cXHRcXHRcXHRcXHR9KSwgLy8gbWF0ZXJpYWxzW2xldmVsXSwgLy8gbmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKClcXG5cXHRcXHRcXHR9KTtcXG5cXHRcXHR9LFxcblxcdFxcdHN1YmRpdmlzaW9uczogNCxcXG5cXHRcXHRzdXJmYWNlVGhyZXNob2xkOiAxLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGNoaWxkcmVuOiBbbG9kXSxcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdC8vIGN1bGw6IHdlYmdsUHJlc2V0Q3VsbC5iYWNrLFxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcblxcdHJldHVybiAoc2V0dGluZ3M6IHsgem9vbTogbnVtYmVyIH0pID0+IHtcXG5cXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRcXHRjYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IHRnZENhbGNNYXBSYW5nZShcXG5cXHRcXHRcXHRzZXR0aW5ncy56b29tLFxcblxcdFxcdFxcdDEsXFxuXFx0XFx0XFx0TUFYX1pPT00sXFxuXFx0XFx0XFx0cmFkaXVzICogMyxcXG5cXHRcXHRcXHQocmFkaXVzICogMykgLyBNQVhfWk9PTSxcXG5cXHRcXHQpO1xcblxcdFxcdGNhbWVyYS5uZWFyID0gTWF0aC5tYXgoMSwgY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgLSByYWRpdXMpO1xcblxcdFxcdGNhbWVyYS5mYXIgPSBjYW1lcmEudHJhbnNmby5kaXN0YW5jZSArIHJhZGl1cztcXG5cXHR9O1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRkaXNhYmxlRGVmYXVsdERvdWJsZVRhcFxcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdGluZXJ0aWFab29tOiAxMDAwLFxcblxcdFxcdFxcdFxcdHNwZWVkWm9vbTogMCxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdHNldHRpbmdzPXt7XFxuXFx0XFx0XFx0XFx0em9vbToge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwiWm9vbVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDEsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAxLFxcblxcdFxcdFxcdFxcdFxcdG1heDogTUFYX1pPT00sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXFxuZnVuY3Rpb24gdG9CaW4odmFsdWU6IG51bWJlciwgbGV2ZWw6IG51bWJlcik6IHN0cmluZyB7XFxuXFx0cmV0dXJuIHZhbHVlLnRvU3RyaW5nKDIpLnBhZFN0YXJ0KGxldmVsLCBcXFwiMFxcXCIpO1xcbn1cXG5cXG5hc3luYyBmdW5jdGlvbiBsb2FkR2VvbWV0cnkoXFxuXFx0eDogbnVtYmVyLFxcblxcdHk6IG51bWJlcixcXG5cXHR6OiBudW1iZXIsXFxuXFx0bGV2ZWw6IG51bWJlcixcXG5cXHRhdmFpbGFibGVGaWxlczogU2V0PHN0cmluZz4sXFxuKTogUHJvbWlzZTxUZ2RHZW9tZXRyeSB8IG51bGw+IHtcXG5cXHRjb25zdCBpZCA9IGAke3RvQmluKHgsIGxldmVsKX0ke3RvQmluKHksIGxldmVsKX0ke3RvQmluKHosIGxldmVsKX1gO1xcblxcdGlmICghYXZhaWxhYmxlRmlsZXMuaGFzKGlkKSkgcmV0dXJuIG51bGw7XFxuXFxuXFx0Y29uc3QgdXJsID1cXG5cXHRcXHRsZXZlbCA9PT0gMCA/IFxcXCIuL2Fzc2V0cy9uZXVyb24vMDIvMC5iaW5cXFwiIDogYC4vYXNzZXRzL25ldXJvbi8wMi8ke2lkfS5iaW5gO1xcblxcdGNvbnNvbGUubG9nKFxcXCJMb2FkaW5nIExPRCBibG9jazpcXFwiLCB1cmwpO1xcblxcdGNvbnN0IGJ1ZmZlciA9IGF3YWl0IHRnZExvYWRBcnJheUJ1ZmZlcih1cmwpO1xcblxcdGlmICghYnVmZmVyKSB0aHJvdyBuZXcgRXJyb3IoYFVuYWJsZSB0byBsb2FkICR7dXJsfSFgKTtcXG5cXG5cXHRjb25zb2xlLmRlYnVnKG5ldyBGbG9hdDMyQXJyYXkoYnVmZmVyKSk7XFxuXFx0Y29uc3QgZGF0YSA9IGJ1ZmZlci5zbGljZSg0KTtcXG5cXHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoXFxuXFx0XFx0e1xcblxcdFxcdFxcdFBPU0lUSU9OOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0Tk9STUFMOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHR7XFxuXFx0XFx0XFx0ZGF0YSxcXG5cXHRcXHR9LFxcblxcdCk7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSBuZXcgVGdkR2VvbWV0cnkoe1xcblxcdFxcdGRhdGFzZXQsXFxuXFx0XFx0YXR0UG9zaXRpb246IFxcXCJQT1NJVElPTlxcXCIsXFxuXFx0XFx0YXR0Tm9ybWFsOiBcXFwiTk9STUFMXFxcIixcXG5cXHR9KTtcXG5cXHRnZW9tZXRyeS5kZWJ1ZygpO1xcblxcdHJldHVybiBnZW9tZXRyeTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB0eXBlIHsgQXJyYXlOdW1iZXIzIH0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmV4cG9ydCBjb25zdCBPY3RyZWVJbmZvOiB7XG5cdGJib3g6IHtcblx0XHRtaW46IEFycmF5TnVtYmVyMztcblx0XHRtYXg6IEFycmF5TnVtYmVyMztcblx0fTtcblx0ZmlsZXM6IHN0cmluZztcbn0gPSB7XG5cdGJib3g6IHtcblx0XHRtaW46IFs0MjguMDE2MDYyNSwgOTM4Ljk2Nzg3NSwgODQyLjY0MDA2MjVdLFxuXHRcdG1heDogWzU3MC40MzIsIDEwNTAuNTUyMTI1LCA5MzAuNjQwMTI1XSxcblx0fSxcblx0ZmlsZXM6XG5cdFx0XCIwMDAwMDAxMDEsMDAwMTEwMTAxLDEwMDAxMDAxMSwwMDAwMDAxMDAsMDAwMTExLDAxMTAxMDAxMSwwMTEwMTEsMTAwMDEwMDEwLDExMTAxMDAwMSwwMTEwMTAsMTEwMTAwMTAwLDEwMTEwMDEwMCwxMTAxMDEsMTEwMDEwMDAxLDAsMDExLDExMTAxMCwwMDAwMDExMDAsMDEwMDEwMDExLDAxMDEwMDEwMSwwMDExMTAxMDEsMDEwMTAwMTEwLDAwMTAxMDExMCwxMDAxMDEsMDEwMTAxMTEwLDEwMDEwMDEwMCwwMDExMDAxMDEsMDAxMTAxMTAxLDAxMTAxMTEwMCwwMDEwMTAxMDEsMTEwMDEwMDEwLDExMDEwMCwwMDExMTAsMTAxMDEwMDEwLDExMTAxMDAxMCwxMTAwMTEwMTEsMDEwMDExMTAwLDAwMDAxMTEwMSwxMDEwMTAsMDEwMTAxLDAwMTAwMTEwMSwwMDEwMTAsMTExMDAxLDExMDEwMDAxMSwwMDEsMDEwMDExMTAxLDAxMTEwMDEwMCwwMTAwMTEwMTEsMDAxMDExMTEwLDAxMDAxMDEwMCwwMTAxMTAsMDAwMDExMTEwLDAxMTAxMTEwMSwxMTEsMDAwMTEwLDAwMDAxMCwwMDAxMTExMDEsMTEwLDAwMDAwMTEwMSwwMDEwMTExMDAsMTAwLDAwMTAxMTEwMSwwMDAsMTAxMDEwMDExXCIsXG59O1xuIiwiLy8gaW1wb3J0IE5lZ1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L25lZ1gud2VicFwiXG4vLyBpbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvbmVnWS53ZWJwXCJcbi8vIGltcG9ydCBOZWdaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9uZWdaLndlYnBcIlxuLy8gaW1wb3J0IFBvc1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvc2t5L3Bvc1gud2VicFwiXG4vLyBpbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC9za3kvcG9zWS53ZWJwXCJcbi8vIGltcG9ydCBQb3NaIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwL3NreS9wb3NaLndlYnBcIlxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5pbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0VGdkQm91bmRpbmdCb3gsXG5cdHRnZENhbGNNYXBSYW5nZSxcblx0dGdkQ29sb3JNYWtlSHVlV2hlZWwsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRGF0YXNldCxcblx0VGdkR2VvbWV0cnksXG5cdHRnZExvYWRBcnJheUJ1ZmZlcixcblx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJMT0QsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFZlYzMsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IHsgT2N0cmVlSW5mbyB9IGZyb20gXCIuL2luZm9cIjtcblxuY29uc3QgTUFYX1pPT00gPSAxMjtcblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnN0IENPTE9SUzogQXJyYXlOdW1iZXI0W10gPSB0Z2RDb2xvck1ha2VIdWVXaGVlbCh7XG5cdFx0c3RlcHM6IDYsXG5cdH0pLm1hcCgoY29sb3IpID0+IFtjb2xvci5SLCBjb2xvci5HLCBjb2xvci5CLCAxXSBhcyBBcnJheU51bWJlcjQpO1xuXHRjb25zdCBtYXRlcmlhbHMgPSBbMCwgMSwgMiwgMywgNCwgNV0ubWFwKFxuXHRcdChsZXZlbCkgPT5cblx0XHRcdG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuXHRcdFx0XHRjb2xvcjogQ09MT1JTW2xldmVsXSxcblx0XHRcdFx0bG9ja0xpZ2h0c1RvQ2FtZXJhOiB0cnVlLFxuXHRcdFx0fSksXG5cdCk7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0gfSk7XG5cdGNvbnN0IGJib3ggPSBuZXcgVGdkQm91bmRpbmdCb3goXG5cdFx0T2N0cmVlSW5mby5iYm94Lm1pbixcblx0XHRPY3RyZWVJbmZvLmJib3gubWF4LFxuXHQpLm1ha2VDb250YWluaW5nQ3ViZSgpO1xuXHRiYm94LmRlYnVnKCk7XG5cdGNvbnN0IHZlY01pbiA9IG5ldyBUZ2RWZWMzKGJib3gubWluKTtcblx0Y29uc3QgdmVjTWF4ID0gbmV3IFRnZFZlYzMoYmJveC5tYXgpO1xuXHRjb25zdCB2ZWNEaW0gPSBuZXcgVGdkVmVjMyh2ZWNNYXgpLnN1YnRyYWN0KHZlY01pbik7XG5cdGNvbnN0IHJhZGl1cyA9IE1hdGgubWF4KHZlY0RpbS54LCB2ZWNEaW0ueSwgdmVjRGltLnopO1xuXHRjb25zdCBjZW50ZXIgPSBuZXcgVGdkVmVjMyh2ZWNNYXgpLmFkZCh2ZWNNaW4pLnNjYWxlKDAuNSk7XG5cdGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0O1xuXHRjYW1lcmEudHJhbnNmby5wb3NpdGlvbiA9IGNlbnRlcjtcblx0Y2FtZXJhLm5lYXIgPSAxO1xuXHRjYW1lcmEuZmFyID0gcmFkaXVzICogMTtcblx0Y2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQocmFkaXVzLCByYWRpdXMpO1xuXHRjb25zdCBhdmFpbGFibGVGaWxlcyA9IG5ldyBTZXQ8c3RyaW5nPihPY3RyZWVJbmZvLmZpbGVzLnNwbGl0KFwiLFwiKSk7XG5cdGNvbnN0IGxvZCA9IG5ldyBUZ2RQYWludGVyTE9EKGNvbnRleHQsIHtcblx0XHRiYm94LFxuXHRcdGFzeW5jIGZhY3RvcnkoeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgbGV2ZWw6IG51bWJlcikge1xuXHRcdFx0Y29uc3QgZ2VvbWV0cnk6IFRnZEdlb21ldHJ5IHwgbnVsbCA9IGF3YWl0IGxvYWRHZW9tZXRyeShcblx0XHRcdFx0eCxcblx0XHRcdFx0eSxcblx0XHRcdFx0eixcblx0XHRcdFx0bGV2ZWwsXG5cdFx0XHRcdGF2YWlsYWJsZUZpbGVzLFxuXHRcdFx0KTtcblx0XHRcdGlmICghZ2VvbWV0cnkpIHJldHVybiBudWxsO1xuXG5cdFx0XHRyZXR1cm4gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRcdFx0Z2VvbWV0cnksXG5cdFx0XHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKHtcblx0XHRcdFx0XHRjb2xvcjogW01hdGgucmFuZG9tKCksIE1hdGgucmFuZG9tKCksIE1hdGgucmFuZG9tKCksIDFdLFxuXHRcdFx0XHRcdGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcblx0XHRcdFx0fSksIC8vIG1hdGVyaWFsc1tsZXZlbF0sIC8vIG5ldyBUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbigpXG5cdFx0XHR9KTtcblx0XHR9LFxuXHRcdHN1YmRpdmlzaW9uczogNCxcblx0XHRzdXJmYWNlVGhyZXNob2xkOiAxLFxuXHR9KTtcblx0Y29udGV4dC5hZGQoXG5cdFx0Y2xlYXIsXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRjaGlsZHJlbjogW2xvZF0sXG5cdFx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHRcdFx0Ly8gY3VsbDogd2ViZ2xQcmVzZXRDdWxsLmJhY2ssXG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGFpbnQoKTtcblx0cmV0dXJuIChzZXR0aW5nczogeyB6b29tOiBudW1iZXIgfSkgPT4ge1xuXHRcdGNvbnN0IHsgY2FtZXJhIH0gPSBjb250ZXh0O1xuXHRcdGNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gdGdkQ2FsY01hcFJhbmdlKFxuXHRcdFx0c2V0dGluZ3Muem9vbSxcblx0XHRcdDEsXG5cdFx0XHRNQVhfWk9PTSxcblx0XHRcdHJhZGl1cyAqIDMsXG5cdFx0XHQocmFkaXVzICogMykgLyBNQVhfWk9PTSxcblx0XHQpO1xuXHRcdGNhbWVyYS5uZWFyID0gTWF0aC5tYXgoMSwgY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgLSByYWRpdXMpO1xuXHRcdGNhbWVyYS5mYXIgPSBjYW1lcmEudHJhbnNmby5kaXN0YW5jZSArIHJhZGl1cztcblx0fTtcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0ZGlzYWJsZURlZmF1bHREb3VibGVUYXBcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0Y29udHJvbGxlcj17e1xuXHRcdFx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0XHRcdGluZXJ0aWFab29tOiAxMDAwLFxuXHRcdFx0XHRzcGVlZFpvb206IDAsXG5cdFx0XHR9fVxuXHRcdFx0c2V0dGluZ3M9e3tcblx0XHRcdFx0em9vbToge1xuXHRcdFx0XHRcdGxhYmVsOiBcIlpvb21cIixcblx0XHRcdFx0XHR2YWx1ZTogMSxcblx0XHRcdFx0XHRtaW46IDEsXG5cdFx0XHRcdFx0bWF4OiBNQVhfWk9PTSxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cblxuZnVuY3Rpb24gdG9CaW4odmFsdWU6IG51bWJlciwgbGV2ZWw6IG51bWJlcik6IHN0cmluZyB7XG5cdHJldHVybiB2YWx1ZS50b1N0cmluZygyKS5wYWRTdGFydChsZXZlbCwgXCIwXCIpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBsb2FkR2VvbWV0cnkoXG5cdHg6IG51bWJlcixcblx0eTogbnVtYmVyLFxuXHR6OiBudW1iZXIsXG5cdGxldmVsOiBudW1iZXIsXG5cdGF2YWlsYWJsZUZpbGVzOiBTZXQ8c3RyaW5nPixcbik6IFByb21pc2U8VGdkR2VvbWV0cnkgfCBudWxsPiB7XG5cdGNvbnN0IGlkID0gYCR7dG9CaW4oeCwgbGV2ZWwpfSR7dG9CaW4oeSwgbGV2ZWwpfSR7dG9CaW4oeiwgbGV2ZWwpfWA7XG5cdGlmICghYXZhaWxhYmxlRmlsZXMuaGFzKGlkKSkgcmV0dXJuIG51bGw7XG5cblx0Y29uc3QgdXJsID1cblx0XHRsZXZlbCA9PT0gMCA/IFwiLi9hc3NldHMvbmV1cm9uLzAyLzAuYmluXCIgOiBgLi9hc3NldHMvbmV1cm9uLzAyLyR7aWR9LmJpbmA7XG5cdGNvbnNvbGUubG9nKFwiTG9hZGluZyBMT0QgYmxvY2s6XCIsIHVybCk7XG5cdGNvbnN0IGJ1ZmZlciA9IGF3YWl0IHRnZExvYWRBcnJheUJ1ZmZlcih1cmwpO1xuXHRpZiAoIWJ1ZmZlcikgdGhyb3cgbmV3IEVycm9yKGBVbmFibGUgdG8gbG9hZCAke3VybH0hYCk7XG5cblx0Y29uc29sZS5kZWJ1ZyhuZXcgRmxvYXQzMkFycmF5KGJ1ZmZlcikpO1xuXHRjb25zdCBkYXRhID0gYnVmZmVyLnNsaWNlKDQpO1xuXHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoXG5cdFx0e1xuXHRcdFx0UE9TSVRJT046IFwidmVjM1wiLFxuXHRcdFx0Tk9STUFMOiBcInZlYzNcIixcblx0XHR9LFxuXHRcdHtcblx0XHRcdGRhdGEsXG5cdFx0fSxcblx0KTtcblx0Y29uc3QgZ2VvbWV0cnkgPSBuZXcgVGdkR2VvbWV0cnkoe1xuXHRcdGRhdGFzZXQsXG5cdFx0YXR0UG9zaXRpb246IFwiUE9TSVRJT05cIixcblx0XHRhdHROb3JtYWw6IFwiTk9STUFMXCIsXG5cdH0pO1xuXHRnZW9tZXRyeS5kZWJ1ZygpO1xuXHRyZXR1cm4gZ2VvbWV0cnk7XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIk9jdHJlZUluZm8iLCJWaWV3IiwiVGdkQm91bmRpbmdCb3giLCJ0Z2RDYWxjTWFwUmFuZ2UiLCJ0Z2RDb2xvck1ha2VIdWVXaGVlbCIsIlRnZERhdGFzZXQiLCJUZ2RHZW9tZXRyeSIsInRnZExvYWRBcnJheUJ1ZmZlciIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJMT0QiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFZlYzMiLCJ3ZWJnbFByZXNldERlcHRoIiwiTUFYX1pPT00iLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsIkNPTE9SUyIsImNvbG9yIiwibWF0ZXJpYWxzIiwibGV2ZWwiLCJjbGVhciIsImJib3giLCJ2ZWNNaW4iLCJ2ZWNNYXgiLCJ2ZWNEaW0iLCJyYWRpdXMiLCJNYXRoIiwiY2VudGVyIiwiY2FtZXJhIiwiYXZhaWxhYmxlRmlsZXMiLCJTZXQiLCJsb2QiLCJmYWN0b3J5IiwieCIsInkiLCJ6IiwiZ2VvbWV0cnkiLCJsb2FkR2VvbWV0cnkiLCJzZXR0aW5ncyIsInRvQmluIiwidmFsdWUiLCJpZCIsInVybCIsImJ1ZmZlciIsImRhdGEiLCJkYXRhc2V0IiwiY29uc29sZSIsIkVycm9yIiwiRmxvYXQzMkFycmF5IiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJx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