"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_material_mask_page_mdx-src_components_demo_CodeViewer_CodeViewer_module-6fc532"], {
57503(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/uv-grid.0665e1a40d7dcc63.webp";

},
95255(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _assets_image_uv_grid_webp__rspack_import_4 = __webpack_require__(57503);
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
    var _fbo2_textureColor0;
    // #begin Initializing WebGL
    context.camera.fitSpaceAtTarget(2, 1.5);
    var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.3,
            0.3,
            0.3,
            1
        ],
        depth: 1
    });
    var material1 = new _tolokoban_tgd__rspack_import_1.TgdMaterialNormalMap();
    var mesh1 = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        material: material1
    });
    mesh1.debug();
    var texture = new _tolokoban_tgd__rspack_import_1.TgdTexture2D(context, {
        load: assets.image.background,
        params: {
            minFilter: "LINEAR",
            magFilter: "LINEAR"
        }
    });
    var fbo1 = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        children: [
            clear,
            new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
                depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
                children: [
                    mesh1
                ]
            })
        ],
        textureColor0: texture,
        viewportMatchingScale: 1 / 4,
        depthBuffer: true
    });
    var size = 2;
    var fbo2 = new _tolokoban_tgd__rspack_import_1.TgdPainterFramebuffer(context, {
        children: [
            new _tolokoban_tgd__rspack_import_1.TgdPainterFilter(context, {
                texture: fbo1.textureColor0,
                filters: [
                    new _tolokoban_tgd__rspack_import_1.TgdFilterBlur({
                        direction: 0,
                        size: size
                    }),
                    new _tolokoban_tgd__rspack_import_1.TgdFilterBlur({
                        direction: 90,
                        size: size
                    })
                ],
                flipY: true
            })
        ],
        textureColor0: texture,
        viewportMatchingScale: 1 / 4
    });
    var mesh2 = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialMask({
            texture: (_fbo2_textureColor0 = fbo2.textureColor0) !== null && _fbo2_textureColor0 !== void 0 ? _fbo2_textureColor0 : texture
        })
    });
    // #end
    var scissor1 = new _tolokoban_tgd__rspack_import_1.TgdPainterScissor(context, {
        children: [
            mesh1
        ],
        x: 0,
        y: 0,
        width: 0.5,
        height: 1
    });
    var scissor2 = new _tolokoban_tgd__rspack_import_1.TgdPainterScissor(context, {
        children: [
            mesh2
        ],
        x: 0.5,
        y: 0,
        width: 0.5,
        height: 1
    });
    context.add(clear, fbo1, fbo2, new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            scissor1,
            scissor2
        ]
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterLogic(function(_time, delta) {
        var angX = delta * 0.12985;
        var angY = delta * 0.24721;
        mesh1.transfo.orbitAroundX(angX);
        mesh1.transfo.orbitAroundY(angY);
        mesh2.transfo.orbitAroundX(angX);
        mesh2.transfo.orbitAroundY(angY);
    }));
    context.play();
    return {
        split: function split(value) {
            var a = (0,_tolokoban_tgd__rspack_import_1.tgdCalcClamp)(value, 0, 1);
            scissor1.x = 0;
            scissor1.width = a;
            scissor2.x = a;
            scissor2.width = 1 - a;
            context.paint();
        }
    };
}
function Demo() {
    var ref = react__rspack_import_3_default().useRef(null);
    var srv = ref.current;
    var _useFloat = _sliced_to_array((0,_utils_hooks_float__rspack_import_6.useFloat)(0.5, srv === null || srv === void 0 ? void 0 : srv.split), 2), split = _useFloat[0], setSplit = _useFloat[1];
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_5["default"], {
            onReady: function onReady(scene, assets) {
                ref.current = init(scene, assets);
            },
            assets: {
                image: {
                    background: _assets_image_uv_grid_webp__rspack_import_4
                }
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewSlider, {
                    value: split,
                    onChange: setSplit,
                    min: 0,
                    max: 1,
                    step: 1e-2
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/_material.demo.tsx",
                    lineNumber: 141,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                    children: "Left view uses normal shading, right view uses Mask technique."
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/_material.demo.tsx",
                    lineNumber: 148,
                    columnNumber: 5
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/_material.demo.tsx",
            lineNumber: 131,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/_material.demo.tsx",
        lineNumber: 130,
        columnNumber: 3
    }, this);
}


},
31334(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _material_demo__rspack_import_2 = __webpack_require__(95255);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tcontext.camera.fitSpaceAtTarget(2, 1.5);\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst material1 = new TgdMaterialNormalMap();\n\tconst mesh1 = new TgdPainterMesh(context, {\n\t\tmaterial: material1,\n\t});\n\tmesh1.debug();\n\tconst texture = new TgdTexture2D(context, {\n\t\tload: assets.image.background,\n\t\tparams: {\n\t\t\tminFilter: \"LINEAR\",\n\t\t\tmagFilter: \"LINEAR\",\n\t\t},\n\t});\n\tconst fbo1 = new TgdPainterFramebuffer(context, {\n\t\tchildren: [\n\t\t\tclear,\n\t\t\tnew TgdPainterState(context, {\n\t\t\t\tdepth: webglPresetDepth.less,\n\t\t\t\tchildren: [mesh1],\n\t\t\t}),\n\t\t],\n\t\ttextureColor0: texture,\n\t\tviewportMatchingScale: 1 / 4,\n\t\tdepthBuffer: true,\n\t});\n\tconst size = 2;\n\tconst fbo2 = new TgdPainterFramebuffer(context, {\n\t\tchildren: [\n\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\ttexture: fbo1.textureColor0,\n\t\t\t\tfilters: [\n\t\t\t\t\tnew TgdFilterBlur({\n\t\t\t\t\t\tdirection: 0,\n\t\t\t\t\t\tsize,\n\t\t\t\t\t}),\n\t\t\t\t\tnew TgdFilterBlur({\n\t\t\t\t\t\tdirection: 90,\n\t\t\t\t\t\tsize,\n\t\t\t\t\t}),\n\t\t\t\t],\n\t\t\t\tflipY: true,\n\t\t\t}),\n\t\t],\n\t\ttextureColor0: texture,\n\t\tviewportMatchingScale: 1 / 4,\n\t});\n\tconst mesh2 = new TgdPainterMesh(context, {\n\t\tmaterial: new TgdMaterialMask({\n\t\t\ttexture: fbo2.textureColor0 ?? texture,\n\t\t}),\n\t});"
};
var FULL = "import {\n\ttgdCalcClamp,\n\ttype TgdContext,\n\tTgdFilterBlur,\n\tTgdMaterialMask,\n\tTgdMaterialNormalMap,\n\tTgdPainterClear,\n\tTgdPainterFilter,\n\tTgdPainterFramebuffer,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterScissor,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport { ViewSlider } from \"@tolokoban/ui\";\nimport React from \"react\";\nimport BackgroungURL from \"@/assets/image/uv-grid.webp\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport { useFloat } from \"@/utils/hooks/float\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.fitSpaceAtTarget(2, 1.5);\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\tdepth: 1,\n\t});\n\tconst material1 = new TgdMaterialNormalMap();\n\tconst mesh1 = new TgdPainterMesh(context, {\n\t\tmaterial: material1,\n\t});\n\tmesh1.debug();\n\tconst texture = new TgdTexture2D(context, {\n\t\tload: assets.image.background,\n\t\tparams: {\n\t\t\tminFilter: \"LINEAR\",\n\t\t\tmagFilter: \"LINEAR\",\n\t\t},\n\t});\n\tconst fbo1 = new TgdPainterFramebuffer(context, {\n\t\tchildren: [\n\t\t\tclear,\n\t\t\tnew TgdPainterState(context, {\n\t\t\t\tdepth: webglPresetDepth.less,\n\t\t\t\tchildren: [mesh1],\n\t\t\t}),\n\t\t],\n\t\ttextureColor0: texture,\n\t\tviewportMatchingScale: 1 / 4,\n\t\tdepthBuffer: true,\n\t});\n\tconst size = 2;\n\tconst fbo2 = new TgdPainterFramebuffer(context, {\n\t\tchildren: [\n\t\t\tnew TgdPainterFilter(context, {\n\t\t\t\ttexture: fbo1.textureColor0,\n\t\t\t\tfilters: [\n\t\t\t\t\tnew TgdFilterBlur({\n\t\t\t\t\t\tdirection: 0,\n\t\t\t\t\t\tsize,\n\t\t\t\t\t}),\n\t\t\t\t\tnew TgdFilterBlur({\n\t\t\t\t\t\tdirection: 90,\n\t\t\t\t\t\tsize,\n\t\t\t\t\t}),\n\t\t\t\t],\n\t\t\t\tflipY: true,\n\t\t\t}),\n\t\t],\n\t\ttextureColor0: texture,\n\t\tviewportMatchingScale: 1 / 4,\n\t});\n\tconst mesh2 = new TgdPainterMesh(context, {\n\t\tmaterial: new TgdMaterialMask({\n\t\t\ttexture: fbo2.textureColor0 ?? texture,\n\t\t}),\n\t});\n\tconst scissor1 = new TgdPainterScissor(context, {\n\t\tchildren: [mesh1],\n\t\tx: 0,\n\t\ty: 0,\n\t\twidth: 0.5,\n\t\theight: 1,\n\t});\n\tconst scissor2 = new TgdPainterScissor(context, {\n\t\tchildren: [mesh2],\n\t\tx: 0.5,\n\t\ty: 0,\n\t\twidth: 0.5,\n\t\theight: 1,\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tfbo1,\n\t\tfbo2,\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [scissor1, scissor2],\n\t\t}),\n\t\tnew TgdPainterLogic((_time, delta) => {\n\t\t\tconst angX = delta * 0.12985;\n\t\t\tconst angY = delta * 0.24721;\n\t\t\tmesh1.transfo.orbitAroundX(angX);\n\t\t\tmesh1.transfo.orbitAroundY(angY);\n\t\t\tmesh2.transfo.orbitAroundX(angX);\n\t\t\tmesh2.transfo.orbitAroundY(angY);\n\t\t}),\n\t);\n\tcontext.play();\n\treturn {\n\t\tsplit(value: number) {\n\t\t\tconst a = tgdCalcClamp(value, 0, 1);\n\t\t\tscissor1.x = 0;\n\t\t\tscissor1.width = a;\n\t\t\tscissor2.x = a;\n\t\t\tscissor2.width = 1 - a;\n\t\t\tcontext.paint();\n\t\t},\n\t};\n}\n\nexport default function Demo() {\n\tconst ref = React.useRef<ReturnType<typeof init> | null>(null);\n\tconst srv = ref.current;\n\tconst [split, setSplit] = useFloat(0.5, srv?.split);\n\treturn (\n\t\t<div>\n\t\t\t<View\n\t\t\t\tonReady={(scene: TgdContext, assets: Assets) => {\n\t\t\t\t\tref.current = init(scene, assets);\n\t\t\t\t}}\n\t\t\t\tassets={{\n\t\t\t\t\timage: {\n\t\t\t\t\t\tbackground: BackgroungURL,\n\t\t\t\t\t},\n\t\t\t\t}}\n\t\t\t>\n\t\t\t\t<ViewSlider\n\t\t\t\t\tvalue={split}\n\t\t\t\t\tonChange={setSplit}\n\t\t\t\t\tmin={0}\n\t\t\t\t\tmax={1}\n\t\t\t\t\tstep={1e-2}\n\t\t\t\t/>\n\t\t\t\t<p>Left view uses normal shading, right view uses Mask technique.</p>\n\t\t\t</View>\n\t\t</div>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/_material/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
12419(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _material__rspack_import_1 = __webpack_require__(31334);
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
        hr: "hr",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Mask material"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx",
                    lineNumber: 9,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mask/page.mdx"
    }, this) : _createMdxContent(props);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9tYXNrX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZS02ZmM1MzIuYTk2MTYwYmVkNTZhZWJmMS5qcyIsInNvdXJjZXMiOlsiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hdGVyaWFsL21hc2svX21hdGVyaWFsL19tYXRlcmlhbC5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9tYXNrL19tYXRlcmlhbC9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWF0ZXJpYWwvbWFzay9wYWdlLm1keCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1xuXHR0Z2RDYWxjQ2xhbXAsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRmlsdGVyQmx1cixcblx0VGdkTWF0ZXJpYWxNYXNrLFxuXHRUZ2RNYXRlcmlhbE5vcm1hbE1hcCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyRmlsdGVyLFxuXHRUZ2RQYWludGVyRnJhbWVidWZmZXIsXG5cdFRnZFBhaW50ZXJMb2dpYyxcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJTY2lzc29yLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmUyRCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgeyBWaWV3U2xpZGVyIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIjtcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCBCYWNrZ3JvdW5nVVJMIGZyb20gXCJAL2Fzc2V0cy9pbWFnZS91di1ncmlkLndlYnBcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuaW1wb3J0IHsgdXNlRmxvYXQgfSBmcm9tIFwiQC91dGlscy9ob29rcy9mbG9hdFwiO1xuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdC8vICNiZWdpbiBJbml0aWFsaXppbmcgV2ViR0xcblx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLCAxLjUpO1xuXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0sXG5cdFx0ZGVwdGg6IDEsXG5cdH0pO1xuXHRjb25zdCBtYXRlcmlhbDEgPSBuZXcgVGdkTWF0ZXJpYWxOb3JtYWxNYXAoKTtcblx0Y29uc3QgbWVzaDEgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xuXHRcdG1hdGVyaWFsOiBtYXRlcmlhbDEsXG5cdH0pO1xuXHRtZXNoMS5kZWJ1ZygpO1xuXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0bG9hZDogYXNzZXRzLmltYWdlLmJhY2tncm91bmQsXG5cdFx0cGFyYW1zOiB7XG5cdFx0XHRtaW5GaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0XHRtYWdGaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0fSxcblx0fSk7XG5cdGNvbnN0IGZibzEgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcblx0XHRjaGlsZHJlbjogW1xuXHRcdFx0Y2xlYXIsXG5cdFx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdFx0Y2hpbGRyZW46IFttZXNoMV0sXG5cdFx0XHR9KSxcblx0XHRdLFxuXHRcdHRleHR1cmVDb2xvcjA6IHRleHR1cmUsXG5cdFx0dmlld3BvcnRNYXRjaGluZ1NjYWxlOiAxIC8gNCxcblx0XHRkZXB0aEJ1ZmZlcjogdHJ1ZSxcblx0fSk7XG5cdGNvbnN0IHNpemUgPSAyO1xuXHRjb25zdCBmYm8yID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XG5cdFx0Y2hpbGRyZW46IFtcblx0XHRcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcblx0XHRcdFx0dGV4dHVyZTogZmJvMS50ZXh0dXJlQ29sb3IwLFxuXHRcdFx0XHRmaWx0ZXJzOiBbXG5cdFx0XHRcdFx0bmV3IFRnZEZpbHRlckJsdXIoe1xuXHRcdFx0XHRcdFx0ZGlyZWN0aW9uOiAwLFxuXHRcdFx0XHRcdFx0c2l6ZSxcblx0XHRcdFx0XHR9KSxcblx0XHRcdFx0XHRuZXcgVGdkRmlsdGVyQmx1cih7XG5cdFx0XHRcdFx0XHRkaXJlY3Rpb246IDkwLFxuXHRcdFx0XHRcdFx0c2l6ZSxcblx0XHRcdFx0XHR9KSxcblx0XHRcdFx0XSxcblx0XHRcdFx0ZmxpcFk6IHRydWUsXG5cdFx0XHR9KSxcblx0XHRdLFxuXHRcdHRleHR1cmVDb2xvcjA6IHRleHR1cmUsXG5cdFx0dmlld3BvcnRNYXRjaGluZ1NjYWxlOiAxIC8gNCxcblx0fSk7XG5cdGNvbnN0IG1lc2gyID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsTWFzayh7XG5cdFx0XHR0ZXh0dXJlOiBmYm8yLnRleHR1cmVDb2xvcjAgPz8gdGV4dHVyZSxcblx0XHR9KSxcblx0fSk7XG5cdC8vICNlbmRcblx0Y29uc3Qgc2Npc3NvcjEgPSBuZXcgVGdkUGFpbnRlclNjaXNzb3IoY29udGV4dCwge1xuXHRcdGNoaWxkcmVuOiBbbWVzaDFdLFxuXHRcdHg6IDAsXG5cdFx0eTogMCxcblx0XHR3aWR0aDogMC41LFxuXHRcdGhlaWdodDogMSxcblx0fSk7XG5cdGNvbnN0IHNjaXNzb3IyID0gbmV3IFRnZFBhaW50ZXJTY2lzc29yKGNvbnRleHQsIHtcblx0XHRjaGlsZHJlbjogW21lc2gyXSxcblx0XHR4OiAwLjUsXG5cdFx0eTogMCxcblx0XHR3aWR0aDogMC41LFxuXHRcdGhlaWdodDogMSxcblx0fSk7XG5cdGNvbnRleHQuYWRkKFxuXHRcdGNsZWFyLFxuXHRcdGZibzEsXG5cdFx0ZmJvMixcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRjaGlsZHJlbjogW3NjaXNzb3IxLCBzY2lzc29yMl0sXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJMb2dpYygoX3RpbWUsIGRlbHRhKSA9PiB7XG5cdFx0XHRjb25zdCBhbmdYID0gZGVsdGEgKiAwLjEyOTg1O1xuXHRcdFx0Y29uc3QgYW5nWSA9IGRlbHRhICogMC4yNDcyMTtcblx0XHRcdG1lc2gxLnRyYW5zZm8ub3JiaXRBcm91bmRYKGFuZ1gpO1xuXHRcdFx0bWVzaDEudHJhbnNmby5vcmJpdEFyb3VuZFkoYW5nWSk7XG5cdFx0XHRtZXNoMi50cmFuc2ZvLm9yYml0QXJvdW5kWChhbmdYKTtcblx0XHRcdG1lc2gyLnRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ1kpO1xuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBsYXkoKTtcblx0cmV0dXJuIHtcblx0XHRzcGxpdCh2YWx1ZTogbnVtYmVyKSB7XG5cdFx0XHRjb25zdCBhID0gdGdkQ2FsY0NsYW1wKHZhbHVlLCAwLCAxKTtcblx0XHRcdHNjaXNzb3IxLnggPSAwO1xuXHRcdFx0c2Npc3NvcjEud2lkdGggPSBhO1xuXHRcdFx0c2Npc3NvcjIueCA9IGE7XG5cdFx0XHRzY2lzc29yMi53aWR0aCA9IDEgLSBhO1xuXHRcdFx0Y29udGV4dC5wYWludCgpO1xuXHRcdH0sXG5cdH07XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxSZXR1cm5UeXBlPHR5cGVvZiBpbml0PiB8IG51bGw+KG51bGwpO1xuXHRjb25zdCBzcnYgPSByZWYuY3VycmVudDtcblx0Y29uc3QgW3NwbGl0LCBzZXRTcGxpdF0gPSB1c2VGbG9hdCgwLjUsIHNydj8uc3BsaXQpO1xuXHRyZXR1cm4gKFxuXHRcdDxkaXY+XG5cdFx0XHQ8Vmlld1xuXHRcdFx0XHRvblJlYWR5PXsoc2NlbmU6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSA9PiB7XG5cdFx0XHRcdFx0cmVmLmN1cnJlbnQgPSBpbml0KHNjZW5lLCBhc3NldHMpO1xuXHRcdFx0XHR9fVxuXHRcdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0XHRpbWFnZToge1xuXHRcdFx0XHRcdFx0YmFja2dyb3VuZDogQmFja2dyb3VuZ1VSTCxcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHR9fVxuXHRcdFx0PlxuXHRcdFx0XHQ8Vmlld1NsaWRlclxuXHRcdFx0XHRcdHZhbHVlPXtzcGxpdH1cblx0XHRcdFx0XHRvbkNoYW5nZT17c2V0U3BsaXR9XG5cdFx0XHRcdFx0bWluPXswfVxuXHRcdFx0XHRcdG1heD17MX1cblx0XHRcdFx0XHRzdGVwPXsxZS0yfVxuXHRcdFx0XHQvPlxuXHRcdFx0XHQ8cD5MZWZ0IHZpZXcgdXNlcyBub3JtYWwgc2hhZGluZywgcmlnaHQgdmlldyB1c2VzIE1hc2sgdGVjaG5pcXVlLjwvcD5cblx0XHRcdDwvVmlldz5cblx0XHQ8L2Rpdj5cblx0KTtcbn1cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL19tYXRlcmlhbC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMiwgMS41KTtcXG5cXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdGNvbG9yOiBbMC4zLCAwLjMsIDAuMywgMV0sXFxuXFx0XFx0ZGVwdGg6IDEsXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWF0ZXJpYWwxID0gbmV3IFRnZE1hdGVyaWFsTm9ybWFsTWFwKCk7XFxuXFx0Y29uc3QgbWVzaDEgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdG1hdGVyaWFsOiBtYXRlcmlhbDEsXFxuXFx0fSk7XFxuXFx0bWVzaDEuZGVidWcoKTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0bG9hZDogYXNzZXRzLmltYWdlLmJhY2tncm91bmQsXFxuXFx0XFx0cGFyYW1zOiB7XFxuXFx0XFx0XFx0bWluRmlsdGVyOiBcXFwiTElORUFSXFxcIixcXG5cXHRcXHRcXHRtYWdGaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3QgZmJvMSA9IG5ldyBUZ2RQYWludGVyRnJhbWVidWZmZXIoY29udGV4dCwge1xcblxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0Y2xlYXIsXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRcXHRjaGlsZHJlbjogW21lc2gxXSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHRdLFxcblxcdFxcdHRleHR1cmVDb2xvcjA6IHRleHR1cmUsXFxuXFx0XFx0dmlld3BvcnRNYXRjaGluZ1NjYWxlOiAxIC8gNCxcXG5cXHRcXHRkZXB0aEJ1ZmZlcjogdHJ1ZSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzaXplID0gMjtcXG5cXHRjb25zdCBmYm8yID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlckZpbHRlcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0dGV4dHVyZTogZmJvMS50ZXh0dXJlQ29sb3IwLFxcblxcdFxcdFxcdFxcdGZpbHRlcnM6IFtcXG5cXHRcXHRcXHRcXHRcXHRuZXcgVGdkRmlsdGVyQmx1cih7XFxuXFx0XFx0XFx0XFx0XFx0XFx0ZGlyZWN0aW9uOiAwLFxcblxcdFxcdFxcdFxcdFxcdFxcdHNpemUsXFxuXFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0XFx0bmV3IFRnZEZpbHRlckJsdXIoe1xcblxcdFxcdFxcdFxcdFxcdFxcdGRpcmVjdGlvbjogOTAsXFxuXFx0XFx0XFx0XFx0XFx0XFx0c2l6ZSxcXG5cXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRdLFxcblxcdFxcdFxcdFxcdGZsaXBZOiB0cnVlLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdF0sXFxuXFx0XFx0dGV4dHVyZUNvbG9yMDogdGV4dHVyZSxcXG5cXHRcXHR2aWV3cG9ydE1hdGNoaW5nU2NhbGU6IDEgLyA0LFxcblxcdH0pO1xcblxcdGNvbnN0IG1lc2gyID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsTWFzayh7XFxuXFx0XFx0XFx0dGV4dHVyZTogZmJvMi50ZXh0dXJlQ29sb3IwID8/IHRleHR1cmUsXFxuXFx0XFx0fSksXFxuXFx0fSk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHRnZENhbGNDbGFtcCxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkRmlsdGVyQmx1cixcXG5cXHRUZ2RNYXRlcmlhbE1hc2ssXFxuXFx0VGdkTWF0ZXJpYWxOb3JtYWxNYXAsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJGaWx0ZXIsXFxuXFx0VGdkUGFpbnRlckZyYW1lYnVmZmVyLFxcblxcdFRnZFBhaW50ZXJMb2dpYyxcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU2Npc3NvcixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IHsgVmlld1NsaWRlciB9IGZyb20gXFxcIkB0b2xva29iYW4vdWlcXFwiO1xcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCI7XFxuaW1wb3J0IEJhY2tncm91bmdVUkwgZnJvbSBcXFwiQC9hc3NldHMvaW1hZ2UvdXYtZ3JpZC53ZWJwXFxcIjtcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuaW1wb3J0IHsgdXNlRmxvYXQgfSBmcm9tIFxcXCJAL3V0aWxzL2hvb2tzL2Zsb2F0XFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLCAxLjUpO1xcblxcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0Y29sb3I6IFswLjMsIDAuMywgMC4zLCAxXSxcXG5cXHRcXHRkZXB0aDogMSxcXG5cXHR9KTtcXG5cXHRjb25zdCBtYXRlcmlhbDEgPSBuZXcgVGdkTWF0ZXJpYWxOb3JtYWxNYXAoKTtcXG5cXHRjb25zdCBtZXNoMSA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0bWF0ZXJpYWw6IG1hdGVyaWFsMSxcXG5cXHR9KTtcXG5cXHRtZXNoMS5kZWJ1ZygpO1xcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRsb2FkOiBhc3NldHMuaW1hZ2UuYmFja2dyb3VuZCxcXG5cXHRcXHRwYXJhbXM6IHtcXG5cXHRcXHRcXHRtaW5GaWx0ZXI6IFxcXCJMSU5FQVJcXFwiLFxcblxcdFxcdFxcdG1hZ0ZpbHRlcjogXFxcIkxJTkVBUlxcXCIsXFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCBmYm8xID0gbmV3IFRnZFBhaW50ZXJGcmFtZWJ1ZmZlcihjb250ZXh0LCB7XFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRjbGVhcixcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdFxcdGNoaWxkcmVuOiBbbWVzaDFdLFxcblxcdFxcdFxcdH0pLFxcblxcdFxcdF0sXFxuXFx0XFx0dGV4dHVyZUNvbG9yMDogdGV4dHVyZSxcXG5cXHRcXHR2aWV3cG9ydE1hdGNoaW5nU2NhbGU6IDEgLyA0LFxcblxcdFxcdGRlcHRoQnVmZmVyOiB0cnVlLFxcblxcdH0pO1xcblxcdGNvbnN0IHNpemUgPSAyO1xcblxcdGNvbnN0IGZibzIgPSBuZXcgVGdkUGFpbnRlckZyYW1lYnVmZmVyKGNvbnRleHQsIHtcXG5cXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdG5ldyBUZ2RQYWludGVyRmlsdGVyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHR0ZXh0dXJlOiBmYm8xLnRleHR1cmVDb2xvcjAsXFxuXFx0XFx0XFx0XFx0ZmlsdGVyczogW1xcblxcdFxcdFxcdFxcdFxcdG5ldyBUZ2RGaWx0ZXJCbHVyKHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRkaXJlY3Rpb246IDAsXFxuXFx0XFx0XFx0XFx0XFx0XFx0c2l6ZSxcXG5cXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRcXHRuZXcgVGdkRmlsdGVyQmx1cih7XFxuXFx0XFx0XFx0XFx0XFx0XFx0ZGlyZWN0aW9uOiA5MCxcXG5cXHRcXHRcXHRcXHRcXHRcXHRzaXplLFxcblxcdFxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0XFx0ZmxpcFk6IHRydWUsXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0XSxcXG5cXHRcXHR0ZXh0dXJlQ29sb3IwOiB0ZXh0dXJlLFxcblxcdFxcdHZpZXdwb3J0TWF0Y2hpbmdTY2FsZTogMSAvIDQsXFxuXFx0fSk7XFxuXFx0Y29uc3QgbWVzaDIgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxNYXNrKHtcXG5cXHRcXHRcXHR0ZXh0dXJlOiBmYm8yLnRleHR1cmVDb2xvcjAgPz8gdGV4dHVyZSxcXG5cXHRcXHR9KSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzY2lzc29yMSA9IG5ldyBUZ2RQYWludGVyU2Npc3Nvcihjb250ZXh0LCB7XFxuXFx0XFx0Y2hpbGRyZW46IFttZXNoMV0sXFxuXFx0XFx0eDogMCxcXG5cXHRcXHR5OiAwLFxcblxcdFxcdHdpZHRoOiAwLjUsXFxuXFx0XFx0aGVpZ2h0OiAxLFxcblxcdH0pO1xcblxcdGNvbnN0IHNjaXNzb3IyID0gbmV3IFRnZFBhaW50ZXJTY2lzc29yKGNvbnRleHQsIHtcXG5cXHRcXHRjaGlsZHJlbjogW21lc2gyXSxcXG5cXHRcXHR4OiAwLjUsXFxuXFx0XFx0eTogMCxcXG5cXHRcXHR3aWR0aDogMC41LFxcblxcdFxcdGhlaWdodDogMSxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRjbGVhcixcXG5cXHRcXHRmYm8xLFxcblxcdFxcdGZibzIsXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW3NjaXNzb3IxLCBzY2lzc29yMl0sXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJMb2dpYygoX3RpbWUsIGRlbHRhKSA9PiB7XFxuXFx0XFx0XFx0Y29uc3QgYW5nWCA9IGRlbHRhICogMC4xMjk4NTtcXG5cXHRcXHRcXHRjb25zdCBhbmdZID0gZGVsdGEgKiAwLjI0NzIxO1xcblxcdFxcdFxcdG1lc2gxLnRyYW5zZm8ub3JiaXRBcm91bmRYKGFuZ1gpO1xcblxcdFxcdFxcdG1lc2gxLnRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ1kpO1xcblxcdFxcdFxcdG1lc2gyLnRyYW5zZm8ub3JiaXRBcm91bmRYKGFuZ1gpO1xcblxcdFxcdFxcdG1lc2gyLnRyYW5zZm8ub3JiaXRBcm91bmRZKGFuZ1kpO1xcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wbGF5KCk7XFxuXFx0cmV0dXJuIHtcXG5cXHRcXHRzcGxpdCh2YWx1ZTogbnVtYmVyKSB7XFxuXFx0XFx0XFx0Y29uc3QgYSA9IHRnZENhbGNDbGFtcCh2YWx1ZSwgMCwgMSk7XFxuXFx0XFx0XFx0c2Npc3NvcjEueCA9IDA7XFxuXFx0XFx0XFx0c2Npc3NvcjEud2lkdGggPSBhO1xcblxcdFxcdFxcdHNjaXNzb3IyLnggPSBhO1xcblxcdFxcdFxcdHNjaXNzb3IyLndpZHRoID0gMSAtIGE7XFxuXFx0XFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdFxcdH0sXFxuXFx0fTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8UmV0dXJuVHlwZTx0eXBlb2YgaW5pdD4gfCBudWxsPihudWxsKTtcXG5cXHRjb25zdCBzcnYgPSByZWYuY3VycmVudDtcXG5cXHRjb25zdCBbc3BsaXQsIHNldFNwbGl0XSA9IHVzZUZsb2F0KDAuNSwgc3J2Py5zcGxpdCk7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8ZGl2PlxcblxcdFxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0XFx0b25SZWFkeT17KHNjZW5lOiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykgPT4ge1xcblxcdFxcdFxcdFxcdFxcdHJlZi5jdXJyZW50ID0gaW5pdChzY2VuZSwgYXNzZXRzKTtcXG5cXHRcXHRcXHRcXHR9fVxcblxcdFxcdFxcdFxcdGFzc2V0cz17e1xcblxcdFxcdFxcdFxcdFxcdGltYWdlOiB7XFxuXFx0XFx0XFx0XFx0XFx0XFx0YmFja2dyb3VuZDogQmFja2dyb3VuZ1VSTCxcXG5cXHRcXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdDxWaWV3U2xpZGVyXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU9e3NwbGl0fVxcblxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXtzZXRTcGxpdH1cXG5cXHRcXHRcXHRcXHRcXHRtaW49ezB9XFxuXFx0XFx0XFx0XFx0XFx0bWF4PXsxfVxcblxcdFxcdFxcdFxcdFxcdHN0ZXA9ezFlLTJ9XFxuXFx0XFx0XFx0XFx0Lz5cXG5cXHRcXHRcXHRcXHQ8cD5MZWZ0IHZpZXcgdXNlcyBub3JtYWwgc2hhZGluZywgcmlnaHQgdmlldyB1c2VzIE1hc2sgdGVjaG5pcXVlLjwvcD5cXG5cXHRcXHRcXHQ8L1ZpZXc+XFxuXFx0XFx0PC9kaXY+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsIiJdLCJuYW1lcyI6WyJ0Z2RDYWxjQ2xhbXAiLCJUZ2RGaWx0ZXJCbHVyIiwiVGdkTWF0ZXJpYWxNYXNrIiwiVGdkTWF0ZXJpYWxOb3JtYWxNYXAiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyRmlsdGVyIiwiVGdkUGFpbnRlckZyYW1lYnVmZmVyIiwiVGdkUGFpbnRlckxvZ2ljIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU2Npc3NvciIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmUyRCIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3U2xpZGVyIiwiUmVhY3QiLCJCYWNrZ3JvdW5nVVJMIiwiVmlldyIsInVzZUZsb2F0IiwiaW5pdCIsImNvbnRleHQiLCJhc3NldHMiLCJfZmJvMl90ZXh0dXJlQ29sb3IwIiwiY2xlYXIiLCJtYXRlcmlhbDEiLCJtZXNoMSIsInRleHR1cmUiLCJmYm8xIiwic2l6ZSIsImZibzIiLCJtZXNoMiIsInNjaXNzb3IxIiwic2Npc3NvcjIiLCJfdGltZSIsImRlbHRhIiwiYW5nWCIsImFuZ1kiLCJzcGxpdCIsInZhbHVlIiwiYSIsIkRlbW8iLCJyZWYiLCJzcnYiLCJfdXNlRmxvYXQiLCJzZXRTcGxpdCIsIm9uUmVhZHkiLCJzY2VuZSIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBZXdCO0FBQ21CO0FBQ2pCO0FBQzhCO0FBQ0U7QUFDWDtBQUUvQyxTQUFTa0IsS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztRQXNEckNDO0lBckRYLDRCQUE0QjtJQUM1QkYsUUFBUSxNQUFNLENBQUMsZ0JBQWdCLENBQUMsR0FBRztJQUNuQyxJQUFNRyxRQUFRLElBQUlsQiwrQ0FBZUEsQ0FBQ2UsU0FBUztRQUMxQyxPQUFPO1lBQUM7WUFBSztZQUFLO1lBQUs7U0FBRTtRQUN6QixPQUFPO0lBQ1I7SUFDQSxJQUFNSSxZQUFZLElBQUlwQixvREFBb0JBO0lBQzFDLElBQU1xQixRQUFRLElBQUloQiw4Q0FBY0EsQ0FBQ1csU0FBUztRQUN6QyxVQUFVSTtJQUNYO0lBQ0FDLE1BQU0sS0FBSztJQUNYLElBQU1DLFVBQVUsSUFBSWQsNENBQVlBLENBQUNRLFNBQVM7UUFDekMsTUFBTUMsT0FBTyxLQUFLLENBQUMsVUFBVTtRQUM3QixRQUFRO1lBQ1AsV0FBVztZQUNYLFdBQVc7UUFDWjtJQUNEO0lBQ0EsSUFBTU0sT0FBTyxJQUFJcEIscURBQXFCQSxDQUFDYSxTQUFTO1FBQy9DLFVBQVU7WUFDVEc7WUFDQSxJQUFJWiwrQ0FBZUEsQ0FBQ1MsU0FBUztnQkFDNUIsT0FBT1AscURBQXFCO2dCQUM1QixVQUFVO29CQUFDWTtpQkFBTTtZQUNsQjtTQUNBO1FBQ0QsZUFBZUM7UUFDZix1QkFBdUIsSUFBSTtRQUMzQixhQUFhO0lBQ2Q7SUFDQSxJQUFNRSxPQUFPO0lBQ2IsSUFBTUMsT0FBTyxJQUFJdEIscURBQXFCQSxDQUFDYSxTQUFTO1FBQy9DLFVBQVU7WUFDVCxJQUFJZCxnREFBZ0JBLENBQUNjLFNBQVM7Z0JBQzdCLFNBQVNPLEtBQUssYUFBYTtnQkFDM0IsU0FBUztvQkFDUixJQUFJekIsNkNBQWFBLENBQUM7d0JBQ2pCLFdBQVc7d0JBQ1gwQixNQUFBQTtvQkFDRDtvQkFDQSxJQUFJMUIsNkNBQWFBLENBQUM7d0JBQ2pCLFdBQVc7d0JBQ1gwQixNQUFBQTtvQkFDRDtpQkFDQTtnQkFDRCxPQUFPO1lBQ1I7U0FDQTtRQUNELGVBQWVGO1FBQ2YsdUJBQXVCLElBQUk7SUFDNUI7SUFDQSxJQUFNSSxRQUFRLElBQUlyQiw4Q0FBY0EsQ0FBQ1csU0FBUztRQUN6QyxVQUFVLElBQUlqQiwrQ0FBZUEsQ0FBQztZQUM3QixPQUFPLEdBQUVtQixzQkFBQUEsS0FBSyxhQUFhLGNBQWxCQSxpQ0FBQUEsc0JBQXNCSTtRQUNoQztJQUNEO0lBQ0EsT0FBTztJQUNQLElBQU1LLFdBQVcsSUFBSXJCLGlEQUFpQkEsQ0FBQ1UsU0FBUztRQUMvQyxVQUFVO1lBQUNLO1NBQU07UUFDakIsR0FBRztRQUNILEdBQUc7UUFDSCxPQUFPO1FBQ1AsUUFBUTtJQUNUO0lBQ0EsSUFBTU8sV0FBVyxJQUFJdEIsaURBQWlCQSxDQUFDVSxTQUFTO1FBQy9DLFVBQVU7WUFBQ1U7U0FBTTtRQUNqQixHQUFHO1FBQ0gsR0FBRztRQUNILE9BQU87UUFDUCxRQUFRO0lBQ1Q7SUFDQVYsUUFBUSxHQUFHLENBQ1ZHLE9BQ0FJLE1BQ0FFLE1BQ0EsSUFBSWxCLCtDQUFlQSxDQUFDUyxTQUFTO1FBQzVCLE9BQU9QLHFEQUFxQjtRQUM1QixVQUFVO1lBQUNrQjtZQUFVQztTQUFTO0lBQy9CLElBQ0EsSUFBSXhCLCtDQUFlQSxDQUFDLFNBQUN5QixPQUFPQztRQUMzQixJQUFNQyxPQUFPRCxRQUFRO1FBQ3JCLElBQU1FLE9BQU9GLFFBQVE7UUFDckJULE1BQU0sT0FBTyxDQUFDLFlBQVksQ0FBQ1U7UUFDM0JWLE1BQU0sT0FBTyxDQUFDLFlBQVksQ0FBQ1c7UUFDM0JOLE1BQU0sT0FBTyxDQUFDLFlBQVksQ0FBQ0s7UUFDM0JMLE1BQU0sT0FBTyxDQUFDLFlBQVksQ0FBQ007SUFDNUI7SUFFRGhCLFFBQVEsSUFBSTtJQUNaLE9BQU87UUFDTmlCLE9BQUFBLFNBQUFBLE1BQU1DLEtBQWE7WUFDbEIsSUFBTUMsSUFBSXRDLGdEQUFZQSxDQUFDcUMsT0FBTyxHQUFHO1lBQ2pDUCxTQUFTLENBQUMsR0FBRztZQUNiQSxTQUFTLEtBQUssR0FBR1E7WUFDakJQLFNBQVMsQ0FBQyxHQUFHTztZQUNiUCxTQUFTLEtBQUssR0FBRyxJQUFJTztZQUNyQm5CLFFBQVEsS0FBSztRQUNkO0lBQ0Q7QUFDRDtBQUVlLFNBQVNvQjtJQUN2QixJQUFNQyxNQUFNMUIsdUNBQVksQ0FBaUM7SUFDekQsSUFBTTJCLE1BQU1ELElBQUksT0FBTztJQUN2QixJQUEwQkUsNkJBQUFBLGdEQUFRQSxDQUFDLEtBQUtELGdCQUFBQSwwQkFBQUEsSUFBSyxLQUFLLE9BQTNDTCxRQUFtQk0sY0FBWkMsV0FBWUQ7SUFDMUIscUJBQ0Msa0RBQUM7a0JBQ0EsZ0VBQUMxQixnREFBSUE7WUFDSjRCLFNBQVMsU0FBVEEsUUFBVUMsT0FBbUJ6QjtnQkFDNUJvQixJQUFJLE9BQU8sR0FBR3RCLEtBQUsyQixPQUFPekI7WUFDM0I7WUFDQSxRQUFRO2dCQUNQLE9BQU87b0JBQ04sWUFBWUwsMkNBQWFBO2dCQUMxQjtZQUNEOzs4QkFFQSxrREFBQ0YseUNBQVVBO29CQUNWLE9BQU91QjtvQkFDUCxVQUFVTztvQkFDVixLQUFLO29CQUNMLEtBQUs7b0JBQ0wsTUFBTTs7Ozs7OzhCQUVQLGtEQUFDOzhCQUFFOzs7Ozs7Ozs7Ozs7Ozs7OztBQUlQOzs7Ozs7Ozs7Ozs7O0FDdkpBOztDQUVDLEdBQ2dEO0FBQ2Q7QUFFbkMsSUFBTUksUUFBUTtJQUFDLHNCQUFxQjtBQUFtNEM7QUFDdjZDLElBQU1DLE9BQU87QUFFRSxTQUFTQztJQUNwQixxQkFBTzs7MEJBQ0gsa0RBQUM7Z0JBQUksV0FBVTswQkFBWSxnRUFBQ1YsMENBQUlBOzs7Ozs7Ozs7OzBCQUNoQyxrREFBQ08scURBQVFBO2dCQUFDLE9BQU9DO2dCQUFPLE1BQU1DOzs7Ozs7OztBQUV0Qzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDZGlCOzs7Ozs7Ozs7OzswQkFFZjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4QkFNRCJ9