"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_sprites_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-6e564c"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
4264(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/bricks.85389c95a9d5a39e.webp";

},
46033(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/sprites.aa4ec453b3cda8b6.webp";

},
17328(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _bricks_webp__rspack_import_3 = __webpack_require__(4264);




// #begin
function init(context, assets) {
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ],
        depth: 1
    });
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        load: assets.image.sprites
    });
    var cell = function cell(col, row) {
        return {
            x: col / 2,
            y: row / 4,
            width: 1 / 2,
            height: 1 / 4
        };
    };
    var atlas = [];
    for(var col = 0; col < 2; col++){
        for(var row = 0; row < 3; row++){
            atlas.push(cell(col, row));
        }
    }
    var spritesPainter = new _tolokoban_tgd__rspack_import_1.TgdPainterSpritesHue(context, {
        texture: texture,
        atlas: atlas,
        atlasUnit: 2
    });
    var bricks = new Map();
    var click = function click(x, y) {
        var aspectRatio = context.aspectRatio;
        x *= aspectRatio > 1 ? aspectRatio : 1;
        if (x < -1 || x > 1) return;
        y *= aspectRatio > 1 ? 1 : aspectRatio;
        if (y < -1 || y > 1) return;
        x = Math.floor(x * 2) * 2 + 1;
        y = Math.floor(y * 4) + 0.5;
        var key = "".concat(x, "/").concat(y);
        var currentBrick = bricks.get(key);
        if (currentBrick) {
            if (currentBrick.index < 4) currentBrick.index++;
            else {
                console.log("Delete:", currentBrick);
                spritesPainter.remove(currentBrick);
                bricks.delete(key);
            }
        } else {
            var brick = spritesPainter.add({
                x: x,
                y: y,
                hue: Math.random() * 0.8
            });
            bricks.set(key, brick);
        }
        context.paint();
    };
    for(var loop = 0; loop < 10; loop++){
        click((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(-1, +1), (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(-1, +1));
    }
    context.inputs.pointer.eventTap.addListener(function(evt) {
        return click(evt.x, evt.y);
    });
    context.add(clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        blend: _tolokoban_tgd__rspack_import_1.webglPresetBlend.alpha,
        children: [
            spritesPainter
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function() {
        context.camera.fitSpaceAtTarget(8, 8);
    }));
    context.paint();
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            image: {
                sprites: _bricks_webp__rspack_import_3
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/bricks.demo/bricks.demo.tsx",
        lineNumber: 97,
        columnNumber: 3
    }, this);
}


},
32913(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _bricks_demo__rspack_import_2 = __webpack_require__(17328);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context, {\n\t\tload: assets.image.sprites,\n\t});\n\tconst cell = (col: number, row: number) => ({\n\t\tx: col / 2,\n\t\ty: row / 4,\n\t\twidth: 1 / 2,\n\t\theight: 1 / 4,\n\t});\n\tconst atlas: TgdPainterSpritesAtlas = [];\n\tfor (let col = 0; col < 2; col++) {\n\t\tfor (let row = 0; row < 3; row++) {\n\t\t\tatlas.push(cell(col, row));\n\t\t}\n\t}\n\tconst spritesPainter = new TgdPainterSpritesHue(context, {\n\t\ttexture,\n\t\tatlas,\n\t\tatlasUnit: 2,\n\t});\n\tconst bricks = new Map<string, TgdSprite>();\n\tconst click = (x: number, y: number) => {\n\t\tconst { aspectRatio } = context;\n\t\tx *= aspectRatio > 1 ? aspectRatio : 1;\n\t\tif (x < -1 || x > 1) return;\n\n\t\ty *= aspectRatio > 1 ? 1 : aspectRatio;\n\t\tif (y < -1 || y > 1) return;\n\n\t\tx = Math.floor(x * 2) * 2 + 1;\n\t\ty = Math.floor(y * 4) + 0.5;\n\t\tconst key = `${x}/${y}`;\n\t\tconst currentBrick = bricks.get(key);\n\t\tif (currentBrick) {\n\t\t\tif (currentBrick.index < 4) currentBrick.index++;\n\t\t\telse {\n\t\t\t\tconsole.log(\"Delete:\", currentBrick);\n\t\t\t\tspritesPainter.remove(currentBrick);\n\t\t\t\tbricks.delete(key);\n\t\t\t}\n\t\t} else {\n\t\t\tconst brick = spritesPainter.add({\n\t\t\t\tx,\n\t\t\t\ty,\n\t\t\t\thue: Math.random() * 0.8,\n\t\t\t});\n\t\t\tbricks.set(key, brick);\n\t\t}\n\t\tcontext.paint();\n\t};\n\tfor (let loop = 0; loop < 10; loop++) {\n\t\tclick(tgdCalcRandom(-1, +1), tgdCalcRandom(-1, +1));\n\t}\n\tcontext.inputs.pointer.eventTap.addListener((evt) => click(evt.x, evt.y));\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tblend: webglPresetBlend.alpha,\n\t\t\tchildren: [spritesPainter],\n\t\t}),\n\t\tnew TgdPainterLogic(() => {\n\t\t\tcontext.camera.fitSpaceAtTarget(8, 8);\n\t\t}),\n\t);\n\tcontext.paint();\n}"
};
var FULL = "import {\n\ttgdCalcRandom,\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterSprites,\n\ttype TgdPainterSpritesAtlas,\n\tTgdPainterSpritesHue,\n\tTgdPainterState,\n\ttype TgdSprite,\n\tTgdTexture2D,\n\twebglPresetBlend,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport BricksURL from \"./bricks.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context, {\n\t\tload: assets.image.sprites,\n\t});\n\tconst cell = (col: number, row: number) => ({\n\t\tx: col / 2,\n\t\ty: row / 4,\n\t\twidth: 1 / 2,\n\t\theight: 1 / 4,\n\t});\n\tconst atlas: TgdPainterSpritesAtlas = [];\n\tfor (let col = 0; col < 2; col++) {\n\t\tfor (let row = 0; row < 3; row++) {\n\t\t\tatlas.push(cell(col, row));\n\t\t}\n\t}\n\tconst spritesPainter = new TgdPainterSpritesHue(context, {\n\t\ttexture,\n\t\tatlas,\n\t\tatlasUnit: 2,\n\t});\n\tconst bricks = new Map<string, TgdSprite>();\n\tconst click = (x: number, y: number) => {\n\t\tconst { aspectRatio } = context;\n\t\tx *= aspectRatio > 1 ? aspectRatio : 1;\n\t\tif (x < -1 || x > 1) return;\n\n\t\ty *= aspectRatio > 1 ? 1 : aspectRatio;\n\t\tif (y < -1 || y > 1) return;\n\n\t\tx = Math.floor(x * 2) * 2 + 1;\n\t\ty = Math.floor(y * 4) + 0.5;\n\t\tconst key = `${x}/${y}`;\n\t\tconst currentBrick = bricks.get(key);\n\t\tif (currentBrick) {\n\t\t\tif (currentBrick.index < 4) currentBrick.index++;\n\t\t\telse {\n\t\t\t\tconsole.log(\"Delete:\", currentBrick);\n\t\t\t\tspritesPainter.remove(currentBrick);\n\t\t\t\tbricks.delete(key);\n\t\t\t}\n\t\t} else {\n\t\t\tconst brick = spritesPainter.add({\n\t\t\t\tx,\n\t\t\t\ty,\n\t\t\t\thue: Math.random() * 0.8,\n\t\t\t});\n\t\t\tbricks.set(key, brick);\n\t\t}\n\t\tcontext.paint();\n\t};\n\tfor (let loop = 0; loop < 10; loop++) {\n\t\tclick(tgdCalcRandom(-1, +1), tgdCalcRandom(-1, +1));\n\t}\n\tcontext.inputs.pointer.eventTap.addListener((evt) => click(evt.x, evt.y));\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tblend: webglPresetBlend.alpha,\n\t\t\tchildren: [spritesPainter],\n\t\t}),\n\t\tnew TgdPainterLogic(() => {\n\t\t\tcontext.camera.fitSpaceAtTarget(8, 8);\n\t\t}),\n\t);\n\tcontext.paint();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: { sprites: BricksURL },\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_bricks_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/bricks.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/bricks.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/bricks.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
2866(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(97171);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tmagFilter: \"NEAREST\",\n\t\t\tminFilter: \"NEAREST\",\n\t\t\twrapR: \"CLAMP_TO_EDGE\",\n\t\t\twrapS: \"CLAMP_TO_EDGE\",\n\t\t\twrapT: \"CLAMP_TO_EDGE\",\n\t\t},\n\t\tload: assets.image.sprites,\n\t});\n\tconst cell = (col: number, row: number) => ({\n\t\tx: col / 8,\n\t\ty: row / 10,\n\t\twidth: 1 / 8,\n\t\theight: 1 / 10,\n\t});\n\tconst atlas: TgdPainterSpritesAtlas = [];\n\tfor (let row = 0; row < 10; row++) {\n\t\tfor (let col = 0; col < 8; col++) {\n\t\t\tatlas.push(cell(col, row));\n\t\t}\n\t}\n\tconst spritesPainter1 = new TgdPainterSprites(context, {\n\t\ttexture,\n\t\tatlas,\n\t\tatlasUnit: 5,\n\t});\n\tconst spritesPainter2 = new TgdPainterSprites(context, {\n\t\ttexture,\n\t\tatlas,\n\t\tatlasUnit: 5,\n\t});\n\tconst sprites: TgdSprite[] = [];\n\tfor (let x = -7; x < 8; x++) {\n\t\tfor (let y = -3; y < 4; y += 2) {\n\t\t\tfor (let z = 0; z < 1; z += 0.1) {\n\t\t\t\tconst sprite1 = spritesPainter1.add({});\n\t\t\t\tsprite1.x = x;\n\t\t\t\tsprite1.y = y;\n\t\t\t\tsprite1.z = -z * 100;\n\t\t\t\tif (tgdCalcRandom() < 0.5) sprite1.scaleX = -1;\n\t\t\t\tsprite1.index = Math.floor(tgdCalcRandom(0, 40));\n\t\t\t\tsprites.push(sprite1);\n\t\t\t\tconst sprite2 = spritesPainter2.add({});\n\t\t\t\tsprite2.x = x;\n\t\t\t\tsprite2.y = y;\n\t\t\t\tsprite2.z = -z * 100 - 100;\n\t\t\t\tif (tgdCalcRandom() < 0.5) sprite2.scaleX = -1;\n\t\t\t\tsprite2.index = Math.floor(tgdCalcRandom(0, 72));\n\t\t\t\tsprites.push(sprite2);\n\t\t\t}\n\t\t}\n\t}\n\tconst STEPS: number[] = [\n\t\t3, 2, 1, 0, 7, 6, 5, 4, 9, 10, 11, 8, 11, 12, 10, 15,\n\t];\n\tfor (let i = 0; i < 16; i++) {\n\t\tSTEPS.push(STEPS[i] + 16);\n\t}\n\tSTEPS.push(32, 34, 35, 36, 33, 37, 39, 38);\n\tfor (let i = 0; i < 32; i++) {\n\t\tSTEPS.push(STEPS[i] + 40);\n\t}\n\tconst interval = new TgdTimeInterval({\n\t\tintervalInSeconds: 0.2,\n\t\taction(time: number) {\n\t\t\tfor (const sprite of sprites) {\n\t\t\t\tconst nextStep = STEPS[sprite.index];\n\t\t\t\tif (typeof nextStep === \"number\") {\n\t\t\t\t\tsprite.index = nextStep;\n\t\t\t\t}\n\t\t\t}\n\t\t},\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [spritesPainter1, spritesPainter2],\n\t\t}),\n\t\tnew TgdPainterLogic((time, delay) => {\n\t\t\tinterval.update(time, delay);\n\t\t\tfor (const sprite of sprites) {\n\t\t\t\tsprite.angle = tgdCalcDegToRad(30 * Math.sin(time));\n\t\t\t}\n\t\t\tconst t = tgdCalcModulo(time * 0.05, 0, 1);\n\t\t\tconst z = tgdCalcMix(0, -100, t);\n\t\t\tcontext.camera.transfo.setPosition(0, 0, z);\n\t\t}),\n\t);\n\tcontext.play();\n}"
};
var FULL = "import {\n\ttgdCalcDegToRad,\n\ttgdCalcMix,\n\ttgdCalcModulo,\n\ttgdCalcRandom,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterSprites,\n\ttype TgdPainterSpritesAtlas,\n\tTgdPainterState,\n\ttype TgdSprite,\n\tTgdTexture2D,\n\tTgdTimeInterval,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport SpritesURL from \"./sprites.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tmagFilter: \"NEAREST\",\n\t\t\tminFilter: \"NEAREST\",\n\t\t\twrapR: \"CLAMP_TO_EDGE\",\n\t\t\twrapS: \"CLAMP_TO_EDGE\",\n\t\t\twrapT: \"CLAMP_TO_EDGE\",\n\t\t},\n\t\tload: assets.image.sprites,\n\t});\n\tconst cell = (col: number, row: number) => ({\n\t\tx: col / 8,\n\t\ty: row / 10,\n\t\twidth: 1 / 8,\n\t\theight: 1 / 10,\n\t});\n\tconst atlas: TgdPainterSpritesAtlas = [];\n\tfor (let row = 0; row < 10; row++) {\n\t\tfor (let col = 0; col < 8; col++) {\n\t\t\tatlas.push(cell(col, row));\n\t\t}\n\t}\n\tconst spritesPainter1 = new TgdPainterSprites(context, {\n\t\ttexture,\n\t\tatlas,\n\t\tatlasUnit: 5,\n\t});\n\tconst spritesPainter2 = new TgdPainterSprites(context, {\n\t\ttexture,\n\t\tatlas,\n\t\tatlasUnit: 5,\n\t});\n\tconst sprites: TgdSprite[] = [];\n\tfor (let x = -7; x < 8; x++) {\n\t\tfor (let y = -3; y < 4; y += 2) {\n\t\t\tfor (let z = 0; z < 1; z += 0.1) {\n\t\t\t\tconst sprite1 = spritesPainter1.add({});\n\t\t\t\tsprite1.x = x;\n\t\t\t\tsprite1.y = y;\n\t\t\t\tsprite1.z = -z * 100;\n\t\t\t\tif (tgdCalcRandom() < 0.5) sprite1.scaleX = -1;\n\t\t\t\tsprite1.index = Math.floor(tgdCalcRandom(0, 40));\n\t\t\t\tsprites.push(sprite1);\n\t\t\t\tconst sprite2 = spritesPainter2.add({});\n\t\t\t\tsprite2.x = x;\n\t\t\t\tsprite2.y = y;\n\t\t\t\tsprite2.z = -z * 100 - 100;\n\t\t\t\tif (tgdCalcRandom() < 0.5) sprite2.scaleX = -1;\n\t\t\t\tsprite2.index = Math.floor(tgdCalcRandom(0, 72));\n\t\t\t\tsprites.push(sprite2);\n\t\t\t}\n\t\t}\n\t}\n\tconst STEPS: number[] = [\n\t\t3, 2, 1, 0, 7, 6, 5, 4, 9, 10, 11, 8, 11, 12, 10, 15,\n\t];\n\tfor (let i = 0; i < 16; i++) {\n\t\tSTEPS.push(STEPS[i] + 16);\n\t}\n\tSTEPS.push(32, 34, 35, 36, 33, 37, 39, 38);\n\tfor (let i = 0; i < 32; i++) {\n\t\tSTEPS.push(STEPS[i] + 40);\n\t}\n\tconst interval = new TgdTimeInterval({\n\t\tintervalInSeconds: 0.2,\n\t\taction(time: number) {\n\t\t\tfor (const sprite of sprites) {\n\t\t\t\tconst nextStep = STEPS[sprite.index];\n\t\t\t\tif (typeof nextStep === \"number\") {\n\t\t\t\t\tsprite.index = nextStep;\n\t\t\t\t}\n\t\t\t}\n\t\t},\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [spritesPainter1, spritesPainter2],\n\t\t}),\n\t\tnew TgdPainterLogic((time, delay) => {\n\t\t\tinterval.update(time, delay);\n\t\t\tfor (const sprite of sprites) {\n\t\t\t\tsprite.angle = tgdCalcDegToRad(30 * Math.sin(time));\n\t\t\t}\n\t\t\tconst t = tgdCalcModulo(time * 0.05, 0, 1);\n\t\t\tconst z = tgdCalcMix(0, -100, t);\n\t\t\tcontext.camera.transfo.setPosition(0, 0, z);\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: { sprites: SpritesURL },\n\t\t\t}}\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\tinertiaZoom: 1000,\n\t\t\t\tgeo: {\n\t\t\t\t\tminLat: tgdCalcDegToRad(-30),\n\t\t\t\t\tminLng: tgdCalcDegToRad(-30),\n\t\t\t\t\tmaxLat: tgdCalcDegToRad(30),\n\t\t\t\t\tmaxLng: tgdCalcDegToRad(30),\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
97171(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _sprites_webp__rspack_import_3 = __webpack_require__(46033);




// #begin
function init(context, assets) {
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ],
        depth: 1
    });
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        params: {
            magFilter: "NEAREST",
            minFilter: "NEAREST",
            wrapR: "CLAMP_TO_EDGE",
            wrapS: "CLAMP_TO_EDGE",
            wrapT: "CLAMP_TO_EDGE"
        },
        load: assets.image.sprites
    });
    var cell = function cell(col, row) {
        return {
            x: col / 8,
            y: row / 10,
            width: 1 / 8,
            height: 1 / 10
        };
    };
    var atlas = [];
    for(var row = 0; row < 10; row++){
        for(var col = 0; col < 8; col++){
            atlas.push(cell(col, row));
        }
    }
    var spritesPainter1 = new _tolokoban_tgd__rspack_import_1.TgdPainterSprites(context, {
        texture: texture,
        atlas: atlas,
        atlasUnit: 5
    });
    var spritesPainter2 = new _tolokoban_tgd__rspack_import_1.TgdPainterSprites(context, {
        texture: texture,
        atlas: atlas,
        atlasUnit: 5
    });
    var sprites = [];
    for(var x = -7; x < 8; x++){
        for(var y = -3; y < 4; y += 2){
            for(var z = 0; z < 1; z += 0.1){
                var sprite1 = spritesPainter1.add({});
                sprite1.x = x;
                sprite1.y = y;
                sprite1.z = -z * 100;
                if ((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)() < 0.5) sprite1.scaleX = -1;
                sprite1.index = Math.floor((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(0, 40));
                sprites.push(sprite1);
                var sprite2 = spritesPainter2.add({});
                sprite2.x = x;
                sprite2.y = y;
                sprite2.z = -z * 100 - 100;
                if ((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)() < 0.5) sprite2.scaleX = -1;
                sprite2.index = Math.floor((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(0, 72));
                sprites.push(sprite2);
            }
        }
    }
    var STEPS = [
        3,
        2,
        1,
        0,
        7,
        6,
        5,
        4,
        9,
        10,
        11,
        8,
        11,
        12,
        10,
        15
    ];
    for(var i = 0; i < 16; i++){
        STEPS.push(STEPS[i] + 16);
    }
    STEPS.push(32, 34, 35, 36, 33, 37, 39, 38);
    for(var i1 = 0; i1 < 32; i1++){
        STEPS.push(STEPS[i1] + 40);
    }
    var interval = new _tolokoban_tgd__rspack_import_1.TgdTimeInterval({
        intervalInSeconds: 0.2,
        action: function action(time) {
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = sprites[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var sprite = _step.value;
                    var nextStep = STEPS[sprite.index];
                    if (typeof nextStep === "number") {
                        sprite.index = nextStep;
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
        }
    });
    context.add(clear, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            spritesPainter1,
            spritesPainter2
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(time, delay) {
        interval.update(time, delay);
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = sprites[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var sprite = _step.value;
                sprite.angle = (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(30 * Math.sin(time));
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
        var t = (0,_tolokoban_tgd__rspack_import_1.tgdCalcModulo)(time * 0.05, 0, 1);
        var z = (0,_tolokoban_tgd__rspack_import_1.tgdCalcMix)(0, -100, t);
        context.camera.transfo.setPosition(0, 0, z);
    }));
    context.play();
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        assets: {
            image: {
                sprites: _sprites_webp__rspack_import_3
            }
        },
        controller: {
            inertiaOrbit: 1000,
            inertiaZoom: 1000,
            geo: {
                minLat: (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(-30),
                minLng: (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(-30),
                maxLat: (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(30),
                maxLng: (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(30)
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/_/main.demo/main.demo.tsx",
        lineNumber: 125,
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
97553(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(2866);
/* import */ var _bricks_demo__rspack_import_2 = __webpack_require__(32913);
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
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterSprites.html",
                    children: "TgdPainterSprites"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                    lineNumber: 4,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Fast way to paint a lot of sprites from an Atlas."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Example 1"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Example 2"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Click on the screen to add/remove bricks."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_bricks_demo__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
                lineNumber: 16,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/sprites/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zcHJpdGVzX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy02ZTU2NGMuOWVhY2EyZGZlNjdlNGVhNC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc3ByaXRlcy9fL2JyaWNrcy5kZW1vL2JyaWNrcy5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zcHJpdGVzL18vYnJpY2tzLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3Nwcml0ZXMvXy9tYWluLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3Nwcml0ZXMvXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zcHJpdGVzL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCJpbXBvcnQge1xuXHR0Z2RDYWxjUmFuZG9tLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlckxvZ2ljLFxuXHRUZ2RQYWludGVyU3ByaXRlcyxcblx0dHlwZSBUZ2RQYWludGVyU3ByaXRlc0F0bGFzLFxuXHRUZ2RQYWludGVyU3ByaXRlc0h1ZSxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR0eXBlIFRnZFNwcml0ZSxcblx0VGdkVGV4dHVyZTJELFxuXHR3ZWJnbFByZXNldEJsZW5kLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmltcG9ydCBCcmlja3NVUkwgZnJvbSBcIi4vYnJpY2tzLndlYnBcIjtcblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcblx0XHRkZXB0aDogMSxcblx0fSk7XG5cdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcblx0XHRsb2FkOiBhc3NldHMuaW1hZ2Uuc3ByaXRlcyxcblx0fSk7XG5cdGNvbnN0IGNlbGwgPSAoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKSA9PiAoe1xuXHRcdHg6IGNvbCAvIDIsXG5cdFx0eTogcm93IC8gNCxcblx0XHR3aWR0aDogMSAvIDIsXG5cdFx0aGVpZ2h0OiAxIC8gNCxcblx0fSk7XG5cdGNvbnN0IGF0bGFzOiBUZ2RQYWludGVyU3ByaXRlc0F0bGFzID0gW107XG5cdGZvciAobGV0IGNvbCA9IDA7IGNvbCA8IDI7IGNvbCsrKSB7XG5cdFx0Zm9yIChsZXQgcm93ID0gMDsgcm93IDwgMzsgcm93KyspIHtcblx0XHRcdGF0bGFzLnB1c2goY2VsbChjb2wsIHJvdykpO1xuXHRcdH1cblx0fVxuXHRjb25zdCBzcHJpdGVzUGFpbnRlciA9IG5ldyBUZ2RQYWludGVyU3ByaXRlc0h1ZShjb250ZXh0LCB7XG5cdFx0dGV4dHVyZSxcblx0XHRhdGxhcyxcblx0XHRhdGxhc1VuaXQ6IDIsXG5cdH0pO1xuXHRjb25zdCBicmlja3MgPSBuZXcgTWFwPHN0cmluZywgVGdkU3ByaXRlPigpO1xuXHRjb25zdCBjbGljayA9ICh4OiBudW1iZXIsIHk6IG51bWJlcikgPT4ge1xuXHRcdGNvbnN0IHsgYXNwZWN0UmF0aW8gfSA9IGNvbnRleHQ7XG5cdFx0eCAqPSBhc3BlY3RSYXRpbyA+IDEgPyBhc3BlY3RSYXRpbyA6IDE7XG5cdFx0aWYgKHggPCAtMSB8fCB4ID4gMSkgcmV0dXJuO1xuXG5cdFx0eSAqPSBhc3BlY3RSYXRpbyA+IDEgPyAxIDogYXNwZWN0UmF0aW87XG5cdFx0aWYgKHkgPCAtMSB8fCB5ID4gMSkgcmV0dXJuO1xuXG5cdFx0eCA9IE1hdGguZmxvb3IoeCAqIDIpICogMiArIDE7XG5cdFx0eSA9IE1hdGguZmxvb3IoeSAqIDQpICsgMC41O1xuXHRcdGNvbnN0IGtleSA9IGAke3h9LyR7eX1gO1xuXHRcdGNvbnN0IGN1cnJlbnRCcmljayA9IGJyaWNrcy5nZXQoa2V5KTtcblx0XHRpZiAoY3VycmVudEJyaWNrKSB7XG5cdFx0XHRpZiAoY3VycmVudEJyaWNrLmluZGV4IDwgNCkgY3VycmVudEJyaWNrLmluZGV4Kys7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0Y29uc29sZS5sb2coXCJEZWxldGU6XCIsIGN1cnJlbnRCcmljayk7XG5cdFx0XHRcdHNwcml0ZXNQYWludGVyLnJlbW92ZShjdXJyZW50QnJpY2spO1xuXHRcdFx0XHRicmlja3MuZGVsZXRlKGtleSk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNvbnN0IGJyaWNrID0gc3ByaXRlc1BhaW50ZXIuYWRkKHtcblx0XHRcdFx0eCxcblx0XHRcdFx0eSxcblx0XHRcdFx0aHVlOiBNYXRoLnJhbmRvbSgpICogMC44LFxuXHRcdFx0fSk7XG5cdFx0XHRicmlja3Muc2V0KGtleSwgYnJpY2spO1xuXHRcdH1cblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH07XG5cdGZvciAobGV0IGxvb3AgPSAwOyBsb29wIDwgMTA7IGxvb3ArKykge1xuXHRcdGNsaWNrKHRnZENhbGNSYW5kb20oLTEsICsxKSwgdGdkQ2FsY1JhbmRvbSgtMSwgKzEpKTtcblx0fVxuXHRjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldnQpID0+IGNsaWNrKGV2dC54LCBldnQueSkpO1xuXHRjb250ZXh0LmFkZChcblx0XHRjbGVhcixcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRibGVuZDogd2ViZ2xQcmVzZXRCbGVuZC5hbHBoYSxcblx0XHRcdGNoaWxkcmVuOiBbc3ByaXRlc1BhaW50ZXJdLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyTG9naWMoKCkgPT4ge1xuXHRcdFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg4LCA4KTtcblx0XHR9KSxcblx0KTtcblx0Y29udGV4dC5wYWludCgpO1xufVxuLy8gI2VuZFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGltYWdlOiB7IHNwcml0ZXM6IEJyaWNrc1VSTCB9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vYnJpY2tzLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0bG9hZDogYXNzZXRzLmltYWdlLnNwcml0ZXMsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY2VsbCA9IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpID0+ICh7XFxuXFx0XFx0eDogY29sIC8gMixcXG5cXHRcXHR5OiByb3cgLyA0LFxcblxcdFxcdHdpZHRoOiAxIC8gMixcXG5cXHRcXHRoZWlnaHQ6IDEgLyA0LFxcblxcdH0pO1xcblxcdGNvbnN0IGF0bGFzOiBUZ2RQYWludGVyU3ByaXRlc0F0bGFzID0gW107XFxuXFx0Zm9yIChsZXQgY29sID0gMDsgY29sIDwgMjsgY29sKyspIHtcXG5cXHRcXHRmb3IgKGxldCByb3cgPSAwOyByb3cgPCAzOyByb3crKykge1xcblxcdFxcdFxcdGF0bGFzLnB1c2goY2VsbChjb2wsIHJvdykpO1xcblxcdFxcdH1cXG5cXHR9XFxuXFx0Y29uc3Qgc3ByaXRlc1BhaW50ZXIgPSBuZXcgVGdkUGFpbnRlclNwcml0ZXNIdWUoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmUsXFxuXFx0XFx0YXRsYXMsXFxuXFx0XFx0YXRsYXNVbml0OiAyLFxcblxcdH0pO1xcblxcdGNvbnN0IGJyaWNrcyA9IG5ldyBNYXA8c3RyaW5nLCBUZ2RTcHJpdGU+KCk7XFxuXFx0Y29uc3QgY2xpY2sgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHtcXG5cXHRcXHRjb25zdCB7IGFzcGVjdFJhdGlvIH0gPSBjb250ZXh0O1xcblxcdFxcdHggKj0gYXNwZWN0UmF0aW8gPiAxID8gYXNwZWN0UmF0aW8gOiAxO1xcblxcdFxcdGlmICh4IDwgLTEgfHwgeCA+IDEpIHJldHVybjtcXG5cXG5cXHRcXHR5ICo9IGFzcGVjdFJhdGlvID4gMSA/IDEgOiBhc3BlY3RSYXRpbztcXG5cXHRcXHRpZiAoeSA8IC0xIHx8IHkgPiAxKSByZXR1cm47XFxuXFxuXFx0XFx0eCA9IE1hdGguZmxvb3IoeCAqIDIpICogMiArIDE7XFxuXFx0XFx0eSA9IE1hdGguZmxvb3IoeSAqIDQpICsgMC41O1xcblxcdFxcdGNvbnN0IGtleSA9IGAke3h9LyR7eX1gO1xcblxcdFxcdGNvbnN0IGN1cnJlbnRCcmljayA9IGJyaWNrcy5nZXQoa2V5KTtcXG5cXHRcXHRpZiAoY3VycmVudEJyaWNrKSB7XFxuXFx0XFx0XFx0aWYgKGN1cnJlbnRCcmljay5pbmRleCA8IDQpIGN1cnJlbnRCcmljay5pbmRleCsrO1xcblxcdFxcdFxcdGVsc2Uge1xcblxcdFxcdFxcdFxcdGNvbnNvbGUubG9nKFxcXCJEZWxldGU6XFxcIiwgY3VycmVudEJyaWNrKTtcXG5cXHRcXHRcXHRcXHRzcHJpdGVzUGFpbnRlci5yZW1vdmUoY3VycmVudEJyaWNrKTtcXG5cXHRcXHRcXHRcXHRicmlja3MuZGVsZXRlKGtleSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0gZWxzZSB7XFxuXFx0XFx0XFx0Y29uc3QgYnJpY2sgPSBzcHJpdGVzUGFpbnRlci5hZGQoe1xcblxcdFxcdFxcdFxcdHgsXFxuXFx0XFx0XFx0XFx0eSxcXG5cXHRcXHRcXHRcXHRodWU6IE1hdGgucmFuZG9tKCkgKiAwLjgsXFxuXFx0XFx0XFx0fSk7XFxuXFx0XFx0XFx0YnJpY2tzLnNldChrZXksIGJyaWNrKTtcXG5cXHRcXHR9XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH07XFxuXFx0Zm9yIChsZXQgbG9vcCA9IDA7IGxvb3AgPCAxMDsgbG9vcCsrKSB7XFxuXFx0XFx0Y2xpY2sodGdkQ2FsY1JhbmRvbSgtMSwgKzEpLCB0Z2RDYWxjUmFuZG9tKC0xLCArMSkpO1xcblxcdH1cXG5cXHRjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldnQpID0+IGNsaWNrKGV2dC54LCBldnQueSkpO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0YmxlbmQ6IHdlYmdsUHJlc2V0QmxlbmQuYWxwaGEsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtzcHJpdGVzUGFpbnRlcl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygoKSA9PiB7XFxuXFx0XFx0XFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg4LCA4KTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHRnZENhbGNSYW5kb20sXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTG9naWMsXFxuXFx0VGdkUGFpbnRlclNwcml0ZXMsXFxuXFx0dHlwZSBUZ2RQYWludGVyU3ByaXRlc0F0bGFzLFxcblxcdFRnZFBhaW50ZXJTcHJpdGVzSHVlLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHR0eXBlIFRnZFNwcml0ZSxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0d2ViZ2xQcmVzZXRCbGVuZCxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgQnJpY2tzVVJMIGZyb20gXFxcIi4vYnJpY2tzLndlYnBcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcblxcdFxcdGxvYWQ6IGFzc2V0cy5pbWFnZS5zcHJpdGVzLFxcblxcdH0pO1xcblxcdGNvbnN0IGNlbGwgPSAoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKSA9PiAoe1xcblxcdFxcdHg6IGNvbCAvIDIsXFxuXFx0XFx0eTogcm93IC8gNCxcXG5cXHRcXHR3aWR0aDogMSAvIDIsXFxuXFx0XFx0aGVpZ2h0OiAxIC8gNCxcXG5cXHR9KTtcXG5cXHRjb25zdCBhdGxhczogVGdkUGFpbnRlclNwcml0ZXNBdGxhcyA9IFtdO1xcblxcdGZvciAobGV0IGNvbCA9IDA7IGNvbCA8IDI7IGNvbCsrKSB7XFxuXFx0XFx0Zm9yIChsZXQgcm93ID0gMDsgcm93IDwgMzsgcm93KyspIHtcXG5cXHRcXHRcXHRhdGxhcy5wdXNoKGNlbGwoY29sLCByb3cpKTtcXG5cXHRcXHR9XFxuXFx0fVxcblxcdGNvbnN0IHNwcml0ZXNQYWludGVyID0gbmV3IFRnZFBhaW50ZXJTcHJpdGVzSHVlKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlLFxcblxcdFxcdGF0bGFzLFxcblxcdFxcdGF0bGFzVW5pdDogMixcXG5cXHR9KTtcXG5cXHRjb25zdCBicmlja3MgPSBuZXcgTWFwPHN0cmluZywgVGdkU3ByaXRlPigpO1xcblxcdGNvbnN0IGNsaWNrID0gKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB7XFxuXFx0XFx0Y29uc3QgeyBhc3BlY3RSYXRpbyB9ID0gY29udGV4dDtcXG5cXHRcXHR4ICo9IGFzcGVjdFJhdGlvID4gMSA/IGFzcGVjdFJhdGlvIDogMTtcXG5cXHRcXHRpZiAoeCA8IC0xIHx8IHggPiAxKSByZXR1cm47XFxuXFxuXFx0XFx0eSAqPSBhc3BlY3RSYXRpbyA+IDEgPyAxIDogYXNwZWN0UmF0aW87XFxuXFx0XFx0aWYgKHkgPCAtMSB8fCB5ID4gMSkgcmV0dXJuO1xcblxcblxcdFxcdHggPSBNYXRoLmZsb29yKHggKiAyKSAqIDIgKyAxO1xcblxcdFxcdHkgPSBNYXRoLmZsb29yKHkgKiA0KSArIDAuNTtcXG5cXHRcXHRjb25zdCBrZXkgPSBgJHt4fS8ke3l9YDtcXG5cXHRcXHRjb25zdCBjdXJyZW50QnJpY2sgPSBicmlja3MuZ2V0KGtleSk7XFxuXFx0XFx0aWYgKGN1cnJlbnRCcmljaykge1xcblxcdFxcdFxcdGlmIChjdXJyZW50QnJpY2suaW5kZXggPCA0KSBjdXJyZW50QnJpY2suaW5kZXgrKztcXG5cXHRcXHRcXHRlbHNlIHtcXG5cXHRcXHRcXHRcXHRjb25zb2xlLmxvZyhcXFwiRGVsZXRlOlxcXCIsIGN1cnJlbnRCcmljayk7XFxuXFx0XFx0XFx0XFx0c3ByaXRlc1BhaW50ZXIucmVtb3ZlKGN1cnJlbnRCcmljayk7XFxuXFx0XFx0XFx0XFx0YnJpY2tzLmRlbGV0ZShrZXkpO1xcblxcdFxcdFxcdH1cXG5cXHRcXHR9IGVsc2Uge1xcblxcdFxcdFxcdGNvbnN0IGJyaWNrID0gc3ByaXRlc1BhaW50ZXIuYWRkKHtcXG5cXHRcXHRcXHRcXHR4LFxcblxcdFxcdFxcdFxcdHksXFxuXFx0XFx0XFx0XFx0aHVlOiBNYXRoLnJhbmRvbSgpICogMC44LFxcblxcdFxcdFxcdH0pO1xcblxcdFxcdFxcdGJyaWNrcy5zZXQoa2V5LCBicmljayk7XFxuXFx0XFx0fVxcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9O1xcblxcdGZvciAobGV0IGxvb3AgPSAwOyBsb29wIDwgMTA7IGxvb3ArKykge1xcblxcdFxcdGNsaWNrKHRnZENhbGNSYW5kb20oLTEsICsxKSwgdGdkQ2FsY1JhbmRvbSgtMSwgKzEpKTtcXG5cXHR9XFxuXFx0Y29udGV4dC5pbnB1dHMucG9pbnRlci5ldmVudFRhcC5hZGRMaXN0ZW5lcigoZXZ0KSA9PiBjbGljayhldnQueCwgZXZ0LnkpKTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGJsZW5kOiB3ZWJnbFByZXNldEJsZW5kLmFscGhhLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbc3ByaXRlc1BhaW50ZXJdLFxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyTG9naWMoKCkgPT4ge1xcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoOCwgOCk7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHsgc3ByaXRlczogQnJpY2tzVVJMIH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9tYWluLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWFnRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0d3JhcFI6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHRcXHR3cmFwUzogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcblxcdFxcdFxcdHdyYXBUOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRsb2FkOiBhc3NldHMuaW1hZ2Uuc3ByaXRlcyxcXG5cXHR9KTtcXG5cXHRjb25zdCBjZWxsID0gKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikgPT4gKHtcXG5cXHRcXHR4OiBjb2wgLyA4LFxcblxcdFxcdHk6IHJvdyAvIDEwLFxcblxcdFxcdHdpZHRoOiAxIC8gOCxcXG5cXHRcXHRoZWlnaHQ6IDEgLyAxMCxcXG5cXHR9KTtcXG5cXHRjb25zdCBhdGxhczogVGdkUGFpbnRlclNwcml0ZXNBdGxhcyA9IFtdO1xcblxcdGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IDEwOyByb3crKykge1xcblxcdFxcdGZvciAobGV0IGNvbCA9IDA7IGNvbCA8IDg7IGNvbCsrKSB7XFxuXFx0XFx0XFx0YXRsYXMucHVzaChjZWxsKGNvbCwgcm93KSk7XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb25zdCBzcHJpdGVzUGFpbnRlcjEgPSBuZXcgVGdkUGFpbnRlclNwcml0ZXMoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmUsXFxuXFx0XFx0YXRsYXMsXFxuXFx0XFx0YXRsYXNVbml0OiA1LFxcblxcdH0pO1xcblxcdGNvbnN0IHNwcml0ZXNQYWludGVyMiA9IG5ldyBUZ2RQYWludGVyU3ByaXRlcyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRhdGxhcyxcXG5cXHRcXHRhdGxhc1VuaXQ6IDUsXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3ByaXRlczogVGdkU3ByaXRlW10gPSBbXTtcXG5cXHRmb3IgKGxldCB4ID0gLTc7IHggPCA4OyB4KyspIHtcXG5cXHRcXHRmb3IgKGxldCB5ID0gLTM7IHkgPCA0OyB5ICs9IDIpIHtcXG5cXHRcXHRcXHRmb3IgKGxldCB6ID0gMDsgeiA8IDE7IHogKz0gMC4xKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3Qgc3ByaXRlMSA9IHNwcml0ZXNQYWludGVyMS5hZGQoe30pO1xcblxcdFxcdFxcdFxcdHNwcml0ZTEueCA9IHg7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMS55ID0geTtcXG5cXHRcXHRcXHRcXHRzcHJpdGUxLnogPSAteiAqIDEwMDtcXG5cXHRcXHRcXHRcXHRpZiAodGdkQ2FsY1JhbmRvbSgpIDwgMC41KSBzcHJpdGUxLnNjYWxlWCA9IC0xO1xcblxcdFxcdFxcdFxcdHNwcml0ZTEuaW5kZXggPSBNYXRoLmZsb29yKHRnZENhbGNSYW5kb20oMCwgNDApKTtcXG5cXHRcXHRcXHRcXHRzcHJpdGVzLnB1c2goc3ByaXRlMSk7XFxuXFx0XFx0XFx0XFx0Y29uc3Qgc3ByaXRlMiA9IHNwcml0ZXNQYWludGVyMi5hZGQoe30pO1xcblxcdFxcdFxcdFxcdHNwcml0ZTIueCA9IHg7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMi55ID0geTtcXG5cXHRcXHRcXHRcXHRzcHJpdGUyLnogPSAteiAqIDEwMCAtIDEwMDtcXG5cXHRcXHRcXHRcXHRpZiAodGdkQ2FsY1JhbmRvbSgpIDwgMC41KSBzcHJpdGUyLnNjYWxlWCA9IC0xO1xcblxcdFxcdFxcdFxcdHNwcml0ZTIuaW5kZXggPSBNYXRoLmZsb29yKHRnZENhbGNSYW5kb20oMCwgNzIpKTtcXG5cXHRcXHRcXHRcXHRzcHJpdGVzLnB1c2goc3ByaXRlMik7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH1cXG5cXHR9XFxuXFx0Y29uc3QgU1RFUFM6IG51bWJlcltdID0gW1xcblxcdFxcdDMsIDIsIDEsIDAsIDcsIDYsIDUsIDQsIDksIDEwLCAxMSwgOCwgMTEsIDEyLCAxMCwgMTUsXFxuXFx0XTtcXG5cXHRmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcXG5cXHRcXHRTVEVQUy5wdXNoKFNURVBTW2ldICsgMTYpO1xcblxcdH1cXG5cXHRTVEVQUy5wdXNoKDMyLCAzNCwgMzUsIDM2LCAzMywgMzcsIDM5LCAzOCk7XFxuXFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzMjsgaSsrKSB7XFxuXFx0XFx0U1RFUFMucHVzaChTVEVQU1tpXSArIDQwKTtcXG5cXHR9XFxuXFx0Y29uc3QgaW50ZXJ2YWwgPSBuZXcgVGdkVGltZUludGVydmFsKHtcXG5cXHRcXHRpbnRlcnZhbEluU2Vjb25kczogMC4yLFxcblxcdFxcdGFjdGlvbih0aW1lOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHNwcml0ZSBvZiBzcHJpdGVzKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgbmV4dFN0ZXAgPSBTVEVQU1tzcHJpdGUuaW5kZXhdO1xcblxcdFxcdFxcdFxcdGlmICh0eXBlb2YgbmV4dFN0ZXAgPT09IFxcXCJudW1iZXJcXFwiKSB7XFxuXFx0XFx0XFx0XFx0XFx0c3ByaXRlLmluZGV4ID0gbmV4dFN0ZXA7XFxuXFx0XFx0XFx0XFx0fVxcblxcdFxcdFxcdH1cXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtzcHJpdGVzUGFpbnRlcjEsIHNwcml0ZXNQYWludGVyMl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSwgZGVsYXkpID0+IHtcXG5cXHRcXHRcXHRpbnRlcnZhbC51cGRhdGUodGltZSwgZGVsYXkpO1xcblxcdFxcdFxcdGZvciAoY29uc3Qgc3ByaXRlIG9mIHNwcml0ZXMpIHtcXG5cXHRcXHRcXHRcXHRzcHJpdGUuYW5nbGUgPSB0Z2RDYWxjRGVnVG9SYWQoMzAgKiBNYXRoLnNpbih0aW1lKSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdGNvbnN0IHQgPSB0Z2RDYWxjTW9kdWxvKHRpbWUgKiAwLjA1LCAwLCAxKTtcXG5cXHRcXHRcXHRjb25zdCB6ID0gdGdkQ2FsY01peCgwLCAtMTAwLCB0KTtcXG5cXHRcXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKDAsIDAsIHopO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0Z2RDYWxjRGVnVG9SYWQsXFxuXFx0dGdkQ2FsY01peCxcXG5cXHR0Z2RDYWxjTW9kdWxvLFxcblxcdHRnZENhbGNSYW5kb20sXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlckxvZ2ljLFxcblxcdFRnZFBhaW50ZXJTcHJpdGVzLFxcblxcdHR5cGUgVGdkUGFpbnRlclNwcml0ZXNBdGxhcyxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0dHlwZSBUZ2RTcHJpdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdFRnZFRpbWVJbnRlcnZhbCxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgU3ByaXRlc1VSTCBmcm9tIFxcXCIuL3Nwcml0ZXMud2VicFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWFnRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0d3JhcFI6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHRcXHR3cmFwUzogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcblxcdFxcdFxcdHdyYXBUOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRsb2FkOiBhc3NldHMuaW1hZ2Uuc3ByaXRlcyxcXG5cXHR9KTtcXG5cXHRjb25zdCBjZWxsID0gKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikgPT4gKHtcXG5cXHRcXHR4OiBjb2wgLyA4LFxcblxcdFxcdHk6IHJvdyAvIDEwLFxcblxcdFxcdHdpZHRoOiAxIC8gOCxcXG5cXHRcXHRoZWlnaHQ6IDEgLyAxMCxcXG5cXHR9KTtcXG5cXHRjb25zdCBhdGxhczogVGdkUGFpbnRlclNwcml0ZXNBdGxhcyA9IFtdO1xcblxcdGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IDEwOyByb3crKykge1xcblxcdFxcdGZvciAobGV0IGNvbCA9IDA7IGNvbCA8IDg7IGNvbCsrKSB7XFxuXFx0XFx0XFx0YXRsYXMucHVzaChjZWxsKGNvbCwgcm93KSk7XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb25zdCBzcHJpdGVzUGFpbnRlcjEgPSBuZXcgVGdkUGFpbnRlclNwcml0ZXMoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmUsXFxuXFx0XFx0YXRsYXMsXFxuXFx0XFx0YXRsYXNVbml0OiA1LFxcblxcdH0pO1xcblxcdGNvbnN0IHNwcml0ZXNQYWludGVyMiA9IG5ldyBUZ2RQYWludGVyU3ByaXRlcyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRhdGxhcyxcXG5cXHRcXHRhdGxhc1VuaXQ6IDUsXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3ByaXRlczogVGdkU3ByaXRlW10gPSBbXTtcXG5cXHRmb3IgKGxldCB4ID0gLTc7IHggPCA4OyB4KyspIHtcXG5cXHRcXHRmb3IgKGxldCB5ID0gLTM7IHkgPCA0OyB5ICs9IDIpIHtcXG5cXHRcXHRcXHRmb3IgKGxldCB6ID0gMDsgeiA8IDE7IHogKz0gMC4xKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3Qgc3ByaXRlMSA9IHNwcml0ZXNQYWludGVyMS5hZGQoe30pO1xcblxcdFxcdFxcdFxcdHNwcml0ZTEueCA9IHg7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMS55ID0geTtcXG5cXHRcXHRcXHRcXHRzcHJpdGUxLnogPSAteiAqIDEwMDtcXG5cXHRcXHRcXHRcXHRpZiAodGdkQ2FsY1JhbmRvbSgpIDwgMC41KSBzcHJpdGUxLnNjYWxlWCA9IC0xO1xcblxcdFxcdFxcdFxcdHNwcml0ZTEuaW5kZXggPSBNYXRoLmZsb29yKHRnZENhbGNSYW5kb20oMCwgNDApKTtcXG5cXHRcXHRcXHRcXHRzcHJpdGVzLnB1c2goc3ByaXRlMSk7XFxuXFx0XFx0XFx0XFx0Y29uc3Qgc3ByaXRlMiA9IHNwcml0ZXNQYWludGVyMi5hZGQoe30pO1xcblxcdFxcdFxcdFxcdHNwcml0ZTIueCA9IHg7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMi55ID0geTtcXG5cXHRcXHRcXHRcXHRzcHJpdGUyLnogPSAteiAqIDEwMCAtIDEwMDtcXG5cXHRcXHRcXHRcXHRpZiAodGdkQ2FsY1JhbmRvbSgpIDwgMC41KSBzcHJpdGUyLnNjYWxlWCA9IC0xO1xcblxcdFxcdFxcdFxcdHNwcml0ZTIuaW5kZXggPSBNYXRoLmZsb29yKHRnZENhbGNSYW5kb20oMCwgNzIpKTtcXG5cXHRcXHRcXHRcXHRzcHJpdGVzLnB1c2goc3ByaXRlMik7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH1cXG5cXHR9XFxuXFx0Y29uc3QgU1RFUFM6IG51bWJlcltdID0gW1xcblxcdFxcdDMsIDIsIDEsIDAsIDcsIDYsIDUsIDQsIDksIDEwLCAxMSwgOCwgMTEsIDEyLCAxMCwgMTUsXFxuXFx0XTtcXG5cXHRmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcXG5cXHRcXHRTVEVQUy5wdXNoKFNURVBTW2ldICsgMTYpO1xcblxcdH1cXG5cXHRTVEVQUy5wdXNoKDMyLCAzNCwgMzUsIDM2LCAzMywgMzcsIDM5LCAzOCk7XFxuXFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzMjsgaSsrKSB7XFxuXFx0XFx0U1RFUFMucHVzaChTVEVQU1tpXSArIDQwKTtcXG5cXHR9XFxuXFx0Y29uc3QgaW50ZXJ2YWwgPSBuZXcgVGdkVGltZUludGVydmFsKHtcXG5cXHRcXHRpbnRlcnZhbEluU2Vjb25kczogMC4yLFxcblxcdFxcdGFjdGlvbih0aW1lOiBudW1iZXIpIHtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHNwcml0ZSBvZiBzcHJpdGVzKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgbmV4dFN0ZXAgPSBTVEVQU1tzcHJpdGUuaW5kZXhdO1xcblxcdFxcdFxcdFxcdGlmICh0eXBlb2YgbmV4dFN0ZXAgPT09IFxcXCJudW1iZXJcXFwiKSB7XFxuXFx0XFx0XFx0XFx0XFx0c3ByaXRlLmluZGV4ID0gbmV4dFN0ZXA7XFxuXFx0XFx0XFx0XFx0fVxcblxcdFxcdFxcdH1cXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtzcHJpdGVzUGFpbnRlcjEsIHNwcml0ZXNQYWludGVyMl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygodGltZSwgZGVsYXkpID0+IHtcXG5cXHRcXHRcXHRpbnRlcnZhbC51cGRhdGUodGltZSwgZGVsYXkpO1xcblxcdFxcdFxcdGZvciAoY29uc3Qgc3ByaXRlIG9mIHNwcml0ZXMpIHtcXG5cXHRcXHRcXHRcXHRzcHJpdGUuYW5nbGUgPSB0Z2RDYWxjRGVnVG9SYWQoMzAgKiBNYXRoLnNpbih0aW1lKSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdGNvbnN0IHQgPSB0Z2RDYWxjTW9kdWxvKHRpbWUgKiAwLjA1LCAwLCAxKTtcXG5cXHRcXHRcXHRjb25zdCB6ID0gdGdkQ2FsY01peCgwLCAtMTAwLCB0KTtcXG5cXHRcXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKDAsIDAsIHopO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHsgc3ByaXRlczogU3ByaXRlc1VSTCB9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0Y29udHJvbGxlcj17e1xcblxcdFxcdFxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRcXHRcXHRpbmVydGlhWm9vbTogMTAwMCxcXG5cXHRcXHRcXHRcXHRnZW86IHtcXG5cXHRcXHRcXHRcXHRcXHRtaW5MYXQ6IHRnZENhbGNEZWdUb1JhZCgtMzApLFxcblxcdFxcdFxcdFxcdFxcdG1pbkxuZzogdGdkQ2FsY0RlZ1RvUmFkKC0zMCksXFxuXFx0XFx0XFx0XFx0XFx0bWF4TGF0OiB0Z2RDYWxjRGVnVG9SYWQoMzApLFxcblxcdFxcdFxcdFxcdFxcdG1heExuZzogdGdkQ2FsY0RlZ1RvUmFkKDMwKSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dGdkQ2FsY0RlZ1RvUmFkLFxuXHR0Z2RDYWxjTWl4LFxuXHR0Z2RDYWxjTW9kdWxvLFxuXHR0Z2RDYWxjUmFuZG9tLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJTcHJpdGVzLFxuXHR0eXBlIFRnZFBhaW50ZXJTcHJpdGVzQXRsYXMsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0dHlwZSBUZ2RTcHJpdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0VGdkVGltZUludGVydmFsLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmltcG9ydCBTcHJpdGVzVVJMIGZyb20gXCIuL3Nwcml0ZXMud2VicFwiO1xuXG4vLyAjYmVnaW5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuXHRcdHBhcmFtczoge1xuXHRcdFx0bWFnRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHRcdG1pbkZpbHRlcjogXCJORUFSRVNUXCIsXG5cdFx0XHR3cmFwUjogXCJDTEFNUF9UT19FREdFXCIsXG5cdFx0XHR3cmFwUzogXCJDTEFNUF9UT19FREdFXCIsXG5cdFx0XHR3cmFwVDogXCJDTEFNUF9UT19FREdFXCIsXG5cdFx0fSxcblx0XHRsb2FkOiBhc3NldHMuaW1hZ2Uuc3ByaXRlcyxcblx0fSk7XG5cdGNvbnN0IGNlbGwgPSAoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKSA9PiAoe1xuXHRcdHg6IGNvbCAvIDgsXG5cdFx0eTogcm93IC8gMTAsXG5cdFx0d2lkdGg6IDEgLyA4LFxuXHRcdGhlaWdodDogMSAvIDEwLFxuXHR9KTtcblx0Y29uc3QgYXRsYXM6IFRnZFBhaW50ZXJTcHJpdGVzQXRsYXMgPSBbXTtcblx0Zm9yIChsZXQgcm93ID0gMDsgcm93IDwgMTA7IHJvdysrKSB7XG5cdFx0Zm9yIChsZXQgY29sID0gMDsgY29sIDwgODsgY29sKyspIHtcblx0XHRcdGF0bGFzLnB1c2goY2VsbChjb2wsIHJvdykpO1xuXHRcdH1cblx0fVxuXHRjb25zdCBzcHJpdGVzUGFpbnRlcjEgPSBuZXcgVGdkUGFpbnRlclNwcml0ZXMoY29udGV4dCwge1xuXHRcdHRleHR1cmUsXG5cdFx0YXRsYXMsXG5cdFx0YXRsYXNVbml0OiA1LFxuXHR9KTtcblx0Y29uc3Qgc3ByaXRlc1BhaW50ZXIyID0gbmV3IFRnZFBhaW50ZXJTcHJpdGVzKGNvbnRleHQsIHtcblx0XHR0ZXh0dXJlLFxuXHRcdGF0bGFzLFxuXHRcdGF0bGFzVW5pdDogNSxcblx0fSk7XG5cdGNvbnN0IHNwcml0ZXM6IFRnZFNwcml0ZVtdID0gW107XG5cdGZvciAobGV0IHggPSAtNzsgeCA8IDg7IHgrKykge1xuXHRcdGZvciAobGV0IHkgPSAtMzsgeSA8IDQ7IHkgKz0gMikge1xuXHRcdFx0Zm9yIChsZXQgeiA9IDA7IHogPCAxOyB6ICs9IDAuMSkge1xuXHRcdFx0XHRjb25zdCBzcHJpdGUxID0gc3ByaXRlc1BhaW50ZXIxLmFkZCh7fSk7XG5cdFx0XHRcdHNwcml0ZTEueCA9IHg7XG5cdFx0XHRcdHNwcml0ZTEueSA9IHk7XG5cdFx0XHRcdHNwcml0ZTEueiA9IC16ICogMTAwO1xuXHRcdFx0XHRpZiAodGdkQ2FsY1JhbmRvbSgpIDwgMC41KSBzcHJpdGUxLnNjYWxlWCA9IC0xO1xuXHRcdFx0XHRzcHJpdGUxLmluZGV4ID0gTWF0aC5mbG9vcih0Z2RDYWxjUmFuZG9tKDAsIDQwKSk7XG5cdFx0XHRcdHNwcml0ZXMucHVzaChzcHJpdGUxKTtcblx0XHRcdFx0Y29uc3Qgc3ByaXRlMiA9IHNwcml0ZXNQYWludGVyMi5hZGQoe30pO1xuXHRcdFx0XHRzcHJpdGUyLnggPSB4O1xuXHRcdFx0XHRzcHJpdGUyLnkgPSB5O1xuXHRcdFx0XHRzcHJpdGUyLnogPSAteiAqIDEwMCAtIDEwMDtcblx0XHRcdFx0aWYgKHRnZENhbGNSYW5kb20oKSA8IDAuNSkgc3ByaXRlMi5zY2FsZVggPSAtMTtcblx0XHRcdFx0c3ByaXRlMi5pbmRleCA9IE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCA3MikpO1xuXHRcdFx0XHRzcHJpdGVzLnB1c2goc3ByaXRlMik7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGNvbnN0IFNURVBTOiBudW1iZXJbXSA9IFtcblx0XHQzLCAyLCAxLCAwLCA3LCA2LCA1LCA0LCA5LCAxMCwgMTEsIDgsIDExLCAxMiwgMTAsIDE1LFxuXHRdO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcblx0XHRTVEVQUy5wdXNoKFNURVBTW2ldICsgMTYpO1xuXHR9XG5cdFNURVBTLnB1c2goMzIsIDM0LCAzNSwgMzYsIDMzLCAzNywgMzksIDM4KTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzMjsgaSsrKSB7XG5cdFx0U1RFUFMucHVzaChTVEVQU1tpXSArIDQwKTtcblx0fVxuXHRjb25zdCBpbnRlcnZhbCA9IG5ldyBUZ2RUaW1lSW50ZXJ2YWwoe1xuXHRcdGludGVydmFsSW5TZWNvbmRzOiAwLjIsXG5cdFx0YWN0aW9uKHRpbWU6IG51bWJlcikge1xuXHRcdFx0Zm9yIChjb25zdCBzcHJpdGUgb2Ygc3ByaXRlcykge1xuXHRcdFx0XHRjb25zdCBuZXh0U3RlcCA9IFNURVBTW3Nwcml0ZS5pbmRleF07XG5cdFx0XHRcdGlmICh0eXBlb2YgbmV4dFN0ZXAgPT09IFwibnVtYmVyXCIpIHtcblx0XHRcdFx0XHRzcHJpdGUuaW5kZXggPSBuZXh0U3RlcDtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0sXG5cdH0pO1xuXHRjb250ZXh0LmFkZChcblx0XHRjbGVhcixcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRjaGlsZHJlbjogW3Nwcml0ZXNQYWludGVyMSwgc3ByaXRlc1BhaW50ZXIyXSxcblx0XHR9KSxcblx0XHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWxheSkgPT4ge1xuXHRcdFx0aW50ZXJ2YWwudXBkYXRlKHRpbWUsIGRlbGF5KTtcblx0XHRcdGZvciAoY29uc3Qgc3ByaXRlIG9mIHNwcml0ZXMpIHtcblx0XHRcdFx0c3ByaXRlLmFuZ2xlID0gdGdkQ2FsY0RlZ1RvUmFkKDMwICogTWF0aC5zaW4odGltZSkpO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgdCA9IHRnZENhbGNNb2R1bG8odGltZSAqIDAuMDUsIDAsIDEpO1xuXHRcdFx0Y29uc3QgeiA9IHRnZENhbGNNaXgoMCwgLTEwMCwgdCk7XG5cdFx0XHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKDAsIDAsIHopO1xuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBsYXkoKTtcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRpbWFnZTogeyBzcHJpdGVzOiBTcHJpdGVzVVJMIH0sXG5cdFx0XHR9fVxuXHRcdFx0Y29udHJvbGxlcj17e1xuXHRcdFx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0XHRcdGluZXJ0aWFab29tOiAxMDAwLFxuXHRcdFx0XHRnZW86IHtcblx0XHRcdFx0XHRtaW5MYXQ6IHRnZENhbGNEZWdUb1JhZCgtMzApLFxuXHRcdFx0XHRcdG1pbkxuZzogdGdkQ2FsY0RlZ1RvUmFkKC0zMCksXG5cdFx0XHRcdFx0bWF4TGF0OiB0Z2RDYWxjRGVnVG9SYWQoMzApLFxuXHRcdFx0XHRcdG1heExuZzogdGdkQ2FsY0RlZ1RvUmFkKDMwKSxcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJ0Z2RDYWxjUmFuZG9tIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckxvZ2ljIiwiVGdkUGFpbnRlclNwcml0ZXNIdWUiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJ3ZWJnbFByZXNldEJsZW5kIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJCcmlja3NVUkwiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImNsZWFyIiwidGV4dHVyZSIsImNlbGwiLCJjb2wiLCJyb3ciLCJhdGxhcyIsInNwcml0ZXNQYWludGVyIiwiYnJpY2tzIiwiTWFwIiwiY2xpY2siLCJ4IiwieSIsImFzcGVjdFJhdGlvIiwiTWF0aCIsImtleSIsImN1cnJlbnRCcmljayIsImNvbnNvbGUiLCJicmljayIsImxvb3AiLCJldnQiLCJEZW1vIiwiRGVtb0NvZGUiLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwidGdkQ2FsY0RlZ1RvUmFkIiwidGdkQ2FsY01peCIsInRnZENhbGNNb2R1bG8iLCJUZ2RQYWludGVyU3ByaXRlcyIsIlRnZFRpbWVJbnRlcnZhbCIsIlNwcml0ZXNVUkwiLCJzcHJpdGVzUGFpbnRlcjEiLCJzcHJpdGVzUGFpbnRlcjIiLCJzcHJpdGVzIiwieiIsInNwcml0ZTEiLCJzcHJpdGUyIiwiU1RFUFMiLCJpIiwiaTEiLCJpbnRlcnZhbCIsImFjdGlvbiIsInRpbWUiLCJfaXRlcmF0b3JFcnJvciIsInNwcml0ZSIsIm5leHRTdGVwIiwiZGVsYXkiLCJ0IiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJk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