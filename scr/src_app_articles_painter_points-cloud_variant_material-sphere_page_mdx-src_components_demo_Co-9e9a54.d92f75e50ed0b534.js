"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_points-cloud_variant_material-sphere_page_mdx-src_components_demo_Co-9e9a54"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
81006(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/uv-grid-2x2.eb55dec2a09ac483.webp";

},
8755(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/high-res-monkey.5d18cfe478366fe5.glb";

},
87865(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _points_cloud_demo__rspack_import_2 = __webpack_require__(26681);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tcontext.camera.transfo.distance = 5\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tmaxZoom: 5,\n\t\tminZoom: 0.5,\n\t\tspeedZoom: 1,\n\t})\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.2, 0.3, 1],\n\t\tdepth: 1,\n\t})\n\tconst texture = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"LINEAR\",\n\t\t\tmagFilter: \"LINEAR\",\n\t\t\twrapS: \"CLAMP_TO_EDGE\",\n\t\t\twrapT: \"CLAMP_TO_EDGE\",\n\t\t},\n\t}).loadBitmap(createPalette())\n\tconst dataset = makeDataset(assets.glb.monkey)\n\tconsole.log(\"🐞 [points-cloud.demo@52] dataset.count =\", dataset.count) // @FIXME: Remove this line written on 2026-06-02 at 15:07\n\tconst cloud = new TgdPainterPointsCloud(context, {\n\t\tdataPoint: new Float32Array(dataset.data),\n\t\tdataUV: new Float32Array(makeUV(assets.glb.monkey)),\n\t\ttexture,\n\t\tfragCode: TgdPainterPointsCloud.fragCodeSphere({ depthPrecision: \"low\" }),\n\t})\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cloud],\n\t})\n\tcontext.add(clear, state)\n\tcontext.paint()"
};
var FULL = "import {\n\tTgdColor,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\ttype TgdDataGlb,\n\tTgdDataset,\n\tTgdPainterClear,\n\tTgdPainterPointsCloud,\n\tTgdPainterState,\n\tTgdTexture2D,\n\ttgdCanvasCreatePalette,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\"\nimport MonkeyURL from \"@/assets/mesh/high-res-monkey.glb\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.transfo.distance = 5\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tmaxZoom: 5,\n\t\tminZoom: 0.5,\n\t\tspeedZoom: 1,\n\t})\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.2, 0.3, 1],\n\t\tdepth: 1,\n\t})\n\tconst texture = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"LINEAR\",\n\t\t\tmagFilter: \"LINEAR\",\n\t\t\twrapS: \"CLAMP_TO_EDGE\",\n\t\t\twrapT: \"CLAMP_TO_EDGE\",\n\t\t},\n\t}).loadBitmap(createPalette())\n\tconst dataset = makeDataset(assets.glb.monkey)\n\tconsole.log(\"🐞 [points-cloud.demo@52] dataset.count =\", dataset.count) // @FIXME: Remove this line written on 2026-06-02 at 15:07\n\tconst cloud = new TgdPainterPointsCloud(context, {\n\t\tdataPoint: new Float32Array(dataset.data),\n\t\tdataUV: new Float32Array(makeUV(assets.glb.monkey)),\n\t\ttexture,\n\t\tfragCode: TgdPainterPointsCloud.fragCodeSphere({ depthPrecision: \"low\" }),\n\t})\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cloud],\n\t})\n\tcontext.add(clear, state)\n\tcontext.paint()\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t\tassets={{\n\t\t\t\tglb: { monkey: MonkeyURL },\n\t\t\t}}\n\t\t/>\n\t)\n}\n\nfunction makeDataset(glb: TgdDataGlb) {\n\tconst dataset = new TgdDataset({\n\t\tPOSITION: \"vec4\",\n\t})\n\tglb.setAttrib(dataset, \"POSITION\")\n\tconst { set } = dataset.getAttribAccessor(\"POSITION\")\n\tconst count = dataset.count\n\tconst radius = 0.01\n\tfor (let i = 0; i < count; i++) {\n\t\tset(radius, i, 3)\n\t}\n\treturn dataset\n}\n\nfunction makeUV(glb: TgdDataGlb) {\n\tconst uvs: number[] = []\n\tconst dataset = new TgdDataset({\n\t\tNORMAL: \"vec4\",\n\t})\n\tglb.setAttrib(dataset, \"NORMAL\")\n\tconst { get } = dataset.getAttribAccessor(\"NORMAL\")\n\tconst count = dataset.count\n\tfor (let i = 0; i < count; i++) {\n\t\tconst nx = get(i, 0)\n\t\tconst ny = get(i, 1)\n\t\t// const nz = get(i, 2);\n\t\tconst u = 0.5 * (1 + nx)\n\t\tconst v = 0.5 * (1 + ny)\n\t\tuvs.push(u, v)\n\t}\n\treturn uvs\n}\n\nfunction createPalette() {\n\tconst colors: TgdColor[] = []\n\tconst S = 1\n\tfor (const L of [0.1, 0.5, 0.9]) {\n\t\tfor (const H of [0, 0.2, 0.4, 0.6, 0.8, 1]) {\n\t\t\tcolors.push(TgdColor.fromHSL(H, S, L))\n\t\t}\n\t}\n\treturn tgdCanvasCreatePalette(colors, 6)\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_points_cloud_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/many.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/many.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/many.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
26681(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _assets_mesh_high_res_monkey_glb__rspack_import_2 = __webpack_require__(8755);
/* import */ var _components_demo_Tgd__rspack_import_3 = __webpack_require__(43475);




function init(context, assets) {
    // #begin
    context.camera.transfo.distance = 5;
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 1000,
        maxZoom: 5,
        minZoom: 0.5,
        speedZoom: 1
    });
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.2,
            0.3,
            1
        ],
        depth: 1
    });
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        params: {
            minFilter: "LINEAR",
            magFilter: "LINEAR",
            wrapS: "CLAMP_TO_EDGE",
            wrapT: "CLAMP_TO_EDGE"
        }
    }).loadBitmap(createPalette());
    var dataset = makeDataset(assets.glb.monkey);
    console.log("🐞 [points-cloud.demo@52] dataset.count =", dataset.count); // @FIXME: Remove this line written on 2026-06-02 at 15:07
    var cloud = new _tolokoban_tgd__rspack_import_1.TgdPainterPointsCloud(context, {
        dataPoint: new Float32Array(dataset.data),
        dataUV: new Float32Array(makeUV(assets.glb.monkey)),
        texture: texture,
        fragCode: _tolokoban_tgd__rspack_import_1.TgdPainterPointsCloud.fragCodeSphere({
            depthPrecision: "low"
        })
    });
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            cloud
        ]
    });
    context.add(clear, state);
    context.paint();
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_3["default"], {
        onReady: init,
        gizmo: true,
        options: {
            preserveDrawingBuffer: true
        },
        assets: {
            glb: {
                monkey: _assets_mesh_high_res_monkey_glb__rspack_import_2
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/many.demo/points-cloud.demo.tsx",
        lineNumber: 57,
        columnNumber: 3
    }, this);
}
function makeDataset(glb) {
    var dataset = new _tolokoban_tgd__rspack_import_1.TgdDataset({
        POSITION: "vec4"
    });
    glb.setAttrib(dataset, "POSITION");
    var set = dataset.getAttribAccessor("POSITION").set;
    var count = dataset.count;
    var radius = 0.01;
    for(var i = 0; i < count; i++){
        set(radius, i, 3);
    }
    return dataset;
}
function makeUV(glb) {
    var uvs = [];
    var dataset = new _tolokoban_tgd__rspack_import_1.TgdDataset({
        NORMAL: "vec4"
    });
    glb.setAttrib(dataset, "NORMAL");
    var get = dataset.getAttribAccessor("NORMAL").get;
    var count = dataset.count;
    for(var i = 0; i < count; i++){
        var nx = get(i, 0);
        var ny = get(i, 1);
        // const nz = get(i, 2);
        var u = 0.5 * (1 + nx);
        var v = 0.5 * (1 + ny);
        uvs.push(u, v);
    }
    return uvs;
}
function createPalette() {
    var colors = [];
    var S = 1;
    for(var _i = 0, _iter = [
        0.1,
        0.5,
        0.9
    ]; _i < _iter.length; _i++){
        var L = _iter[_i];
        for(var _i1 = 0, _iter1 = [
            0,
            0.2,
            0.4,
            0.6,
            0.8,
            1
        ]; _i1 < _iter1.length; _i1++){
            var H = _iter1[_i1];
            colors.push(_tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(H, S, L));
        }
    }
    return (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreatePalette)(colors, 6);
}


},
29529(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _points_cloud_demo__rspack_import_2 = __webpack_require__(12505);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tcontext.camera = new TgdCameraOrthographic()\n\tcontext.execBeforeNextPaint(() => {\n\t\tconst radius = 3\n\t\tcontext.camera.fitBoundingBox(\n\t\t\tnew TgdBoundingBox().addSphere(0, 0, 0, radius),\n\t\t)\n\t})\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.2, 0.3, 1],\n\t\tdepth: 1,\n\t})\n\tconst { texture, dataPoint, dataUV } = createData(context)\n\tconst groups: Record<string, TgdPainterGroup> = {}\n\tconst clouds: TgdPainterPointsCloud[] = []\n\tfor (const depthPrecision of DEPTH_PRECISION_ARRAY) {\n\t\tif (!depthPrecision) continue\n\n\t\tconst cloud = new TgdPainterPointsCloud(context, {\n\t\t\tdataPoint,\n\t\t\tdataUV,\n\t\t\ttexture,\n\t\t\tradiusMultiplier: 1.5,\n\t\t\tminSizeInPixels: 32,\n\t\t\tfragCode: TgdPainterPointsCloud.fragCodeSphere({ depthPrecision }),\n\t\t})\n\t\tclouds.push(cloud)\n\t\tgroups[depthPrecision] = new TgdPainterGroup([cloud], {\n\t\t\tactive: depthPrecision === \"low\",\n\t\t})\n\t}\n\tconst cube = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometryBox({ sizeX: 2, sizeY: 2, sizeZ: 2 }),\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: new TgdTexture2D(context).loadBitmap(assets.image.grid),\n\t\t\tambient: new TgdLight({\n\t\t\t\tcolor: [0.5, 0.5, 0.5, 1],\n\t\t\t}),\n\t\t}),\n\t})\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cube, ...Object.values(groups)],\n\t})\n\tcontext.add(clear, state)\n\tcontext.paint()"
};
var FULL = "import {\n\tTgdBoundingBox,\n\tTgdCameraOrthographic,\n\tTgdColor,\n\ttype TgdContext,\n\tTgdDataset,\n\tTgdGeometryBox,\n\tTgdLight,\n\tTgdMaterialDiffuse,\n\tTgdMaterialFaceOrientation,\n\tTgdPainterClear,\n\tTgdPainterGroup,\n\tTgdPainterMesh,\n\tTgdPainterPointsCloud,\n\tTgdPainterState,\n\ttype TgdPointsCloudFragCodeSphereOptions,\n\tTgdTexture2D,\n\ttgdCanvasCreatePalette,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\"\nimport GridURL from \"@/assets/image/uv-grid-2x2.webp\"\nimport View, { Assets } from \"@/components/demo/Tgd\"\n\nconst DEPTH_PRECISION_ARRAY: TgdPointsCloudFragCodeSphereOptions[\"depthPrecision\"][] =\n\t[\"none\", \"low\", \"high\"]\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera = new TgdCameraOrthographic()\n\tcontext.execBeforeNextPaint(() => {\n\t\tconst radius = 3\n\t\tcontext.camera.fitBoundingBox(\n\t\t\tnew TgdBoundingBox().addSphere(0, 0, 0, radius),\n\t\t)\n\t})\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.1, 0.2, 0.3, 1],\n\t\tdepth: 1,\n\t})\n\tconst { texture, dataPoint, dataUV } = createData(context)\n\tconst groups: Record<string, TgdPainterGroup> = {}\n\tconst clouds: TgdPainterPointsCloud[] = []\n\tfor (const depthPrecision of DEPTH_PRECISION_ARRAY) {\n\t\tif (!depthPrecision) continue\n\n\t\tconst cloud = new TgdPainterPointsCloud(context, {\n\t\t\tdataPoint,\n\t\t\tdataUV,\n\t\t\ttexture,\n\t\t\tradiusMultiplier: 1.5,\n\t\t\tminSizeInPixels: 32,\n\t\t\tfragCode: TgdPainterPointsCloud.fragCodeSphere({ depthPrecision }),\n\t\t})\n\t\tclouds.push(cloud)\n\t\tgroups[depthPrecision] = new TgdPainterGroup([cloud], {\n\t\t\tactive: depthPrecision === \"low\",\n\t\t})\n\t}\n\tconst cube = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometryBox({ sizeX: 2, sizeY: 2, sizeZ: 2 }),\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: new TgdTexture2D(context).loadBitmap(assets.image.grid),\n\t\t\tambient: new TgdLight({\n\t\t\t\tcolor: [0.5, 0.5, 0.5, 1],\n\t\t\t}),\n\t\t}),\n\t})\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cube, ...Object.values(groups)],\n\t})\n\tcontext.add(clear, state)\n\tcontext.paint()\n\treturn (settings: Record<string, number>) => {\n\t\tfor (const cloud of clouds) {\n\t\t\tcloud.radiusMultiplier = settings.radiusMultiplier\n\t\t}\n\t\tfor (const depthPrecision of DEPTH_PRECISION_ARRAY) {\n\t\t\tif (!depthPrecision) continue\n\n\t\t\tconst group = groups[depthPrecision]\n\t\t\tgroup.active =\n\t\t\t\tdepthPrecision === DEPTH_PRECISION_ARRAY[settings.depthPrecision]\n\t\t}\n\t\tcontext.paint()\n\t}\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\tgrid: GridURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 2000,\n\t\t\t\tmaxZoom: 5,\n\t\t\t\tminZoom: 0.25,\n\t\t\t\tspeedZoom: 1,\n\t\t\t}}\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\tdepthPrecision: {\n\t\t\t\t\tlabel: \"depthPrecision\",\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tstep: [\"none\", \"low\", \"high\"],\n\t\t\t\t},\n\t\t\t\tradiusMultiplier: {\n\t\t\t\t\tlabel: \"radiusMultiplier\",\n\t\t\t\t\tvalue: 1.5,\n\t\t\t\t\tmin: 0.5,\n\t\t\t\t\tmax: 2,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t)\n}\n\nfunction createData(context: TgdContext) {\n\tconst dataset = new TgdDataset({\n\t\tPOSITION: \"vec4\",\n\t})\n\tconst coords: number[] = []\n\tconst uvs: number[] = []\n\tconst colors: TgdColor[] = []\n\tconst values = [-1, +1]\n\tconst radius = 1\n\tlet index = 0\n\tfor (const x of values) {\n\t\tfor (const y of values) {\n\t\t\tfor (const z of values) {\n\t\t\t\tcoords.push(x, y, z, radius)\n\t\t\t\tconst u = index / 8\n\t\t\t\tuvs.push(u, u)\n\t\t\t\tcolors.push(TgdColor.fromHSL(u, 1, 0.5))\n\t\t\t\tconst dist = 1.666\n\t\t\t\tcoords.push(dist * x, dist * y, dist * z, radius / 2)\n\t\t\t\tuvs.push(u + 0.5, u + 0.5)\n\t\t\t\tindex++\n\t\t\t}\n\t\t}\n\t}\n\tdataset.set(\"POSITION\", new Float32Array(coords))\n\tconst texture = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"NEAREST\",\n\t\t\tmagFilter: \"NEAREST\",\n\t\t},\n\t}).loadBitmap(tgdCanvasCreatePalette(colors))\n\treturn {\n\t\ttexture,\n\t\tdataUV: new Float32Array(uvs),\n\t\tdataPoint: new Float32Array(dataset.data),\n\t}\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_points_cloud_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/points-cloud.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/points-cloud.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/points-cloud.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
12505(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _assets_image_uv_grid_2x2_webp__rspack_import_2 = __webpack_require__(81006);
/* import */ var _components_demo_Tgd__rspack_import_3 = __webpack_require__(43475);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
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




var DEPTH_PRECISION_ARRAY = [
    "none",
    "low",
    "high"
];
function init(context, assets) {
    // #begin
    context.camera = new _tolokoban_tgd__rspack_import_1.TgdCameraOrthographic();
    context.execBeforeNextPaint(function() {
        var radius = 3;
        context.camera.fitBoundingBox(new _tolokoban_tgd__rspack_import_1.TgdBoundingBox().addSphere(0, 0, 0, radius));
    });
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.2,
            0.3,
            1
        ],
        depth: 1
    });
    var _createData = createData(context), texture = _createData.texture, dataPoint = _createData.dataPoint, dataUV = _createData.dataUV;
    var groups = {};
    var clouds = [];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = DEPTH_PRECISION_ARRAY[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var depthPrecision = _step.value;
            if (!depthPrecision) continue;
            var cloud = new _tolokoban_tgd__rspack_import_1.TgdPainterPointsCloud(context, {
                dataPoint: dataPoint,
                dataUV: dataUV,
                texture: texture,
                radiusMultiplier: 1.5,
                minSizeInPixels: 32,
                fragCode: _tolokoban_tgd__rspack_import_1.TgdPainterPointsCloud.fragCodeSphere({
                    depthPrecision: depthPrecision
                })
            });
            clouds.push(cloud);
            groups[depthPrecision] = new _tolokoban_tgd__rspack_import_1.TgdPainterGroup([
                cloud
            ], {
                active: depthPrecision === "low"
            });
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var cube = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox({
            sizeX: 2,
            sizeY: 2,
            sizeZ: 2
        }),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(assets.image.grid),
            ambient: new _tolokoban_tgd__rspack_import_1.TgdLight({
                color: [
                    0.5,
                    0.5,
                    0.5,
                    1
                ]
            })
        })
    });
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            cube
        ].concat(_to_consumable_array(Object.values(groups)))
    });
    context.add(clear, state);
    context.paint();
    // #end
    return function(settings) {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = clouds[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var cloud = _step.value;
                cloud.radiusMultiplier = settings.radiusMultiplier;
            }
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
        var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
        try {
            for(var _iterator1 = DEPTH_PRECISION_ARRAY[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                var depthPrecision = _step1.value;
                if (!depthPrecision) continue;
                var group = groups[depthPrecision];
                group.active = depthPrecision === DEPTH_PRECISION_ARRAY[settings.depthPrecision];
            }
        } catch (err) {
            _didIteratorError1 = true;
            _iteratorError1 = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                    _iterator1.return();
                }
            } finally{
                if (_didIteratorError1) {
                    throw _iteratorError1;
                }
            }
        }
        context.paint();
    };
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_3["default"], {
        onReady: init,
        gizmo: true,
        assets: {
            image: {
                grid: _assets_image_uv_grid_2x2_webp__rspack_import_2
            }
        },
        controller: {
            inertiaOrbit: 2000,
            maxZoom: 5,
            minZoom: 0.25,
            speedZoom: 1
        },
        options: {
            preserveDrawingBuffer: true
        },
        settings: {
            depthPrecision: {
                label: "depthPrecision",
                value: 1,
                step: [
                    "none",
                    "low",
                    "high"
                ]
            },
            radiusMultiplier: {
                label: "radiusMultiplier",
                value: 1.5,
                min: 0.5,
                max: 2
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/_/points-cloud.demo/points-cloud.demo.tsx",
        lineNumber: 92,
        columnNumber: 3
    }, this);
}
function createData(context) {
    var dataset = new _tolokoban_tgd__rspack_import_1.TgdDataset({
        POSITION: "vec4"
    });
    var coords = [];
    var uvs = [];
    var colors = [];
    var values = [
        -1,
        +1
    ];
    var radius = 1;
    var index = 0;
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = values[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var x = _step.value;
            var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
            try {
                for(var _iterator1 = values[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                    var y = _step1.value;
                    var _iteratorNormalCompletion2 = true, _didIteratorError2 = false, _iteratorError2 = undefined;
                    try {
                        for(var _iterator2 = values[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true){
                            var z = _step2.value;
                            coords.push(x, y, z, radius);
                            var u = index / 8;
                            uvs.push(u, u);
                            colors.push(_tolokoban_tgd__rspack_import_1.TgdColor.fromHSL(u, 1, 0.5));
                            var dist = 1.666;
                            coords.push(dist * x, dist * y, dist * z, radius / 2);
                            uvs.push(u + 0.5, u + 0.5);
                            index++;
                        }
                    } catch (err) {
                        _didIteratorError2 = true;
                        _iteratorError2 = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                                _iterator2.return();
                            }
                        } finally{
                            if (_didIteratorError2) {
                                throw _iteratorError2;
                            }
                        }
                    }
                }
            } catch (err) {
                _didIteratorError1 = true;
                _iteratorError1 = err;
            } finally{
                try {
                    if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                        _iterator1.return();
                    }
                } finally{
                    if (_didIteratorError1) {
                        throw _iteratorError1;
                    }
                }
            }
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    dataset.set("POSITION", new Float32Array(coords));
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        params: {
            minFilter: "NEAREST",
            magFilter: "NEAREST"
        }
    }).loadBitmap((0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreatePalette)(colors));
    return {
        texture: texture,
        dataUV: new Float32Array(uvs),
        dataPoint: new Float32Array(dataset.data)
    };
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
33168(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _points_cloud_demo__rspack_import_1 = __webpack_require__(29529);
/* import */ var _many_demo__rspack_import_2 = __webpack_require__(87865);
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
        p: "p",
        strong: "strong"
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Points Clouds"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/types/TgdPointsCloudFragCodeSphereOptions.html",
                    children: "TgdPainterPointsCloud.fragCodeSphere()"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                    lineNumber: 6,
                    columnNumber: 4
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Use the cog to change the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "depthPrecision"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                        lineNumber: 8,
                        columnNumber: 27
                    }, this),
                    " and see what's the difference.\nRotate the scene and pay attention at the intersections between the spheres and the cube."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_points_cloud_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "You can speed up the render of these 500'000+ points by using ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "low"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                        lineNumber: 15,
                        columnNumber: 63
                    }, this),
                    " depth precision and no specular.\nWith so many spheres, you will not often do a close up and won't notice the difference, but you will spare one square root per fragment."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_many_demo__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
                lineNumber: 18,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/points-cloud/variant/material-sphere/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9wb2ludHMtY2xvdWRfdmFyaWFudF9tYXRlcmlhbC1zcGhlcmVfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Dby05ZTlhNTQuZDkyZjc1ZTUwZWQwYjUzNC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcG9pbnRzLWNsb3VkL3ZhcmlhbnQvbWF0ZXJpYWwtc3BoZXJlL18vbWFueS5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wb2ludHMtY2xvdWQvdmFyaWFudC9tYXRlcmlhbC1zcGhlcmUvXy9tYW55LmRlbW8vcG9pbnRzLWNsb3VkLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3BvaW50cy1jbG91ZC92YXJpYW50L21hdGVyaWFsLXNwaGVyZS9fL3BvaW50cy1jbG91ZC5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wb2ludHMtY2xvdWQvdmFyaWFudC9tYXRlcmlhbC1zcGhlcmUvXy9wb2ludHMtY2xvdWQuZGVtby9wb2ludHMtY2xvdWQuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcG9pbnRzLWNsb3VkL3ZhcmlhbnQvbWF0ZXJpYWwtc3BoZXJlL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9wb2ludHMtY2xvdWQuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gNVxcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRtYXhab29tOiA1LFxcblxcdFxcdG1pblpvb206IDAuNSxcXG5cXHRcXHRzcGVlZFpvb206IDEsXFxuXFx0fSlcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4xLCAwLjIsIDAuMywgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSlcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdFxcdHdyYXBTOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0XFx0d3JhcFQ6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHR9LFxcblxcdH0pLmxvYWRCaXRtYXAoY3JlYXRlUGFsZXR0ZSgpKVxcblxcdGNvbnN0IGRhdGFzZXQgPSBtYWtlRGF0YXNldChhc3NldHMuZ2xiLm1vbmtleSlcXG5cXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbcG9pbnRzLWNsb3VkLmRlbW9ANTJdIGRhdGFzZXQuY291bnQgPVxcXCIsIGRhdGFzZXQuY291bnQpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMDIgYXQgMTU6MDdcXG5cXHRjb25zdCBjbG91ZCA9IG5ldyBUZ2RQYWludGVyUG9pbnRzQ2xvdWQoY29udGV4dCwge1xcblxcdFxcdGRhdGFQb2ludDogbmV3IEZsb2F0MzJBcnJheShkYXRhc2V0LmRhdGEpLFxcblxcdFxcdGRhdGFVVjogbmV3IEZsb2F0MzJBcnJheShtYWtlVVYoYXNzZXRzLmdsYi5tb25rZXkpKSxcXG5cXHRcXHR0ZXh0dXJlLFxcblxcdFxcdGZyYWdDb2RlOiBUZ2RQYWludGVyUG9pbnRzQ2xvdWQuZnJhZ0NvZGVTcGhlcmUoeyBkZXB0aFByZWNpc2lvbjogXFxcImxvd1xcXCIgfSksXFxuXFx0fSlcXG5cXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0Y2hpbGRyZW46IFtjbG91ZF0sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpXFxuXFx0Y29udGV4dC5wYWludCgpXCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdFRnZENvbG9yLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0dHlwZSBUZ2REYXRhR2xiLFxcblxcdFRnZERhdGFzZXQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJQb2ludHNDbG91ZCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCBNb25rZXlVUkwgZnJvbSBcXFwiQC9hc3NldHMvbWVzaC9oaWdoLXJlcy1tb25rZXkuZ2xiXFxcIlxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gNVxcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRtYXhab29tOiA1LFxcblxcdFxcdG1pblpvb206IDAuNSxcXG5cXHRcXHRzcGVlZFpvb206IDEsXFxuXFx0fSlcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4xLCAwLjIsIDAuMywgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSlcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdFxcdHdyYXBTOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0XFx0d3JhcFQ6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHR9LFxcblxcdH0pLmxvYWRCaXRtYXAoY3JlYXRlUGFsZXR0ZSgpKVxcblxcdGNvbnN0IGRhdGFzZXQgPSBtYWtlRGF0YXNldChhc3NldHMuZ2xiLm1vbmtleSlcXG5cXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbcG9pbnRzLWNsb3VkLmRlbW9ANTJdIGRhdGFzZXQuY291bnQgPVxcXCIsIGRhdGFzZXQuY291bnQpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMDIgYXQgMTU6MDdcXG5cXHRjb25zdCBjbG91ZCA9IG5ldyBUZ2RQYWludGVyUG9pbnRzQ2xvdWQoY29udGV4dCwge1xcblxcdFxcdGRhdGFQb2ludDogbmV3IEZsb2F0MzJBcnJheShkYXRhc2V0LmRhdGEpLFxcblxcdFxcdGRhdGFVVjogbmV3IEZsb2F0MzJBcnJheShtYWtlVVYoYXNzZXRzLmdsYi5tb25rZXkpKSxcXG5cXHRcXHR0ZXh0dXJlLFxcblxcdFxcdGZyYWdDb2RlOiBUZ2RQYWludGVyUG9pbnRzQ2xvdWQuZnJhZ0NvZGVTcGhlcmUoeyBkZXB0aFByZWNpc2lvbjogXFxcImxvd1xcXCIgfSksXFxuXFx0fSlcXG5cXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0Y2hpbGRyZW46IFtjbG91ZF0sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpXFxuXFx0Y29udGV4dC5wYWludCgpXFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0Z2xiOiB7IG1vbmtleTogTW9ua2V5VVJMIH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdClcXG59XFxuXFxuZnVuY3Rpb24gbWFrZURhdGFzZXQoZ2xiOiBUZ2REYXRhR2xiKSB7XFxuXFx0Y29uc3QgZGF0YXNldCA9IG5ldyBUZ2REYXRhc2V0KHtcXG5cXHRcXHRQT1NJVElPTjogXFxcInZlYzRcXFwiLFxcblxcdH0pXFxuXFx0Z2xiLnNldEF0dHJpYihkYXRhc2V0LCBcXFwiUE9TSVRJT05cXFwiKVxcblxcdGNvbnN0IHsgc2V0IH0gPSBkYXRhc2V0LmdldEF0dHJpYkFjY2Vzc29yKFxcXCJQT1NJVElPTlxcXCIpXFxuXFx0Y29uc3QgY291bnQgPSBkYXRhc2V0LmNvdW50XFxuXFx0Y29uc3QgcmFkaXVzID0gMC4wMVxcblxcdGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xcblxcdFxcdHNldChyYWRpdXMsIGksIDMpXFxuXFx0fVxcblxcdHJldHVybiBkYXRhc2V0XFxufVxcblxcbmZ1bmN0aW9uIG1ha2VVVihnbGI6IFRnZERhdGFHbGIpIHtcXG5cXHRjb25zdCB1dnM6IG51bWJlcltdID0gW11cXG5cXHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoe1xcblxcdFxcdE5PUk1BTDogXFxcInZlYzRcXFwiLFxcblxcdH0pXFxuXFx0Z2xiLnNldEF0dHJpYihkYXRhc2V0LCBcXFwiTk9STUFMXFxcIilcXG5cXHRjb25zdCB7IGdldCB9ID0gZGF0YXNldC5nZXRBdHRyaWJBY2Nlc3NvcihcXFwiTk9STUFMXFxcIilcXG5cXHRjb25zdCBjb3VudCA9IGRhdGFzZXQuY291bnRcXG5cXHRmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcXG5cXHRcXHRjb25zdCBueCA9IGdldChpLCAwKVxcblxcdFxcdGNvbnN0IG55ID0gZ2V0KGksIDEpXFxuXFx0XFx0Ly8gY29uc3QgbnogPSBnZXQoaSwgMik7XFxuXFx0XFx0Y29uc3QgdSA9IDAuNSAqICgxICsgbngpXFxuXFx0XFx0Y29uc3QgdiA9IDAuNSAqICgxICsgbnkpXFxuXFx0XFx0dXZzLnB1c2godSwgdilcXG5cXHR9XFxuXFx0cmV0dXJuIHV2c1xcbn1cXG5cXG5mdW5jdGlvbiBjcmVhdGVQYWxldHRlKCkge1xcblxcdGNvbnN0IGNvbG9yczogVGdkQ29sb3JbXSA9IFtdXFxuXFx0Y29uc3QgUyA9IDFcXG5cXHRmb3IgKGNvbnN0IEwgb2YgWzAuMSwgMC41LCAwLjldKSB7XFxuXFx0XFx0Zm9yIChjb25zdCBIIG9mIFswLCAwLjIsIDAuNCwgMC42LCAwLjgsIDFdKSB7XFxuXFx0XFx0XFx0Y29sb3JzLnB1c2goVGdkQ29sb3IuZnJvbUhTTChILCBTLCBMKSlcXG5cXHRcXHR9XFxuXFx0fVxcblxcdHJldHVybiB0Z2RDYW52YXNDcmVhdGVQYWxldHRlKGNvbG9ycywgNilcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdFRnZENvbG9yLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0dHlwZSBUZ2REYXRhR2xiLFxuXHRUZ2REYXRhc2V0LFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJQb2ludHNDbG91ZCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgTW9ua2V5VVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL2hpZ2gtcmVzLW1vbmtleS5nbGJcIlxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW5cblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDVcblx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XG5cdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdG1heFpvb206IDUsXG5cdFx0bWluWm9vbTogMC41LFxuXHRcdHNwZWVkWm9vbTogMSxcblx0fSlcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAuMSwgMC4yLCAwLjMsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KVxuXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0cGFyYW1zOiB7XG5cdFx0XHRtaW5GaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0XHRtYWdGaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0XHR3cmFwUzogXCJDTEFNUF9UT19FREdFXCIsXG5cdFx0XHR3cmFwVDogXCJDTEFNUF9UT19FREdFXCIsXG5cdFx0fSxcblx0fSkubG9hZEJpdG1hcChjcmVhdGVQYWxldHRlKCkpXG5cdGNvbnN0IGRhdGFzZXQgPSBtYWtlRGF0YXNldChhc3NldHMuZ2xiLm1vbmtleSlcblx0Y29uc29sZS5sb2coXCLwn5CeIFtwb2ludHMtY2xvdWQuZGVtb0A1Ml0gZGF0YXNldC5jb3VudCA9XCIsIGRhdGFzZXQuY291bnQpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMDIgYXQgMTU6MDdcblx0Y29uc3QgY2xvdWQgPSBuZXcgVGdkUGFpbnRlclBvaW50c0Nsb3VkKGNvbnRleHQsIHtcblx0XHRkYXRhUG9pbnQ6IG5ldyBGbG9hdDMyQXJyYXkoZGF0YXNldC5kYXRhKSxcblx0XHRkYXRhVVY6IG5ldyBGbG9hdDMyQXJyYXkobWFrZVVWKGFzc2V0cy5nbGIubW9ua2V5KSksXG5cdFx0dGV4dHVyZSxcblx0XHRmcmFnQ29kZTogVGdkUGFpbnRlclBvaW50c0Nsb3VkLmZyYWdDb2RlU3BoZXJlKHsgZGVwdGhQcmVjaXNpb246IFwibG93XCIgfSksXG5cdH0pXG5cdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRjaGlsZHJlbjogW2Nsb3VkXSxcblx0fSlcblx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKVxuXHRjb250ZXh0LnBhaW50KClcblx0Ly8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0Z2l6bW9cblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxuXHRcdFx0fX1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRnbGI6IHsgbW9ua2V5OiBNb25rZXlVUkwgfSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KVxufVxuXG5mdW5jdGlvbiBtYWtlRGF0YXNldChnbGI6IFRnZERhdGFHbGIpIHtcblx0Y29uc3QgZGF0YXNldCA9IG5ldyBUZ2REYXRhc2V0KHtcblx0XHRQT1NJVElPTjogXCJ2ZWM0XCIsXG5cdH0pXG5cdGdsYi5zZXRBdHRyaWIoZGF0YXNldCwgXCJQT1NJVElPTlwiKVxuXHRjb25zdCB7IHNldCB9ID0gZGF0YXNldC5nZXRBdHRyaWJBY2Nlc3NvcihcIlBPU0lUSU9OXCIpXG5cdGNvbnN0IGNvdW50ID0gZGF0YXNldC5jb3VudFxuXHRjb25zdCByYWRpdXMgPSAwLjAxXG5cdGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuXHRcdHNldChyYWRpdXMsIGksIDMpXG5cdH1cblx0cmV0dXJuIGRhdGFzZXRcbn1cblxuZnVuY3Rpb24gbWFrZVVWKGdsYjogVGdkRGF0YUdsYikge1xuXHRjb25zdCB1dnM6IG51bWJlcltdID0gW11cblx0Y29uc3QgZGF0YXNldCA9IG5ldyBUZ2REYXRhc2V0KHtcblx0XHROT1JNQUw6IFwidmVjNFwiLFxuXHR9KVxuXHRnbGIuc2V0QXR0cmliKGRhdGFzZXQsIFwiTk9STUFMXCIpXG5cdGNvbnN0IHsgZ2V0IH0gPSBkYXRhc2V0LmdldEF0dHJpYkFjY2Vzc29yKFwiTk9STUFMXCIpXG5cdGNvbnN0IGNvdW50ID0gZGF0YXNldC5jb3VudFxuXHRmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcblx0XHRjb25zdCBueCA9IGdldChpLCAwKVxuXHRcdGNvbnN0IG55ID0gZ2V0KGksIDEpXG5cdFx0Ly8gY29uc3QgbnogPSBnZXQoaSwgMik7XG5cdFx0Y29uc3QgdSA9IDAuNSAqICgxICsgbngpXG5cdFx0Y29uc3QgdiA9IDAuNSAqICgxICsgbnkpXG5cdFx0dXZzLnB1c2godSwgdilcblx0fVxuXHRyZXR1cm4gdXZzXG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVBhbGV0dGUoKSB7XG5cdGNvbnN0IGNvbG9yczogVGdkQ29sb3JbXSA9IFtdXG5cdGNvbnN0IFMgPSAxXG5cdGZvciAoY29uc3QgTCBvZiBbMC4xLCAwLjUsIDAuOV0pIHtcblx0XHRmb3IgKGNvbnN0IEggb2YgWzAsIDAuMiwgMC40LCAwLjYsIDAuOCwgMV0pIHtcblx0XHRcdGNvbG9ycy5wdXNoKFRnZENvbG9yLmZyb21IU0woSCwgUywgTCkpXG5cdFx0fVxuXHR9XG5cdHJldHVybiB0Z2RDYW52YXNDcmVhdGVQYWxldHRlKGNvbG9ycywgNilcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3BvaW50cy1jbG91ZC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcIlxcdGNvbnRleHQuY2FtZXJhID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYygpXFxuXFx0Y29udGV4dC5leGVjQmVmb3JlTmV4dFBhaW50KCgpID0+IHtcXG5cXHRcXHRjb25zdCByYWRpdXMgPSAzXFxuXFx0XFx0Y29udGV4dC5jYW1lcmEuZml0Qm91bmRpbmdCb3goXFxuXFx0XFx0XFx0bmV3IFRnZEJvdW5kaW5nQm94KCkuYWRkU3BoZXJlKDAsIDAsIDAsIHJhZGl1cyksXFxuXFx0XFx0KVxcblxcdH0pXFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMSwgMC4yLCAwLjMsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pXFxuXFx0Y29uc3QgeyB0ZXh0dXJlLCBkYXRhUG9pbnQsIGRhdGFVViB9ID0gY3JlYXRlRGF0YShjb250ZXh0KVxcblxcdGNvbnN0IGdyb3VwczogUmVjb3JkPHN0cmluZywgVGdkUGFpbnRlckdyb3VwPiA9IHt9XFxuXFx0Y29uc3QgY2xvdWRzOiBUZ2RQYWludGVyUG9pbnRzQ2xvdWRbXSA9IFtdXFxuXFx0Zm9yIChjb25zdCBkZXB0aFByZWNpc2lvbiBvZiBERVBUSF9QUkVDSVNJT05fQVJSQVkpIHtcXG5cXHRcXHRpZiAoIWRlcHRoUHJlY2lzaW9uKSBjb250aW51ZVxcblxcblxcdFxcdGNvbnN0IGNsb3VkID0gbmV3IFRnZFBhaW50ZXJQb2ludHNDbG91ZChjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGF0YVBvaW50LFxcblxcdFxcdFxcdGRhdGFVVixcXG5cXHRcXHRcXHR0ZXh0dXJlLFxcblxcdFxcdFxcdHJhZGl1c011bHRpcGxpZXI6IDEuNSxcXG5cXHRcXHRcXHRtaW5TaXplSW5QaXhlbHM6IDMyLFxcblxcdFxcdFxcdGZyYWdDb2RlOiBUZ2RQYWludGVyUG9pbnRzQ2xvdWQuZnJhZ0NvZGVTcGhlcmUoeyBkZXB0aFByZWNpc2lvbiB9KSxcXG5cXHRcXHR9KVxcblxcdFxcdGNsb3Vkcy5wdXNoKGNsb3VkKVxcblxcdFxcdGdyb3Vwc1tkZXB0aFByZWNpc2lvbl0gPSBuZXcgVGdkUGFpbnRlckdyb3VwKFtjbG91ZF0sIHtcXG5cXHRcXHRcXHRhY3RpdmU6IGRlcHRoUHJlY2lzaW9uID09PSBcXFwibG93XFxcIixcXG5cXHRcXHR9KVxcblxcdH1cXG5cXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KHsgc2l6ZVg6IDIsIHNpemVZOiAyLCBzaXplWjogMiB9KSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChhc3NldHMuaW1hZ2UuZ3JpZCksXFxuXFx0XFx0XFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRcXHRjb2xvcjogWzAuNSwgMC41LCAwLjUsIDFdLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdH0pLFxcblxcdH0pXFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdGNoaWxkcmVuOiBbY3ViZSwgLi4uT2JqZWN0LnZhbHVlcyhncm91cHMpXSxcXG5cXHR9KVxcblxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSlcXG5cXHRjb250ZXh0LnBhaW50KClcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0VGdkQm91bmRpbmdCb3gsXFxuXFx0VGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxcblxcdFRnZENvbG9yLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2REYXRhc2V0LFxcblxcdFRnZEdlb21ldHJ5Qm94LFxcblxcdFRnZExpZ2h0LFxcblxcdFRnZE1hdGVyaWFsRGlmZnVzZSxcXG5cXHRUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbixcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckdyb3VwLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJQb2ludHNDbG91ZCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0dHlwZSBUZ2RQb2ludHNDbG91ZEZyYWdDb2RlU3BoZXJlT3B0aW9ucyxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IEdyaWRVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC0yeDIud2VicFxcXCJcXG5pbXBvcnQgVmlldywgeyBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiXFxuXFxuY29uc3QgREVQVEhfUFJFQ0lTSU9OX0FSUkFZOiBUZ2RQb2ludHNDbG91ZEZyYWdDb2RlU3BoZXJlT3B0aW9uc1tcXFwiZGVwdGhQcmVjaXNpb25cXFwiXVtdID1cXG5cXHRbXFxcIm5vbmVcXFwiLCBcXFwibG93XFxcIiwgXFxcImhpZ2hcXFwiXVxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYSA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoKVxcblxcdGNvbnRleHQuZXhlY0JlZm9yZU5leHRQYWludCgoKSA9PiB7XFxuXFx0XFx0Y29uc3QgcmFkaXVzID0gM1xcblxcdFxcdGNvbnRleHQuY2FtZXJhLmZpdEJvdW5kaW5nQm94KFxcblxcdFxcdFxcdG5ldyBUZ2RCb3VuZGluZ0JveCgpLmFkZFNwaGVyZSgwLCAwLCAwLCByYWRpdXMpLFxcblxcdFxcdClcXG5cXHR9KVxcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjEsIDAuMiwgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KVxcblxcdGNvbnN0IHsgdGV4dHVyZSwgZGF0YVBvaW50LCBkYXRhVVYgfSA9IGNyZWF0ZURhdGEoY29udGV4dClcXG5cXHRjb25zdCBncm91cHM6IFJlY29yZDxzdHJpbmcsIFRnZFBhaW50ZXJHcm91cD4gPSB7fVxcblxcdGNvbnN0IGNsb3VkczogVGdkUGFpbnRlclBvaW50c0Nsb3VkW10gPSBbXVxcblxcdGZvciAoY29uc3QgZGVwdGhQcmVjaXNpb24gb2YgREVQVEhfUFJFQ0lTSU9OX0FSUkFZKSB7XFxuXFx0XFx0aWYgKCFkZXB0aFByZWNpc2lvbikgY29udGludWVcXG5cXG5cXHRcXHRjb25zdCBjbG91ZCA9IG5ldyBUZ2RQYWludGVyUG9pbnRzQ2xvdWQoY29udGV4dCwge1xcblxcdFxcdFxcdGRhdGFQb2ludCxcXG5cXHRcXHRcXHRkYXRhVVYsXFxuXFx0XFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRcXHRyYWRpdXNNdWx0aXBsaWVyOiAxLjUsXFxuXFx0XFx0XFx0bWluU2l6ZUluUGl4ZWxzOiAzMixcXG5cXHRcXHRcXHRmcmFnQ29kZTogVGdkUGFpbnRlclBvaW50c0Nsb3VkLmZyYWdDb2RlU3BoZXJlKHsgZGVwdGhQcmVjaXNpb24gfSksXFxuXFx0XFx0fSlcXG5cXHRcXHRjbG91ZHMucHVzaChjbG91ZClcXG5cXHRcXHRncm91cHNbZGVwdGhQcmVjaXNpb25dID0gbmV3IFRnZFBhaW50ZXJHcm91cChbY2xvdWRdLCB7XFxuXFx0XFx0XFx0YWN0aXZlOiBkZXB0aFByZWNpc2lvbiA9PT0gXFxcImxvd1xcXCIsXFxuXFx0XFx0fSlcXG5cXHR9XFxuXFx0Y29uc3QgY3ViZSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCh7IHNpemVYOiAyLCBzaXplWTogMiwgc2l6ZVo6IDIgfSksXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcblxcdFxcdFxcdGNvbG9yOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYXNzZXRzLmltYWdlLmdyaWQpLFxcblxcdFxcdFxcdGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XFxuXFx0XFx0XFx0XFx0Y29sb3I6IFswLjUsIDAuNSwgMC41LCAxXSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHR9KSxcXG5cXHR9KVxcblxcdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRjaGlsZHJlbjogW2N1YmUsIC4uLk9iamVjdC52YWx1ZXMoZ3JvdXBzKV0sXFxuXFx0fSlcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpXFxuXFx0Y29udGV4dC5wYWludCgpXFxuXFx0cmV0dXJuIChzZXR0aW5nczogUmVjb3JkPHN0cmluZywgbnVtYmVyPikgPT4ge1xcblxcdFxcdGZvciAoY29uc3QgY2xvdWQgb2YgY2xvdWRzKSB7XFxuXFx0XFx0XFx0Y2xvdWQucmFkaXVzTXVsdGlwbGllciA9IHNldHRpbmdzLnJhZGl1c011bHRpcGxpZXJcXG5cXHRcXHR9XFxuXFx0XFx0Zm9yIChjb25zdCBkZXB0aFByZWNpc2lvbiBvZiBERVBUSF9QUkVDSVNJT05fQVJSQVkpIHtcXG5cXHRcXHRcXHRpZiAoIWRlcHRoUHJlY2lzaW9uKSBjb250aW51ZVxcblxcblxcdFxcdFxcdGNvbnN0IGdyb3VwID0gZ3JvdXBzW2RlcHRoUHJlY2lzaW9uXVxcblxcdFxcdFxcdGdyb3VwLmFjdGl2ZSA9XFxuXFx0XFx0XFx0XFx0ZGVwdGhQcmVjaXNpb24gPT09IERFUFRIX1BSRUNJU0lPTl9BUlJBWVtzZXR0aW5ncy5kZXB0aFByZWNpc2lvbl1cXG5cXHRcXHR9XFxuXFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0fVxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRncmlkOiBHcmlkVVJMLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAyMDAwLFxcblxcdFxcdFxcdFxcdG1heFpvb206IDUsXFxuXFx0XFx0XFx0XFx0bWluWm9vbTogMC4yNSxcXG5cXHRcXHRcXHRcXHRzcGVlZFpvb206IDEsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0c2V0dGluZ3M9e3tcXG5cXHRcXHRcXHRcXHRkZXB0aFByZWNpc2lvbjoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwiZGVwdGhQcmVjaXNpb25cXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAxLFxcblxcdFxcdFxcdFxcdFxcdHN0ZXA6IFtcXFwibm9uZVxcXCIsIFxcXCJsb3dcXFwiLCBcXFwiaGlnaFxcXCJdLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0cmFkaXVzTXVsdGlwbGllcjoge1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsOiBcXFwicmFkaXVzTXVsdGlwbGllclxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDEuNSxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IDAuNSxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6IDIsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KVxcbn1cXG5cXG5mdW5jdGlvbiBjcmVhdGVEYXRhKGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoe1xcblxcdFxcdFBPU0lUSU9OOiBcXFwidmVjNFxcXCIsXFxuXFx0fSlcXG5cXHRjb25zdCBjb29yZHM6IG51bWJlcltdID0gW11cXG5cXHRjb25zdCB1dnM6IG51bWJlcltdID0gW11cXG5cXHRjb25zdCBjb2xvcnM6IFRnZENvbG9yW10gPSBbXVxcblxcdGNvbnN0IHZhbHVlcyA9IFstMSwgKzFdXFxuXFx0Y29uc3QgcmFkaXVzID0gMVxcblxcdGxldCBpbmRleCA9IDBcXG5cXHRmb3IgKGNvbnN0IHggb2YgdmFsdWVzKSB7XFxuXFx0XFx0Zm9yIChjb25zdCB5IG9mIHZhbHVlcykge1xcblxcdFxcdFxcdGZvciAoY29uc3QgeiBvZiB2YWx1ZXMpIHtcXG5cXHRcXHRcXHRcXHRjb29yZHMucHVzaCh4LCB5LCB6LCByYWRpdXMpXFxuXFx0XFx0XFx0XFx0Y29uc3QgdSA9IGluZGV4IC8gOFxcblxcdFxcdFxcdFxcdHV2cy5wdXNoKHUsIHUpXFxuXFx0XFx0XFx0XFx0Y29sb3JzLnB1c2goVGdkQ29sb3IuZnJvbUhTTCh1LCAxLCAwLjUpKVxcblxcdFxcdFxcdFxcdGNvbnN0IGRpc3QgPSAxLjY2NlxcblxcdFxcdFxcdFxcdGNvb3Jkcy5wdXNoKGRpc3QgKiB4LCBkaXN0ICogeSwgZGlzdCAqIHosIHJhZGl1cyAvIDIpXFxuXFx0XFx0XFx0XFx0dXZzLnB1c2godSArIDAuNSwgdSArIDAuNSlcXG5cXHRcXHRcXHRcXHRpbmRleCsrXFxuXFx0XFx0XFx0fVxcblxcdFxcdH1cXG5cXHR9XFxuXFx0ZGF0YXNldC5zZXQoXFxcIlBPU0lUSU9OXFxcIiwgbmV3IEZsb2F0MzJBcnJheShjb29yZHMpKVxcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRwYXJhbXM6IHtcXG5cXHRcXHRcXHRtaW5GaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHR9LFxcblxcdH0pLmxvYWRCaXRtYXAodGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZShjb2xvcnMpKVxcblxcdHJldHVybiB7XFxuXFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRkYXRhVVY6IG5ldyBGbG9hdDMyQXJyYXkodXZzKSxcXG5cXHRcXHRkYXRhUG9pbnQ6IG5ldyBGbG9hdDMyQXJyYXkoZGF0YXNldC5kYXRhKSxcXG5cXHR9XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHRUZ2RCb3VuZGluZ0JveCxcblx0VGdkQ2FtZXJhT3J0aG9ncmFwaGljLFxuXHRUZ2RDb2xvcixcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2REYXRhc2V0LFxuXHRUZ2RHZW9tZXRyeUJveCxcblx0VGdkTGlnaHQsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24sXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlckdyb3VwLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclBvaW50c0Nsb3VkLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdHR5cGUgVGdkUG9pbnRzQ2xvdWRGcmFnQ29kZVNwaGVyZU9wdGlvbnMsXG5cdFRnZFRleHR1cmUyRCxcblx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCBHcmlkVVJMIGZyb20gXCJAL2Fzc2V0cy9pbWFnZS91di1ncmlkLTJ4Mi53ZWJwXCJcbmltcG9ydCBWaWV3LCB7IEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuXG5jb25zdCBERVBUSF9QUkVDSVNJT05fQVJSQVk6IFRnZFBvaW50c0Nsb3VkRnJhZ0NvZGVTcGhlcmVPcHRpb25zW1wiZGVwdGhQcmVjaXNpb25cIl1bXSA9XG5cdFtcIm5vbmVcIiwgXCJsb3dcIiwgXCJoaWdoXCJdXG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Ly8gI2JlZ2luXG5cdGNvbnRleHQuY2FtZXJhID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYygpXG5cdGNvbnRleHQuZXhlY0JlZm9yZU5leHRQYWludCgoKSA9PiB7XG5cdFx0Y29uc3QgcmFkaXVzID0gM1xuXHRcdGNvbnRleHQuY2FtZXJhLmZpdEJvdW5kaW5nQm94KFxuXHRcdFx0bmV3IFRnZEJvdW5kaW5nQm94KCkuYWRkU3BoZXJlKDAsIDAsIDAsIHJhZGl1cyksXG5cdFx0KVxuXHR9KVxuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMC4xLCAwLjIsIDAuMywgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pXG5cdGNvbnN0IHsgdGV4dHVyZSwgZGF0YVBvaW50LCBkYXRhVVYgfSA9IGNyZWF0ZURhdGEoY29udGV4dClcblx0Y29uc3QgZ3JvdXBzOiBSZWNvcmQ8c3RyaW5nLCBUZ2RQYWludGVyR3JvdXA+ID0ge31cblx0Y29uc3QgY2xvdWRzOiBUZ2RQYWludGVyUG9pbnRzQ2xvdWRbXSA9IFtdXG5cdGZvciAoY29uc3QgZGVwdGhQcmVjaXNpb24gb2YgREVQVEhfUFJFQ0lTSU9OX0FSUkFZKSB7XG5cdFx0aWYgKCFkZXB0aFByZWNpc2lvbikgY29udGludWVcblxuXHRcdGNvbnN0IGNsb3VkID0gbmV3IFRnZFBhaW50ZXJQb2ludHNDbG91ZChjb250ZXh0LCB7XG5cdFx0XHRkYXRhUG9pbnQsXG5cdFx0XHRkYXRhVVYsXG5cdFx0XHR0ZXh0dXJlLFxuXHRcdFx0cmFkaXVzTXVsdGlwbGllcjogMS41LFxuXHRcdFx0bWluU2l6ZUluUGl4ZWxzOiAzMixcblx0XHRcdGZyYWdDb2RlOiBUZ2RQYWludGVyUG9pbnRzQ2xvdWQuZnJhZ0NvZGVTcGhlcmUoeyBkZXB0aFByZWNpc2lvbiB9KSxcblx0XHR9KVxuXHRcdGNsb3Vkcy5wdXNoKGNsb3VkKVxuXHRcdGdyb3Vwc1tkZXB0aFByZWNpc2lvbl0gPSBuZXcgVGdkUGFpbnRlckdyb3VwKFtjbG91ZF0sIHtcblx0XHRcdGFjdGl2ZTogZGVwdGhQcmVjaXNpb24gPT09IFwibG93XCIsXG5cdFx0fSlcblx0fVxuXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KHsgc2l6ZVg6IDIsIHNpemVZOiAyLCBzaXplWjogMiB9KSxcblx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XG5cdFx0XHRjb2xvcjogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGFzc2V0cy5pbWFnZS5ncmlkKSxcblx0XHRcdGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XG5cdFx0XHRcdGNvbG9yOiBbMC41LCAwLjUsIDAuNSwgMV0sXG5cdFx0XHR9KSxcblx0XHR9KSxcblx0fSlcblx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHRcdGNoaWxkcmVuOiBbY3ViZSwgLi4uT2JqZWN0LnZhbHVlcyhncm91cHMpXSxcblx0fSlcblx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKVxuXHRjb250ZXh0LnBhaW50KClcblx0Ly8gI2VuZFxuXHRyZXR1cm4gKHNldHRpbmdzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+KSA9PiB7XG5cdFx0Zm9yIChjb25zdCBjbG91ZCBvZiBjbG91ZHMpIHtcblx0XHRcdGNsb3VkLnJhZGl1c011bHRpcGxpZXIgPSBzZXR0aW5ncy5yYWRpdXNNdWx0aXBsaWVyXG5cdFx0fVxuXHRcdGZvciAoY29uc3QgZGVwdGhQcmVjaXNpb24gb2YgREVQVEhfUFJFQ0lTSU9OX0FSUkFZKSB7XG5cdFx0XHRpZiAoIWRlcHRoUHJlY2lzaW9uKSBjb250aW51ZVxuXG5cdFx0XHRjb25zdCBncm91cCA9IGdyb3Vwc1tkZXB0aFByZWNpc2lvbl1cblx0XHRcdGdyb3VwLmFjdGl2ZSA9XG5cdFx0XHRcdGRlcHRoUHJlY2lzaW9uID09PSBERVBUSF9QUkVDSVNJT05fQVJSQVlbc2V0dGluZ3MuZGVwdGhQcmVjaXNpb25dXG5cdFx0fVxuXHRcdGNvbnRleHQucGFpbnQoKVxuXHR9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGltYWdlOiB7XG5cdFx0XHRcdFx0Z3JpZDogR3JpZFVSTCxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0XHRjb250cm9sbGVyPXt7XG5cdFx0XHRcdGluZXJ0aWFPcmJpdDogMjAwMCxcblx0XHRcdFx0bWF4Wm9vbTogNSxcblx0XHRcdFx0bWluWm9vbTogMC4yNSxcblx0XHRcdFx0c3BlZWRab29tOiAxLFxuXHRcdFx0fX1cblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxuXHRcdFx0fX1cblx0XHRcdHNldHRpbmdzPXt7XG5cdFx0XHRcdGRlcHRoUHJlY2lzaW9uOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwiZGVwdGhQcmVjaXNpb25cIixcblx0XHRcdFx0XHR2YWx1ZTogMSxcblx0XHRcdFx0XHRzdGVwOiBbXCJub25lXCIsIFwibG93XCIsIFwiaGlnaFwiXSxcblx0XHRcdFx0fSxcblx0XHRcdFx0cmFkaXVzTXVsdGlwbGllcjoge1xuXHRcdFx0XHRcdGxhYmVsOiBcInJhZGl1c011bHRpcGxpZXJcIixcblx0XHRcdFx0XHR2YWx1ZTogMS41LFxuXHRcdFx0XHRcdG1pbjogMC41LFxuXHRcdFx0XHRcdG1heDogMixcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KVxufVxuXG5mdW5jdGlvbiBjcmVhdGVEYXRhKGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0Y29uc3QgZGF0YXNldCA9IG5ldyBUZ2REYXRhc2V0KHtcblx0XHRQT1NJVElPTjogXCJ2ZWM0XCIsXG5cdH0pXG5cdGNvbnN0IGNvb3JkczogbnVtYmVyW10gPSBbXVxuXHRjb25zdCB1dnM6IG51bWJlcltdID0gW11cblx0Y29uc3QgY29sb3JzOiBUZ2RDb2xvcltdID0gW11cblx0Y29uc3QgdmFsdWVzID0gWy0xLCArMV1cblx0Y29uc3QgcmFkaXVzID0gMVxuXHRsZXQgaW5kZXggPSAwXG5cdGZvciAoY29uc3QgeCBvZiB2YWx1ZXMpIHtcblx0XHRmb3IgKGNvbnN0IHkgb2YgdmFsdWVzKSB7XG5cdFx0XHRmb3IgKGNvbnN0IHogb2YgdmFsdWVzKSB7XG5cdFx0XHRcdGNvb3Jkcy5wdXNoKHgsIHksIHosIHJhZGl1cylcblx0XHRcdFx0Y29uc3QgdSA9IGluZGV4IC8gOFxuXHRcdFx0XHR1dnMucHVzaCh1LCB1KVxuXHRcdFx0XHRjb2xvcnMucHVzaChUZ2RDb2xvci5mcm9tSFNMKHUsIDEsIDAuNSkpXG5cdFx0XHRcdGNvbnN0IGRpc3QgPSAxLjY2NlxuXHRcdFx0XHRjb29yZHMucHVzaChkaXN0ICogeCwgZGlzdCAqIHksIGRpc3QgKiB6LCByYWRpdXMgLyAyKVxuXHRcdFx0XHR1dnMucHVzaCh1ICsgMC41LCB1ICsgMC41KVxuXHRcdFx0XHRpbmRleCsrXG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGRhdGFzZXQuc2V0KFwiUE9TSVRJT05cIiwgbmV3IEZsb2F0MzJBcnJheShjb29yZHMpKVxuXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0cGFyYW1zOiB7XG5cdFx0XHRtaW5GaWx0ZXI6IFwiTkVBUkVTVFwiLFxuXHRcdFx0bWFnRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHR9LFxuXHR9KS5sb2FkQml0bWFwKHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUoY29sb3JzKSlcblx0cmV0dXJuIHtcblx0XHR0ZXh0dXJlLFxuXHRcdGRhdGFVVjogbmV3IEZsb2F0MzJBcnJheSh1dnMpLFxuXHRcdGRhdGFQb2ludDogbmV3IEZsb2F0MzJBcnJheShkYXRhc2V0LmRhdGEpLFxuXHR9XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENvbG9yIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkRGF0YXNldCIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJQb2ludHNDbG91ZCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsInRnZENhbnZhc0NyZWF0ZVBhbGV0dGUiLCJ3ZWJnbFByZXNldERlcHRoIiwiTW9ua2V5VVJMIiwiVmlldyIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY2xlYXIiLCJ0ZXh0dXJlIiwiY3JlYXRlUGFsZXR0ZSIsImRhdGFzZXQiLCJtYWtlRGF0YXNldCIsImNvbnNvbGUiLCJjbG91ZCIsIkZsb2F0MzJBcnJheSIsIm1ha2VVViIsInN0YXRlIiwiZ2xiIiwic2V0IiwiY291bnQiLCJyYWRpdXMiLCJpIiwidXZzIiwiZ2V0IiwibngiLCJueSIsInUiLCJ2IiwiY29sb3JzIiwiUyIsIl9pdGVyIiwiTCIsIl9pdGVyMSIsIkgiLCJUZ2RCb3VuZGluZ0JveCIsIlRnZENhbWVyYU9ydGhvZ3JhcGhpYyIsIlRnZEdlb21ldHJ5Qm94IiwiVGdkTGlnaHQiLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyR3JvdXAiLCJUZ2RQYWludGVyTWVzaCIsIkdyaWRVUkwiLCJERVBUSF9QUkVDSVNJT05fQVJSQVkiLCJfY3JlYXRlRGF0YSIsImRhdGFQb2ludCIsImRhdGFVViIsImdyb3VwcyIsImNsb3VkcyIsIl9pdGVyYXRvckVycm9yIiwiZGVwdGhQcmVjaXNpb24iLCJjdWJlIiwiT2JqZWN0Iiwic2V0dGluZ3MiLCJfaXRlcmF0b3JFcnJvcjEiLCJncm91cCIsImNyZWF0ZURhdGEiLCJjb29yZHMiLCJ2YWx1ZXMiLCJpbmRleCIsIngiLCJ5IiwiX2l0ZXJhdG9yRXJyb3IyIiwieiIsImRpc3QiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ1g7QUFFdEMsSUFBTUUsUUFBUTtJQUFDLGFBQVk7QUFBb2xDO0FBQy9tQyxJQUFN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