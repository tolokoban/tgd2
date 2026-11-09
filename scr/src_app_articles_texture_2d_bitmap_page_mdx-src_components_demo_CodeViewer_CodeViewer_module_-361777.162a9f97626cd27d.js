"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_texture_2d_bitmap_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_-361777"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
50139(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _texture2d_from_bitmap_demo__rspack_import_2 = __webpack_require__(85060);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\tconst canvas = makeCanvas();\n\tconst texture = new TgdTexture2D(context, {\n\t\tstorage: { flipY: true },\n\t}).loadBitmap(canvas);\n\trefUpdate.current = (params: WebglTextureParameters) => {\n\t\ttexture.setParams(params);\n\t\tcontext.paint();\n\t};\n\tconst painter = new Painter(context, texture);\n\tcontext.add(painter);\n\tcontext.paint();"
};
var FULL = "import View from \"@/components/demo/Tgd\";\nimport {\n\ttype TgdContext,\n\tTgdTexture2D,\n\ttype WebglTextureParameters,\n\ttgdCanvasCreateWithContext2D,\n} from \"@tolokoban/tgd\";\nimport { ViewOptions, ViewPanel } from \"@tolokoban/ui\";\nimport React from \"react\";\nimport { Painter } from \"./painter\";\n\nfunction init(\n\tcontext: TgdContext,\n\trefUpdate: { current: ((params: WebglTextureParameters) => void) | null },\n) {\n\tconst canvas = makeCanvas();\n\tconst texture = new TgdTexture2D(context, {\n\t\tstorage: { flipY: true },\n\t}).loadBitmap(canvas);\n\trefUpdate.current = (params: WebglTextureParameters) => {\n\t\ttexture.setParams(params);\n\t\tcontext.paint();\n\t};\n\tconst painter = new Painter(context, texture);\n\tcontext.add(painter);\n\tcontext.paint();\n}\n\nexport default function Demo() {\n\tconst refUpdate = React.useRef<\n\t\t((params: WebglTextureParameters) => void) | null\n\t>(null);\n\tconst update = (params: WebglTextureParameters) => {\n\t\tconst f = refUpdate.current;\n\t\tif (!f) return;\n\n\t\tf(params);\n\t};\n\tconst [wrapS, setWrapS] =\n\t\tReact.useState<WebglTextureParameters[\"wrapS\"]>(\"REPEAT\");\n\tconst [wrapT, setWrapT] =\n\t\tReact.useState<WebglTextureParameters[\"wrapS\"]>(\"REPEAT\");\n\treturn (\n\t\t<View onReady={(context: TgdContext) => init(context, refUpdate)}>\n\t\t\t<ViewPanel\n\t\t\t\tdisplay=\"flex\"\n\t\t\t\tjustifyContent=\"space-around\"\n\t\t\t\talignItems=\"center\"\n\t\t\t\tflexWrap=\"wrap\"\n\t\t\t>\n\t\t\t\t<ViewOptions\n\t\t\t\t\tlabel=\"Wrap S\"\n\t\t\t\t\tvalue={wrapS}\n\t\t\t\t\tonChange={(wrapS) => {\n\t\t\t\t\t\tsetWrapS(wrapS);\n\t\t\t\t\t\tupdate({ wrapS });\n\t\t\t\t\t}}\n\t\t\t\t>\n\t\t\t\t\t<div key=\"REPEAT\">REPEAT</div>\n\t\t\t\t\t<div key=\"CLAMP_TO_EDGE\">CLAMP_TO_EDGE</div>\n\t\t\t\t\t<div key=\"MIRRORED_REPEAT\">MIRRORED_REPEAT</div>\n\t\t\t\t</ViewOptions>\n\t\t\t\t<ViewOptions\n\t\t\t\t\tlabel=\"Wrap T\"\n\t\t\t\t\tvalue={wrapT}\n\t\t\t\t\tonChange={(wrapT) => {\n\t\t\t\t\t\tsetWrapT(wrapT);\n\t\t\t\t\t\tupdate({ wrapT });\n\t\t\t\t\t}}\n\t\t\t\t>\n\t\t\t\t\t<div key=\"REPEAT\">REPEAT</div>\n\t\t\t\t\t<div key=\"CLAMP_TO_EDGE\">CLAMP_TO_EDGE</div>\n\t\t\t\t\t<div key=\"MIRRORED_REPEAT\">MIRRORED_REPEAT</div>\n\t\t\t\t</ViewOptions>\n\t\t\t</ViewPanel>\n\t\t</View>\n\t);\n}\n\nfunction makeCanvas() {\n\tconst w = 256;\n\tconst h = 256;\n\tconst { canvas, ctx } = tgdCanvasCreateWithContext2D(w, h);\n\tctx.fillStyle = \"#09f\";\n\tctx.fillRect(0, 0, w, h);\n\tctx.fillStyle = \"#f90\";\n\tctx.font = `${h / 2}px serif`;\n\tctx.textAlign = \"center\";\n\tctx.textBaseline = \"middle\";\n\tctx.fillText(\"TGD\", w / 2, h / 2);\n\treturn canvas;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_texture2d_from_bitmap_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
30630(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Painter: () => (Painter)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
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

var Painter = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(Painter, TgdPainter);
    function Painter(context, texture) {
        _class_call_check(this, Painter);
        var _this;
        _this = _call_super(this, Painter), _define_property(_this, "context", void 0), _define_property(_this, "texture", void 0), _define_property(_this, "prg", void 0), _define_property(_this, "vao", void 0), _this.context = context, _this.texture = texture;
        _this.prg = new _tolokoban_tgd__rspack_import_0.TgdProgram(context.gl, {
            vert: [
                "#version 300 es",
                "in vec2 attPoint;",
                "out vec2 varUV;",
                "void main() {",
                [
                    "varUV = attPoint + vec2(0.5);",
                    "gl_Position = vec4(attPoint, 0.0, 1.0);"
                ],
                "}"
            ],
            frag: [
                "#version 300 es",
                "precision mediump float;",
                "uniform sampler2D uniTexture;",
                "in vec2 varUV;",
                "out vec4 FragColor;",
                "void main() {",
                [
                    "FragColor = texture(uniTexture, varUV);"
                ],
                "}"
            ]
        });
        var ds = new _tolokoban_tgd__rspack_import_0.TgdDataset({
            attPoint: "vec2"
        });
        // prettier-ignore
        ds.set("attPoint", new Float32Array([
            -1,
            +1,
            +1,
            +1,
            -1,
            -1,
            +1,
            -1
        ]));
        _this.vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, _this.prg, [
            ds
        ]);
        return _this;
    }
    _create_class(Painter, [
        {
            key: "delete",
            value: function _delete() {
                this.vao.delete();
                this.prg.delete();
            }
        },
        {
            key: "paint",
            value: function paint(time, delay) {
                var _this = this, context = _this.context, prg = _this.prg, vao = _this.vao, texture = _this.texture;
                var gl = context.gl;
                prg.use();
                texture.activate(0, prg, "uniTexture");
                vao.bind();
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                vao.unbind();
            }
        }
    ]);
    return Painter;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


},
85060(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_Tgd__rspack_import_1 = __webpack_require__(43475);
/* import */ var _tolokoban_tgd__rspack_import_2 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_3 = __webpack_require__(62430);
/* import */ var react__rspack_import_4 = __webpack_require__(96540);
/* import */ var react__rspack_import_4_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_4);
/* import */ var _painter__rspack_import_5 = __webpack_require__(30630);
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






function init(context, refUpdate) {
    // #begin
    var canvas = makeCanvas();
    var texture = new _tolokoban_tgd__rspack_import_2.TgdTexture2D(context, {
        storage: {
            flipY: true
        }
    }).loadBitmap(canvas);
    refUpdate.current = function(params) {
        texture.setParams(params);
        context.paint();
    };
    var painter = new _painter__rspack_import_5.Painter(context, texture);
    context.add(painter);
    context.paint();
// #end
}
function Demo() {
    var refUpdate = react__rspack_import_4_default().useRef(null);
    var update = function update(params) {
        var f = refUpdate.current;
        if (!f) return;
        f(params);
    };
    var _React_useState = _sliced_to_array(react__rspack_import_4_default().useState("REPEAT"), 2), wrapS = _React_useState[0], setWrapS = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_4_default().useState("REPEAT"), 2), wrapT = _React_useState1[0], setWrapT = _React_useState1[1];
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_1["default"], {
        onReady: function onReady(context) {
            return init(context, refUpdate);
        },
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewPanel, {
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewOptions, {
                    label: "Wrap S",
                    value: wrapS,
                    onChange: function onChange(wrapS) {
                        setWrapS(wrapS);
                        update({
                            wrapS: wrapS
                        });
                    },
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "REPEAT"
                        }, "REPEAT", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                            lineNumber: 61,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "CLAMP_TO_EDGE"
                        }, "CLAMP_TO_EDGE", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                            lineNumber: 62,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "MIRRORED_REPEAT"
                        }, "MIRRORED_REPEAT", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                            lineNumber: 63,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                    lineNumber: 53,
                    columnNumber: 5
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewOptions, {
                    label: "Wrap T",
                    value: wrapT,
                    onChange: function onChange(wrapT) {
                        setWrapT(wrapT);
                        update({
                            wrapT: wrapT
                        });
                    },
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "REPEAT"
                        }, "REPEAT", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                            lineNumber: 73,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "CLAMP_TO_EDGE"
                        }, "CLAMP_TO_EDGE", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                            lineNumber: 74,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            children: "MIRRORED_REPEAT"
                        }, "MIRRORED_REPEAT", false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                            lineNumber: 75,
                            columnNumber: 6
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
                    lineNumber: 65,
                    columnNumber: 5
                }, this)
            ]
        }, void 0, true, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
            lineNumber: 47,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/_/texture2d-from-bitmap.demo.tsx",
        lineNumber: 46,
        columnNumber: 3
    }, this);
}
function makeCanvas() {
    var w = 256;
    var h = 256;
    var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_2.tgdCanvasCreateWithContext2D)(w, h), canvas = _tgdCanvasCreateWithContext2D.canvas, ctx = _tgdCanvasCreateWithContext2D.ctx;
    ctx.fillStyle = "#09f";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f90";
    ctx.font = "".concat(h / 2, "px serif");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("TGD", w / 2, h / 2);
    return canvas;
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
79763(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var ___rspack_import_1 = __webpack_require__(50139);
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
        code: "code",
        h1: "h1",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Texture2D from bitmap"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "We call Bitmap, an image, a video, a canvas, ... All the following types,\nactually: ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "ImageData"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                        lineNumber: 6,
                        columnNumber: 11
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "HTMLImageElement"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                        lineNumber: 6,
                        columnNumber: 24
                    }, this),
                    ", ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "HTMLCanvasElement"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                        lineNumber: 6,
                        columnNumber: 44
                    }, this),
                    ",\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "HTMLVideoElement"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                        lineNumber: 7,
                        columnNumber: 1
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "ImageBitmap"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                        lineNumber: 7,
                        columnNumber: 24
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "This is the easiest way to import data into a texture."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(___rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Youla!"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/texture/2d/bitmap/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfdGV4dHVyZV8yZF9iaXRtYXBfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlXy0zNjE3NzcuMTYyYTlmOTc2MjZjZDI3ZC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3RleHR1cmUvMmQvYml0bWFwL18vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy90ZXh0dXJlLzJkL2JpdG1hcC9fL3BhaW50ZXIudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3RleHR1cmUvMmQvYml0bWFwL18vdGV4dHVyZTJkLWZyb20tYml0bWFwLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy90ZXh0dXJlLzJkL2JpdG1hcC9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vdGV4dHVyZTJkLWZyb20tYml0bWFwLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0Y29uc3QgY2FudmFzID0gbWFrZUNhbnZhcygpO1xcblxcdGNvbnN0IHRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQsIHtcXG5cXHRcXHRzdG9yYWdlOiB7IGZsaXBZOiB0cnVlIH0sXFxuXFx0fSkubG9hZEJpdG1hcChjYW52YXMpO1xcblxcdHJlZlVwZGF0ZS5jdXJyZW50ID0gKHBhcmFtczogV2ViZ2xUZXh0dXJlUGFyYW1ldGVycykgPT4ge1xcblxcdFxcdHRleHR1cmUuc2V0UGFyYW1zKHBhcmFtcyk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH07XFxuXFx0Y29uc3QgcGFpbnRlciA9IG5ldyBQYWludGVyKGNvbnRleHQsIHRleHR1cmUpO1xcblxcdGNvbnRleHQuYWRkKHBhaW50ZXIpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCBWaWV3IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuaW1wb3J0IHtcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdHR5cGUgV2ViZ2xUZXh0dXJlUGFyYW1ldGVycyxcXG5cXHR0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwgfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIjtcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiO1xcbmltcG9ydCB7IFBhaW50ZXIgfSBmcm9tIFxcXCIuL3BhaW50ZXJcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoXFxuXFx0Y29udGV4dDogVGdkQ29udGV4dCxcXG5cXHRyZWZVcGRhdGU6IHsgY3VycmVudDogKChwYXJhbXM6IFdlYmdsVGV4dHVyZVBhcmFtZXRlcnMpID0+IHZvaWQpIHwgbnVsbCB9LFxcbikge1xcblxcdGNvbnN0IGNhbnZhcyA9IG1ha2VDYW52YXMoKTtcXG5cXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XFxuXFx0XFx0c3RvcmFnZTogeyBmbGlwWTogdHJ1ZSB9LFxcblxcdH0pLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRyZWZVcGRhdGUuY3VycmVudCA9IChwYXJhbXM6IFdlYmdsVGV4dHVyZVBhcmFtZXRlcnMpID0+IHtcXG5cXHRcXHR0ZXh0dXJlLnNldFBhcmFtcyhwYXJhbXMpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9O1xcblxcdGNvbnN0IHBhaW50ZXIgPSBuZXcgUGFpbnRlcihjb250ZXh0LCB0ZXh0dXJlKTtcXG5cXHRjb250ZXh0LmFkZChwYWludGVyKTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0Y29uc3QgcmVmVXBkYXRlID0gUmVhY3QudXNlUmVmPFxcblxcdFxcdCgocGFyYW1zOiBXZWJnbFRleHR1cmVQYXJhbWV0ZXJzKSA9PiB2b2lkKSB8IG51bGxcXG5cXHQ+KG51bGwpO1xcblxcdGNvbnN0IHVwZGF0ZSA9IChwYXJhbXM6IFdlYmdsVGV4dHVyZVBhcmFtZXRlcnMpID0+IHtcXG5cXHRcXHRjb25zdCBmID0gcmVmVXBkYXRlLmN1cnJlbnQ7XFxuXFx0XFx0aWYgKCFmKSByZXR1cm47XFxuXFxuXFx0XFx0ZihwYXJhbXMpO1xcblxcdH07XFxuXFx0Y29uc3QgW3dyYXBTLCBzZXRXcmFwU10gPVxcblxcdFxcdFJlYWN0LnVzZVN0YXRlPFdlYmdsVGV4dHVyZVBhcmFtZXRlcnNbXFxcIndyYXBTXFxcIl0+KFxcXCJSRVBFQVRcXFwiKTtcXG5cXHRjb25zdCBbd3JhcFQsIHNldFdyYXBUXSA9XFxuXFx0XFx0UmVhY3QudXNlU3RhdGU8V2ViZ2xUZXh0dXJlUGFyYW1ldGVyc1tcXFwid3JhcFNcXFwiXT4oXFxcIlJFUEVBVFxcXCIpO1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXcgb25SZWFkeT17KGNvbnRleHQ6IFRnZENvbnRleHQpID0+IGluaXQoY29udGV4dCwgcmVmVXBkYXRlKX0+XFxuXFx0XFx0XFx0PFZpZXdQYW5lbFxcblxcdFxcdFxcdFxcdGRpc3BsYXk9XFxcImZsZXhcXFwiXFxuXFx0XFx0XFx0XFx0anVzdGlmeUNvbnRlbnQ9XFxcInNwYWNlLWFyb3VuZFxcXCJcXG5cXHRcXHRcXHRcXHRhbGlnbkl0ZW1zPVxcXCJjZW50ZXJcXFwiXFxuXFx0XFx0XFx0XFx0ZmxleFdyYXA9XFxcIndyYXBcXFwiXFxuXFx0XFx0XFx0PlxcblxcdFxcdFxcdFxcdDxWaWV3T3B0aW9uc1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJXcmFwIFNcXFwiXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU9e3dyYXBTfVxcblxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXsod3JhcFMpID0+IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRzZXRXcmFwUyh3cmFwUyk7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dXBkYXRlKHsgd3JhcFMgfSk7XFxuXFx0XFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcIlJFUEVBVFxcXCI+UkVQRUFUPC9kaXY+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcIkNMQU1QX1RPX0VER0VcXFwiPkNMQU1QX1RPX0VER0U8L2Rpdj5cXG5cXHRcXHRcXHRcXHRcXHQ8ZGl2IGtleT1cXFwiTUlSUk9SRURfUkVQRUFUXFxcIj5NSVJST1JFRF9SRVBFQVQ8L2Rpdj5cXG5cXHRcXHRcXHRcXHQ8L1ZpZXdPcHRpb25zPlxcblxcdFxcdFxcdFxcdDxWaWV3T3B0aW9uc1xcblxcdFxcdFxcdFxcdFxcdGxhYmVsPVxcXCJXcmFwIFRcXFwiXFxuXFx0XFx0XFx0XFx0XFx0dmFsdWU9e3dyYXBUfVxcblxcdFxcdFxcdFxcdFxcdG9uQ2hhbmdlPXsod3JhcFQpID0+IHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRzZXRXcmFwVCh3cmFwVCk7XFxuXFx0XFx0XFx0XFx0XFx0XFx0dXBkYXRlKHsgd3JhcFQgfSk7XFxuXFx0XFx0XFx0XFx0XFx0fX1cXG5cXHRcXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcIlJFUEVBVFxcXCI+UkVQRUFUPC9kaXY+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBrZXk9XFxcIkNMQU1QX1RPX0VER0VcXFwiPkNMQU1QX1RPX0VER0U8L2Rpdj5cXG5cXHRcXHRcXHRcXHRcXHQ8ZGl2IGtleT1cXFwiTUlSUk9SRURfUkVQRUFUXFxcIj5NSVJST1JFRF9SRVBFQVQ8L2Rpdj5cXG5cXHRcXHRcXHRcXHQ8L1ZpZXdPcHRpb25zPlxcblxcdFxcdFxcdDwvVmlld1BhbmVsPlxcblxcdFxcdDwvVmlldz5cXG5cXHQpO1xcbn1cXG5cXG5mdW5jdGlvbiBtYWtlQ2FudmFzKCkge1xcblxcdGNvbnN0IHcgPSAyNTY7XFxuXFx0Y29uc3QgaCA9IDI1NjtcXG5cXHRjb25zdCB7IGNhbnZhcywgY3R4IH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKHcsIGgpO1xcblxcdGN0eC5maWxsU3R5bGUgPSBcXFwiIzA5ZlxcXCI7XFxuXFx0Y3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xcblxcdGN0eC5maWxsU3R5bGUgPSBcXFwiI2Y5MFxcXCI7XFxuXFx0Y3R4LmZvbnQgPSBgJHtoIC8gMn1weCBzZXJpZmA7XFxuXFx0Y3R4LnRleHRBbGlnbiA9IFxcXCJjZW50ZXJcXFwiO1xcblxcdGN0eC50ZXh0QmFzZWxpbmUgPSBcXFwibWlkZGxlXFxcIjtcXG5cXHRjdHguZmlsbFRleHQoXFxcIlRHRFxcXCIsIHcgLyAyLCBoIC8gMik7XFxuXFx0cmV0dXJuIGNhbnZhcztcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRGF0YXNldCxcblx0VGdkUGFpbnRlcixcblx0VGdkUHJvZ3JhbSxcblx0dHlwZSBUZ2RUZXh0dXJlMkQsXG5cdFRnZFZlcnRleEFycmF5LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuZXhwb3J0IGNsYXNzIFBhaW50ZXIgZXh0ZW5kcyBUZ2RQYWludGVyIHtcblx0cHJpdmF0ZSByZWFkb25seSBwcmc6IFRnZFByb2dyYW07XG5cdHByaXZhdGUgcmVhZG9ubHkgdmFvOiBUZ2RWZXJ0ZXhBcnJheTtcblxuXHRjb25zdHJ1Y3Rvcihcblx0XHRwcml2YXRlIHJlYWRvbmx5IGNvbnRleHQ6IFRnZENvbnRleHQsXG5cdFx0cHJpdmF0ZSByZWFkb25seSB0ZXh0dXJlOiBUZ2RUZXh0dXJlMkQsXG5cdCkge1xuXHRcdHN1cGVyKCk7XG5cdFx0dGhpcy5wcmcgPSBuZXcgVGdkUHJvZ3JhbShjb250ZXh0LmdsLCB7XG5cdFx0XHR2ZXJ0OiBbXG5cdFx0XHRcdFwiI3ZlcnNpb24gMzAwIGVzXCIsXG5cdFx0XHRcdFwiaW4gdmVjMiBhdHRQb2ludDtcIixcblx0XHRcdFx0XCJvdXQgdmVjMiB2YXJVVjtcIixcblx0XHRcdFx0XCJ2b2lkIG1haW4oKSB7XCIsXG5cdFx0XHRcdFtcblx0XHRcdFx0XHRcInZhclVWID0gYXR0UG9pbnQgKyB2ZWMyKDAuNSk7XCIsXG5cdFx0XHRcdFx0XCJnbF9Qb3NpdGlvbiA9IHZlYzQoYXR0UG9pbnQsIDAuMCwgMS4wKTtcIixcblx0XHRcdFx0XSxcblx0XHRcdFx0XCJ9XCIsXG5cdFx0XHRdLFxuXHRcdFx0ZnJhZzogW1xuXHRcdFx0XHRcIiN2ZXJzaW9uIDMwMCBlc1wiLFxuXHRcdFx0XHRcInByZWNpc2lvbiBtZWRpdW1wIGZsb2F0O1wiLFxuXHRcdFx0XHRcInVuaWZvcm0gc2FtcGxlcjJEIHVuaVRleHR1cmU7XCIsXG5cdFx0XHRcdFwiaW4gdmVjMiB2YXJVVjtcIixcblx0XHRcdFx0XCJvdXQgdmVjNCBGcmFnQ29sb3I7XCIsXG5cdFx0XHRcdFwidm9pZCBtYWluKCkge1wiLFxuXHRcdFx0XHRbXCJGcmFnQ29sb3IgPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHZhclVWKTtcIl0sXG5cdFx0XHRcdFwifVwiLFxuXHRcdFx0XSxcblx0XHR9KTtcblx0XHRjb25zdCBkcyA9IG5ldyBUZ2REYXRhc2V0KHtcblx0XHRcdGF0dFBvaW50OiBcInZlYzJcIixcblx0XHR9KTtcblx0XHQvLyBwcmV0dGllci1pZ25vcmVcblx0XHRkcy5zZXQoXCJhdHRQb2ludFwiLCBuZXcgRmxvYXQzMkFycmF5KFstMSwgKzEsICsxLCArMSwgLTEsIC0xLCArMSwgLTFdKSk7XG5cdFx0dGhpcy52YW8gPSBuZXcgVGdkVmVydGV4QXJyYXkoY29udGV4dC5nbCwgdGhpcy5wcmcsIFtkc10pO1xuXHR9XG5cblx0ZGVsZXRlKCk6IHZvaWQge1xuXHRcdHRoaXMudmFvLmRlbGV0ZSgpO1xuXHRcdHRoaXMucHJnLmRlbGV0ZSgpO1xuXHR9XG5cblx0cGFpbnQodGltZTogbnVtYmVyLCBkZWxheTogbnVtYmVyKTogdm9pZCB7XG5cdFx0Y29uc3QgeyBjb250ZXh0LCBwcmcsIHZhbywgdGV4dHVyZSB9ID0gdGhpcztcblx0XHRjb25zdCB7IGdsIH0gPSBjb250ZXh0O1xuXHRcdHByZy51c2UoKTtcblx0XHR0ZXh0dXJlLmFjdGl2YXRlKDAsIHByZywgXCJ1bmlUZXh0dXJlXCIpO1xuXHRcdHZhby5iaW5kKCk7XG5cdFx0Z2wuZHJhd0FycmF5cyhnbC5UUklBTkdMRV9TVFJJUCwgMCwgNCk7XG5cdFx0dmFvLnVuYmluZCgpO1xuXHR9XG59XG4iLCJpbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5pbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZFRleHR1cmUyRCxcblx0dHlwZSBXZWJnbFRleHR1cmVQYXJhbWV0ZXJzLFxuXHR0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCB7IFZpZXdPcHRpb25zLCBWaWV3UGFuZWwgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiO1xuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgUGFpbnRlciB9IGZyb20gXCIuL3BhaW50ZXJcIjtcblxuZnVuY3Rpb24gaW5pdChcblx0Y29udGV4dDogVGdkQ29udGV4dCxcblx0cmVmVXBkYXRlOiB7IGN1cnJlbnQ6ICgocGFyYW1zOiBXZWJnbFRleHR1cmVQYXJhbWV0ZXJzKSA9PiB2b2lkKSB8IG51bGwgfSxcbikge1xuXHQvLyAjYmVnaW5cblx0Y29uc3QgY2FudmFzID0gbWFrZUNhbnZhcygpO1xuXHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0LCB7XG5cdFx0c3RvcmFnZTogeyBmbGlwWTogdHJ1ZSB9LFxuXHR9KS5sb2FkQml0bWFwKGNhbnZhcyk7XG5cdHJlZlVwZGF0ZS5jdXJyZW50ID0gKHBhcmFtczogV2ViZ2xUZXh0dXJlUGFyYW1ldGVycykgPT4ge1xuXHRcdHRleHR1cmUuc2V0UGFyYW1zKHBhcmFtcyk7XG5cdFx0Y29udGV4dC5wYWludCgpO1xuXHR9O1xuXHRjb25zdCBwYWludGVyID0gbmV3IFBhaW50ZXIoY29udGV4dCwgdGV4dHVyZSk7XG5cdGNvbnRleHQuYWRkKHBhaW50ZXIpO1xuXHRjb250ZXh0LnBhaW50KCk7XG5cdC8vICNlbmRcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0Y29uc3QgcmVmVXBkYXRlID0gUmVhY3QudXNlUmVmPFxuXHRcdCgocGFyYW1zOiBXZWJnbFRleHR1cmVQYXJhbWV0ZXJzKSA9PiB2b2lkKSB8IG51bGxcblx0PihudWxsKTtcblx0Y29uc3QgdXBkYXRlID0gKHBhcmFtczogV2ViZ2xUZXh0dXJlUGFyYW1ldGVycykgPT4ge1xuXHRcdGNvbnN0IGYgPSByZWZVcGRhdGUuY3VycmVudDtcblx0XHRpZiAoIWYpIHJldHVybjtcblxuXHRcdGYocGFyYW1zKTtcblx0fTtcblx0Y29uc3QgW3dyYXBTLCBzZXRXcmFwU10gPVxuXHRcdFJlYWN0LnVzZVN0YXRlPFdlYmdsVGV4dHVyZVBhcmFtZXRlcnNbXCJ3cmFwU1wiXT4oXCJSRVBFQVRcIik7XG5cdGNvbnN0IFt3cmFwVCwgc2V0V3JhcFRdID1cblx0XHRSZWFjdC51c2VTdGF0ZTxXZWJnbFRleHR1cmVQYXJhbWV0ZXJzW1wid3JhcFNcIl0+KFwiUkVQRUFUXCIpO1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3IG9uUmVhZHk9eyhjb250ZXh0OiBUZ2RDb250ZXh0KSA9PiBpbml0KGNvbnRleHQsIHJlZlVwZGF0ZSl9PlxuXHRcdFx0PFZpZXdQYW5lbFxuXHRcdFx0XHRkaXNwbGF5PVwiZmxleFwiXG5cdFx0XHRcdGp1c3RpZnlDb250ZW50PVwic3BhY2UtYXJvdW5kXCJcblx0XHRcdFx0YWxpZ25JdGVtcz1cImNlbnRlclwiXG5cdFx0XHRcdGZsZXhXcmFwPVwid3JhcFwiXG5cdFx0XHQ+XG5cdFx0XHRcdDxWaWV3T3B0aW9uc1xuXHRcdFx0XHRcdGxhYmVsPVwiV3JhcCBTXCJcblx0XHRcdFx0XHR2YWx1ZT17d3JhcFN9XG5cdFx0XHRcdFx0b25DaGFuZ2U9eyh3cmFwUykgPT4ge1xuXHRcdFx0XHRcdFx0c2V0V3JhcFMod3JhcFMpO1xuXHRcdFx0XHRcdFx0dXBkYXRlKHsgd3JhcFMgfSk7XG5cdFx0XHRcdFx0fX1cblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwiUkVQRUFUXCI+UkVQRUFUPC9kaXY+XG5cdFx0XHRcdFx0PGRpdiBrZXk9XCJDTEFNUF9UT19FREdFXCI+Q0xBTVBfVE9fRURHRTwvZGl2PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwiTUlSUk9SRURfUkVQRUFUXCI+TUlSUk9SRURfUkVQRUFUPC9kaXY+XG5cdFx0XHRcdDwvVmlld09wdGlvbnM+XG5cdFx0XHRcdDxWaWV3T3B0aW9uc1xuXHRcdFx0XHRcdGxhYmVsPVwiV3JhcCBUXCJcblx0XHRcdFx0XHR2YWx1ZT17d3JhcFR9XG5cdFx0XHRcdFx0b25DaGFuZ2U9eyh3cmFwVCkgPT4ge1xuXHRcdFx0XHRcdFx0c2V0V3JhcFQod3JhcFQpO1xuXHRcdFx0XHRcdFx0dXBkYXRlKHsgd3JhcFQgfSk7XG5cdFx0XHRcdFx0fX1cblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwiUkVQRUFUXCI+UkVQRUFUPC9kaXY+XG5cdFx0XHRcdFx0PGRpdiBrZXk9XCJDTEFNUF9UT19FREdFXCI+Q0xBTVBfVE9fRURHRTwvZGl2PlxuXHRcdFx0XHRcdDxkaXYga2V5PVwiTUlSUk9SRURfUkVQRUFUXCI+TUlSUk9SRURfUkVQRUFUPC9kaXY+XG5cdFx0XHRcdDwvVmlld09wdGlvbnM+XG5cdFx0XHQ8L1ZpZXdQYW5lbD5cblx0XHQ8L1ZpZXc+XG5cdCk7XG59XG5cbmZ1bmN0aW9uIG1ha2VDYW52YXMoKSB7XG5cdGNvbnN0IHcgPSAyNTY7XG5cdGNvbnN0IGggPSAyNTY7XG5cdGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQodywgaCk7XG5cdGN0eC5maWxsU3R5bGUgPSBcIiMwOWZcIjtcblx0Y3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXHRjdHguZmlsbFN0eWxlID0gXCIjZjkwXCI7XG5cdGN0eC5mb250ID0gYCR7aCAvIDJ9cHggc2VyaWZgO1xuXHRjdHgudGV4dEFsaWduID0gXCJjZW50ZXJcIjtcblx0Y3R4LnRleHRCYXNlbGluZSA9IFwibWlkZGxlXCI7XG5cdGN0eC5maWxsVGV4dChcIlRHRFwiLCB3IC8gMiwgaCAvIDIpO1xuXHRyZXR1cm4gY2FudmFzO1xufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2REYXRhc2V0IiwiVGdkUGFpbnRlciIsIlRnZFByb2dyYW0iLCJUZ2RWZXJ0ZXhBcnJheSIsIlBhaW50ZXIiLCJjb250ZXh0IiwidGV4dHVyZSIsImRzIiwiRmxvYXQzMkFycmF5IiwiX2RlbGV0ZSIsInBhaW50IiwidGltZSIsImRlbGF5IiwiX3RoaXMiLCJwcmciLCJ2YW8iLCJnbCIsIlZpZXciLCJUZ2RUZXh0dXJlMkQiLCJ0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwiVmlld09wdGlvbnMiLCJWaWV3UGFuZWwiLCJSZWFjdCIsImluaXQiLCJyZWZVcGRhdGUiLCJjYW52YXMiLCJtYWtlQ2FudmFzIiwicGFyYW1zIiwicGFpbnRlciIsInVwZGF0ZSIsImYiLCJfUmVhY3RfdXNlU3RhdGUiLCJ3cmFwUyIsInNldFdyYXBTIiwiX1JlYWN0X3VzZVN0YXRlMSIsIndyYXBUIiwic2V0V3JhcFQiLCJvblJlYWR5Iiwib25DaGFuZ2UiLCJ3IiwiaCIsIl90Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwiY3R4IiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ0Y7QUFFL0MsSUFBTUUsUUFBUTtJQUFDLGFBQVk7QUFBZ1c7QUFDM1gsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCx1REFBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNQd0I7QUFFakIsSUFBTU0sd0JBQU47O2NBQU1BO2FBQUFBLFFBS01DLE9BQW1CLEVBQ25CQyxPQUFxQjtnQ0FOM0JGOztnQkFRWCxrQkFSV0Esa0dBQ1osd0JBQWlCLE9BQWpCLFNBQ0Esd0JBQWlCLE9BQWpCLGVBR2tCQyxVQUFBQSxlQUNBQyxVQUFBQTtRQUdqQixNQUFLLEdBQUcsR0FBRyxJQUFJSiwwQ0FBVUEsQ0FBQ0csUUFBUSxFQUFFLEVBQUU7WUFDckMsTUFBTTtnQkFDTDtnQkFDQTtnQkFDQTtnQkFDQTtnQkFDQTtvQkFDQztvQkFDQTtpQkFDQTtnQkFDRDthQUNBO1lBQ0QsTUFBTTtnQkFDTDtnQkFDQTtnQkFDQTtnQkFDQTtnQkFDQTtnQkFDQTtnQkFDQTtvQkFBQztpQkFBMEM7Z0JBQzNDO2FBQ0E7UUFDRjtRQUNBLElBQU1FLEtBQUssSUFBSVAsMENBQVVBLENBQUM7WUFDekIsVUFBVTtRQUNYO1FBQ0Esa0JBQWtCO1FBQ2xCTyxHQUFHLEdBQUcsQ0FBQyxZQUFZLElBQUlDLGFBQWE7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