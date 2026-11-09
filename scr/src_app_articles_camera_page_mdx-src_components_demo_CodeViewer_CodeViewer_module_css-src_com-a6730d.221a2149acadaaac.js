"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_camera_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-src_com-a6730d"], {
21278(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne.1795a904548542cf.glb";

},
26062(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _assets_mesh_suzanne_glb__rspack_import_4 = __webpack_require__(21278);
/* import */ var _components_demo_Tgd__rspack_import_5 = __webpack_require__(43475);
/* import */ var _utils_hooks_float__rspack_import_6 = __webpack_require__(24429);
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







function init(context, assets) {
    // #begin Initializing WebGL
    var texBackgroundOrtho = createBackground(context, "Orthographic");
    var texBackgroundPersp = createBackground(context, "Perspective");
    var color = _tolokoban_tgd__rspack_import_1.TgdColor.fromString("#9df").toArayNumber4();
    var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
        color: color,
        ambient: new _tolokoban_tgd__rspack_import_1.TgdLight({
            color: [
                0.8,
                0.8,
                0.8,
                0
            ]
        }),
        lockLightsToCamera: true
    });
    var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMeshGltf(context, {
        asset: assets.glb.suzane,
        material: material
    });
    var bbox = _tolokoban_tgd__rspack_import_1.TgdBoundingBox.from(mesh.computeBoundingBox());
    console.log("🐞 [camera.demo@51] bbox =", bbox); // @FIXME: Remove this line written on 2026-06-16 at 14:15
    var camOrtho = new _tolokoban_tgd__rspack_import_1.TgdCameraOrthographic({
        name: "Orthographic"
    });
    var camPersp = new _tolokoban_tgd__rspack_import_1.TgdCameraPerspective({
        name: "Perspective"
    });
    for(var _i = 0, _iter = [
        context.camera,
        camOrtho,
        camPersp
    ]; _i < _iter.length; _i++){
        var camera = _iter[_i];
        camera.fitBoundingBox(bbox);
        camera.debug();
    }
    // #end
    var scissor1 = new _tolokoban_tgd__rspack_import_1.TgdPainterScissor(context, {
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterBackground(context, {
                texture: texBackgroundOrtho,
                mode: "contain"
            }),
            new _tolokoban_tgd__rspack_import_1.TgdPainterGroupCamera(context, {
                camera: camOrtho,
                children: [
                    mesh
                ]
            })
        ],
        x: 0,
        y: 0,
        width: 0.5,
        height: 1
    });
    var scissor2 = new _tolokoban_tgd__rspack_import_1.TgdPainterScissor(context, {
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterBackground(context, {
                texture: texBackgroundPersp,
                mode: "contain"
            }),
            new _tolokoban_tgd__rspack_import_1.TgdPainterGroupCamera(context, {
                camera: camPersp,
                children: [
                    mesh
                ]
            })
        ],
        x: 0.5,
        y: 0,
        width: 0.5,
        height: 1
    });
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function() {
        var camera = context.camera;
        camPersp.fromTransfo(camera.transfo);
        camPersp.zoom = camera.zoom;
        camOrtho.fromTransfo(camera.transfo);
        camOrtho.zoom = camera.zoom;
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.4,
            0.4,
            0.4,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            scissor1,
            scissor2
        ]
    }));
    context.inputs.pointer.eventTap.addListener(function(evt) {
        if (evt.x < 0) {
            camOrtho.debug();
        } else {
            camPersp.debug();
        }
    });
    context.paint();
    return {
        split: function split(value) {
            var a = (0,_tolokoban_tgd__rspack_import_1.tgdCalcClamp)(value, 0, 1);
            scissor1.x = 0;
            scissor1.width = a;
            scissor2.x = a;
            scissor2.width = 1 - a;
            context.paint();
        },
        zoom: function zoom(value) {
            context.camera.zoom = value;
            camOrtho.zoom = value;
            camPersp.zoom = value;
            context.paint();
        },
        fitBoundingBox: function fitBoundingBox() {
            console.log("fitBoundingBox()", bbox);
            camOrtho.fitBoundingBox(bbox);
            camPersp.fitBoundingBox(bbox);
            context.paint();
        }
    };
}
function Demo() {
    var ref = react__rspack_import_3_default().useRef(null);
    var srv = ref.current;
    var _useFloat = _sliced_to_array((0,_utils_hooks_float__rspack_import_6.useFloat)(0.5, srv === null || srv === void 0 ? void 0 : srv.split), 2), split = _useFloat[0], setSplit = _useFloat[1];
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(1), 2), zoom = _React_useState[0], setZoom = _React_useState[1];
    var handleApplyZoom = function handleApplyZoom() {
        srv === null || srv === void 0 ? void 0 : srv.zoom(zoom);
    };
    var handleFitBBox = function handleFitBBox() {
        console.log("🐞 [camera.demo@152] srv =", srv); // @FIXME: Remove this line written on 2026-06-16 at 14:14
        srv === null || srv === void 0 ? void 0 : srv.fitBoundingBox();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_5["default"], {
            onReady: function onReady(scene, assets) {
                ref.current = init(scene, assets);
            },
            assets: {
                glb: {
                    suzane: _assets_mesh_suzanne_glb__rspack_import_4
                }
            },
            gizmo: true,
            controller: {
                inertiaOrbit: 1000,
                inertiaPanning: 1000
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                    value: split,
                    onChange: setSplit,
                    min: 0,
                    max: 1,
                    step: 1e-2
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                    lineNumber: 169,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    fullwidth: true,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            variant: "text",
                            color: "secondary-5",
                            onClick: function onClick() {
                                return setSplit(1);
                            },
                            children: "Orthographic"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                            lineNumber: 182,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            variant: "text",
                            color: "secondary-5",
                            onClick: function onClick() {
                                return setSplit(0);
                            },
                            children: "Perspective"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                            lineNumber: 189,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                    lineNumber: 176,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "M",
                    fullwidth: true,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewPanel, {
                            display: "flex",
                            alignItems: "center",
                            gap: "M",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputNumber, {
                                    value: zoom,
                                    onChange: setZoom,
                                    onEnterKeyPressed: handleApplyZoom,
                                    fullwidth: true
                                }, void 0, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                                    lineNumber: 205,
                                    columnNumber: 7
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                                    onClick: handleApplyZoom,
                                    children: "Apply zoom"
                                }, void 0, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                                    lineNumber: 211,
                                    columnNumber: 7
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                            lineNumber: 204,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                            onClick: handleFitBBox,
                            children: "fitBoundingBox()"
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                            lineNumber: 213,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
                    lineNumber: 197,
                    columnNumber: 5
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
            lineNumber: 154,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/camera.demo.tsx",
        lineNumber: 153,
        columnNumber: 3
    }, this);
}
function createBackground(context, text) {
    var W = 2048;
    var H = 2048;
    var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_1.tgdCanvasCreateWithContext2D)(W, H), canvas = _tgdCanvasCreateWithContext2D.canvas, ctx = _tgdCanvasCreateWithContext2D.ctx;
    ctx.font = "128px bold sans-serif";
    ctx.fillStyle = new _tolokoban_tgd__rspack_import_1.TgdColor(0.4, 0.4, 0.4, 1).toString();
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#000";
    var measure = ctx.measureText(text);
    var textWidth = measure.width;
    var textAsc = measure.actualBoundingBoxAscent;
    var textDsc = measure.actualBoundingBoxDescent;
    ctx.fillText(text, 0, H - textDsc);
    ctx.fillText(text, 0, textAsc);
    ctx.fillText(text, W - textWidth, H - textDsc);
    ctx.fillText(text, W - textWidth, textAsc);
    return new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context).loadBitmap(canvas);
}


},
57418(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _camera_demo__rspack_import_2 = __webpack_require__(26062);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst texBackgroundOrtho = createBackground(context, \"Orthographic\")\n\tconst texBackgroundPersp = createBackground(context, \"Perspective\")\n\tconst color: ArrayNumber4 = TgdColor.fromString(\"#9df\").toArayNumber4()\n\tconst material = new TgdMaterialDiffuse({\n\t\tcolor,\n\t\tambient: new TgdLight({\n\t\t\tcolor: [0.8, 0.8, 0.8, 0],\n\t\t}),\n\t\tlockLightsToCamera: true,\n\t})\n\tconst mesh = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t})\n\tconst bbox = TgdBoundingBox.from(mesh.computeBoundingBox())\n\tconsole.log(\"🐞 [camera.demo@51] bbox =\", bbox) // @FIXME: Remove this line written on 2026-06-16 at 14:15\n\tconst camOrtho = new TgdCameraOrthographic({ name: \"Orthographic\" })\n\tconst camPersp = new TgdCameraPerspective({ name: \"Perspective\" })\n\tfor (const camera of [context.camera, camOrtho, camPersp]) {\n\t\tcamera.fitBoundingBox(bbox)\n\t\tcamera.debug()\n\t}"
};
var FULL = "import {\n\ttype ArrayNumber4,\n\tTgdBoundingBox,\n\tTgdCameraOrthographic,\n\tTgdCameraPerspective,\n\tTgdColor,\n\ttype TgdContext,\n\tTgdLight,\n\tTgdMaterialDiffuse,\n\tTgdPainterBackground,\n\tTgdPainterClear,\n\tTgdPainterGroupCamera,\n\tTgdPainterLogic,\n\tTgdPainterMeshGltf,\n\tTgdPainterScissor,\n\tTgdPainterState,\n\tTgdTexture2D,\n\ttgdCalcClamp,\n\ttgdCanvasCreateWithContext2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\"\nimport {\n\tViewButton,\n\tViewInputNumber,\n\tViewPanel,\n\tViewSlider,\n} from \"@tolokoban/ui\"\nimport React from \"react\"\nimport SuzaneURL from \"@/assets/mesh/suzanne.glb\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\nimport { useFloat } from \"@/utils/hooks/float\"\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst texBackgroundOrtho = createBackground(context, \"Orthographic\")\n\tconst texBackgroundPersp = createBackground(context, \"Perspective\")\n\tconst color: ArrayNumber4 = TgdColor.fromString(\"#9df\").toArayNumber4()\n\tconst material = new TgdMaterialDiffuse({\n\t\tcolor,\n\t\tambient: new TgdLight({\n\t\t\tcolor: [0.8, 0.8, 0.8, 0],\n\t\t}),\n\t\tlockLightsToCamera: true,\n\t})\n\tconst mesh = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t})\n\tconst bbox = TgdBoundingBox.from(mesh.computeBoundingBox())\n\tconsole.log(\"🐞 [camera.demo@51] bbox =\", bbox) // @FIXME: Remove this line written on 2026-06-16 at 14:15\n\tconst camOrtho = new TgdCameraOrthographic({ name: \"Orthographic\" })\n\tconst camPersp = new TgdCameraPerspective({ name: \"Perspective\" })\n\tfor (const camera of [context.camera, camOrtho, camPersp]) {\n\t\tcamera.fitBoundingBox(bbox)\n\t\tcamera.debug()\n\t}\n\tconst scissor1 = new TgdPainterScissor(context, {\n\t\tchildren: [\n\t\t\tnew TgdPainterBackground(context, {\n\t\t\t\ttexture: texBackgroundOrtho,\n\t\t\t\tmode: \"contain\",\n\t\t\t}),\n\t\t\tnew TgdPainterGroupCamera(context, {\n\t\t\t\tcamera: camOrtho,\n\t\t\t\tchildren: [mesh],\n\t\t\t}),\n\t\t],\n\t\tx: 0,\n\t\ty: 0,\n\t\twidth: 0.5,\n\t\theight: 1,\n\t})\n\tconst scissor2 = new TgdPainterScissor(context, {\n\t\tchildren: [\n\t\t\tnew TgdPainterBackground(context, {\n\t\t\t\ttexture: texBackgroundPersp,\n\t\t\t\tmode: \"contain\",\n\t\t\t}),\n\t\t\tnew TgdPainterGroupCamera(context, {\n\t\t\t\tcamera: camPersp,\n\t\t\t\tchildren: [mesh],\n\t\t\t}),\n\t\t],\n\t\tx: 0.5,\n\t\ty: 0,\n\t\twidth: 0.5,\n\t\theight: 1,\n\t})\n\tcontext.add(\n\t\tnew TgdPainterLogic(() => {\n\t\t\tconst { camera } = context\n\t\t\tcamPersp.fromTransfo(camera.transfo)\n\t\t\tcamPersp.zoom = camera.zoom\n\t\t\tcamOrtho.fromTransfo(camera.transfo)\n\t\t\tcamOrtho.zoom = camera.zoom\n\t\t}),\n\t\tnew TgdPainterClear(context, {\n\t\t\tcolor: [0.4, 0.4, 0.4, 1],\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [scissor1, scissor2],\n\t\t}),\n\t)\n\tcontext.inputs.pointer.eventTap.addListener((evt) => {\n\t\tif (evt.x < 0) {\n\t\t\tcamOrtho.debug()\n\t\t} else {\n\t\t\tcamPersp.debug()\n\t\t}\n\t})\n\tcontext.paint()\n\treturn {\n\t\tsplit(value: number) {\n\t\t\tconst a = tgdCalcClamp(value, 0, 1)\n\t\t\tscissor1.x = 0\n\t\t\tscissor1.width = a\n\t\t\tscissor2.x = a\n\t\t\tscissor2.width = 1 - a\n\t\t\tcontext.paint()\n\t\t},\n\t\tzoom(value: number) {\n\t\t\tcontext.camera.zoom = value\n\t\t\tcamOrtho.zoom = value\n\t\t\tcamPersp.zoom = value\n\t\t\tcontext.paint()\n\t\t},\n\t\tfitBoundingBox() {\n\t\t\tconsole.log(\"fitBoundingBox()\", bbox)\n\t\t\tcamOrtho.fitBoundingBox(bbox)\n\t\t\tcamPersp.fitBoundingBox(bbox)\n\t\t\tcontext.paint()\n\t\t},\n\t}\n}\n\nexport default function Demo() {\n\tconst ref = React.useRef<ReturnType<typeof init> | null>(null)\n\tconst srv = ref.current\n\tconst [split, setSplit] = useFloat(0.5, srv?.split)\n\tconst [zoom, setZoom] = React.useState(1)\n\tconst handleApplyZoom = () => {\n\t\tsrv?.zoom(zoom)\n\t}\n\tconst handleFitBBox = () => {\n\t\tconsole.log(\"🐞 [camera.demo@152] srv =\", srv) // @FIXME: Remove this line written on 2026-06-16 at 14:14\n\t\tsrv?.fitBoundingBox()\n\t}\n\n\treturn (\n\t\t<div>\n\t\t\t<View\n\t\t\t\tonReady={(scene: TgdContext, assets: Assets) => {\n\t\t\t\t\tref.current = init(scene, assets)\n\t\t\t\t}}\n\t\t\t\tassets={{\n\t\t\t\t\tglb: {\n\t\t\t\t\t\tsuzane: SuzaneURL,\n\t\t\t\t\t},\n\t\t\t\t}}\n\t\t\t\tgizmo\n\t\t\t\tcontroller={{\n\t\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\t\tinertiaPanning: 1000,\n\t\t\t\t}}\n\t\t\t>\n\t\t\t\t<ViewSlider\n\t\t\t\t\tvalue={split}\n\t\t\t\t\tonChange={setSplit}\n\t\t\t\t\tmin={0}\n\t\t\t\t\tmax={1}\n\t\t\t\t\tstep={1e-2}\n\t\t\t\t/>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tfullwidth\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tjustifyContent=\"space-between\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"secondary-5\"\n\t\t\t\t\t\tonClick={() => setSplit(1)}\n\t\t\t\t\t>\n\t\t\t\t\t\tOrthographic\n\t\t\t\t\t</ViewButton>\n\t\t\t\t\t<ViewButton\n\t\t\t\t\t\tvariant=\"text\"\n\t\t\t\t\t\tcolor=\"secondary-5\"\n\t\t\t\t\t\tonClick={() => setSplit(0)}\n\t\t\t\t\t>\n\t\t\t\t\t\tPerspective\n\t\t\t\t\t</ViewButton>\n\t\t\t\t</ViewPanel>\n\t\t\t\t<ViewPanel\n\t\t\t\t\tdisplay=\"flex\"\n\t\t\t\t\tjustifyContent=\"space-between\"\n\t\t\t\t\talignItems=\"center\"\n\t\t\t\t\tgap=\"M\"\n\t\t\t\t\tfullwidth\n\t\t\t\t>\n\t\t\t\t\t<ViewPanel display=\"flex\" alignItems=\"center\" gap=\"M\">\n\t\t\t\t\t\t<ViewInputNumber\n\t\t\t\t\t\t\tvalue={zoom}\n\t\t\t\t\t\t\tonChange={setZoom}\n\t\t\t\t\t\t\tonEnterKeyPressed={handleApplyZoom}\n\t\t\t\t\t\t\tfullwidth\n\t\t\t\t\t\t/>\n\t\t\t\t\t\t<ViewButton onClick={handleApplyZoom}>Apply zoom</ViewButton>\n\t\t\t\t\t</ViewPanel>\n\t\t\t\t\t<ViewButton onClick={handleFitBBox}>fitBoundingBox()</ViewButton>\n\t\t\t\t</ViewPanel>\n\t\t\t</View>\n\t\t</div>\n\t)\n}\n\nfunction createBackground(context: TgdContext, text: string) {\n\tconst W = 2048\n\tconst H = 2048\n\tconst { canvas, ctx } = tgdCanvasCreateWithContext2D(W, H)\n\tctx.font = \"128px bold sans-serif\"\n\tctx.fillStyle = new TgdColor(0.4, 0.4, 0.4, 1).toString()\n\tctx.fillRect(0, 0, W, H)\n\tctx.fillStyle = \"#000\"\n\tconst measure = ctx.measureText(text)\n\tconst textWidth = measure.width\n\tconst textAsc = measure.actualBoundingBoxAscent\n\tconst textDsc = measure.actualBoundingBoxDescent\n\tctx.fillText(text, 0, H - textDsc)\n\tctx.fillText(text, 0, textAsc)\n\tctx.fillText(text, W - textWidth, H - textDsc)\n\tctx.fillText(text, W - textWidth, textAsc)\n\treturn new TgdTexture2D(context).loadBitmap(canvas)\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_camera_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/_/camera/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
73068(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _camera__rspack_import_1 = __webpack_require__(57418);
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
        li: "li",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Camera"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                            href: "#/articles/camera/screen-coords",
                            children: "Screen coordinates"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx",
                            lineNumber: 5,
                            columnNumber: 3
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx",
                        lineNumber: 5,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_camera__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/camera/page.mdx"
    }, this) : _createMdxContent(props);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfY2FtZXJhX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jc3Mtc3JjX2NvbS1hNjczMGQuMjIxYTIxNDlhY2FkYWFhYy5qcyIsInNvdXJjZXMiOlsiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9jYW1lcmEvXy9jYW1lcmEvY2FtZXJhLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9jYW1lcmEvXy9jYW1lcmEvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9jYW1lcmEvcGFnZS5tZHgiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdFRnZEJvdW5kaW5nQm94LFxuXHRUZ2RDYW1lcmFPcnRob2dyYXBoaWMsXG5cdFRnZENhbWVyYVBlcnNwZWN0aXZlLFxuXHRUZ2RDb2xvcixcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RMaWdodCxcblx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxuXHRUZ2RQYWludGVyQmFja2dyb3VuZCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyR3JvdXBDYW1lcmEsXG5cdFRnZFBhaW50ZXJMb2dpYyxcblx0VGdkUGFpbnRlck1lc2hHbHRmLFxuXHRUZ2RQYWludGVyU2Npc3Nvcixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RUZXh0dXJlMkQsXG5cdHRnZENhbGNDbGFtcCxcblx0dGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7XG5cdFZpZXdCdXR0b24sXG5cdFZpZXdJbnB1dE51bWJlcixcblx0Vmlld1BhbmVsLFxuXHRWaWV3U2xpZGVyLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBTdXphbmVVUkwgZnJvbSBcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS5nbGJcIlxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcbmltcG9ydCB7IHVzZUZsb2F0IH0gZnJvbSBcIkAvdXRpbHMvaG9va3MvZmxvYXRcIlxuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdC8vICNiZWdpbiBJbml0aWFsaXppbmcgV2ViR0xcblx0Y29uc3QgdGV4QmFja2dyb3VuZE9ydGhvID0gY3JlYXRlQmFja2dyb3VuZChjb250ZXh0LCBcIk9ydGhvZ3JhcGhpY1wiKVxuXHRjb25zdCB0ZXhCYWNrZ3JvdW5kUGVyc3AgPSBjcmVhdGVCYWNrZ3JvdW5kKGNvbnRleHQsIFwiUGVyc3BlY3RpdmVcIilcblx0Y29uc3QgY29sb3I6IEFycmF5TnVtYmVyNCA9IFRnZENvbG9yLmZyb21TdHJpbmcoXCIjOWRmXCIpLnRvQXJheU51bWJlcjQoKVxuXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xuXHRcdGNvbG9yLFxuXHRcdGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XG5cdFx0XHRjb2xvcjogWzAuOCwgMC44LCAwLjgsIDBdLFxuXHRcdH0pLFxuXHRcdGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcblx0fSlcblx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xuXHRcdGFzc2V0OiBhc3NldHMuZ2xiLnN1emFuZSxcblx0XHRtYXRlcmlhbCxcblx0fSlcblx0Y29uc3QgYmJveCA9IFRnZEJvdW5kaW5nQm94LmZyb20obWVzaC5jb21wdXRlQm91bmRpbmdCb3goKSlcblx0Y29uc29sZS5sb2coXCLwn5CeIFtjYW1lcmEuZGVtb0A1MV0gYmJveCA9XCIsIGJib3gpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMTYgYXQgMTQ6MTVcblx0Y29uc3QgY2FtT3J0aG8gPSBuZXcgVGdkQ2FtZXJhT3J0aG9ncmFwaGljKHsgbmFtZTogXCJPcnRob2dyYXBoaWNcIiB9KVxuXHRjb25zdCBjYW1QZXJzcCA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7IG5hbWU6IFwiUGVyc3BlY3RpdmVcIiB9KVxuXHRmb3IgKGNvbnN0IGNhbWVyYSBvZiBbY29udGV4dC5jYW1lcmEsIGNhbU9ydGhvLCBjYW1QZXJzcF0pIHtcblx0XHRjYW1lcmEuZml0Qm91bmRpbmdCb3goYmJveClcblx0XHRjYW1lcmEuZGVidWcoKVxuXHR9XG5cdC8vICNlbmRcblx0Y29uc3Qgc2Npc3NvcjEgPSBuZXcgVGdkUGFpbnRlclNjaXNzb3IoY29udGV4dCwge1xuXHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwge1xuXHRcdFx0XHR0ZXh0dXJlOiB0ZXhCYWNrZ3JvdW5kT3J0aG8sXG5cdFx0XHRcdG1vZGU6IFwiY29udGFpblwiLFxuXHRcdFx0fSksXG5cdFx0XHRuZXcgVGdkUGFpbnRlckdyb3VwQ2FtZXJhKGNvbnRleHQsIHtcblx0XHRcdFx0Y2FtZXJhOiBjYW1PcnRobyxcblx0XHRcdFx0Y2hpbGRyZW46IFttZXNoXSxcblx0XHRcdH0pLFxuXHRcdF0sXG5cdFx0eDogMCxcblx0XHR5OiAwLFxuXHRcdHdpZHRoOiAwLjUsXG5cdFx0aGVpZ2h0OiAxLFxuXHR9KVxuXHRjb25zdCBzY2lzc29yMiA9IG5ldyBUZ2RQYWludGVyU2Npc3Nvcihjb250ZXh0LCB7XG5cdFx0Y2hpbGRyZW46IFtcblx0XHRcdG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XG5cdFx0XHRcdHRleHR1cmU6IHRleEJhY2tncm91bmRQZXJzcCxcblx0XHRcdFx0bW9kZTogXCJjb250YWluXCIsXG5cdFx0XHR9KSxcblx0XHRcdG5ldyBUZ2RQYWludGVyR3JvdXBDYW1lcmEoY29udGV4dCwge1xuXHRcdFx0XHRjYW1lcmE6IGNhbVBlcnNwLFxuXHRcdFx0XHRjaGlsZHJlbjogW21lc2hdLFxuXHRcdFx0fSksXG5cdFx0XSxcblx0XHR4OiAwLjUsXG5cdFx0eTogMCxcblx0XHR3aWR0aDogMC41LFxuXHRcdGhlaWdodDogMSxcblx0fSlcblx0Y29udGV4dC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygoKSA9PiB7XG5cdFx0XHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dFxuXHRcdFx0Y2FtUGVyc3AuZnJvbVRyYW5zZm8oY2FtZXJhLnRyYW5zZm8pXG5cdFx0XHRjYW1QZXJzcC56b29tID0gY2FtZXJhLnpvb21cblx0XHRcdGNhbU9ydGhvLmZyb21UcmFuc2ZvKGNhbWVyYS50cmFuc2ZvKVxuXHRcdFx0Y2FtT3J0aG8uem9vbSA9IGNhbWVyYS56b29tXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0XHRjb2xvcjogWzAuNCwgMC40LCAwLjQsIDFdLFxuXHRcdFx0ZGVwdGg6IDEsXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHRcdFx0Y2hpbGRyZW46IFtzY2lzc29yMSwgc2Npc3NvcjJdLFxuXHRcdH0pLFxuXHQpXG5cdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xuXHRcdGlmIChldnQueCA8IDApIHtcblx0XHRcdGNhbU9ydGhvLmRlYnVnKClcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y2FtUGVyc3AuZGVidWcoKVxuXHRcdH1cblx0fSlcblx0Y29udGV4dC5wYWludCgpXG5cdHJldHVybiB7XG5cdFx0c3BsaXQodmFsdWU6IG51bWJlcikge1xuXHRcdFx0Y29uc3QgYSA9IHRnZENhbGNDbGFtcCh2YWx1ZSwgMCwgMSlcblx0XHRcdHNjaXNzb3IxLnggPSAwXG5cdFx0XHRzY2lzc29yMS53aWR0aCA9IGFcblx0XHRcdHNjaXNzb3IyLnggPSBhXG5cdFx0XHRzY2lzc29yMi53aWR0aCA9IDEgLSBhXG5cdFx0XHRjb250ZXh0LnBhaW50KClcblx0XHR9LFxuXHRcdHpvb20odmFsdWU6IG51bWJlcikge1xuXHRcdFx0Y29udGV4dC5jYW1lcmEuem9vbSA9IHZhbHVlXG5cdFx0XHRjYW1PcnRoby56b29tID0gdmFsdWVcblx0XHRcdGNhbVBlcnNwLnpvb20gPSB2YWx1ZVxuXHRcdFx0Y29udGV4dC5wYWludCgpXG5cdFx0fSxcblx0XHRmaXRCb3VuZGluZ0JveCgpIHtcblx0XHRcdGNvbnNvbGUubG9nKFwiZml0Qm91bmRpbmdCb3goKVwiLCBiYm94KVxuXHRcdFx0Y2FtT3J0aG8uZml0Qm91bmRpbmdCb3goYmJveClcblx0XHRcdGNhbVBlcnNwLmZpdEJvdW5kaW5nQm94KGJib3gpXG5cdFx0XHRjb250ZXh0LnBhaW50KClcblx0XHR9LFxuXHR9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxSZXR1cm5UeXBlPHR5cGVvZiBpbml0PiB8IG51bGw+KG51bGwpXG5cdGNvbnN0IHNydiA9IHJlZi5jdXJyZW50XG5cdGNvbnN0IFtzcGxpdCwgc2V0U3BsaXRdID0gdXNlRmxvYXQoMC41LCBzcnY/LnNwbGl0KVxuXHRjb25zdCBbem9vbSwgc2V0Wm9vbV0gPSBSZWFjdC51c2VTdGF0ZSgxKVxuXHRjb25zdCBoYW5kbGVBcHBseVpvb20gPSAoKSA9PiB7XG5cdFx0c3J2Py56b29tKHpvb20pXG5cdH1cblx0Y29uc3QgaGFuZGxlRml0QkJveCA9ICgpID0+IHtcblx0XHRjb25zb2xlLmxvZyhcIvCfkJ4gW2NhbWVyYS5kZW1vQDE1Ml0gc3J2ID1cIiwgc3J2KSAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTA2LTE2IGF0IDE0OjE0XG5cdFx0c3J2Py5maXRCb3VuZGluZ0JveCgpXG5cdH1cblxuXHRyZXR1cm4gKFxuXHRcdDxkaXY+XG5cdFx0XHQ8Vmlld1xuXHRcdFx0XHRvblJlYWR5PXsoc2NlbmU6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG5cdFx0XHRcdFx0cmVmLmN1cnJlbnQgPSBpbml0KHNjZW5lLCBhc3NldHMpXG5cdFx0XHRcdH19XG5cdFx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRcdGdsYjoge1xuXHRcdFx0XHRcdFx0c3V6YW5lOiBTdXphbmVVUkwsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fX1cblx0XHRcdFx0Z2l6bW9cblx0XHRcdFx0Y29udHJvbGxlcj17e1xuXHRcdFx0XHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRcdFx0XHRpbmVydGlhUGFubmluZzogMTAwMCxcblx0XHRcdFx0fX1cblx0XHRcdD5cblx0XHRcdFx0PFZpZXdTbGlkZXJcblx0XHRcdFx0XHR2YWx1ZT17c3BsaXR9XG5cdFx0XHRcdFx0b25DaGFuZ2U9e3NldFNwbGl0fVxuXHRcdFx0XHRcdG1pbj17MH1cblx0XHRcdFx0XHRtYXg9ezF9XG5cdFx0XHRcdFx0c3RlcD17MWUtMn1cblx0XHRcdFx0Lz5cblx0XHRcdFx0PFZpZXdQYW5lbFxuXHRcdFx0XHRcdGZ1bGx3aWR0aFxuXHRcdFx0XHRcdGRpc3BsYXk9XCJmbGV4XCJcblx0XHRcdFx0XHRqdXN0aWZ5Q29udGVudD1cInNwYWNlLWJldHdlZW5cIlxuXHRcdFx0XHRcdGFsaWduSXRlbXM9XCJjZW50ZXJcIlxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0PFZpZXdCdXR0b25cblx0XHRcdFx0XHRcdHZhcmlhbnQ9XCJ0ZXh0XCJcblx0XHRcdFx0XHRcdGNvbG9yPVwic2Vjb25kYXJ5LTVcIlxuXHRcdFx0XHRcdFx0b25DbGljaz17KCkgPT4gc2V0U3BsaXQoMSl9XG5cdFx0XHRcdFx0PlxuXHRcdFx0XHRcdFx0T3J0aG9ncmFwaGljXG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uXG5cdFx0XHRcdFx0XHR2YXJpYW50PVwidGV4dFwiXG5cdFx0XHRcdFx0XHRjb2xvcj1cInNlY29uZGFyeS01XCJcblx0XHRcdFx0XHRcdG9uQ2xpY2s9eygpID0+IHNldFNwbGl0KDApfVxuXHRcdFx0XHRcdD5cblx0XHRcdFx0XHRcdFBlcnNwZWN0aXZlXG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQ8L1ZpZXdQYW5lbD5cblx0XHRcdFx0PFZpZXdQYW5lbFxuXHRcdFx0XHRcdGRpc3BsYXk9XCJmbGV4XCJcblx0XHRcdFx0XHRqdXN0aWZ5Q29udGVudD1cInNwYWNlLWJldHdlZW5cIlxuXHRcdFx0XHRcdGFsaWduSXRlbXM9XCJjZW50ZXJcIlxuXHRcdFx0XHRcdGdhcD1cIk1cIlxuXHRcdFx0XHRcdGZ1bGx3aWR0aFxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0PFZpZXdQYW5lbCBkaXNwbGF5PVwiZmxleFwiIGFsaWduSXRlbXM9XCJjZW50ZXJcIiBnYXA9XCJNXCI+XG5cdFx0XHRcdFx0XHQ8Vmlld0lucHV0TnVtYmVyXG5cdFx0XHRcdFx0XHRcdHZhbHVlPXt6b29tfVxuXHRcdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0Wm9vbX1cblx0XHRcdFx0XHRcdFx0b25FbnRlcktleVByZXNzZWQ9e2hhbmRsZUFwcGx5Wm9vbX1cblx0XHRcdFx0XHRcdFx0ZnVsbHdpZHRoXG5cdFx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdFx0PFZpZXdCdXR0b24gb25DbGljaz17aGFuZGxlQXBwbHlab29tfT5BcHBseSB6b29tPC9WaWV3QnV0dG9uPlxuXHRcdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIG9uQ2xpY2s9e2hhbmRsZUZpdEJCb3h9PmZpdEJvdW5kaW5nQm94KCk8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdDwvVmlld1BhbmVsPlxuXHRcdFx0PC9WaWV3PlxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUJhY2tncm91bmQoY29udGV4dDogVGdkQ29udGV4dCwgdGV4dDogc3RyaW5nKSB7XG5cdGNvbnN0IFcgPSAyMDQ4XG5cdGNvbnN0IEggPSAyMDQ4XG5cdGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQoVywgSClcblx0Y3R4LmZvbnQgPSBcIjEyOHB4IGJvbGQgc2Fucy1zZXJpZlwiXG5cdGN0eC5maWxsU3R5bGUgPSBuZXcgVGdkQ29sb3IoMC40LCAwLjQsIDAuNCwgMSkudG9TdHJpbmcoKVxuXHRjdHguZmlsbFJlY3QoMCwgMCwgVywgSClcblx0Y3R4LmZpbGxTdHlsZSA9IFwiIzAwMFwiXG5cdGNvbnN0IG1lYXN1cmUgPSBjdHgubWVhc3VyZVRleHQodGV4dClcblx0Y29uc3QgdGV4dFdpZHRoID0gbWVhc3VyZS53aWR0aFxuXHRjb25zdCB0ZXh0QXNjID0gbWVhc3VyZS5hY3R1YWxCb3VuZGluZ0JveEFzY2VudFxuXHRjb25zdCB0ZXh0RHNjID0gbWVhc3VyZS5hY3R1YWxCb3VuZGluZ0JveERlc2NlbnRcblx0Y3R4LmZpbGxUZXh0KHRleHQsIDAsIEggLSB0ZXh0RHNjKVxuXHRjdHguZmlsbFRleHQodGV4dCwgMCwgdGV4dEFzYylcblx0Y3R4LmZpbGxUZXh0KHRleHQsIFcgLSB0ZXh0V2lkdGgsIEggLSB0ZXh0RHNjKVxuXHRjdHguZmlsbFRleHQodGV4dCwgVyAtIHRleHRXaWR0aCwgdGV4dEFzYylcblx0cmV0dXJuIG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChjYW52YXMpXG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9jYW1lcmEuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCJcXHRjb25zdCB0ZXhCYWNrZ3JvdW5kT3J0aG8gPSBjcmVhdGVCYWNrZ3JvdW5kKGNvbnRleHQsIFxcXCJPcnRob2dyYXBoaWNcXFwiKVxcblxcdGNvbnN0IHRleEJhY2tncm91bmRQZXJzcCA9IGNyZWF0ZUJhY2tncm91bmQoY29udGV4dCwgXFxcIlBlcnNwZWN0aXZlXFxcIilcXG5cXHRjb25zdCBjb2xvcjogQXJyYXlOdW1iZXI0ID0gVGdkQ29sb3IuZnJvbVN0cmluZyhcXFwiIzlkZlxcXCIpLnRvQXJheU51bWJlcjQoKVxcblxcdGNvbnN0IG1hdGVyaWFsID0gbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSh7XFxuXFx0XFx0Y29sb3IsXFxuXFx0XFx0YW1iaWVudDogbmV3IFRnZExpZ2h0KHtcXG5cXHRcXHRcXHRjb2xvcjogWzAuOCwgMC44LCAwLjgsIDBdLFxcblxcdFxcdH0pLFxcblxcdFxcdGxvY2tMaWdodHNUb0NhbWVyYTogdHJ1ZSxcXG5cXHR9KVxcblxcdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldDogYXNzZXRzLmdsYi5zdXphbmUsXFxuXFx0XFx0bWF0ZXJpYWwsXFxuXFx0fSlcXG5cXHRjb25zdCBiYm94ID0gVGdkQm91bmRpbmdCb3guZnJvbShtZXNoLmNvbXB1dGVCb3VuZGluZ0JveCgpKVxcblxcdGNvbnNvbGUubG9nKFxcXCLwn5CeIFtjYW1lcmEuZGVtb0A1MV0gYmJveCA9XFxcIiwgYmJveCkgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wNi0xNiBhdCAxNDoxNVxcblxcdGNvbnN0IGNhbU9ydGhvID0gbmV3IFRnZENhbWVyYU9ydGhvZ3JhcGhpYyh7IG5hbWU6IFxcXCJPcnRob2dyYXBoaWNcXFwiIH0pXFxuXFx0Y29uc3QgY2FtUGVyc3AgPSBuZXcgVGdkQ2FtZXJhUGVyc3BlY3RpdmUoeyBuYW1lOiBcXFwiUGVyc3BlY3RpdmVcXFwiIH0pXFxuXFx0Zm9yIChjb25zdCBjYW1lcmEgb2YgW2NvbnRleHQuY2FtZXJhLCBjYW1PcnRobywgY2FtUGVyc3BdKSB7XFxuXFx0XFx0Y2FtZXJhLmZpdEJvdW5kaW5nQm94KGJib3gpXFxuXFx0XFx0Y2FtZXJhLmRlYnVnKClcXG5cXHR9XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdFRnZEJvdW5kaW5nQm94LFxcblxcdFRnZENhbWVyYU9ydGhvZ3JhcGhpYyxcXG5cXHRUZ2RDYW1lcmFQZXJzcGVjdGl2ZSxcXG5cXHRUZ2RDb2xvcixcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkTGlnaHQsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZFBhaW50ZXJCYWNrZ3JvdW5kLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyR3JvdXBDYW1lcmEsXFxuXFx0VGdkUGFpbnRlckxvZ2ljLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU2Npc3NvcixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHRnZENhbGNDbGFtcCxcXG5cXHR0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCJcXG5pbXBvcnQge1xcblxcdFZpZXdCdXR0b24sXFxuXFx0Vmlld0lucHV0TnVtYmVyLFxcblxcdFZpZXdQYW5lbCxcXG5cXHRWaWV3U2xpZGVyLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuaW1wb3J0IFN1emFuZVVSTCBmcm9tIFxcXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUuZ2xiXFxcIlxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIlxcbmltcG9ydCB7IHVzZUZsb2F0IH0gZnJvbSBcXFwiQC91dGlscy9ob29rcy9mbG9hdFxcXCJcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgdGV4QmFja2dyb3VuZE9ydGhvID0gY3JlYXRlQmFja2dyb3VuZChjb250ZXh0LCBcXFwiT3J0aG9ncmFwaGljXFxcIilcXG5cXHRjb25zdCB0ZXhCYWNrZ3JvdW5kUGVyc3AgPSBjcmVhdGVCYWNrZ3JvdW5kKGNvbnRleHQsIFxcXCJQZXJzcGVjdGl2ZVxcXCIpXFxuXFx0Y29uc3QgY29sb3I6IEFycmF5TnVtYmVyNCA9IFRnZENvbG9yLmZyb21TdHJpbmcoXFxcIiM5ZGZcXFwiKS50b0FyYXlOdW1iZXI0KClcXG5cXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2Uoe1xcblxcdFxcdGNvbG9yLFxcblxcdFxcdGFtYmllbnQ6IG5ldyBUZ2RMaWdodCh7XFxuXFx0XFx0XFx0Y29sb3I6IFswLjgsIDAuOCwgMC44LCAwXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHRsb2NrTGlnaHRzVG9DYW1lcmE6IHRydWUsXFxuXFx0fSlcXG5cXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0YXNzZXQ6IGFzc2V0cy5nbGIuc3V6YW5lLFxcblxcdFxcdG1hdGVyaWFsLFxcblxcdH0pXFxuXFx0Y29uc3QgYmJveCA9IFRnZEJvdW5kaW5nQm94LmZyb20obWVzaC5jb21wdXRlQm91bmRpbmdCb3goKSlcXG5cXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbY2FtZXJhLmRlbW9ANTFdIGJib3ggPVxcXCIsIGJib3gpIC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDYtMTYgYXQgMTQ6MTVcXG5cXHRjb25zdCBjYW1PcnRobyA9IG5ldyBUZ2RDYW1lcmFPcnRob2dyYXBoaWMoeyBuYW1lOiBcXFwiT3J0aG9ncmFwaGljXFxcIiB9KVxcblxcdGNvbnN0IGNhbVBlcnNwID0gbmV3IFRnZENhbWVyYVBlcnNwZWN0aXZlKHsgbmFtZTogXFxcIlBlcnNwZWN0aXZlXFxcIiB9KVxcblxcdGZvciAoY29uc3QgY2FtZXJhIG9mIFtjb250ZXh0LmNhbWVyYSwgY2FtT3J0aG8sIGNhbVBlcnNwXSkge1xcblxcdFxcdGNhbWVyYS5maXRCb3VuZGluZ0JveChiYm94KVxcblxcdFxcdGNhbWVyYS5kZWJ1ZygpXFxuXFx0fVxcblxcdGNvbnN0IHNjaXNzb3IxID0gbmV3IFRnZFBhaW50ZXJTY2lzc29yKGNvbnRleHQsIHtcXG5cXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0dGV4dHVyZTogdGV4QmFja2dyb3VuZE9ydGhvLFxcblxcdFxcdFxcdFxcdG1vZGU6IFxcXCJjb250YWluXFxcIixcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlckdyb3VwQ2FtZXJhKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRjYW1lcmE6IGNhbU9ydGhvLFxcblxcdFxcdFxcdFxcdGNoaWxkcmVuOiBbbWVzaF0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHRcXHR4OiAwLFxcblxcdFxcdHk6IDAsXFxuXFx0XFx0d2lkdGg6IDAuNSxcXG5cXHRcXHRoZWlnaHQ6IDEsXFxuXFx0fSlcXG5cXHRjb25zdCBzY2lzc29yMiA9IG5ldyBUZ2RQYWludGVyU2Npc3Nvcihjb250ZXh0LCB7XFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdHRleHR1cmU6IHRleEJhY2tncm91bmRQZXJzcCxcXG5cXHRcXHRcXHRcXHRtb2RlOiBcXFwiY29udGFpblxcXCIsXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJHcm91cENhbWVyYShjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0Y2FtZXJhOiBjYW1QZXJzcCxcXG5cXHRcXHRcXHRcXHRjaGlsZHJlbjogW21lc2hdLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdF0sXFxuXFx0XFx0eDogMC41LFxcblxcdFxcdHk6IDAsXFxuXFx0XFx0d2lkdGg6IDAuNSxcXG5cXHRcXHRoZWlnaHQ6IDEsXFxuXFx0fSlcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckxvZ2ljKCgpID0+IHtcXG5cXHRcXHRcXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dFxcblxcdFxcdFxcdGNhbVBlcnNwLmZyb21UcmFuc2ZvKGNhbWVyYS50cmFuc2ZvKVxcblxcdFxcdFxcdGNhbVBlcnNwLnpvb20gPSBjYW1lcmEuem9vbVxcblxcdFxcdFxcdGNhbU9ydGhvLmZyb21UcmFuc2ZvKGNhbWVyYS50cmFuc2ZvKVxcblxcdFxcdFxcdGNhbU9ydGhvLnpvb20gPSBjYW1lcmEuem9vbVxcblxcdFxcdH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdGNvbG9yOiBbMC40LCAwLjQsIDAuNCwgMV0sXFxuXFx0XFx0XFx0ZGVwdGg6IDEsXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW3NjaXNzb3IxLCBzY2lzc29yMl0sXFxuXFx0XFx0fSksXFxuXFx0KVxcblxcdGNvbnRleHQuaW5wdXRzLnBvaW50ZXIuZXZlbnRUYXAuYWRkTGlzdGVuZXIoKGV2dCkgPT4ge1xcblxcdFxcdGlmIChldnQueCA8IDApIHtcXG5cXHRcXHRcXHRjYW1PcnRoby5kZWJ1ZygpXFxuXFx0XFx0fSBlbHNlIHtcXG5cXHRcXHRcXHRjYW1QZXJzcC5kZWJ1ZygpXFxuXFx0XFx0fVxcblxcdH0pXFxuXFx0Y29udGV4dC5wYWludCgpXFxuXFx0cmV0dXJuIHtcXG5cXHRcXHRzcGxpdCh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0Y29uc3QgYSA9IHRnZENhbGNDbGFtcCh2YWx1ZSwgMCwgMSlcXG5cXHRcXHRcXHRzY2lzc29yMS54ID0gMFxcblxcdFxcdFxcdHNjaXNzb3IxLndpZHRoID0gYVxcblxcdFxcdFxcdHNjaXNzb3IyLnggPSBhXFxuXFx0XFx0XFx0c2Npc3NvcjIud2lkdGggPSAxIC0gYVxcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKVxcblxcdFxcdH0sXFxuXFx0XFx0em9vbSh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0Y29udGV4dC5jYW1lcmEuem9vbSA9IHZhbHVlXFxuXFx0XFx0XFx0Y2FtT3J0aG8uem9vbSA9IHZhbHVlXFxuXFx0XFx0XFx0Y2FtUGVyc3Auem9vbSA9IHZhbHVlXFxuXFx0XFx0XFx0Y29udGV4dC5wYWludCgpXFxuXFx0XFx0fSxcXG5cXHRcXHRmaXRCb3VuZGluZ0JveCgpIHtcXG5cXHRcXHRcXHRjb25zb2xlLmxvZyhcXFwiZml0Qm91bmRpbmdCb3goKVxcXCIsIGJib3gpXFxuXFx0XFx0XFx0Y2FtT3J0aG8uZml0Qm91bmRpbmdCb3goYmJveClcXG5cXHRcXHRcXHRjYW1QZXJzcC5maXRCb3VuZGluZ0JveChiYm94KVxcblxcdFxcdFxcdGNvbnRleHQucGFpbnQoKVxcblxcdFxcdH0sXFxuXFx0fVxcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxSZXR1cm5UeXBlPHR5cGVvZiBpbml0PiB8IG51bGw+KG51bGwpXFxuXFx0Y29uc3Qgc3J2ID0gcmVmLmN1cnJlbnRcXG5cXHRjb25zdCBbc3BsaXQsIHNldFNwbGl0XSA9IHVzZUZsb2F0KDAuNSwgc3J2Py5zcGxpdClcXG5cXHRjb25zdCBbem9vbSwgc2V0Wm9vbV0gPSBSZWFjdC51c2VTdGF0ZSgxKVxcblxcdGNvbnN0IGhhbmRsZUFwcGx5Wm9vbSA9ICgpID0+IHtcXG5cXHRcXHRzcnY/Lnpvb20oem9vbSlcXG5cXHR9XFxuXFx0Y29uc3QgaGFuZGxlRml0QkJveCA9ICgpID0+IHtcXG5cXHRcXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbY2FtZXJhLmRlbW9AMTUyXSBzcnYgPVxcXCIsIHNydikgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wNi0xNiBhdCAxNDoxNFxcblxcdFxcdHNydj8uZml0Qm91bmRpbmdCb3goKVxcblxcdH1cXG5cXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxkaXY+XFxuXFx0XFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRcXHRvblJlYWR5PXsoc2NlbmU6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XFxuXFx0XFx0XFx0XFx0XFx0cmVmLmN1cnJlbnQgPSBpbml0KHNjZW5lLCBhc3NldHMpXFxuXFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHRcXHRnbGI6IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRzdXphbmU6IFN1emFuZVVSTCxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdFxcdGluZXJ0aWFQYW5uaW5nOiAxMDAwLFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdDxWaWV3U2xpZGVyXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU9e3NwbGl0fVxcblxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRTcGxpdH1cXG5cXHRcXHRcXHRcXHRcXHRtaW49ezB9XFxuXFx0XFx0XFx0XFx0XFx0bWF4PXsxfVxcblxcdFxcdFxcdFxcdFxcdHN0ZXA9ezFlLTJ9XFxuXFx0XFx0XFx0XFx0Lz5cXG5cXHRcXHRcXHRcXHQ8Vmlld1BhbmVsXFxuXFx0XFx0XFx0XFx0XFx0ZnVsbHdpZHRoXFxuXFx0XFx0XFx0XFx0XFx0ZGlzcGxheT1cXFwiZmxleFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYmV0d2VlblxcXCJcXG5cXHRcXHRcXHRcXHRcXHRhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiXFxuXFx0XFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdFxcdDxWaWV3QnV0dG9uXFxuXFx0XFx0XFx0XFx0XFx0XFx0dmFyaWFudD1cXFwidGV4dFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRcXHRjb2xvcj1cXFwic2Vjb25kYXJ5LTVcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0b25DbGljaz17KCkgPT4gc2V0U3BsaXQoMSl9XFxuXFx0XFx0XFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdFxcdFxcdE9ydGhvZ3JhcGhpY1xcblxcdFxcdFxcdFxcdFxcdDwvVmlld0J1dHRvbj5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0J1dHRvblxcblxcdFxcdFxcdFxcdFxcdFxcdHZhcmlhbnQ9XFxcInRleHRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0XFx0Y29sb3I9XFxcInNlY29uZGFyeS01XFxcIlxcblxcdFxcdFxcdFxcdFxcdFxcdG9uQ2xpY2s9eygpID0+IHNldFNwbGl0KDApfVxcblxcdFxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHRcXHRQZXJzcGVjdGl2ZVxcblxcdFxcdFxcdFxcdFxcdDwvVmlld0J1dHRvbj5cXG5cXHRcXHRcXHRcXHQ8L1ZpZXdQYW5lbD5cXG5cXHRcXHRcXHRcXHQ8Vmlld1BhbmVsXFxuXFx0XFx0XFx0XFx0XFx0ZGlzcGxheT1cXFwiZmxleFxcXCJcXG5cXHRcXHRcXHRcXHRcXHRqdXN0aWZ5Q29udGVudD1cXFwic3BhY2UtYmV0d2VlblxcXCJcXG5cXHRcXHRcXHRcXHRcXHRhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiXFxuXFx0XFx0XFx0XFx0XFx0Z2FwPVxcXCJNXFxcIlxcblxcdFxcdFxcdFxcdFxcdGZ1bGx3aWR0aFxcblxcdFxcdFxcdFxcdD5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld1BhbmVsIGRpc3BsYXk9XFxcImZsZXhcXFwiIGFsaWduSXRlbXM9XFxcImNlbnRlclxcXCIgZ2FwPVxcXCJNXFxcIj5cXG5cXHRcXHRcXHRcXHRcXHRcXHQ8Vmlld0lucHV0TnVtYmVyXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0dmFsdWU9e3pvb219XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0b25DaGFuZ2U9e3NldFpvb219XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0b25FbnRlcktleVByZXNzZWQ9e2hhbmRsZUFwcGx5Wm9vbX1cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRmdWxsd2lkdGhcXG5cXHRcXHRcXHRcXHRcXHRcXHQvPlxcblxcdFxcdFxcdFxcdFxcdFxcdDxWaWV3QnV0dG9uIG9uQ2xpY2s9e2hhbmRsZUFwcGx5Wm9vbX0+QXBwbHkgem9vbTwvVmlld0J1dHRvbj5cXG5cXHRcXHRcXHRcXHRcXHQ8L1ZpZXdQYW5lbD5cXG5cXHRcXHRcXHRcXHRcXHQ8Vmlld0J1dHRvbiBvbkNsaWNrPXtoYW5kbGVGaXRCQm94fT5maXRCb3VuZGluZ0JveCgpPC9WaWV3QnV0dG9uPlxcblxcdFxcdFxcdFxcdDwvVmlld1BhbmVsPlxcblxcdFxcdFxcdDwvVmlldz5cXG5cXHRcXHQ8L2Rpdj5cXG5cXHQpXFxufVxcblxcbmZ1bmN0aW9uIGNyZWF0ZUJhY2tncm91bmQoY29udGV4dDogVGdkQ29udGV4dCwgdGV4dDogc3RyaW5nKSB7XFxuXFx0Y29uc3QgVyA9IDIwNDhcXG5cXHRjb25zdCBIID0gMjA0OFxcblxcdGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQoVywgSClcXG5cXHRjdHguZm9udCA9IFxcXCIxMjhweCBib2xkIHNhbnMtc2VyaWZcXFwiXFxuXFx0Y3R4LmZpbGxTdHlsZSA9IG5ldyBUZ2RDb2xvcigwLjQsIDAuNCwgMC40LCAxKS50b1N0cmluZygpXFxuXFx0Y3R4LmZpbGxSZWN0KDAsIDAsIFcsIEgpXFxuXFx0Y3R4LmZpbGxTdHlsZSA9IFxcXCIjMDAwXFxcIlxcblxcdGNvbnN0IG1lYXN1cmUgPSBjdHgubWVhc3VyZVRleHQodGV4dClcXG5cXHRjb25zdCB0ZXh0V2lkdGggPSBtZWFzdXJlLndpZHRoXFxuXFx0Y29uc3QgdGV4dEFzYyA9IG1lYXN1cmUuYWN0dWFsQm91bmRpbmdCb3hBc2NlbnRcXG5cXHRjb25zdCB0ZXh0RHNjID0gbWVhc3VyZS5hY3R1YWxCb3VuZGluZ0JveERlc2NlbnRcXG5cXHRjdHguZmlsbFRleHQodGV4dCwgMCwgSCAtIHRleHREc2MpXFxuXFx0Y3R4LmZpbGxUZXh0KHRleHQsIDAsIHRleHRBc2MpXFxuXFx0Y3R4LmZpbGxUZXh0KHRleHQsIFcgLSB0ZXh0V2lkdGgsIEggLSB0ZXh0RHNjKVxcblxcdGN0eC5maWxsVGV4dCh0ZXh0LCBXIC0gdGV4dFdpZHRoLCB0ZXh0QXNjKVxcblxcdHJldHVybiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoY2FudmFzKVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiIl0sIm5hbWVzIjpbIlRnZEJvdW5kaW5nQm94IiwiVGdkQ2FtZXJhT3J0aG9ncmFwaGljIiwiVGdkQ2FtZXJhUGVyc3BlY3RpdmUiLCJUZ2RDb2xvciIsIlRnZExpZ2h0IiwiVGdkTWF0ZXJpYWxEaWZmdXNlIiwiVGdkUGFpbnRlckJhY2tncm91bmQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyR3JvdXBDYW1lcmEiLCJUZ2RQYWludGVyTG9naWMiLCJUZ2RQYWludGVyTWVzaEdsdGYiLCJUZ2RQYWludGVyU2Npc3NvciIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsInRnZENhbGNDbGFtcCIsInRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlld0J1dHRvbiIsIlZpZXdJbnB1dE51bWJlciIsIlZpZXdQYW5lbCIsIlZpZXdTbGlkZXIiLCJSZWFjdCIsIlN1emFuZVVSTCIsIlZpZXciLCJ1c2VGbG9hdCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwidGV4QmFja2dyb3VuZE9ydGhvIiwiY3JlYXRlQmFja2dyb3VuZCIsInRleEJhY2tncm91bmRQZXJzcCIsImNvbG9yIiwibWF0ZXJpYWwiLCJtZXNoIiwiYmJveCIsImNvbnNvbGUiLCJjYW1PcnRobyIsImNhbVBlcnNwIiwiX2l0ZXIiLCJjYW1lcmEiLCJzY2lzc29yMSIsInNjaXNzb3IyIiwiZXZ0Iiwic3BsaXQiLCJ2YWx1ZSIsImEiLCJ6b29tIiwiZml0Qm91bmRpbmdCb3giLCJEZW1vIiwicmVmIiwic3J2IiwiX3VzZUZsb2F0Iiwic2V0U3BsaXQiLCJfUmVhY3RfdXNlU3RhdGUiLCJzZXRab29tIiwiaGFuZGxlQXBwbHlab29tIiwiaGFuZGxlRml0QkJveCIsIm9uUmVhZHkiLCJzY2VuZSIsIm9uQ2xpY2siLCJ0ZXh0IiwiVyIsIkgiLCJfdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCIsImNhbnZhcyIsImN0eCIsIm1lYXN1cmUiLCJ0ZXh0V2lkdGgiLCJ0ZXh0QXNjIiwidGV4dERzYyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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