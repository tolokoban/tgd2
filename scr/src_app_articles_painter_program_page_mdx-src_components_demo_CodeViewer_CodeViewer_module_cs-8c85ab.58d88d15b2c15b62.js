"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_program_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_cs-8c85ab"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9wcm9ncmFtX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jcy04Yzg1YWIuNThkODhkMTViMmMxNWI2Mi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wcm9ncmFtL18vbWFpbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wcm9ncmFtL18vbWFpbi5kZW1vL21haW4uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvcHJvZ3JhbS9fL21hdHJpeC5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9wcm9ncmFtL18vbWF0cml4LmRlbW8vbWF0cml4LmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL3Byb2dyYW0vcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL21haW4uZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMTA7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAsIDAsIDAsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHVuaWZvcm1DYW1lcmEgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdChjb250ZXh0LCB7XFxuXFx0XFx0dW5pZm9ybXM6IHtcXG5cXHRcXHRcXHR1bmlNb2RlbFZpZXdNYXRyaXg6IFxcXCJtYXQ0XFxcIixcXG5cXHRcXHRcXHR1bmlQcm9qZWN0aW9uTWF0cml4OiBcXFwibWF0NFxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlmb3JtUGl4ZWxzID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xcblxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0dW5pUGl4ZWxzOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlQaXhlbHMgPSBuZXcgVGdkVmVjMigpO1xcblxcdGNvbnN0IHBhaW50ZXIgPSBuZXcgVGdkUGFpbnRlclByb2dyYW0oY29udGV4dCwge1xcblxcdFxcdGRyYXdNb2RlOiBcXFwiVFJJQU5HTEVfU1RSSVBcXFwiLFxcblxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0dW5pZm9ybUNhbWVyYSxcXG5cXHRcXHRcXHR1bmlmb3JtUGl4ZWxzLFxcblxcdFxcdH0sXFxuXFx0XFx0dmFyeWluZzoge1xcblxcdFxcdFxcdHZhckNvbG9yOiBcXFwidmVjNFxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRkYXRhc2V0OiBbXFxuXFx0XFx0XFx0e1xcblxcdFxcdFxcdFxcdGF0dHJpYnM6IHtcXG5cXHRcXHRcXHRcXHRcXHRhdHRQb3M6IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHR0eXBlOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0ZGF0YTogbmV3IEZsb2F0MzJBcnJheShbKzEsIDAsICsxLCArMSwgLTEsIDAsIC0xLCArMV0pLFxcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHtcXG5cXHRcXHRcXHRcXHRkaXZpc29yOiAxLFxcblxcdFxcdFxcdFxcdGF0dHJpYnM6IHtcXG5cXHRcXHRcXHRcXHRcXHRhdHRWZWM6IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHR0eXBlOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0ZGF0YTogbmV3IEZsb2F0MzJBcnJheShbMSwgMCwgMCwgMCwgMSwgMCwgMCwgMCwgMV0pLFxcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0XFx0YXR0Q29sOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dHlwZTogXFxcInZlYzNcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWzEsIDAuMiwgMC4yLCAwLjIsIDEsIDAuMiwgMC4yLCAwLjIsIDFdKSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRdLFxcblxcdFxcdHZlcnQ6IHtcXG5cXHRcXHRcXHRtYWluQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcXCJ2YXJDb2xvciA9IHZlYzQoYXR0Q29sLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFxcInZlYzQgcG9pbnQgPSB1bmlQcm9qZWN0aW9uTWF0cml4ICogdW5pTW9kZWxWaWV3TWF0cml4ICogdmVjNChhdHRWZWMsIDEuMCk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwidmVjMiByYWRpYWwgPSBub3JtYWxpemUodmVjMigtcG9pbnQueSwgcG9pbnQueCkpICogdW5pUGl4ZWxzICogcG9pbnQudztcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJwb2ludC54eSAqPSBhdHRQb3MueTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJwb2ludC54eSArPSByYWRpYWwgKiBhdHRQb3MueDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJnbF9Qb3NpdGlvbiA9IHBvaW50O1xcXCIsXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9LFxcblxcdFxcdGZyYWc6IHtcXG5cXHRcXHRcXHRtYWluQ29kZTogW1xcXCJGcmFnQ29sb3IgPSB2YXJDb2xvcjtcXFwiXSxcXG5cXHRcXHR9LFxcblxcdFxcdHN0YXRlOiB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRibGVuZDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRvbkRlbGV0ZTogKCkgPT4ge1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEuZGVsZXRlKCk7XFxuXFx0XFx0XFx0dW5pZm9ybVBpeGVscy5kZWxldGUoKTtcXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdCgpID0+IHtcXG5cXHRcXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLnZhbHVlcy51bmlNb2RlbFZpZXdNYXRyaXggPSBjYW1lcmEubWF0cml4TW9kZWxWaWV3O1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEudmFsdWVzLnVuaVByb2plY3Rpb25NYXRyaXggPSBjYW1lcmEubWF0cml4UHJvamVjdGlvbjtcXG5cXHRcXHRcXHRjb25zdCB0aGlja25lc3MgPSAyO1xcblxcdFxcdFxcdHVuaVBpeGVscy54ID0gdGhpY2tuZXNzIC8gY29udGV4dC53aWR0aDtcXG5cXHRcXHRcXHR1bmlQaXhlbHMueSA9IHRoaWNrbmVzcyAvIGNvbnRleHQuaGVpZ2h0O1xcblxcdFxcdFxcdHVuaWZvcm1QaXhlbHMudmFsdWVzLnVuaVBpeGVscyA9IHVuaVBpeGVscztcXG5cXHRcXHR9LFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdHBhaW50ZXIsXFxuXFx0XFx0Ly8gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0Ly8gICAgIGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0Ly8gICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpXSxcXG5cXHRcXHQvLyB9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRwYWludGVyLmRlYnVnKCk7XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJQcm9ncmFtLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHRUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0LFxcblxcdFRnZFZlYzIsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcgZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMTA7XFxuXFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRjb2xvcjogWzAsIDAsIDAsIDFdLFxcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHVuaWZvcm1DYW1lcmEgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdChjb250ZXh0LCB7XFxuXFx0XFx0dW5pZm9ybXM6IHtcXG5cXHRcXHRcXHR1bmlNb2RlbFZpZXdNYXRyaXg6IFxcXCJtYXQ0XFxcIixcXG5cXHRcXHRcXHR1bmlQcm9qZWN0aW9uTWF0cml4OiBcXFwibWF0NFxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlmb3JtUGl4ZWxzID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xcblxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0dW5pUGl4ZWxzOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCB1bmlQaXhlbHMgPSBuZXcgVGdkVmVjMigpO1xcblxcdGNvbnN0IHBhaW50ZXIgPSBuZXcgVGdkUGFpbnRlclByb2dyYW0oY29udGV4dCwge1xcblxcdFxcdGRyYXdNb2RlOiBcXFwiVFJJQU5HTEVfU1RSSVBcXFwiLFxcblxcdFxcdHVuaWZvcm1zOiB7XFxuXFx0XFx0XFx0dW5pZm9ybUNhbWVyYSxcXG5cXHRcXHRcXHR1bmlmb3JtUGl4ZWxzLFxcblxcdFxcdH0sXFxuXFx0XFx0dmFyeWluZzoge1xcblxcdFxcdFxcdHZhckNvbG9yOiBcXFwidmVjNFxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRkYXRhc2V0OiBbXFxuXFx0XFx0XFx0e1xcblxcdFxcdFxcdFxcdGF0dHJpYnM6IHtcXG5cXHRcXHRcXHRcXHRcXHRhdHRQb3M6IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHR0eXBlOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0ZGF0YTogbmV3IEZsb2F0MzJBcnJheShbKzEsIDAsICsxLCArMSwgLTEsIDAsIC0xLCArMV0pLFxcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHtcXG5cXHRcXHRcXHRcXHRkaXZpc29yOiAxLFxcblxcdFxcdFxcdFxcdGF0dHJpYnM6IHtcXG5cXHRcXHRcXHRcXHRcXHRhdHRWZWM6IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHR0eXBlOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFx0ZGF0YTogbmV3IEZsb2F0MzJBcnJheShbMSwgMCwgMCwgMCwgMSwgMCwgMCwgMCwgMV0pLFxcblxcdFxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0XFx0YXR0Q29sOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dHlwZTogXFxcInZlYzNcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWzEsIDAuMiwgMC4yLCAwLjIsIDEsIDAuMiwgMC4yLCAwLjIsIDFdKSxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRdLFxcblxcdFxcdHZlcnQ6IHtcXG5cXHRcXHRcXHRtYWluQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcXCJ2YXJDb2xvciA9IHZlYzQoYXR0Q29sLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFxcInZlYzQgcG9pbnQgPSB1bmlQcm9qZWN0aW9uTWF0cml4ICogdW5pTW9kZWxWaWV3TWF0cml4ICogdmVjNChhdHRWZWMsIDEuMCk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwidmVjMiByYWRpYWwgPSBub3JtYWxpemUodmVjMigtcG9pbnQueSwgcG9pbnQueCkpICogdW5pUGl4ZWxzICogcG9pbnQudztcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJwb2ludC54eSAqPSBhdHRQb3MueTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJwb2ludC54eSArPSByYWRpYWwgKiBhdHRQb3MueDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcXCJnbF9Qb3NpdGlvbiA9IHBvaW50O1xcXCIsXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9LFxcblxcdFxcdGZyYWc6IHtcXG5cXHRcXHRcXHRtYWluQ29kZTogW1xcXCJGcmFnQ29sb3IgPSB2YXJDb2xvcjtcXFwiXSxcXG5cXHRcXHR9LFxcblxcdFxcdHN0YXRlOiB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRibGVuZDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcIm9mZlxcXCIsXFxuXFx0XFx0fSxcXG5cXHRcXHRvbkRlbGV0ZTogKCkgPT4ge1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEuZGVsZXRlKCk7XFxuXFx0XFx0XFx0dW5pZm9ybVBpeGVscy5kZWxldGUoKTtcXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdCgpID0+IHtcXG5cXHRcXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcXG5cXHRcXHRcXHR1bmlmb3JtQ2FtZXJhLnZhbHVlcy51bmlNb2RlbFZpZXdNYXRyaXggPSBjYW1lcmEubWF0cml4TW9kZWxWaWV3O1xcblxcdFxcdFxcdHVuaWZvcm1DYW1lcmEudmFsdWVzLnVuaVByb2plY3Rpb25NYXRyaXggPSBjYW1lcmEubWF0cml4UHJvamVjdGlvbjtcXG5cXHRcXHRcXHRjb25zdCB0aGlja25lc3MgPSAyO1xcblxcdFxcdFxcdHVuaVBpeGVscy54ID0gdGhpY2tuZXNzIC8gY29udGV4dC53aWR0aDtcXG5cXHRcXHRcXHR1bmlQaXhlbHMueSA9IHRoaWNrbmVzcyAvIGNvbnRleHQuaGVpZ2h0O1xcblxcdFxcdFxcdHVuaWZvcm1QaXhlbHMudmFsdWVzLnVuaVBpeGVscyA9IHVuaVBpeGVscztcXG5cXHRcXHR9LFxcblxcdFxcdGNsZWFyLFxcblxcdFxcdHBhaW50ZXIsXFxuXFx0XFx0Ly8gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0Ly8gICAgIGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0Ly8gICAgIGNoaWxkcmVuOiBbbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQpXSxcXG5cXHRcXHQvLyB9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRwYWludGVyLmRlYnVnKCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHR3aWR0aD1cXFwiNTEycHhcXFwiXFxuXFx0XFx0XFx0aGVpZ2h0PVxcXCI1MTJweFxcXCJcXG5cXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdH19XFxuXFx0XFx0XFx0b3B0aW9ucz17e1xcblxcdFxcdFxcdFxcdHByZXNlcnZlRHJhd2luZ0J1ZmZlcjogdHJ1ZSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclByb2dyYW0sXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0VGdkVW5pZm9ybUJ1ZmZlck9iamVjdCxcblx0VGdkVmVjMixcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuLy8gI2JlZ2luXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDEwO1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMCwgMCwgMCwgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCB1bmlmb3JtQ2FtZXJhID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xuXHRcdHVuaWZvcm1zOiB7XG5cdFx0XHR1bmlNb2RlbFZpZXdNYXRyaXg6IFwibWF0NFwiLFxuXHRcdFx0dW5pUHJvamVjdGlvbk1hdHJpeDogXCJtYXQ0XCIsXG5cdFx0fSxcblx0fSk7XG5cdGNvbnN0IHVuaWZvcm1QaXhlbHMgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdChjb250ZXh0LCB7XG5cdFx0dW5pZm9ybXM6IHtcblx0XHRcdHVuaVBpeGVsczogXCJ2ZWMyXCIsXG5cdFx0fSxcblx0fSk7XG5cdGNvbnN0IHVuaVBpeGVscyA9IG5ldyBUZ2RWZWMyKCk7XG5cdGNvbnN0IHBhaW50ZXIgPSBuZXcgVGdkUGFpbnRlclByb2dyYW0oY29udGV4dCwge1xuXHRcdGRyYXdNb2RlOiBcIlRSSUFOR0xFX1NUUklQXCIsXG5cdFx0dW5pZm9ybXM6IHtcblx0XHRcdHVuaWZvcm1DYW1lcmEsXG5cdFx0XHR1bmlmb3JtUGl4ZWxzLFxuXHRcdH0sXG5cdFx0dmFyeWluZzoge1xuXHRcdFx0dmFyQ29sb3I6IFwidmVjNFwiLFxuXHRcdH0sXG5cdFx0ZGF0YXNldDogW1xuXHRcdFx0e1xuXHRcdFx0XHRhdHRyaWJzOiB7XG5cdFx0XHRcdFx0YXR0UG9zOiB7XG5cdFx0XHRcdFx0XHR0eXBlOiBcInZlYzJcIixcblx0XHRcdFx0XHRcdGRhdGE6IG5ldyBGbG9hdDMyQXJyYXkoWysxLCAwLCArMSwgKzEsIC0xLCAwLCAtMSwgKzFdKSxcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHR9LFxuXHRcdFx0fSxcblx0XHRcdHtcblx0XHRcdFx0ZGl2aXNvcjogMSxcblx0XHRcdFx0YXR0cmliczoge1xuXHRcdFx0XHRcdGF0dFZlYzoge1xuXHRcdFx0XHRcdFx0dHlwZTogXCJ2ZWMzXCIsXG5cdFx0XHRcdFx0XHRkYXRhOiBuZXcgRmxvYXQzMkFycmF5KFsxLCAwLCAwLCAwLCAxLCAwLCAwLCAwLCAxXSksXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRhdHRDb2w6IHtcblx0XHRcdFx0XHRcdHR5cGU6IFwidmVjM1wiLFxuXHRcdFx0XHRcdFx0ZGF0YTogbmV3IEZsb2F0MzJBcnJheShbMSwgMC4yLCAwLjIsIDAuMiwgMSwgMC4yLCAwLjIsIDAuMiwgMV0pLFxuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdH0sXG5cdFx0XHR9LFxuXHRcdF0sXG5cdFx0dmVydDoge1xuXHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XCJ2YXJDb2xvciA9IHZlYzQoYXR0Q29sLCAxLjApO1wiLFxuXHRcdFx0XHRcInZlYzQgcG9pbnQgPSB1bmlQcm9qZWN0aW9uTWF0cml4ICogdW5pTW9kZWxWaWV3TWF0cml4ICogdmVjNChhdHRWZWMsIDEuMCk7XCIsXG5cdFx0XHRcdFwidmVjMiByYWRpYWwgPSBub3JtYWxpemUodmVjMigtcG9pbnQueSwgcG9pbnQueCkpICogdW5pUGl4ZWxzICogcG9pbnQudztcIixcblx0XHRcdFx0XCJwb2ludC54eSAqPSBhdHRQb3MueTtcIixcblx0XHRcdFx0XCJwb2ludC54eSArPSByYWRpYWwgKiBhdHRQb3MueDtcIixcblx0XHRcdFx0XCJnbF9Qb3NpdGlvbiA9IHBvaW50O1wiLFxuXHRcdFx0XSxcblx0XHR9LFxuXHRcdGZyYWc6IHtcblx0XHRcdG1haW5Db2RlOiBbXCJGcmFnQ29sb3IgPSB2YXJDb2xvcjtcIl0sXG5cdFx0fSxcblx0XHRzdGF0ZToge1xuXHRcdFx0ZGVwdGg6IFwibGVzc1wiLFxuXHRcdFx0YmxlbmQ6IFwib2ZmXCIsXG5cdFx0XHRjdWxsOiBcIm9mZlwiLFxuXHRcdH0sXG5cdFx0b25EZWxldGU6ICgpID0+IHtcblx0XHRcdHVuaWZvcm1DYW1lcmEuZGVsZXRlKCk7XG5cdFx0XHR1bmlmb3JtUGl4ZWxzLmRlbGV0ZSgpO1xuXHRcdH0sXG5cdH0pO1xuXHRjb250ZXh0LmFkZChcblx0XHQoKSA9PiB7XG5cdFx0XHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dDtcblx0XHRcdHVuaWZvcm1DYW1lcmEudmFsdWVzLnVuaU1vZGVsVmlld01hdHJpeCA9IGNhbWVyYS5tYXRyaXhNb2RlbFZpZXc7XG5cdFx0XHR1bmlmb3JtQ2FtZXJhLnZhbHVlcy51bmlQcm9qZWN0aW9uTWF0cml4ID0gY2FtZXJhLm1hdHJpeFByb2plY3Rpb247XG5cdFx0XHRjb25zdCB0aGlja25lc3MgPSAyO1xuXHRcdFx0dW5pUGl4ZWxzLnggPSB0aGlja25lc3MgLyBjb250ZXh0LndpZHRoO1xuXHRcdFx0dW5pUGl4ZWxzLnkgPSB0aGlja25lc3MgLyBjb250ZXh0LmhlaWdodDtcblx0XHRcdHVuaWZvcm1QaXhlbHMudmFsdWVzLnVuaVBpeGVscyA9IHVuaVBpeGVscztcblx0XHR9LFxuXHRcdGNsZWFyLFxuXHRcdHBhaW50ZXIsXG5cdFx0Ly8gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0Ly8gICAgIGRlcHRoOiBcImxlc3NcIixcblx0XHQvLyAgICAgY2hpbGRyZW46IFtuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCldLFxuXHRcdC8vIH0pLFxuXHQpO1xuXHRjb250ZXh0LnBhaW50KCk7XG5cdHBhaW50ZXIuZGVidWcoKTtcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGdpem1vXG5cdFx0XHR3aWR0aD1cIjUxMnB4XCJcblx0XHRcdGhlaWdodD1cIjUxMnB4XCJcblx0XHRcdGNvbnRyb2xsZXI9e3tcblx0XHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdFx0fX1cblx0XHRcdG9wdGlvbnM9e3tcblx0XHRcdFx0cHJlc2VydmVEcmF3aW5nQnVmZmVyOiB0cnVlLFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWF0cml4LmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5zZXRQb3NpdGlvbigwLCAyLCAwKTtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDksIDcpO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgdW5pZm9ybUNhbWVyYSA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhKGNvbnRleHQpO1xcblxcdGNvbnN0IGltYWdlTGV0dGVycyA9IGFzc2V0cy5pbWFnZS5sZXR0ZXJzO1xcblxcdGNvbnN0IGltYWdlRHVzdCA9IGFzc2V0cy5pbWFnZS5kdXN0O1xcblxcdGNvbnN0IGNhbWVyYVNreWJveCA9IGNvbnRleHQuY2FtZXJhLmNsb25lKCk7XFxuXFx0Y29uc3Qgc2t5Ym94ID0gbmV3IFRnZFRleHR1cmVDdWJlKGNvbnRleHQsIHtcXG5cXHRcXHRpbWFnZVBvc1g6IGFzc2V0cy5pbWFnZS5pbWFnZVBvc1gsXFxuXFx0XFx0aW1hZ2VQb3NZOiBhc3NldHMuaW1hZ2UuaW1hZ2VQb3NZLFxcblxcdFxcdGltYWdlUG9zWjogYXNzZXRzLmltYWdlLmltYWdlUG9zWixcXG5cXHRcXHRpbWFnZU5lZ1g6IGFzc2V0cy5pbWFnZS5pbWFnZU5lZ1gsXFxuXFx0XFx0aW1hZ2VOZWdZOiBhc3NldHMuaW1hZ2UuaW1hZ2VOZWdZLFxcblxcdFxcdGltYWdlTmVnWjogYXNzZXRzLmltYWdlLmltYWdlTmVnWixcXG5cXHR9KTtcXG5cXHRjb25zdCBwYWludGVyU2t5Ym94ID0gbmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xcblxcdFxcdHRpbnQ6IFswLjQsIDAuNCwgMC40LCAxXSxcXG5cXHRcXHRjYW1lcmE6IGNhbWVyYVNreWJveCxcXG5cXHRcXHR0ZXh0dXJlOiBza3lib3gsXFxuXFx0fSk7XFxuXFx0Y29uc3QgcGFpbnRlclNjcmVlbiA9IG5ldyBQYWludGVyU2NyZWVuKGNvbnRleHQsIHtcXG5cXHRcXHR1bmlmb3JtQ2FtZXJhLFxcblxcdFxcdGltYWdlTGV0dGVycyxcXG5cXHRcXHRpbWFnZUR1c3QsXFxuXFx0XFx0YXNzZXRTY3JlZW46IGFzc2V0cy5nbGIuc2NyZWVuLFxcblxcdFxcdHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb25zdCBnZW9tZXRyeSA9IGFzc2V0cy5nbGIuc2NyZWVuLm1ha2VHZW9tZXRyeSh7XFxuXFx0XFx0bWVzaEluZGV4OiBcXFwiTWVzaFxcXCIsXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxHbG9iYWwoe1xcblxcdFxcdGFtYmllbnRDb2xvcjogc2t5Ym94LFxcblxcdH0pO1xcblxcdGNvbnN0IGZvb3QgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdHBhaW50ZXJTa3lib3gsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW2NsZWFyLCBmb290LCBwYWludGVyU2NyZWVuXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHQodGltZSkgPT4ge1xcblxcdFxcdFxcdGNvbnN0IGFuZ1ggPSBNYXRoLmFicygxMCAqIE1hdGguc2luKHRpbWUgKiAwLjM0MSkpO1xcblxcdFxcdFxcdGNvbnN0IGFuZ1kgPSAzMCAqIE1hdGguc2luKHRpbWUgKiAwLjUpO1xcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihhbmdYLCBhbmdZLCAwKTtcXG5cXHRcXHRcXHRjYW1lcmFTa3lib3guem9vbSA9IDAuMztcXG5cXHRcXHRcXHRjYW1lcmFTa3lib3gudHJhbnNmby5zZXRFdWxlclJvdGF0aW9uKGFuZ1gsIGFuZ1kgKyAxNjAsIDApO1xcblxcdFxcdH0sXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0dHlwZSBUZ2REYXRhR2xiLFxcblxcdHRnZExvYWRGb250LFxcblxcdFRnZE1hdGVyaWFsR2xvYmFsLFxcblxcdFRnZFBhaW50ZXIsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJQcm9ncmFtLFxcblxcdFRnZFBhaW50ZXJTa3lib3gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHRUZ2RUZXh0dXJlQ3ViZSxcXG5cXHRUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0LFxcblxcdFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEsXFxuXFx0dHlwZSBXZWJnbEltYWdlLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgU2NyZWVuVVJMIGZyb20gXFxcIi4vc2NyZWVuLmdsYlxcXCI7XFxuaW1wb3J0IER1c3RVUkwgZnJvbSBcXFwiLi9kdXN0LndlYnBcXFwiO1xcbmltcG9ydCBGdXphckZvbnRVUkwgZnJvbSBcXFwiLi9GdXphcl9HWC53b2ZmMlxcXCI7XFxuaW1wb3J0IGltYWdlUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvZWxlY3RyaWMtYm9hcmQvcG9zWC53ZWJwXFxcIjsgLy8gK1hcXG5pbXBvcnQgaW1hZ2VQb3NZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9wb3NZLndlYnBcXFwiOyAvLyArWVxcbmltcG9ydCBpbWFnZVBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL3Bvc1oud2VicFxcXCI7IC8vICtaXFxuaW1wb3J0IGltYWdlTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvZWxlY3RyaWMtYm9hcmQvbmVnWC53ZWJwXFxcIjsgLy8gLVhcXG5pbXBvcnQgaW1hZ2VOZWdZIGZyb20gXFxcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC9lbGVjdHJpYy1ib2FyZC9uZWdZLndlYnBcXFwiOyAvLyAtWVxcbmltcG9ydCBpbWFnZU5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL25lZ1oud2VicFxcXCI7IC8vIC1aXFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0UG9zaXRpb24oMCwgMiwgMCk7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg5LCA3KTtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGRlcHRoOiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHVuaWZvcm1DYW1lcmEgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdENhbWVyYShjb250ZXh0KTtcXG5cXHRjb25zdCBpbWFnZUxldHRlcnMgPSBhc3NldHMuaW1hZ2UubGV0dGVycztcXG5cXHRjb25zdCBpbWFnZUR1c3QgPSBhc3NldHMuaW1hZ2UuZHVzdDtcXG5cXHRjb25zdCBjYW1lcmFTa3lib3ggPSBjb250ZXh0LmNhbWVyYS5jbG9uZSgpO1xcblxcdGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XFxuXFx0XFx0aW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UuaW1hZ2VQb3NYLFxcblxcdFxcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLmltYWdlUG9zWSxcXG5cXHRcXHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5pbWFnZVBvc1osXFxuXFx0XFx0aW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UuaW1hZ2VOZWdYLFxcblxcdFxcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLmltYWdlTmVnWSxcXG5cXHRcXHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5pbWFnZU5lZ1osXFxuXFx0fSk7XFxuXFx0Y29uc3QgcGFpbnRlclNreWJveCA9IG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHtcXG5cXHRcXHR0aW50OiBbMC40LCAwLjQsIDAuNCwgMV0sXFxuXFx0XFx0Y2FtZXJhOiBjYW1lcmFTa3lib3gsXFxuXFx0XFx0dGV4dHVyZTogc2t5Ym94LFxcblxcdH0pO1xcblxcdGNvbnN0IHBhaW50ZXJTY3JlZW4gPSBuZXcgUGFpbnRlclNjcmVlbihjb250ZXh0LCB7XFxuXFx0XFx0dW5pZm9ybUNhbWVyYSxcXG5cXHRcXHRpbWFnZUxldHRlcnMsXFxuXFx0XFx0aW1hZ2VEdXN0LFxcblxcdFxcdGFzc2V0U2NyZWVuOiBhc3NldHMuZ2xiLnNjcmVlbixcXG5cXHRcXHRza3lib3gsXFxuXFx0fSk7XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSBhc3NldHMuZ2xiLnNjcmVlbi5tYWtlR2VvbWV0cnkoe1xcblxcdFxcdG1lc2hJbmRleDogXFxcIk1lc2hcXFwiLFxcblxcdH0pO1xcblxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsR2xvYmFsKHtcXG5cXHRcXHRhbWJpZW50Q29sb3I6IHNreWJveCxcXG5cXHR9KTtcXG5cXHRjb25zdCBmb290ID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeSxcXG5cXHRcXHRtYXRlcmlhbCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRwYWludGVyU2t5Ym94LFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjbGVhciwgZm9vdCwgcGFpbnRlclNjcmVlbl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0KHRpbWUpID0+IHtcXG5cXHRcXHRcXHRjb25zdCBhbmdYID0gTWF0aC5hYnMoMTAgKiBNYXRoLnNpbih0aW1lICogMC4zNDEpKTtcXG5cXHRcXHRcXHRjb25zdCBhbmdZID0gMzAgKiBNYXRoLnNpbih0aW1lICogMC41KTtcXG5cXHRcXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24oYW5nWCwgYW5nWSwgMCk7XFxuXFx0XFx0XFx0Y2FtZXJhU2t5Ym94Lnpvb20gPSAwLjM7XFxuXFx0XFx0XFx0Y2FtZXJhU2t5Ym94LnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihhbmdYLCBhbmdZICsgMTYwLCAwKTtcXG5cXHRcXHR9LFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0Y29udHJvbGxlcj17e1xcblxcdFxcdFxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdFxcdG9wdGlvbnM9e3tcXG5cXHRcXHRcXHRcXHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRnbGI6IHsgc2NyZWVuOiBTY3JlZW5VUkwgfSxcXG5cXHRcXHRcXHRcXHRpbWFnZToge1xcblxcdFxcdFxcdFxcdFxcdGR1c3Q6IER1c3RVUkwsXFxuXFx0XFx0XFx0XFx0XFx0aW1hZ2VQb3NYLFxcblxcdFxcdFxcdFxcdFxcdGltYWdlUG9zWSxcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZVBvc1osXFxuXFx0XFx0XFx0XFx0XFx0aW1hZ2VOZWdYLFxcblxcdFxcdFxcdFxcdFxcdGltYWdlTmVnWSxcXG5cXHRcXHRcXHRcXHRcXHRpbWFnZU5lZ1osXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXFxuaW50ZXJmYWNlIFBhaW50ZXJTY3JlZW5PcHRpb25zIHtcXG5cXHRpbWFnZUxldHRlcnM6IFdlYmdsSW1hZ2U7XFxuXFx0aW1hZ2VEdXN0OiBXZWJnbEltYWdlO1xcblxcdHVuaWZvcm1DYW1lcmE6IFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmE7XFxuXFx0YXNzZXRTY3JlZW46IFRnZERhdGFHbGI7XFxuXFx0c2t5Ym94OiBUZ2RUZXh0dXJlQ3ViZTtcXG59XFxuXFxuY2xhc3MgUGFpbnRlclNjcmVlbiBleHRlbmRzIFRnZFBhaW50ZXIge1xcblxcdHByaXZhdGUgcmVhZG9ubHkgdGV4dHVyZUxldHRlcnM6IFRnZFRleHR1cmUyRDtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IHRleHR1cmVEdXN0OiBUZ2RUZXh0dXJlMkQ7XFxuXFx0cHJpdmF0ZSByZWFkb25seSBwcm9ncmFtOiBUZ2RQYWludGVyUHJvZ3JhbTtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IHVuaWZvcm1CbG9jazogVGdkVW5pZm9ybUJ1ZmZlck9iamVjdDxcXFwidW5pVGltZVxcXCI+O1xcblxcblxcdGNvbnN0cnVjdG9yKFxcblxcdFxcdHB1YmxpYyByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0LFxcblxcdFxcdHsgdW5pZm9ybUNhbWVyYSwgaW1hZ2VEdXN0LCBhc3NldFNjcmVlbiwgc2t5Ym94IH06IFBhaW50ZXJTY3JlZW5PcHRpb25zLFxcblxcdCkge1xcblxcdFxcdHN1cGVyKCk7XFxuXFx0XFx0Y29uc3QgVyA9IDM7XFxuXFx0XFx0Y29uc3QgSCA9IDI7XFxuXFx0XFx0Y29uc3QgZWxlbWVudHMgPSBhc3NldFNjcmVlbi5nZXRNZXNoUHJpbWl0aXZlSW5kaWNlcyhcXFwiU2NyZWVuXFxcIik7XFxuXFx0XFx0Y29uc3QgZGF0YXNldCA9IGFzc2V0U2NyZWVuLm1ha2VEYXRhc2V0KHtcXG5cXHRcXHRcXHRtZXNoSW5kZXg6IFxcXCJTY3JlZW5cXFwiLFxcblxcdFxcdH0pO1xcblxcdFxcdGRhdGFzZXQuZGVidWcoKTtcXG5cXHRcXHRjb25zdCB1bmlmb3JtQmxvY2sgPSBuZXcgVGdkVW5pZm9ybUJ1ZmZlck9iamVjdChjb250ZXh0LCB7XFxuXFx0XFx0XFx0dW5pZm9ybXM6IHtcXG5cXHRcXHRcXHRcXHR1bmlUaW1lOiBcXFwiZmxvYXRcXFwiLFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSk7XFxuXFx0XFx0dGhpcy51bmlmb3JtQmxvY2sgPSB1bmlmb3JtQmxvY2s7XFxuXFx0XFx0dGhpcy50ZXh0dXJlTGV0dGVycyA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCwge1xcblxcdFxcdFxcdHBhcmFtczoge1xcblxcdFxcdFxcdFxcdG1hZ0ZpbHRlcjogXFxcIkxJTkVBUlxcXCIsXFxuXFx0XFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG5cXHRcXHRcXHRcXHR3cmFwUjogXFxcIlJFUEVBVFxcXCIsXFxuXFx0XFx0XFx0XFx0d3JhcFM6IFxcXCJSRVBFQVRcXFwiLFxcblxcdFxcdFxcdFxcdHdyYXBUOiBcXFwiUkVQRUFUXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdH0pO1xcblxcdFxcdGNvbnN0IHNjYWxlID0gNTEyO1xcblxcdFxcdGNvbnN0IHsgY3R4LCBjYW52YXMgfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQoXFxuXFx0XFx0XFx0VyAqIHNjYWxlLFxcblxcdFxcdFxcdEggKiBzY2FsZSAqIDIsXFxuXFx0XFx0KTtcXG5cXHRcXHR0aGlzLmluaXRDYW52YXMoY2FudmFzLCBjdHgpO1xcblxcdFxcdHRoaXMubG9hZEZvbnQoY2FudmFzLCBjdHgpO1xcblxcdFxcdHRoaXMudGV4dHVyZUR1c3QgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoaW1hZ2VEdXN0KTtcXG5cXHRcXHR0aGlzLnByb2dyYW0gPSBuZXcgVGdkUGFpbnRlclByb2dyYW0oY29udGV4dCwge1xcblxcdFxcdFxcdGRyYXdNb2RlOiBcXFwiVFJJQU5HTEVTXFxcIixcXG5cXHRcXHRcXHRzdGF0ZToge1xcblxcdFxcdFxcdFxcdGJsZW5kOiBcXFwiYWRkXFxcIixcXG5cXHRcXHRcXHRcXHRjdWxsOiBcXFwib2ZmXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHVuaWZvcm1zOiB7IHVuaWZvcm1DYW1lcmEsIHVuaWZvcm1CbG9jayB9LFxcblxcdFxcdFxcdGRhdGFzZXQsXFxuXFx0XFx0XFx0ZWxlbWVudHMsXFxuXFx0XFx0XFx0dGV4dHVyZXM6IHtcXG5cXHRcXHRcXHRcXHR1bmlUZXh0dXJlTGV0dGVyczogdGhpcy50ZXh0dXJlTGV0dGVycyxcXG5cXHRcXHRcXHRcXHR1bmlUZXh0dXJlRHVzdDogdGhpcy50ZXh0dXJlRHVzdCxcXG5cXHRcXHRcXHRcXHR1bmlUZXh0dXJlU2t5Ym94OiBza3lib3gsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR2YXJ5aW5nOiB7XFxuXFx0XFx0XFx0XFx0dmFyVVY6IFxcXCJ2ZWMyXFxcIixcXG5cXHRcXHRcXHRcXHR2YXJOb3JtYWw6IFxcXCJ2ZWMzXFxcIixcXG5cXHRcXHRcXHRcXHR2YXJQb3NpdGlvbjogXFxcInZlYzRcXFwiLFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0dmVydDoge1xcblxcdFxcdFxcdFxcdG1haW5Db2RlOiBbXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZhck5vcm1hbCA9IE5PUk1BTDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJ2YXJVViA9IFRFWENPT1JEXzA7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwidmFyUG9zaXRpb24gPSB2ZWM0KFBPU0lUSU9OLCAxLjApO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImdsX1Bvc2l0aW9uID0gdW5pUHJvamVjdGlvbk1hdHJpeCAqIHVuaU1vZGVsVmlld01hdHJpeCAqIHZhclBvc2l0aW9uO1xcXCIsXFxuXFx0XFx0XFx0XFx0XSxcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdGZyYWc6IHtcXG5cXHRcXHRcXHRcXHRtYWluQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWM0IGNvbG9yID0gdGV4dHVyZSh1bmlUZXh0dXJlTGV0dGVycywgdmVjMigxLjAsIC41KSAqIHZhclVWICsgdmVjMigwLCAwLjA1ICogdW5pVGltZSkpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImZsb2F0IGRpc3QgPSBmcmFjdCh1bmlUaW1lKSAtIGZyYWN0KHZhclVWLnkpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImlmIChkaXN0IDwgMC4wKSBkaXN0ICs9IDEuMDtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJkaXN0ID0gMS4wIC8gKDYuMCAqIGRpc3QpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImNvbG9yLnJnYiAqPSBkaXN0ICogKGdsX0Zyb250RmFjaW5nID8gMS4wIDogMC4xNSk7XFxcIixcXG5cXHRcXHRcXHRcXHRcXHRcXFwiY29sb3IucmdiICo9IHRleHR1cmUodW5pVGV4dHVyZUR1c3QsIHZhclVWKS5yO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcIkZyYWdDb2xvciA9IGNvbG9yO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcImlmICghZ2xfRnJvbnRGYWNpbmcpIHJldHVybjtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWMzIE4gPSBub3JtYWxpemUodmFyTm9ybWFsKTtcXFwiLFxcblxcdFxcdFxcdFxcdFxcdFxcXCJ2ZWMzIFYgPSBub3JtYWxpemUodW5pQ2FtZXJhUG9zaXRpb24gLSB2YXJQb3NpdGlvbi54eXopO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZlYzMgUiA9IHJlZmxlY3QoLVYsIE4pO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInZlYzMgc3BlY3VsYXIgPSB0ZXh0dXJlTG9kKHVuaVRleHR1cmVTa3lib3gsIFIsIDAuMCkucmdiO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcInNwZWN1bGFyID0gcG93KHNwZWN1bGFyLCB2ZWMzKDUuMCkpO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFx0XFxcIkZyYWdDb2xvci5yZ2IgKz0gc3BlY3VsYXIgKiAuNTtcXFwiLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHR9KTtcXG5cXHR9XFxuXFxuXFx0ZGVsZXRlKCkge1xcblxcdFxcdHRoaXMudGV4dHVyZUxldHRlcnMuZGVsZXRlKCk7XFxuXFx0XFx0dGhpcy5wcm9ncmFtLmRlbGV0ZSgpO1xcblxcdH1cXG5cXG5cXHRwYWludCh0aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpIHtcXG5cXHRcXHR0aGlzLnVuaWZvcm1CbG9jay52YWx1ZXMudW5pVGltZSA9IHRpbWU7XFxuXFx0XFx0dGhpcy5wcm9ncmFtLnBhaW50KHRpbWUsIGRlbHRhKTtcXG5cXHR9XFxuXFxuXFx0cHJpdmF0ZSBpbml0Q2FudmFzKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEKSB7XFxuXFx0XFx0Y29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSBjYW52YXM7XFxuXFx0XFx0Y29uc3QgdGV4dCA9IFxcXCJMb2FkaW5nLi4uXFxcIjtcXG5cXHRcXHRjdHguZm9udCA9IGBib2xkICR7d2lkdGggLyA3fXB4IG1vbm9zcGFjZWA7XFxuXFx0XFx0Y29uc3QgbWVhc3VyZSA9IGN0eC5tZWFzdXJlVGV4dCh0ZXh0KTtcXG5cXHRcXHRjdHguZmlsbFN0eWxlID0gXFxcIiMzZTNcXFwiO1xcblxcdFxcdGNvbnN0IGggPSBoZWlnaHQgLyA1O1xcblxcdFxcdGNvbnN0IHggPSAod2lkdGggLSBtZWFzdXJlLndpZHRoKSAvIDI7XFxuXFx0XFx0Zm9yIChsZXQgeSA9IGg7IHkgPCBoZWlnaHQ7IHkgKz0gaCkge1xcblxcdFxcdFxcdGN0eC5maWxsVGV4dCh0ZXh0LCB4LCB5KTtcXG5cXHRcXHR9XFxuXFx0XFx0dGhpcy50ZXh0dXJlTGV0dGVycy5sb2FkQml0bWFwKGNhbnZhcyk7XFxuXFx0fVxcblxcblxcdHByaXZhdGUgbG9hZEZvbnQoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQpIHtcXG5cXHRcXHR0Z2RMb2FkRm9udChcXFwiRnV6YXJcXFwiLCBGdXphckZvbnRVUkwpLnRoZW4oKCkgPT4ge1xcblxcdFxcdFxcdGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gY2FudmFzO1xcblxcdFxcdFxcdGN0eC5jbGVhclJlY3QoMCwgMCwgd2lkdGgsIGhlaWdodCk7XFxuXFx0XFx0XFx0Y29uc3QgZm9udFNpemUgPSB3aWR0aCAvIDg7XFxuXFx0XFx0XFx0Y29uc3QgbWFyZ2luID0gZm9udFNpemUgLyAzO1xcblxcdFxcdFxcdGN0eC5mb250ID0gYGl0YWxpYyAke2ZvbnRTaXplfXB4IEZ1emFyYDtcXG5cXHRcXHRcXHRjdHguZmlsbFN0eWxlID0gXFxcIiMzZTNcXFwiO1xcblxcdFxcdFxcdGxldCB4ID0gbWFyZ2luO1xcblxcdFxcdFxcdGxldCB5ID0gZm9udFNpemUgKiAzO1xcblxcdFxcdFxcdGxldCBib2xkID0gZmFsc2U7XFxuXFx0XFx0XFx0bGV0IGl0YWxpYyA9IGZhbHNlO1xcblxcdFxcdFxcdGNvbnN0IHRleHQgPSBgKkZ1emFyIGlzIHRoZSBiZXN0IGZvbnQgZXZlciBtYWRlIGluIHRoaXMgd29ybGQgb2YgbWFkbmVzcy4gSXQgd2FzIGVuZ2luZWVyZWQgYnkgYW4gdW5rbm93biBfZ2VuaXVzIGhpZGRlbiBpbiBhIHN3aXNzIGNpdHkgY2FsbGVkIEdlbmV2YS4gXFxcIjAxMjM0NTY3ODlcXFwiYDtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHdvcmQgb2YgdGV4dC5zcGxpdChcXFwiIFxcXCIpKSB7XFxuXFx0XFx0XFx0XFx0aXRhbGljID0gZmFsc2U7XFxuXFx0XFx0XFx0XFx0Ym9sZCA9IGZhbHNlO1xcblxcdFxcdFxcdFxcdGlmICh3b3JkLnN0YXJ0c1dpdGgoXFxcIl9cXFwiKSkgaXRhbGljID0gdHJ1ZTtcXG5cXHRcXHRcXHRcXHRpZiAod29yZC5zdGFydHNXaXRoKFxcXCIqXFxcIikpIGl0YWxpYyA9IGZhbHNlO1xcblxcdFxcdFxcdFxcdGNvbnN0IGNsZWFuV29yZCA9IHJlbW92ZVN0eWxlKHdvcmQpO1xcblxcdFxcdFxcdFxcdGN0eC5mb250ID0gYCR7Ym9sZCA/IFxcXCJib2xkIFxcXCIgOiBcXFwiXFxcIn0ke2l0YWxpYyA/IFxcXCJpdGFsaWMgXFxcIiA6IFxcXCJcXFwifSAke2ZvbnRTaXplfXB4IEZ1emFyYDtcXG5cXHRcXHRcXHRcXHRjb25zdCBtZWFzdXJlID0gY3R4Lm1lYXN1cmVUZXh0KGAke2NsZWFuV29yZH0gYCk7XFxuXFx0XFx0XFx0XFx0aWYgKHggPiB3aWR0aCAtIG1lYXN1cmUud2lkdGggLSAyICogbWFyZ2luKSB7XFxuXFx0XFx0XFx0XFx0XFx0eCA9IG1hcmdpbjtcXG5cXHRcXHRcXHRcXHRcXHR5ICs9IGZvbnRTaXplO1xcblxcdFxcdFxcdFxcdH1cXG5cXHRcXHRcXHRcXHRjdHguZmlsbFRleHQoY2xlYW5Xb3JkLCB4LCB5KTtcXG5cXHRcXHRcXHRcXHR4ICs9IG1lYXN1cmUud2lkdGg7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdGN0eC5saW5lV2lkdGggPSAwLjU7XFxuXFx0XFx0XFx0Y3R4LnN0cm9rZVN0eWxlID0gXFxcIiM1ZjU3XFxcIjtcXG5cXHRcXHRcXHRmb3IgKGxldCBoID0gMDsgaCA8IGhlaWdodDsgaCArPSBmb250U2l6ZSAvIDgpIHtcXG5cXHRcXHRcXHRcXHRjb25zdCB5ID0gTWF0aC5mbG9vcihoKSArIDAuNTtcXG5cXHRcXHRcXHRcXHRjdHguYmVnaW5QYXRoKCk7XFxuXFx0XFx0XFx0XFx0Y3R4Lm1vdmVUbygwLCB5KTtcXG5cXHRcXHRcXHRcXHRjdHgubGluZVRvKHdpZHRoLCB5KTtcXG5cXHRcXHRcXHRcXHRjdHguc3Ryb2tlKCk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdHRoaXMudGV4dHVyZUxldHRlcnMubG9hZEJpdG1hcChjYW52YXMpO1xcblxcdFxcdFxcdHRoaXMuY29udGV4dC5wYWludCgpO1xcblxcdFxcdH0pO1xcblxcdH1cXG59XFxuXFxuZnVuY3Rpb24gcmVtb3ZlU3R5bGUod29yZDogc3RyaW5nKSB7XFxuXFx0d2hpbGUgKFxcXCIqX1xcXCIuaW5jbHVkZXMod29yZC5jaGFyQXQoMCkpKSB3b3JkID0gd29yZC5zbGljZSgxKTtcXG5cXHRyZXR1cm4gd29yZDtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0dHlwZSBUZ2REYXRhR2xiLFxuXHR0Z2RMb2FkRm9udCxcblx0VGdkTWF0ZXJpYWxHbG9iYWwsXG5cdFRnZFBhaW50ZXIsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJQcm9ncmFtLFxuXHRUZ2RQYWludGVyU2t5Ym94LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0VGdkVGV4dHVyZUN1YmUsXG5cdFRnZFVuaWZvcm1CdWZmZXJPYmplY3QsXG5cdFRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEsXG5cdHR5cGUgV2ViZ2xJbWFnZSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgU2NyZWVuVVJMIGZyb20gXCIuL3NjcmVlbi5nbGJcIjtcbmltcG9ydCBEdXN0VVJMIGZyb20gXCIuL2R1c3Qud2VicFwiO1xuaW1wb3J0IEZ1emFyRm9udFVSTCBmcm9tIFwiLi9GdXphcl9HWC53b2ZmMlwiO1xuaW1wb3J0IGltYWdlUG9zWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL3Bvc1gud2VicFwiOyAvLyArWFxuaW1wb3J0IGltYWdlUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL3Bvc1kud2VicFwiOyAvLyArWVxuaW1wb3J0IGltYWdlUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL3Bvc1oud2VicFwiOyAvLyArWlxuaW1wb3J0IGltYWdlTmVnWCBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL25lZ1gud2VicFwiOyAvLyAtWFxuaW1wb3J0IGltYWdlTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL25lZ1kud2VicFwiOyAvLyAtWVxuaW1wb3J0IGltYWdlTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L2VsZWN0cmljLWJvYXJkL25lZ1oud2VicFwiOyAvLyAtWlxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdC8vICNiZWdpblxuXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldFBvc2l0aW9uKDAsIDIsIDApO1xuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDksIDcpO1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGRlcHRoOiAxLFxuXHR9KTtcblx0Y29uc3QgdW5pZm9ybUNhbWVyYSA9IG5ldyBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhKGNvbnRleHQpO1xuXHRjb25zdCBpbWFnZUxldHRlcnMgPSBhc3NldHMuaW1hZ2UubGV0dGVycztcblx0Y29uc3QgaW1hZ2VEdXN0ID0gYXNzZXRzLmltYWdlLmR1c3Q7XG5cdGNvbnN0IGNhbWVyYVNreWJveCA9IGNvbnRleHQuY2FtZXJhLmNsb25lKCk7XG5cdGNvbnN0IHNreWJveCA9IG5ldyBUZ2RUZXh0dXJlQ3ViZShjb250ZXh0LCB7XG5cdFx0aW1hZ2VQb3NYOiBhc3NldHMuaW1hZ2UuaW1hZ2VQb3NYLFxuXHRcdGltYWdlUG9zWTogYXNzZXRzLmltYWdlLmltYWdlUG9zWSxcblx0XHRpbWFnZVBvc1o6IGFzc2V0cy5pbWFnZS5pbWFnZVBvc1osXG5cdFx0aW1hZ2VOZWdYOiBhc3NldHMuaW1hZ2UuaW1hZ2VOZWdYLFxuXHRcdGltYWdlTmVnWTogYXNzZXRzLmltYWdlLmltYWdlTmVnWSxcblx0XHRpbWFnZU5lZ1o6IGFzc2V0cy5pbWFnZS5pbWFnZU5lZ1osXG5cdH0pO1xuXHRjb25zdCBwYWludGVyU2t5Ym94ID0gbmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwge1xuXHRcdHRpbnQ6IFswLjQsIDAuNCwgMC40LCAxXSxcblx0XHRjYW1lcmE6IGNhbWVyYVNreWJveCxcblx0XHR0ZXh0dXJlOiBza3lib3gsXG5cdH0pO1xuXHRjb25zdCBwYWludGVyU2NyZWVuID0gbmV3IFBhaW50ZXJTY3JlZW4oY29udGV4dCwge1xuXHRcdHVuaWZvcm1DYW1lcmEsXG5cdFx0aW1hZ2VMZXR0ZXJzLFxuXHRcdGltYWdlRHVzdCxcblx0XHRhc3NldFNjcmVlbjogYXNzZXRzLmdsYi5zY3JlZW4sXG5cdFx0c2t5Ym94LFxuXHR9KTtcblx0Y29uc3QgZ2VvbWV0cnkgPSBhc3NldHMuZ2xiLnNjcmVlbi5tYWtlR2VvbWV0cnkoe1xuXHRcdG1lc2hJbmRleDogXCJNZXNoXCIsXG5cdH0pO1xuXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbEdsb2JhbCh7XG5cdFx0YW1iaWVudENvbG9yOiBza3lib3gsXG5cdH0pO1xuXHRjb25zdCBmb290ID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRnZW9tZXRyeSxcblx0XHRtYXRlcmlhbCxcblx0fSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdHBhaW50ZXJTa3lib3gsXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0XHRjaGlsZHJlbjogW2NsZWFyLCBmb290LCBwYWludGVyU2NyZWVuXSxcblx0XHR9KSxcblx0XHQodGltZSkgPT4ge1xuXHRcdFx0Y29uc3QgYW5nWCA9IE1hdGguYWJzKDEwICogTWF0aC5zaW4odGltZSAqIDAuMzQxKSk7XG5cdFx0XHRjb25zdCBhbmdZID0gMzAgKiBNYXRoLnNpbih0aW1lICogMC41KTtcblx0XHRcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihhbmdYLCBhbmdZLCAwKTtcblx0XHRcdGNhbWVyYVNreWJveC56b29tID0gMC4zO1xuXHRcdFx0Y2FtZXJhU2t5Ym94LnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbihhbmdYLCBhbmdZICsgMTYwLCAwKTtcblx0XHR9LFxuXHQpO1xuXHRjb250ZXh0LnBsYXkoKTtcblx0Ly8gI2VuZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRvblJlYWR5PXtpbml0fVxuXHRcdFx0Y29udHJvbGxlcj17e1xuXHRcdFx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0XHR9fVxuXHRcdFx0b3B0aW9ucz17e1xuXHRcdFx0XHRwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXG5cdFx0XHR9fVxuXHRcdFx0YXNzZXRzPXt7XG5cdFx0XHRcdGdsYjogeyBzY3JlZW46IFNjcmVlblVSTCB9LFxuXHRcdFx0XHRpbWFnZToge1xuXHRcdFx0XHRcdGR1c3Q6IER1c3RVUkwsXG5cdFx0XHRcdFx0aW1hZ2VQb3NYLFxuXHRcdFx0XHRcdGltYWdlUG9zWSxcblx0XHRcdFx0XHRpbWFnZVBvc1osXG5cdFx0XHRcdFx0aW1hZ2VOZWdYLFxuXHRcdFx0XHRcdGltYWdlTmVnWSxcblx0XHRcdFx0XHRpbWFnZU5lZ1osXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG5cbmludGVyZmFjZSBQYWludGVyU2NyZWVuT3B0aW9ucyB7XG5cdGltYWdlTGV0dGVyczogV2ViZ2xJbWFnZTtcblx0aW1hZ2VEdXN0OiBXZWJnbEltYWdlO1xuXHR1bmlmb3JtQ2FtZXJhOiBUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0Q2FtZXJhO1xuXHRhc3NldFNjcmVlbjogVGdkRGF0YUdsYjtcblx0c2t5Ym94OiBUZ2RUZXh0dXJlQ3ViZTtcbn1cblxuY2xhc3MgUGFpbnRlclNjcmVlbiBleHRlbmRzIFRnZFBhaW50ZXIge1xuXHRwcml2YXRlIHJlYWRvbmx5IHRleHR1cmVMZXR0ZXJzOiBUZ2RUZXh0dXJlMkQ7XG5cdHByaXZhdGUgcmVhZG9ubHkgdGV4dHVyZUR1c3Q6IFRnZFRleHR1cmUyRDtcblx0cHJpdmF0ZSByZWFkb25seSBwcm9ncmFtOiBUZ2RQYWludGVyUHJvZ3JhbTtcblx0cHJpdmF0ZSByZWFkb25seSB1bmlmb3JtQmxvY2s6IFRnZFVuaWZvcm1CdWZmZXJPYmplY3Q8XCJ1bmlUaW1lXCI+O1xuXG5cdGNvbnN0cnVjdG9yKFxuXHRcdHB1YmxpYyByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0LFxuXHRcdHsgdW5pZm9ybUNhbWVyYSwgaW1hZ2VEdXN0LCBhc3NldFNjcmVlbiwgc2t5Ym94IH06IFBhaW50ZXJTY3JlZW5PcHRpb25zLFxuXHQpIHtcblx0XHRzdXBlcigpO1xuXHRcdGNvbnN0IFcgPSAzO1xuXHRcdGNvbnN0IEggPSAyO1xuXHRcdGNvbnN0IGVsZW1lbnRzID0gYXNzZXRTY3JlZW4uZ2V0TWVzaFByaW1pdGl2ZUluZGljZXMoXCJTY3JlZW5cIik7XG5cdFx0Y29uc3QgZGF0YXNldCA9IGFzc2V0U2NyZWVuLm1ha2VEYXRhc2V0KHtcblx0XHRcdG1lc2hJbmRleDogXCJTY3JlZW5cIixcblx0XHR9KTtcblx0XHRkYXRhc2V0LmRlYnVnKCk7XG5cdFx0Y29uc3QgdW5pZm9ybUJsb2NrID0gbmV3IFRnZFVuaWZvcm1CdWZmZXJPYmplY3QoY29udGV4dCwge1xuXHRcdFx0dW5pZm9ybXM6IHtcblx0XHRcdFx0dW5pVGltZTogXCJmbG9hdFwiLFxuXHRcdFx0fSxcblx0XHR9KTtcblx0XHR0aGlzLnVuaWZvcm1CbG9jayA9IHVuaWZvcm1CbG9jaztcblx0XHR0aGlzLnRleHR1cmVMZXR0ZXJzID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0XHRwYXJhbXM6IHtcblx0XHRcdFx0bWFnRmlsdGVyOiBcIkxJTkVBUlwiLFxuXHRcdFx0XHRtaW5GaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0XHRcdHdyYXBSOiBcIlJFUEVBVFwiLFxuXHRcdFx0XHR3cmFwUzogXCJSRVBFQVRcIixcblx0XHRcdFx0d3JhcFQ6IFwiUkVQRUFUXCIsXG5cdFx0XHR9LFxuXHRcdH0pO1xuXHRcdGNvbnN0IHNjYWxlID0gNTEyO1xuXHRcdGNvbnN0IHsgY3R4LCBjYW52YXMgfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQoXG5cdFx0XHRXICogc2NhbGUsXG5cdFx0XHRIICogc2NhbGUgKiAyLFxuXHRcdCk7XG5cdFx0dGhpcy5pbml0Q2FudmFzKGNhbnZhcywgY3R4KTtcblx0XHR0aGlzLmxvYWRGb250KGNhbnZhcywgY3R4KTtcblx0XHR0aGlzLnRleHR1cmVEdXN0ID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGltYWdlRHVzdCk7XG5cdFx0dGhpcy5wcm9ncmFtID0gbmV3IFRnZFBhaW50ZXJQcm9ncmFtKGNvbnRleHQsIHtcblx0XHRcdGRyYXdNb2RlOiBcIlRSSUFOR0xFU1wiLFxuXHRcdFx0c3RhdGU6IHtcblx0XHRcdFx0YmxlbmQ6IFwiYWRkXCIsXG5cdFx0XHRcdGN1bGw6IFwib2ZmXCIsXG5cdFx0XHR9LFxuXHRcdFx0dW5pZm9ybXM6IHsgdW5pZm9ybUNhbWVyYSwgdW5pZm9ybUJsb2NrIH0sXG5cdFx0XHRkYXRhc2V0LFxuXHRcdFx0ZWxlbWVudHMsXG5cdFx0XHR0ZXh0dXJlczoge1xuXHRcdFx0XHR1bmlUZXh0dXJlTGV0dGVyczogdGhpcy50ZXh0dXJlTGV0dGVycyxcblx0XHRcdFx0dW5pVGV4dHVyZUR1c3Q6IHRoaXMudGV4dHVyZUR1c3QsXG5cdFx0XHRcdHVuaVRleHR1cmVTa3lib3g6IHNreWJveCxcblx0XHRcdH0sXG5cdFx0XHR2YXJ5aW5nOiB7XG5cdFx0XHRcdHZhclVWOiBcInZlYzJcIixcblx0XHRcdFx0dmFyTm9ybWFsOiBcInZlYzNcIixcblx0XHRcdFx0dmFyUG9zaXRpb246IFwidmVjNFwiLFxuXHRcdFx0fSxcblx0XHRcdHZlcnQ6IHtcblx0XHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XHRcInZhck5vcm1hbCA9IE5PUk1BTDtcIixcblx0XHRcdFx0XHRcInZhclVWID0gVEVYQ09PUkRfMDtcIixcblx0XHRcdFx0XHRcInZhclBvc2l0aW9uID0gdmVjNChQT1NJVElPTiwgMS4wKTtcIixcblx0XHRcdFx0XHRcImdsX1Bvc2l0aW9uID0gdW5pUHJvamVjdGlvbk1hdHJpeCAqIHVuaU1vZGVsVmlld01hdHJpeCAqIHZhclBvc2l0aW9uO1wiLFxuXHRcdFx0XHRdLFxuXHRcdFx0fSxcblx0XHRcdGZyYWc6IHtcblx0XHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XHRcInZlYzQgY29sb3IgPSB0ZXh0dXJlKHVuaVRleHR1cmVMZXR0ZXJzLCB2ZWMyKDEuMCwgLjUpICogdmFyVVYgKyB2ZWMyKDAsIDAuMDUgKiB1bmlUaW1lKSk7XCIsXG5cdFx0XHRcdFx0XCJmbG9hdCBkaXN0ID0gZnJhY3QodW5pVGltZSkgLSBmcmFjdCh2YXJVVi55KTtcIixcblx0XHRcdFx0XHRcImlmIChkaXN0IDwgMC4wKSBkaXN0ICs9IDEuMDtcIixcblx0XHRcdFx0XHRcImRpc3QgPSAxLjAgLyAoNi4wICogZGlzdCk7XCIsXG5cdFx0XHRcdFx0XCJjb2xvci5yZ2IgKj0gZGlzdCAqIChnbF9Gcm9udEZhY2luZyA/IDEuMCA6IDAuMTUpO1wiLFxuXHRcdFx0XHRcdFwiY29sb3IucmdiICo9IHRleHR1cmUodW5pVGV4dHVyZUR1c3QsIHZhclVWKS5yO1wiLFxuXHRcdFx0XHRcdFwiRnJhZ0NvbG9yID0gY29sb3I7XCIsXG5cdFx0XHRcdFx0XCJpZiAoIWdsX0Zyb250RmFjaW5nKSByZXR1cm47XCIsXG5cdFx0XHRcdFx0XCJ2ZWMzIE4gPSBub3JtYWxpemUodmFyTm9ybWFsKTtcIixcblx0XHRcdFx0XHRcInZlYzMgViA9IG5vcm1hbGl6ZSh1bmlDYW1lcmFQb3NpdGlvbiAtIHZhclBvc2l0aW9uLnh5eik7XCIsXG5cdFx0XHRcdFx0XCJ2ZWMzIFIgPSByZWZsZWN0KC1WLCBOKTtcIixcblx0XHRcdFx0XHRcInZlYzMgc3BlY3VsYXIgPSB0ZXh0dXJlTG9kKHVuaVRleHR1cmVTa3lib3gsIFIsIDAuMCkucmdiO1wiLFxuXHRcdFx0XHRcdFwic3BlY3VsYXIgPSBwb3coc3BlY3VsYXIsIHZlYzMoNS4wKSk7XCIsXG5cdFx0XHRcdFx0XCJGcmFnQ29sb3IucmdiICs9IHNwZWN1bGFyICogLjU7XCIsXG5cdFx0XHRcdF0sXG5cdFx0XHR9LFxuXHRcdH0pO1xuXHR9XG5cblx0ZGVsZXRlKCkge1xuXHRcdHRoaXMudGV4dHVyZUxldHRlcnMuZGVsZXRlKCk7XG5cdFx0dGhpcy5wcm9ncmFtLmRlbGV0ZSgpO1xuXHR9XG5cblx0cGFpbnQodGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKSB7XG5cdFx0dGhpcy51bmlmb3JtQmxvY2sudmFsdWVzLnVuaVRpbWUgPSB0aW1lO1xuXHRcdHRoaXMucHJvZ3JhbS5wYWludCh0aW1lLCBkZWx0YSk7XG5cdH1cblxuXHRwcml2YXRlIGluaXRDYW52YXMoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQpIHtcblx0XHRjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IGNhbnZhcztcblx0XHRjb25zdCB0ZXh0ID0gXCJMb2FkaW5nLi4uXCI7XG5cdFx0Y3R4LmZvbnQgPSBgYm9sZCAke3dpZHRoIC8gN31weCBtb25vc3BhY2VgO1xuXHRcdGNvbnN0IG1lYXN1cmUgPSBjdHgubWVhc3VyZVRleHQodGV4dCk7XG5cdFx0Y3R4LmZpbGxTdHlsZSA9IFwiIzNlM1wiO1xuXHRcdGNvbnN0IGggPSBoZWlnaHQgLyA1O1xuXHRcdGNvbnN0IHggPSAod2lkdGggLSBtZWFzdXJlLndpZHRoKSAvIDI7XG5cdFx0Zm9yIChsZXQgeSA9IGg7IHkgPCBoZWlnaHQ7IHkgKz0gaCkge1xuXHRcdFx0Y3R4LmZpbGxUZXh0KHRleHQsIHgsIHkpO1xuXHRcdH1cblx0XHR0aGlzLnRleHR1cmVMZXR0ZXJzLmxvYWRCaXRtYXAoY2FudmFzKTtcblx0fVxuXG5cdHByaXZhdGUgbG9hZEZvbnQoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQpIHtcblx0XHR0Z2RMb2FkRm9udChcIkZ1emFyXCIsIEZ1emFyRm9udFVSTCkudGhlbigoKSA9PiB7XG5cdFx0XHRjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IGNhbnZhcztcblx0XHRcdGN0eC5jbGVhclJlY3QoMCwgMCwgd2lkdGgsIGhlaWdodCk7XG5cdFx0XHRjb25zdCBmb250U2l6ZSA9IHdpZHRoIC8gODtcblx0XHRcdGNvbnN0IG1hcmdpbiA9IGZvbnRTaXplIC8gMztcblx0XHRcdGN0eC5mb250ID0gYGl0YWxpYyAke2ZvbnRTaXplfXB4IEZ1emFyYDtcblx0XHRcdGN0eC5maWxsU3R5bGUgPSBcIiMzZTNcIjtcblx0XHRcdGxldCB4ID0gbWFyZ2luO1xuXHRcdFx0bGV0IHkgPSBmb250U2l6ZSAqIDM7XG5cdFx0XHRsZXQgYm9sZCA9IGZhbHNlO1xuXHRcdFx0bGV0IGl0YWxpYyA9IGZhbHNlO1xuXHRcdFx0Y29uc3QgdGV4dCA9IGAqRnV6YXIgaXMgdGhlIGJlc3QgZm9udCBldmVyIG1hZGUgaW4gdGhpcyB3b3JsZCBvZiBtYWRuZXNzLiBJdCB3YXMgZW5naW5lZXJlZCBieSBhbiB1bmtub3duIF9nZW5pdXMgaGlkZGVuIGluIGEgc3dpc3MgY2l0eSBjYWxsZWQgR2VuZXZhLiBcIjAxMjM0NTY3ODlcImA7XG5cdFx0XHRmb3IgKGNvbnN0IHdvcmQgb2YgdGV4dC5zcGxpdChcIiBcIikpIHtcblx0XHRcdFx0aXRhbGljID0gZmFsc2U7XG5cdFx0XHRcdGJvbGQgPSBmYWxzZTtcblx0XHRcdFx0aWYgKHdvcmQuc3RhcnRzV2l0aChcIl9cIikpIGl0YWxpYyA9IHRydWU7XG5cdFx0XHRcdGlmICh3b3JkLnN0YXJ0c1dpdGgoXCIqXCIpKSBpdGFsaWMgPSBmYWxzZTtcblx0XHRcdFx0Y29uc3QgY2xlYW5Xb3JkID0gcmVtb3ZlU3R5bGUod29yZCk7XG5cdFx0XHRcdGN0eC5mb250ID0gYCR7Ym9sZCA/IFwiYm9sZCBcIiA6IFwiXCJ9JHtpdGFsaWMgPyBcIml0YWxpYyBcIiA6IFwiXCJ9ICR7Zm9udFNpemV9cHggRnV6YXJgO1xuXHRcdFx0XHRjb25zdCBtZWFzdXJlID0gY3R4Lm1lYXN1cmVUZXh0KGAke2NsZWFuV29yZH0gYCk7XG5cdFx0XHRcdGlmICh4ID4gd2lkdGggLSBtZWFzdXJlLndpZHRoIC0gMiAqIG1hcmdpbikge1xuXHRcdFx0XHRcdHggPSBtYXJnaW47XG5cdFx0XHRcdFx0eSArPSBmb250U2l6ZTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjdHguZmlsbFRleHQoY2xlYW5Xb3JkLCB4LCB5KTtcblx0XHRcdFx0eCArPSBtZWFzdXJlLndpZHRoO1xuXHRcdFx0fVxuXHRcdFx0Y3R4LmxpbmVXaWR0aCA9IDAuNTtcblx0XHRcdGN0eC5zdHJva2VTdHlsZSA9IFwiIzVmNTdcIjtcblx0XHRcdGZvciAobGV0IGggPSAwOyBoIDwgaGVpZ2h0OyBoICs9IGZvbnRTaXplIC8gOCkge1xuXHRcdFx0XHRjb25zdCB5ID0gTWF0aC5mbG9vcihoKSArIDAuNTtcblx0XHRcdFx0Y3R4LmJlZ2luUGF0aCgpO1xuXHRcdFx0XHRjdHgubW92ZVRvKDAsIHkpO1xuXHRcdFx0XHRjdHgubGluZVRvKHdpZHRoLCB5KTtcblx0XHRcdFx0Y3R4LnN0cm9rZSgpO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy50ZXh0dXJlTGV0dGVycy5sb2FkQml0bWFwKGNhbnZhcyk7XG5cdFx0XHR0aGlzLmNvbnRleHQucGFpbnQoKTtcblx0XHR9KTtcblx0fVxufVxuXG5mdW5jdGlvbiByZW1vdmVTdHlsZSh3b3JkOiBzdHJpbmcpIHtcblx0d2hpbGUgKFwiKl9cIi5pbmNsdWRlcyh3b3JkLmNoYXJBdCgwKSkpIHdvcmQgPSB3b3JkLnNsaWNlKDEpO1xuXHRyZXR1cm4gd29yZDtcbn1cbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlclByb2dyYW0iLCJUZ2RVbmlmb3JtQnVmZmVyT2JqZWN0IiwiVGdkVmVjMiIsIlZpZXciLCJpbml0IiwiY29udGV4dCIsImNsZWFyIiwidW5pZm9ybUNhbWVyYSIsInVuaWZvcm1QaXhlbHMiLCJ1bmlQaXhlbHMiLCJwYWludGVyIiwiRmxvYXQzMkFycmF5Iiwib25EZWxldGUiLCJjYW1lcmEiLCJ0aGlja25lc3MiLCJ0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwidGdkTG9hZEZvbnQiLCJUZ2RNYXRlcmlhbEdsb2JhbCIsIlRnZFBhaW50ZXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTa3lib3giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RUZXh0dXJlQ3ViZSIsIlRnZFVuaWZvcm1CdWZmZXJPYmplY3RDYW1lcmEiLCJTY3JlZW5VUkwiLCJEdXN0VVJMIiwiRnV6YXJGb250VVJMIiwiaW1hZ2VQb3NYIiwiaW1hZ2VQb3NZIiwiaW1hZ2VQb3NaIiwiaW1hZ2VOZWdYIiwiaW1hZ2VOZWdZIiwiaW1hZ2VOZWdaIiwiYXNzZXRzIiwiaW1hZ2VMZXR0ZXJzIiwiaW1hZ2VEdXN0IiwiY2FtZXJhU2t5Ym94Iiwic2t5Ym94IiwicGFpbnRlclNreWJveCIsInBhaW50ZXJTY3JlZW4iLCJQYWludGVyU2NyZWVuIiwiZ2VvbWV0cnkiLCJtYXRlcmlhbCIsImZvb3QiLCJ0aW1lIiwiYW5nWCIsIk1hdGgiLCJhbmdZIiwicGFyYW0iLCJhc3NldFNjcmVlbiIsIlciLCJIIiwiZWxlbWVudHMiLCJkYXRhc2V0IiwidW5pZm9ybUJsb2NrIiwic2NhbGUiLCJfdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCIsImN0eCIsImNhbnZhcyIsIl9kZWxldGUiLCJwYWludCIsImRlbHRhIiwiaW5pdENhbnZhcyIsIndpZHRoIiwiaGVpZ2h0IiwidGV4dCIsIm1lYXN1cmUiLCJoIiwieCIsInkiLCJsb2FkRm9udCIsImZvbnRTaXplIiwibWFyZ2luIiwiYm9sZCIsIml0YWxpYyIsIl9pdGVyYXRvckVycm9yIiwid29yZCIsImNsZWFuV29yZCIsInJlbW92ZVN0eWxlIiwieTEiLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDbkI7QUFFOUIsSUFBTUUsUUFBUTtJQUFDLGFBQVk7QUFBODhFO0FBQ3orRSxJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILHNDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7QUNOd0I7QUFFaUI7QUFFekMsU0FBUztBQUNULFNBQVNPLEtBQUtDLE9BQW1CO0lBQ2hDQSxRQUFRLE1BQU0sQ0FBQyxPQUFPLENBQUMsUUFBUSxHQUFHO0lBQ2xDLElBQU1DLFFBQVEsSUFBSVAsK0NBQWVBLENBQUNNLFNBQVM7UUFDMUMsT0FBTztZQUFDO1lBQUc7WUFBRztZQUFHO1NBQUU7UUFDbkIsT0FBTztJQUNSO0lBQ0EsSUFBTUUsZ0JBQWdCLElBQUlOLHNEQUFzQkEsQ0FBQ0ksU0FBUztRQUN6RCxVQUFVO1lBQ1Qsb0JBQW9CO1lBQ3BCLHFCQUFxQjtRQUN0QjtJQUNEO0lBQ0EsSUFBTUcsZ0JBQWdCLElBQUlQLHNEQUFzQkEsQ0FBQ0ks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