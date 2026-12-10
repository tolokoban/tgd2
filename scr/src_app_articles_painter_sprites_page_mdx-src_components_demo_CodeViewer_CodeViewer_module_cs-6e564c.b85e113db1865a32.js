"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_sprites_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-6e564c"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zcHJpdGVzX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy02ZTU2NGMuYjg1ZTExM2RiMTg2NWEzMi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zcHJpdGVzL18vYnJpY2tzLmRlbW8vYnJpY2tzLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3Nwcml0ZXMvXy9icmlja3MuZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc3ByaXRlcy9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc3ByaXRlcy9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3Nwcml0ZXMvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG5cdHRnZENhbGNSYW5kb20sXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTG9naWMsXG5cdFRnZFBhaW50ZXJTcHJpdGVzLFxuXHR0eXBlIFRnZFBhaW50ZXJTcHJpdGVzQXRsYXMsXG5cdFRnZFBhaW50ZXJTcHJpdGVzSHVlLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdHR5cGUgVGdkU3ByaXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHdlYmdsUHJlc2V0QmxlbmQsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IEJyaWNrc1VSTCBmcm9tIFwiLi9icmlja3Mud2VicFwiO1xuXG4vLyAjYmVnaW5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuXHRcdGxvYWQ6IGFzc2V0cy5pbWFnZS5zcHJpdGVzLFxuXHR9KTtcblx0Y29uc3QgY2VsbCA9IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpID0+ICh7XG5cdFx0eDogY29sIC8gMixcblx0XHR5OiByb3cgLyA0LFxuXHRcdHdpZHRoOiAxIC8gMixcblx0XHRoZWlnaHQ6IDEgLyA0LFxuXHR9KTtcblx0Y29uc3QgYXRsYXM6IFRnZFBhaW50ZXJTcHJpdGVzQXRsYXMgPSBbXTtcblx0Zm9yIChsZXQgY29sID0gMDsgY29sIDwgMjsgY29sKyspIHtcblx0XHRmb3IgKGxldCByb3cgPSAwOyByb3cgPCAzOyByb3crKykge1xuXHRcdFx0YXRsYXMucHVzaChjZWxsKGNvbCwgcm93KSk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHNwcml0ZXNQYWludGVyID0gbmV3IFRnZFBhaW50ZXJTcHJpdGVzSHVlKGNvbnRleHQsIHtcblx0XHR0ZXh0dXJlLFxuXHRcdGF0bGFzLFxuXHRcdGF0bGFzVW5pdDogMixcblx0fSk7XG5cdGNvbnN0IGJyaWNrcyA9IG5ldyBNYXA8c3RyaW5nLCBUZ2RTcHJpdGU+KCk7XG5cdGNvbnN0IGNsaWNrID0gKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB7XG5cdFx0Y29uc3QgeyBhc3BlY3RSYXRpbyB9ID0gY29udGV4dDtcblx0XHR4ICo9IGFzcGVjdFJhdGlvID4gMSA/IGFzcGVjdFJhdGlvIDogMTtcblx0XHRpZiAoeCA8IC0xIHx8IHggPiAxKSByZXR1cm47XG5cblx0XHR5ICo9IGFzcGVjdFJhdGlvID4gMSA/IDEgOiBhc3BlY3RSYXRpbztcblx0XHRpZiAoeSA8IC0xIHx8IHkgPiAxKSByZXR1cm47XG5cblx0XHR4ID0gTWF0aC5mbG9vcih4ICogMikgKiAyICsgMTtcblx0XHR5ID0gTWF0aC5mbG9vcih5ICogNCkgKyAwLjU7XG5cdFx0Y29uc3Qga2V5ID0gYCR7eH0vJHt5fWA7XG5cdFx0Y29uc3QgY3VycmVudEJyaWNrID0gYnJpY2tzLmdldChrZXkpO1xuXHRcdGlmIChjdXJyZW50QnJpY2spIHtcblx0XHRcdGlmIChjdXJyZW50QnJpY2suaW5kZXggPCA0KSBjdXJyZW50QnJpY2suaW5kZXgrKztcblx0XHRcdGVsc2Uge1xuXHRcdFx0XHRjb25zb2xlLmxvZyhcIkRlbGV0ZTpcIiwgY3VycmVudEJyaWNrKTtcblx0XHRcdFx0c3ByaXRlc1BhaW50ZXIucmVtb3ZlKGN1cnJlbnRCcmljayk7XG5cdFx0XHRcdGJyaWNrcy5kZWxldGUoa2V5KTtcblx0XHRcdH1cblx0XHR9IGVsc2Uge1xuXHRcdFx0Y29uc3QgYnJpY2sgPSBzcHJpdGVzUGFpbnRlci5hZGQoe1xuXHRcdFx0XHR4LFxuXHRcdFx0XHR5LFxuXHRcdFx0XHRodWU6IE1hdGgucmFuZG9tKCkgKiAwLjgsXG5cdFx0XHR9KTtcblx0XHRcdGJyaWNrcy5zZXQoa2V5LCBicmljayk7XG5cdFx0fVxuXHRcdGNvbnRleHQucGFpbnQoKTtcblx0fTtcblx0Zm9yIChsZXQgbG9vcCA9IDA7IGxvb3AgPCAxMDsgbG9vcCsrKSB7XG5cdFx0Y2xpY2sodGdkQ2FsY1JhbmRvbSgtMSwgKzEpLCB0Z2RDYWxjUmFuZG9tKC0xLCArMSkpO1xuXHR9XG5cdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4gY2xpY2soZXZ0LngsIGV2dC55KSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdGNsZWFyLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGJsZW5kOiB3ZWJnbFByZXNldEJsZW5kLmFscGhhLFxuXHRcdFx0Y2hpbGRyZW46IFtzcHJpdGVzUGFpbnRlcl0sXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygoKSA9PiB7XG5cdFx0XHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDgsIDgpO1xuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBhaW50KCk7XG59XG4vLyAjZW5kXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0aW1hZ2U6IHsgc3ByaXRlczogQnJpY2tzVVJMIH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9icmlja3MuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRsb2FkOiBhc3NldHMuaW1hZ2Uuc3ByaXRlcyxcXG5cXHR9KTtcXG5cXHRjb25zdCBjZWxsID0gKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikgPT4gKHtcXG5cXHRcXHR4OiBjb2wgLyAyLFxcblxcdFxcdHk6IHJvdyAvIDQsXFxuXFx0XFx0d2lkdGg6IDEgLyAyLFxcblxcdFxcdGhlaWdodDogMSAvIDQsXFxuXFx0fSk7XFxuXFx0Y29uc3QgYXRsYXM6IFRnZFBhaW50ZXJTcHJpdGVzQXRsYXMgPSBbXTtcXG5cXHRmb3IgKGxldCBjb2wgPSAwOyBjb2wgPCAyOyBjb2wrKykge1xcblxcdFxcdGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IDM7IHJvdysrKSB7XFxuXFx0XFx0XFx0YXRsYXMucHVzaChjZWxsKGNvbCwgcm93KSk7XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb25zdCBzcHJpdGVzUGFpbnRlciA9IG5ldyBUZ2RQYWludGVyU3ByaXRlc0h1ZShjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRhdGxhcyxcXG5cXHRcXHRhdGxhc1VuaXQ6IDIsXFxuXFx0fSk7XFxuXFx0Y29uc3QgYnJpY2tzID0gbmV3IE1hcDxzdHJpbmcsIFRnZFNwcml0ZT4oKTtcXG5cXHRjb25zdCBjbGljayA9ICh4OiBudW1iZXIsIHk6IG51bWJlcikgPT4ge1xcblxcdFxcdGNvbnN0IHsgYXNwZWN0UmF0aW8gfSA9IGNvbnRleHQ7XFxuXFx0XFx0eCAqPSBhc3BlY3RSYXRpbyA+IDEgPyBhc3BlY3RSYXRpbyA6IDE7XFxuXFx0XFx0aWYgKHggPCAtMSB8fCB4ID4gMSkgcmV0dXJuO1xcblxcblxcdFxcdHkgKj0gYXNwZWN0UmF0aW8gPiAxID8gMSA6IGFzcGVjdFJhdGlvO1xcblxcdFxcdGlmICh5IDwgLTEgfHwgeSA+IDEpIHJldHVybjtcXG5cXG5cXHRcXHR4ID0gTWF0aC5mbG9vcih4ICogMikgKiAyICsgMTtcXG5cXHRcXHR5ID0gTWF0aC5mbG9vcih5ICogNCkgKyAwLjU7XFxuXFx0XFx0Y29uc3Qga2V5ID0gYCR7eH0vJHt5fWA7XFxuXFx0XFx0Y29uc3QgY3VycmVudEJyaWNrID0gYnJpY2tzLmdldChrZXkpO1xcblxcdFxcdGlmIChjdXJyZW50QnJpY2spIHtcXG5cXHRcXHRcXHRpZiAoY3VycmVudEJyaWNrLmluZGV4IDwgNCkgY3VycmVudEJyaWNrLmluZGV4Kys7XFxuXFx0XFx0XFx0ZWxzZSB7XFxuXFx0XFx0XFx0XFx0Y29uc29sZS5sb2coXFxcIkRlbGV0ZTpcXFwiLCBjdXJyZW50QnJpY2spO1xcblxcdFxcdFxcdFxcdHNwcml0ZXNQYWludGVyLnJlbW92ZShjdXJyZW50QnJpY2spO1xcblxcdFxcdFxcdFxcdGJyaWNrcy5kZWxldGUoa2V5KTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0fSBlbHNlIHtcXG5cXHRcXHRcXHRjb25zdCBicmljayA9IHNwcml0ZXNQYWludGVyLmFkZCh7XFxuXFx0XFx0XFx0XFx0eCxcXG5cXHRcXHRcXHRcXHR5LFxcblxcdFxcdFxcdFxcdGh1ZTogTWF0aC5yYW5kb20oKSAqIDAuOCxcXG5cXHRcXHRcXHR9KTtcXG5cXHRcXHRcXHRicmlja3Muc2V0KGtleSwgYnJpY2spO1xcblxcdFxcdH1cXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fTtcXG5cXHRmb3IgKGxldCBsb29wID0gMDsgbG9vcCA8IDEwOyBsb29wKyspIHtcXG5cXHRcXHRjbGljayh0Z2RDYWxjUmFuZG9tKC0xLCArMSksIHRnZENhbGNSYW5kb20oLTEsICsxKSk7XFxuXFx0fVxcblxcdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4gY2xpY2soZXZ0LngsIGV2dC55KSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRibGVuZDogd2ViZ2xQcmVzZXRCbGVuZC5hbHBoYSxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW3Nwcml0ZXNQYWludGVyXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCgpID0+IHtcXG5cXHRcXHRcXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDgsIDgpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dGdkQ2FsY1JhbmRvbSxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJMb2dpYyxcXG5cXHRUZ2RQYWludGVyU3ByaXRlcyxcXG5cXHR0eXBlIFRnZFBhaW50ZXJTcHJpdGVzQXRsYXMsXFxuXFx0VGdkUGFpbnRlclNwcml0ZXNIdWUsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdHR5cGUgVGdkU3ByaXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHR3ZWJnbFByZXNldEJsZW5kLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmltcG9ydCBCcmlja3NVUkwgZnJvbSBcXFwiLi9icmlja3Mud2VicFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0bG9hZDogYXNzZXRzLmltYWdlLnNwcml0ZXMsXFxuXFx0fSk7XFxuXFx0Y29uc3QgY2VsbCA9IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpID0+ICh7XFxuXFx0XFx0eDogY29sIC8gMixcXG5cXHRcXHR5OiByb3cgLyA0LFxcblxcdFxcdHdpZHRoOiAxIC8gMixcXG5cXHRcXHRoZWlnaHQ6IDEgLyA0LFxcblxcdH0pO1xcblxcdGNvbnN0IGF0bGFzOiBUZ2RQYWludGVyU3ByaXRlc0F0bGFzID0gW107XFxuXFx0Zm9yIChsZXQgY29sID0gMDsgY29sIDwgMjsgY29sKyspIHtcXG5cXHRcXHRmb3IgKGxldCByb3cgPSAwOyByb3cgPCAzOyByb3crKykge1xcblxcdFxcdFxcdGF0bGFzLnB1c2goY2VsbChjb2wsIHJvdykpO1xcblxcdFxcdH1cXG5cXHR9XFxuXFx0Y29uc3Qgc3ByaXRlc1BhaW50ZXIgPSBuZXcgVGdkUGFpbnRlclNwcml0ZXNIdWUoY29udGV4dCwge1xcblxcdFxcdHRleHR1cmUsXFxuXFx0XFx0YXRsYXMsXFxuXFx0XFx0YXRsYXNVbml0OiAyLFxcblxcdH0pO1xcblxcdGNvbnN0IGJyaWNrcyA9IG5ldyBNYXA8c3RyaW5nLCBUZ2RTcHJpdGU+KCk7XFxuXFx0Y29uc3QgY2xpY2sgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHtcXG5cXHRcXHRjb25zdCB7IGFzcGVjdFJhdGlvIH0gPSBjb250ZXh0O1xcblxcdFxcdHggKj0gYXNwZWN0UmF0aW8gPiAxID8gYXNwZWN0UmF0aW8gOiAxO1xcblxcdFxcdGlmICh4IDwgLTEgfHwgeCA+IDEpIHJldHVybjtcXG5cXG5cXHRcXHR5ICo9IGFzcGVjdFJhdGlvID4gMSA/IDEgOiBhc3BlY3RSYXRpbztcXG5cXHRcXHRpZiAoeSA8IC0xIHx8IHkgPiAxKSByZXR1cm47XFxuXFxuXFx0XFx0eCA9IE1hdGguZmxvb3IoeCAqIDIpICogMiArIDE7XFxuXFx0XFx0eSA9IE1hdGguZmxvb3IoeSAqIDQpICsgMC41O1xcblxcdFxcdGNvbnN0IGtleSA9IGAke3h9LyR7eX1gO1xcblxcdFxcdGNvbnN0IGN1cnJlbnRCcmljayA9IGJyaWNrcy5nZXQoa2V5KTtcXG5cXHRcXHRpZiAoY3VycmVudEJyaWNrKSB7XFxuXFx0XFx0XFx0aWYgKGN1cnJlbnRCcmljay5pbmRleCA8IDQpIGN1cnJlbnRCcmljay5pbmRleCsrO1xcblxcdFxcdFxcdGVsc2Uge1xcblxcdFxcdFxcdFxcdGNvbnNvbGUubG9nKFxcXCJEZWxldGU6XFxcIiwgY3VycmVudEJyaWNrKTtcXG5cXHRcXHRcXHRcXHRzcHJpdGVzUGFpbnRlci5yZW1vdmUoY3VycmVudEJyaWNrKTtcXG5cXHRcXHRcXHRcXHRicmlja3MuZGVsZXRlKGtleSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0gZWxzZSB7XFxuXFx0XFx0XFx0Y29uc3QgYnJpY2sgPSBzcHJpdGVzUGFpbnRlci5hZGQoe1xcblxcdFxcdFxcdFxcdHgsXFxuXFx0XFx0XFx0XFx0eSxcXG5cXHRcXHRcXHRcXHRodWU6IE1hdGgucmFuZG9tKCkgKiAwLjgsXFxuXFx0XFx0XFx0fSk7XFxuXFx0XFx0XFx0YnJpY2tzLnNldChrZXksIGJyaWNrKTtcXG5cXHRcXHR9XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH07XFxuXFx0Zm9yIChsZXQgbG9vcCA9IDA7IGxvb3AgPCAxMDsgbG9vcCsrKSB7XFxuXFx0XFx0Y2xpY2sodGdkQ2FsY1JhbmRvbSgtMSwgKzEpLCB0Z2RDYWxjUmFuZG9tKC0xLCArMSkpO1xcblxcdH1cXG5cXHRjb250ZXh0LmlucHV0cy5wb2ludGVyLmV2ZW50VGFwLmFkZExpc3RlbmVyKChldnQpID0+IGNsaWNrKGV2dC54LCBldnQueSkpO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0YmxlbmQ6IHdlYmdsUHJlc2V0QmxlbmQuYWxwaGEsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtzcHJpdGVzUGFpbnRlcl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygoKSA9PiB7XFxuXFx0XFx0XFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg4LCA4KTtcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRpbWFnZTogeyBzcHJpdGVzOiBCcmlja3NVUkwgfSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRwYXJhbXM6IHtcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHRtaW5GaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHR3cmFwUjogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcblxcdFxcdFxcdHdyYXBTOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0XFx0d3JhcFQ6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHR9LFxcblxcdFxcdGxvYWQ6IGFzc2V0cy5pbWFnZS5zcHJpdGVzLFxcblxcdH0pO1xcblxcdGNvbnN0IGNlbGwgPSAoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKSA9PiAoe1xcblxcdFxcdHg6IGNvbCAvIDgsXFxuXFx0XFx0eTogcm93IC8gMTAsXFxuXFx0XFx0d2lkdGg6IDEgLyA4LFxcblxcdFxcdGhlaWdodDogMSAvIDEwLFxcblxcdH0pO1xcblxcdGNvbnN0IGF0bGFzOiBUZ2RQYWludGVyU3ByaXRlc0F0bGFzID0gW107XFxuXFx0Zm9yIChsZXQgcm93ID0gMDsgcm93IDwgMTA7IHJvdysrKSB7XFxuXFx0XFx0Zm9yIChsZXQgY29sID0gMDsgY29sIDwgODsgY29sKyspIHtcXG5cXHRcXHRcXHRhdGxhcy5wdXNoKGNlbGwoY29sLCByb3cpKTtcXG5cXHRcXHR9XFxuXFx0fVxcblxcdGNvbnN0IHNwcml0ZXNQYWludGVyMSA9IG5ldyBUZ2RQYWludGVyU3ByaXRlcyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRhdGxhcyxcXG5cXHRcXHRhdGxhc1VuaXQ6IDUsXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3ByaXRlc1BhaW50ZXIyID0gbmV3IFRnZFBhaW50ZXJTcHJpdGVzKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlLFxcblxcdFxcdGF0bGFzLFxcblxcdFxcdGF0bGFzVW5pdDogNSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzcHJpdGVzOiBUZ2RTcHJpdGVbXSA9IFtdO1xcblxcdGZvciAobGV0IHggPSAtNzsgeCA8IDg7IHgrKykge1xcblxcdFxcdGZvciAobGV0IHkgPSAtMzsgeSA8IDQ7IHkgKz0gMikge1xcblxcdFxcdFxcdGZvciAobGV0IHogPSAwOyB6IDwgMTsgeiArPSAwLjEpIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBzcHJpdGUxID0gc3ByaXRlc1BhaW50ZXIxLmFkZCh7fSk7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMS54ID0geDtcXG5cXHRcXHRcXHRcXHRzcHJpdGUxLnkgPSB5O1xcblxcdFxcdFxcdFxcdHNwcml0ZTEueiA9IC16ICogMTAwO1xcblxcdFxcdFxcdFxcdGlmICh0Z2RDYWxjUmFuZG9tKCkgPCAwLjUpIHNwcml0ZTEuc2NhbGVYID0gLTE7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMS5pbmRleCA9IE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCA0MCkpO1xcblxcdFxcdFxcdFxcdHNwcml0ZXMucHVzaChzcHJpdGUxKTtcXG5cXHRcXHRcXHRcXHRjb25zdCBzcHJpdGUyID0gc3ByaXRlc1BhaW50ZXIyLmFkZCh7fSk7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMi54ID0geDtcXG5cXHRcXHRcXHRcXHRzcHJpdGUyLnkgPSB5O1xcblxcdFxcdFxcdFxcdHNwcml0ZTIueiA9IC16ICogMTAwIC0gMTAwO1xcblxcdFxcdFxcdFxcdGlmICh0Z2RDYWxjUmFuZG9tKCkgPCAwLjUpIHNwcml0ZTIuc2NhbGVYID0gLTE7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMi5pbmRleCA9IE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCA3MikpO1xcblxcdFxcdFxcdFxcdHNwcml0ZXMucHVzaChzcHJpdGUyKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb25zdCBTVEVQUzogbnVtYmVyW10gPSBbXFxuXFx0XFx0MywgMiwgMSwgMCwgNywgNiwgNSwgNCwgOSwgMTAsIDExLCA4LCAxMSwgMTIsIDEwLCAxNSxcXG5cXHRdO1xcblxcdGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xcblxcdFxcdFNURVBTLnB1c2goU1RFUFNbaV0gKyAxNik7XFxuXFx0fVxcblxcdFNURVBTLnB1c2goMzIsIDM0LCAzNSwgMzYsIDMzLCAzNywgMzksIDM4KTtcXG5cXHRmb3IgKGxldCBpID0gMDsgaSA8IDMyOyBpKyspIHtcXG5cXHRcXHRTVEVQUy5wdXNoKFNURVBTW2ldICsgNDApO1xcblxcdH1cXG5cXHRjb25zdCBpbnRlcnZhbCA9IG5ldyBUZ2RUaW1lSW50ZXJ2YWwoe1xcblxcdFxcdGludGVydmFsSW5TZWNvbmRzOiAwLjIsXFxuXFx0XFx0YWN0aW9uKHRpbWU6IG51bWJlcikge1xcblxcdFxcdFxcdGZvciAoY29uc3Qgc3ByaXRlIG9mIHNwcml0ZXMpIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBuZXh0U3RlcCA9IFNURVBTW3Nwcml0ZS5pbmRleF07XFxuXFx0XFx0XFx0XFx0aWYgKHR5cGVvZiBuZXh0U3RlcCA9PT0gXFxcIm51bWJlclxcXCIpIHtcXG5cXHRcXHRcXHRcXHRcXHRzcHJpdGUuaW5kZXggPSBuZXh0U3RlcDtcXG5cXHRcXHRcXHRcXHR9XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW3Nwcml0ZXNQYWludGVyMSwgc3ByaXRlc1BhaW50ZXIyXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWxheSkgPT4ge1xcblxcdFxcdFxcdGludGVydmFsLnVwZGF0ZSh0aW1lLCBkZWxheSk7XFxuXFx0XFx0XFx0Zm9yIChjb25zdCBzcHJpdGUgb2Ygc3ByaXRlcykge1xcblxcdFxcdFxcdFxcdHNwcml0ZS5hbmdsZSA9IHRnZENhbGNEZWdUb1JhZCgzMCAqIE1hdGguc2luKHRpbWUpKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0Y29uc3QgdCA9IHRnZENhbGNNb2R1bG8odGltZSAqIDAuMDUsIDAsIDEpO1xcblxcdFxcdFxcdGNvbnN0IHogPSB0Z2RDYWxjTWl4KDAsIC0xMDAsIHQpO1xcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oMCwgMCwgeik7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHRnZENhbGNEZWdUb1JhZCxcXG5cXHR0Z2RDYWxjTWl4LFxcblxcdHRnZENhbGNNb2R1bG8sXFxuXFx0dGdkQ2FsY1JhbmRvbSxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTG9naWMsXFxuXFx0VGdkUGFpbnRlclNwcml0ZXMsXFxuXFx0dHlwZSBUZ2RQYWludGVyU3ByaXRlc0F0bGFzLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHR0eXBlIFRnZFNwcml0ZSxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0VGdkVGltZUludGVydmFsLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmltcG9ydCBTcHJpdGVzVVJMIGZyb20gXFxcIi4vc3ByaXRlcy53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAuMywgMC4zLCAwLjMsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRwYXJhbXM6IHtcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHRtaW5GaWx0ZXI6IFxcXCJORUFSRVNUXFxcIixcXG5cXHRcXHRcXHR3cmFwUjogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcblxcdFxcdFxcdHdyYXBTOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0XFx0d3JhcFQ6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHR9LFxcblxcdFxcdGxvYWQ6IGFzc2V0cy5pbWFnZS5zcHJpdGVzLFxcblxcdH0pO1xcblxcdGNvbnN0IGNlbGwgPSAoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKSA9PiAoe1xcblxcdFxcdHg6IGNvbCAvIDgsXFxuXFx0XFx0eTogcm93IC8gMTAsXFxuXFx0XFx0d2lkdGg6IDEgLyA4LFxcblxcdFxcdGhlaWdodDogMSAvIDEwLFxcblxcdH0pO1xcblxcdGNvbnN0IGF0bGFzOiBUZ2RQYWludGVyU3ByaXRlc0F0bGFzID0gW107XFxuXFx0Zm9yIChsZXQgcm93ID0gMDsgcm93IDwgMTA7IHJvdysrKSB7XFxuXFx0XFx0Zm9yIChsZXQgY29sID0gMDsgY29sIDwgODsgY29sKyspIHtcXG5cXHRcXHRcXHRhdGxhcy5wdXNoKGNlbGwoY29sLCByb3cpKTtcXG5cXHRcXHR9XFxuXFx0fVxcblxcdGNvbnN0IHNwcml0ZXNQYWludGVyMSA9IG5ldyBUZ2RQYWludGVyU3ByaXRlcyhjb250ZXh0LCB7XFxuXFx0XFx0dGV4dHVyZSxcXG5cXHRcXHRhdGxhcyxcXG5cXHRcXHRhdGxhc1VuaXQ6IDUsXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3ByaXRlc1BhaW50ZXIyID0gbmV3IFRnZFBhaW50ZXJTcHJpdGVzKGNvbnRleHQsIHtcXG5cXHRcXHR0ZXh0dXJlLFxcblxcdFxcdGF0bGFzLFxcblxcdFxcdGF0bGFzVW5pdDogNSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzcHJpdGVzOiBUZ2RTcHJpdGVbXSA9IFtdO1xcblxcdGZvciAobGV0IHggPSAtNzsgeCA8IDg7IHgrKykge1xcblxcdFxcdGZvciAobGV0IHkgPSAtMzsgeSA8IDQ7IHkgKz0gMikge1xcblxcdFxcdFxcdGZvciAobGV0IHogPSAwOyB6IDwgMTsgeiArPSAwLjEpIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBzcHJpdGUxID0gc3ByaXRlc1BhaW50ZXIxLmFkZCh7fSk7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMS54ID0geDtcXG5cXHRcXHRcXHRcXHRzcHJpdGUxLnkgPSB5O1xcblxcdFxcdFxcdFxcdHNwcml0ZTEueiA9IC16ICogMTAwO1xcblxcdFxcdFxcdFxcdGlmICh0Z2RDYWxjUmFuZG9tKCkgPCAwLjUpIHNwcml0ZTEuc2NhbGVYID0gLTE7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMS5pbmRleCA9IE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCA0MCkpO1xcblxcdFxcdFxcdFxcdHNwcml0ZXMucHVzaChzcHJpdGUxKTtcXG5cXHRcXHRcXHRcXHRjb25zdCBzcHJpdGUyID0gc3ByaXRlc1BhaW50ZXIyLmFkZCh7fSk7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMi54ID0geDtcXG5cXHRcXHRcXHRcXHRzcHJpdGUyLnkgPSB5O1xcblxcdFxcdFxcdFxcdHNwcml0ZTIueiA9IC16ICogMTAwIC0gMTAwO1xcblxcdFxcdFxcdFxcdGlmICh0Z2RDYWxjUmFuZG9tKCkgPCAwLjUpIHNwcml0ZTIuc2NhbGVYID0gLTE7XFxuXFx0XFx0XFx0XFx0c3ByaXRlMi5pbmRleCA9IE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCA3MikpO1xcblxcdFxcdFxcdFxcdHNwcml0ZXMucHVzaChzcHJpdGUyKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb25zdCBTVEVQUzogbnVtYmVyW10gPSBbXFxuXFx0XFx0MywgMiwgMSwgMCwgNywgNiwgNSwgNCwgOSwgMTAsIDExLCA4LCAxMSwgMTIsIDEwLCAxNSxcXG5cXHRdO1xcblxcdGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xcblxcdFxcdFNURVBTLnB1c2goU1RFUFNbaV0gKyAxNik7XFxuXFx0fVxcblxcdFNURVBTLnB1c2goMzIsIDM0LCAzNSwgMzYsIDMzLCAzNywgMzksIDM4KTtcXG5cXHRmb3IgKGxldCBpID0gMDsgaSA8IDMyOyBpKyspIHtcXG5cXHRcXHRTVEVQUy5wdXNoKFNURVBTW2ldICsgNDApO1xcblxcdH1cXG5cXHRjb25zdCBpbnRlcnZhbCA9IG5ldyBUZ2RUaW1lSW50ZXJ2YWwoe1xcblxcdFxcdGludGVydmFsSW5TZWNvbmRzOiAwLjIsXFxuXFx0XFx0YWN0aW9uKHRpbWU6IG51bWJlcikge1xcblxcdFxcdFxcdGZvciAoY29uc3Qgc3ByaXRlIG9mIHNwcml0ZXMpIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBuZXh0U3RlcCA9IFNURVBTW3Nwcml0ZS5pbmRleF07XFxuXFx0XFx0XFx0XFx0aWYgKHR5cGVvZiBuZXh0U3RlcCA9PT0gXFxcIm51bWJlclxcXCIpIHtcXG5cXHRcXHRcXHRcXHRcXHRzcHJpdGUuaW5kZXggPSBuZXh0U3RlcDtcXG5cXHRcXHRcXHRcXHR9XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0Y2xlYXIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW3Nwcml0ZXNQYWludGVyMSwgc3ByaXRlc1BhaW50ZXIyXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCh0aW1lLCBkZWxheSkgPT4ge1xcblxcdFxcdFxcdGludGVydmFsLnVwZGF0ZSh0aW1lLCBkZWxheSk7XFxuXFx0XFx0XFx0Zm9yIChjb25zdCBzcHJpdGUgb2Ygc3ByaXRlcykge1xcblxcdFxcdFxcdFxcdHNwcml0ZS5hbmdsZSA9IHRnZENhbGNEZWdUb1JhZCgzMCAqIE1hdGguc2luKHRpbWUpKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0Y29uc3QgdCA9IHRnZENhbGNNb2R1bG8odGltZSAqIDAuMDUsIDAsIDEpO1xcblxcdFxcdFxcdGNvbnN0IHogPSB0Z2RDYWxjTWl4KDAsIC0xMDAsIHQpO1xcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oMCwgMCwgeik7XFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRpbWFnZTogeyBzcHJpdGVzOiBTcHJpdGVzVVJMIH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdGluZXJ0aWFab29tOiAxMDAwLFxcblxcdFxcdFxcdFxcdGdlbzoge1xcblxcdFxcdFxcdFxcdFxcdG1pbkxhdDogdGdkQ2FsY0RlZ1RvUmFkKC0zMCksXFxuXFx0XFx0XFx0XFx0XFx0bWluTG5nOiB0Z2RDYWxjRGVnVG9SYWQoLTMwKSxcXG5cXHRcXHRcXHRcXHRcXHRtYXhMYXQ6IHRnZENhbGNEZWdUb1JhZCgzMCksXFxuXFx0XFx0XFx0XFx0XFx0bWF4TG5nOiB0Z2RDYWxjRGVnVG9SYWQoMzApLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0Z2RDYWxjRGVnVG9SYWQsXG5cdHRnZENhbGNNaXgsXG5cdHRnZENhbGNNb2R1bG8sXG5cdHRnZENhbGNSYW5kb20sXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJMb2dpYyxcblx0VGdkUGFpbnRlclNwcml0ZXMsXG5cdHR5cGUgVGdkUGFpbnRlclNwcml0ZXNBdGxhcyxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR0eXBlIFRnZFNwcml0ZSxcblx0VGdkVGV4dHVyZTJELFxuXHRUZ2RUaW1lSW50ZXJ2YWwsXG5cdHdlYmdsUHJlc2V0RGVwdGgsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IFNwcml0ZXNVUkwgZnJvbSBcIi4vc3ByaXRlcy53ZWJwXCI7XG5cbi8vICNiZWdpblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0cGFyYW1zOiB7XG5cdFx0XHRtYWdGaWx0ZXI6IFwiTkVBUkVTVFwiLFxuXHRcdFx0bWluRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHRcdHdyYXBSOiBcIkNMQU1QX1RPX0VER0VcIixcblx0XHRcdHdyYXBTOiBcIkNMQU1QX1RPX0VER0VcIixcblx0XHRcdHdyYXBUOiBcIkNMQU1QX1RPX0VER0VcIixcblx0XHR9LFxuXHRcdGxvYWQ6IGFzc2V0cy5pbWFnZS5zcHJpdGVzLFxuXHR9KTtcblx0Y29uc3QgY2VsbCA9IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpID0+ICh7XG5cdFx0eDogY29sIC8gOCxcblx0XHR5OiByb3cgLyAxMCxcblx0XHR3aWR0aDogMSAvIDgsXG5cdFx0aGVpZ2h0OiAxIC8gMTAsXG5cdH0pO1xuXHRjb25zdCBhdGxhczogVGdkUGFpbnRlclNwcml0ZXNBdGxhcyA9IFtdO1xuXHRmb3IgKGxldCByb3cgPSAwOyByb3cgPCAxMDsgcm93KyspIHtcblx0XHRmb3IgKGxldCBjb2wgPSAwOyBjb2wgPCA4OyBjb2wrKykge1xuXHRcdFx0YXRsYXMucHVzaChjZWxsKGNvbCwgcm93KSk7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IHNwcml0ZXNQYWludGVyMSA9IG5ldyBUZ2RQYWludGVyU3ByaXRlcyhjb250ZXh0LCB7XG5cdFx0dGV4dHVyZSxcblx0XHRhdGxhcyxcblx0XHRhdGxhc1VuaXQ6IDUsXG5cdH0pO1xuXHRjb25zdCBzcHJpdGVzUGFpbnRlcjIgPSBuZXcgVGdkUGFpbnRlclNwcml0ZXMoY29udGV4dCwge1xuXHRcdHRleHR1cmUsXG5cdFx0YXRsYXMsXG5cdFx0YXRsYXNVbml0OiA1LFxuXHR9KTtcblx0Y29uc3Qgc3ByaXRlczogVGdkU3ByaXRlW10gPSBbXTtcblx0Zm9yIChsZXQgeCA9IC03OyB4IDwgODsgeCsrKSB7XG5cdFx0Zm9yIChsZXQgeSA9IC0zOyB5IDwgNDsgeSArPSAyKSB7XG5cdFx0XHRmb3IgKGxldCB6ID0gMDsgeiA8IDE7IHogKz0gMC4xKSB7XG5cdFx0XHRcdGNvbnN0IHNwcml0ZTEgPSBzcHJpdGVzUGFpbnRlcjEuYWRkKHt9KTtcblx0XHRcdFx0c3ByaXRlMS54ID0geDtcblx0XHRcdFx0c3ByaXRlMS55ID0geTtcblx0XHRcdFx0c3ByaXRlMS56ID0gLXogKiAxMDA7XG5cdFx0XHRcdGlmICh0Z2RDYWxjUmFuZG9tKCkgPCAwLjUpIHNwcml0ZTEuc2NhbGVYID0gLTE7XG5cdFx0XHRcdHNwcml0ZTEuaW5kZXggPSBNYXRoLmZsb29yKHRnZENhbGNSYW5kb20oMCwgNDApKTtcblx0XHRcdFx0c3ByaXRlcy5wdXNoKHNwcml0ZTEpO1xuXHRcdFx0XHRjb25zdCBzcHJpdGUyID0gc3ByaXRlc1BhaW50ZXIyLmFkZCh7fSk7XG5cdFx0XHRcdHNwcml0ZTIueCA9IHg7XG5cdFx0XHRcdHNwcml0ZTIueSA9IHk7XG5cdFx0XHRcdHNwcml0ZTIueiA9IC16ICogMTAwIC0gMTAwO1xuXHRcdFx0XHRpZiAodGdkQ2FsY1JhbmRvbSgpIDwgMC41KSBzcHJpdGUyLnNjYWxlWCA9IC0xO1xuXHRcdFx0XHRzcHJpdGUyLmluZGV4ID0gTWF0aC5mbG9vcih0Z2RDYWxjUmFuZG9tKDAsIDcyKSk7XG5cdFx0XHRcdHNwcml0ZXMucHVzaChzcHJpdGUyKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0Y29uc3QgU1RFUFM6IG51bWJlcltdID0gW1xuXHRcdDMsIDIsIDEsIDAsIDcsIDYsIDUsIDQsIDksIDEwLCAxMSwgOCwgMTEsIDEyLCAxMCwgMTUsXG5cdF07XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xuXHRcdFNURVBTLnB1c2goU1RFUFNbaV0gKyAxNik7XG5cdH1cblx0U1RFUFMucHVzaCgzMiwgMzQsIDM1LCAzNiwgMzMsIDM3LCAzOSwgMzgpO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IDMyOyBpKyspIHtcblx0XHRTVEVQUy5wdXNoKFNURVBTW2ldICsgNDApO1xuXHR9XG5cdGNvbnN0IGludGVydmFsID0gbmV3IFRnZFRpbWVJbnRlcnZhbCh7XG5cdFx0aW50ZXJ2YWxJblNlY29uZHM6IDAuMixcblx0XHRhY3Rpb24odGltZTogbnVtYmVyKSB7XG5cdFx0XHRmb3IgKGNvbnN0IHNwcml0ZSBvZiBzcHJpdGVzKSB7XG5cdFx0XHRcdGNvbnN0IG5leHRTdGVwID0gU1RFUFNbc3ByaXRlLmluZGV4XTtcblx0XHRcdFx0aWYgKHR5cGVvZiBuZXh0U3RlcCA9PT0gXCJudW1iZXJcIikge1xuXHRcdFx0XHRcdHNwcml0ZS5pbmRleCA9IG5leHRTdGVwO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fSxcblx0fSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdGNsZWFyLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGNoaWxkcmVuOiBbc3ByaXRlc1BhaW50ZXIxLCBzcHJpdGVzUGFpbnRlcjJdLFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyTG9naWMoKHRpbWUsIGRlbGF5KSA9PiB7XG5cdFx0XHRpbnRlcnZhbC51cGRhdGUodGltZSwgZGVsYXkpO1xuXHRcdFx0Zm9yIChjb25zdCBzcHJpdGUgb2Ygc3ByaXRlcykge1xuXHRcdFx0XHRzcHJpdGUuYW5nbGUgPSB0Z2RDYWxjRGVnVG9SYWQoMzAgKiBNYXRoLnNpbih0aW1lKSk7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCB0ID0gdGdkQ2FsY01vZHVsbyh0aW1lICogMC4wNSwgMCwgMSk7XG5cdFx0XHRjb25zdCB6ID0gdGdkQ2FsY01peCgwLCAtMTAwLCB0KTtcblx0XHRcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oMCwgMCwgeik7XG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGxheSgpO1xufVxuLy8gI2VuZFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGltYWdlOiB7IHNwcml0ZXM6IFNwcml0ZXNVUkwgfSxcblx0XHRcdH19XG5cdFx0XHRjb250cm9sbGVyPXt7XG5cdFx0XHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRcdFx0aW5lcnRpYVpvb206IDEwMDAsXG5cdFx0XHRcdGdlbzoge1xuXHRcdFx0XHRcdG1pbkxhdDogdGdkQ2FsY0RlZ1RvUmFkKC0zMCksXG5cdFx0XHRcdFx0bWluTG5nOiB0Z2RDYWxjRGVnVG9SYWQoLTMwKSxcblx0XHRcdFx0XHRtYXhMYXQ6IHRnZENhbGNEZWdUb1JhZCgzMCksXG5cdFx0XHRcdFx0bWF4TG5nOiB0Z2RDYWxjRGVnVG9SYWQoMzApLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbInRnZENhbGNSYW5kb20iLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTG9naWMiLCJUZ2RQYWludGVyU3ByaXRlc0h1ZSIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIndlYmdsUHJlc2V0QmxlbmQiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsIkJyaWNrc1VSTCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiY2xlYXIiLCJ0ZXh0dXJlIiwiY2VsbCIsImNvbCIsInJvdyIsImF0bGFzIiwic3ByaXRlc1BhaW50ZXIiLCJicmlja3MiLCJNYXAiLCJjbGljayIsIngiLCJ5IiwiYXNwZWN0UmF0aW8iLCJNYXRoIiwia2V5IiwiY3VycmVudEJyaWNrIiwiY29uc29sZSIsImJyaWNrIiwibG9vcCIsImV2dCIsIkRlbW8iLCJEZW1vQ29kZSIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJ0Z2RDYWxjRGVnVG9SYWQiLCJ0Z2RDYWxjTWl4IiwidGdkQ2FsY01vZHVsbyIsIlRnZFBhaW50ZXJTcHJpdGVzIiwiVGdkVGltZUludGVydmFsIiwiU3ByaXRlc1VSTCIsInNwcml0ZXNQYWludGVyMSIsInNwcml0ZXNQYWludGVyMiIsInNwcml0ZXMiLCJ6Iiwic3ByaXRlMSIsInNwcml0ZTIiLCJTVEVQUyIsImkiLCJpMSIsImludGVydmFsIiwiYWN0aW9uIiwidGltZSIsIl9pdGVyYXRvckVycm9yIiwic3ByaXRlIiwibmV4dFN0ZXAiLCJkZWxheSIsInQiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwid2luZG93Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRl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