"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_particles_example3_page_mdx-src_components_demo_CodeViewer_CodeViewe-8709e4"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
4975(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(33329);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext, assets: Assets) {\n\tconst extensions = [\"EXT_color_buffer_float\", \"EXT_float_blend\"];\n\tfor (const name of extensions) {\n\t\tconst ext = context.gl.getExtension(name);\n\t\tif (!ext) throw new Error(`Extension ${name} not supported`);\n\t}\n\n\tconst clear = new TgdPainterClear(context, { color: [0, 0, 0, 1], depth: 1 });\n\t// const is32bits = context.extensions.EXT_color_buffer_float\n\tconst is32bits = false;\n\tconst dataset: TgdDataset = makeDataset(is32bits ? 50000 : 80000, DURATION);\n\tconst virtualTime = new TgdTime({ context, speed: 0 });\n\tconst particles = new TgdPainterParticles(context, {\n\t\tdataset,\n\t\tdrawMode: \"POINTS\",\n\t\tshader: {\n\t\t\tvert: new TgdShaderVertex({\n\t\t\t\tfunctions: {\n\t\t\t\t\t...tgdCodeFunction_perlinNoise(),\n\t\t\t\t\tcomputeSize: [\n\t\t\t\t\t\t\"float computeSize(float x) {\",\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\"// 1 - 4*((x-1)^2-0.5)^2\",\n\t\t\t\t\t\t\t\"float t = x - 1.0;\",\n\t\t\t\t\t\t\t\"float a = t * t - 0.5;\",\n\t\t\t\t\t\t\t\"return 1.0 - 4.0 * a * a;\",\n\t\t\t\t\t\t],\n\t\t\t\t\t\t\"}\",\n\t\t\t\t\t],\n\t\t\t\t},\n\t\t\t\tuniforms: {\n\t\t\t\t\tuniTime: \"float\",\n\t\t\t\t\tuniDelta: \"float\",\n\t\t\t\t\tuniCenter: \"vec2\",\n\t\t\t\t\tuniSpeed: \"vec2\",\n\t\t\t\t\tuniSize: \"float\",\n\t\t\t\t},\n\t\t\t\tattributes: dataset.getTypeRecord(),\n\t\t\t\tvarying: { varAlpha: \"float\" },\n\t\t\t\tmainCode: [\n\t\t\t\t\t`float life = clamp((uniTime - attBirth) * ${(1 / DURATION).toFixed(6)}, 0.0, 1.0);`,\n\t\t\t\t\t\"varAlpha = 1.0 - life;\",\n\t\t\t\t\t\"gl_Position = vec4(attPosition, 0, 1);\",\n\t\t\t\t\t\"gl_PointSize = uniSize * (0.2 + .8 * computeSize(life));\",\n\t\t\t\t\t\"varPosition -= attSpeed * uniDelta * 2.0 * (.75 + life);\",\n\t\t\t\t\t\"if (life >= 1.0) {\",\n\t\t\t\t\t[\n\t\t\t\t\t\t`varBirth = uniTime + attRandom.x * ${DURATION.toFixed(3)};`,\n\t\t\t\t\t\t\"varPosition = uniCenter;\",\n\t\t\t\t\t\t\"varSpeed = uniSpeed * 1e2;\",\n\t\t\t\t\t\t\"vec2 shift = 0.3 * vec2(\",\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\"perlinNoise(vec3(attRandom.xy, uniTime)),\",\n\t\t\t\t\t\t\t\"perlinNoise(vec3(attRandom.yx, uniTime))\",\n\t\t\t\t\t\t],\n\t\t\t\t\t\t\");\",\n\t\t\t\t\t\t\"varSpeed += shift;\",\n\t\t\t\t\t],\n\t\t\t\t\t\"}\",\n\t\t\t\t],\n\t\t\t}),\n\t\t\tfrag: new TgdShaderFragment({\n\t\t\t\tmainCode: [\n\t\t\t\t\t\"vec2 p = 2.0 * (gl_PointCoord.xy - vec2(.5));\",\n\t\t\t\t\t\"float dist = dot(p, p);\",\n\t\t\t\t\t\"if (dist >= 1.0) discard;\",\n\t\t\t\t\t`float value = (1.0 / ${is32bits ? \"20.0\" : \"8.0\"}) / 255.0;`,\n\t\t\t\t\t\"value *= 1.0 - dist;\",\n\t\t\t\t\t\"value *= varAlpha;\",\n\t\t\t\t\t// \"float y = 0.5 * (1.0 + varPosition.y);\",\n\t\t\t\t\t// \"float h = 0.1;\",\n\t\t\t\t\t// \"y = h + (1.0 - h) * y;\",\n\t\t\t\t\t// \"value *= 1.0 - y;\",\n\t\t\t\t\t\"FragColor = vec4(value, 0.0, 0.0, 1.0);\",\n\t\t\t\t],\n\t\t\t}),\n\t\t},\n\t\tsetUniforms: ({ _time, delta, prg }) => {\n\t\t\tif (virtualTime.speed === 0) {\n\t\t\t\tvirtualTime.reset();\n\t\t\t\tvirtualTime.speed = 1;\n\t\t\t}\n\t\t\tprg.uniform1f(\"uniSize\", Math.min(context.width, context.height) / 4);\n\t\t\tprg.uniform1f(\"uniDelta\", delta);\n\t\t\tprg.uniform1f(\"uniTime\", virtualTime.seconds);\n\t\t\tlet { speedX, speedY } = context.inputs.pointer;\n\t\t\tconst factor = -1e5;\n\t\t\tspeedX *= factor;\n\t\t\tspeedY = factor * Math.abs(speedY);\n\t\t\tconst thresholdY = 0.1;\n\t\t\tconst thresholdX = thresholdY / 32;\n\t\t\tspeedX = -tgdCalcClamp(speedX, -thresholdX, +thresholdX);\n\t\t\tspeedY = tgdCalcClamp(speedY, 0, +thresholdY) + 0.01;\n\t\t\tprg.uniform2f(\"uniSpeed\", -speedX, -speedY);\n\t\t\tif (speedX === 0 && speedY === 0) {\n\t\t\t\tprg.uniform2f(\"uniCenter\", 9, 9);\n\t\t\t} else {\n\t\t\t\tlet x = context.inputs.pointer.x;\n\t\t\t\tif (x < 0) x = -x * x;\n\t\t\t\telse x *= x;\n\t\t\t\tx *= 0.125;\n\t\t\t\tprg.uniform2f(\"uniCenter\", x, -1.1);\n\t\t\t}\n\t\t},\n\t});\n\tconst textureFB = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"NEAREST\",\n\t\t\tmagFilter: \"NEAREST\",\n\t\t},\n\t\tstorage: {\n\t\t\tformat: is32bits ? \"R32F / RED / FLOAT\" : \"R16F / RED / FLOAT\",\n\t\t},\n\t});\n\tconst framebuffer = new TgdPainterFramebuffer(context, {\n\t\tantiAliasing: false,\n\t\ttextureColor0: textureFB,\n\t\tchildren: [\n\t\t\tnew TgdPainterState(context, {\n\t\t\t\tblend: \"add\",\n\t\t\t\tchildren: [clear, particles],\n\t\t\t}),\n\t\t],\n\t});\n\tconst palette = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"LINEAR\",\n\t\t\tmagFilter: \"LINEAR\",\n\t\t\twrapR: \"CLAMP_TO_EDGE\",\n\t\t\twrapS: \"CLAMP_TO_EDGE\",\n\t\t\twrapT: \"CLAMP_TO_EDGE\",\n\t\t},\n\t}).loadBitmap(\n\t\ttgdCanvasCreatePalette([\"#000\", \"#f00\", \"#f92\", \"#ee3\", \"#ff4\", \"#fff\"]),\n\t);\n\tconst filters = new TgdPainterFilter(context, {\n\t\tflipY: true,\n\t\ttexture: framebuffer.textureColor0,\n\t\tfilters: [\n\t\t\tnew TgdFilter({\n\t\t\t\ttextures: {\n\t\t\t\t\ttexPalette: palette,\n\t\t\t\t},\n\t\t\t\tfragmentShaderCode: [\n\t\t\t\t\t\"float u = clamp(texture(uniTexture, varUV).r, 0.0, 1.0);\",\n\t\t\t\t\t// \"float u2 = u * u;\",\n\t\t\t\t\t// \"u = mix(u, u2, varUV.y * 1.0);\",\n\t\t\t\t\t\"FragColor = texture(texPalette, vec2(u, u));\",\n\t\t\t\t],\n\t\t\t}),\n\t\t],\n\t});\n\tcontext.add(clear, framebuffer, filters);\n\tcontext.play();\n}"
};
var FULL = "import {\n\ttgdCalcClamp,\n\ttgdCalcRandom,\n\ttgdCanvasCreatePalette,\n\ttgdCodeFunction_perlinNoise,\n\ttype TgdContext,\n\tTgdDataset,\n\tTgdFilter,\n\tTgdPainterClear,\n\tTgdPainterFilter,\n\tTgdPainterFramebuffer,\n\tTgdPainterParticles,\n\tTgdPainterState,\n\tTgdShaderFragment,\n\tTgdShaderVertex,\n\tTgdTexture2D,\n\tTgdTime,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nconst DURATION = 1;\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst extensions = [\"EXT_color_buffer_float\", \"EXT_float_blend\"];\n\tfor (const name of extensions) {\n\t\tconst ext = context.gl.getExtension(name);\n\t\tif (!ext) throw new Error(`Extension ${name} not supported`);\n\t}\n\n\tconst clear = new TgdPainterClear(context, { color: [0, 0, 0, 1], depth: 1 });\n\t// const is32bits = context.extensions.EXT_color_buffer_float\n\tconst is32bits = false;\n\tconst dataset: TgdDataset = makeDataset(is32bits ? 50000 : 80000, DURATION);\n\tconst virtualTime = new TgdTime({ context, speed: 0 });\n\tconst particles = new TgdPainterParticles(context, {\n\t\tdataset,\n\t\tdrawMode: \"POINTS\",\n\t\tshader: {\n\t\t\tvert: new TgdShaderVertex({\n\t\t\t\tfunctions: {\n\t\t\t\t\t...tgdCodeFunction_perlinNoise(),\n\t\t\t\t\tcomputeSize: [\n\t\t\t\t\t\t\"float computeSize(float x) {\",\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\"// 1 - 4*((x-1)^2-0.5)^2\",\n\t\t\t\t\t\t\t\"float t = x - 1.0;\",\n\t\t\t\t\t\t\t\"float a = t * t - 0.5;\",\n\t\t\t\t\t\t\t\"return 1.0 - 4.0 * a * a;\",\n\t\t\t\t\t\t],\n\t\t\t\t\t\t\"}\",\n\t\t\t\t\t],\n\t\t\t\t},\n\t\t\t\tuniforms: {\n\t\t\t\t\tuniTime: \"float\",\n\t\t\t\t\tuniDelta: \"float\",\n\t\t\t\t\tuniCenter: \"vec2\",\n\t\t\t\t\tuniSpeed: \"vec2\",\n\t\t\t\t\tuniSize: \"float\",\n\t\t\t\t},\n\t\t\t\tattributes: dataset.getTypeRecord(),\n\t\t\t\tvarying: { varAlpha: \"float\" },\n\t\t\t\tmainCode: [\n\t\t\t\t\t`float life = clamp((uniTime - attBirth) * ${(1 / DURATION).toFixed(6)}, 0.0, 1.0);`,\n\t\t\t\t\t\"varAlpha = 1.0 - life;\",\n\t\t\t\t\t\"gl_Position = vec4(attPosition, 0, 1);\",\n\t\t\t\t\t\"gl_PointSize = uniSize * (0.2 + .8 * computeSize(life));\",\n\t\t\t\t\t\"varPosition -= attSpeed * uniDelta * 2.0 * (.75 + life);\",\n\t\t\t\t\t\"if (life >= 1.0) {\",\n\t\t\t\t\t[\n\t\t\t\t\t\t`varBirth = uniTime + attRandom.x * ${DURATION.toFixed(3)};`,\n\t\t\t\t\t\t\"varPosition = uniCenter;\",\n\t\t\t\t\t\t\"varSpeed = uniSpeed * 1e2;\",\n\t\t\t\t\t\t\"vec2 shift = 0.3 * vec2(\",\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\"perlinNoise(vec3(attRandom.xy, uniTime)),\",\n\t\t\t\t\t\t\t\"perlinNoise(vec3(attRandom.yx, uniTime))\",\n\t\t\t\t\t\t],\n\t\t\t\t\t\t\");\",\n\t\t\t\t\t\t\"varSpeed += shift;\",\n\t\t\t\t\t],\n\t\t\t\t\t\"}\",\n\t\t\t\t],\n\t\t\t}),\n\t\t\tfrag: new TgdShaderFragment({\n\t\t\t\tmainCode: [\n\t\t\t\t\t\"vec2 p = 2.0 * (gl_PointCoord.xy - vec2(.5));\",\n\t\t\t\t\t\"float dist = dot(p, p);\",\n\t\t\t\t\t\"if (dist >= 1.0) discard;\",\n\t\t\t\t\t`float value = (1.0 / ${is32bits ? \"20.0\" : \"8.0\"}) / 255.0;`,\n\t\t\t\t\t\"value *= 1.0 - dist;\",\n\t\t\t\t\t\"value *= varAlpha;\",\n\t\t\t\t\t// \"float y = 0.5 * (1.0 + varPosition.y);\",\n\t\t\t\t\t// \"float h = 0.1;\",\n\t\t\t\t\t// \"y = h + (1.0 - h) * y;\",\n\t\t\t\t\t// \"value *= 1.0 - y;\",\n\t\t\t\t\t\"FragColor = vec4(value, 0.0, 0.0, 1.0);\",\n\t\t\t\t],\n\t\t\t}),\n\t\t},\n\t\tsetUniforms: ({ _time, delta, prg }) => {\n\t\t\tif (virtualTime.speed === 0) {\n\t\t\t\tvirtualTime.reset();\n\t\t\t\tvirtualTime.speed = 1;\n\t\t\t}\n\t\t\tprg.uniform1f(\"uniSize\", Math.min(context.width, context.height) / 4);\n\t\t\tprg.uniform1f(\"uniDelta\", delta);\n\t\t\tprg.uniform1f(\"uniTime\", virtualTime.seconds);\n\t\t\tlet { speedX, speedY } = context.inputs.pointer;\n\t\t\tconst factor = -1e5;\n\t\t\tspeedX *= factor;\n\t\t\tspeedY = factor * Math.abs(speedY);\n\t\t\tconst thresholdY = 0.1;\n\t\t\tconst thresholdX = thresholdY / 32;\n\t\t\tspeedX = -tgdCalcClamp(speedX, -thresholdX, +thresholdX);\n\t\t\tspeedY = tgdCalcClamp(speedY, 0, +thresholdY) + 0.01;\n\t\t\tprg.uniform2f(\"uniSpeed\", -speedX, -speedY);\n\t\t\tif (speedX === 0 && speedY === 0) {\n\t\t\t\tprg.uniform2f(\"uniCenter\", 9, 9);\n\t\t\t} else {\n\t\t\t\tlet x = context.inputs.pointer.x;\n\t\t\t\tif (x < 0) x = -x * x;\n\t\t\t\telse x *= x;\n\t\t\t\tx *= 0.125;\n\t\t\t\tprg.uniform2f(\"uniCenter\", x, -1.1);\n\t\t\t}\n\t\t},\n\t});\n\tconst textureFB = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"NEAREST\",\n\t\t\tmagFilter: \"NEAREST\",\n\t\t},\n\t\tstorage: {\n\t\t\tformat: is32bits ? \"R32F / RED / FLOAT\" : \"R16F / RED / FLOAT\",\n\t\t},\n\t});\n\tconst framebuffer = new TgdPainterFramebuffer(context, {\n\t\tantiAliasing: false,\n\t\ttextureColor0: textureFB,\n\t\tchildren: [\n\t\t\tnew TgdPainterState(context, {\n\t\t\t\tblend: \"add\",\n\t\t\t\tchildren: [clear, particles],\n\t\t\t}),\n\t\t],\n\t});\n\tconst palette = new TgdTexture2D(context, {\n\t\tparams: {\n\t\t\tminFilter: \"LINEAR\",\n\t\t\tmagFilter: \"LINEAR\",\n\t\t\twrapR: \"CLAMP_TO_EDGE\",\n\t\t\twrapS: \"CLAMP_TO_EDGE\",\n\t\t\twrapT: \"CLAMP_TO_EDGE\",\n\t\t},\n\t}).loadBitmap(\n\t\ttgdCanvasCreatePalette([\"#000\", \"#f00\", \"#f92\", \"#ee3\", \"#ff4\", \"#fff\"]),\n\t);\n\tconst filters = new TgdPainterFilter(context, {\n\t\tflipY: true,\n\t\ttexture: framebuffer.textureColor0,\n\t\tfilters: [\n\t\t\tnew TgdFilter({\n\t\t\t\ttextures: {\n\t\t\t\t\ttexPalette: palette,\n\t\t\t\t},\n\t\t\t\tfragmentShaderCode: [\n\t\t\t\t\t\"float u = clamp(texture(uniTexture, varUV).r, 0.0, 1.0);\",\n\t\t\t\t\t// \"float u2 = u * u;\",\n\t\t\t\t\t// \"u = mix(u, u2, varUV.y * 1.0);\",\n\t\t\t\t\t\"FragColor = texture(texPalette, vec2(u, u));\",\n\t\t\t\t],\n\t\t\t}),\n\t\t],\n\t});\n\tcontext.add(clear, framebuffer, filters);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} options={{ alpha: false }} />;\n}\n\nfunction makeDataset(count: number, duration: number): TgdDataset {\n\tconst dataset = new TgdDataset({\n\t\tattPosition: \"vec2\",\n\t\tattSpeed: \"vec2\",\n\t\tattBirth: \"float\",\n\t\tattRandom: \"vec2\",\n\t});\n\tconst attPosition: number[] = [];\n\tconst attSpeed: number[] = [];\n\tconst attBirth: number[] = [];\n\tconst attRandom: number[] = [];\n\tconst rnd = (min = 0, max = 1) => tgdCalcRandom(min, max);\n\tfor (let i = 0; i < count; i++) {\n\t\tattPosition.push(9, 9);\n\t\tattSpeed.push(rnd(-0.1, +0.1), rnd(-0.1, +0.1));\n\t\tattBirth.push((-i / count) * duration);\n\t\tattRandom.push(rnd(), rnd());\n\t}\n\tdataset.set(\"attPosition\", new Float32Array(attPosition));\n\tdataset.set(\"attSpeed\", new Float32Array(attSpeed));\n\tdataset.set(\"attBirth\", new Float32Array(attBirth));\n\tdataset.set(\"attRandom\", new Float32Array(attRandom));\n\treturn dataset;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
33329(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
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



var DURATION = 1;
// #begin
function init(context, assets) {
    var extensions = [
        "EXT_color_buffer_float",
        "EXT_float_blend"
    ];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = extensions[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var name = _step.value;
            var ext = context.gl.getExtension(name);
            if (!ext) throw new Error("Extension ".concat(name, " not supported"));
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
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0,
            0,
            0,
            1
        ],
        depth: 1
    });
    // const is32bits = context.extensions.EXT_color_buffer_float
    var is32bits = false;
    var dataset = makeDataset(is32bits ? 50000 : 80000, DURATION);
    var virtualTime = new _tolokoban_tgd__rspack_import_1.TgdTime({
        context: context,
        speed: 0
    });
    var particles = new _tolokoban_tgd__rspack_import_1.TgdPainterParticles(context, {
        dataset: dataset,
        drawMode: "POINTS",
        shader: {
            vert: new _tolokoban_tgd__rspack_import_1.TgdShaderVertex({
                functions: _object_spread_props(_object_spread({}, (0,_tolokoban_tgd__rspack_import_1.tgdCodeFunction_perlinNoise)()), {
                    computeSize: [
                        "float computeSize(float x) {",
                        [
                            "// 1 - 4*((x-1)^2-0.5)^2",
                            "float t = x - 1.0;",
                            "float a = t * t - 0.5;",
                            "return 1.0 - 4.0 * a * a;"
                        ],
                        "}"
                    ]
                }),
                uniforms: {
                    uniTime: "float",
                    uniDelta: "float",
                    uniCenter: "vec2",
                    uniSpeed: "vec2",
                    uniSize: "float"
                },
                attributes: dataset.getTypeRecord(),
                varying: {
                    varAlpha: "float"
                },
                mainCode: [
                    "float life = clamp((uniTime - attBirth) * ".concat((1 / DURATION).toFixed(6), ", 0.0, 1.0);"),
                    "varAlpha = 1.0 - life;",
                    "gl_Position = vec4(attPosition, 0, 1);",
                    "gl_PointSize = uniSize * (0.2 + .8 * computeSize(life));",
                    "varPosition -= attSpeed * uniDelta * 2.0 * (.75 + life);",
                    "if (life >= 1.0) {",
                    [
                        "varBirth = uniTime + attRandom.x * ".concat(DURATION.toFixed(3), ";"),
                        "varPosition = uniCenter;",
                        "varSpeed = uniSpeed * 1e2;",
                        "vec2 shift = 0.3 * vec2(",
                        [
                            "perlinNoise(vec3(attRandom.xy, uniTime)),",
                            "perlinNoise(vec3(attRandom.yx, uniTime))"
                        ],
                        ");",
                        "varSpeed += shift;"
                    ],
                    "}"
                ]
            }),
            frag: new _tolokoban_tgd__rspack_import_1.TgdShaderFragment({
                mainCode: [
                    "vec2 p = 2.0 * (gl_PointCoord.xy - vec2(.5));",
                    "float dist = dot(p, p);",
                    "if (dist >= 1.0) discard;",
                    "float value = (1.0 / ".concat(is32bits ? "20.0" : "8.0", ") / 255.0;"),
                    "value *= 1.0 - dist;",
                    "value *= varAlpha;",
                    // "float y = 0.5 * (1.0 + varPosition.y);",
                    // "float h = 0.1;",
                    // "y = h + (1.0 - h) * y;",
                    // "value *= 1.0 - y;",
                    "FragColor = vec4(value, 0.0, 0.0, 1.0);"
                ]
            })
        },
        setUniforms: function setUniforms(param) {
            var _time = param._time, delta = param.delta, prg = param.prg;
            if (virtualTime.speed === 0) {
                virtualTime.reset();
                virtualTime.speed = 1;
            }
            prg.uniform1f("uniSize", Math.min(context.width, context.height) / 4);
            prg.uniform1f("uniDelta", delta);
            prg.uniform1f("uniTime", virtualTime.seconds);
            var _context_inputs_pointer = context.inputs.pointer, speedX = _context_inputs_pointer.speedX, speedY = _context_inputs_pointer.speedY;
            var factor = -1e5;
            speedX *= factor;
            speedY = factor * Math.abs(speedY);
            var thresholdY = 0.1;
            var thresholdX = thresholdY / 32;
            speedX = -(0,_tolokoban_tgd__rspack_import_1.tgdCalcClamp)(speedX, -thresholdX, +thresholdX);
            speedY = (0,_tolokoban_tgd__rspack_import_1.tgdCalcClamp)(speedY, 0, +thresholdY) + 0.01;
            prg.uniform2f("uniSpeed", -speedX, -speedY);
            if (speedX === 0 && speedY === 0) {
                prg.uniform2f("uniCenter", 9, 9);
            } else {
                var x = context.inputs.pointer.x;
                if (x < 0) x = -x * x;
                else x *= x;
                x *= 0.125;
                prg.uniform2f("uniCenter", x, -1.1);
            }
        }
    });
    var textureFB = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        params: {
            minFilter: "NEAREST",
            magFilter: "NEAREST"
        },
        storage: {
            format: is32bits ? "R32F / RED / FLOAT" : "R16F / RED / FLOAT"
        }
    });
    var framebuffer = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        antiAliasing: false,
        textureColor0: textureFB,
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
                blend: "add",
                children: [
                    clear,
                    particles
                ]
            })
        ]
    });
    var palette = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        params: {
            minFilter: "LINEAR",
            magFilter: "LINEAR",
            wrapR: "CLAMP_TO_EDGE",
            wrapS: "CLAMP_TO_EDGE",
            wrapT: "CLAMP_TO_EDGE"
        }
    }).loadBitmap((0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreatePalette)([
        "#000",
        "#f00",
        "#f92",
        "#ee3",
        "#ff4",
        "#fff"
    ]));
    var filters = new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
        flipY: true,
        texture: framebuffer.textureColor0,
        filters: [
            new _tolokoban_tgd__rspack_import_1.TgdFilter({
                textures: {
                    texPalette: palette
                },
                fragmentShaderCode: [
                    "float u = clamp(texture(uniTexture, varUV).r, 0.0, 1.0);",
                    // "float u2 = u * u;",
                    // "u = mix(u, u2, varUV.y * 1.0);",
                    "FragColor = texture(texPalette, vec2(u, u));"
                ]
            })
        ]
    });
    context.add(clear, framebuffer, filters);
    context.play();
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        options: {
            alpha: false
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/_/main.demo/main.demo.tsx",
        lineNumber: 183,
        columnNumber: 9
    }, this);
}
function makeDataset(count, duration) {
    var dataset = new _tolokoban_tgd__rspack_import_1.TgdDataset({
        attPosition: "vec2",
        attSpeed: "vec2",
        attBirth: "float",
        attRandom: "vec2"
    });
    var attPosition = [];
    var attSpeed = [];
    var attBirth = [];
    var attRandom = [];
    var rnd = function rnd() {
        var min = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, max = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
        return (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(min, max);
    };
    for(var i = 0; i < count; i++){
        attPosition.push(9, 9);
        attSpeed.push(rnd(-0.1, +0.1), rnd(-0.1, +0.1));
        attBirth.push(-i / count * duration);
        attRandom.push(rnd(), rnd());
    }
    dataset.set("attPosition", new Float32Array(attPosition));
    dataset.set("attSpeed", new Float32Array(attSpeed));
    dataset.set("attBirth", new Float32Array(attBirth));
    dataset.set("attRandom", new Float32Array(attRandom));
    return dataset;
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
85020(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(4975);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterParticles.html",
                    children: "TgdPainterParticles"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Move your mouse around to start a fire."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/particles/example3/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9wYXJ0aWNsZXNfZXhhbXBsZTNfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZS04NzA5ZTQuNTRkZWNjOTFmYzBmNTQ1Yi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcGFydGljbGVzL2V4YW1wbGUzL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wYXJ0aWNsZXMvZXhhbXBsZTMvXy9tYWluLmRlbW8vbWFpbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wYXJ0aWNsZXMvZXhhbXBsZTMvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgZXh0ZW5zaW9ucyA9IFtcXFwiRVhUX2NvbG9yX2J1ZmZlcl9mbG9hdFxcXCIsIFxcXCJFWFRfZmxvYXRfYmxlbmRcXFwiXTtcXG5cXHRmb3IgKGNvbnN0IG5hbWUgb2YgZXh0ZW5zaW9ucykge1xcblxcdFxcdGNvbnN0IGV4dCA9IGNvbnRleHQuZ2wuZ2V0RXh0ZW5zaW9uKG5hbWUpO1xcblxcdFxcdGlmICghZXh0KSB0aHJvdyBuZXcgRXJyb3IoYEV4dGVuc2lvbiAke25hbWV9IG5vdCBzdXBwb3J0ZWRgKTtcXG5cXHR9XFxuXFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLCAwLCAwLCAxXSwgZGVwdGg6IDEgfSk7XFxuXFx0Ly8gY29uc3QgaXMzMmJpdHMgPSBjb250ZXh0LmV4dGVuc2lvbnMuRVhUX2NvbG9yX2J1ZmZlcl9mbG9hdFxcblxcdGNvbnN0IGlzMzJiaXRzID0gZmFsc2U7XFxuXFx0Y29uc3QgZGF0YXNldDogVGdkRGF0YXNldCA9IG1ha2VEYXRhc2V0KGlzMzJiaXRzID8gNTAwMDAgOiA4MDAwMCwgRFVSQVRJT04pO1xcblxcdGNvbnN0IHZpcnR1YWxUaW1lID0gbmV3IFRnZFRpbWUoeyBjb250ZXh0LCBzcGVlZDogMCB9KTtcXG5cXHRjb25zdCBwYXJ0aWNsZXMgPSBuZXcgVGdkUGFpbnRlclBhcnRpY2xlcyhjb250ZXh0LCB7XFxuXFx0XFx0ZGF0YXNldCxcXG5cXHRcXHRkcmF3TW9kZTogXFxcIlBPSU5UU1xcXCIsXFxuXFx0XFx0c2hhZGVyOiB7XFxuXFx0XFx0XFx0dmVydDogbmV3IFRnZFNoYWRlclZlcnRleCh7XFxuXFx0XFx0XFx0XFx0ZnVuY3Rpb25zOiB7XFxuXFx0XFx0XFx0XFx0XFx0Li4udGdkQ29kZUZ1bmN0aW9uX3Blcmxpbk5vaXNlKCksXFxuXFx0XFx0XFx0XFx0XFx0Y29tcHV0ZVNpemU6IFtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwiZmxvYXQgY29tcHV0ZVNpemUoZmxvYXQgeCkge1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0W1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcXCIvLyAxIC0gNCooKHgtMSleMi0wLjUpXjJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCB0ID0geCAtIDEuMDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCBhID0gdCAqIHQgLSAwLjU7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXFwicmV0dXJuIDEuMCAtIDQuMCAqIGEgKiBhO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwifVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0XFx0XFx0dW5pVGltZTogXFxcImZsb2F0XFxcIixcXG5cXHRcXHRcXHRcXHRcXHR1bmlEZWx0YTogXFxcImZsb2F0XFxcIixcXG5cXHRcXHRcXHRcXHRcXHR1bmlDZW50ZXI6IFxcXCJ2ZWMyXFxcIixcXG5cXHRcXHRcXHRcXHRcXHR1bmlTcGVlZDogXFxcInZlYzJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHVuaVNpemU6IFxcXCJmbG9hdFxcXCIsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRhdHRyaWJ1dGVzOiBkYXRhc2V0LmdldFR5cGVSZWNvcmQoKSxcXG5cXHRcXHRcXHRcXHR2YXJ5aW5nOiB7IHZhckFscGhhOiBcXFwiZmxvYXRcXFwiIH0sXFxuXFx0XFx0XFx0XFx0bWFpbkNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXHRgZmxvYXQgbGlmZSA9IGNsYW1wKCh1bmlUaW1lIC0gYXR0QmlydGgpICogJHsoMSAvIERVUkFUSU9OKS50b0ZpeGVkKDYpfSwgMC4wLCAxLjApO2AsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZhckFscGhhID0gMS4wIC0gbGlmZTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJnbF9Qb3NpdGlvbiA9IHZlYzQoYXR0UG9zaXRpb24sIDAsIDEpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImdsX1BvaW50U2l6ZSA9IHVuaVNpemUgKiAoMC4yICsgLjggKiBjb21wdXRlU2l6ZShsaWZlKSk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmFyUG9zaXRpb24gLT0gYXR0U3BlZWQgKiB1bmlEZWx0YSAqIDIuMCAqICguNzUgKyBsaWZlKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJpZiAobGlmZSA+PSAxLjApIHtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFtcXG5cXHRcXHRcXHRcXHRcXHRcXHRgdmFyQmlydGggPSB1bmlUaW1lICsgYXR0UmFuZG9tLnggKiAke0RVUkFUSU9OLnRvRml4ZWQoMyl9O2AsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFxcInZhclBvc2l0aW9uID0gdW5pQ2VudGVyO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFxcInZhclNwZWVkID0gdW5pU3BlZWQgKiAxZTI7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwidmVjMiBzaGlmdCA9IDAuMyAqIHZlYzIoXFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRbXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFxcInBlcmxpbk5vaXNlKHZlYzMoYXR0UmFuZG9tLnh5LCB1bmlUaW1lKSksXFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXFwicGVybGluTm9pc2UodmVjMyhhdHRSYW5kb20ueXgsIHVuaVRpbWUpKVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwiKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcXCJ2YXJTcGVlZCArPSBzaGlmdDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0XFx0XFx0XFxcIn1cXFwiLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0ZnJhZzogbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcXG5cXHRcXHRcXHRcXHRtYWluQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWMyIHAgPSAyLjAgKiAoZ2xfUG9pbnRDb29yZC54eSAtIHZlYzIoLjUpKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCBkaXN0ID0gZG90KHAsIHApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImlmIChkaXN0ID49IDEuMCkgZGlzY2FyZDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdGBmbG9hdCB2YWx1ZSA9ICgxLjAgLyAke2lzMzJiaXRzID8gXFxcIjIwLjBcXFwiIDogXFxcIjguMFxcXCJ9KSAvIDI1NS4wO2AsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZhbHVlICo9IDEuMCAtIGRpc3Q7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmFsdWUgKj0gdmFyQWxwaGE7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHQvLyBcXFwiZmxvYXQgeSA9IDAuNSAqICgxLjAgKyB2YXJQb3NpdGlvbi55KTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdC8vIFxcXCJmbG9hdCBoID0gMC4xO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0Ly8gXFxcInkgPSBoICsgKDEuMCAtIGgpICogeTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdC8vIFxcXCJ2YWx1ZSAqPSAxLjAgLSB5O1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcIkZyYWdDb2xvciA9IHZlYzQodmFsdWUsIDAuMCwgMC4wLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHR9LFxcblxcdFxcdHNldFVuaWZvcm1zOiAoeyBfdGltZSwgZGVsdGEsIHByZyB9KSA9PiB7XFxuXFx0XFx0XFx0aWYgKHZpcnR1YWxUaW1lLnNwZWVkID09PSAwKSB7XFxuXFx0XFx0XFx0XFx0dmlydHVhbFRpbWUucmVzZXQoKTtcXG5cXHRcXHRcXHRcXHR2aXJ0dWFsVGltZS5zcGVlZCA9IDE7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdHByZy51bmlmb3JtMWYoXFxcInVuaVNpemVcXFwiLCBNYXRoLm1pbihjb250ZXh0LndpZHRoLCBjb250ZXh0LmhlaWdodCkgLyA0KTtcXG5cXHRcXHRcXHRwcmcudW5pZm9ybTFmKFxcXCJ1bmlEZWx0YVxcXCIsIGRlbHRhKTtcXG5cXHRcXHRcXHRwcmcudW5pZm9ybTFmKFxcXCJ1bmlUaW1lXFxcIiwgdmlydHVhbFRpbWUuc2Vjb25kcyk7XFxuXFx0XFx0XFx0bGV0IHsgc3BlZWRYLCBzcGVlZFkgfSA9IGNvbnRleHQuaW5wdXRzLnBvaW50ZXI7XFxuXFx0XFx0XFx0Y29uc3QgZmFjdG9yID0gLTFlNTtcXG5cXHRcXHRcXHRzcGVlZFggKj0gZmFjdG9yO1xcblxcdFxcdFxcdHNwZWVkWSA9IGZhY3RvciAqIE1hdGguYWJzKHNwZWVkWSk7XFxuXFx0XFx0XFx0Y29uc3QgdGhyZXNob2xkWSA9IDAuMTtcXG5cXHRcXHRcXHRjb25zdCB0aHJlc2hvbGRYID0gdGhyZXNob2xkWSAvIDMyO1xcblxcdFxcdFxcdHNwZWVkWCA9IC10Z2RDYWxjQ2xhbXAoc3BlZWRYLCAtdGhyZXNob2xkWCwgK3RocmVzaG9sZFgpO1xcblxcdFxcdFxcdHNwZWVkWSA9IHRnZENhbGNDbGFtcChzcGVlZFksIDAsICt0aHJlc2hvbGRZKSArIDAuMDE7XFxuXFx0XFx0XFx0cHJnLnVuaWZvcm0yZihcXFwidW5pU3BlZWRcXFwiLCAtc3BlZWRYLCAtc3BlZWRZKTtcXG5cXHRcXHRcXHRpZiAoc3BlZWRYID09PSAwICYmIHNwZWVkWSA9PT0gMCkge1xcblxcdFxcdFxcdFxcdHByZy51bmlmb3JtMmYoXFxcInVuaUNlbnRlclxcXCIsIDksIDkpO1xcblxcdFxcdFxcdH0gZWxzZSB7XFxuXFx0XFx0XFx0XFx0bGV0IHggPSBjb250ZXh0LmlucHV0cy5wb2ludGVyLng7XFxuXFx0XFx0XFx0XFx0aWYgKHggPCAwKSB4ID0gLXggKiB4O1xcblxcdFxcdFxcdFxcdGVsc2UgeCAqPSB4O1xcblxcdFxcdFxcdFxcdHggKj0gMC4xMjU7XFxuXFx0XFx0XFx0XFx0cHJnLnVuaWZvcm0yZihcXFwidW5pQ2VudGVyXFxcIiwgeCwgLTEuMSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgdGV4dHVyZUZCID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0bWFnRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRzdG9yYWdlOiB7XFxuXFx0XFx0XFx0Zm9ybWF0OiBpczMyYml0cyA/IFxcXCJSMzJGIC8gUkVEIC8gRkxPQVRcXFwiIDogXFxcIlIxNkYgLyBSRUQgLyBGTE9BVFxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCBmcmFtZWJ1ZmZlciA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdGFudGlBbGlhc2luZzogZmFsc2UsXFxuXFx0XFx0dGV4dHVyZUNvbG9yMDogdGV4dHVyZUZCLFxcblxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0YmxlbmQ6IFxcXCJhZGRcXFwiLFxcblxcdFxcdFxcdFxcdGNoaWxkcmVuOiBbY2xlYXIsIHBhcnRpY2xlc10sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb25zdCBwYWxldHRlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdFxcdHdyYXBSOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0XFx0d3JhcFM6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHRcXHR3cmFwVDogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSkubG9hZEJpdG1hcChcXG5cXHRcXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcXFwiIzAwMFxcXCIsIFxcXCIjZjAwXFxcIiwgXFxcIiNmOTJcXFwiLCBcXFwiI2VlM1xcXCIsIFxcXCIjZmY0XFxcIiwgXFxcIiNmZmZcXFwiXSksXFxuXFx0KTtcXG5cXHRjb25zdCBmaWx0ZXJzID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyLnRleHR1cmVDb2xvcjAsXFxuXFx0XFx0ZmlsdGVyczogW1xcblxcdFxcdFxcdG5ldyBUZ2RGaWx0ZXIoe1xcblxcdFxcdFxcdFxcdHRleHR1cmVzOiB7XFxuXFx0XFx0XFx0XFx0XFx0dGV4UGFsZXR0ZTogcGFsZXR0ZSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCB1ID0gY2xhbXAodGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVikuciwgMC4wLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0Ly8gXFxcImZsb2F0IHUyID0gdSAqIHU7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHQvLyBcXFwidSA9IG1peCh1LCB1MiwgdmFyVVYueSAqIDEuMCk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwiRnJhZ0NvbG9yID0gdGV4dHVyZSh0ZXhQYWxldHRlLCB2ZWMyKHUsIHUpKTtcXFwiLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgZnJhbWVidWZmZXIsIGZpbHRlcnMpO1xcblxcdGNvbnRleHQucGxheSgpO1xcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dGdkQ2FsY0NsYW1wLFxcblxcdHRnZENhbGNSYW5kb20sXFxuXFx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcXG5cXHR0Z2RDb2RlRnVuY3Rpb25fcGVybGluTm9pc2UsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZERhdGFzZXQsXFxuXFx0VGdkRmlsdGVyLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyRmlsdGVyLFxcblxcdFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcixcXG5cXHRUZ2RQYWludGVyUGFydGljbGVzLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RTaGFkZXJGcmFnbWVudCxcXG5cXHRUZ2RTaGFkZXJWZXJ0ZXgsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdFRnZFRpbWUsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmNvbnN0IERVUkFUSU9OID0gMTtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgZXh0ZW5zaW9ucyA9IFtcXFwiRVhUX2NvbG9yX2J1ZmZlcl9mbG9hdFxcXCIsIFxcXCJFWFRfZmxvYXRfYmxlbmRcXFwiXTtcXG5cXHRmb3IgKGNvbnN0IG5hbWUgb2YgZXh0ZW5zaW9ucykge1xcblxcdFxcdGNvbnN0IGV4dCA9IGNvbnRleHQuZ2wuZ2V0RXh0ZW5zaW9uKG5hbWUpO1xcblxcdFxcdGlmICghZXh0KSB0aHJvdyBuZXcgRXJyb3IoYEV4dGVuc2lvbiAke25hbWV9IG5vdCBzdXBwb3J0ZWRgKTtcXG5cXHR9XFxuXFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLCAwLCAwLCAxXSwgZGVwdGg6IDEgfSk7XFxuXFx0Ly8gY29uc3QgaXMzMmJpdHMgPSBjb250ZXh0LmV4dGVuc2lvbnMuRVhUX2NvbG9yX2J1ZmZlcl9mbG9hdFxcblxcdGNvbnN0IGlzMzJiaXRzID0gZmFsc2U7XFxuXFx0Y29uc3QgZGF0YXNldDogVGdkRGF0YXNldCA9IG1ha2VEYXRhc2V0KGlzMzJiaXRzID8gNTAwMDAgOiA4MDAwMCwgRFVSQVRJT04pO1xcblxcdGNvbnN0IHZpcnR1YWxUaW1lID0gbmV3IFRnZFRpbWUoeyBjb250ZXh0LCBzcGVlZDogMCB9KTtcXG5cXHRjb25zdCBwYXJ0aWNsZXMgPSBuZXcgVGdkUGFpbnRlclBhcnRpY2xlcyhjb250ZXh0LCB7XFxuXFx0XFx0ZGF0YXNldCxcXG5cXHRcXHRkcmF3TW9kZTogXFxcIlBPSU5UU1xcXCIsXFxuXFx0XFx0c2hhZGVyOiB7XFxuXFx0XFx0XFx0dmVydDogbmV3IFRnZFNoYWRlclZlcnRleCh7XFxuXFx0XFx0XFx0XFx0ZnVuY3Rpb25zOiB7XFxuXFx0XFx0XFx0XFx0XFx0Li4udGdkQ29kZUZ1bmN0aW9uX3Blcmxpbk5vaXNlKCksXFxuXFx0XFx0XFx0XFx0XFx0Y29tcHV0ZVNpemU6IFtcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwiZmxvYXQgY29tcHV0ZVNpemUoZmxvYXQgeCkge1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0W1xcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcXCIvLyAxIC0gNCooKHgtMSleMi0wLjUpXjJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCB0ID0geCAtIDEuMDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCBhID0gdCAqIHQgLSAwLjU7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXFwicmV0dXJuIDEuMCAtIDQuMCAqIGEgKiBhO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwifVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0XFx0XFx0dW5pVGltZTogXFxcImZsb2F0XFxcIixcXG5cXHRcXHRcXHRcXHRcXHR1bmlEZWx0YTogXFxcImZsb2F0XFxcIixcXG5cXHRcXHRcXHRcXHRcXHR1bmlDZW50ZXI6IFxcXCJ2ZWMyXFxcIixcXG5cXHRcXHRcXHRcXHRcXHR1bmlTcGVlZDogXFxcInZlYzJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdHVuaVNpemU6IFxcXCJmbG9hdFxcXCIsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRhdHRyaWJ1dGVzOiBkYXRhc2V0LmdldFR5cGVSZWNvcmQoKSxcXG5cXHRcXHRcXHRcXHR2YXJ5aW5nOiB7IHZhckFscGhhOiBcXFwiZmxvYXRcXFwiIH0sXFxuXFx0XFx0XFx0XFx0bWFpbkNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXHRgZmxvYXQgbGlmZSA9IGNsYW1wKCh1bmlUaW1lIC0gYXR0QmlydGgpICogJHsoMSAvIERVUkFUSU9OKS50b0ZpeGVkKDYpfSwgMC4wLCAxLjApO2AsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZhckFscGhhID0gMS4wIC0gbGlmZTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJnbF9Qb3NpdGlvbiA9IHZlYzQoYXR0UG9zaXRpb24sIDAsIDEpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImdsX1BvaW50U2l6ZSA9IHVuaVNpemUgKiAoMC4yICsgLjggKiBjb21wdXRlU2l6ZShsaWZlKSk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmFyUG9zaXRpb24gLT0gYXR0U3BlZWQgKiB1bmlEZWx0YSAqIDIuMCAqICguNzUgKyBsaWZlKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJpZiAobGlmZSA+PSAxLjApIHtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFtcXG5cXHRcXHRcXHRcXHRcXHRcXHRgdmFyQmlydGggPSB1bmlUaW1lICsgYXR0UmFuZG9tLnggKiAke0RVUkFUSU9OLnRvRml4ZWQoMyl9O2AsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFxcInZhclBvc2l0aW9uID0gdW5pQ2VudGVyO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFxcInZhclNwZWVkID0gdW5pU3BlZWQgKiAxZTI7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwidmVjMiBzaGlmdCA9IDAuMyAqIHZlYzIoXFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRbXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFxcInBlcmxpbk5vaXNlKHZlYzMoYXR0UmFuZG9tLnh5LCB1bmlUaW1lKSksXFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXFwicGVybGluTm9pc2UodmVjMyhhdHRSYW5kb20ueXgsIHVuaVRpbWUpKVxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXFwiKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcXCJ2YXJTcGVlZCArPSBzaGlmdDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0XFx0XFx0XFxcIn1cXFwiLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0ZnJhZzogbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcXG5cXHRcXHRcXHRcXHRtYWluQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWMyIHAgPSAyLjAgKiAoZ2xfUG9pbnRDb29yZC54eSAtIHZlYzIoLjUpKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCBkaXN0ID0gZG90KHAsIHApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImlmIChkaXN0ID49IDEuMCkgZGlzY2FyZDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdGBmbG9hdCB2YWx1ZSA9ICgxLjAgLyAke2lzMzJiaXRzID8gXFxcIjIwLjBcXFwiIDogXFxcIjguMFxcXCJ9KSAvIDI1NS4wO2AsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZhbHVlICo9IDEuMCAtIGRpc3Q7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmFsdWUgKj0gdmFyQWxwaGE7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHQvLyBcXFwiZmxvYXQgeSA9IDAuNSAqICgxLjAgKyB2YXJQb3NpdGlvbi55KTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdC8vIFxcXCJmbG9hdCBoID0gMC4xO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0Ly8gXFxcInkgPSBoICsgKDEuMCAtIGgpICogeTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdC8vIFxcXCJ2YWx1ZSAqPSAxLjAgLSB5O1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcIkZyYWdDb2xvciA9IHZlYzQodmFsdWUsIDAuMCwgMC4wLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHR9LFxcblxcdFxcdHNldFVuaWZvcm1zOiAoeyBfdGltZSwgZGVsdGEsIHByZyB9KSA9PiB7XFxuXFx0XFx0XFx0aWYgKHZpcnR1YWxUaW1lLnNwZWVkID09PSAwKSB7XFxuXFx0XFx0XFx0XFx0dmlydHVhbFRpbWUucmVzZXQoKTtcXG5cXHRcXHRcXHRcXHR2aXJ0dWFsVGltZS5zcGVlZCA9IDE7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdHByZy51bmlmb3JtMWYoXFxcInVuaVNpemVcXFwiLCBNYXRoLm1pbihjb250ZXh0LndpZHRoLCBjb250ZXh0LmhlaWdodCkgLyA0KTtcXG5cXHRcXHRcXHRwcmcudW5pZm9ybTFmKFxcXCJ1bmlEZWx0YVxcXCIsIGRlbHRhKTtcXG5cXHRcXHRcXHRwcmcudW5pZm9ybTFmKFxcXCJ1bmlUaW1lXFxcIiwgdmlydHVhbFRpbWUuc2Vjb25kcyk7XFxuXFx0XFx0XFx0bGV0IHsgc3BlZWRYLCBzcGVlZFkgfSA9IGNvbnRleHQuaW5wdXRzLnBvaW50ZXI7XFxuXFx0XFx0XFx0Y29uc3QgZmFjdG9yID0gLTFlNTtcXG5cXHRcXHRcXHRzcGVlZFggKj0gZmFjdG9yO1xcblxcdFxcdFxcdHNwZWVkWSA9IGZhY3RvciAqIE1hdGguYWJzKHNwZWVkWSk7XFxuXFx0XFx0XFx0Y29uc3QgdGhyZXNob2xkWSA9IDAuMTtcXG5cXHRcXHRcXHRjb25zdCB0aHJlc2hvbGRYID0gdGhyZXNob2xkWSAvIDMyO1xcblxcdFxcdFxcdHNwZWVkWCA9IC10Z2RDYWxjQ2xhbXAoc3BlZWRYLCAtdGhyZXNob2xkWCwgK3RocmVzaG9sZFgpO1xcblxcdFxcdFxcdHNwZWVkWSA9IHRnZENhbGNDbGFtcChzcGVlZFksIDAsICt0aHJlc2hvbGRZKSArIDAuMDE7XFxuXFx0XFx0XFx0cHJnLnVuaWZvcm0yZihcXFwidW5pU3BlZWRcXFwiLCAtc3BlZWRYLCAtc3BlZWRZKTtcXG5cXHRcXHRcXHRpZiAoc3BlZWRYID09PSAwICYmIHNwZWVkWSA9PT0gMCkge1xcblxcdFxcdFxcdFxcdHByZy51bmlmb3JtMmYoXFxcInVuaUNlbnRlclxcXCIsIDksIDkpO1xcblxcdFxcdFxcdH0gZWxzZSB7XFxuXFx0XFx0XFx0XFx0bGV0IHggPSBjb250ZXh0LmlucHV0cy5wb2ludGVyLng7XFxuXFx0XFx0XFx0XFx0aWYgKHggPCAwKSB4ID0gLXggKiB4O1xcblxcdFxcdFxcdFxcdGVsc2UgeCAqPSB4O1xcblxcdFxcdFxcdFxcdHggKj0gMC4xMjU7XFxuXFx0XFx0XFx0XFx0cHJnLnVuaWZvcm0yZihcXFwidW5pQ2VudGVyXFxcIiwgeCwgLTEuMSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgdGV4dHVyZUZCID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0XFx0bWFnRmlsdGVyOiBcXFwiTkVBUkVTVFxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRzdG9yYWdlOiB7XFxuXFx0XFx0XFx0Zm9ybWF0OiBpczMyYml0cyA/IFxcXCJSMzJGIC8gUkVEIC8gRkxPQVRcXFwiIDogXFxcIlIxNkYgLyBSRUQgLyBGTE9BVFxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCBmcmFtZWJ1ZmZlciA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdGFudGlBbGlhc2luZzogZmFsc2UsXFxuXFx0XFx0dGV4dHVyZUNvbG9yMDogdGV4dHVyZUZCLFxcblxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0YmxlbmQ6IFxcXCJhZGRcXFwiLFxcblxcdFxcdFxcdFxcdGNoaWxkcmVuOiBbY2xlYXIsIHBhcnRpY2xlc10sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb25zdCBwYWxldHRlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdFxcdHdyYXBSOiBcXFwiQ0xBTVBfVE9fRURHRVxcXCIsXFxuXFx0XFx0XFx0d3JhcFM6IFxcXCJDTEFNUF9UT19FREdFXFxcIixcXG5cXHRcXHRcXHR3cmFwVDogXFxcIkNMQU1QX1RPX0VER0VcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSkubG9hZEJpdG1hcChcXG5cXHRcXHR0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcXFwiIzAwMFxcXCIsIFxcXCIjZjAwXFxcIiwgXFxcIiNmOTJcXFwiLCBcXFwiI2VlM1xcXCIsIFxcXCIjZmY0XFxcIiwgXFxcIiNmZmZcXFwiXSksXFxuXFx0KTtcXG5cXHRjb25zdCBmaWx0ZXJzID0gbmV3IFRnZFBhaW50ZXJGaWx0ZXIoY29udGV4dCwge1xcblxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdFxcdHRleHR1cmU6IGZyYW1lYnVmZmVyLnRleHR1cmVDb2xvcjAsXFxuXFx0XFx0ZmlsdGVyczogW1xcblxcdFxcdFxcdG5ldyBUZ2RGaWx0ZXIoe1xcblxcdFxcdFxcdFxcdHRleHR1cmVzOiB7XFxuXFx0XFx0XFx0XFx0XFx0dGV4UGFsZXR0ZTogcGFsZXR0ZSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCB1ID0gY2xhbXAodGV4dHVyZSh1bmlUZXh0dXJlLCB2YXJVVikuciwgMC4wLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0Ly8gXFxcImZsb2F0IHUyID0gdSAqIHU7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHQvLyBcXFwidSA9IG1peCh1LCB1MiwgdmFyVVYueSAqIDEuMCk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwiRnJhZ0NvbG9yID0gdGV4dHVyZSh0ZXhQYWxldHRlLCB2ZWMyKHUsIHUpKTtcXFwiLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChjbGVhciwgZnJhbWVidWZmZXIsIGZpbHRlcnMpO1xcblxcdGNvbnRleHQucGxheSgpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSBvcHRpb25zPXt7IGFscGhhOiBmYWxzZSB9fSAvPjtcXG59XFxuXFxuZnVuY3Rpb24gbWFrZURhdGFzZXQoY291bnQ6IG51bWJlciwgZHVyYXRpb246IG51bWJlcik6IFRnZERhdGFzZXQge1xcblxcdGNvbnN0IGRhdGFzZXQgPSBuZXcgVGdkRGF0YXNldCh7XFxuXFx0XFx0YXR0UG9zaXRpb246IFxcXCJ2ZWMyXFxcIixcXG5cXHRcXHRhdHRTcGVlZDogXFxcInZlYzJcXFwiLFxcblxcdFxcdGF0dEJpcnRoOiBcXFwiZmxvYXRcXFwiLFxcblxcdFxcdGF0dFJhbmRvbTogXFxcInZlYzJcXFwiLFxcblxcdH0pO1xcblxcdGNvbnN0IGF0dFBvc2l0aW9uOiBudW1iZXJbXSA9IFtdO1xcblxcdGNvbnN0IGF0dFNwZWVkOiBudW1iZXJbXSA9IFtdO1xcblxcdGNvbnN0IGF0dEJpcnRoOiBudW1iZXJbXSA9IFtdO1xcblxcdGNvbnN0IGF0dFJhbmRvbTogbnVtYmVyW10gPSBbXTtcXG5cXHRjb25zdCBybmQgPSAobWluID0gMCwgbWF4ID0gMSkgPT4gdGdkQ2FsY1JhbmRvbShtaW4sIG1heCk7XFxuXFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XFxuXFx0XFx0YXR0UG9zaXRpb24ucHVzaCg5LCA5KTtcXG5cXHRcXHRhdHRTcGVlZC5wdXNoKHJuZCgtMC4xLCArMC4xKSwgcm5kKC0wLjEsICswLjEpKTtcXG5cXHRcXHRhdHRCaXJ0aC5wdXNoKCgtaSAvIGNvdW50KSAqIGR1cmF0aW9uKTtcXG5cXHRcXHRhdHRSYW5kb20ucHVzaChybmQoKSwgcm5kKCkpO1xcblxcdH1cXG5cXHRkYXRhc2V0LnNldChcXFwiYXR0UG9zaXRpb25cXFwiLCBuZXcgRmxvYXQzMkFycmF5KGF0dFBvc2l0aW9uKSk7XFxuXFx0ZGF0YXNldC5zZXQoXFxcImF0dFNwZWVkXFxcIiwgbmV3IEZsb2F0MzJBcnJheShhdHRTcGVlZCkpO1xcblxcdGRhdGFzZXQuc2V0KFxcXCJhdHRCaXJ0aFxcXCIsIG5ldyBGbG9hdDMyQXJyYXkoYXR0QmlydGgpKTtcXG5cXHRkYXRhc2V0LnNldChcXFwiYXR0UmFuZG9tXFxcIiwgbmV3IEZsb2F0MzJBcnJheShhdHRSYW5kb20pKTtcXG5cXHRyZXR1cm4gZGF0YXNldDtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHRnZENhbGNDbGFtcCxcblx0dGdkQ2FsY1JhbmRvbSxcblx0dGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSxcblx0dGdkQ29kZUZ1bmN0aW9uX3Blcmxpbk5vaXNlLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZERhdGFzZXQsXG5cdFRnZEZpbHRlcixcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyRmlsdGVyLFxuXHRUZ2RQYWludGVyRnJhbWVidWZmZXIsXG5cdFRnZFBhaW50ZXJQYXJ0aWNsZXMsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkU2hhZGVyRnJhZ21lbnQsXG5cdFRnZFNoYWRlclZlcnRleCxcblx0VGdkVGV4dHVyZTJELFxuXHRUZ2RUaW1lLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbmNvbnN0IERVUkFUSU9OID0gMTtcblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnN0IGV4dGVuc2lvbnMgPSBbXCJFWFRfY29sb3JfYnVmZmVyX2Zsb2F0XCIsIFwiRVhUX2Zsb2F0X2JsZW5kXCJdO1xuXHRmb3IgKGNvbnN0IG5hbWUgb2YgZXh0ZW5zaW9ucykge1xuXHRcdGNvbnN0IGV4dCA9IGNvbnRleHQuZ2wuZ2V0RXh0ZW5zaW9uKG5hbWUpO1xuXHRcdGlmICghZXh0KSB0aHJvdyBuZXcgRXJyb3IoYEV4dGVuc2lvbiAke25hbWV9IG5vdCBzdXBwb3J0ZWRgKTtcblx0fVxuXG5cdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMCwgMCwgMCwgMV0sIGRlcHRoOiAxIH0pO1xuXHQvLyBjb25zdCBpczMyYml0cyA9IGNvbnRleHQuZXh0ZW5zaW9ucy5FWFRfY29sb3JfYnVmZmVyX2Zsb2F0XG5cdGNvbnN0IGlzMzJiaXRzID0gZmFsc2U7XG5cdGNvbnN0IGRhdGFzZXQ6IFRnZERhdGFzZXQgPSBtYWtlRGF0YXNldChpczMyYml0cyA/IDUwMDAwIDogODAwMDAsIERVUkFUSU9OKTtcblx0Y29uc3QgdmlydHVhbFRpbWUgPSBuZXcgVGdkVGltZSh7IGNvbnRleHQsIHNwZWVkOiAwIH0pO1xuXHRjb25zdCBwYXJ0aWNsZXMgPSBuZXcgVGdkUGFpbnRlclBhcnRpY2xlcyhjb250ZXh0LCB7XG5cdFx0ZGF0YXNldCxcblx0XHRkcmF3TW9kZTogXCJQT0lOVFNcIixcblx0XHRzaGFkZXI6IHtcblx0XHRcdHZlcnQ6IG5ldyBUZ2RTaGFkZXJWZXJ0ZXgoe1xuXHRcdFx0XHRmdW5jdGlvbnM6IHtcblx0XHRcdFx0XHQuLi50Z2RDb2RlRnVuY3Rpb25fcGVybGluTm9pc2UoKSxcblx0XHRcdFx0XHRjb21wdXRlU2l6ZTogW1xuXHRcdFx0XHRcdFx0XCJmbG9hdCBjb21wdXRlU2l6ZShmbG9hdCB4KSB7XCIsXG5cdFx0XHRcdFx0XHRbXG5cdFx0XHRcdFx0XHRcdFwiLy8gMSAtIDQqKCh4LTEpXjItMC41KV4yXCIsXG5cdFx0XHRcdFx0XHRcdFwiZmxvYXQgdCA9IHggLSAxLjA7XCIsXG5cdFx0XHRcdFx0XHRcdFwiZmxvYXQgYSA9IHQgKiB0IC0gMC41O1wiLFxuXHRcdFx0XHRcdFx0XHRcInJldHVybiAxLjAgLSA0LjAgKiBhICogYTtcIixcblx0XHRcdFx0XHRcdF0sXG5cdFx0XHRcdFx0XHRcIn1cIixcblx0XHRcdFx0XHRdLFxuXHRcdFx0XHR9LFxuXHRcdFx0XHR1bmlmb3Jtczoge1xuXHRcdFx0XHRcdHVuaVRpbWU6IFwiZmxvYXRcIixcblx0XHRcdFx0XHR1bmlEZWx0YTogXCJmbG9hdFwiLFxuXHRcdFx0XHRcdHVuaUNlbnRlcjogXCJ2ZWMyXCIsXG5cdFx0XHRcdFx0dW5pU3BlZWQ6IFwidmVjMlwiLFxuXHRcdFx0XHRcdHVuaVNpemU6IFwiZmxvYXRcIixcblx0XHRcdFx0fSxcblx0XHRcdFx0YXR0cmlidXRlczogZGF0YXNldC5nZXRUeXBlUmVjb3JkKCksXG5cdFx0XHRcdHZhcnlpbmc6IHsgdmFyQWxwaGE6IFwiZmxvYXRcIiB9LFxuXHRcdFx0XHRtYWluQ29kZTogW1xuXHRcdFx0XHRcdGBmbG9hdCBsaWZlID0gY2xhbXAoKHVuaVRpbWUgLSBhdHRCaXJ0aCkgKiAkeygxIC8gRFVSQVRJT04pLnRvRml4ZWQoNil9LCAwLjAsIDEuMCk7YCxcblx0XHRcdFx0XHRcInZhckFscGhhID0gMS4wIC0gbGlmZTtcIixcblx0XHRcdFx0XHRcImdsX1Bvc2l0aW9uID0gdmVjNChhdHRQb3NpdGlvbiwgMCwgMSk7XCIsXG5cdFx0XHRcdFx0XCJnbF9Qb2ludFNpemUgPSB1bmlTaXplICogKDAuMiArIC44ICogY29tcHV0ZVNpemUobGlmZSkpO1wiLFxuXHRcdFx0XHRcdFwidmFyUG9zaXRpb24gLT0gYXR0U3BlZWQgKiB1bmlEZWx0YSAqIDIuMCAqICguNzUgKyBsaWZlKTtcIixcblx0XHRcdFx0XHRcImlmIChsaWZlID49IDEuMCkge1wiLFxuXHRcdFx0XHRcdFtcblx0XHRcdFx0XHRcdGB2YXJCaXJ0aCA9IHVuaVRpbWUgKyBhdHRSYW5kb20ueCAqICR7RFVSQVRJT04udG9GaXhlZCgzKX07YCxcblx0XHRcdFx0XHRcdFwidmFyUG9zaXRpb24gPSB1bmlDZW50ZXI7XCIsXG5cdFx0XHRcdFx0XHRcInZhclNwZWVkID0gdW5pU3BlZWQgKiAxZTI7XCIsXG5cdFx0XHRcdFx0XHRcInZlYzIgc2hpZnQgPSAwLjMgKiB2ZWMyKFwiLFxuXHRcdFx0XHRcdFx0W1xuXHRcdFx0XHRcdFx0XHRcInBlcmxpbk5vaXNlKHZlYzMoYXR0UmFuZG9tLnh5LCB1bmlUaW1lKSksXCIsXG5cdFx0XHRcdFx0XHRcdFwicGVybGluTm9pc2UodmVjMyhhdHRSYW5kb20ueXgsIHVuaVRpbWUpKVwiLFxuXHRcdFx0XHRcdFx0XSxcblx0XHRcdFx0XHRcdFwiKTtcIixcblx0XHRcdFx0XHRcdFwidmFyU3BlZWQgKz0gc2hpZnQ7XCIsXG5cdFx0XHRcdFx0XSxcblx0XHRcdFx0XHRcIn1cIixcblx0XHRcdFx0XSxcblx0XHRcdH0pLFxuXHRcdFx0ZnJhZzogbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcblx0XHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XHRcInZlYzIgcCA9IDIuMCAqIChnbF9Qb2ludENvb3JkLnh5IC0gdmVjMiguNSkpO1wiLFxuXHRcdFx0XHRcdFwiZmxvYXQgZGlzdCA9IGRvdChwLCBwKTtcIixcblx0XHRcdFx0XHRcImlmIChkaXN0ID49IDEuMCkgZGlzY2FyZDtcIixcblx0XHRcdFx0XHRgZmxvYXQgdmFsdWUgPSAoMS4wIC8gJHtpczMyYml0cyA/IFwiMjAuMFwiIDogXCI4LjBcIn0pIC8gMjU1LjA7YCxcblx0XHRcdFx0XHRcInZhbHVlICo9IDEuMCAtIGRpc3Q7XCIsXG5cdFx0XHRcdFx0XCJ2YWx1ZSAqPSB2YXJBbHBoYTtcIixcblx0XHRcdFx0XHQvLyBcImZsb2F0IHkgPSAwLjUgKiAoMS4wICsgdmFyUG9zaXRpb24ueSk7XCIsXG5cdFx0XHRcdFx0Ly8gXCJmbG9hdCBoID0gMC4xO1wiLFxuXHRcdFx0XHRcdC8vIFwieSA9IGggKyAoMS4wIC0gaCkgKiB5O1wiLFxuXHRcdFx0XHRcdC8vIFwidmFsdWUgKj0gMS4wIC0geTtcIixcblx0XHRcdFx0XHRcIkZyYWdDb2xvciA9IHZlYzQodmFsdWUsIDAuMCwgMC4wLCAxLjApO1wiLFxuXHRcdFx0XHRdLFxuXHRcdFx0fSksXG5cdFx0fSxcblx0XHRzZXRVbmlmb3JtczogKHsgX3RpbWUsIGRlbHRhLCBwcmcgfSkgPT4ge1xuXHRcdFx0aWYgKHZpcnR1YWxUaW1lLnNwZWVkID09PSAwKSB7XG5cdFx0XHRcdHZpcnR1YWxUaW1lLnJlc2V0KCk7XG5cdFx0XHRcdHZpcnR1YWxUaW1lLnNwZWVkID0gMTtcblx0XHRcdH1cblx0XHRcdHByZy51bmlmb3JtMWYoXCJ1bmlTaXplXCIsIE1hdGgubWluKGNvbnRleHQud2lkdGgsIGNvbnRleHQuaGVpZ2h0KSAvIDQpO1xuXHRcdFx0cHJnLnVuaWZvcm0xZihcInVuaURlbHRhXCIsIGRlbHRhKTtcblx0XHRcdHByZy51bmlmb3JtMWYoXCJ1bmlUaW1lXCIsIHZpcnR1YWxUaW1lLnNlY29uZHMpO1xuXHRcdFx0bGV0IHsgc3BlZWRYLCBzcGVlZFkgfSA9IGNvbnRleHQuaW5wdXRzLnBvaW50ZXI7XG5cdFx0XHRjb25zdCBmYWN0b3IgPSAtMWU1O1xuXHRcdFx0c3BlZWRYICo9IGZhY3Rvcjtcblx0XHRcdHNwZWVkWSA9IGZhY3RvciAqIE1hdGguYWJzKHNwZWVkWSk7XG5cdFx0XHRjb25zdCB0aHJlc2hvbGRZID0gMC4xO1xuXHRcdFx0Y29uc3QgdGhyZXNob2xkWCA9IHRocmVzaG9sZFkgLyAzMjtcblx0XHRcdHNwZWVkWCA9IC10Z2RDYWxjQ2xhbXAoc3BlZWRYLCAtdGhyZXNob2xkWCwgK3RocmVzaG9sZFgpO1xuXHRcdFx0c3BlZWRZID0gdGdkQ2FsY0NsYW1wKHNwZWVkWSwgMCwgK3RocmVzaG9sZFkpICsgMC4wMTtcblx0XHRcdHByZy51bmlmb3JtMmYoXCJ1bmlTcGVlZFwiLCAtc3BlZWRYLCAtc3BlZWRZKTtcblx0XHRcdGlmIChzcGVlZFggPT09IDAgJiYgc3BlZWRZID09PSAwKSB7XG5cdFx0XHRcdHByZy51bmlmb3JtMmYoXCJ1bmlDZW50ZXJcIiwgOSwgOSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRsZXQgeCA9IGNvbnRleHQuaW5wdXRzLnBvaW50ZXIueDtcblx0XHRcdFx0aWYgKHggPCAwKSB4ID0gLXggKiB4O1xuXHRcdFx0XHRlbHNlIHggKj0geDtcblx0XHRcdFx0eCAqPSAwLjEyNTtcblx0XHRcdFx0cHJnLnVuaWZvcm0yZihcInVuaUNlbnRlclwiLCB4LCAtMS4xKTtcblx0XHRcdH1cblx0XHR9LFxuXHR9KTtcblx0Y29uc3QgdGV4dHVyZUZCID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0cGFyYW1zOiB7XG5cdFx0XHRtaW5GaWx0ZXI6IFwiTkVBUkVTVFwiLFxuXHRcdFx0bWFnRmlsdGVyOiBcIk5FQVJFU1RcIixcblx0XHR9LFxuXHRcdHN0b3JhZ2U6IHtcblx0XHRcdGZvcm1hdDogaXMzMmJpdHMgPyBcIlIzMkYgLyBSRUQgLyBGTE9BVFwiIDogXCJSMTZGIC8gUkVEIC8gRkxPQVRcIixcblx0XHR9LFxuXHR9KTtcblx0Y29uc3QgZnJhbWVidWZmZXIgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcblx0XHRhbnRpQWxpYXNpbmc6IGZhbHNlLFxuXHRcdHRleHR1cmVDb2xvcjA6IHRleHR1cmVGQixcblx0XHRjaGlsZHJlbjogW1xuXHRcdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRcdGJsZW5kOiBcImFkZFwiLFxuXHRcdFx0XHRjaGlsZHJlbjogW2NsZWFyLCBwYXJ0aWNsZXNdLFxuXHRcdFx0fSksXG5cdFx0XSxcblx0fSk7XG5cdGNvbnN0IHBhbGV0dGUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcblx0XHRwYXJhbXM6IHtcblx0XHRcdG1pbkZpbHRlcjogXCJMSU5FQVJcIixcblx0XHRcdG1hZ0ZpbHRlcjogXCJMSU5FQVJcIixcblx0XHRcdHdyYXBSOiBcIkNMQU1QX1RPX0VER0VcIixcblx0XHRcdHdyYXBTOiBcIkNMQU1QX1RPX0VER0VcIixcblx0XHRcdHdyYXBUOiBcIkNMQU1QX1RPX0VER0VcIixcblx0XHR9LFxuXHR9KS5sb2FkQml0bWFwKFxuXHRcdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUoW1wiIzAwMFwiLCBcIiNmMDBcIiwgXCIjZjkyXCIsIFwiI2VlM1wiLCBcIiNmZjRcIiwgXCIjZmZmXCJdKSxcblx0KTtcblx0Y29uc3QgZmlsdGVycyA9IG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcblx0XHRmbGlwWTogdHJ1ZSxcblx0XHR0ZXh0dXJlOiBmcmFtZWJ1ZmZlci50ZXh0dXJlQ29sb3IwLFxuXHRcdGZpbHRlcnM6IFtcblx0XHRcdG5ldyBUZ2RGaWx0ZXIoe1xuXHRcdFx0XHR0ZXh0dXJlczoge1xuXHRcdFx0XHRcdHRleFBhbGV0dGU6IHBhbGV0dGUsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xuXHRcdFx0XHRcdFwiZmxvYXQgdSA9IGNsYW1wKHRleHR1cmUodW5pVGV4dHVyZSwgdmFyVVYpLnIsIDAuMCwgMS4wKTtcIixcblx0XHRcdFx0XHQvLyBcImZsb2F0IHUyID0gdSAqIHU7XCIsXG5cdFx0XHRcdFx0Ly8gXCJ1ID0gbWl4KHUsIHUyLCB2YXJVVi55ICogMS4wKTtcIixcblx0XHRcdFx0XHRcIkZyYWdDb2xvciA9IHRleHR1cmUodGV4UGFsZXR0ZSwgdmVjMih1LCB1KSk7XCIsXG5cdFx0XHRcdF0sXG5cdFx0XHR9KSxcblx0XHRdLFxuXHR9KTtcblx0Y29udGV4dC5hZGQoY2xlYXIsIGZyYW1lYnVmZmVyLCBmaWx0ZXJzKTtcblx0Y29udGV4dC5wbGF5KCk7XG59XG4vLyAjZW5kXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSBvcHRpb25zPXt7IGFscGhhOiBmYWxzZSB9fSAvPjtcbn1cblxuZnVuY3Rpb24gbWFrZURhdGFzZXQoY291bnQ6IG51bWJlciwgZHVyYXRpb246IG51bWJlcik6IFRnZERhdGFzZXQge1xuXHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoe1xuXHRcdGF0dFBvc2l0aW9uOiBcInZlYzJcIixcblx0XHRhdHRTcGVlZDogXCJ2ZWMyXCIsXG5cdFx0YXR0QmlydGg6IFwiZmxvYXRcIixcblx0XHRhdHRSYW5kb206IFwidmVjMlwiLFxuXHR9KTtcblx0Y29uc3QgYXR0UG9zaXRpb246IG51bWJlcltdID0gW107XG5cdGNvbnN0IGF0dFNwZWVkOiBudW1iZXJbXSA9IFtdO1xuXHRjb25zdCBhdHRCaXJ0aDogbnVtYmVyW10gPSBbXTtcblx0Y29uc3QgYXR0UmFuZG9tOiBudW1iZXJbXSA9IFtdO1xuXHRjb25zdCBybmQgPSAobWluID0gMCwgbWF4ID0gMSkgPT4gdGdkQ2FsY1JhbmRvbShtaW4sIG1heCk7XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuXHRcdGF0dFBvc2l0aW9uLnB1c2goOSwgOSk7XG5cdFx0YXR0U3BlZWQucHVzaChybmQoLTAuMSwgKzAuMSksIHJuZCgtMC4xLCArMC4xKSk7XG5cdFx0YXR0QmlydGgucHVzaCgoLWkgLyBjb3VudCkgKiBkdXJhdGlvbik7XG5cdFx0YXR0UmFuZG9tLnB1c2gocm5kKCksIHJuZCgpKTtcblx0fVxuXHRkYXRhc2V0LnNldChcImF0dFBvc2l0aW9uXCIsIG5ldyBGbG9hdDMyQXJyYXkoYXR0UG9zaXRpb24pKTtcblx0ZGF0YXNldC5zZXQoXCJhdHRTcGVlZFwiLCBuZXcgRmxvYXQzMkFycmF5KGF0dFNwZWVkKSk7XG5cdGRhdGFzZXQuc2V0KFwiYXR0QmlydGhcIiwgbmV3IEZsb2F0MzJBcnJheShhdHRCaXJ0aCkpO1xuXHRkYXRhc2V0LnNldChcImF0dFJhbmRvbVwiLCBuZXcgRmxvYXQzMkFycmF5KGF0dFJhbmRvbSkpO1xuXHRyZXR1cm4gZGF0YXNldDtcbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwidGdkQ2FsY0NsYW1wIiwidGdkQ2FsY1JhbmRvbSIsInRnZENhbnZhc0NyZWF0ZVBhbGV0dGUiLCJ0Z2RDb2RlRnVuY3Rpb25fcGVybGluTm9pc2UiLCJUZ2REYXRhc2V0IiwiVGdkRmlsdGVyIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlckZpbHRlciIsIlRnZFBhaW50ZXJGcmFtZWJ1ZmZlciIsIlRnZFBhaW50ZXJQYXJ0aWNsZXMiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RTaGFkZXJGcmFnbWVudCIsIlRnZFNoYWRlclZlcnRleCIsIlRnZFRleHR1cmUyRCIsIlRnZFRpbWUiLCJWaWV3IiwiRFVSQVRJT04iLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImV4dGVuc2lvbnMiLCJfaXRlcmF0b3JFcnJvciIsIm5hbWUiLCJleHQiLCJFcnJvciIsImNsZWFyIiwiaXMzMmJpdHMiLCJkYXRhc2V0IiwibWFrZURhdGFzZXQiLCJ2aXJ0dWFsVGltZSIsInBhcnRpY2xlcyIsInNldFVuaWZvcm1zIiwiX3RpbWUiLCJkZWx0YSIsInByZyIsIk1hdGgiLCJfY29udGV4dF9pbnB1dHNfcG9pbnRlciIsInNwZWVkWCIsInNwZWVkWSIsImZhY3RvciIsInRocmVzaG9sZFkiLCJ0aHJlc2hvbGRYIiwieCIsInRleHR1cmVGQiIsImZyYW1lYnVmZmVyIiwicGFsZXR0ZSIsImZpbHRlcnMiLCJjb3VudCIsImR1cmF0aW9uIiwiYXR0UG9zaXRpb24iLCJhdHRTcGVlZCIsImF0dEJpcnRoIiwiYXR0UmFuZG9tIiwicm5kIiwibWluIiwibWF4IiwiaSIsIkZsb2F0MzJBcnJheSIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNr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