"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_overlay_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-9eea8d"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
44859(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/dino.5737266deb4973e5.webp";

},
58252(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(8354);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0.3, 0.5, 1],\n\t\tdepth: 1,\n\t});\n\tconst canvas = tgdCanvasCreatePalette(\n\t\t[\"#f44b\", \"#4f4b\", \"#44fb\", \"#0000\"],\n\t\t2,\n\t\t2,\n\t);\n\tconst overlay = new TgdPainterOverlay(context, {\n\t\tmargin: 16,\n\t\twidth: 160,\n\t\theight: 120,\n\t\talignX: +1,\n\t\talignY: +1,\n\t\ttexture: new TgdTexture2D(context, {\n\t\t\tload: canvas,\n\t\t\tparams: {\n\t\t\t\tminFilter: \"NEAREST\",\n\t\t\t\tmagFilter: \"NEAREST\",\n\t\t\t},\n\t\t\tstorage: { flipY: false },\n\t\t}),\n\t});\n\tconst cube = new TgdPainterMesh(context);\n\tcube.transfo.orbitAroundX(Math.random());\n\tcube.transfo.orbitAroundY(Math.random());\n\tcube.transfo.orbitAroundZ(Math.random());\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [cube],\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [overlay],\n\t\t}),\n\t);\n\tcontext.camera.fitSpaceAtTarget(1.2, 1.2);\n\tcontext.paint();\n\toverlay.eventTap.addListener((evt) => {\n\t\tconst ctx = canvas.getContext(\"2d\");\n\t\tif (!ctx) return;\n\n\t\tconst x = ((1 + evt.x) * ctx.canvas.width) / 2;\n\t\tconst y = ((1 + evt.y) * ctx.canvas.height) / 2;\n\t\tctx.fillStyle = \"#ff0\";\n\t\tctx.beginPath();\n\t\tctx.ellipse(x, y, 8, 8, 0, 0, Math.PI * 2);\n\t\tctx.fill();\n\t});\n\treturn ({ alignX, alignY }: { alignX: number; alignY: number }) => {\n\t\toverlay.alignX = alignX;\n\t\toverlay.alignY = alignY;\n\t\tcontext.paint();\n\t};\n}"
};
var FULL = "import {\n\ttgdCanvasCreatePalette,\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterOverlay,\n\tTgdPainterState,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\n\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(context: TgdContext) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0.3, 0.5, 1],\n\t\tdepth: 1,\n\t});\n\tconst canvas = tgdCanvasCreatePalette(\n\t\t[\"#f44b\", \"#4f4b\", \"#44fb\", \"#0000\"],\n\t\t2,\n\t\t2,\n\t);\n\tconst overlay = new TgdPainterOverlay(context, {\n\t\tmargin: 16,\n\t\twidth: 160,\n\t\theight: 120,\n\t\talignX: +1,\n\t\talignY: +1,\n\t\ttexture: new TgdTexture2D(context, {\n\t\t\tload: canvas,\n\t\t\tparams: {\n\t\t\t\tminFilter: \"NEAREST\",\n\t\t\t\tmagFilter: \"NEAREST\",\n\t\t\t},\n\t\t\tstorage: { flipY: false },\n\t\t}),\n\t});\n\tconst cube = new TgdPainterMesh(context);\n\tcube.transfo.orbitAroundX(Math.random());\n\tcube.transfo.orbitAroundY(Math.random());\n\tcube.transfo.orbitAroundZ(Math.random());\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [cube],\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [overlay],\n\t\t}),\n\t);\n\tcontext.camera.fitSpaceAtTarget(1.2, 1.2);\n\tcontext.paint();\n\toverlay.eventTap.addListener((evt) => {\n\t\tconst ctx = canvas.getContext(\"2d\");\n\t\tif (!ctx) return;\n\n\t\tconst x = ((1 + evt.x) * ctx.canvas.width) / 2;\n\t\tconst y = ((1 + evt.y) * ctx.canvas.height) / 2;\n\t\tctx.fillStyle = \"#ff0\";\n\t\tctx.beginPath();\n\t\tctx.ellipse(x, y, 8, 8, 0, 0, Math.PI * 2);\n\t\tctx.fill();\n\t});\n\treturn ({ alignX, alignY }: { alignX: number; alignY: number }) => {\n\t\toverlay.alignX = alignX;\n\t\toverlay.alignY = alignY;\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t}}\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\talignX: {\n\t\t\t\t\tlabel: \"alignX\",\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tmin: -1,\n\t\t\t\t\tmax: +1,\n\t\t\t\t},\n\t\t\t\talignY: {\n\t\t\t\t\tlabel: \"alignY\",\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tmin: -1,\n\t\t\t\t\tmax: +1,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
8354(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);



// #begin
function init(context) {
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0,
            0.3,
            0.5,
            1
        ],
        depth: 1
    });
    var canvas = (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreatePalette)([
        "#f44b",
        "#4f4b",
        "#44fb",
        "#0000"
    ], 2, 2);
    var overlay = new _tolokoban_tgd__rspack_import_1.TgdPainterOverlay(context, {
        margin: 16,
        width: 160,
        height: 120,
        alignX: +1,
        alignY: +1,
        texture: new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
            load: canvas,
            params: {
                minFilter: "NEAREST",
                magFilter: "NEAREST"
            },
            storage: {
                flipY: false
            }
        })
    });
    var cube = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context);
    cube.transfo.orbitAroundX(Math.random());
    cube.transfo.orbitAroundY(Math.random());
    cube.transfo.orbitAroundZ(Math.random());
    context.add(clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            cube
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        blend: "alpha",
        children: [
            overlay
        ]
    }));
    context.camera.fitSpaceAtTarget(1.2, 1.2);
    context.paint();
    overlay.eventTap.addListener(function(evt) {
        var ctx = canvas.getContext("2d");
        if (!ctx) return;
        var x = (1 + evt.x) * ctx.canvas.width / 2;
        var y = (1 + evt.y) * ctx.canvas.height / 2;
        ctx.fillStyle = "#ff0";
        ctx.beginPath();
        ctx.ellipse(x, y, 8, 8, 0, 0, Math.PI * 2);
        ctx.fill();
    });
    return function(param) {
        var alignX = param.alignX, alignY = param.alignY;
        overlay.alignX = alignX;
        overlay.alignY = alignY;
        context.paint();
    };
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        controller: {
            inertiaOrbit: 1000
        },
        options: {
            preserveDrawingBuffer: true
        },
        settings: {
            alignX: {
                label: "alignX",
                value: 1,
                min: -1,
                max: +1
            },
            alignY: {
                label: "alignY",
                value: 1,
                min: -1,
                max: +1
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/main.demo/main.demo.tsx",
        lineNumber: 78,
        columnNumber: 3
    }, this);
}


},
65623(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _margin_demo__rspack_import_2 = __webpack_require__(49802);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0.3, 0.5, 1],\n\t\tdepth: 1,\n\t});\n\tconst canvas = tgdCanvasCreateFill(320, 180, \"#f90\");\n\tconst texture = new TgdTexture2D(context, {\n\t\tload: canvas,\n\t\tparams: {\n\t\t\tminFilter: \"NEAREST\",\n\t\t\tmagFilter: \"NEAREST\",\n\t\t},\n\t\tstorage: { flipY: false },\n\t});\n\tconst overlay = new TgdPainterOverlay(context, {\n\t\tmargin: [8, 64],\n\t\t// width: canvas.width,\n\t\theight: canvas.height,\n\t\talignX: -1,\n\t\talignY: +1,\n\t\ttexture,\n\t});\n\toverlay.eventResize.addListener(({ width, height }) => {\n\t\tcanvas.width = width;\n\t\tcanvas.height = height;\n\t\tconst ctx = canvas.getContext(\"2d\");\n\t\tif (!ctx) return;\n\n\t\tconst img = assets.image.image;\n\t\tconst scaleX = width / img.width;\n\t\tconst scaleY = height / img.height;\n\t\tconst scale = Math.max(scaleX, scaleY);\n\t\tconst w = scale * img.width;\n\t\tconst h = scale * img.height;\n\t\tconst x = (width - w) / 2;\n\t\tconst y = (height - h) / 2;\n\t\tctx.drawImage(img, x, y, w, h);\n\t\ttexture.loadBitmap(canvas);\n\t\tcontext.paint();\n\t});\n\tconst cube = new TgdPainterMesh(context);\n\tcube.transfo.orbitAroundX(Math.random());\n\tcube.transfo.orbitAroundY(Math.random());\n\tcube.transfo.orbitAroundZ(Math.random());\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [cube],\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [overlay],\n\t\t}),\n\t);\n\tcontext.camera.fitSpaceAtTarget(1.2, 1.2);\n\tcontext.paint();\n\toverlay.eventTap.addListener((evt) => {\n\t\tconst ctx = canvas.getContext(\"2d\");\n\t\tif (!ctx) return;\n\n\t\tconst x = ((1 + evt.x) * ctx.canvas.width) / 2;\n\t\tconst y = ((1 - evt.y) * ctx.canvas.height) / 2;\n\t\tctx.fillStyle = \"#ff0\";\n\t\tctx.beginPath();\n\t\tctx.ellipse(x, y, 8, 8, 0, 0, Math.PI * 2);\n\t\tctx.fill();\n\t\ttexture.loadBitmap(canvas);\n\t\tcontext.paint();\n\t});\n\treturn ({\n\t\talignX,\n\t\talignY,\n\t\tmarginTop,\n\t\tmarginRight,\n\t\tmarginBottom,\n\t\tmarginLeft,\n\t}: {\n\t\talignX: number;\n\t\talignY: number;\n\t\tmarginTop: number;\n\t\tmarginRight: number;\n\t\tmarginBottom: number;\n\t\tmarginLeft: number;\n\t}) => {\n\t\toverlay.alignX = alignX;\n\t\toverlay.alignY = alignY;\n\t\toverlay.marginTop = marginTop;\n\t\toverlay.marginRight = marginRight;\n\t\toverlay.marginBottom = marginBottom;\n\t\toverlay.marginLeft = marginLeft;\n\t\tcontext.paint();\n\t};\n}"
};
var FULL = "import {\n\ttgdCanvasCreateFill,\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterOverlay,\n\tTgdPainterState,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport ImageURL from \"@/assets/image/dino.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0.3, 0.5, 1],\n\t\tdepth: 1,\n\t});\n\tconst canvas = tgdCanvasCreateFill(320, 180, \"#f90\");\n\tconst texture = new TgdTexture2D(context, {\n\t\tload: canvas,\n\t\tparams: {\n\t\t\tminFilter: \"NEAREST\",\n\t\t\tmagFilter: \"NEAREST\",\n\t\t},\n\t\tstorage: { flipY: false },\n\t});\n\tconst overlay = new TgdPainterOverlay(context, {\n\t\tmargin: [8, 64],\n\t\t// width: canvas.width,\n\t\theight: canvas.height,\n\t\talignX: -1,\n\t\talignY: +1,\n\t\ttexture,\n\t});\n\toverlay.eventResize.addListener(({ width, height }) => {\n\t\tcanvas.width = width;\n\t\tcanvas.height = height;\n\t\tconst ctx = canvas.getContext(\"2d\");\n\t\tif (!ctx) return;\n\n\t\tconst img = assets.image.image;\n\t\tconst scaleX = width / img.width;\n\t\tconst scaleY = height / img.height;\n\t\tconst scale = Math.max(scaleX, scaleY);\n\t\tconst w = scale * img.width;\n\t\tconst h = scale * img.height;\n\t\tconst x = (width - w) / 2;\n\t\tconst y = (height - h) / 2;\n\t\tctx.drawImage(img, x, y, w, h);\n\t\ttexture.loadBitmap(canvas);\n\t\tcontext.paint();\n\t});\n\tconst cube = new TgdPainterMesh(context);\n\tcube.transfo.orbitAroundX(Math.random());\n\tcube.transfo.orbitAroundY(Math.random());\n\tcube.transfo.orbitAroundZ(Math.random());\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [cube],\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tblend: \"alpha\",\n\t\t\tchildren: [overlay],\n\t\t}),\n\t);\n\tcontext.camera.fitSpaceAtTarget(1.2, 1.2);\n\tcontext.paint();\n\toverlay.eventTap.addListener((evt) => {\n\t\tconst ctx = canvas.getContext(\"2d\");\n\t\tif (!ctx) return;\n\n\t\tconst x = ((1 + evt.x) * ctx.canvas.width) / 2;\n\t\tconst y = ((1 - evt.y) * ctx.canvas.height) / 2;\n\t\tctx.fillStyle = \"#ff0\";\n\t\tctx.beginPath();\n\t\tctx.ellipse(x, y, 8, 8, 0, 0, Math.PI * 2);\n\t\tctx.fill();\n\t\ttexture.loadBitmap(canvas);\n\t\tcontext.paint();\n\t});\n\treturn ({\n\t\talignX,\n\t\talignY,\n\t\tmarginTop,\n\t\tmarginRight,\n\t\tmarginBottom,\n\t\tmarginLeft,\n\t}: {\n\t\talignX: number;\n\t\talignY: number;\n\t\tmarginTop: number;\n\t\tmarginRight: number;\n\t\tmarginBottom: number;\n\t\tmarginLeft: number;\n\t}) => {\n\t\toverlay.alignX = alignX;\n\t\toverlay.alignY = alignY;\n\t\toverlay.marginTop = marginTop;\n\t\toverlay.marginRight = marginRight;\n\t\toverlay.marginBottom = marginBottom;\n\t\toverlay.marginLeft = marginLeft;\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t}}\n\t\t\toptions={{\n\t\t\t\talpha: false,\n\t\t\t}}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\timage: ImageURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\talignX: {\n\t\t\t\t\tlabel: \"alignX\",\n\t\t\t\t\tvalue: -1,\n\t\t\t\t\tmin: -1,\n\t\t\t\t\tmax: +1,\n\t\t\t\t},\n\t\t\t\talignY: {\n\t\t\t\t\tlabel: \"alignY\",\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tmin: -1,\n\t\t\t\t\tmax: +1,\n\t\t\t\t},\n\t\t\t\tmarginTop: {\n\t\t\t\t\tlabel: \"marginTop\",\n\t\t\t\t\tvalue: 8,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 64,\n\t\t\t\t},\n\t\t\t\tmarginRight: {\n\t\t\t\t\tlabel: \"marginRight\",\n\t\t\t\t\tvalue: 64,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 64,\n\t\t\t\t},\n\t\t\t\tmarginBottom: {\n\t\t\t\t\tlabel: \"marginBottom\",\n\t\t\t\t\tvalue: 8,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 64,\n\t\t\t\t},\n\t\t\t\tmarginLeft: {\n\t\t\t\t\tlabel: \"marginLeft\",\n\t\t\t\t\tvalue: 64,\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 64,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_margin_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/margin.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/margin.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/margin.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
49802(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_image_dino_webp__rspack_import_3 = __webpack_require__(44859);




// #begin
function init(context, assets) {
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0,
            0.3,
            0.5,
            1
        ],
        depth: 1
    });
    var canvas = (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateFill)(320, 180, "#f90");
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        load: canvas,
        params: {
            minFilter: "NEAREST",
            magFilter: "NEAREST"
        },
        storage: {
            flipY: false
        }
    });
    var overlay = new _tolokoban_tgd__rspack_import_1.TgdPainterOverlay(context, {
        margin: [
            8,
            64
        ],
        // width: canvas.width,
        height: canvas.height,
        alignX: -1,
        alignY: +1,
        texture: texture
    });
    overlay.eventResize.addListener(function(param) {
        var width = param.width, height = param.height;
        canvas.width = width;
        canvas.height = height;
        var ctx = canvas.getContext("2d");
        if (!ctx) return;
        var img = assets.image.image;
        var scaleX = width / img.width;
        var scaleY = height / img.height;
        var scale = Math.max(scaleX, scaleY);
        var w = scale * img.width;
        var h = scale * img.height;
        var x = (width - w) / 2;
        var y = (height - h) / 2;
        ctx.drawImage(img, x, y, w, h);
        texture.loadBitmap(canvas);
        context.paint();
    });
    var cube = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context);
    cube.transfo.orbitAroundX(Math.random());
    cube.transfo.orbitAroundY(Math.random());
    cube.transfo.orbitAroundZ(Math.random());
    context.add(clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            cube
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        blend: "alpha",
        children: [
            overlay
        ]
    }));
    context.camera.fitSpaceAtTarget(1.2, 1.2);
    context.paint();
    overlay.eventTap.addListener(function(evt) {
        var ctx = canvas.getContext("2d");
        if (!ctx) return;
        var x = (1 + evt.x) * ctx.canvas.width / 2;
        var y = (1 - evt.y) * ctx.canvas.height / 2;
        ctx.fillStyle = "#ff0";
        ctx.beginPath();
        ctx.ellipse(x, y, 8, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        texture.loadBitmap(canvas);
        context.paint();
    });
    return function(param) {
        var alignX = param.alignX, alignY = param.alignY, marginTop = param.marginTop, marginRight = param.marginRight, marginBottom = param.marginBottom, marginLeft = param.marginLeft;
        overlay.alignX = alignX;
        overlay.alignY = alignY;
        overlay.marginTop = marginTop;
        overlay.marginRight = marginRight;
        overlay.marginBottom = marginBottom;
        overlay.marginLeft = marginLeft;
        context.paint();
    };
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        controller: {
            inertiaOrbit: 1000
        },
        options: {
            alpha: false
        },
        assets: {
            image: {
                image: _assets_image_dino_webp__rspack_import_3
            }
        },
        settings: {
            alignX: {
                label: "alignX",
                value: -1,
                min: -1,
                max: +1
            },
            alignY: {
                label: "alignY",
                value: 1,
                min: -1,
                max: +1
            },
            marginTop: {
                label: "marginTop",
                value: 8,
                min: 0,
                max: 64
            },
            marginRight: {
                label: "marginRight",
                value: 64,
                min: 0,
                max: 64
            },
            marginBottom: {
                label: "marginBottom",
                value: 8,
                min: 0,
                max: 64
            },
            marginLeft: {
                label: "marginLeft",
                value: 64,
                min: 0,
                max: 64
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/_/margin.demo/margin.demo.tsx",
        lineNumber: 115,
        columnNumber: 3
    }, this);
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
92055(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(58252);
/* import */ var _margin_demo__rspack_import_2 = __webpack_require__(65623);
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
        p: "p",
        strong: "strong"
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterOverlay.html",
                    children: "TgdPainterOverlay"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                    lineNumber: 4,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Alignement"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Use ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "alignX"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                        lineNumber: 8,
                        columnNumber: 5
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "alignY"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                        lineNumber: 8,
                        columnNumber: 18
                    }, this),
                    " to move the overlay around."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Margins and fullsize"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "If you don't define the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "width"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                        lineNumber: 14,
                        columnNumber: 25
                    }, this),
                    ", the overlay will take the maximum width, respecting the margins.\nThis is the same behaviour with the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "height"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                        lineNumber: 15,
                        columnNumber: 37
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Check ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "eventResize"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                        lineNumber: 17,
                        columnNumber: 7
                    }, this),
                    " for overlay size changes."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 17,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_margin_demo__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
                lineNumber: 19,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/overlay/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9vdmVybGF5X3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy05ZWVhOGQuNzVhNjA0MGE0MGY0NGZjZS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvb3ZlcmxheS9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvb3ZlcmxheS9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL292ZXJsYXkvXy9tYXJnaW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvb3ZlcmxheS9fL21hcmdpbi5kZW1vL21hcmdpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9vdmVybGF5L3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9tYWluLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAsIDAuMywgMC41LCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBjYW52YXMgPSB0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFxcblxcdFxcdFtcXFwiI2Y0NGJcXFwiLCBcXFwiIzRmNGJcXFwiLCBcXFwiIzQ0ZmJcXFwiLCBcXFwiIzAwMDBcXFwiXSxcXG5cXHRcXHQyLFxcblxcdFxcdDIsXFxuXFx0KTtcXG5cXHRjb25zdCBvdmVybGF5ID0gbmV3IFRnZFBhaW50ZXJPdmVybGF5KGNvbnRleHQsIHtcXG5cXHRcXHRtYXJnaW46IDE2LFxcblxcdFxcdHdpZHRoOiAxNjAsXFxuXFx0XFx0aGVpZ2h0OiAxMjAsXFxuXFx0XFx0YWxpZ25YOiArMSxcXG5cXHRcXHRhbGlnblk6ICsxLFxcblxcdFxcdHRleHR1cmU6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcblxcdFxcdFxcdGxvYWQ6IGNhbnZhcyxcXG5cXHRcXHRcXHRwYXJhbXM6IHtcXG5cXHRcXHRcXHRcXHRtaW5GaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHN0b3JhZ2U6IHsgZmxpcFk6IGZhbHNlIH0sXFxuXFx0XFx0fSksXFxuXFx0fSk7XFxuXFx0Y29uc3QgY3ViZSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0KTtcXG5cXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRYKE1hdGgucmFuZG9tKCkpO1xcblxcdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFkoTWF0aC5yYW5kb20oKSk7XFxuXFx0Y3ViZS50cmFuc2ZvLm9yYml0QXJvdW5kWihNYXRoLnJhbmRvbSgpKTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJiYWNrXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW2N1YmVdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbb3ZlcmxheV0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEuMiwgMS4yKTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0b3ZlcmxheS5ldmVudFRhcC5hZGRMaXN0ZW5lcigoZXZ0KSA9PiB7XFxuXFx0XFx0Y29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXFxcIjJkXFxcIik7XFxuXFx0XFx0aWYgKCFjdHgpIHJldHVybjtcXG5cXG5cXHRcXHRjb25zdCB4ID0gKCgxICsgZXZ0LngpICogY3R4LmNhbnZhcy53aWR0aCkgLyAyO1xcblxcdFxcdGNvbnN0IHkgPSAoKDEgKyBldnQueSkgKiBjdHguY2FudmFzLmhlaWdodCkgLyAyO1xcblxcdFxcdGN0eC5maWxsU3R5bGUgPSBcXFwiI2ZmMFxcXCI7XFxuXFx0XFx0Y3R4LmJlZ2luUGF0aCgpO1xcblxcdFxcdGN0eC5lbGxpcHNlKHgsIHksIDgsIDgsIDAsIDAsIE1hdGguUEkgKiAyKTtcXG5cXHRcXHRjdHguZmlsbCgpO1xcblxcdH0pO1xcblxcdHJldHVybiAoeyBhbGlnblgsIGFsaWduWSB9OiB7IGFsaWduWDogbnVtYmVyOyBhbGlnblk6IG51bWJlciB9KSA9PiB7XFxuXFx0XFx0b3ZlcmxheS5hbGlnblggPSBhbGlnblg7XFxuXFx0XFx0b3ZlcmxheS5hbGlnblkgPSBhbGlnblk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH07XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlck92ZXJsYXksXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCkge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLCAwLjMsIDAuNSwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY2FudmFzID0gdGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZShcXG5cXHRcXHRbXFxcIiNmNDRiXFxcIiwgXFxcIiM0ZjRiXFxcIiwgXFxcIiM0NGZiXFxcIiwgXFxcIiMwMDAwXFxcIl0sXFxuXFx0XFx0MixcXG5cXHRcXHQyLFxcblxcdCk7XFxuXFx0Y29uc3Qgb3ZlcmxheSA9IG5ldyBUZ2RQYWludGVyT3ZlcmxheShjb250ZXh0LCB7XFxuXFx0XFx0bWFyZ2luOiAxNixcXG5cXHRcXHR3aWR0aDogMTYwLFxcblxcdFxcdGhlaWdodDogMTIwLFxcblxcdFxcdGFsaWduWDogKzEsXFxuXFx0XFx0YWxpZ25ZOiArMSxcXG5cXHRcXHR0ZXh0dXJlOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRsb2FkOiBjYW52YXMsXFxuXFx0XFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0XFx0bWFnRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRzdG9yYWdlOiB7IGZsaXBZOiBmYWxzZSB9LFxcblxcdFxcdH0pLFxcblxcdH0pO1xcblxcdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XFxuXFx0Y3ViZS50cmFuc2ZvLm9yYml0QXJvdW5kWChNYXRoLnJhbmRvbSgpKTtcXG5cXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRZKE1hdGgucmFuZG9tKCkpO1xcblxcdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFooTWF0aC5yYW5kb20oKSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwiYmFja1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjdWJlXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRibGVuZDogXFxcImFscGhhXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW292ZXJsYXldLFxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgxLjIsIDEuMik7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcblxcdG92ZXJsYXkuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xcblxcdFxcdGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFxcXCIyZFxcXCIpO1xcblxcdFxcdGlmICghY3R4KSByZXR1cm47XFxuXFxuXFx0XFx0Y29uc3QgeCA9ICgoMSArIGV2dC54KSAqIGN0eC5jYW52YXMud2lkdGgpIC8gMjtcXG5cXHRcXHRjb25zdCB5ID0gKCgxICsgZXZ0LnkpICogY3R4LmNhbnZhcy5oZWlnaHQpIC8gMjtcXG5cXHRcXHRjdHguZmlsbFN0eWxlID0gXFxcIiNmZjBcXFwiO1xcblxcdFxcdGN0eC5iZWdpblBhdGgoKTtcXG5cXHRcXHRjdHguZWxsaXBzZSh4LCB5LCA4LCA4LCAwLCAwLCBNYXRoLlBJICogMik7XFxuXFx0XFx0Y3R4LmZpbGwoKTtcXG5cXHR9KTtcXG5cXHRyZXR1cm4gKHsgYWxpZ25YLCBhbGlnblkgfTogeyBhbGlnblg6IG51bWJlcjsgYWxpZ25ZOiBudW1iZXIgfSkgPT4ge1xcblxcdFxcdG92ZXJsYXkuYWxpZ25YID0gYWxpZ25YO1xcblxcdFxcdG92ZXJsYXkuYWxpZ25ZID0gYWxpZ25ZO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9O1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGNvbnRyb2xsZXI9e3tcXG5cXHRcXHRcXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0c2V0dGluZ3M9e3tcXG5cXHRcXHRcXHRcXHRhbGlnblg6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImFsaWduWFxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDEsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAtMSxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6ICsxLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0YWxpZ25ZOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJhbGlnbllcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAxLFxcblxcdFxcdFxcdFxcdFxcdG1pbjogLTEsXFxuXFx0XFx0XFx0XFx0XFx0bWF4OiArMSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyT3ZlcmxheSxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbi8vICNiZWdpblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLCAwLjMsIDAuNSwgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCBjYW52YXMgPSB0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFxuXHRcdFtcIiNmNDRiXCIsIFwiIzRmNGJcIiwgXCIjNDRmYlwiLCBcIiMwMDAwXCJdLFxuXHRcdDIsXG5cdFx0Mixcblx0KTtcblx0Y29uc3Qgb3ZlcmxheSA9IG5ldyBUZ2RQYWludGVyT3ZlcmxheShjb250ZXh0LCB7XG5cdFx0bWFyZ2luOiAxNixcblx0XHR3aWR0aDogMTYwLFxuXHRcdGhlaWdodDogMTIwLFxuXHRcdGFsaWduWDogKzEsXG5cdFx0YWxpZ25ZOiArMSxcblx0XHR0ZXh0dXJlOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcblx0XHRcdGxvYWQ6IGNhbnZhcyxcblx0XHRcdHBhcmFtczoge1xuXHRcdFx0XHRtaW5GaWx0ZXI6IFwiTkVBUkVTVFwiLFxuXHRcdFx0XHRtYWdGaWx0ZXI6IFwiTkVBUkVTVFwiLFxuXHRcdFx0fSxcblx0XHRcdHN0b3JhZ2U6IHsgZmxpcFk6IGZhbHNlIH0sXG5cdFx0fSksXG5cdH0pO1xuXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpO1xuXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRYKE1hdGgucmFuZG9tKCkpO1xuXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRZKE1hdGgucmFuZG9tKCkpO1xuXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRaKE1hdGgucmFuZG9tKCkpO1xuXHRjb250ZXh0LmFkZChcblx0XHRjbGVhcixcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiBcImxlc3NcIixcblx0XHRcdGN1bGw6IFwiYmFja1wiLFxuXHRcdFx0Y2hpbGRyZW46IFtjdWJlXSxcblx0XHR9KSxcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGJsZW5kOiBcImFscGhhXCIsXG5cdFx0XHRjaGlsZHJlbjogW292ZXJsYXldLFxuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEuMiwgMS4yKTtcblx0Y29udGV4dC5wYWludCgpO1xuXHRvdmVybGF5LmV2ZW50VGFwLmFkZExpc3RlbmVyKChldnQpID0+IHtcblx0XHRjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuXHRcdGlmICghY3R4KSByZXR1cm47XG5cblx0XHRjb25zdCB4ID0gKCgxICsgZXZ0LngpICogY3R4LmNhbnZhcy53aWR0aCkgLyAyO1xuXHRcdGNvbnN0IHkgPSAoKDEgKyBldnQueSkgKiBjdHguY2FudmFzLmhlaWdodCkgLyAyO1xuXHRcdGN0eC5maWxsU3R5bGUgPSBcIiNmZjBcIjtcblx0XHRjdHguYmVnaW5QYXRoKCk7XG5cdFx0Y3R4LmVsbGlwc2UoeCwgeSwgOCwgOCwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuXHRcdGN0eC5maWxsKCk7XG5cdH0pO1xuXHRyZXR1cm4gKHsgYWxpZ25YLCBhbGlnblkgfTogeyBhbGlnblg6IG51bWJlcjsgYWxpZ25ZOiBudW1iZXIgfSkgPT4ge1xuXHRcdG92ZXJsYXkuYWxpZ25YID0gYWxpZ25YO1xuXHRcdG92ZXJsYXkuYWxpZ25ZID0gYWxpZ25ZO1xuXHRcdGNvbnRleHQucGFpbnQoKTtcblx0fTtcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGNvbnRyb2xsZXI9e3tcblx0XHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdFx0fX1cblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxuXHRcdFx0fX1cblx0XHRcdHNldHRpbmdzPXt7XG5cdFx0XHRcdGFsaWduWDoge1xuXHRcdFx0XHRcdGxhYmVsOiBcImFsaWduWFwiLFxuXHRcdFx0XHRcdHZhbHVlOiAxLFxuXHRcdFx0XHRcdG1pbjogLTEsXG5cdFx0XHRcdFx0bWF4OiArMSxcblx0XHRcdFx0fSxcblx0XHRcdFx0YWxpZ25ZOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwiYWxpZ25ZXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDEsXG5cdFx0XHRcdFx0bWluOiAtMSxcblx0XHRcdFx0XHRtYXg6ICsxLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFyZ2luLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLCAwLjMsIDAuNSwgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY2FudmFzID0gdGdkQ2FudmFzQ3JlYXRlRmlsbCgzMjAsIDE4MCwgXFxcIiNmOTBcXFwiKTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0bG9hZDogY2FudmFzLFxcblxcdFxcdHBhcmFtczoge1xcblxcdFxcdFxcdG1pbkZpbHRlcjogXFxcIk5FQVJFU1RcXFwiLFxcblxcdFxcdFxcdG1hZ0ZpbHRlcjogXFxcIk5FQVJFU1RcXFwiLFxcblxcdFxcdH0sXFxuXFx0XFx0c3RvcmFnZTogeyBmbGlwWTogZmFsc2UgfSxcXG5cXHR9KTtcXG5cXHRjb25zdCBvdmVybGF5ID0gbmV3IFRnZFBhaW50ZXJPdmVybGF5KGNvbnRleHQsIHtcXG5cXHRcXHRtYXJnaW46IFs4LCA2NF0sXFxuXFx0XFx0Ly8gd2lkdGg6IGNhbnZhcy53aWR0aCxcXG5cXHRcXHRoZWlnaHQ6IGNhbnZhcy5oZWlnaHQsXFxuXFx0XFx0YWxpZ25YOiAtMSxcXG5cXHRcXHRhbGlnblk6ICsxLFxcblxcdFxcdHRleHR1cmUsXFxuXFx0fSk7XFxuXFx0b3ZlcmxheS5ldmVudFJlc2l6ZS5hZGRMaXN0ZW5lcigoeyB3aWR0aCwgaGVpZ2h0IH0pID0+IHtcXG5cXHRcXHRjYW52YXMud2lkdGggPSB3aWR0aDtcXG5cXHRcXHRjYW52YXMuaGVpZ2h0ID0gaGVpZ2h0O1xcblxcdFxcdGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFxcXCIyZFxcXCIpO1xcblxcdFxcdGlmICghY3R4KSByZXR1cm47XFxuXFxuXFx0XFx0Y29uc3QgaW1nID0gYXNzZXRzLmltYWdlLmltYWdlO1xcblxcdFxcdGNvbnN0IHNjYWxlWCA9IHdpZHRoIC8gaW1nLndpZHRoO1xcblxcdFxcdGNvbnN0IHNjYWxlWSA9IGhlaWdodCAvIGltZy5oZWlnaHQ7XFxuXFx0XFx0Y29uc3Qgc2NhbGUgPSBNYXRoLm1heChzY2FsZVgsIHNjYWxlWSk7XFxuXFx0XFx0Y29uc3QgdyA9IHNjYWxlICogaW1nLndpZHRoO1xcblxcdFxcdGNvbnN0IGggPSBzY2FsZSAqIGltZy5oZWlnaHQ7XFxuXFx0XFx0Y29uc3QgeCA9ICh3aWR0aCAtIHcpIC8gMjtcXG5cXHRcXHRjb25zdCB5ID0gKGhlaWdodCAtIGgpIC8gMjtcXG5cXHRcXHRjdHguZHJhd0ltYWdlKGltZywgeCwgeSwgdywgaCk7XFxuXFx0XFx0dGV4dHVyZS5sb2FkQml0bWFwKGNhbnZhcyk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH0pO1xcblxcdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XFxuXFx0Y3ViZS50cmFuc2ZvLm9yYml0QXJvdW5kWChNYXRoLnJhbmRvbSgpKTtcXG5cXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRZKE1hdGgucmFuZG9tKCkpO1xcblxcdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFooTWF0aC5yYW5kb20oKSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwiYmFja1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjdWJlXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRibGVuZDogXFxcImFscGhhXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW292ZXJsYXldLFxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgxLjIsIDEuMik7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcblxcdG92ZXJsYXkuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xcblxcdFxcdGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFxcXCIyZFxcXCIpO1xcblxcdFxcdGlmICghY3R4KSByZXR1cm47XFxuXFxuXFx0XFx0Y29uc3QgeCA9ICgoMSArIGV2dC54KSAqIGN0eC5jYW52YXMud2lkdGgpIC8gMjtcXG5cXHRcXHRjb25zdCB5ID0gKCgxIC0gZXZ0LnkpICogY3R4LmNhbnZhcy5oZWlnaHQpIC8gMjtcXG5cXHRcXHRjdHguZmlsbFN0eWxlID0gXFxcIiNmZjBcXFwiO1xcblxcdFxcdGN0eC5iZWdpblBhdGgoKTtcXG5cXHRcXHRjdHguZWxsaXBzZSh4LCB5LCA4LCA4LCAwLCAwLCBNYXRoLlBJICogMik7XFxuXFx0XFx0Y3R4LmZpbGwoKTtcXG5cXHRcXHR0ZXh0dXJlLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fSk7XFxuXFx0cmV0dXJuICh7XFxuXFx0XFx0YWxpZ25YLFxcblxcdFxcdGFsaWduWSxcXG5cXHRcXHRtYXJnaW5Ub3AsXFxuXFx0XFx0bWFyZ2luUmlnaHQsXFxuXFx0XFx0bWFyZ2luQm90dG9tLFxcblxcdFxcdG1hcmdpbkxlZnQsXFxuXFx0fToge1xcblxcdFxcdGFsaWduWDogbnVtYmVyO1xcblxcdFxcdGFsaWduWTogbnVtYmVyO1xcblxcdFxcdG1hcmdpblRvcDogbnVtYmVyO1xcblxcdFxcdG1hcmdpblJpZ2h0OiBudW1iZXI7XFxuXFx0XFx0bWFyZ2luQm90dG9tOiBudW1iZXI7XFxuXFx0XFx0bWFyZ2luTGVmdDogbnVtYmVyO1xcblxcdH0pID0+IHtcXG5cXHRcXHRvdmVybGF5LmFsaWduWCA9IGFsaWduWDtcXG5cXHRcXHRvdmVybGF5LmFsaWduWSA9IGFsaWduWTtcXG5cXHRcXHRvdmVybGF5Lm1hcmdpblRvcCA9IG1hcmdpblRvcDtcXG5cXHRcXHRvdmVybGF5Lm1hcmdpblJpZ2h0ID0gbWFyZ2luUmlnaHQ7XFxuXFx0XFx0b3ZlcmxheS5tYXJnaW5Cb3R0b20gPSBtYXJnaW5Cb3R0b207XFxuXFx0XFx0b3ZlcmxheS5tYXJnaW5MZWZ0ID0gbWFyZ2luTGVmdDtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fTtcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHRnZENhbnZhc0NyZWF0ZUZpbGwsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyT3ZlcmxheSxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgSW1hZ2VVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvZGluby53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAsIDAuMywgMC41LCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBjYW52YXMgPSB0Z2RDYW52YXNDcmVhdGVGaWxsKDMyMCwgMTgwLCBcXFwiI2Y5MFxcXCIpO1xcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRsb2FkOiBjYW52YXMsXFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0bWFnRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRzdG9yYWdlOiB7IGZsaXBZOiBmYWxzZSB9LFxcblxcdH0pO1xcblxcdGNvbnN0IG92ZXJsYXkgPSBuZXcgVGdkUGFpbnRlck92ZXJsYXkoY29udGV4dCwge1xcblxcdFxcdG1hcmdpbjogWzgsIDY0XSxcXG5cXHRcXHQvLyB3aWR0aDogY2FudmFzLndpZHRoLFxcblxcdFxcdGhlaWdodDogY2FudmFzLmhlaWdodCxcXG5cXHRcXHRhbGlnblg6IC0xLFxcblxcdFxcdGFsaWduWTogKzEsXFxuXFx0XFx0dGV4dHVyZSxcXG5cXHR9KTtcXG5cXHRvdmVybGF5LmV2ZW50UmVzaXplLmFkZExpc3RlbmVyKCh7IHdpZHRoLCBoZWlnaHQgfSkgPT4ge1xcblxcdFxcdGNhbnZhcy53aWR0aCA9IHdpZHRoO1xcblxcdFxcdGNhbnZhcy5oZWlnaHQgPSBoZWlnaHQ7XFxuXFx0XFx0Y29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXFxcIjJkXFxcIik7XFxuXFx0XFx0aWYgKCFjdHgpIHJldHVybjtcXG5cXG5cXHRcXHRjb25zdCBpbWcgPSBhc3NldHMuaW1hZ2UuaW1hZ2U7XFxuXFx0XFx0Y29uc3Qgc2NhbGVYID0gd2lkdGggLyBpbWcud2lkdGg7XFxuXFx0XFx0Y29uc3Qgc2NhbGVZID0gaGVpZ2h0IC8gaW1nLmhlaWdodDtcXG5cXHRcXHRjb25zdCBzY2FsZSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKTtcXG5cXHRcXHRjb25zdCB3ID0gc2NhbGUgKiBpbWcud2lkdGg7XFxuXFx0XFx0Y29uc3QgaCA9IHNjYWxlICogaW1nLmhlaWdodDtcXG5cXHRcXHRjb25zdCB4ID0gKHdpZHRoIC0gdykgLyAyO1xcblxcdFxcdGNvbnN0IHkgPSAoaGVpZ2h0IC0gaCkgLyAyO1xcblxcdFxcdGN0eC5kcmF3SW1hZ2UoaW1nLCB4LCB5LCB3LCBoKTtcXG5cXHRcXHR0ZXh0dXJlLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fSk7XFxuXFx0Y29uc3QgY3ViZSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0KTtcXG5cXHRjdWJlLnRyYW5zZm8ub3JiaXRBcm91bmRYKE1hdGgucmFuZG9tKCkpO1xcblxcdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFkoTWF0aC5yYW5kb20oKSk7XFxuXFx0Y3ViZS50cmFuc2ZvLm9yYml0QXJvdW5kWihNYXRoLnJhbmRvbSgpKTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJiYWNrXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW2N1YmVdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGJsZW5kOiBcXFwiYWxwaGFcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbb3ZlcmxheV0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEuMiwgMS4yKTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0b3ZlcmxheS5ldmVudFRhcC5hZGRMaXN0ZW5lcigoZXZ0KSA9PiB7XFxuXFx0XFx0Y29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXFxcIjJkXFxcIik7XFxuXFx0XFx0aWYgKCFjdHgpIHJldHVybjtcXG5cXG5cXHRcXHRjb25zdCB4ID0gKCgxICsgZXZ0LngpICogY3R4LmNhbnZhcy53aWR0aCkgLyAyO1xcblxcdFxcdGNvbnN0IHkgPSAoKDEgLSBldnQueSkgKiBjdHguY2FudmFzLmhlaWdodCkgLyAyO1xcblxcdFxcdGN0eC5maWxsU3R5bGUgPSBcXFwiI2ZmMFxcXCI7XFxuXFx0XFx0Y3R4LmJlZ2luUGF0aCgpO1xcblxcdFxcdGN0eC5lbGxpcHNlKHgsIHksIDgsIDgsIDAsIDAsIE1hdGguUEkgKiAyKTtcXG5cXHRcXHRjdHguZmlsbCgpO1xcblxcdFxcdHRleHR1cmUubG9hZEJpdG1hcChjYW52YXMpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9KTtcXG5cXHRyZXR1cm4gKHtcXG5cXHRcXHRhbGlnblgsXFxuXFx0XFx0YWxpZ25ZLFxcblxcdFxcdG1hcmdpblRvcCxcXG5cXHRcXHRtYXJnaW5SaWdodCxcXG5cXHRcXHRtYXJnaW5Cb3R0b20sXFxuXFx0XFx0bWFyZ2luTGVmdCxcXG5cXHR9OiB7XFxuXFx0XFx0YWxpZ25YOiBudW1iZXI7XFxuXFx0XFx0YWxpZ25ZOiBudW1iZXI7XFxuXFx0XFx0bWFyZ2luVG9wOiBudW1iZXI7XFxuXFx0XFx0bWFyZ2luUmlnaHQ6IG51bWJlcjtcXG5cXHRcXHRtYXJnaW5Cb3R0b206IG51bWJlcjtcXG5cXHRcXHRtYXJnaW5MZWZ0OiBudW1iZXI7XFxuXFx0fSkgPT4ge1xcblxcdFxcdG92ZXJsYXkuYWxpZ25YID0gYWxpZ25YO1xcblxcdFxcdG92ZXJsYXkuYWxpZ25ZID0gYWxpZ25ZO1xcblxcdFxcdG92ZXJsYXkubWFyZ2luVG9wID0gbWFyZ2luVG9wO1xcblxcdFxcdG92ZXJsYXkubWFyZ2luUmlnaHQgPSBtYXJnaW5SaWdodDtcXG5cXHRcXHRvdmVybGF5Lm1hcmdpbkJvdHRvbSA9IG1hcmdpbkJvdHRvbTtcXG5cXHRcXHRvdmVybGF5Lm1hcmdpbkxlZnQgPSBtYXJnaW5MZWZ0O1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9O1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGNvbnRyb2xsZXI9e3tcXG5cXHRcXHRcXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0YWxwaGE6IGZhbHNlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZTogSW1hZ2VVUkwsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdHNldHRpbmdzPXt7XFxuXFx0XFx0XFx0XFx0YWxpZ25YOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJhbGlnblhcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiAtMSxcXG5cXHRcXHRcXHRcXHRcXHRtaW46IC0xLFxcblxcdFxcdFxcdFxcdFxcdG1heDogKzEsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRhbGlnblk6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcImFsaWduWVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDEsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAtMSxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6ICsxLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0bWFyZ2luVG9wOiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJtYXJnaW5Ub3BcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHZhbHVlOiA4LFxcblxcdFxcdFxcdFxcdFxcdG1pbjogMCxcXG5cXHRcXHRcXHRcXHRcXHRtYXg6IDY0LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0bWFyZ2luUmlnaHQ6IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcIm1hcmdpblJpZ2h0XFxcIixcXG5cXHRcXHRcXHRcXHRcXHR2YWx1ZTogNjQsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAwLFxcblxcdFxcdFxcdFxcdFxcdG1heDogNjQsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRtYXJnaW5Cb3R0b206IHtcXG5cXHRcXHRcXHRcXHRcXHRsYWJlbDogXFxcIm1hcmdpbkJvdHRvbVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU6IDgsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAwLFxcblxcdFxcdFxcdFxcdFxcdG1heDogNjQsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRtYXJnaW5MZWZ0OiB7XFxuXFx0XFx0XFx0XFx0XFx0bGFiZWw6IFxcXCJtYXJnaW5MZWZ0XFxcIixcXG5cXHRcXHRcXHRcXHRcXHR2YWx1ZTogNjQsXFxuXFx0XFx0XFx0XFx0XFx0bWluOiAwLFxcblxcdFxcdFxcdFxcdFxcdG1heDogNjQsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHRnZENhbnZhc0NyZWF0ZUZpbGwsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlck92ZXJsYXksXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVGV4dHVyZTJELFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmltcG9ydCBJbWFnZVVSTCBmcm9tIFwiQC9hc3NldHMvaW1hZ2UvZGluby53ZWJwXCI7XG5cbi8vICNiZWdpblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMCwgMC4zLCAwLjUsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgY2FudmFzID0gdGdkQ2FudmFzQ3JlYXRlRmlsbCgzMjAsIDE4MCwgXCIjZjkwXCIpO1xuXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0bG9hZDogY2FudmFzLFxuXHRcdHBhcmFtczoge1xuXHRcdFx0bWluRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHRcdG1hZ0ZpbHRlcjogXCJORUFSRVNUXCIsXG5cdFx0fSxcblx0XHRzdG9yYWdlOiB7IGZsaXBZOiBmYWxzZSB9LFxuXHR9KTtcblx0Y29uc3Qgb3ZlcmxheSA9IG5ldyBUZ2RQYWludGVyT3ZlcmxheShjb250ZXh0LCB7XG5cdFx0bWFyZ2luOiBbOCwgNjRdLFxuXHRcdC8vIHdpZHRoOiBjYW52YXMud2lkdGgsXG5cdFx0aGVpZ2h0OiBjYW52YXMuaGVpZ2h0LFxuXHRcdGFsaWduWDogLTEsXG5cdFx0YWxpZ25ZOiArMSxcblx0XHR0ZXh0dXJlLFxuXHR9KTtcblx0b3ZlcmxheS5ldmVudFJlc2l6ZS5hZGRMaXN0ZW5lcigoeyB3aWR0aCwgaGVpZ2h0IH0pID0+IHtcblx0XHRjYW52YXMud2lkdGggPSB3aWR0aDtcblx0XHRjYW52YXMuaGVpZ2h0ID0gaGVpZ2h0O1xuXHRcdGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIik7XG5cdFx0aWYgKCFjdHgpIHJldHVybjtcblxuXHRcdGNvbnN0IGltZyA9IGFzc2V0cy5pbWFnZS5pbWFnZTtcblx0XHRjb25zdCBzY2FsZVggPSB3aWR0aCAvIGltZy53aWR0aDtcblx0XHRjb25zdCBzY2FsZVkgPSBoZWlnaHQgLyBpbWcuaGVpZ2h0O1xuXHRcdGNvbnN0IHNjYWxlID0gTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpO1xuXHRcdGNvbnN0IHcgPSBzY2FsZSAqIGltZy53aWR0aDtcblx0XHRjb25zdCBoID0gc2NhbGUgKiBpbWcuaGVpZ2h0O1xuXHRcdGNvbnN0IHggPSAod2lkdGggLSB3KSAvIDI7XG5cdFx0Y29uc3QgeSA9IChoZWlnaHQgLSBoKSAvIDI7XG5cdFx0Y3R4LmRyYXdJbWFnZShpbWcsIHgsIHksIHcsIGgpO1xuXHRcdHRleHR1cmUubG9hZEJpdG1hcChjYW52YXMpO1xuXHRcdGNvbnRleHQucGFpbnQoKTtcblx0fSk7XG5cdGNvbnN0IGN1YmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCk7XG5cdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFgoTWF0aC5yYW5kb20oKSk7XG5cdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFkoTWF0aC5yYW5kb20oKSk7XG5cdGN1YmUudHJhbnNmby5vcmJpdEFyb3VuZFooTWF0aC5yYW5kb20oKSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdGNsZWFyLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwibGVzc1wiLFxuXHRcdFx0Y3VsbDogXCJiYWNrXCIsXG5cdFx0XHRjaGlsZHJlbjogW2N1YmVdLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0YmxlbmQ6IFwiYWxwaGFcIixcblx0XHRcdGNoaWxkcmVuOiBbb3ZlcmxheV0sXG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMS4yLCAxLjIpO1xuXHRjb250ZXh0LnBhaW50KCk7XG5cdG92ZXJsYXkuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xuXHRcdGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIik7XG5cdFx0aWYgKCFjdHgpIHJldHVybjtcblxuXHRcdGNvbnN0IHggPSAoKDEgKyBldnQueCkgKiBjdHguY2FudmFzLndpZHRoKSAvIDI7XG5cdFx0Y29uc3QgeSA9ICgoMSAtIGV2dC55KSAqIGN0eC5jYW52YXMuaGVpZ2h0KSAvIDI7XG5cdFx0Y3R4LmZpbGxTdHlsZSA9IFwiI2ZmMFwiO1xuXHRcdGN0eC5iZWdpblBhdGgoKTtcblx0XHRjdHguZWxsaXBzZSh4LCB5LCA4LCA4LCAwLCAwLCBNYXRoLlBJICogMik7XG5cdFx0Y3R4LmZpbGwoKTtcblx0XHR0ZXh0dXJlLmxvYWRCaXRtYXAoY2FudmFzKTtcblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH0pO1xuXHRyZXR1cm4gKHtcblx0XHRhbGlnblgsXG5cdFx0YWxpZ25ZLFxuXHRcdG1hcmdpblRvcCxcblx0XHRtYXJnaW5SaWdodCxcblx0XHRtYXJnaW5Cb3R0b20sXG5cdFx0bWFyZ2luTGVmdCxcblx0fToge1xuXHRcdGFsaWduWDogbnVtYmVyO1xuXHRcdGFsaWduWTogbnVtYmVyO1xuXHRcdG1hcmdpblRvcDogbnVtYmVyO1xuXHRcdG1hcmdpblJpZ2h0OiBudW1iZXI7XG5cdFx0bWFyZ2luQm90dG9tOiBudW1iZXI7XG5cdFx0bWFyZ2luTGVmdDogbnVtYmVyO1xuXHR9KSA9PiB7XG5cdFx0b3ZlcmxheS5hbGlnblggPSBhbGlnblg7XG5cdFx0b3ZlcmxheS5hbGlnblkgPSBhbGlnblk7XG5cdFx0b3ZlcmxheS5tYXJnaW5Ub3AgPSBtYXJnaW5Ub3A7XG5cdFx0b3ZlcmxheS5tYXJnaW5SaWdodCA9IG1hcmdpblJpZ2h0O1xuXHRcdG92ZXJsYXkubWFyZ2luQm90dG9tID0gbWFyZ2luQm90dG9tO1xuXHRcdG92ZXJsYXkubWFyZ2luTGVmdCA9IG1hcmdpbkxlZnQ7XG5cdFx0Y29udGV4dC5wYWludCgpO1xuXHR9O1xufVxuLy8gI2VuZFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0Y29udHJvbGxlcj17e1xuXHRcdFx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0XHR9fVxuXHRcdFx0b3B0aW9ucz17e1xuXHRcdFx0XHRhbHBoYTogZmFsc2UsXG5cdFx0XHR9fVxuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGltYWdlOiB7XG5cdFx0XHRcdFx0aW1hZ2U6IEltYWdlVVJMLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHRcdHNldHRpbmdzPXt7XG5cdFx0XHRcdGFsaWduWDoge1xuXHRcdFx0XHRcdGxhYmVsOiBcImFsaWduWFwiLFxuXHRcdFx0XHRcdHZhbHVlOiAtMSxcblx0XHRcdFx0XHRtaW46IC0xLFxuXHRcdFx0XHRcdG1heDogKzEsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdGFsaWduWToge1xuXHRcdFx0XHRcdGxhYmVsOiBcImFsaWduWVwiLFxuXHRcdFx0XHRcdHZhbHVlOiAxLFxuXHRcdFx0XHRcdG1pbjogLTEsXG5cdFx0XHRcdFx0bWF4OiArMSxcblx0XHRcdFx0fSxcblx0XHRcdFx0bWFyZ2luVG9wOiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwibWFyZ2luVG9wXCIsXG5cdFx0XHRcdFx0dmFsdWU6IDgsXG5cdFx0XHRcdFx0bWluOiAwLFxuXHRcdFx0XHRcdG1heDogNjQsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdG1hcmdpblJpZ2h0OiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwibWFyZ2luUmlnaHRcIixcblx0XHRcdFx0XHR2YWx1ZTogNjQsXG5cdFx0XHRcdFx0bWluOiAwLFxuXHRcdFx0XHRcdG1heDogNjQsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdG1hcmdpbkJvdHRvbToge1xuXHRcdFx0XHRcdGxhYmVsOiBcIm1hcmdpbkJvdHRvbVwiLFxuXHRcdFx0XHRcdHZhbHVlOiA4LFxuXHRcdFx0XHRcdG1pbjogMCxcblx0XHRcdFx0XHRtYXg6IDY0LFxuXHRcdFx0XHR9LFxuXHRcdFx0XHRtYXJnaW5MZWZ0OiB7XG5cdFx0XHRcdFx0bGFiZWw6IFwibWFyZ2luTGVmdFwiLFxuXHRcdFx0XHRcdHZhbHVlOiA2NCxcblx0XHRcdFx0XHRtaW46IDAsXG5cdFx0XHRcdFx0bWF4OiA2NCxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwidGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJNZXNoIiwiVGdkUGFpbnRlck92ZXJsYXkiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJWaWV3IiwiaW5pdCIsImNvbnRleHQiLCJjbGVhciIsImNhbnZhcyIsIm92ZXJsYXkiLCJjdWJlIiwiTWF0aCIsImV2dCIsImN0eCIsIngiLCJ5IiwiYWxpZ25YIiwiYWxpZ25ZIiwidGdkQ2FudmFzQ3JlYXRlRmlsbCIsIkltYWdlVVJMIiwiYXNzZXRzIiwidGV4dHVyZSIsIndpZHRoIiwiaGVpZ2h0IiwiaW1nIiwic2NhbGVYIiwic2NhbGVZIiwic2NhbGUiLCJ3IiwiaCIsIm1hcmdpblRvcCIsIm1hcmdpblJpZ2h0IiwibWFyZ2luQm90dG9tIiwibWFyZ2luTGVmdCIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNuQjtBQUU5QixJQUFNRSxRQUFRO0lBQUMsYUFBWTtBQUFna0Q7QUFDM2xELElBQU1DLE9BQU87QUFFRSxTQUFTQztJQUNwQixxQkFBTzs7MEJBQ0gsa0RBQUM7Z0JBQUksV0FBVTswQkFBWSxnRUFBQ0gsc0NBQUlBOzs7Ozs7Ozs7OzBCQUNoQyxrREFBQ0QscURBQVFBO2dCQUFDLE9BQU9FO2dCQUFPLE1BQU1DOzs7Ozs7OztBQUV0Qzs7Ozs7Ozs7Ozs7OztBQ053QjtBQUVpQjtBQUV6QyxTQUFTO0FBQ1QsU0FBU1MsS0FBS0MsT0FBbUI7SUFDaEMsSUFBTUMsUUFBUSxJQUFJUiwrQ0FBZUEsQ0FBQ08sU0FBUztRQUMxQyxPQUFPO1lBQUM7WUFBRztZQUFLO1lBQUs7U0FBRTtRQUN2QixPQUFPO0lBQ1I7SUFDQSxJQUFNRSxTQUFTViwwREFBc0JBLENBQ3BDO1FBQUM7UUFBUztRQUFTO1FBQVM7S0FBUSxFQUNwQyxHQUNBO0lBRUQsSUFBTVcsVUFBVSxJQUFJUixpREFBaUJBLENBQUNLLFNBQVM7UUFDOUMsUUFBUTtRQUNSLE9BQU87UUFDUCxRQUFRO1FBQ1IsUUFBUSxDQUFDO1FBQ1QsUUFBUSxDQUFDO1FBQ1QsU0FBUyxJQUFJSCw0Q0FBWUEsQ0FBQ0csU0FBUztZQUNsQyxNQUFNRTtZQUNOLFFBQVE7Z0JBQ1AsV0FBVztnQkFDWCxXQUFXO1lBQ1o7WUFDQSxTQUFTO2dCQUFFLE9BQU87WUFBTTtRQUN6QjtJQUNEO0lBQ0EsSUFBTUUsT0FBTyxJQUFJViw4Q0FBY0EsQ0FBQ007SUFDaENJLEtBQUssT0FBTyxDQUFDLFlBQVksQ0FBQ0MsS0FBSyxNQUFNO0lBQ3JDRCxLQUFLLE9BQU8sQ0FBQyxZQUFZLENBQUNDLEtBQUssTUFBTTtJQUNyQ0QsS0FBSyxPQUFPLENBQUMsWUFBWSxDQUFDQyxLQUFLLE1BQU07SUFDckNMLFFBQVEsR0FBRyxDQUNWQyxPQUNBLElBQUlMLCtDQUFlQSxDQUFDSSxTQUFTO1FBQzVCLE9BQU87UUFDUCxNQUFNO1FBQ04sVUFBVTtZQUFDSTtTQUFLO0lBQ2pCLElBQ0EsSUFBSVIsK0NBQWVBLENBQUNJLFNBQVM7UUFDNUIsT0FBTztRQUNQLFVBQVU7WUFBQ0c7U0FBUTtJQUNwQjtJQUVESCxRQUFRLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxLQUFLO0lBQ3JDQSxRQUFRLEtBQUs7SUFDYkcsUUFBUSxRQUFRLENBQUMsV0FBVyxDQUFDLFNBQUNHO1FBQzdCLElBQU1DLE1BQU1MLE9BQU8sVUFBVSxDQUFDO1FBQzlCLElBQUksQ0FBQ0ssS0FBSztRQUVWLElBQU1DLElBQU0sS0FBSUYsSUFBSSxLQUFLQyxJQUFJLE1BQU0sQ0FBQyxLQUFLLEdBQUk7UUFDN0MsSUFBTUUsSUFBTSxLQUFJSCxJQUFJLEtBQUtDLElBQUksTUFBTSxDQUFDLE1BQU0sR0FBSTtRQUM5Q0EsSUFBSSxTQUFTLEdBQUc7UUFDaEJBLElBQUksU0FBUztRQUNiQSxJQUFJLE9BQU8sQ0FBQ0MsR0FBR0MsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHSixLQUFLLEVBQUUsR0FBRztRQUN4Q0UsSUFBSSxJQUFJO0lBQ1Q7SUFDQSxPQUFPO1lBQUdHLGVBQUFBLFFBQVFDLGVBQUFBO1FBQ2pCUixRQUFRLE1BQU0sR0FBR087UUFDakJQLFFBQVEsTUFBTSxHQUFHUTtRQUNqQlgsUUFBUSxLQUFLO0lBQ2Q7QUFDRDtBQUNBLE9BQU87QUFFUSxTQUFTWjtJQUN2QixxQkFDQyxrREFBQ1UsZ0RBQUlBO1FBQ0osU0FBU0M7UUFDVCxZQUFZO1lBQ1gsY0FBYztRQUNmO1FBQ0EsU0FBUztZQUNSLHVCQUF1QjtRQUN4QjtRQUNBLFVBQVU7WUFDVCxRQUFRO2dCQUNQLE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxLQUFLLENBQUM7Z0JBQ04sS0FBSyxDQUFDO1lBQ1A7WUFDQSxRQUFRO2dCQUNQLE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxLQUFLLENBQUM7Z0JBQ04sS0FBSyxDQUFDO1lBQ1A7UUFDRDs7Ozs7O0FBR0g7Ozs7Ozs7Ozs7Ozs7QUNyR0E7O0NBRUMsR0FDZ0Q7QUFDakI7QUFFaEMsSUFBTVYsUUFBUTtJQUFDLGFBQVk7QUFBdWhGO0FBQ2xqRixJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHdDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7O0FDTndCO0FBRWtDO0FBRVY7QUFFaEQsU0FBUztBQUNULFNBQVNTLEtBQUtDLE9BQW1CLEVBQUVjLE1BQWM7SUFDaEQsSUFBTWIsUUFBUSxJQUFJUiwrQ0FBZUEsQ0FBQ08sU0FBUztRQUMxQyxPQUFPO1lBQUM7WUFBRztZQUFLO1lBQUs7U0FBRTtRQUN2QixPQUFPO0lBQ1I7SUFDQSxJQUFNRSxTQUFTVSx1REFBbUJBLENBQUMsS0FBSyxLQUFLO0lBQzdDLElBQU1HLFVBQVUsSUFBSWxCLDRDQUFZQSxDQUFDRyxTQUFTO1FBQ3pDLE1BQU1FO1FBQ04sUUFBUTtZQUNQLFdBQVc7WUFDWCxXQUFXO1FBQ1o7UUFDQSxTQUFTO1lBQUUsT0FBTztRQUFNO0lBQ3pCO0lBQ0EsSUFBTUMsVUFBVSxJQUFJUixpREFBaUJBLENBQUNLLFNBQVM7UUFDOUMsUUFBUTtZQUFDO1lBQUc7U0FBRztRQUNmLHVCQUF1QjtRQUN2QixRQUFRRSxPQUFPLE1BQU07UUFDckIsUUFBUSxDQUFDO1FBQ1QsUUFBUSxDQUFDO1FBQ1RhLFNBQUFBO0lBQ0Q7SUFDQVosUUFBUSxXQUFXLENBQUMsV0FBVyxDQUFDO1lBQUdhLGNBQUFBLE9BQU9DLGVBQUFBO1FBQ3pDZixPQUFPLEtBQUssR0FBR2M7UUFDZmQsT0FBTyxNQUFNLEdBQUdlO1FBQ2hCLElBQU1WLE1BQU1MLE9BQU8sVUFBVSxDQUFDO1FBQzlCLElBQUksQ0FBQ0ssS0FBSztRQUVWLElBQU1XLE1BQU1KLE9BQU8sS0FBSyxDQUFDLEtBQUs7UUFDOUIsSUFBTUssU0FBU0gsUUFBUUUsSUFBSSxLQUFLO1FBQ2hDLElBQU1FLFNBQVNILFNBQVNDLElBQUksTUFBTTtRQUNsQyxJQUFNRyxRQUFRaEIsS0FBSyxHQUFHLENBQUNjLFFBQVFDO1FBQy9CLElBQU1FLElBQUlELFFBQVFILElBQUksS0FBSztRQUMzQixJQUFNSyxJQUFJRixRQUFRSCxJQUFJLE1BQU07UUFDNUIsSUFBTVYsSUFBS1EsQ0FBQUEsUUFBUU0sQ0FBQUEsSUFBSztRQUN4QixJQUFNYixJQUFLUSxDQUFBQSxTQUFTTSxDQUFBQSxJQUFLO1FBQ3pCaEIsSUFBSSxTQUFTLENBQUNXLEtBQUtWLEdBQUdDLEdBQUdhLEdBQUdDO1FBQzVCUixRQUFRLFVBQVUsQ0FBQ2I7UUFDbkJGLFFBQVEsS0FBSztJQUNkO0lBQ0EsSUFBTUksT0FBTyxJQUFJViw4Q0FBY0EsQ0FBQ007SUFDaENJLEtBQUssT0FBTyxDQUFDLFlBQVksQ0FBQ0MsS0FBSyxNQUFNO0lBQ3JDRCxLQUFLLE9BQU8sQ0FBQyxZQUFZLENBQUNDLEtBQUssTUFBTTtJQUNyQ0QsS0FBSyxPQUFPLENBQUMsWUFBWSxDQUFDQyxLQUFLLE1BQU07SUFDckNMLFFBQVEsR0FBRyxDQUNWQyxPQUNBLElBQUlMLCtDQUFlQSxDQUFDSSxTQUFTO1FBQzVCLE9BQU87UUFDUCxNQUFNO1FBQ04sVUFBVTtZQUFDSTtTQUFLO0lBQ2pCLElBQ0EsSUFBSVIsK0NBQWVBLENBQUNJLFNBQVM7UUFDNUIsT0FBTztRQUNQLFVBQVU7WUFBQ0c7U0FBUTtJQUNwQjtJQUVESCxRQUFRLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxLQUFLO0lBQ3JDQSxRQUFRLEtBQUs7SUFDYkcsUUFBUSxRQUFRLENBQUMsV0FBVyxDQUFDLFNBQUNHO1FBQzdCLElBQU1DLE1BQU1MLE9BQU8sVUFBVSxDQUFDO1FBQzlCLElBQUksQ0FBQ0ssS0FBSztRQUVWLElBQU1DLElBQU0sS0FBSUYsSUFBSSxLQUFLQyxJQUFJLE1BQU0sQ0FBQyxLQUFLLEdBQUk7UUFDN0MsSUFBTUUsSUFBTSxLQUFJSCxJQUFJLEtBQUtDLElBQUksTUFBTSxDQUFDLE1BQU0sR0FBSTtRQUM5Q0EsSUFBSSxTQUFTLEdBQUc7UUFDaEJBLElBQUksU0FBUztRQUNiQSxJQUFJLE9BQU8sQ0FBQ0MsR0FBR0MsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHSixLQUFLLEVBQUUsR0FBRztRQUN4Q0UsSUFBSSxJQUFJO1FBQ1JRLFFBQVEsVUFBVSxDQUFDYjtRQUNuQkYsUUFBUSxLQUFLO0lBQ2Q7SUFDQSxPQUFPO1lBQ05VLGVBQUFBLFFBQ0FDLGVBQUFBLFFBQ0FhLGtCQUFBQSxXQUNBQyxvQkFBQUEsYUFDQUMscUJBQUFBLGNBQ0FDLG1CQUFBQTtRQVNBeEIsUUFBUSxNQUFNLEdBQUdPO1FBQ2pCUCxRQUFRLE1BQU0sR0FBR1E7UUFDakJSLFFBQVEsU0FBUyxHQUFHcUI7UUFDcEJyQixRQUFRLFdBQVcsR0FBR3NCO1FBQ3RCdEIsUUFBUSxZQUFZLEdBQUd1QjtRQUN2QnZCLFFBQVEsVUFBVSxHQUFHd0I7UUFDckIzQixRQUFRLEtBQUs7SUFDZDtBQUNEO0FBQ0EsT0FBTztBQUVRLFNBQVNaO0lBQ3ZCLHFCQUNDLGtEQUFDVSxnREFBSUE7UUFDSixTQUFTQztRQUNULFlBQVk7WUFDWCxjQUFjO1FBQ2Y7UUFDQSxTQUFTO1lBQ1IsT0FBTztRQUNSO1FBQ0EsUUFBUTtZQUNQLE9BQU87Z0JBQ04sT0FBT2Msd0NBQVFBO1lBQ2hCO1FBQ0Q7UUFDQSxVQUFVO1lBQ1QsUUFBUTtnQkFDUCxPQUFPO2dCQUNQLE9BQU8sQ0FBQztnQkFDUixLQUFLLENBQUM7Z0JBQ04sS0FBSyxDQUFDO1lBQ1A7WUFDQSxRQUFRO2dCQUNQLE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxLQUFLLENBQUM7Z0JBQ04sS0FBSyxDQUFDO1lBQ1A7WUFDQSxXQUFXO2dCQUNWLE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxLQUFLO2dCQUNMLEtBQUs7WUFDTjtZQUNBLGFBQWE7Z0JBQ1osT0FBTztnQkFDUCxPQUFPO2dCQUNQLEtBQUs7Z0JBQ0wsS0FBSztZQUNOO1lBQ0EsY0FBYztnQkFDYixPQUFPO2dCQUNQLE9BQU87Z0JBQ1AsS0FBSztnQkFDTCxLQUFLO1lBQ047WUFDQSxZQUFZO2dCQUNYLE9BQU87Z0JBQ1AsT0FBTztnQkFDUCxLQUFLO2dCQUNMLEtBQUs7WUFDTjtRQUNEOzs7Ozs7QUFHSDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN2SzBDO0FBQ2pCO0FBQ2E7QUFDRztBQUV6Qzs7Q0FFQyxHQUNELElBQU1tQixlQUFlO0FBU3JCOzs7O0NBSUMsR0FDYyxTQUFTN0MsU0FBUzhDLEtBQThCO1FBQTVCQyxRQUFGRCxNQUFFQyxPQUFPQyxPQUFURixNQUFTRTtJQUN6QyxJQUFNQyxRQUFRQyxjQUFjTDtJQUM1QixJQUFnQ00sbUNBQUFBLHlDQUFjLENBQUM7ZUFBTSxDQUFDQyxRQUFRUDtZQUF2RFEsV0FBeUJGLG9CQUFmRyxjQUFlSDtJQUNoQyxJQUFnQ0ksb0NBQUFBLHlDQUFjLENBQUMsWUFBeENDLFdBQXlCRCxxQkFBZkUsY0FBZUY7SUFDaEMsSUFBTUcsVUFBVUwsWUFBWSxDQUFDSjtJQUM3QixxQkFDQyxrREFBQztRQUFJLFdBQVksY0FBNEIsT0FBZkwseURBQWM7OzBCQUMzQyxrREFBQztnQkFBSSxXQUFXQSx3REFBYTs7b0JBQzNCSyx1QkFDQSxrREFBQ1IseUNBQVVBO3dCQUFDLFNBQVE7d0JBQVdrQixTQUFTLFNBQVRBO21DQUFlTCxZQUFZLENBQUNEOztrQ0FDekRBLFdBQVcsY0FBYzs7Ozs7O29CQUczQksseUJBQ0Esa0RBQUNqQix5Q0FBVUE7d0JBQUMsU0FBUTt3QkFBV2tCLFNBQVMsU0FBVEE7bUNBQWVGLFlBQVksQ0FBQ0Q7O2tDQUN6REEsV0FBVyxzQkFBc0I7Ozs7Ozs7Ozs7OztZQUlwQ0UseUJBQVcsa0RBQUNmLHVDQUFVQTtnQkFBQyxVQUFTO2dCQUFNLE9BQU9hLFdBQVdSLE9BQU9EOzs7Ozs7Ozs7Ozs7QUFHbkU7QUFFQSxTQUFTSyxRQUFRUSxLQUFhO0lBQzdCLE9BQU8sT0FBT0MsV0FBVyxlQUFlQSxPQUFPLFVBQVUsQ0FBQ0QsT0FBTyxPQUFPO0FBQ3pFO0FBRUEsU0FBU1YsY0FBY1UsS0FBYTtJQUNuQyxPQUFPbEIscURBQTBCLENBQ2hDLFNBQUNvQjtRQUNBLElBQU1DLFFBQVFGLE9BQU8sVUFBVSxDQUFDRDtRQUNoQ0csTUFBTSxnQkFBZ0IsQ0FBQyxVQUFVRDtRQUNqQyxPQUFPO21CQUFNQyxNQUFNLG1CQUFtQixDQUFDLFVBQVVEOztJQUNsRCxHQUNBO2VBQU1WLFFBQVFROztBQUVoQjs7Ozs7Ozs7OztBQzNEb0M7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNBZjtBQUNFOzs7Ozs7Ozs7Ozs7Ozs7OEJBRXBCOzs7Ozs7Ozs7Ozs7OzBCQUVBOzs7Ozs7Ozs7b0JBRUg7b0JBQUE7a0NBQUk7Ozs7OztvQkFBUTtvQkFBQTtrQ0FBSzs7Ozs7O29CQUFRO2lCQUFBOzs7Ozs7Ozs7Ozs7OzswQkFJdEI7Ozs7Ozs7OztvQkFFSDtvQkFBQTtrQ0FBMEI7Ozs7OztvQkFBTztvQkFBQTtrQ0FDSzs7Ozs7O29CQUFRO2lCQUFBOzs7Ozs7Ozs7b0JBRTlDO29CQUFBO2tDQUFNOzs7Ozs7b0JBQWE7aUJBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNoQm5CO0FBQ0EsWUFBWSxlQUFlO0FBQzNCLFlBQVksb0NBQW9DO0FBQ2hEOztBQUVBO0FBQ0E7QUFDQTtBQUNBLFdBQVcseUJBQXlCO0FBQ3BDO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyw4QkFBOEI7QUFDNUM7QUFDQSxjQUFjLDhEQUE4RDtBQUM1RTtBQUNBLGNBQWMsNEJBQTRCO0FBQzFDO0FBQ0E7O0FBRXlCOztBQUV6QixXQUFXLHlCQUF5QjtBQUNwQzs7QUFFQSxtQkFBbUIsb0NBQW1COztBQUV0QztBQUNBO0FBQ0E7QUFDQSxXQUFXLDhEQUE4RDtBQUN6RTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ087QUFDUCw0QkFBNEIsaUNBQWdCOztBQUU1QztBQUNBLFNBQVMsOEJBQWE7QUFDdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxjQUFjO0FBQ2QsS0FBSztBQUNMO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxXQUFXLGlCQUFpQjtBQUM1QjtBQUNBLGFBQWE7QUFDYjtBQUNBLGVBQWU7QUFDZjtBQUNPO0FBQ1AsYUFBYSx5QkFBeUI7QUFDdEM7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBOztBQUVBLFNBQVMsb0NBQW1CO0FBQzVCO0FBQ0EsS0FBSyxxQkFBcUI7QUFDMUI7QUFDQTtBQUNBIn0=