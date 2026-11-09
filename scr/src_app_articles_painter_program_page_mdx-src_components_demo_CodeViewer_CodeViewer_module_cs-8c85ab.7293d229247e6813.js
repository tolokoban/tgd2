"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_program_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-8c85ab"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
6894(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "fnt/Fuzar_GX.5512f2ffa5ec804b.woff2";

},
92615(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/dust.ed99f4c072b755ed.webp";

},
92086(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/screen.e72f494bd8231b3a.glb";

},
46046(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negX.06700db9529bcdaa.webp";

},
87481(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negY.0ad6cb962161f9c0.webp";

},
28092(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negZ.c885d7942bfe9275.webp";

},
43210(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posX.0e7bfde54d53d335.webp";

},
10741(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posY.055e2c3215eea55e.webp";

},
71336(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posZ.cf4d6e1fd96419ea.webp";

},
32360(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _main_demo__rspack_import_2 = __webpack_require__(93566);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(context: TgdContext) {\n\tcontext.camera.transfo.distance = 10;\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst uniformCamera = new TgdUniformBufferObject(context, {\n\t\tuniforms: {\n\t\t\tuniModelViewMatrix: \"mat4\",\n\t\t\tuniProjectionMatrix: \"mat4\",\n\t\t},\n\t});\n\tconst uniformPixels = new TgdUniformBufferObject(context, {\n\t\tuniforms: {\n\t\t\tuniPixels: \"vec2\",\n\t\t},\n\t});\n\tconst uniPixels = new TgdVec2();\n\tconst painter = new TgdPainterProgram(context, {\n\t\tdrawMode: \"TRIANGLE_STRIP\",\n\t\tuniforms: {\n\t\t\tuniformCamera,\n\t\t\tuniformPixels,\n\t\t},\n\t\tvarying: {\n\t\t\tvarColor: \"vec4\",\n\t\t},\n\t\tdataset: [\n\t\t\t{\n\t\t\t\tattribs: {\n\t\t\t\t\tattPos: {\n\t\t\t\t\t\ttype: \"vec2\",\n\t\t\t\t\t\tdata: new Float32Array([+1, 0, +1, +1, -1, 0, -1, +1]),\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t},\n\t\t\t{\n\t\t\t\tdivisor: 1,\n\t\t\t\tattribs: {\n\t\t\t\t\tattVec: {\n\t\t\t\t\t\ttype: \"vec3\",\n\t\t\t\t\t\tdata: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]),\n\t\t\t\t\t},\n\t\t\t\t\tattCol: {\n\t\t\t\t\t\ttype: \"vec3\",\n\t\t\t\t\t\tdata: new Float32Array([1, 0.2, 0.2, 0.2, 1, 0.2, 0.2, 0.2, 1]),\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t},\n\t\t],\n\t\tvert: {\n\t\t\tmainCode: [\n\t\t\t\t\"varColor = vec4(attCol, 1.0);\",\n\t\t\t\t\"vec4 point = uniProjectionMatrix * uniModelViewMatrix * vec4(attVec, 1.0);\",\n\t\t\t\t\"vec2 radial = normalize(vec2(-point.y, point.x)) * uniPixels * point.w;\",\n\t\t\t\t\"point.xy *= attPos.y;\",\n\t\t\t\t\"point.xy += radial * attPos.x;\",\n\t\t\t\t\"gl_Position = point;\",\n\t\t\t],\n\t\t},\n\t\tfrag: {\n\t\t\tmainCode: [\"FragColor = varColor;\"],\n\t\t},\n\t\tstate: {\n\t\t\tdepth: \"less\",\n\t\t\tblend: \"off\",\n\t\t\tcull: \"off\",\n\t\t},\n\t\tonDelete: () => {\n\t\t\tuniformCamera.delete();\n\t\t\tuniformPixels.delete();\n\t\t},\n\t});\n\tcontext.add(\n\t\t() => {\n\t\t\tconst { camera } = context;\n\t\t\tuniformCamera.values.uniModelViewMatrix = camera.matrixModelView;\n\t\t\tuniformCamera.values.uniProjectionMatrix = camera.matrixProjection;\n\t\t\tconst thickness = 2;\n\t\t\tuniPixels.x = thickness / context.width;\n\t\t\tuniPixels.y = thickness / context.height;\n\t\t\tuniformPixels.values.uniPixels = uniPixels;\n\t\t},\n\t\tclear,\n\t\tpainter,\n\t\t// new TgdPainterState(context, {\n\t\t//     depth: \"less\",\n\t\t//     children: [new TgdPainterMesh(context)],\n\t\t// }),\n\t);\n\tcontext.paint();\n\tpainter.debug();\n}"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterProgram,\n\tTgdPainterState,\n\tTgdUniformBufferObject,\n\tTgdVec2,\n} from \"@tolokoban/tgd\";\n\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(context: TgdContext) {\n\tcontext.camera.transfo.distance = 10;\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst uniformCamera = new TgdUniformBufferObject(context, {\n\t\tuniforms: {\n\t\t\tuniModelViewMatrix: \"mat4\",\n\t\t\tuniProjectionMatrix: \"mat4\",\n\t\t},\n\t});\n\tconst uniformPixels = new TgdUniformBufferObject(context, {\n\t\tuniforms: {\n\t\t\tuniPixels: \"vec2\",\n\t\t},\n\t});\n\tconst uniPixels = new TgdVec2();\n\tconst painter = new TgdPainterProgram(context, {\n\t\tdrawMode: \"TRIANGLE_STRIP\",\n\t\tuniforms: {\n\t\t\tuniformCamera,\n\t\t\tuniformPixels,\n\t\t},\n\t\tvarying: {\n\t\t\tvarColor: \"vec4\",\n\t\t},\n\t\tdataset: [\n\t\t\t{\n\t\t\t\tattribs: {\n\t\t\t\t\tattPos: {\n\t\t\t\t\t\ttype: \"vec2\",\n\t\t\t\t\t\tdata: new Float32Array([+1, 0, +1, +1, -1, 0, -1, +1]),\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t},\n\t\t\t{\n\t\t\t\tdivisor: 1,\n\t\t\t\tattribs: {\n\t\t\t\t\tattVec: {\n\t\t\t\t\t\ttype: \"vec3\",\n\t\t\t\t\t\tdata: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]),\n\t\t\t\t\t},\n\t\t\t\t\tattCol: {\n\t\t\t\t\t\ttype: \"vec3\",\n\t\t\t\t\t\tdata: new Float32Array([1, 0.2, 0.2, 0.2, 1, 0.2, 0.2, 0.2, 1]),\n\t\t\t\t\t},\n\t\t\t\t},\n\t\t\t},\n\t\t],\n\t\tvert: {\n\t\t\tmainCode: [\n\t\t\t\t\"varColor = vec4(attCol, 1.0);\",\n\t\t\t\t\"vec4 point = uniProjectionMatrix * uniModelViewMatrix * vec4(attVec, 1.0);\",\n\t\t\t\t\"vec2 radial = normalize(vec2(-point.y, point.x)) * uniPixels * point.w;\",\n\t\t\t\t\"point.xy *= attPos.y;\",\n\t\t\t\t\"point.xy += radial * attPos.x;\",\n\t\t\t\t\"gl_Position = point;\",\n\t\t\t],\n\t\t},\n\t\tfrag: {\n\t\t\tmainCode: [\"FragColor = varColor;\"],\n\t\t},\n\t\tstate: {\n\t\t\tdepth: \"less\",\n\t\t\tblend: \"off\",\n\t\t\tcull: \"off\",\n\t\t},\n\t\tonDelete: () => {\n\t\t\tuniformCamera.delete();\n\t\t\tuniformPixels.delete();\n\t\t},\n\t});\n\tcontext.add(\n\t\t() => {\n\t\t\tconst { camera } = context;\n\t\t\tuniformCamera.values.uniModelViewMatrix = camera.matrixModelView;\n\t\t\tuniformCamera.values.uniProjectionMatrix = camera.matrixProjection;\n\t\t\tconst thickness = 2;\n\t\t\tuniPixels.x = thickness / context.width;\n\t\t\tuniPixels.y = thickness / context.height;\n\t\t\tuniformPixels.values.uniPixels = uniPixels;\n\t\t},\n\t\tclear,\n\t\tpainter,\n\t\t// new TgdPainterState(context, {\n\t\t//     depth: \"less\",\n\t\t//     children: [new TgdPainterMesh(context)],\n\t\t// }),\n\t);\n\tcontext.paint();\n\tpainter.debug();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo\n\t\t\twidth=\"512px\"\n\t\t\theight=\"512px\"\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t}}\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/main.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/main.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/main.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
93566(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);



// #begin
function init(context) {
    context.camera.transfo.distance = 10;
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0,
            0,
            0,
            1
        ],
        depth: 1
    });
    var uniformCamera = new _tolokoban_tgd__rspack_import_1.TgdUniformBufferObject(context, {
        uniforms: {
            uniModelViewMatrix: "mat4",
            uniProjectionMatrix: "mat4"
        }
    });
    var uniformPixels = new _tolokoban_tgd__rspack_import_1.TgdUniformBufferObject(context, {
        uniforms: {
            uniPixels: "vec2"
        }
    });
    var uniPixels = new _tolokoban_tgd__rspack_import_1.TgdVec2();
    var painter = new _tolokoban_tgd__rspack_import_1.TgdPainterProgram(context, {
        drawMode: "TRIANGLE_STRIP",
        uniforms: {
            uniformCamera: uniformCamera,
            uniformPixels: uniformPixels
        },
        varying: {
            varColor: "vec4"
        },
        dataset: [
            {
                attribs: {
                    attPos: {
                        type: "vec2",
                        data: new Float32Array([
                            +1,
                            0,
                            +1,
                            +1,
                            -1,
                            0,
                            -1,
                            +1
                        ])
                    }
                }
            },
            {
                divisor: 1,
                attribs: {
                    attVec: {
                        type: "vec3",
                        data: new Float32Array([
                            1,
                            0,
                            0,
                            0,
                            1,
                            0,
                            0,
                            0,
                            1
                        ])
                    },
                    attCol: {
                        type: "vec3",
                        data: new Float32Array([
                            1,
                            0.2,
                            0.2,
                            0.2,
                            1,
                            0.2,
                            0.2,
                            0.2,
                            1
                        ])
                    }
                }
            }
        ],
        vert: {
            mainCode: [
                "varColor = vec4(attCol, 1.0);",
                "vec4 point = uniProjectionMatrix * uniModelViewMatrix * vec4(attVec, 1.0);",
                "vec2 radial = normalize(vec2(-point.y, point.x)) * uniPixels * point.w;",
                "point.xy *= attPos.y;",
                "point.xy += radial * attPos.x;",
                "gl_Position = point;"
            ]
        },
        frag: {
            mainCode: [
                "FragColor = varColor;"
            ]
        },
        state: {
            depth: "less",
            blend: "off",
            cull: "off"
        },
        onDelete: function onDelete() {
            uniformCamera.delete();
            uniformPixels.delete();
        }
    });
    context.add(function() {
        var camera = context.camera;
        uniformCamera.values.uniModelViewMatrix = camera.matrixModelView;
        uniformCamera.values.uniProjectionMatrix = camera.matrixProjection;
        var thickness = 2;
        uniPixels.x = thickness / context.width;
        uniPixels.y = thickness / context.height;
        uniformPixels.values.uniPixels = uniPixels;
    }, clear, painter);
    context.paint();
    painter.debug();
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        gizmo: true,
        width: "512px",
        height: "512px",
        controller: {
            inertiaOrbit: 1000
        },
        options: {
            preserveDrawingBuffer: true
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/main.demo/main.demo.tsx",
        lineNumber: 111,
        columnNumber: 3
    }, this);
}


},
35740(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _matrix_demo__rspack_import_2 = __webpack_require__(80830);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tcontext.camera.transfo.setPosition(0, 2, 0);\n\tcontext.camera.fitSpaceAtTarget(9, 7);\n\tconst clear = new TgdPainterClear(context, {\n\t\tdepth: 1,\n\t});\n\tconst uniformCamera = new TgdUniformBufferObjectCamera(context);\n\tconst imageLetters = assets.image.letters;\n\tconst imageDust = assets.image.dust;\n\tconst cameraSkybox = context.camera.clone();\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.imagePosX,\n\t\timagePosY: assets.image.imagePosY,\n\t\timagePosZ: assets.image.imagePosZ,\n\t\timageNegX: assets.image.imageNegX,\n\t\timageNegY: assets.image.imageNegY,\n\t\timageNegZ: assets.image.imageNegZ,\n\t});\n\tconst painterSkybox = new TgdPainterSkybox(context, {\n\t\ttint: [0.4, 0.4, 0.4, 1],\n\t\tcamera: cameraSkybox,\n\t\ttexture: skybox,\n\t});\n\tconst painterScreen = new PainterScreen(context, {\n\t\tuniformCamera,\n\t\timageLetters,\n\t\timageDust,\n\t\tassetScreen: assets.glb.screen,\n\t\tskybox,\n\t});\n\tconst geometry = assets.glb.screen.makeGeometry({\n\t\tmeshIndex: \"Mesh\",\n\t});\n\tconst material = new TgdMaterialGlobal({\n\t\tambientColor: skybox,\n\t});\n\tconst foot = new TgdPainterMesh(context, {\n\t\tgeometry,\n\t\tmaterial,\n\t});\n\tcontext.add(\n\t\tpainterSkybox,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tchildren: [clear, foot, painterScreen],\n\t\t}),\n\t\t(time) => {\n\t\t\tconst angX = Math.abs(10 * Math.sin(time * 0.341));\n\t\t\tconst angY = 30 * Math.sin(time * 0.5);\n\t\t\tcontext.camera.transfo.setEulerRotation(angX, angY, 0);\n\t\t\tcameraSkybox.zoom = 0.3;\n\t\t\tcameraSkybox.transfo.setEulerRotation(angX, angY + 160, 0);\n\t\t},\n\t);\n\tcontext.play();"
};
var FULL = "import {\n\ttgdCanvasCreateWithContext2D,\n\ttype TgdContext,\n\ttype TgdDataGlb,\n\ttgdLoadFont,\n\tTgdMaterialGlobal,\n\tTgdPainter,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterProgram,\n\tTgdPainterSkybox,\n\tTgdPainterState,\n\tTgdTexture2D,\n\tTgdTextureCube,\n\tTgdUniformBufferObject,\n\tTgdUniformBufferObjectCamera,\n\ttype WebglImage,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport ScreenURL from \"./screen.glb\";\nimport DustURL from \"./dust.webp\";\nimport FuzarFontURL from \"./Fuzar_GX.woff2\";\nimport imagePosX from \"@/assets/cubemap/1024/electric-board/posX.webp\"; // +X\nimport imagePosY from \"@/assets/cubemap/1024/electric-board/posY.webp\"; // +Y\nimport imagePosZ from \"@/assets/cubemap/1024/electric-board/posZ.webp\"; // +Z\nimport imageNegX from \"@/assets/cubemap/1024/electric-board/negX.webp\"; // -X\nimport imageNegY from \"@/assets/cubemap/1024/electric-board/negY.webp\"; // -Y\nimport imageNegZ from \"@/assets/cubemap/1024/electric-board/negZ.webp\"; // -Z\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.transfo.setPosition(0, 2, 0);\n\tcontext.camera.fitSpaceAtTarget(9, 7);\n\tconst clear = new TgdPainterClear(context, {\n\t\tdepth: 1,\n\t});\n\tconst uniformCamera = new TgdUniformBufferObjectCamera(context);\n\tconst imageLetters = assets.image.letters;\n\tconst imageDust = assets.image.dust;\n\tconst cameraSkybox = context.camera.clone();\n\tconst skybox = new TgdTextureCube(context, {\n\t\timagePosX: assets.image.imagePosX,\n\t\timagePosY: assets.image.imagePosY,\n\t\timagePosZ: assets.image.imagePosZ,\n\t\timageNegX: assets.image.imageNegX,\n\t\timageNegY: assets.image.imageNegY,\n\t\timageNegZ: assets.image.imageNegZ,\n\t});\n\tconst painterSkybox = new TgdPainterSkybox(context, {\n\t\ttint: [0.4, 0.4, 0.4, 1],\n\t\tcamera: cameraSkybox,\n\t\ttexture: skybox,\n\t});\n\tconst painterScreen = new PainterScreen(context, {\n\t\tuniformCamera,\n\t\timageLetters,\n\t\timageDust,\n\t\tassetScreen: assets.glb.screen,\n\t\tskybox,\n\t});\n\tconst geometry = assets.glb.screen.makeGeometry({\n\t\tmeshIndex: \"Mesh\",\n\t});\n\tconst material = new TgdMaterialGlobal({\n\t\tambientColor: skybox,\n\t});\n\tconst foot = new TgdPainterMesh(context, {\n\t\tgeometry,\n\t\tmaterial,\n\t});\n\tcontext.add(\n\t\tpainterSkybox,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tchildren: [clear, foot, painterScreen],\n\t\t}),\n\t\t(time) => {\n\t\t\tconst angX = Math.abs(10 * Math.sin(time * 0.341));\n\t\t\tconst angY = 30 * Math.sin(time * 0.5);\n\t\t\tcontext.camera.transfo.setEulerRotation(angX, angY, 0);\n\t\t\tcameraSkybox.zoom = 0.3;\n\t\t\tcameraSkybox.transfo.setEulerRotation(angX, angY + 160, 0);\n\t\t},\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t}}\n\t\t\toptions={{\n\t\t\t\tpreserveDrawingBuffer: true,\n\t\t\t}}\n\t\t\tassets={{\n\t\t\t\tglb: { screen: ScreenURL },\n\t\t\t\timage: {\n\t\t\t\t\tdust: DustURL,\n\t\t\t\t\timagePosX,\n\t\t\t\t\timagePosY,\n\t\t\t\t\timagePosZ,\n\t\t\t\t\timageNegX,\n\t\t\t\t\timageNegY,\n\t\t\t\t\timageNegZ,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n\ninterface PainterScreenOptions {\n\timageLetters: WebglImage;\n\timageDust: WebglImage;\n\tuniformCamera: TgdUniformBufferObjectCamera;\n\tassetScreen: TgdDataGlb;\n\tskybox: TgdTextureCube;\n}\n\nclass PainterScreen extends TgdPainter {\n\tprivate readonly textureLetters: TgdTexture2D;\n\tprivate readonly textureDust: TgdTexture2D;\n\tprivate readonly program: TgdPainterProgram;\n\tprivate readonly uniformBlock: TgdUniformBufferObject<\"uniTime\">;\n\n\tconstructor(\n\t\tpublic readonly context: TgdContext,\n\t\t{ uniformCamera, imageDust, assetScreen, skybox }: PainterScreenOptions,\n\t) {\n\t\tsuper();\n\t\tconst W = 3;\n\t\tconst H = 2;\n\t\tconst elements = assetScreen.getMeshPrimitiveIndices(\"Screen\");\n\t\tconst dataset = assetScreen.makeDataset({\n\t\t\tmeshIndex: \"Screen\",\n\t\t});\n\t\tdataset.debug();\n\t\tconst uniformBlock = new TgdUniformBufferObject(context, {\n\t\t\tuniforms: {\n\t\t\t\tuniTime: \"float\",\n\t\t\t},\n\t\t});\n\t\tthis.uniformBlock = uniformBlock;\n\t\tthis.textureLetters = new TgdTexture2D(context, {\n\t\t\tparams: {\n\t\t\t\tmagFilter: \"LINEAR\",\n\t\t\t\tminFilter: \"LINEAR\",\n\t\t\t\twrapR: \"REPEAT\",\n\t\t\t\twrapS: \"REPEAT\",\n\t\t\t\twrapT: \"REPEAT\",\n\t\t\t},\n\t\t});\n\t\tconst scale = 512;\n\t\tconst { ctx, canvas } = tgdCanvasCreateWithContext2D(\n\t\t\tW * scale,\n\t\t\tH * scale * 2,\n\t\t);\n\t\tthis.initCanvas(canvas, ctx);\n\t\tthis.loadFont(canvas, ctx);\n\t\tthis.textureDust = new TgdTexture2D(context).loadBitmap(imageDust);\n\t\tthis.program = new TgdPainterProgram(context, {\n\t\t\tdrawMode: \"TRIANGLES\",\n\t\t\tstate: {\n\t\t\t\tblend: \"add\",\n\t\t\t\tcull: \"off\",\n\t\t\t},\n\t\t\tuniforms: { uniformCamera, uniformBlock },\n\t\t\tdataset,\n\t\t\telements,\n\t\t\ttextures: {\n\t\t\t\tuniTextureLetters: this.textureLetters,\n\t\t\t\tuniTextureDust: this.textureDust,\n\t\t\t\tuniTextureSkybox: skybox,\n\t\t\t},\n\t\t\tvarying: {\n\t\t\t\tvarUV: \"vec2\",\n\t\t\t\tvarNormal: \"vec3\",\n\t\t\t\tvarPosition: \"vec4\",\n\t\t\t},\n\t\t\tvert: {\n\t\t\t\tmainCode: [\n\t\t\t\t\t\"varNormal = NORMAL;\",\n\t\t\t\t\t\"varUV = TEXCOORD_0;\",\n\t\t\t\t\t\"varPosition = vec4(POSITION, 1.0);\",\n\t\t\t\t\t\"gl_Position = uniProjectionMatrix * uniModelViewMatrix * varPosition;\",\n\t\t\t\t],\n\t\t\t},\n\t\t\tfrag: {\n\t\t\t\tmainCode: [\n\t\t\t\t\t\"vec4 color = texture(uniTextureLetters, vec2(1.0, .5) * varUV + vec2(0, 0.05 * uniTime));\",\n\t\t\t\t\t\"float dist = fract(uniTime) - fract(varUV.y);\",\n\t\t\t\t\t\"if (dist < 0.0) dist += 1.0;\",\n\t\t\t\t\t\"dist = 1.0 / (6.0 * dist);\",\n\t\t\t\t\t\"color.rgb *= dist * (gl_FrontFacing ? 1.0 : 0.15);\",\n\t\t\t\t\t\"color.rgb *= texture(uniTextureDust, varUV).r;\",\n\t\t\t\t\t\"FragColor = color;\",\n\t\t\t\t\t\"if (!gl_FrontFacing) return;\",\n\t\t\t\t\t\"vec3 N = normalize(varNormal);\",\n\t\t\t\t\t\"vec3 V = normalize(uniCameraPosition - varPosition.xyz);\",\n\t\t\t\t\t\"vec3 R = reflect(-V, N);\",\n\t\t\t\t\t\"vec3 specular = textureLod(uniTextureSkybox, R, 0.0).rgb;\",\n\t\t\t\t\t\"specular = pow(specular, vec3(5.0));\",\n\t\t\t\t\t\"FragColor.rgb += specular * .5;\",\n\t\t\t\t],\n\t\t\t},\n\t\t});\n\t}\n\n\tdelete() {\n\t\tthis.textureLetters.delete();\n\t\tthis.program.delete();\n\t}\n\n\tpaint(time: number, delta: number) {\n\t\tthis.uniformBlock.values.uniTime = time;\n\t\tthis.program.paint(time, delta);\n\t}\n\n\tprivate initCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {\n\t\tconst { width, height } = canvas;\n\t\tconst text = \"Loading...\";\n\t\tctx.font = `bold ${width / 7}px monospace`;\n\t\tconst measure = ctx.measureText(text);\n\t\tctx.fillStyle = \"#3e3\";\n\t\tconst h = height / 5;\n\t\tconst x = (width - measure.width) / 2;\n\t\tfor (let y = h; y < height; y += h) {\n\t\t\tctx.fillText(text, x, y);\n\t\t}\n\t\tthis.textureLetters.loadBitmap(canvas);\n\t}\n\n\tprivate loadFont(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {\n\t\ttgdLoadFont(\"Fuzar\", FuzarFontURL).then(() => {\n\t\t\tconst { width, height } = canvas;\n\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\tconst fontSize = width / 8;\n\t\t\tconst margin = fontSize / 3;\n\t\t\tctx.font = `italic ${fontSize}px Fuzar`;\n\t\t\tctx.fillStyle = \"#3e3\";\n\t\t\tlet x = margin;\n\t\t\tlet y = fontSize * 3;\n\t\t\tlet bold = false;\n\t\t\tlet italic = false;\n\t\t\tconst text = `*Fuzar is the best font ever made in this world of madness. It was engineered by an unknown _genius hidden in a swiss city called Geneva. \"0123456789\"`;\n\t\t\tfor (const word of text.split(\" \")) {\n\t\t\t\titalic = false;\n\t\t\t\tbold = false;\n\t\t\t\tif (word.startsWith(\"_\")) italic = true;\n\t\t\t\tif (word.startsWith(\"*\")) italic = false;\n\t\t\t\tconst cleanWord = removeStyle(word);\n\t\t\t\tctx.font = `${bold ? \"bold \" : \"\"}${italic ? \"italic \" : \"\"} ${fontSize}px Fuzar`;\n\t\t\t\tconst measure = ctx.measureText(`${cleanWord} `);\n\t\t\t\tif (x > width - measure.width - 2 * margin) {\n\t\t\t\t\tx = margin;\n\t\t\t\t\ty += fontSize;\n\t\t\t\t}\n\t\t\t\tctx.fillText(cleanWord, x, y);\n\t\t\t\tx += measure.width;\n\t\t\t}\n\t\t\tctx.lineWidth = 0.5;\n\t\t\tctx.strokeStyle = \"#5f57\";\n\t\t\tfor (let h = 0; h < height; h += fontSize / 8) {\n\t\t\t\tconst y = Math.floor(h) + 0.5;\n\t\t\t\tctx.beginPath();\n\t\t\t\tctx.moveTo(0, y);\n\t\t\t\tctx.lineTo(width, y);\n\t\t\t\tctx.stroke();\n\t\t\t}\n\t\t\tthis.textureLetters.loadBitmap(canvas);\n\t\t\tthis.context.paint();\n\t\t});\n\t}\n}\n\nfunction removeStyle(word: string) {\n\twhile (\"*_\".includes(word.charAt(0))) word = word.slice(1);\n\treturn word;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_matrix_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/matrix.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/matrix.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/matrix.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
80830(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _screen_glb__rspack_import_3 = __webpack_require__(92086);
/* import */ var _dust_webp__rspack_import_4 = __webpack_require__(92615);
/* import */ var _Fuzar_GX_woff2__rspack_import_5 = __webpack_require__(6894);
/* import */ var _assets_cubemap_1024_electric_board_posX_webp__rspack_import_6 = __webpack_require__(43210);
/* import */ var _assets_cubemap_1024_electric_board_posY_webp__rspack_import_7 = __webpack_require__(10741);
/* import */ var _assets_cubemap_1024_electric_board_posZ_webp__rspack_import_8 = __webpack_require__(71336);
/* import */ var _assets_cubemap_1024_electric_board_negX_webp__rspack_import_9 = __webpack_require__(46046);
/* import */ var _assets_cubemap_1024_electric_board_negY_webp__rspack_import_10 = __webpack_require__(87481);
/* import */ var _assets_cubemap_1024_electric_board_negZ_webp__rspack_import_11 = __webpack_require__(28092);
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






 // +X
 // +Y
 // +Z
 // -X
 // -Y
 // -Z
function init(context, assets) {
    // #begin
    context.camera.transfo.setPosition(0, 2, 0);
    context.camera.fitSpaceAtTarget(9, 7);
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        depth: 1
    });
    var uniformCamera = new _tolokoban_tgd__rspack_import_1.TgdUniformBufferObjectCamera(context);
    var imageLetters = assets.image.letters;
    var imageDust = assets.image.dust;
    var cameraSkybox = context.camera.clone();
    var skybox = new _tolokoban_tgd__rspack_import_1.TgdTextureCube(context, {
        imagePosX: assets.image.imagePosX,
        imagePosY: assets.image.imagePosY,
        imagePosZ: assets.image.imagePosZ,
        imageNegX: assets.image.imageNegX,
        imageNegY: assets.image.imageNegY,
        imageNegZ: assets.image.imageNegZ
    });
    var painterSkybox = new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        tint: [
            0.4,
            0.4,
            0.4,
            1
        ],
        camera: cameraSkybox,
        texture: skybox
    });
    var painterScreen = new PainterScreen(context, {
        uniformCamera: uniformCamera,
        imageLetters: imageLetters,
        imageDust: imageDust,
        assetScreen: assets.glb.screen,
        skybox: skybox
    });
    var geometry = assets.glb.screen.makeGeometry({
        meshIndex: "Mesh"
    });
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialGlobal({
        ambientColor: skybox
    });
    var foot = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: geometry,
        material: material
    });
    context.add(painterSkybox, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        children: [
            clear,
            foot,
            painterScreen
        ]
    }), function(time) {
        var angX = Math.abs(10 * Math.sin(time * 0.341));
        var angY = 30 * Math.sin(time * 0.5);
        context.camera.transfo.setEulerRotation(angX, angY, 0);
        cameraSkybox.zoom = 0.3;
        cameraSkybox.transfo.setEulerRotation(angX, angY + 160, 0);
    });
    context.play();
// #end
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        controller: {
            inertiaOrbit: 1000
        },
        options: {
            preserveDrawingBuffer: true
        },
        assets: {
            glb: {
                screen: _screen_glb__rspack_import_3
            },
            image: {
                dust: _dust_webp__rspack_import_4,
                imagePosX: _assets_cubemap_1024_electric_board_posX_webp__rspack_import_6,
                imagePosY: _assets_cubemap_1024_electric_board_posY_webp__rspack_import_7,
                imagePosZ: _assets_cubemap_1024_electric_board_posZ_webp__rspack_import_8,
                imageNegX: _assets_cubemap_1024_electric_board_negX_webp__rspack_import_9,
                imageNegY: _assets_cubemap_1024_electric_board_negY_webp__rspack_import_10,
                imageNegZ: _assets_cubemap_1024_electric_board_negZ_webp__rspack_import_11
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/_/matrix.demo/matrix.demo.tsx",
        lineNumber: 93,
        columnNumber: 3
    }, this);
}
var PainterScreen = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterScreen, TgdPainter);
    function PainterScreen(context, param) {
        var uniformCamera = param.uniformCamera, imageDust = param.imageDust, assetScreen = param.assetScreen, skybox = param.skybox;
        _class_call_check(this, PainterScreen);
        var _this;
        _this = _call_super(this, PainterScreen), _define_property(_this, "context", void 0), _define_property(_this, "textureLetters", void 0), _define_property(_this, "textureDust", void 0), _define_property(_this, "program", void 0), _define_property(_this, "uniformBlock", void 0), _this.context = context;
        var W = 3;
        var H = 2;
        var elements = assetScreen.getMeshPrimitiveIndices("Screen");
        var dataset = assetScreen.makeDataset({
            meshIndex: "Screen"
        });
        dataset.debug();
        var uniformBlock = new _tolokoban_tgd__rspack_import_1.TgdUniformBufferObject(context, {
            uniforms: {
                uniTime: "float"
            }
        });
        _this.uniformBlock = uniformBlock;
        _this.textureLetters = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
            params: {
                magFilter: "LINEAR",
                minFilter: "LINEAR",
                wrapR: "REPEAT",
                wrapS: "REPEAT",
                wrapT: "REPEAT"
            }
        });
        var scale = 512;
        var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateWithContext2D)(W * scale, H * scale * 2), ctx = _tgdCanvasCreateWithContext2D.ctx, canvas = _tgdCanvasCreateWithContext2D.canvas;
        _this.initCanvas(canvas, ctx);
        _this.loadFont(canvas, ctx);
        _this.textureDust = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(imageDust);
        _this.program = new _tolokoban_tgd__rspack_import_1.TgdPainterProgram(context, {
            drawMode: "TRIANGLES",
            state: {
                blend: "add",
                cull: "off"
            },
            uniforms: {
                uniformCamera: uniformCamera,
                uniformBlock: uniformBlock
            },
            dataset: dataset,
            elements: elements,
            textures: {
                uniTextureLetters: _this.textureLetters,
                uniTextureDust: _this.textureDust,
                uniTextureSkybox: skybox
            },
            varying: {
                varUV: "vec2",
                varNormal: "vec3",
                varPosition: "vec4"
            },
            vert: {
                mainCode: [
                    "varNormal = NORMAL;",
                    "varUV = TEXCOORD_0;",
                    "varPosition = vec4(POSITION, 1.0);",
                    "gl_Position = uniProjectionMatrix * uniModelViewMatrix * varPosition;"
                ]
            },
            frag: {
                mainCode: [
                    "vec4 color = texture(uniTextureLetters, vec2(1.0, .5) * varUV + vec2(0, 0.05 * uniTime));",
                    "float dist = fract(uniTime) - fract(varUV.y);",
                    "if (dist < 0.0) dist += 1.0;",
                    "dist = 1.0 / (6.0 * dist);",
                    "color.rgb *= dist * (gl_FrontFacing ? 1.0 : 0.15);",
                    "color.rgb *= texture(uniTextureDust, varUV).r;",
                    "FragColor = color;",
                    "if (!gl_FrontFacing) return;",
                    "vec3 N = normalize(varNormal);",
                    "vec3 V = normalize(uniCameraPosition - varPosition.xyz);",
                    "vec3 R = reflect(-V, N);",
                    "vec3 specular = textureLod(uniTextureSkybox, R, 0.0).rgb;",
                    "specular = pow(specular, vec3(5.0));",
                    "FragColor.rgb += specular * .5;"
                ]
            }
        });
        return _this;
    }
    _create_class(PainterScreen, [
        {
            key: "delete",
            value: function _delete() {
                this.textureLetters.delete();
                this.program.delete();
            }
        },
        {
            key: "paint",
            value: function paint(time, delta) {
                this.uniformBlock.values.uniTime = time;
                this.program.paint(time, delta);
            }
        },
        {
            key: "initCanvas",
            value: function initCanvas(canvas, ctx) {
                var width = canvas.width, height = canvas.height;
                var text = "Loading...";
                ctx.font = "bold ".concat(width / 7, "px monospace");
                var measure = ctx.measureText(text);
                ctx.fillStyle = "#3e3";
                var h = height / 5;
                var x = (width - measure.width) / 2;
                for(var y = h; y < height; y += h){
                    ctx.fillText(text, x, y);
                }
                this.textureLetters.loadBitmap(canvas);
            }
        },
        {
            key: "loadFont",
            value: function loadFont(canvas, ctx) {
                var _this = this;
                (0,_tolokoban_tgd__rspack_import_1.tgdLoadFont)("Fuzar", _Fuzar_GX_woff2__rspack_import_5).then(function() {
                    var width = canvas.width, height = canvas.height;
                    ctx.clearRect(0, 0, width, height);
                    var fontSize = width / 8;
                    var margin = fontSize / 3;
                    ctx.font = "italic ".concat(fontSize, "px Fuzar");
                    ctx.fillStyle = "#3e3";
                    var x = margin;
                    var y = fontSize * 3;
                    var bold = false;
                    var italic = false;
                    var text = '*Fuzar is the best font ever made in this world of madness. It was engineered by an unknown _genius hidden in a swiss city called Geneva. "0123456789"';
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        for(var _iterator = text.split(" ")[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var word = _step.value;
                            italic = false;
                            bold = false;
                            if (word.startsWith("_")) italic = true;
                            if (word.startsWith("*")) italic = false;
                            var cleanWord = removeStyle(word);
                            ctx.font = "".concat(bold ? "bold " : "").concat(italic ? "italic " : "", " ").concat(fontSize, "px Fuzar");
                            var measure = ctx.measureText("".concat(cleanWord, " "));
                            if (x > width - measure.width - 2 * margin) {
                                x = margin;
                                y += fontSize;
                            }
                            ctx.fillText(cleanWord, x, y);
                            x += measure.width;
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
                    ctx.lineWidth = 0.5;
                    ctx.strokeStyle = "#5f57";
                    for(var h = 0; h < height; h += fontSize / 8){
                        var y1 = Math.floor(h) + 0.5;
                        ctx.beginPath();
                        ctx.moveTo(0, y1);
                        ctx.lineTo(width, y1);
                        ctx.stroke();
                    }
                    _this.textureLetters.loadBitmap(canvas);
                    _this.context.paint();
                });
            }
        }
    ]);
    return PainterScreen;
}(_tolokoban_tgd__rspack_import_1.TgdPainter);
function removeStyle(word) {
    while("*_".includes(word.charAt(0)))word = word.slice(1);
    return word;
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
23047(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _main_demo__rspack_import_1 = __webpack_require__(32360);
/* import */ var _matrix_demo__rspack_import_2 = __webpack_require__(35740);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterProgram.html",
                    children: "TgdPainterProgram"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                    lineNumber: 4,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "To write a painter, you often need datasets (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "/docs/classes/TgdDataset.html",
                        children: "TgdDataset"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 6,
                        columnNumber: 46
                    }, this),
                    "),\nuniforms (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "/docs/classes/TgdUniformBufferObject.html",
                        children: "TgdUniformBufferObject"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 7,
                        columnNumber: 11
                    }, this),
                    "),\ntwo shaders (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "/docs/classes/TgdShaderVertex.html",
                        children: "TgdShaderVertex"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 8,
                        columnNumber: 14
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "/docs/classes/TgdShaderFragment.html",
                        children: "TgdShaderFragment"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 8,
                        columnNumber: 72
                    }, this),
                    "),\na program (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "/docs/classes/TgdProgram.html",
                        children: "TgdProgram"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 9,
                        columnNumber: 12
                    }, this),
                    ") and a vertex array object (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "/docs/classes/TgdVertexArray.html",
                        children: "TgdVertexArray"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 9,
                        columnNumber: 84
                    }, this),
                    ").\nYou will also need to select the drawing mode (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "gl.TRIANGLES"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 10,
                        columnNumber: 48
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "gl.POINTS"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                        lineNumber: 10,
                        columnNumber: 64
                    }, this),
                    ", ...), choose to use elements and/or instance, ..."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "This can be a lot of boilerplate."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "This class will help you do all this without the need to instanciate yourself all the needed objects.\nYou will avoid a lot of common error by using this class."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_main_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 17,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Blablabla"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 19,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_matrix_demo__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/program/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9wcm9ncmFtX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy04Yzg1YWIuNzI5M2QyMjkyNDdlNjgxMy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcHJvZ3JhbS9fL21haW4uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcHJvZ3JhbS9fL21haW4uZGVtby9tYWluLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3Byb2dyYW0vXy9tYXRyaXguZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcHJvZ3JhbS9fL21hdHJpeC5kZW1vL21hdHJpeC5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wcm9ncmFtL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9tYWluLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDEwO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLCAwLCAwLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlmb3JtQ2FtZXJhID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xcblxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0dW5pTW9kZWxWaWV3TWF0cml4OiBcXFwibWF0NFxcXCIsXFxuXFx0XFx0XFx0dW5pUHJvamVjdGlvbk1hdHJpeDogXFxcIm1hdDRcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgdW5pZm9ybVBpeGVscyA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0KGNvbnRleHQsIHtcXG5cXHRcXHR1bmlmb3Jtczoge1xcblxcdFxcdFxcdHVuaVBpeGVsczogXFxcInZlYzJcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgdW5pUGl4ZWxzID0gbmV3IFRnZFZlYzIoKTtcXG5cXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJQcm9ncmFtKGNvbnRleHQsIHtcXG5cXHRcXHRkcmF3TW9kZTogXFxcIlRSSUFOR0xFX1NUUklQXFxcIixcXG5cXHRcXHR1bmlmb3Jtczoge1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEsXFxuXFx0XFx0XFx0dW5pZm9ybVBpeGVscyxcXG5cXHRcXHR9LFxcblxcdFxcdHZhcnlpbmc6IHtcXG5cXHRcXHRcXHR2YXJDb2xvcjogXFxcInZlYzRcXFwiLFxcblxcdFxcdH0sXFxuXFx0XFx0ZGF0YXNldDogW1xcblxcdFxcdFxcdHtcXG5cXHRcXHRcXHRcXHRhdHRyaWJzOiB7XFxuXFx0XFx0XFx0XFx0XFx0YXR0UG9zOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dHlwZTogXFxcInZlYzJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWysxLCAwLCArMSwgKzEsIC0xLCAwLCAtMSwgKzFdKSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR7XFxuXFx0XFx0XFx0XFx0ZGl2aXNvcjogMSxcXG5cXHRcXHRcXHRcXHRhdHRyaWJzOiB7XFxuXFx0XFx0XFx0XFx0XFx0YXR0VmVjOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dHlwZTogXFxcInZlYzNcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWzEsIDAsIDAsIDAsIDEsIDAsIDAsIDAsIDFdKSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdFxcdGF0dENvbDoge1xcblxcdFxcdFxcdFxcdFxcdFxcdHR5cGU6IFxcXCJ2ZWMzXFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRkYXRhOiBuZXcgRmxvYXQzMkFycmF5KFsxLCAwLjIsIDAuMiwgMC4yLCAxLCAwLjIsIDAuMiwgMC4yLCAxXSksXFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0XSxcXG5cXHRcXHR2ZXJ0OiB7XFxuXFx0XFx0XFx0bWFpbkNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXFwidmFyQ29sb3IgPSB2ZWM0KGF0dENvbCwgMS4wKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJ2ZWM0IHBvaW50ID0gdW5pUHJvamVjdGlvbk1hdHJpeCAqIHVuaU1vZGVsVmlld01hdHJpeCAqIHZlYzQoYXR0VmVjLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFxcInZlYzIgcmFkaWFsID0gbm9ybWFsaXplKHZlYzIoLXBvaW50LnksIHBvaW50LngpKSAqIHVuaVBpeGVscyAqIHBvaW50Lnc7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwicG9pbnQueHkgKj0gYXR0UG9zLnk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwicG9pbnQueHkgKz0gcmFkaWFsICogYXR0UG9zLng7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwiZ2xfUG9zaXRpb24gPSBwb2ludDtcXFwiLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSxcXG5cXHRcXHRmcmFnOiB7XFxuXFx0XFx0XFx0bWFpbkNvZGU6IFtcXFwiRnJhZ0NvbG9yID0gdmFyQ29sb3I7XFxcIl0sXFxuXFx0XFx0fSxcXG5cXHRcXHRzdGF0ZToge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0YmxlbmQ6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdH0sXFxuXFx0XFx0b25EZWxldGU6ICgpID0+IHtcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLmRlbGV0ZSgpO1xcblxcdFxcdFxcdHVuaWZvcm1QaXhlbHMuZGVsZXRlKCk7XFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHQoKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XFxuXFx0XFx0XFx0dW5pZm9ybUNhbWVyYS52YWx1ZXMudW5pTW9kZWxWaWV3TWF0cml4ID0gY2FtZXJhLm1hdHJpeE1vZGVsVmlldztcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLnZhbHVlcy51bmlQcm9qZWN0aW9uTWF0cml4ID0gY2FtZXJhLm1hdHJpeFByb2plY3Rpb247XFxuXFx0XFx0XFx0Y29uc3QgdGhpY2tuZXNzID0gMjtcXG5cXHRcXHRcXHR1bmlQaXhlbHMueCA9IHRoaWNrbmVzcyAvIGNvbnRleHQud2lkdGg7XFxuXFx0XFx0XFx0dW5pUGl4ZWxzLnkgPSB0aGlja25lc3MgLyBjb250ZXh0LmhlaWdodDtcXG5cXHRcXHRcXHR1bmlmb3JtUGl4ZWxzLnZhbHVlcy51bmlQaXhlbHMgPSB1bmlQaXhlbHM7XFxuXFx0XFx0fSxcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRwYWludGVyLFxcblxcdFxcdC8vIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdC8vICAgICBkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdC8vICAgICBjaGlsZHJlbjogW25ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0KV0sXFxuXFx0XFx0Ly8gfSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0cGFpbnRlci5kZWJ1ZygpO1xcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyUHJvZ3JhbSxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVW5pZm9ybUJ1ZmZlck9iamVjdCxcXG5cXHRUZ2RWZWMyLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDEwO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLCAwLCAwLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlmb3JtQ2FtZXJhID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xcblxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0dW5pTW9kZWxWaWV3TWF0cml4OiBcXFwibWF0NFxcXCIsXFxuXFx0XFx0XFx0dW5pUHJvamVjdGlvbk1hdHJpeDogXFxcIm1hdDRcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgdW5pZm9ybVBpeGVscyA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0KGNvbnRleHQsIHtcXG5cXHRcXHR1bmlmb3Jtczoge1xcblxcdFxcdFxcdHVuaVBpeGVsczogXFxcInZlYzJcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgdW5pUGl4ZWxzID0gbmV3IFRnZFZlYzIoKTtcXG5cXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJQcm9ncmFtKGNvbnRleHQsIHtcXG5cXHRcXHRkcmF3TW9kZTogXFxcIlRSSUFOR0xFX1NUUklQXFxcIixcXG5cXHRcXHR1bmlmb3Jtczoge1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEsXFxuXFx0XFx0XFx0dW5pZm9ybVBpeGVscyxcXG5cXHRcXHR9LFxcblxcdFxcdHZhcnlpbmc6IHtcXG5cXHRcXHRcXHR2YXJDb2xvcjogXFxcInZlYzRcXFwiLFxcblxcdFxcdH0sXFxuXFx0XFx0ZGF0YXNldDogW1xcblxcdFxcdFxcdHtcXG5cXHRcXHRcXHRcXHRhdHRyaWJzOiB7XFxuXFx0XFx0XFx0XFx0XFx0YXR0UG9zOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dHlwZTogXFxcInZlYzJcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWysxLCAwLCArMSwgKzEsIC0xLCAwLCAtMSwgKzFdKSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR7XFxuXFx0XFx0XFx0XFx0ZGl2aXNvcjogMSxcXG5cXHRcXHRcXHRcXHRhdHRyaWJzOiB7XFxuXFx0XFx0XFx0XFx0XFx0YXR0VmVjOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dHlwZTogXFxcInZlYzNcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWzEsIDAsIDAsIDAsIDEsIDAsIDAsIDAsIDFdKSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdFxcdGF0dENvbDoge1xcblxcdFxcdFxcdFxcdFxcdFxcdHR5cGU6IFxcXCJ2ZWMzXFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXHRkYXRhOiBuZXcgRmxvYXQzMkFycmF5KFsxLCAwLjIsIDAuMiwgMC4yLCAxLCAwLjIsIDAuMiwgMC4yLCAxXSksXFxuXFx0XFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0XSxcXG5cXHRcXHR2ZXJ0OiB7XFxuXFx0XFx0XFx0bWFpbkNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXFwidmFyQ29sb3IgPSB2ZWM0KGF0dENvbCwgMS4wKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJ2ZWM0IHBvaW50ID0gdW5pUHJvamVjdGlvbk1hdHJpeCAqIHVuaU1vZGVsVmlld01hdHJpeCAqIHZlYzQoYXR0VmVjLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFxcInZlYzIgcmFkaWFsID0gbm9ybWFsaXplKHZlYzIoLXBvaW50LnksIHBvaW50LngpKSAqIHVuaVBpeGVscyAqIHBvaW50Lnc7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwicG9pbnQueHkgKj0gYXR0UG9zLnk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwicG9pbnQueHkgKz0gcmFkaWFsICogYXR0UG9zLng7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwiZ2xfUG9zaXRpb24gPSBwb2ludDtcXFwiLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSxcXG5cXHRcXHRmcmFnOiB7XFxuXFx0XFx0XFx0bWFpbkNvZGU6IFtcXFwiRnJhZ0NvbG9yID0gdmFyQ29sb3I7XFxcIl0sXFxuXFx0XFx0fSxcXG5cXHRcXHRzdGF0ZToge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0YmxlbmQ6IFxcXCJvZmZcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJvZmZcXFwiLFxcblxcdFxcdH0sXFxuXFx0XFx0b25EZWxldGU6ICgpID0+IHtcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLmRlbGV0ZSgpO1xcblxcdFxcdFxcdHVuaWZvcm1QaXhlbHMuZGVsZXRlKCk7XFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHQoKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XFxuXFx0XFx0XFx0dW5pZm9ybUNhbWVyYS52YWx1ZXMudW5pTW9kZWxWaWV3TWF0cml4ID0gY2FtZXJhLm1hdHJpeE1vZGVsVmlldztcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLnZhbHVlcy51bmlQcm9qZWN0aW9uTWF0cml4ID0gY2FtZXJhLm1hdHJpeFByb2plY3Rpb247XFxuXFx0XFx0XFx0Y29uc3QgdGhpY2tuZXNzID0gMjtcXG5cXHRcXHRcXHR1bmlQaXhlbHMueCA9IHRoaWNrbmVzcyAvIGNvbnRleHQud2lkdGg7XFxuXFx0XFx0XFx0dW5pUGl4ZWxzLnkgPSB0aGlja25lc3MgLyBjb250ZXh0LmhlaWdodDtcXG5cXHRcXHRcXHR1bmlmb3JtUGl4ZWxzLnZhbHVlcy51bmlQaXhlbHMgPSB1bmlQaXhlbHM7XFxuXFx0XFx0fSxcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRwYWludGVyLFxcblxcdFxcdC8vIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdC8vICAgICBkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdC8vICAgICBjaGlsZHJlbjogW25ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0KV0sXFxuXFx0XFx0Ly8gfSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0cGFpbnRlci5kZWJ1ZygpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0XFx0d2lkdGg9XFxcIjUxMnB4XFxcIlxcblxcdFxcdFxcdGhlaWdodD1cXFwiNTEycHhcXFwiXFxuXFx0XFx0XFx0Y29udHJvbGxlcj17e1xcblxcdFxcdFxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdG9wdGlvbnM9e3tcXG5cXHRcXHRcXHRcXHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJQcm9ncmFtLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFVuaWZvcm1CdWZmZXJPYmplY3QsXG5cdFRnZFZlYzIsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5cbi8vICNiZWdpblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAxMDtcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRjb2xvcjogWzAsIDAsIDAsIDFdLFxuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgdW5pZm9ybUNhbWVyYSA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0KGNvbnRleHQsIHtcblx0XHR1bmlmb3Jtczoge1xuXHRcdFx0dW5pTW9kZWxWaWV3TWF0cml4OiBcIm1hdDRcIixcblx0XHRcdHVuaVByb2plY3Rpb25NYXRyaXg6IFwibWF0NFwiLFxuXHRcdH0sXG5cdH0pO1xuXHRjb25zdCB1bmlmb3JtUGl4ZWxzID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xuXHRcdHVuaWZvcm1zOiB7XG5cdFx0XHR1bmlQaXhlbHM6IFwidmVjMlwiLFxuXHRcdH0sXG5cdH0pO1xuXHRjb25zdCB1bmlQaXhlbHMgPSBuZXcgVGdkVmVjMigpO1xuXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJQcm9ncmFtKGNvbnRleHQsIHtcblx0XHRkcmF3TW9kZTogXCJUUklBTkdMRV9TVFJJUFwiLFxuXHRcdHVuaWZvcm1zOiB7XG5cdFx0XHR1bmlmb3JtQ2FtZXJhLFxuXHRcdFx0dW5pZm9ybVBpeGVscyxcblx0XHR9LFxuXHRcdHZhcnlpbmc6IHtcblx0XHRcdHZhckNvbG9yOiBcInZlYzRcIixcblx0XHR9LFxuXHRcdGRhdGFzZXQ6IFtcblx0XHRcdHtcblx0XHRcdFx0YXR0cmliczoge1xuXHRcdFx0XHRcdGF0dFBvczoge1xuXHRcdFx0XHRcdFx0dHlwZTogXCJ2ZWMyXCIsXG5cdFx0XHRcdFx0XHRkYXRhOiBuZXcgRmxvYXQzMkFycmF5KFsrMSwgMCwgKzEsICsxLCAtMSwgMCwgLTEsICsxXSksXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fSxcblx0XHRcdH0sXG5cdFx0XHR7XG5cdFx0XHRcdGRpdmlzb3I6IDEsXG5cdFx0XHRcdGF0dHJpYnM6IHtcblx0XHRcdFx0XHRhdHRWZWM6IHtcblx0XHRcdFx0XHRcdHR5cGU6IFwidmVjM1wiLFxuXHRcdFx0XHRcdFx0ZGF0YTogbmV3IEZsb2F0MzJBcnJheShbMSwgMCwgMCwgMCwgMSwgMCwgMCwgMCwgMV0pLFxuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0YXR0Q29sOiB7XG5cdFx0XHRcdFx0XHR0eXBlOiBcInZlYzNcIixcblx0XHRcdFx0XHRcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWzEsIDAuMiwgMC4yLCAwLjIsIDEsIDAuMiwgMC4yLCAwLjIsIDFdKSxcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHR9LFxuXHRcdFx0fSxcblx0XHRdLFxuXHRcdHZlcnQ6IHtcblx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFwidmFyQ29sb3IgPSB2ZWM0KGF0dENvbCwgMS4wKTtcIixcblx0XHRcdFx0XCJ2ZWM0IHBvaW50ID0gdW5pUHJvamVjdGlvbk1hdHJpeCAqIHVuaU1vZGVsVmlld01hdHJpeCAqIHZlYzQoYXR0VmVjLCAxLjApO1wiLFxuXHRcdFx0XHRcInZlYzIgcmFkaWFsID0gbm9ybWFsaXplKHZlYzIoLXBvaW50LnksIHBvaW50LngpKSAqIHVuaVBpeGVscyAqIHBvaW50Lnc7XCIsXG5cdFx0XHRcdFwicG9pbnQueHkgKj0gYXR0UG9zLnk7XCIsXG5cdFx0XHRcdFwicG9pbnQueHkgKz0gcmFkaWFsICogYXR0UG9zLng7XCIsXG5cdFx0XHRcdFwiZ2xfUG9zaXRpb24gPSBwb2ludDtcIixcblx0XHRcdF0sXG5cdFx0fSxcblx0XHRmcmFnOiB7XG5cdFx0XHRtYWluQ29kZTogW1wiRnJhZ0NvbG9yID0gdmFyQ29sb3I7XCJdLFxuXHRcdH0sXG5cdFx0c3RhdGU6IHtcblx0XHRcdGRlcHRoOiBcImxlc3NcIixcblx0XHRcdGJsZW5kOiBcIm9mZlwiLFxuXHRcdFx0Y3VsbDogXCJvZmZcIixcblx0XHR9LFxuXHRcdG9uRGVsZXRlOiAoKSA9PiB7XG5cdFx0XHR1bmlmb3JtQ2FtZXJhLmRlbGV0ZSgpO1xuXHRcdFx0dW5pZm9ybVBpeGVscy5kZWxldGUoKTtcblx0XHR9LFxuXHR9KTtcblx0Y29udGV4dC5hZGQoXG5cdFx0KCkgPT4ge1xuXHRcdFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XG5cdFx0XHR1bmlmb3JtQ2FtZXJhLnZhbHVlcy51bmlNb2RlbFZpZXdNYXRyaXggPSBjYW1lcmEubWF0cml4TW9kZWxWaWV3O1xuXHRcdFx0dW5pZm9ybUNhbWVyYS52YWx1ZXMudW5pUHJvamVjdGlvbk1hdHJpeCA9IGNhbWVyYS5tYXRyaXhQcm9qZWN0aW9uO1xuXHRcdFx0Y29uc3QgdGhpY2tuZXNzID0gMjtcblx0XHRcdHVuaVBpeGVscy54ID0gdGhpY2tuZXNzIC8gY29udGV4dC53aWR0aDtcblx0XHRcdHVuaVBpeGVscy55ID0gdGhpY2tuZXNzIC8gY29udGV4dC5oZWlnaHQ7XG5cdFx0XHR1bmlmb3JtUGl4ZWxzLnZhbHVlcy51bmlQaXhlbHMgPSB1bmlQaXhlbHM7XG5cdFx0fSxcblx0XHRjbGVhcixcblx0XHRwYWludGVyLFxuXHRcdC8vIG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdC8vICAgICBkZXB0aDogXCJsZXNzXCIsXG5cdFx0Ly8gICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpXSxcblx0XHQvLyB9KSxcblx0KTtcblx0Y29udGV4dC5wYWludCgpO1xuXHRwYWludGVyLmRlYnVnKCk7XG59XG4vLyAjZW5kXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRnaXptb1xuXHRcdFx0d2lkdGg9XCI1MTJweFwiXG5cdFx0XHRoZWlnaHQ9XCI1MTJweFwiXG5cdFx0XHRjb250cm9sbGVyPXt7XG5cdFx0XHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRcdH19XG5cdFx0XHRvcHRpb25zPXt7XG5cdFx0XHRcdHByZXNlcnZlRHJhd2luZ0J1ZmZlcjogdHJ1ZSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21hdHJpeC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcIlxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oMCwgMiwgMCk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg5LCA3KTtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHVuaWZvcm1DYW1lcmEgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYShjb250ZXh0KTtcXG5cXHRjb25zdCBpbWFnZUxldHRlcnMgPSBhc3NldHMuaW1hZ2UubGV0dGVycztcXG5cXHRjb25zdCBpbWFnZUR1c3QgPSBhc3NldHMuaW1hZ2UuZHVzdDtcXG5cXHRjb25zdCBjYW1lcmFTa3lib3ggPSBjb250ZXh0LmNhbWVyYS5jbG9uZSgpO1xcblxcdGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuXFx0XFx0aW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UuaW1hZ2VQb3NYLFxcblxcdFxcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLmltYWdlUG9zWSxcXG5cXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5pbWFnZVBvc1osXFxuXFx0XFx0aW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UuaW1hZ2VOZWdYLFxcblxcdFxcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLmltYWdlTmVnWSxcXG5cXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5pbWFnZU5lZ1osXFxuXFx0fSk7XFxuXFx0Y29uc3QgcGFpbnRlclNreWJveCA9IG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcXG5cXHRcXHR0aW50OiBbMC40LCAwLjQsIDAuNCwgMV0sXFxuXFx0XFx0Y2FtZXJhOiBjYW1lcmFTa3lib3gsXFxuXFx0XFx0dGV4dHVyZTogc2t5Ym94LFxcblxcdH0pO1xcblxcdGNvbnN0IHBhaW50ZXJTY3JlZW4gPSBuZXcgUGFpbnRlclNjcmVlbihjb250ZXh0LCB7XFxuXFx0XFx0dW5pZm9ybUNhbWVyYSxcXG5cXHRcXHRpbWFnZUxldHRlcnMsXFxuXFx0XFx0aW1hZ2VEdXN0LFxcblxcdFxcdGFzc2V0U2NyZWVuOiBhc3NldHMuZ2xiLnNjcmVlbixcXG5cXHRcXHRza3lib3gsXFxuXFx0fSk7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSBhc3NldHMuZ2xiLnNjcmVlbi5tYWtlR2VvbWV0cnkoe1xcblxcdFxcdG1lc2hJbmRleDogXFxcIk1lc2hcXFwiLFxcblxcdH0pO1xcblxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG5cXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb25zdCBmb290ID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRwYWludGVyU2t5Ym94LFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjbGVhciwgZm9vdCwgcGFpbnRlclNjcmVlbl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0KHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCBhbmdYID0gTWF0aC5hYnMoMTAgKiBNYXRoLnNpbih0aW1lICogMC4zNDEpKTtcXG5cXHRcXHRcXHRjb25zdCBhbmdZID0gMzAgKiBNYXRoLnNpbih0aW1lICogMC41KTtcXG5cXHRcXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oYW5nWCwgYW5nWSwgMCk7XFxuXFx0XFx0XFx0Y2FtZXJhU2t5Ym94Lnpvb20gPSAwLjM7XFxuXFx0XFx0XFx0Y2FtZXJhU2t5Ym94LnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihhbmdYLCBhbmdZICsgMTYwLCAwKTtcXG5cXHRcXHR9LFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdHR5cGUgVGdkRGF0YUdsYixcXG5cXHR0Z2RMb2FkRm9udCxcXG5cXHRUZ2RNYXRlcmlhbEdsb2JhbCxcXG5cXHRUZ2RQYWludGVyLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyUHJvZ3JhbSxcXG5cXHRUZ2RQYWludGVyU2t5Ym94LFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RUZXh0dXJlMkQsXFxuXFx0VGdkVGV4dHVyZUN1YmUsXFxuXFx0VGdkVW5pZm9ybUJ1ZmZlck9iamVjdCxcXG5cXHRUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhLFxcblxcdHR5cGUgV2ViZ2xJbWFnZSxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuaW1wb3J0IFNjcmVlblVSTCBmcm9tIFxcXCIuL3NjcmVlbi5nbGJcXFwiO1xcbmltcG9ydCBEdXN0VVJMIGZyb20gXFxcIi4vZHVzdC53ZWJwXFxcIjtcXG5pbXBvcnQgRnV6YXJGb250VVJMIGZyb20gXFxcIi4vRnV6YXJfR1gud29mZjJcXFwiO1xcbmltcG9ydCBpbWFnZVBvc1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL3Bvc1gud2VicFxcXCI7IC8vICtYXFxuaW1wb3J0IGltYWdlUG9zWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvZWxlY3RyaWMtYm9hcmQvcG9zWS53ZWJwXFxcIjsgLy8gK1lcXG5pbXBvcnQgaW1hZ2VQb3NaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9wb3NaLndlYnBcXFwiOyAvLyArWlxcbmltcG9ydCBpbWFnZU5lZ1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL25lZ1gud2VicFxcXCI7IC8vIC1YXFxuaW1wb3J0IGltYWdlTmVnWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvZWxlY3RyaWMtYm9hcmQvbmVnWS53ZWJwXFxcIjsgLy8gLVlcXG5pbXBvcnQgaW1hZ2VOZWdaIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9uZWdaLndlYnBcXFwiOyAvLyAtWlxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKDAsIDIsIDApO1xcblxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoOSwgNyk7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlmb3JtQ2FtZXJhID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEoY29udGV4dCk7XFxuXFx0Y29uc3QgaW1hZ2VMZXR0ZXJzID0gYXNzZXRzLmltYWdlLmxldHRlcnM7XFxuXFx0Y29uc3QgaW1hZ2VEdXN0ID0gYXNzZXRzLmltYWdlLmR1c3Q7XFxuXFx0Y29uc3QgY2FtZXJhU2t5Ym94ID0gY29udGV4dC5jYW1lcmEuY2xvbmUoKTtcXG5cXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xcblxcdFxcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLmltYWdlUG9zWCxcXG5cXHRcXHRpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5pbWFnZVBvc1ksXFxuXFx0XFx0aW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UuaW1hZ2VQb3NaLFxcblxcdFxcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLmltYWdlTmVnWCxcXG5cXHRcXHRpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5pbWFnZU5lZ1ksXFxuXFx0XFx0aW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UuaW1hZ2VOZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IHBhaW50ZXJTa3lib3ggPSBuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7XFxuXFx0XFx0dGludDogWzAuNCwgMC40LCAwLjQsIDFdLFxcblxcdFxcdGNhbWVyYTogY2FtZXJhU2t5Ym94LFxcblxcdFxcdHRleHR1cmU6IHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb25zdCBwYWludGVyU2NyZWVuID0gbmV3IFBhaW50ZXJTY3JlZW4oY29udGV4dCwge1xcblxcdFxcdHVuaWZvcm1DYW1lcmEsXFxuXFx0XFx0aW1hZ2VMZXR0ZXJzLFxcblxcdFxcdGltYWdlRHVzdCxcXG5cXHRcXHRhc3NldFNjcmVlbjogYXNzZXRzLmdsYi5zY3JlZW4sXFxuXFx0XFx0c2t5Ym94LFxcblxcdH0pO1xcblxcdGNvbnN0IGdlb21ldHJ5ID0gYXNzZXRzLmdsYi5zY3JlZW4ubWFrZUdlb21ldHJ5KHtcXG5cXHRcXHRtZXNoSW5kZXg6IFxcXCJNZXNoXFxcIixcXG5cXHR9KTtcXG5cXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsb2JhbCh7XFxuXFx0XFx0YW1iaWVudENvbG9yOiBza3lib3gsXFxuXFx0fSk7XFxuXFx0Y29uc3QgZm9vdCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0Z2VvbWV0cnksXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0cGFpbnRlclNreWJveCxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbY2xlYXIsIGZvb3QsIHBhaW50ZXJTY3JlZW5dLFxcblxcdFxcdH0pLFxcblxcdFxcdCh0aW1lKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgYW5nWCA9IE1hdGguYWJzKDEwICogTWF0aC5zaW4odGltZSAqIDAuMzQxKSk7XFxuXFx0XFx0XFx0Y29uc3QgYW5nWSA9IDMwICogTWF0aC5zaW4odGltZSAqIDAuNSk7XFxuXFx0XFx0XFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKGFuZ1gsIGFuZ1ksIDApO1xcblxcdFxcdFxcdGNhbWVyYVNreWJveC56b29tID0gMC4zO1xcblxcdFxcdFxcdGNhbWVyYVNreWJveC50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oYW5nWCwgYW5nWSArIDE2MCwgMCk7XFxuXFx0XFx0fSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGxheSgpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGNvbnRyb2xsZXI9e3tcXG5cXHRcXHRcXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRvcHRpb25zPXt7XFxuXFx0XFx0XFx0XFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0Z2xiOiB7IHNjcmVlbjogU2NyZWVuVVJMIH0sXFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRkdXN0OiBEdXN0VVJMLFxcblxcdFxcdFxcdFxcdFxcdGltYWdlUG9zWCxcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZVBvc1ksXFxuXFx0XFx0XFx0XFx0XFx0aW1hZ2VQb3NaLFxcblxcdFxcdFxcdFxcdFxcdGltYWdlTmVnWCxcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZU5lZ1ksXFxuXFx0XFx0XFx0XFx0XFx0aW1hZ2VOZWdaLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblxcbmludGVyZmFjZSBQYWludGVyU2NyZWVuT3B0aW9ucyB7XFxuXFx0aW1hZ2VMZXR0ZXJzOiBXZWJnbEltYWdlO1xcblxcdGltYWdlRHVzdDogV2ViZ2xJbWFnZTtcXG5cXHR1bmlmb3JtQ2FtZXJhOiBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhO1xcblxcdGFzc2V0U2NyZWVuOiBUZ2REYXRhR2xiO1xcblxcdHNreWJveDogVGdkVGV4dHVyZUN1YmU7XFxufVxcblxcbmNsYXNzIFBhaW50ZXJTY3JlZW4gZXh0ZW5kcyBUZ2RQYWludGVyIHtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IHRleHR1cmVMZXR0ZXJzOiBUZ2RUZXh0dXJlMkQ7XFxuXFx0cHJpdmF0ZSByZWFkb25seSB0ZXh0dXJlRHVzdDogVGdkVGV4dHVyZTJEO1xcblxcdHByaXZhdGUgcmVhZG9ubHkgcHJvZ3JhbTogVGdkUGFpbnRlclByb2dyYW07XFxuXFx0cHJpdmF0ZSByZWFkb25seSB1bmlmb3JtQmxvY2s6IFRnZFVuaWZvcm1CdWZmZXJPYmplY3Q8XFxcInVuaVRpbWVcXFwiPjtcXG5cXG5cXHRjb25zdHJ1Y3RvcihcXG5cXHRcXHRwdWJsaWMgcmVhZG9ubHkgY29udGV4dDogVGdkQ29udGV4dCxcXG5cXHRcXHR7IHVuaWZvcm1DYW1lcmEsIGltYWdlRHVzdCwgYXNzZXRTY3JlZW4sIHNreWJveCB9OiBQYWludGVyU2NyZWVuT3B0aW9ucyxcXG5cXHQpIHtcXG5cXHRcXHRzdXBlcigpO1xcblxcdFxcdGNvbnN0IFcgPSAzO1xcblxcdFxcdGNvbnN0IEggPSAyO1xcblxcdFxcdGNvbnN0IGVsZW1lbnRzID0gYXNzZXRTY3JlZW4uZ2V0TWVzaFByaW1pdGl2ZUluZGljZXMoXFxcIlNjcmVlblxcXCIpO1xcblxcdFxcdGNvbnN0IGRhdGFzZXQgPSBhc3NldFNjcmVlbi5tYWtlRGF0YXNldCh7XFxuXFx0XFx0XFx0bWVzaEluZGV4OiBcXFwiU2NyZWVuXFxcIixcXG5cXHRcXHR9KTtcXG5cXHRcXHRkYXRhc2V0LmRlYnVnKCk7XFxuXFx0XFx0Y29uc3QgdW5pZm9ybUJsb2NrID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xcblxcdFxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0XFx0dW5pVGltZTogXFxcImZsb2F0XFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdH0pO1xcblxcdFxcdHRoaXMudW5pZm9ybUJsb2NrID0gdW5pZm9ybUJsb2NrO1xcblxcdFxcdHRoaXMudGV4dHVyZUxldHRlcnMgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRwYXJhbXM6IHtcXG5cXHRcXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdFxcdFxcdG1pbkZpbHRlcjogXFxcIkxJTkVBUlxcXCIsXFxuXFx0XFx0XFx0XFx0d3JhcFI6IFxcXCJSRVBFQVRcXFwiLFxcblxcdFxcdFxcdFxcdHdyYXBTOiBcXFwiUkVQRUFUXFxcIixcXG5cXHRcXHRcXHRcXHR3cmFwVDogXFxcIlJFUEVBVFxcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBzY2FsZSA9IDUxMjtcXG5cXHRcXHRjb25zdCB7IGN0eCwgY2FudmFzIH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKFxcblxcdFxcdFxcdFcgKiBzY2FsZSxcXG5cXHRcXHRcXHRIICogc2NhbGUgKiAyLFxcblxcdFxcdCk7XFxuXFx0XFx0dGhpcy5pbml0Q2FudmFzKGNhbnZhcywgY3R4KTtcXG5cXHRcXHR0aGlzLmxvYWRGb250KGNhbnZhcywgY3R4KTtcXG5cXHRcXHR0aGlzLnRleHR1cmVEdXN0ID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGltYWdlRHVzdCk7XFxuXFx0XFx0dGhpcy5wcm9ncmFtID0gbmV3IFRnZFBhaW50ZXJQcm9ncmFtKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkcmF3TW9kZTogXFxcIlRSSUFOR0xFU1xcXCIsXFxuXFx0XFx0XFx0c3RhdGU6IHtcXG5cXHRcXHRcXHRcXHRibGVuZDogXFxcImFkZFxcXCIsXFxuXFx0XFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR1bmlmb3JtczogeyB1bmlmb3JtQ2FtZXJhLCB1bmlmb3JtQmxvY2sgfSxcXG5cXHRcXHRcXHRkYXRhc2V0LFxcblxcdFxcdFxcdGVsZW1lbnRzLFxcblxcdFxcdFxcdHRleHR1cmVzOiB7XFxuXFx0XFx0XFx0XFx0dW5pVGV4dHVyZUxldHRlcnM6IHRoaXMudGV4dHVyZUxldHRlcnMsXFxuXFx0XFx0XFx0XFx0dW5pVGV4dHVyZUR1c3Q6IHRoaXMudGV4dHVyZUR1c3QsXFxuXFx0XFx0XFx0XFx0dW5pVGV4dHVyZVNreWJveDogc2t5Ym94LFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0dmFyeWluZzoge1xcblxcdFxcdFxcdFxcdHZhclVWOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0XFx0XFx0dmFyTm9ybWFsOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0XFx0dmFyUG9zaXRpb246IFxcXCJ2ZWM0XFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHZlcnQ6IHtcXG5cXHRcXHRcXHRcXHRtYWluQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcdFxcXCJ2YXJOb3JtYWwgPSBOT1JNQUw7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmFyVVYgPSBURVhDT09SRF8wO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZhclBvc2l0aW9uID0gdmVjNChQT1NJVElPTiwgMS4wKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJnbF9Qb3NpdGlvbiA9IHVuaVByb2plY3Rpb25NYXRyaXggKiB1bmlNb2RlbFZpZXdNYXRyaXggKiB2YXJQb3NpdGlvbjtcXFwiLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRmcmFnOiB7XFxuXFx0XFx0XFx0XFx0bWFpbkNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmVjNCBjb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZUxldHRlcnMsIHZlYzIoMS4wLCAuNSkgKiB2YXJVViArIHZlYzIoMCwgMC4wNSAqIHVuaVRpbWUpKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJmbG9hdCBkaXN0ID0gZnJhY3QodW5pVGltZSkgLSBmcmFjdCh2YXJVVi55KTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJpZiAoZGlzdCA8IDAuMCkgZGlzdCArPSAxLjA7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwiZGlzdCA9IDEuMCAvICg2LjAgKiBkaXN0KTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJjb2xvci5yZ2IgKj0gZGlzdCAqIChnbF9Gcm9udEZhY2luZyA/IDEuMCA6IDAuMTUpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImNvbG9yLnJnYiAqPSB0ZXh0dXJlKHVuaVRleHR1cmVEdXN0LCB2YXJVVikucjtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJGcmFnQ29sb3IgPSBjb2xvcjtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJpZiAoIWdsX0Zyb250RmFjaW5nKSByZXR1cm47XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmVjMyBOID0gbm9ybWFsaXplKHZhck5vcm1hbCk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmVjMyBWID0gbm9ybWFsaXplKHVuaUNhbWVyYVBvc2l0aW9uIC0gdmFyUG9zaXRpb24ueHl6KTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWMzIFIgPSByZWZsZWN0KC1WLCBOKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWMzIHNwZWN1bGFyID0gdGV4dHVyZUxvZCh1bmlUZXh0dXJlU2t5Ym94LCBSLCAwLjApLnJnYjtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJzcGVjdWxhciA9IHBvdyhzcGVjdWxhciwgdmVjMyg1LjApKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJGcmFnQ29sb3IucmdiICs9IHNwZWN1bGFyICogLjU7XFxcIixcXG5cXHRcXHRcXHRcXHRdLFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSk7XFxuXFx0fVxcblxcblxcdGRlbGV0ZSgpIHtcXG5cXHRcXHR0aGlzLnRleHR1cmVMZXR0ZXJzLmRlbGV0ZSgpO1xcblxcdFxcdHRoaXMucHJvZ3JhbS5kZWxldGUoKTtcXG5cXHR9XFxuXFxuXFx0cGFpbnQodGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKSB7XFxuXFx0XFx0dGhpcy51bmlmb3JtQmxvY2sudmFsdWVzLnVuaVRpbWUgPSB0aW1lO1xcblxcdFxcdHRoaXMucHJvZ3JhbS5wYWludCh0aW1lLCBkZWx0YSk7XFxuXFx0fVxcblxcblxcdHByaXZhdGUgaW5pdENhbnZhcyhjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50LCBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCkge1xcblxcdFxcdGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gY2FudmFzO1xcblxcdFxcdGNvbnN0IHRleHQgPSBcXFwiTG9hZGluZy4uLlxcXCI7XFxuXFx0XFx0Y3R4LmZvbnQgPSBgYm9sZCAke3dpZHRoIC8gN31weCBtb25vc3BhY2VgO1xcblxcdFxcdGNvbnN0IG1lYXN1cmUgPSBjdHgubWVhc3VyZVRleHQodGV4dCk7XFxuXFx0XFx0Y3R4LmZpbGxTdHlsZSA9IFxcXCIjM2UzXFxcIjtcXG5cXHRcXHRjb25zdCBoID0gaGVpZ2h0IC8gNTtcXG5cXHRcXHRjb25zdCB4ID0gKHdpZHRoIC0gbWVhc3VyZS53aWR0aCkgLyAyO1xcblxcdFxcdGZvciAobGV0IHkgPSBoOyB5IDwgaGVpZ2h0OyB5ICs9IGgpIHtcXG5cXHRcXHRcXHRjdHguZmlsbFRleHQodGV4dCwgeCwgeSk7XFxuXFx0XFx0fVxcblxcdFxcdHRoaXMudGV4dHVyZUxldHRlcnMubG9hZEJpdG1hcChjYW52YXMpO1xcblxcdH1cXG5cXG5cXHRwcml2YXRlIGxvYWRGb250KGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKSB7XFxuXFx0XFx0dGdkTG9hZEZvbnQoXFxcIkZ1emFyXFxcIiwgRnV6YXJGb250VVJMKS50aGVuKCgpID0+IHtcXG5cXHRcXHRcXHRjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IGNhbnZhcztcXG5cXHRcXHRcXHRjdHguY2xlYXJSZWN0KDAsIDAsIHdpZHRoLCBoZWlnaHQpO1xcblxcdFxcdFxcdGNvbnN0IGZvbnRTaXplID0gd2lkdGggLyA4O1xcblxcdFxcdFxcdGNvbnN0IG1hcmdpbiA9IGZvbnRTaXplIC8gMztcXG5cXHRcXHRcXHRjdHguZm9udCA9IGBpdGFsaWMgJHtmb250U2l6ZX1weCBGdXphcmA7XFxuXFx0XFx0XFx0Y3R4LmZpbGxTdHlsZSA9IFxcXCIjM2UzXFxcIjtcXG5cXHRcXHRcXHRsZXQgeCA9IG1hcmdpbjtcXG5cXHRcXHRcXHRsZXQgeSA9IGZvbnRTaXplICogMztcXG5cXHRcXHRcXHRsZXQgYm9sZCA9IGZhbHNlO1xcblxcdFxcdFxcdGxldCBpdGFsaWMgPSBmYWxzZTtcXG5cXHRcXHRcXHRjb25zdCB0ZXh0ID0gYCpGdXphciBpcyB0aGUgYmVzdCBmb250IGV2ZXIgbWFkZSBpbiB0aGlzIHdvcmxkIG9mIG1hZG5lc3MuIEl0IHdhcyBlbmdpbmVlcmVkIGJ5IGFuIHVua25vd24gX2dlbml1cyBoaWRkZW4gaW4gYSBzd2lzcyBjaXR5IGNhbGxlZCBHZW5ldmEuIFxcXCIwMTIzNDU2Nzg5XFxcImA7XFxuXFx0XFx0XFx0Zm9yIChjb25zdCB3b3JkIG9mIHRleHQuc3BsaXQoXFxcIiBcXFwiKSkge1xcblxcdFxcdFxcdFxcdGl0YWxpYyA9IGZhbHNlO1xcblxcdFxcdFxcdFxcdGJvbGQgPSBmYWxzZTtcXG5cXHRcXHRcXHRcXHRpZiAod29yZC5zdGFydHNXaXRoKFxcXCJfXFxcIikpIGl0YWxpYyA9IHRydWU7XFxuXFx0XFx0XFx0XFx0aWYgKHdvcmQuc3RhcnRzV2l0aChcXFwiKlxcXCIpKSBpdGFsaWMgPSBmYWxzZTtcXG5cXHRcXHRcXHRcXHRjb25zdCBjbGVhbldvcmQgPSByZW1vdmVTdHlsZSh3b3JkKTtcXG5cXHRcXHRcXHRcXHRjdHguZm9udCA9IGAke2JvbGQgPyBcXFwiYm9sZCBcXFwiIDogXFxcIlxcXCJ9JHtpdGFsaWMgPyBcXFwiaXRhbGljIFxcXCIgOiBcXFwiXFxcIn0gJHtmb250U2l6ZX1weCBGdXphcmA7XFxuXFx0XFx0XFx0XFx0Y29uc3QgbWVhc3VyZSA9IGN0eC5tZWFzdXJlVGV4dChgJHtjbGVhbldvcmR9IGApO1xcblxcdFxcdFxcdFxcdGlmICh4ID4gd2lkdGggLSBtZWFzdXJlLndpZHRoIC0gMiAqIG1hcmdpbikge1xcblxcdFxcdFxcdFxcdFxcdHggPSBtYXJnaW47XFxuXFx0XFx0XFx0XFx0XFx0eSArPSBmb250U2l6ZTtcXG5cXHRcXHRcXHRcXHR9XFxuXFx0XFx0XFx0XFx0Y3R4LmZpbGxUZXh0KGNsZWFuV29yZCwgeCwgeSk7XFxuXFx0XFx0XFx0XFx0eCArPSBtZWFzdXJlLndpZHRoO1xcblxcdFxcdFxcdH1cXG5cXHRcXHRcXHRjdHgubGluZVdpZHRoID0gMC41O1xcblxcdFxcdFxcdGN0eC5zdHJva2VTdHlsZSA9IFxcXCIjNWY1N1xcXCI7XFxuXFx0XFx0XFx0Zm9yIChsZXQgaCA9IDA7IGggPCBoZWlnaHQ7IGggKz0gZm9udFNpemUgLyA4KSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgeSA9IE1hdGguZmxvb3IoaCkgKyAwLjU7XFxuXFx0XFx0XFx0XFx0Y3R4LmJlZ2luUGF0aCgpO1xcblxcdFxcdFxcdFxcdGN0eC5tb3ZlVG8oMCwgeSk7XFxuXFx0XFx0XFx0XFx0Y3R4LmxpbmVUbyh3aWR0aCwgeSk7XFxuXFx0XFx0XFx0XFx0Y3R4LnN0cm9rZSgpO1xcblxcdFxcdFxcdH1cXG5cXHRcXHRcXHR0aGlzLnRleHR1cmVMZXR0ZXJzLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRcXHRcXHR0aGlzLmNvbnRleHQucGFpbnQoKTtcXG5cXHRcXHR9KTtcXG5cXHR9XFxufVxcblxcbmZ1bmN0aW9uIHJlbW92ZVN0eWxlKHdvcmQ6IHN0cmluZykge1xcblxcdHdoaWxlIChcXFwiKl9cXFwiLmluY2x1ZGVzKHdvcmQuY2hhckF0KDApKSkgd29yZCA9IHdvcmQuc2xpY2UoMSk7XFxuXFx0cmV0dXJuIHdvcmQ7XFxufVxcblwiXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db250YWluZXIoKSB7XG4gICAgcmV0dXJuIDw+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaGFsZi1sZWZ0XCI+PERlbW8gLz48L2Rpdj5cbiAgICAgICAgPERlbW9Db2RlIGZvY3VzPXtGT0NVU30gZnVsbD17RlVMTH0gLz5cbiAgICA8Lz5cbn0iLCJpbXBvcnQge1xuXHR0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdHR5cGUgVGdkRGF0YUdsYixcblx0dGdkTG9hZEZvbnQsXG5cdFRnZE1hdGVyaWFsR2xvYmFsLFxuXHRUZ2RQYWludGVyLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyUHJvZ3JhbSxcblx0VGdkUGFpbnRlclNreWJveCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdFRnZFRleHR1cmVDdWJlLFxuXHRUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0LFxuXHRUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhLFxuXHR0eXBlIFdlYmdsSW1hZ2UsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IFNjcmVlblVSTCBmcm9tIFwiLi9zY3JlZW4uZ2xiXCI7XG5pbXBvcnQgRHVzdFVSTCBmcm9tIFwiLi9kdXN0LndlYnBcIjtcbmltcG9ydCBGdXphckZvbnRVUkwgZnJvbSBcIi4vRnV6YXJfR1gud29mZjJcIjtcbmltcG9ydCBpbWFnZVBvc1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9wb3NYLndlYnBcIjsgLy8gK1hcbmltcG9ydCBpbWFnZVBvc1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9wb3NZLndlYnBcIjsgLy8gK1lcbmltcG9ydCBpbWFnZVBvc1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9wb3NaLndlYnBcIjsgLy8gK1pcbmltcG9ydCBpbWFnZU5lZ1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9uZWdYLndlYnBcIjsgLy8gLVhcbmltcG9ydCBpbWFnZU5lZ1kgZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9uZWdZLndlYnBcIjsgLy8gLVlcbmltcG9ydCBpbWFnZU5lZ1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9uZWdaLndlYnBcIjsgLy8gLVpcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHQvLyAjYmVnaW5cblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbigwLCAyLCAwKTtcblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg5LCA3KTtcblx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRkZXB0aDogMSxcblx0fSk7XG5cdGNvbnN0IHVuaWZvcm1DYW1lcmEgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYShjb250ZXh0KTtcblx0Y29uc3QgaW1hZ2VMZXR0ZXJzID0gYXNzZXRzLmltYWdlLmxldHRlcnM7XG5cdGNvbnN0IGltYWdlRHVzdCA9IGFzc2V0cy5pbWFnZS5kdXN0O1xuXHRjb25zdCBjYW1lcmFTa3lib3ggPSBjb250ZXh0LmNhbWVyYS5jbG9uZSgpO1xuXHRjb25zdCBza3lib3ggPSBuZXcgVGdkVGV4dHVyZUN1YmUoY29udGV4dCwge1xuXHRcdGltYWdlUG9zWDogYXNzZXRzLmltYWdlLmltYWdlUG9zWCxcblx0XHRpbWFnZVBvc1k6IGFzc2V0cy5pbWFnZS5pbWFnZVBvc1ksXG5cdFx0aW1hZ2VQb3NaOiBhc3NldHMuaW1hZ2UuaW1hZ2VQb3NaLFxuXHRcdGltYWdlTmVnWDogYXNzZXRzLmltYWdlLmltYWdlTmVnWCxcblx0XHRpbWFnZU5lZ1k6IGFzc2V0cy5pbWFnZS5pbWFnZU5lZ1ksXG5cdFx0aW1hZ2VOZWdaOiBhc3NldHMuaW1hZ2UuaW1hZ2VOZWdaLFxuXHR9KTtcblx0Y29uc3QgcGFpbnRlclNreWJveCA9IG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcblx0XHR0aW50OiBbMC40LCAwLjQsIDAuNCwgMV0sXG5cdFx0Y2FtZXJhOiBjYW1lcmFTa3lib3gsXG5cdFx0dGV4dHVyZTogc2t5Ym94LFxuXHR9KTtcblx0Y29uc3QgcGFpbnRlclNjcmVlbiA9IG5ldyBQYWludGVyU2NyZWVuKGNvbnRleHQsIHtcblx0XHR1bmlmb3JtQ2FtZXJhLFxuXHRcdGltYWdlTGV0dGVycyxcblx0XHRpbWFnZUR1c3QsXG5cdFx0YXNzZXRTY3JlZW46IGFzc2V0cy5nbGIuc2NyZWVuLFxuXHRcdHNreWJveCxcblx0fSk7XG5cdGNvbnN0IGdlb21ldHJ5ID0gYXNzZXRzLmdsYi5zY3JlZW4ubWFrZUdlb21ldHJ5KHtcblx0XHRtZXNoSW5kZXg6IFwiTWVzaFwiLFxuXHR9KTtcblx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxHbG9iYWwoe1xuXHRcdGFtYmllbnRDb2xvcjogc2t5Ym94LFxuXHR9KTtcblx0Y29uc3QgZm9vdCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XG5cdFx0Z2VvbWV0cnksXG5cdFx0bWF0ZXJpYWwsXG5cdH0pO1xuXHRjb250ZXh0LmFkZChcblx0XHRwYWludGVyU2t5Ym94LFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwibGVzc1wiLFxuXHRcdFx0Y2hpbGRyZW46IFtjbGVhciwgZm9vdCwgcGFpbnRlclNjcmVlbl0sXG5cdFx0fSksXG5cdFx0KHRpbWUpID0+IHtcblx0XHRcdGNvbnN0IGFuZ1ggPSBNYXRoLmFicygxMCAqIE1hdGguc2luKHRpbWUgKiAwLjM0MSkpO1xuXHRcdFx0Y29uc3QgYW5nWSA9IDMwICogTWF0aC5zaW4odGltZSAqIDAuNSk7XG5cdFx0XHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oYW5nWCwgYW5nWSwgMCk7XG5cdFx0XHRjYW1lcmFTa3lib3guem9vbSA9IDAuMztcblx0XHRcdGNhbWVyYVNreWJveC50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oYW5nWCwgYW5nWSArIDE2MCwgMCk7XG5cdFx0fSxcblx0KTtcblx0Y29udGV4dC5wbGF5KCk7XG5cdC8vICNlbmRcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGNvbnRyb2xsZXI9e3tcblx0XHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdFx0fX1cblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxuXHRcdFx0fX1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRnbGI6IHsgc2NyZWVuOiBTY3JlZW5VUkwgfSxcblx0XHRcdFx0aW1hZ2U6IHtcblx0XHRcdFx0XHRkdXN0OiBEdXN0VVJMLFxuXHRcdFx0XHRcdGltYWdlUG9zWCxcblx0XHRcdFx0XHRpbWFnZVBvc1ksXG5cdFx0XHRcdFx0aW1hZ2VQb3NaLFxuXHRcdFx0XHRcdGltYWdlTmVnWCxcblx0XHRcdFx0XHRpbWFnZU5lZ1ksXG5cdFx0XHRcdFx0aW1hZ2VOZWdaLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuXG5pbnRlcmZhY2UgUGFpbnRlclNjcmVlbk9wdGlvbnMge1xuXHRpbWFnZUxldHRlcnM6IFdlYmdsSW1hZ2U7XG5cdGltYWdlRHVzdDogV2ViZ2xJbWFnZTtcblx0dW5pZm9ybUNhbWVyYTogVGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYTtcblx0YXNzZXRTY3JlZW46IFRnZERhdGFHbGI7XG5cdHNreWJveDogVGdkVGV4dHVyZUN1YmU7XG59XG5cbmNsYXNzIFBhaW50ZXJTY3JlZW4gZXh0ZW5kcyBUZ2RQYWludGVyIHtcblx0cHJpdmF0ZSByZWFkb25seSB0ZXh0dXJlTGV0dGVyczogVGdkVGV4dHVyZTJEO1xuXHRwcml2YXRlIHJlYWRvbmx5IHRleHR1cmVEdXN0OiBUZ2RUZXh0dXJlMkQ7XG5cdHByaXZhdGUgcmVhZG9ubHkgcHJvZ3JhbTogVGdkUGFpbnRlclByb2dyYW07XG5cdHByaXZhdGUgcmVhZG9ubHkgdW5pZm9ybUJsb2NrOiBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0PFwidW5pVGltZVwiPjtcblxuXHRjb25zdHJ1Y3Rvcihcblx0XHRwdWJsaWMgcmVhZG9ubHkgY29udGV4dDogVGdkQ29udGV4dCxcblx0XHR7IHVuaWZvcm1DYW1lcmEsIGltYWdlRHVzdCwgYXNzZXRTY3JlZW4sIHNreWJveCB9OiBQYWludGVyU2NyZWVuT3B0aW9ucyxcblx0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHRjb25zdCBXID0gMztcblx0XHRjb25zdCBIID0gMjtcblx0XHRjb25zdCBlbGVtZW50cyA9IGFzc2V0U2NyZWVuLmdldE1lc2hQcmltaXRpdmVJbmRpY2VzKFwiU2NyZWVuXCIpO1xuXHRcdGNvbnN0IGRhdGFzZXQgPSBhc3NldFNjcmVlbi5tYWtlRGF0YXNldCh7XG5cdFx0XHRtZXNoSW5kZXg6IFwiU2NyZWVuXCIsXG5cdFx0fSk7XG5cdFx0ZGF0YXNldC5kZWJ1ZygpO1xuXHRcdGNvbnN0IHVuaWZvcm1CbG9jayA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0KGNvbnRleHQsIHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaVRpbWU6IFwiZmxvYXRcIixcblx0XHRcdH0sXG5cdFx0fSk7XG5cdFx0dGhpcy51bmlmb3JtQmxvY2sgPSB1bmlmb3JtQmxvY2s7XG5cdFx0dGhpcy50ZXh0dXJlTGV0dGVycyA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xuXHRcdFx0cGFyYW1zOiB7XG5cdFx0XHRcdG1hZ0ZpbHRlcjogXCJMSU5FQVJcIixcblx0XHRcdFx0bWluRmlsdGVyOiBcIkxJTkVBUlwiLFxuXHRcdFx0XHR3cmFwUjogXCJSRVBFQVRcIixcblx0XHRcdFx0d3JhcFM6IFwiUkVQRUFUXCIsXG5cdFx0XHRcdHdyYXBUOiBcIlJFUEVBVFwiLFxuXHRcdFx0fSxcblx0XHR9KTtcblx0XHRjb25zdCBzY2FsZSA9IDUxMjtcblx0XHRjb25zdCB7IGN0eCwgY2FudmFzIH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKFxuXHRcdFx0VyAqIHNjYWxlLFxuXHRcdFx0SCAqIHNjYWxlICogMixcblx0XHQpO1xuXHRcdHRoaXMuaW5pdENhbnZhcyhjYW52YXMsIGN0eCk7XG5cdFx0dGhpcy5sb2FkRm9udChjYW52YXMsIGN0eCk7XG5cdFx0dGhpcy50ZXh0dXJlRHVzdCA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChpbWFnZUR1c3QpO1xuXHRcdHRoaXMucHJvZ3JhbSA9IG5ldyBUZ2RQYWludGVyUHJvZ3JhbShjb250ZXh0LCB7XG5cdFx0XHRkcmF3TW9kZTogXCJUUklBTkdMRVNcIixcblx0XHRcdHN0YXRlOiB7XG5cdFx0XHRcdGJsZW5kOiBcImFkZFwiLFxuXHRcdFx0XHRjdWxsOiBcIm9mZlwiLFxuXHRcdFx0fSxcblx0XHRcdHVuaWZvcm1zOiB7IHVuaWZvcm1DYW1lcmEsIHVuaWZvcm1CbG9jayB9LFxuXHRcdFx0ZGF0YXNldCxcblx0XHRcdGVsZW1lbnRzLFxuXHRcdFx0dGV4dHVyZXM6IHtcblx0XHRcdFx0dW5pVGV4dHVyZUxldHRlcnM6IHRoaXMudGV4dHVyZUxldHRlcnMsXG5cdFx0XHRcdHVuaVRleHR1cmVEdXN0OiB0aGlzLnRleHR1cmVEdXN0LFxuXHRcdFx0XHR1bmlUZXh0dXJlU2t5Ym94OiBza3lib3gsXG5cdFx0XHR9LFxuXHRcdFx0dmFyeWluZzoge1xuXHRcdFx0XHR2YXJVVjogXCJ2ZWMyXCIsXG5cdFx0XHRcdHZhck5vcm1hbDogXCJ2ZWMzXCIsXG5cdFx0XHRcdHZhclBvc2l0aW9uOiBcInZlYzRcIixcblx0XHRcdH0sXG5cdFx0XHR2ZXJ0OiB7XG5cdFx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFx0XCJ2YXJOb3JtYWwgPSBOT1JNQUw7XCIsXG5cdFx0XHRcdFx0XCJ2YXJVViA9IFRFWENPT1JEXzA7XCIsXG5cdFx0XHRcdFx0XCJ2YXJQb3NpdGlvbiA9IHZlYzQoUE9TSVRJT04sIDEuMCk7XCIsXG5cdFx0XHRcdFx0XCJnbF9Qb3NpdGlvbiA9IHVuaVByb2plY3Rpb25NYXRyaXggKiB1bmlNb2RlbFZpZXdNYXRyaXggKiB2YXJQb3NpdGlvbjtcIixcblx0XHRcdFx0XSxcblx0XHRcdH0sXG5cdFx0XHRmcmFnOiB7XG5cdFx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFx0XCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlTGV0dGVycywgdmVjMigxLjAsIC41KSAqIHZhclVWICsgdmVjMigwLCAwLjA1ICogdW5pVGltZSkpO1wiLFxuXHRcdFx0XHRcdFwiZmxvYXQgZGlzdCA9IGZyYWN0KHVuaVRpbWUpIC0gZnJhY3QodmFyVVYueSk7XCIsXG5cdFx0XHRcdFx0XCJpZiAoZGlzdCA8IDAuMCkgZGlzdCArPSAxLjA7XCIsXG5cdFx0XHRcdFx0XCJkaXN0ID0gMS4wIC8gKDYuMCAqIGRpc3QpO1wiLFxuXHRcdFx0XHRcdFwiY29sb3IucmdiICo9IGRpc3QgKiAoZ2xfRnJvbnRGYWNpbmcgPyAxLjAgOiAwLjE1KTtcIixcblx0XHRcdFx0XHRcImNvbG9yLnJnYiAqPSB0ZXh0dXJlKHVuaVRleHR1cmVEdXN0LCB2YXJVVikucjtcIixcblx0XHRcdFx0XHRcIkZyYWdDb2xvciA9IGNvbG9yO1wiLFxuXHRcdFx0XHRcdFwiaWYgKCFnbF9Gcm9udEZhY2luZykgcmV0dXJuO1wiLFxuXHRcdFx0XHRcdFwidmVjMyBOID0gbm9ybWFsaXplKHZhck5vcm1hbCk7XCIsXG5cdFx0XHRcdFx0XCJ2ZWMzIFYgPSBub3JtYWxpemUodW5pQ2FtZXJhUG9zaXRpb24gLSB2YXJQb3NpdGlvbi54eXopO1wiLFxuXHRcdFx0XHRcdFwidmVjMyBSID0gcmVmbGVjdCgtViwgTik7XCIsXG5cdFx0XHRcdFx0XCJ2ZWMzIHNwZWN1bGFyID0gdGV4dHVyZUxvZCh1bmlUZXh0dXJlU2t5Ym94LCBSLCAwLjApLnJnYjtcIixcblx0XHRcdFx0XHRcInNwZWN1bGFyID0gcG93KHNwZWN1bGFyLCB2ZWMzKDUuMCkpO1wiLFxuXHRcdFx0XHRcdFwiRnJhZ0NvbG9yLnJnYiArPSBzcGVjdWxhciAqIC41O1wiLFxuXHRcdFx0XHRdLFxuXHRcdFx0fSxcblx0XHR9KTtcblx0fVxuXG5cdGRlbGV0ZSgpIHtcblx0XHR0aGlzLnRleHR1cmVMZXR0ZXJzLmRlbGV0ZSgpO1xuXHRcdHRoaXMucHJvZ3JhbS5kZWxldGUoKTtcblx0fVxuXG5cdHBhaW50KHRpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcikge1xuXHRcdHRoaXMudW5pZm9ybUJsb2NrLnZhbHVlcy51bmlUaW1lID0gdGltZTtcblx0XHR0aGlzLnByb2dyYW0ucGFpbnQodGltZSwgZGVsdGEpO1xuXHR9XG5cblx0cHJpdmF0ZSBpbml0Q2FudmFzKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKSB7XG5cdFx0Y29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSBjYW52YXM7XG5cdFx0Y29uc3QgdGV4dCA9IFwiTG9hZGluZy4uLlwiO1xuXHRcdGN0eC5mb250ID0gYGJvbGQgJHt3aWR0aCAvIDd9cHggbW9ub3NwYWNlYDtcblx0XHRjb25zdCBtZWFzdXJlID0gY3R4Lm1lYXN1cmVUZXh0KHRleHQpO1xuXHRcdGN0eC5maWxsU3R5bGUgPSBcIiMzZTNcIjtcblx0XHRjb25zdCBoID0gaGVpZ2h0IC8gNTtcblx0XHRjb25zdCB4ID0gKHdpZHRoIC0gbWVhc3VyZS53aWR0aCkgLyAyO1xuXHRcdGZvciAobGV0IHkgPSBoOyB5IDwgaGVpZ2h0OyB5ICs9IGgpIHtcblx0XHRcdGN0eC5maWxsVGV4dCh0ZXh0LCB4LCB5KTtcblx0XHR9XG5cdFx0dGhpcy50ZXh0dXJlTGV0dGVycy5sb2FkQml0bWFwKGNhbnZhcyk7XG5cdH1cblxuXHRwcml2YXRlIGxvYWRGb250KGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKSB7XG5cdFx0dGdkTG9hZEZvbnQoXCJGdXphclwiLCBGdXphckZvbnRVUkwpLnRoZW4oKCkgPT4ge1xuXHRcdFx0Y29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSBjYW52YXM7XG5cdFx0XHRjdHguY2xlYXJSZWN0KDAsIDAsIHdpZHRoLCBoZWlnaHQpO1xuXHRcdFx0Y29uc3QgZm9udFNpemUgPSB3aWR0aCAvIDg7XG5cdFx0XHRjb25zdCBtYXJnaW4gPSBmb250U2l6ZSAvIDM7XG5cdFx0XHRjdHguZm9udCA9IGBpdGFsaWMgJHtmb250U2l6ZX1weCBGdXphcmA7XG5cdFx0XHRjdHguZmlsbFN0eWxlID0gXCIjM2UzXCI7XG5cdFx0XHRsZXQgeCA9IG1hcmdpbjtcblx0XHRcdGxldCB5ID0gZm9udFNpemUgKiAzO1xuXHRcdFx0bGV0IGJvbGQgPSBmYWxzZTtcblx0XHRcdGxldCBpdGFsaWMgPSBmYWxzZTtcblx0XHRcdGNvbnN0IHRleHQgPSBgKkZ1emFyIGlzIHRoZSBiZXN0IGZvbnQgZXZlciBtYWRlIGluIHRoaXMgd29ybGQgb2YgbWFkbmVzcy4gSXQgd2FzIGVuZ2luZWVyZWQgYnkgYW4gdW5rbm93biBfZ2VuaXVzIGhpZGRlbiBpbiBhIHN3aXNzIGNpdHkgY2FsbGVkIEdlbmV2YS4gXCIwMTIzNDU2Nzg5XCJgO1xuXHRcdFx0Zm9yIChjb25zdCB3b3JkIG9mIHRleHQuc3BsaXQoXCIgXCIpKSB7XG5cdFx0XHRcdGl0YWxpYyA9IGZhbHNlO1xuXHRcdFx0XHRib2xkID0gZmFsc2U7XG5cdFx0XHRcdGlmICh3b3JkLnN0YXJ0c1dpdGgoXCJfXCIpKSBpdGFsaWMgPSB0cnVlO1xuXHRcdFx0XHRpZiAod29yZC5zdGFydHNXaXRoKFwiKlwiKSkgaXRhbGljID0gZmFsc2U7XG5cdFx0XHRcdGNvbnN0IGNsZWFuV29yZCA9IHJlbW92ZVN0eWxlKHdvcmQpO1xuXHRcdFx0XHRjdHguZm9udCA9IGAke2JvbGQgPyBcImJvbGQgXCIgOiBcIlwifSR7aXRhbGljID8gXCJpdGFsaWMgXCIgOiBcIlwifSAke2ZvbnRTaXplfXB4IEZ1emFyYDtcblx0XHRcdFx0Y29uc3QgbWVhc3VyZSA9IGN0eC5tZWFzdXJlVGV4dChgJHtjbGVhbldvcmR9IGApO1xuXHRcdFx0XHRpZiAoeCA+IHdpZHRoIC0gbWVhc3VyZS53aWR0aCAtIDIgKiBtYXJnaW4pIHtcblx0XHRcdFx0XHR4ID0gbWFyZ2luO1xuXHRcdFx0XHRcdHkgKz0gZm9udFNpemU7XG5cdFx0XHRcdH1cblx0XHRcdFx0Y3R4LmZpbGxUZXh0KGNsZWFuV29yZCwgeCwgeSk7XG5cdFx0XHRcdHggKz0gbWVhc3VyZS53aWR0aDtcblx0XHRcdH1cblx0XHRcdGN0eC5saW5lV2lkdGggPSAwLjU7XG5cdFx0XHRjdHguc3Ryb2tlU3R5bGUgPSBcIiM1ZjU3XCI7XG5cdFx0XHRmb3IgKGxldCBoID0gMDsgaCA8IGhlaWdodDsgaCArPSBmb250U2l6ZSAvIDgpIHtcblx0XHRcdFx0Y29uc3QgeSA9IE1hdGguZmxvb3IoaCkgKyAwLjU7XG5cdFx0XHRcdGN0eC5iZWdpblBhdGgoKTtcblx0XHRcdFx0Y3R4Lm1vdmVUbygwLCB5KTtcblx0XHRcdFx0Y3R4LmxpbmVUbyh3aWR0aCwgeSk7XG5cdFx0XHRcdGN0eC5zdHJva2UoKTtcblx0XHRcdH1cblx0XHRcdHRoaXMudGV4dHVyZUxldHRlcnMubG9hZEJpdG1hcChjYW52YXMpO1xuXHRcdFx0dGhpcy5jb250ZXh0LnBhaW50KCk7XG5cdFx0fSk7XG5cdH1cbn1cblxuZnVuY3Rpb24gcmVtb3ZlU3R5bGUod29yZDogc3RyaW5nKSB7XG5cdHdoaWxlIChcIipfXCIuaW5jbHVkZXMod29yZC5jaGFyQXQoMCkpKSB3b3JkID0gd29yZC5zbGljZSgxKTtcblx0cmV0dXJuIHdvcmQ7XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJQcm9ncmFtIiwiVGdkVW5pZm9ybUJ1ZmZlck9iamVjdCIsIlRnZFZlYzIiLCJWaWV3IiwiaW5pdCIsImNvbnRleHQiLCJjbGVhciIsInVuaWZvcm1DYW1lcmEiLCJ1bmlmb3JtUGl4ZWxzIiwidW5pUGl4ZWxzIiwicGFpbnRlciIsIkZsb2F0MzJBcnJheSIsIm9uRGVsZXRlIiwiY2FtZXJhIiwidGhpY2tuZXNzIiwidGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCIsInRnZExvYWRGb250IiwiVGdkTWF0ZXJpYWxHbG9iYWwiLCJUZ2RQYWludGVyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU2t5Ym94IiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVGV4dHVyZUN1YmUiLCJUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhIiwiU2NyZWVuVVJMIiwiRHVzdFVSTCIsIkZ1emFyRm9udFVSTCIsImltYWdlUG9zWCIsImltYWdlUG9zWSIsImltYWdlUG9zWiIsImltYWdlTmVnWCIsImltYWdlTmVnWSIsImltYWdlTmVnWiIsImFzc2V0cyIsImltYWdlTGV0dGVycyIsImltYWdlRHVzdCIsImNhbWVyYVNreWJveCIsInNreWJveCIsInBhaW50ZXJTa3lib3giLCJwYWludGVyU2NyZWVuIiwiUGFpbnRlclNjcmVlbiIsImdlb21ldHJ5IiwibWF0ZXJpYWwiLCJmb290IiwidGltZSIsImFuZ1giLCJNYXRoIiwiYW5nWSIsInBhcmFtIiwiYXNzZXRTY3JlZW4iLCJXIiwiSCIsImVsZW1lbnRzIiwiZGF0YXNldCIsInVuaWZvcm1CbG9jayIsInNjYWxlIiwiX3RnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJjdHgiLCJjYW52YXMiLCJfZGVsZXRlIiwicGFpbnQiLCJkZWx0YSIsImluaXRDYW52YXMiLCJ3aWR0aCIsImhlaWdodCIsInRleHQiLCJtZWFzdXJlIiwiaCIsIngiLCJ5IiwibG9hZEZvbnQiLCJmb250U2l6ZSIsIm1hcmdpbiIsImJvbGQiLCJpdGFsaWMiLCJfaXRlcmF0b3JFcnJvciIsIndvcmQiLCJjbGVhbldvcmQiLCJyZW1vdmVTdHlsZSIsInkxIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ25CO0FBRTlCLElBQU1FLFFBQVE7SUFBQyxhQUFZO0FBQTg4RTtBQUN6K0UsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCxzQ0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7O0FDTndCO0FBRWlCO0FBRXpDLFNBQVM7QUFDVCxTQUFTTyxLQUFLQyxPQUFtQjtJQUNoQ0EsUUFBUSxNQUFNLENBQUMsT0FBTyxDQUFDLFFBQVEsR0FBRztJQUNsQyxJQUFNQyxRQUFRLElBQUlQLCtDQUFlQSxDQUFDTSxTQUFTO1FBQzFDLE9BQU87WUFBQztZQUFHO1lBQUc7WUFBRztTQUFFO1FBQ25CLE9BQU87SUFDUjtJQUNBLElBQU1FLGdCQUFnQixJQUFJTixzREFBc0JBLENBQUNJLFNBQVM7UUFDekQsVUFBVTtZQUNULG9CQUFvQjtZQUNwQixxQkFBcUI7UUFDdEI7SUFDRDtJQUNBLElBQU1HLGdCQUFnQixJQUFJUCxzREFBc0JBLENBQUNJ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