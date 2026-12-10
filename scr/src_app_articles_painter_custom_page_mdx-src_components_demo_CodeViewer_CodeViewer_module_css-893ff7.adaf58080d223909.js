"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_custom_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-893ff7"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
54702(module) {
module.exports = "#version 300 es\n\nprecision mediump float;\n\nuniform sampler2D uniTexture;\n\nin vec2 varUV;\nin float varAlpha;\n\nout vec4 FragColor;\n\nvoid main() {\n    FragColor = texture(uniTexture, varUV);\n    FragColor.a *= varAlpha;\n}";

},
65999(module) {
module.exports = "#version 300 es\n\nprecision mediump float;\n\nuniform float uniAspect;\nuniform float uniAspectInverse;\nuniform mat4 uniModelViewMatrix;\nuniform mat4 uniProjectionMatrix;\n\nin vec2 attCorner;\nin vec2 attLatLng;\nin vec3 attUV;\n\nout vec2 varUV;\nout float varAlpha;\n\nconst float H = 1.0 / 32.0;\n\nvoid main() {\n    varUV = attUV.xy + attCorner * vec2(attUV.z, H);\n    float longitude = attLatLng.x;\n    float latitude = attLatLng.y;\n    float r = cos(latitude);\n    float z = sin(latitude);\n    float x = cos(longitude) * r;\n    float y = sin(longitude) * r;\n    gl_Position = uniProjectionMatrix * uniModelViewMatrix * vec4(x, y, z, 1.0);\n    vec2 point = gl_Position.xy / max(1.0, gl_Position.w);\n    float size = pow(dot(point, point), 1.5);\n    varAlpha = size;\n    size *= max(uniAspect, uniAspectInverse) * 5.0;\n    gl_Position.xy += (attCorner * size * vec2(attUV.z, H) * gl_Position.w) * vec2(uniAspectInverse, -1.0);\n    gl_Position.z = gl_Position.w;\n}\n";

},
4383(module) {
module.exports = "#version 300 es\n\nprecision mediump float;\n\nin vec4 varColor;\nin float varRadiusLimit;\n\nout vec4 FragColor;\n\nvoid main() {\n    vec2 point = 2.0 * gl_PointCoord.xy - vec2(1.0);\n    float radius = length(point);\n    if (radius > 1.0) discard;\n    \n    float alpha = varColor.a;\n    alpha *= 1.0 - pow(radius, 2.0);\n    float fade = 1.0 - smoothstep(varRadiusLimit, varRadiusLimit * 2.0, radius) * 0.9;\n    alpha *= fade;\n    FragColor = vec4(varColor.rgb, alpha);\n}";

},
29814(module) {
module.exports = "#version 300 es\n\nprecision mediump float;\n\nuniform mat4 uniModelViewMatrix;\nuniform mat4 uniProjectionMatrix;\nuniform float uniVegaSizeInPixels;\n\nin vec4 attStar;\n\nout vec4 varColor;\nout float varRadiusLimit;\n\nvoid main() {\n    float longitude = attStar.x;\n    float latitude = attStar.y;\n    float brightness = attStar.z;\n    float temperature = attStar.w;\n    \n    vec3 color = mix(\n        vec3(.5, .1, .1), \n        vec3(.1, .2, .5), \n        temperature\n    ) * (2.0 + brightness * 5.0);\n    varColor = vec4(color, 0.1 + 0.9 * brightness);\n\n    float r = cos(latitude);\n    float z = sin(latitude);\n    float x = cos(longitude) * r;\n    float y = sin(longitude) * r;\n    gl_Position = uniProjectionMatrix * uniModelViewMatrix * vec4(x, y, z, 1.0);\n    gl_Position.z = gl_Position.w;\n    \n    gl_PointSize = max(uniVegaSizeInPixels * brightness, 1.0);\n    float radiusLimit = clamp(sqrt(gl_PointSize), 0.2, 10.0);\n    varRadiusLimit = radiusLimit / gl_PointSize;\n}\n";

},
46297(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/stars.55c2e41662a15611.dat";

},
48687(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _painter_stars_demo__rspack_import_2 = __webpack_require__(19239);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "function init(ctx: TgdContext) {\n\tnew TgdControllerCameraOrbit(ctx, {\n\t\tinertiaOrbit: 1000,\n\t});\n\tctx.add(new TgdPainterClear(ctx, { color: [0, 0, 0, 1] }));\n\tctx.paint();\n\ttgdLoadArrayBuffer(dataURL).then((buff) => {\n\t\tif (!buff) return;\n\n\t\tconst data = new Float32Array(buff);\n\t\tconst painter = new PainterStars(ctx, data);\n\t\tctx.add(\n\t\t\tnew TgdPainterState(ctx, {\n\t\t\t\tblend: webglPresetBlend.alpha,\n\t\t\t\tchildren: [new PainterNames(ctx), painter],\n\t\t\t}),\n\t\t);\n\t\tctx.paint();\n\t});\n}",
    "Class PainterStars": "export class PainterStars extends TgdPainter {\n\t// Number of stars\n\tprivate readonly count: number;\n\tprivate readonly prg: TgdProgram;\n\tprivate readonly vao: TgdVertexArray;\n\n\tprivate readonly fixedCamera = new TgdCameraPerspective({\n\t\ttransfo: { distance: 0 },\n\t\tnear: 0.1,\n\t\tfar: 2.0,\n\t\tfovy: Math.PI / 3,\n\t});\n\n\t/**\n\t * @param data A sequence of 4 floats: longitude, latitude, brightness and color.\n\t */\n\tconstructor(\n\t\tprivate readonly context: TgdContext,\n\t\tdata: Float32Array,\n\t) {\n\t\tsuper();\n\t\tthis.count = data.length >> 2;\n\t\tthis.prg = new TgdProgram(context.gl, {\n\t\t\tvert,\n\t\t\tfrag,\n\t\t});\n\t\tconst dataset = new TgdDataset({\n\t\t\tattStar: \"vec4\",\n\t\t});\n\t\tdataset.set(\"attStar\", data);\n\t\tthis.vao = new TgdVertexArray(context.gl, this.prg, [dataset]);\n\t}\n\n\tpaint() {\n\t\tconst { context, prg, vao, fixedCamera } = this;\n\t\tconst { camera, gl } = context;\n\t\tfixedCamera.transfo.orientation = camera.transfo.orientation;\n\t\tprg.use();\n\t\tprg.uniformMatrix4fv(\"uniModelViewMatrix\", fixedCamera.matrixModelView);\n\t\tprg.uniformMatrix4fv(\"uniProjectionMatrix\", fixedCamera.matrixProjection);\n\t\tprg.uniform1f(\n\t\t\t\"uniVegaSizeInPixels\",\n\t\t\tMath.max(context.width, context.height) * 0.05,\n\t\t);\n\t\tvao.bind();\n\t\tgl.drawArrays(gl.POINTS, 0, this.count);\n\t}\n\n\tdelete() {\n\t\tthis.prg.delete();\n\t\tthis.vao.delete();\n\t}\n}"
};
var FULL = "import {\n\tTgdCameraPerspective,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdDataset,\n\ttgdLoadArrayBuffer,\n\tTgdPainter,\n\tTgdPainterClear,\n\tTgdPainterState,\n\tTgdProgram,\n\tTgdVertexArray,\n\twebglPresetBlend,\n} from \"@tolokoban/tgd\";\n\nimport View from \"@/components/demo/Tgd\";\nimport dataURL from \"../stars.dat\";\nimport { PainterNames } from \"./painter-names\";\nimport frag from \"./painter-stars.frag\";\nimport vert from \"./painter-stars.vert\";\n\nfunction init(ctx: TgdContext) {\n\tnew TgdControllerCameraOrbit(ctx, {\n\t\tinertiaOrbit: 1000,\n\t});\n\tctx.add(new TgdPainterClear(ctx, { color: [0, 0, 0, 1] }));\n\tctx.paint();\n\ttgdLoadArrayBuffer(dataURL).then((buff) => {\n\t\tif (!buff) return;\n\n\t\tconst data = new Float32Array(buff);\n\t\tconst painter = new PainterStars(ctx, data);\n\t\tctx.add(\n\t\t\tnew TgdPainterState(ctx, {\n\t\t\t\tblend: webglPresetBlend.alpha,\n\t\t\t\tchildren: [new PainterNames(ctx), painter],\n\t\t\t}),\n\t\t);\n\t\tctx.paint();\n\t});\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n\nexport class PainterStars extends TgdPainter {\n\t// Number of stars\n\tprivate readonly count: number;\n\tprivate readonly prg: TgdProgram;\n\tprivate readonly vao: TgdVertexArray;\n\n\tprivate readonly fixedCamera = new TgdCameraPerspective({\n\t\ttransfo: { distance: 0 },\n\t\tnear: 0.1,\n\t\tfar: 2.0,\n\t\tfovy: Math.PI / 3,\n\t});\n\n\t/**\n\t * @param data A sequence of 4 floats: longitude, latitude, brightness and color.\n\t */\n\tconstructor(\n\t\tprivate readonly context: TgdContext,\n\t\tdata: Float32Array,\n\t) {\n\t\tsuper();\n\t\tthis.count = data.length >> 2;\n\t\tthis.prg = new TgdProgram(context.gl, {\n\t\t\tvert,\n\t\t\tfrag,\n\t\t});\n\t\tconst dataset = new TgdDataset({\n\t\t\tattStar: \"vec4\",\n\t\t});\n\t\tdataset.set(\"attStar\", data);\n\t\tthis.vao = new TgdVertexArray(context.gl, this.prg, [dataset]);\n\t}\n\n\tpaint() {\n\t\tconst { context, prg, vao, fixedCamera } = this;\n\t\tconst { camera, gl } = context;\n\t\tfixedCamera.transfo.orientation = camera.transfo.orientation;\n\t\tprg.use();\n\t\tprg.uniformMatrix4fv(\"uniModelViewMatrix\", fixedCamera.matrixModelView);\n\t\tprg.uniformMatrix4fv(\"uniProjectionMatrix\", fixedCamera.matrixProjection);\n\t\tprg.uniform1f(\n\t\t\t\"uniVegaSizeInPixels\",\n\t\t\tMath.max(context.width, context.height) * 0.05,\n\t\t);\n\t\tvao.bind();\n\t\tgl.drawArrays(gl.POINTS, 0, this.count);\n\t}\n\n\tdelete() {\n\t\tthis.prg.delete();\n\t\tthis.vao.delete();\n\t}\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_painter_stars_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/_/painter-stars.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/_/painter-stars.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/_/painter-stars.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
55815(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterNames: () => (PainterNames)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _tolokoban_type_guards__rspack_import_1 = __webpack_require__(2197);
/* import */ var _names_json__rspack_import_2 = __webpack_require__(91681);
/* import */ var _painter_names_frag__rspack_import_3 = __webpack_require__(54702);
/* import */ var _painter_names_vert__rspack_import_4 = __webpack_require__(65999);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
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
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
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
function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}





var PainterNames = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterNames, TgdPainter);
    function PainterNames(context) {
        _class_call_check(this, PainterNames);
        var _this;
        _this = _call_super(this, PainterNames), _define_property(_this, "context", void 0), _define_property(_this, "prg", void 0), _define_property(_this, "vao", void 0), _define_property(_this, "texture", void 0), _define_property(_this, "count", void 0), _define_property(_this, "fixedCamera", void 0), _this.context = context, _this.fixedCamera = new _tolokoban_tgd__rspack_import_0.TgdCameraPerspective({
            transfo: {
                distance: 0,
                position: [
                    0,
                    0,
                    0
                ]
            },
            near: 0.1,
            far: 2.0,
            fovy: Math.PI / 3
        });
        var _makeCanvasForNames = makeCanvasForNames(), canvas = _makeCanvasForNames.canvas, attLatLng = _makeCanvasForNames.attLatLng, attUV = _makeCanvasForNames.attUV;
        _this.count = attLatLng.length >> 1;
        _this.texture = new _tolokoban_tgd__rspack_import_0.TgdTexture2D(context).setParams({
            magFilter: "LINEAR",
            minFilter: "LINEAR_MIPMAP_LINEAR"
        }).loadBitmap(canvas).generateMipmap();
        var dsObject = new _tolokoban_tgd__rspack_import_0.TgdDataset({
            attCorner: "vec2"
        });
        dsObject.set("attCorner", new Float32Array([
            0,
            0,
            1,
            0,
            0,
            1,
            1,
            1
        ]));
        var dsInstance = new _tolokoban_tgd__rspack_import_0.TgdDataset({
            attLatLng: "vec2",
            attUV: "vec3"
        }, {
            divisor: 1
        });
        dsInstance.set("attLatLng", new Float32Array(attLatLng));
        dsInstance.set("attUV", new Float32Array(attUV));
        var prg = new _tolokoban_tgd__rspack_import_0.TgdProgram(context.gl, {
            vert: _painter_names_vert__rspack_import_4,
            frag: _painter_names_frag__rspack_import_3
        });
        var vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, prg, [
            dsObject,
            dsInstance
        ]);
        _this.prg = prg;
        _this.vao = vao;
        return _this;
    }
    _create_class(PainterNames, [
        {
            key: "delete",
            value: function _delete() {
                this.vao.delete();
                this.prg.delete();
                this.texture.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, prg = _this.prg, vao = _this.vao, texture = _this.texture, fixedCamera = _this.fixedCamera;
                var camera = context.camera, gl = context.gl;
                fixedCamera.transfo.orientation = camera.transfo.orientation;
                prg.use();
                prg.uniform1f("uniAspect", context.width / context.height);
                prg.uniform1f("uniAspectInverse", context.height / context.width);
                prg.uniformMatrix4fv("uniModelViewMatrix", fixedCamera.matrixModelView);
                prg.uniformMatrix4fv("uniProjectionMatrix", fixedCamera.matrixProjection);
                texture.activate(0, prg, "uniTexture");
                vao.bind();
                gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.count);
            }
        }
    ]);
    return PainterNames;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);
/**
 * The stars names are drawn in a canvas which is used as a texture.
 */ function makeCanvasForNames() {
    var canvas = document.createElement("canvas");
    var context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to get Context 2D!");
    (0,_tolokoban_type_guards__rspack_import_1.assertType)(_names_json__rspack_import_2, [
        "map",
        [
            "array",
            "number",
            {
                min: 2,
                max: 2
            }
        ]
    ]);
    var attLatLng = [];
    var attUV = [];
    var w = 2048;
    var h = 1024;
    var space = 8;
    canvas.width = w;
    canvas.height = h;
    context.clearRect(0, 0, w, h);
    context.font = "30px sans-serif";
    context.textBaseline = "middle";
    context.fillStyle = "#0f0";
    var x = 1;
    var y = 16;
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.keys(_names_json__rspack_import_2)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var name = _step.value;
            var _attLatLng;
            var measure = context.measureText(name);
            if (x + measure.width > w - space) {
                x = 1;
                y += 32;
            }
            var coords = _names_json__rspack_import_2[name];
            if (!coords) continue;
            (_attLatLng = attLatLng).push.apply(_attLatLng, _to_consumable_array(coords));
            attUV.push(x / w, (y - 16) / h, (measure.width + space / 2) / w);
            context.fillText(name, x, y);
            x += measure.width + space;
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
    return {
        canvas: canvas,
        attLatLng: attLatLng,
        attUV: attUV
    };
}


},
19239(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterStars: () => (PainterStars),
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _stars_dat__rspack_import_3 = __webpack_require__(46297);
/* import */ var _painter_names__rspack_import_4 = __webpack_require__(55815);
/* import */ var _painter_stars_frag__rspack_import_5 = __webpack_require__(4383);
/* import */ var _painter_stars_vert__rspack_import_6 = __webpack_require__(29814);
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







// #begin
function init(ctx) {
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(ctx, {
        inertiaOrbit: 1000
    });
    ctx.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(ctx, {
        color: [
            0,
            0,
            0,
            1
        ]
    }));
    ctx.paint();
    (0,_tolokoban_tgd__rspack_import_1.tgdLoadArrayBuffer)(_stars_dat__rspack_import_3).then(function(buff) {
        if (!buff) return;
        var data = new Float32Array(buff);
        var painter = new PainterStars(ctx, data);
        ctx.add(new _tolokoban_tgd__rspack_import_1.TgdPainterState(ctx, {
            blend: _tolokoban_tgd__rspack_import_1.webglPresetBlend.alpha,
            children: [
                new _painter_names__rspack_import_4.PainterNames(ctx),
                painter
            ]
        }));
        ctx.paint();
    });
}
// #end
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/_/painter-stars.demo/painter-stars.demo.tsx",
        lineNumber: 45,
        columnNumber: 9
    }, this);
}
// #begin Class PainterStars
var PainterStars = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterStars, TgdPainter);
    function PainterStars(context, data) {
        _class_call_check(this, PainterStars);
        var _this;
        _this = _call_super(this, PainterStars), _define_property(_this, "context", void 0), // Number of stars
        _define_property(_this, "count", void 0), _define_property(_this, "prg", void 0), _define_property(_this, "vao", void 0), _define_property(_this, "fixedCamera", void 0), _this.context = context, _this.fixedCamera = new _tolokoban_tgd__rspack_import_1.TgdCameraPerspective({
            transfo: {
                distance: 0
            },
            near: 0.1,
            far: 2.0,
            fovy: Math.PI / 3
        });
        _this.count = data.length >> 2;
        _this.prg = new _tolokoban_tgd__rspack_import_1.TgdProgram(context.gl, {
            vert: _painter_stars_vert__rspack_import_6,
            frag: _painter_stars_frag__rspack_import_5
        });
        var dataset = new _tolokoban_tgd__rspack_import_1.TgdDataset({
            attStar: "vec4"
        });
        dataset.set("attStar", data);
        _this.vao = new _tolokoban_tgd__rspack_import_1.TgdVertexArray(context.gl, _this.prg, [
            dataset
        ]);
        return _this;
    }
    _create_class(PainterStars, [
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, prg = _this.prg, vao = _this.vao, fixedCamera = _this.fixedCamera;
                var camera = context.camera, gl = context.gl;
                fixedCamera.transfo.orientation = camera.transfo.orientation;
                prg.use();
                prg.uniformMatrix4fv("uniModelViewMatrix", fixedCamera.matrixModelView);
                prg.uniformMatrix4fv("uniProjectionMatrix", fixedCamera.matrixProjection);
                prg.uniform1f("uniVegaSizeInPixels", Math.max(context.width, context.height) * 0.05);
                vao.bind();
                gl.drawArrays(gl.POINTS, 0, this.count);
            }
        },
        {
            key: "delete",
            value: function _delete() {
                this.prg.delete();
                this.vao.delete();
            }
        }
    ]);
    return PainterStars;
} // #end
(_tolokoban_tgd__rspack_import_1.TgdPainter);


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
35924(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _painter_stars_demo__rspack_import_1 = __webpack_require__(48687);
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
        h2: "h2",
        li: "li",
        p: "p",
        pre: "pre",
        span: "span",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Create a custom painter"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_painter_stars_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "How to do it"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Let's see how to create a custom painter by studying an example."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The Painter should paint the stars visible from earth with naked eyes. We use\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "gl.POINTS"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 12,
                        columnNumber: 1
                    }, this),
                    " of different colors, size and brightness. The attribute is a ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "vec4"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 12,
                        columnNumber: 74
                    }, this),
                    "\nvector with:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "x"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                                lineNumber: 15,
                                columnNumber: 3
                            }, this),
                            ": longitude (from 0.0 to 2 PI)"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "y"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                                lineNumber: 16,
                                columnNumber: 3
                            }, this),
                            ": latitude (from -PI / 2 to +PI / 2)"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "z"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                                lineNumber: 17,
                                columnNumber: 3
                            }, this),
                            ": brightness (from 0.02 to 2.0)"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "w"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                                lineNumber: 18,
                                columnNumber: 3
                            }, this),
                            ": color (from 0.0 to 1.0, 0.0 is red and cold and 1.0 is blue and hot)"
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "We start by creating a class that extends ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "TgdPainter"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 20,
                        columnNumber: 43
                    }, this),
                    ":"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 20,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "1",
                            children: [
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "import"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " { ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title class_",
                                    children: "TgdPainter"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ", ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title class_",
                                    children: "TgdContext"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " } ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "from"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-string",
                                    children: "\"@tolokoban/tgd\""
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "3",
                            children: [
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "export"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "class"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title class_",
                                    children: "PainterStars"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "extends"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title class_ inherited__",
                                    children: "TgdPainter"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " {"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "4",
                            children: [
                                "    ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-comment",
                                    children: "// Number of stars"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "5",
                            children: [
                                "    ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "private"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-keyword",
                                    children: "readonly"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-attr",
                                    children: "count"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ": ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-built_in",
                                    children: "number"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "6"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "7",
                            children: [
                                "    ",
                                "/**"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "8",
                            children: "     *"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "9",
                            children: [
                                "     * ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-comment hljs-doctag",
                                    children: "@param"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " data A sequence of 4 floats: longitude, latitude, brightness and color."
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "10",
                            children: "     */"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "11",
                            children: [
                                "    ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title function_",
                                    children: "constructor"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                "("
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "12",
                            children: [
                                "        ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-keyword",
                                    children: "private"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-keyword",
                                    children: "readonly"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-attr",
                                    children: "context"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ": ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-title class_",
                                    children: "TgdContext"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ","
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "13",
                            children: [
                                "        ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-attr",
                                    children: "data"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ": ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-title class_",
                                    children: "Float32Array"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ","
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "14",
                            children: [
                                "    ",
                                ") {"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "15",
                            children: [
                                "        ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-variable language_",
                                    children: "super"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                "()"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "16",
                            children: [
                                "        ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-variable language_",
                                    children: "this"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ".",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-property",
                                    children: "count"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " = data.",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-property",
                                    children: "length"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                " / ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-number",
                                    children: "4"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "17",
                            children: "    }"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "18"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "19",
                            children: [
                                "    ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title function_",
                                    children: "paint"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-attr",
                                    children: "time"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ": ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params hljs-built_in",
                                    children: "number"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                ") {}"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "20"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "21",
                            children: [
                                "    ",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-title function_",
                                    children: "delete"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                                }, this),
                                "(",
                                ") {}"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "code-line numbered-code-line",
                            "data-line-number": "22",
                            children: "}"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 22,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 22,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "We need a vertex shader (",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "painter-stars.vert"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 47,
                        columnNumber: 26
                    }, this),
                    "):"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 47,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-glsl",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-meta",
                            children: "#version 300 es"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "precision"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "mediump"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ";\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "uniform"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "mat4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " uniModelViewMatrix;\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "uniform"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "mat4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " uniProjectionMatrix;\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "in"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " attStar;\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "out"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " varColor;\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "void"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " main() {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " longitude = attStar.x;\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " latitude = attStar.y;\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " brightness = attStar.z;\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " temperature = attStar.w;\n\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec3"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " color = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "mix"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(\n        ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec3"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".5"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "),\n        ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec3"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".5"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "),\n        temperature\n    ) * (",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: ".5"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " + brightness);\n    varColor = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(color, ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1.0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ");\n\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " r = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "cos"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(latitude);\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " z = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "sin"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(latitude);\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " x = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "cos"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(longitude) * r;\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " y = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "sin"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(longitude) * r;\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "gl_Position"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " = uniProjectionMatrix\n        * uniModelViewMatrix\n        * ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(x, y, z, ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1.0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ");\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "gl_Position"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".z = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "gl_Position"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".w;\n\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "gl_PointSize"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "50.0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " * brightness;\n}\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 49,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 49,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "And a fragment one:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 87,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-glsl",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-meta",
                            children: "#version 300 es"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "precision"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "mediump"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "float"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ";\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "in"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " varColor;\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "out"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " FragColor;\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "void"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " main() {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " point = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "2.0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " * ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "gl_PointCoord"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".xy - ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-type",
                            children: "vec2"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1.0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ");\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "if"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " (",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "dot"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(point, point) > ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1.0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ") ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "discard"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ";\n\n    FragColor = varColor;\n}\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 89,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 89,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Let's import the code of the shaders:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 106,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "import"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " vert ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "from"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"./painter-stars.vert\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "import"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " frag ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "from"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"./painter-stars.frag\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 108,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 108,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "And, in the constructor, we create the WebGL Program like this:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 113,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "prg"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " = context.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "programs"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "create"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(\n    {\n        vert,\n        frag,\n    },\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"PainterStars\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ",\n)\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 115,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 115,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Now we need a VertexArrayObject:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 125,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " dataset = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdDataset"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "attStar"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"vec4\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ",\n})\ndataset.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "set"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"attStar\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", data)\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "vao"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " = context.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "createVAO"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "prg"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", [dataset])\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 127,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 127,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "We are now ready to implement the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "paint()"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                        lineNumber: 135,
                        columnNumber: 35
                    }, this),
                    " method:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 135,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "paint"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-params"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ") {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " { context, prg, vao } = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        " { camera, gl } = context\n    prg.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "use"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "()\n    prg.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "uniformMatrix4fv"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"uniModelViewMatrix\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", camera.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "matrixModelView"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ")\n    prg.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "uniformMatrix4fv"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"uniProjectionMatrix\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", camera.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "matrixProjection"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ")\n    vao.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "bind"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "()\n    gl.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "drawArrays"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(gl.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "POINTS"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "0"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "count"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ")\n}\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 137,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 137,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "To finish properly, we need to implement the clean up function:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 149,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "delete"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-params"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ") {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "context"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "programs"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "delete"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "prg"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ")\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "this"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "vao"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "delete"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
                        }, this),
                        "()\n}\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                    lineNumber: 151,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
                lineNumber: 151,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/custom/page.mdx"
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
91681(module) {
module.exports = JSON.parse('{"Alpheratz, Sirrah":[-0.5731661263549379,1.9500563732532645],"Caph":[-0.05707226654021458,2.051110936943736],"Algenib":[-0.8147196948309531,1.909913800457395],"Ankaa":[-1.291194580625405,5.585402672232253],"Fulu":[-0.15550883635269477,2.108008670558751],"Schedar":[-0.10995574287564276,2.119178777771515],"Diphda":[-1.4081316405090252,1.9427259903948884],"Achird":[-0.08813912722571364,2.139773662945048],"Castula":[-0.06422811647339133,2.157226955464991],"MIRACH":[-0.47298422729046335,2.218313479284793],"Wurren":[-1.0770426814057008,5.198114111214712],"Revati":[-0.9578366934944881,2.313608456443683],"Adhil":[-0.29670597283903605,2.244144352214309],"Ruchbah":[-4.1015237421866746e-2,2.2198842756115877],"Lodestar, North Star, Polaris":[0.4618141200776996,2.1516419018586097],"Alpherg":[-0.8103563717009672,2.391275608157431],"Titawin":[-0.3605850234620285,2.303834612632515],"Nembus":[-0.23614304779483278,2.2830651945337825],"Achernar":[-1.0260790672474662,5.0761155965003075],"Torcular":[-0.8976228343006837,2.523920631309],"Baten Kaitos":[-1.1876965559821413,2.8951521632081936],"Segin":[2.8797932657906436e-2,2.2661355007894377],"Mothallah":[-0.5480333851262195,2.419724474964938],"Sheratan":[-0.69254664719135,2.4825563280367344],"Almach":[-0.32393310917014756,2.390402943531434],"Hamal":[-0.6318091892219474,2.523222499608202],"Mira, Mira A":[-1.0119419003063121,2.9277898202204877],"iot Cas AB":[0.10978120995044333,2.305929007734908],"Kaffaljidhma":[-0.8618435846347999,2.9482101724688214],"Lilii Borea":[-0.47298422729046335,2.6427775533698137],"Miram":[-0.05550147021341968,2.42845112122491],"Bharani":[-0.4993386989955777,2.6700046897009253],"Angetenar":[-1.0836749325632793,3.6093408931242736],"Azha":[-0.9653416092780637,3.266383695107388],"Gorgonea Secunda":[-0.2953097094374406,2.5837854246524055],"Menkar":[-0.7956956059842148,3.025004659556572],"Gorgonea Tertia":[-0.29688050576423547,2.611012560983517],"Algol, Algol A, Algol B, Algol C":[-0.26005405854715513,2.600191519621152],"Misam":[-0.19949113350295186,2.5677283955340577],"Gorgonea Quarta":[-0.27454029133870805,2.622008135271081],"Botein":[-0.5609488215909775,2.8379053637427796],"Dalim":[-1.0304423903774522,3.922627493857256],"Zibal":[-0.8955284391982905,3.343701780970737],"Mirfak":[-0.10227629416686772,2.5581290846480886],"Ran":[-0.8384561726580759,3.418401872956094],"Atik":[-0.30962140930379406,2.7988099884981072],"Rana":[-0.8028514559173916,3.4574972482007666],"Celaeno, Celeno":[-0.4141666314982544,2.8979446900113848],"Electra":[-0.4162610266006476,2.900388150964177],"Taygeta, Taygete":[-0.4106759729942658,2.896897492460188],"Maia":[-0.4103269071438669,2.9002136180389773],"Asterope":[-0.4077089132658754,2.898119222936584],"Merope":[-0.4145156973486533,2.9071949350469546],"MOAI 1":[0.12269664641520137,2.4687682269459787],"Alcyone":[-0.4092797095926703,2.908940264298949],"Atlas":[-0.4054399852382828,2.9148743837557296],"Pleione":[-0.4043927876870862,2.914001719129733],"Menkhib, Menkib":[-0.2288126649364566,2.7989845214233062],"Zaurak":[-0.7761479183618784,3.5807174933915666],"Beid":[-0.6700318998406232,3.4787902650750975],"Keid":[-0.6632251157578453,3.5032248746030183],"Prima Hyadum":[-0.4157374278250493,3.1255356244714454],"Secunda Hyadum":[-0.38414696836395196,3.106860601475106],"Beemim":[-0.7719591281570919,4.104490801915064],"Ain":[-0.34766958699727046,3.099704751541929],"Chamukuy":[-0.38414696836395196,3.1477013059717733],"Aldebaran":[-0.3534291735288517,3.158522347334138],"Theemin":[-0.7209955139988575,4.0318851050321],"Sceptrum":[-0.6263986685407649,3.688229775314417],"Tabit":[-0.4026474584350918,3.341432852943144],"Hassaleh":[-0.1075122819228507,2.9773571709771267],"Almaaz":[2.0594885173533087e-2,2.841221489321569],"Saclateni":[-7.504915783575617e-3,2.880142331641043],"Mago":[0.2988003679414292,2.4804619329343414],"Haedus":[0.00471238898038469,2.8859019181726238],"Cursa":[-0.4417428336797648,3.5838590860451562],"Capella":[0.07976154681614087,2.837556297892381],"Rigel":[-0.4406956361285682,3.6519269268729353],"Bellatrix":[-0.27838001569309556,3.4370768959524334],"Elnath":[-0.06527531402458793,3.1065115356247075],"Nihal":[-0.47472955654245763,3.9018580757585233],"Mintaka":[-0.30962140930379406,3.5580282131156404],"Arneb":[-0.43877577395137446,3.856304982281471],"lambda Ori X-5":[-0.21450096507010308,3.41037335839692],"lambda Ori X-3":[-0.20943951023931956,3.40426470601494],"Hatysa":[-0.34173546754048967,3.6568138487785196],"Alnilam":[-0.3008947630438224,3.5815901580175638],"Tianguan":[-0.09843656981248018,3.2409018880282705],"Phact":[-0.5037020221255635,4.168020786687658],"Saiph":[-0.32288591161895097,3.743905778453036],"Wazn":[-0.47228609558966556,4.212352149688314],"Betelgeuse":[-0.15638150097869194,3.4869933125594708],"Gore\'s Nova":[-0.04345869837465881,3.2937853643636985],"Menkalinan":[0.1816887751326097,2.9227283653897045],"Mahasim":[0.11746065865921838,3.042807017926914],"Elkurud":[-0.42341687653382437,4.257556177314967],"Propus":[0.0439822971502571,3.2960542923912914],"Furud":[-0.3391174736624982,4.145506039336932],"Tejat":[0.07278022980816354,3.311238656883642],"Mirzam":[-0.24905848425959082,3.9454913070583815],"Canopus":[-0.4413937678293659,4.558974539134388],"23 H. Cam":[0.46094145545170245,2.349038640259168],"Alhena":[0.07766715171374766,3.4342843691492426],"Plaskett star, Plaskett\'s star":[-5.4105206811824215e-3,3.5931093310807265],"Mebsuta":[0.16807520696705394,3.308097064230052],"Alzirr":[0.07853981633974483,3.503573940453417],"Dog Star, Sirius, Sirius A":[-0.15498523757709648,3.9657371263815158],"Altaleban, Taleban":[-0.36407568196601714,4.540648581988449],"51 H. Cep":[0.48380526865282814,2.202954581867243],"Adhara":[-0.19774580425095753,4.185823145058],"Citala":[-8.377580409572781e-3,3.8173841399619977],"Unurgunite":[-0.17924531417981765,4.174303971994838],"Mekbuda":[0.20769418098732523,3.4164820107789002],"Muliphein":[-0.07696902001294993,3.983714017677057],"Wezen":[-0.14433872913993104,4.16121400260488],"Ahadi":[-0.19687313962496036,4.34604437039108],"Wasat":[0.277332818141899,3.420496268058487],"Aludra":[-0.11327186845443199,4.234517831188643],"Gomeisa":[0.2038544566329377,3.6568138487785196],"Hadir":[-0.20786871391252465,4.463505029050299],"Castor B":[0.3923500158483253,3.271445149938171],"Castor A":[0.3923500158483253,3.271445149938171],"Jishui":[0.42289327775822605,3.2283355174139112],"Procyon, Procyon A":[0.22741640153486112,3.7295940785866826],"Pollux":[0.40858157789187255,3.3550464211086997],"Asmidiske, Azmidi, Azmidiske":[9.948376736367677e-3,4.214272011865508],"Naos":[-0.08220500776893293,4.467693819255085],"Tureis":[0.07679448708775051,4.243768076224212],"Regor":[-0.13421581947836395,4.586725274241099],"Altarf, Tarf":[0.40229839258469297,3.739367922397851],"Piautos":[0.5164429256651221,3.4789647980002973],"Alsciaukat":[0.5993460651348528,3.096039560112741],"Muscida":[0.618370153981591,2.7221900343355556],"Minchir":[0.4417428336797648,3.8870227771165715],"Meleph":[0.56635934227216,3.5964254566595155],"Asellus Borealis":[0.5886995566976873,3.5634387337968225],"Asellus Australis":[0.5742133239061344,3.6306339099986045],"Ashlesha":[0.4979424355939822,3.8522907250018843],"Alsephina":[-0.12863076587198208,4.748691828826171],"Copernicus":[0.6581636609270617,3.434633434999641],"Talitha":[0.7127924665144842,2.9934142000954744],"Acubens":[0.5850343652684993,3.7788123634929227],"Alkaphrah":[0.7265805676052395,3.012961887717811],"Nahn":[0.6920230484157517,3.592934798155527],"Suhail":[0.04921828490624009,4.64152861275372],"Miaplacidus":[-0.2515019452123829,4.991292594853384],"Aspidiske":[-0.1223475805648025,4.86004383510341],"HD 80951AB":[-0.30700341542580256,5.065643620988342],"Intercrus":[0.8040731863937877,3.040712622824521],"Alphard":[0.5070181477043527,4.214795610641106],"Alterf":[0.7829547024446563,3.6074210309470796],"Ukdah":[0.6279694648675597,4.12752914804139],"Subra":[0.7340854833888151,3.920009499979264],"Zhang":[0.5138249317871306,4.384790679785354],"Rasalas":[0.8770279491271507,3.5613443386944295],"Felis":[0.4728096943652639,4.454778382790327],"Regulus":[0.8541641359260248,3.9519490252907605],"Adhafera":[0.9590584239708841,3.669205686467679],"Tania Borealis":[0.9615018849236762,3.0695105554824273],"Tania Australis":[0.9836675664240041,3.1049407392979123],"Praecipua":[1.112298332295986,3.3161255787892263],"Chalawan":[1.1060151469888067,3.0679397591556326],"Alkes":[0.6478662183402951,4.695982885415943],"Merak":[0.9564404300928926,2.603507645199941],"Dubhe":[0.8902924514423075,2.4932028364738996],"Zosma":[1.1664035391078105,3.9133772488216856],"Chertan":[1.1273081638631375,4.107981460419054],"Alula Borealis":[1.2056734472776829,3.3288664823287846],"Giausar":[0.8063421144213803,2.3209388393020594],"Formosa":[1.2447688225223557,4.010766621082969],"Alkafzah, Taiyangshou":[1.1470303844106733,2.623578931597876],"Denebola":[1.2358676433371847,4.3746677701237875],"Zavijava":[1.0602875205865552,4.721115626644662],"Phecda":[1.0712830948741194,2.458121718508814],"Tonatiuh":[0.6967354373961364,2.204699911119237],"Alchiba":[0.6478662183402951,5.072974003846719],"Minkar":[0.6852162643329738,5.071752273370322],"Imai":[0.0661479786505851,5.205095428222689],"Megrez":[1.0370746415350307,2.3137829893688826],"Gienah":[0.7766715171374766,5.0787335903783],"Zaniah":[1.0679669692953302,4.99862297771176],"Ginan":[3.9269908169872414e-2,5.222548720742632],"** STFA 21":[1.4803882715415901,3.930830541341629],"Algorab":[0.8037241205433887,5.157098873792846],"Gacrux":[0.09861110273767963,5.238954815711379],"Chara":[1.314581992602129,2.3753931119642826],"Kraz":[0.686088928958971,5.198812242915509],"Porrima":[1.0704104302481223,5.198463177065111],"La Superba":[1.2505284090539373,2.2069688391468296],"Mimosa":[0.05550147021341968,5.278922855582048],"Tianyi":[0.878424212528746,2.1560052249885953],"Alioth":[1.067443370519732,2.132443280086672],"Minelauva":[1.1562806294462433,5.332504463618275],"Cor Caroli":[1.3747958517959333,2.0645499721840928],"Taiyi":[0.9019861574306695,2.1338395434882673],"Vindemiatrix":[1.2850859282434248,5.451361385679088],"Mizar A":[1.074773753378108,1.9741419169307861],"Mizar B":[1.074773753378108,1.9741419169307861],"Spica":[0.8873253917139172,5.517160298479276],"Alcor":[1.0728538912009145,1.9682077974740053],"Heze":[1.0540043352793755,5.676683392111557],"HD 119361AB":[0.34487706019407954,5.46637121724624],"Alcaid, Alkaid":[1.140049067402696,1.7573720238330903],"Muphrid":[1.2746139527314588,0.09250245035569947],"Agena, Hadar":[0.02181661564992912,5.441413008942721],"Menkent":[0.42027528388023455,5.575628828421085],"Thuban":[0.8894197868163104,1.928937889304133],"Kang":[0.8325220532012952,5.820847588326289],"Syrma":[0.8913396489935042,5.894849548610848],"Arcturus":[1.2061970460532812,0.2642428487519415],"Xuange":[1.1287044272647329,1.5179128504594683],"Khambalia":[0.7723081940074908,5.818927726149094],"Elgafar":[0.9164723902222224,6.025225643734825],"Seginus":[1.154884366044648,1.173908454891386],"Rigel Kentaurus, Rigil Kentaurus":[-1.2391837689159739e-2,5.511400711947694],"Toliman":[-1.2391837689159739e-2,5.511400711947694],"Izar":[1.1306242894419267,0.6873106594353671],"Zubenelgenubi":[0.6633996486830446,5.939879043312302],"Merga":[1.0466739524209994,1.3959143357450647],"Kochab":[0.7068583470577035,1.9661134023716123],"Nekkar":[1.0478956828973955,1.1801916401985657],"Brachium":[0.4995132319207771,5.885599303575279],"I Boo*":[0.9958848711879644,1.4025465869026432],"Zubeneschamali":[0.6846926655573754,6.1439080328704385],"Pherkad Minor":[0.7162831250184728,1.8975219627682351],"Alkalurops":[0.982794901798007,1.0540043352793755],"Pherkad":[0.7127924665144842,1.8929841067130497],"Edasich":[0.8487536152448425,1.6400858980990713],"Nusakan":[0.9705775970340467,0.7956956059842148],"Zubenelhakrabi":[0.5619960191421741,6.135006853685268],"Alphecca":[0.938463538797351,0.7307693578100257],"Unukalhai":[0.7693411342791004,0.24783675378319478],"Chow":[0.8354891129296855,0.4534365396681268],"Gudja":[0.8435176274888594,0.5253441048502933],"Iklil":[0.318871654339364,6.014928201148058],"Fang":[0.3530801076784529,6.0601322287747115],"Dschubba":[0.39252454877352466,6.110397711232148],"Jabbah":[0.3961897402027128,6.189112060497092],"Yed Prior":[0.5619960191421741,0.15446163880149816],"Yed Posterior":[0.5377359425394529,0.1494001839707146],"Alniyat":[0.29670597283903605,6.1315161951812795],"Cujam":[0.6742206900454095,0.5141739976375295],"Athebyne":[0.714712328691678,1.6158258214963503],"Antares":[0.26284658535034605,6.142686302394043],"Kornephoros":[0.7017968922269199,0.6808529412029879],"Marfik":[0.555887366760194,0.2988003679414292],"Paikauhale":[0.22357667718047364,6.135530452460866],"Atria":[-0.26633724385433466,5.611931676862568],"Larawag":[0.11449359893082801,6.08805749680662],"Xamidimura":[0.06824237375297829,6.040933607002773],"Pipirima":[0.06736970912698112,6.042329870404369],"OAO 1653-40":[0.02548180707911721,6.013182871896063],"Sabik":[0.24452062820440557,0.11728612573401895],"Aldhibah":[0.6115633698988131,1.675690614839756],"LSF 1":[-1.9198621771937625e-3,6.082821509050637],"Sarin":[0.5483824509766184,0.8173376887089445],"Lesath":[-3.2114058236695664e-2,6.130818063480481],"Maasym":[0.49637163926718736,0.8635889138867942],"Shaula":[-3.8571776469074684e-2,6.139021110964855],"Rastaban":[0.5813691738393112,1.3889330187370874],"Sargas":[-0.10437068926926091,6.058735965373115],"Rasalhague":[0.3939208121751202,0.6265732014659643],"Cervantes":[-0.2007128639793479,5.935166654331917],"Cebalrai":[0.3000220984178253,0.5098106745075437],"Alruba":[0.5473352534254218,1.422268807450179],"Fuyue":[-0.08621926504851989,6.169738905799955],"Dziban":[0.5415756668938405,1.797165530778561],"Grumium":[0.5276130328778859,1.4864969239235706],"Eltanin":[0.5099852074327431,1.379857306626717],"Alnasl":[-0.07923794804054256,1.6057029118347832e-2],"Yildun":[0.49288098076319864,2.082003264704036],"Polis":[-2.7925268031909273e-2,0.17453292519943295],"Kaus Media":[-0.12479104151759457,0.05235987755982989],"Kaus Australis":[-0.17121679962064373,6.269222673163632],"Alathfar":[0.38048177693476387,1.175130185367782],"Kaus Borealis":[-0.11379546723003028,0.13369222070276565],"Fafnir":[0.47350782606606157,1.6653931722529893],"Vega":[0.335801348083709,1.1770500475449759],"Xihe":[0.30054569719342356,1.1473794502610721],"Sheliak":[0.2579596634447619,1.1028735543352168],"Ainalrami":[-0.18709929581379214,0.2223549467040776],"Nunki":[-0.21694442602289515,0.1668534764906579],"Sulafat":[0.22357667718047364,1.1051424823628095],"Ascella":[-0.26790804018112957,0.11938052083641214],"Polaris Australis":[-0.4836307357276287,5.304230129735967],"Okab":[0.05672320068981571,0.8178612874845428],"Meridiana":[-0.34191000046568915,6.275156792620413],"Albaldah":[-0.23195425759004637,0.277332818141899],"Gumala":[-0.27541295596470516,0.23492131731843677],"Aladfar":[0.22252947962927702,1.2325515177583957],"Altais":[0.4014257279586958,1.7217673070924062],"Arkab Prior":[-0.41765729000224305,6.171658767977149],"Arkab Posterior":[-0.4207988826558328,6.165899181445567],"Rukbat":[-0.4029965242854907,6.243217267308916],"Anser":[5.9341194567807204e-2,1.0295697257514551],"Alsafi":[0.3820525732615587,1.7683675981206546],"Sham":[-0.03735004599267865,0.9503317777109125],"Tarazed":[-0.12356931104119853,0.8504989444968367],"Fawaris":[0.17872171540421936,1.3737486542447366],"Altair":[-0.15550883635269477,0.8332201849020929],"Tyl":[0.3635520831904188,1.7877407528177918],"Libertas":[-0.17191493132144145,0.834441915378489],"Terebellum":[-0.4370304446993801,0.2593559268463574],"Alshain":[-0.19355701404617115,0.8051203839449843],"Prima Giedi":[-0.4310963252425994,0.542622864445037],"Algedi, Giedi":[-0.43301618741979314,0.5427973973702365],"Alshat":[-0.4447098934081552,0.5440191278466325],"Dabih Minor":[-0.45937065912490754,0.5082398781807488],"Dabih, Dabih Major":[-0.4602433237509047,0.508763476956347],"Peacock":[-0.6141813637768045,5.950001952973869],"SADR":[3.2637657012293965e-2,1.3639748104335687],"Aldulfin":[-0.28955012290585924,0.9672614714552574],"Rotanev":[-0.27314402793711257,1.0276498635742612],"Sualocin, Svalocin":[-0.2673844414055313,1.0524335389525807],"Deneb":[0.03490658503988659,1.470963493580821],"Aljanah":[-0.09965830028887622,1.3254030339644938],"Albali":[-0.5253441048502933,0.6576400621514634],"Musica":[-0.38362336958835364,1.024333737995472],"PN Ou 4":[0.13945180723434694,1.7194983790648135],"Kitalpha":[-0.501084028247572,0.9840166322744031],"Alderamin":[0.16004669240788003,1.7627825445142729],"Sadalsuud":[-0.6611307206554521,0.8381071068076771],"Alfirk":[0.24486969405480444,1.876927077594702],"Bunda":[-0.7040658202545126,0.8107054375513661],"Nashira":[-0.779638576865867,0.6283185307179586],"Azelfafage":[-2.2689280275926284e-2,1.6664403698041859],"Enif":[-0.5490805826774161,1.1444123905326817],"Erakis, Herschel\'s Garnet Star":[0.07539822368615504,1.7558012275062955],"Deneb Algedi":[-0.803025988842591,0.6562437987498679],"Aldhanab":[-0.8983209660014814,0.10663961729685355],"Sadalmelik":[-0.7342600163140145,1.0459758207202017],"Alnair":[-0.9157742585214247,6.1086523819801535],"Biham":[-0.675616953447005,1.1765264487693774],"Ancha":[-0.848579082319643,0.9339256827421657],"Sadachbia":[-0.8000589291142007,1.085245728890074],"Situla":[-0.8857545953871222,1.0939723751500459],"Homam":[-0.7096508738608943,1.3763666481227284],"Tiaki":[-1.011418301530714,6.043551600880765],"Matar":[-0.4354596483725852,1.6144295580947547],"Sadalbari":[-0.5333726194094671,1.5826645657084581],"sig Peg A":[-0.7522369076095561,1.4114477660878144],"Skat":[-1.0588912571849598,0.8653342431387886],"Fomalhaut B":[-1.1276572297135363,0.27820548276789614],"Fomalhaut":[-1.13271868454432,0.3576179637336381],"Helvetios":[-0.6061528492176306,1.5718435243460933],"Fumalsamakah":[-0.8658578419143869,1.3751449176463324],"Scheat":[-0.5070181477043527,1.670978225859371],"Markab":[-0.7047639519553103,1.5407766636605942],"Salm":[-0.6040584541152374,1.7018705536196708],"Alkarab":[-0.6171484235051949,1.7200219778404118],"Veritate":[-0.3673918075448064,1.857204857047166],"Errai":[0.2672099084803319,2.0767672769480527]}')

},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9jdXN0b21fcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdWxlX2Nzcy04OTNmZjcuYWRhZjU4MDgwZDIyMzkwOS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9jdXN0b20vXy9wYWludGVyLXN0YXJzLmRlbW8vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2N1c3RvbS9fL3BhaW50ZXItc3RhcnMuZGVtby9wYWludGVyLW5hbWVzLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2N1c3RvbS9fL3BhaW50ZXItc3RhcnMuZGVtby9wYWludGVyLXN0YXJzLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2N1c3RvbS9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyIsImpzb258L2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9wYWludGVyL2N1c3RvbS9fL25hbWVzLmpzb24iXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3BhaW50ZXItc3RhcnMuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiRGV0YWlsICMxXCI6XCJmdW5jdGlvbiBpbml0KGN0eDogVGdkQ29udGV4dCkge1xcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY3R4LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdH0pO1xcblxcdGN0eC5hZGQobmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLCAwLCAwLCAxXSB9KSk7XFxuXFx0Y3R4LnBhaW50KCk7XFxuXFx0dGdkTG9hZEFycmF5QnVmZmVyKGRhdGFVUkwpLnRoZW4oKGJ1ZmYpID0+IHtcXG5cXHRcXHRpZiAoIWJ1ZmYpIHJldHVybjtcXG5cXG5cXHRcXHRjb25zdCBkYXRhID0gbmV3IEZsb2F0MzJBcnJheShidWZmKTtcXG5cXHRcXHRjb25zdCBwYWludGVyID0gbmV3IFBhaW50ZXJTdGFycyhjdHgsIGRhdGEpO1xcblxcdFxcdGN0eC5hZGQoXFxuXFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjdHgsIHtcXG5cXHRcXHRcXHRcXHRibGVuZDogd2ViZ2xQcmVzZXRCbGVuZC5hbHBoYSxcXG5cXHRcXHRcXHRcXHRjaGlsZHJlbjogW25ldyBQYWludGVyTmFtZXMoY3R4KSwgcGFpbnRlcl0sXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0KTtcXG5cXHRcXHRjdHgucGFpbnQoKTtcXG5cXHR9KTtcXG59XCIsXCJDbGFzcyBQYWludGVyU3RhcnNcIjpcImV4cG9ydCBjbGFzcyBQYWludGVyU3RhcnMgZXh0ZW5kcyBUZ2RQYWludGVyIHtcXG5cXHQvLyBOdW1iZXIgb2Ygc3RhcnNcXG5cXHRwcml2YXRlIHJlYWRvbmx5IGNvdW50OiBudW1iZXI7XFxuXFx0cHJpdmF0ZSByZWFkb25seSBwcmc6IFRnZFByb2dyYW07XFxuXFx0cHJpdmF0ZSByZWFkb25seSB2YW86IFRnZFZlcnRleEFycmF5O1xcblxcblxcdHByaXZhdGUgcmVhZG9ubHkgZml4ZWRDYW1lcmEgPSBuZXcgVGdkQ2FtZXJhUGVyc3BlY3RpdmUoe1xcblxcdFxcdHRyYW5zZm86IHsgZGlzdGFuY2U6IDAgfSxcXG5cXHRcXHRuZWFyOiAwLjEsXFxuXFx0XFx0ZmFyOiAyLjAsXFxuXFx0XFx0Zm92eTogTWF0aC5QSSAvIDMsXFxuXFx0fSk7XFxuXFxuXFx0LyoqXFxuXFx0ICogQHBhcmFtIGRhdGEgQSBzZXF1ZW5jZSBvZiA0IGZsb2F0czogbG9uZ2l0dWRlLCBsYXRpdHVkZSwgYnJpZ2h0bmVzcyBhbmQgY29sb3IuXFxuXFx0ICovXFxuXFx0Y29uc3RydWN0b3IoXFxuXFx0XFx0cHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0LFxcblxcdFxcdGRhdGE6IEZsb2F0MzJBcnJheSxcXG5cXHQpIHtcXG5cXHRcXHRzdXBlcigpO1xcblxcdFxcdHRoaXMuY291bnQgPSBkYXRhLmxlbmd0aCA+PiAyO1xcblxcdFxcdHRoaXMucHJnID0gbmV3IFRnZFByb2dyYW0oY29udGV4dC5nbCwge1xcblxcdFxcdFxcdHZlcnQsXFxuXFx0XFx0XFx0ZnJhZyxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoe1xcblxcdFxcdFxcdGF0dFN0YXI6IFxcXCJ2ZWM0XFxcIixcXG5cXHRcXHR9KTtcXG5cXHRcXHRkYXRhc2V0LnNldChcXFwiYXR0U3RhclxcXCIsIGRhdGEpO1xcblxcdFxcdHRoaXMudmFvID0gbmV3IFRnZFZlcnRleEFycmF5KGNvbnRleHQuZ2wsIHRoaXMucHJnLCBbZGF0YXNldF0pO1xcblxcdH1cXG5cXG5cXHRwYWludCgpIHtcXG5cXHRcXHRjb25zdCB7IGNvbnRleHQsIHByZywgdmFvLCBmaXhlZENhbWVyYSB9ID0gdGhpcztcXG5cXHRcXHRjb25zdCB7IGNhbWVyYSwgZ2wgfSA9IGNvbnRleHQ7XFxuXFx0XFx0Zml4ZWRDYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IGNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uO1xcblxcdFxcdHByZy51c2UoKTtcXG5cXHRcXHRwcmcudW5pZm9ybU1hdHJpeDRmdihcXFwidW5pTW9kZWxWaWV3TWF0cml4XFxcIiwgZml4ZWRDYW1lcmEubWF0cml4TW9kZWxWaWV3KTtcXG5cXHRcXHRwcmcudW5pZm9ybU1hdHJpeDRmdihcXFwidW5pUHJvamVjdGlvbk1hdHJpeFxcXCIsIGZpeGVkQ2FtZXJhLm1hdHJpeFByb2plY3Rpb24pO1xcblxcdFxcdHByZy51bmlmb3JtMWYoXFxuXFx0XFx0XFx0XFxcInVuaVZlZ2FTaXplSW5QaXhlbHNcXFwiLFxcblxcdFxcdFxcdE1hdGgubWF4KGNvbnRleHQud2lkdGgsIGNvbnRleHQuaGVpZ2h0KSAqIDAuMDUsXFxuXFx0XFx0KTtcXG5cXHRcXHR2YW8uYmluZCgpO1xcblxcdFxcdGdsLmRyYXdBcnJheXMoZ2wuUE9JTlRTLCAwLCB0aGlzLmNvdW50KTtcXG5cXHR9XFxuXFxuXFx0ZGVsZXRlKCkge1xcblxcdFxcdHRoaXMucHJnLmRlbGV0ZSgpO1xcblxcdFxcdHRoaXMudmFvLmRlbGV0ZSgpO1xcblxcdH1cXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdFRnZENhbWVyYVBlcnNwZWN0aXZlLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkRGF0YXNldCxcXG5cXHR0Z2RMb2FkQXJyYXlCdWZmZXIsXFxuXFx0VGdkUGFpbnRlcixcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFByb2dyYW0sXFxuXFx0VGdkVmVydGV4QXJyYXksXFxuXFx0d2ViZ2xQcmVzZXRCbGVuZCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcbmltcG9ydCBkYXRhVVJMIGZyb20gXFxcIi4uL3N0YXJzLmRhdFxcXCI7XFxuaW1wb3J0IHsgUGFpbnRlck5hbWVzIH0gZnJvbSBcXFwiLi9wYWludGVyLW5hbWVzXFxcIjtcXG5pbXBvcnQgZnJhZyBmcm9tIFxcXCIuL3BhaW50ZXItc3RhcnMuZnJhZ1xcXCI7XFxuaW1wb3J0IHZlcnQgZnJvbSBcXFwiLi9wYWludGVyLXN0YXJzLnZlcnRcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY3R4OiBUZ2RDb250ZXh0KSB7XFxuXFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjdHgsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDEwMDAsXFxuXFx0fSk7XFxuXFx0Y3R4LmFkZChuZXcgVGdkUGFpbnRlckNsZWFyKGN0eCwgeyBjb2xvcjogWzAsIDAsIDAsIDFdIH0pKTtcXG5cXHRjdHgucGFpbnQoKTtcXG5cXHR0Z2RMb2FkQXJyYXlCdWZmZXIoZGF0YVVSTCkudGhlbigoYnVmZikgPT4ge1xcblxcdFxcdGlmICghYnVmZikgcmV0dXJuO1xcblxcblxcdFxcdGNvbnN0IGRhdGEgPSBuZXcgRmxvYXQzMkFycmF5KGJ1ZmYpO1xcblxcdFxcdGNvbnN0IHBhaW50ZXIgPSBuZXcgUGFpbnRlclN0YXJzKGN0eCwgZGF0YSk7XFxuXFx0XFx0Y3R4LmFkZChcXG5cXHRcXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xcblxcdFxcdFxcdFxcdGJsZW5kOiB3ZWJnbFByZXNldEJsZW5kLmFscGhhLFxcblxcdFxcdFxcdFxcdGNoaWxkcmVuOiBbbmV3IFBhaW50ZXJOYW1lcyhjdHgpLCBwYWludGVyXSxcXG5cXHRcXHRcXHR9KSxcXG5cXHRcXHQpO1xcblxcdFxcdGN0eC5wYWludCgpO1xcblxcdH0pO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSAvPjtcXG59XFxuXFxuZXhwb3J0IGNsYXNzIFBhaW50ZXJTdGFycyBleHRlbmRzIFRnZFBhaW50ZXIge1xcblxcdC8vIE51bWJlciBvZiBzdGFyc1xcblxcdHByaXZhdGUgcmVhZG9ubHkgY291bnQ6IG51bWJlcjtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IHByZzogVGdkUHJvZ3JhbTtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IHZhbzogVGdkVmVydGV4QXJyYXk7XFxuXFxuXFx0cHJpdmF0ZSByZWFkb25seSBmaXhlZENhbWVyYSA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7XFxuXFx0XFx0dHJhbnNmbzogeyBkaXN0YW5jZTogMCB9LFxcblxcdFxcdG5lYXI6IDAuMSxcXG5cXHRcXHRmYXI6IDIuMCxcXG5cXHRcXHRmb3Z5OiBNYXRoLlBJIC8gMyxcXG5cXHR9KTtcXG5cXG5cXHQvKipcXG5cXHQgKiBAcGFyYW0gZGF0YSBBIHNlcXVlbmNlIG9mIDQgZmxvYXRzOiBsb25naXR1ZGUsIGxhdGl0dWRlLCBicmlnaHRuZXNzIGFuZCBjb2xvci5cXG5cXHQgKi9cXG5cXHRjb25zdHJ1Y3RvcihcXG5cXHRcXHRwcml2YXRlIHJlYWRvbmx5IGNvbnRleHQ6IFRnZENvbnRleHQsXFxuXFx0XFx0ZGF0YTogRmxvYXQzMkFycmF5LFxcblxcdCkge1xcblxcdFxcdHN1cGVyKCk7XFxuXFx0XFx0dGhpcy5jb3VudCA9IGRhdGEubGVuZ3RoID4+IDI7XFxuXFx0XFx0dGhpcy5wcmcgPSBuZXcgVGdkUHJvZ3JhbShjb250ZXh0LmdsLCB7XFxuXFx0XFx0XFx0dmVydCxcXG5cXHRcXHRcXHRmcmFnLFxcblxcdFxcdH0pO1xcblxcdFxcdGNvbnN0IGRhdGFzZXQgPSBuZXcgVGdkRGF0YXNldCh7XFxuXFx0XFx0XFx0YXR0U3RhcjogXFxcInZlYzRcXFwiLFxcblxcdFxcdH0pO1xcblxcdFxcdGRhdGFzZXQuc2V0KFxcXCJhdHRTdGFyXFxcIiwgZGF0YSk7XFxuXFx0XFx0dGhpcy52YW8gPSBuZXcgVGdkVmVydGV4QXJyYXkoY29udGV4dC5nbCwgdGhpcy5wcmcsIFtkYXRhc2V0XSk7XFxuXFx0fVxcblxcblxcdHBhaW50KCkge1xcblxcdFxcdGNvbnN0IHsgY29udGV4dCwgcHJnLCB2YW8sIGZpeGVkQ2FtZXJhIH0gPSB0aGlzO1xcblxcdFxcdGNvbnN0IHsgY2FtZXJhLCBnbCB9ID0gY29udGV4dDtcXG5cXHRcXHRmaXhlZENhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uID0gY2FtZXJhLnRyYW5zZm8ub3JpZW50YXRpb247XFxuXFx0XFx0cHJnLnVzZSgpO1xcblxcdFxcdHByZy51bmlmb3JtTWF0cml4NGZ2KFxcXCJ1bmlNb2RlbFZpZXdNYXRyaXhcXFwiLCBmaXhlZENhbWVyYS5tYXRyaXhNb2RlbFZpZXcpO1xcblxcdFxcdHByZy51bmlmb3JtTWF0cml4NGZ2KFxcXCJ1bmlQcm9qZWN0aW9uTWF0cml4XFxcIiwgZml4ZWRDYW1lcmEubWF0cml4UHJvamVjdGlvbik7XFxuXFx0XFx0cHJnLnVuaWZvcm0xZihcXG5cXHRcXHRcXHRcXFwidW5pVmVnYVNpemVJblBpeGVsc1xcXCIsXFxuXFx0XFx0XFx0TWF0aC5tYXgoY29udGV4dC53aWR0aCwgY29udGV4dC5oZWlnaHQpICogMC4wNSxcXG5cXHRcXHQpO1xcblxcdFxcdHZhby5iaW5kKCk7XFxuXFx0XFx0Z2wuZHJhd0FycmF5cyhnbC5QT0lOVFMsIDAsIHRoaXMuY291bnQpO1xcblxcdH1cXG5cXG5cXHRkZWxldGUoKSB7XFxuXFx0XFx0dGhpcy5wcmcuZGVsZXRlKCk7XFxuXFx0XFx0dGhpcy52YW8uZGVsZXRlKCk7XFxuXFx0fVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0VGdkQ2FtZXJhUGVyc3BlY3RpdmUsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRGF0YXNldCxcblx0VGdkUGFpbnRlcixcblx0VGdkUHJvZ3JhbSxcblx0VGdkVGV4dHVyZTJELFxuXHRUZ2RWZXJ0ZXhBcnJheSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgeyBhc3NlcnRUeXBlIH0gZnJvbSBcIkB0b2xva29iYW4vdHlwZS1ndWFyZHNcIjtcblxuaW1wb3J0IG5hbWVzIGZyb20gXCIuLi9uYW1lcy5qc29uXCI7XG5pbXBvcnQgZnJhZyBmcm9tIFwiLi9wYWludGVyLW5hbWVzLmZyYWdcIjtcbmltcG9ydCB2ZXJ0IGZyb20gXCIuL3BhaW50ZXItbmFtZXMudmVydFwiO1xuXG5leHBvcnQgY2xhc3MgUGFpbnRlck5hbWVzIGV4dGVuZHMgVGdkUGFpbnRlciB7XG5cdHByaXZhdGUgcmVhZG9ubHkgcHJnOiBUZ2RQcm9ncmFtO1xuXHRwcml2YXRlIHJlYWRvbmx5IHZhbzogVGdkVmVydGV4QXJyYXk7XG5cdHByaXZhdGUgcmVhZG9ubHkgdGV4dHVyZTogVGdkVGV4dHVyZTJEO1xuXHRwcml2YXRlIHJlYWRvbmx5IGNvdW50OiBudW1iZXI7XG5cblx0cHJpdmF0ZSByZWFkb25seSBmaXhlZENhbWVyYSA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7XG5cdFx0dHJhbnNmbzogeyBkaXN0YW5jZTogMCwgcG9zaXRpb246IFswLCAwLCAwXSB9LFxuXHRcdG5lYXI6IDAuMSxcblx0XHRmYXI6IDIuMCxcblx0XHRmb3Z5OiBNYXRoLlBJIC8gMyxcblx0fSk7XG5cblx0Y29uc3RydWN0b3IocHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHRjb25zdCB7IGNhbnZhcywgYXR0TGF0TG5nLCBhdHRVViB9ID0gbWFrZUNhbnZhc0Zvck5hbWVzKCk7XG5cdFx0dGhpcy5jb3VudCA9IGF0dExhdExuZy5sZW5ndGggPj4gMTtcblx0XHR0aGlzLnRleHR1cmUgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpXG5cdFx0XHQuc2V0UGFyYW1zKHtcblx0XHRcdFx0bWFnRmlsdGVyOiBcIkxJTkVBUlwiLFxuXHRcdFx0XHRtaW5GaWx0ZXI6IFwiTElORUFSX01JUE1BUF9MSU5FQVJcIixcblx0XHRcdH0pXG5cdFx0XHQubG9hZEJpdG1hcChjYW52YXMpXG5cdFx0XHQuZ2VuZXJhdGVNaXBtYXAoKTtcblx0XHRjb25zdCBkc09iamVjdCA9IG5ldyBUZ2REYXRhc2V0KHtcblx0XHRcdGF0dENvcm5lcjogXCJ2ZWMyXCIsXG5cdFx0fSk7XG5cdFx0ZHNPYmplY3Quc2V0KFwiYXR0Q29ybmVyXCIsIG5ldyBGbG9hdDMyQXJyYXkoWzAsIDAsIDEsIDAsIDAsIDEsIDEsIDFdKSk7XG5cdFx0Y29uc3QgZHNJbnN0YW5jZSA9IG5ldyBUZ2REYXRhc2V0KFxuXHRcdFx0e1xuXHRcdFx0XHRhdHRMYXRMbmc6IFwidmVjMlwiLFxuXHRcdFx0XHRhdHRVVjogXCJ2ZWMzXCIsXG5cdFx0XHR9LFxuXHRcdFx0eyBkaXZpc29yOiAxIH0sXG5cdFx0KTtcblx0XHRkc0luc3RhbmNlLnNldChcImF0dExhdExuZ1wiLCBuZXcgRmxvYXQzMkFycmF5KGF0dExhdExuZykpO1xuXHRcdGRzSW5zdGFuY2Uuc2V0KFwiYXR0VVZcIiwgbmV3IEZsb2F0MzJBcnJheShhdHRVVikpO1xuXHRcdGNvbnN0IHByZyA9IG5ldyBUZ2RQcm9ncmFtKGNvbnRleHQuZ2wsIHsgdmVydCwgZnJhZyB9KTtcblx0XHRjb25zdCB2YW8gPSBuZXcgVGdkVmVydGV4QXJyYXkoY29udGV4dC5nbCwgcHJnLCBbZHNPYmplY3QsIGRzSW5zdGFuY2VdKTtcblx0XHR0aGlzLnByZyA9IHByZztcblx0XHR0aGlzLnZhbyA9IHZhbztcblx0fVxuXG5cdGRlbGV0ZSgpOiB2b2lkIHtcblx0XHR0aGlzLnZhby5kZWxldGUoKTtcblx0XHR0aGlzLnByZy5kZWxldGUoKTtcblx0XHR0aGlzLnRleHR1cmUuZGVsZXRlKCk7XG5cdH1cblxuXHRwYWludCgpOiB2b2lkIHtcblx0XHRjb25zdCB7IGNvbnRleHQsIHByZywgdmFvLCB0ZXh0dXJlLCBmaXhlZENhbWVyYSB9ID0gdGhpcztcblx0XHRjb25zdCB7IGNhbWVyYSwgZ2wgfSA9IGNvbnRleHQ7XG5cdFx0Zml4ZWRDYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IGNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uO1xuXHRcdHByZy51c2UoKTtcblx0XHRwcmcudW5pZm9ybTFmKFwidW5pQXNwZWN0XCIsIGNvbnRleHQud2lkdGggLyBjb250ZXh0LmhlaWdodCk7XG5cdFx0cHJnLnVuaWZvcm0xZihcInVuaUFzcGVjdEludmVyc2VcIiwgY29udGV4dC5oZWlnaHQgLyBjb250ZXh0LndpZHRoKTtcblx0XHRwcmcudW5pZm9ybU1hdHJpeDRmdihcInVuaU1vZGVsVmlld01hdHJpeFwiLCBmaXhlZENhbWVyYS5tYXRyaXhNb2RlbFZpZXcpO1xuXHRcdHByZy51bmlmb3JtTWF0cml4NGZ2KFwidW5pUHJvamVjdGlvbk1hdHJpeFwiLCBmaXhlZENhbWVyYS5tYXRyaXhQcm9qZWN0aW9uKTtcblx0XHR0ZXh0dXJlLmFjdGl2YXRlKDAsIHByZywgXCJ1bmlUZXh0dXJlXCIpO1xuXHRcdHZhby5iaW5kKCk7XG5cdFx0Z2wuZHJhd0FycmF5c0luc3RhbmNlZChnbC5UUklBTkdMRV9TVFJJUCwgMCwgNCwgdGhpcy5jb3VudCk7XG5cdH1cbn1cblxuLyoqXG4gKiBUaGUgc3RhcnMgbmFtZXMgYXJlIGRyYXduIGluIGEgY2FudmFzIHdoaWNoIGlzIHVzZWQgYXMgYSB0ZXh0dXJlLlxuICovXG5mdW5jdGlvbiBtYWtlQ2FudmFzRm9yTmFtZXMoKToge1xuXHRjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuXHRhdHRMYXRMbmc6IG51bWJlcltdO1xuXHRhdHRVVjogbnVtYmVyW107XG59IHtcblx0Y29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImNhbnZhc1wiKTtcblx0Y29uc3QgY29udGV4dCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIik7XG5cdGlmICghY29udGV4dCkgdGhyb3cgbmV3IEVycm9yKFwiVW5hYmxlIHRvIGdldCBDb250ZXh0IDJEIVwiKTtcblxuXHRhc3NlcnRUeXBlKG5hbWVzLCBbXCJtYXBcIiwgW1wiYXJyYXlcIiwgXCJudW1iZXJcIiwgeyBtaW46IDIsIG1heDogMiB9XV0pO1xuXHRjb25zdCBhdHRMYXRMbmc6IG51bWJlcltdID0gW107XG5cdGNvbnN0IGF0dFVWOiBudW1iZXJbXSA9IFtdO1xuXHRjb25zdCB3ID0gMjA0ODtcblx0Y29uc3QgaCA9IDEwMjQ7XG5cdGNvbnN0IHNwYWNlID0gODtcblx0Y2FudmFzLndpZHRoID0gdztcblx0Y2FudmFzLmhlaWdodCA9IGg7XG5cdGNvbnRleHQuY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xuXHRjb250ZXh0LmZvbnQgPSBcIjMwcHggc2Fucy1zZXJpZlwiO1xuXHRjb250ZXh0LnRleHRCYXNlbGluZSA9IFwibWlkZGxlXCI7XG5cdGNvbnRleHQuZmlsbFN0eWxlID0gXCIjMGYwXCI7XG5cdGxldCB4ID0gMTtcblx0bGV0IHkgPSAxNjtcblx0Zm9yIChjb25zdCBuYW1lIG9mIE9iamVjdC5rZXlzKG5hbWVzKSBhcyBBcnJheTxrZXlvZiB0eXBlb2YgbmFtZXM+KSB7XG5cdFx0Y29uc3QgbWVhc3VyZSA9IGNvbnRleHQubWVhc3VyZVRleHQobmFtZSk7XG5cdFx0aWYgKHggKyBtZWFzdXJlLndpZHRoID4gdyAtIHNwYWNlKSB7XG5cdFx0XHR4ID0gMTtcblx0XHRcdHkgKz0gMzI7XG5cdFx0fVxuXHRcdGNvbnN0IGNvb3JkcyA9IG5hbWVzW25hbWVdO1xuXHRcdGlmICghY29vcmRzKSBjb250aW51ZTtcblxuXHRcdGF0dExhdExuZy5wdXNoKC4uLmNvb3Jkcyk7XG5cdFx0YXR0VVYucHVzaCh4IC8gdywgKHkgLSAxNikgLyBoLCAobWVhc3VyZS53aWR0aCArIHNwYWNlIC8gMikgLyB3KTtcblx0XHRjb250ZXh0LmZpbGxUZXh0KG5hbWUsIHgsIHkpO1xuXHRcdHggKz0gbWVhc3VyZS53aWR0aCArIHNwYWNlO1xuXHR9XG5cdHJldHVybiB7IGNhbnZhcywgYXR0TGF0TG5nLCBhdHRVViB9O1xufVxuIiwiaW1wb3J0IHtcblx0VGdkQ2FtZXJhUGVyc3BlY3RpdmUsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2REYXRhc2V0LFxuXHR0Z2RMb2FkQXJyYXlCdWZmZXIsXG5cdFRnZFBhaW50ZXIsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHRUZ2RQcm9ncmFtLFxuXHRUZ2RWZXJ0ZXhBcnJheSxcblx0d2ViZ2xQcmVzZXRCbGVuZCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcbmltcG9ydCBkYXRhVVJMIGZyb20gXCIuLi9zdGFycy5kYXRcIjtcbmltcG9ydCB7IFBhaW50ZXJOYW1lcyB9IGZyb20gXCIuL3BhaW50ZXItbmFtZXNcIjtcbmltcG9ydCBmcmFnIGZyb20gXCIuL3BhaW50ZXItc3RhcnMuZnJhZ1wiO1xuaW1wb3J0IHZlcnQgZnJvbSBcIi4vcGFpbnRlci1zdGFycy52ZXJ0XCI7XG5cbi8vICNiZWdpblxuZnVuY3Rpb24gaW5pdChjdHg6IFRnZENvbnRleHQpIHtcblx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjdHgsIHtcblx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdH0pO1xuXHRjdHguYWRkKG5ldyBUZ2RQYWludGVyQ2xlYXIoY3R4LCB7IGNvbG9yOiBbMCwgMCwgMCwgMV0gfSkpO1xuXHRjdHgucGFpbnQoKTtcblx0dGdkTG9hZEFycmF5QnVmZmVyKGRhdGFVUkwpLnRoZW4oKGJ1ZmYpID0+IHtcblx0XHRpZiAoIWJ1ZmYpIHJldHVybjtcblxuXHRcdGNvbnN0IGRhdGEgPSBuZXcgRmxvYXQzMkFycmF5KGJ1ZmYpO1xuXHRcdGNvbnN0IHBhaW50ZXIgPSBuZXcgUGFpbnRlclN0YXJzKGN0eCwgZGF0YSk7XG5cdFx0Y3R4LmFkZChcblx0XHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY3R4LCB7XG5cdFx0XHRcdGJsZW5kOiB3ZWJnbFByZXNldEJsZW5kLmFscGhhLFxuXHRcdFx0XHRjaGlsZHJlbjogW25ldyBQYWludGVyTmFtZXMoY3R4KSwgcGFpbnRlcl0sXG5cdFx0XHR9KSxcblx0XHQpO1xuXHRcdGN0eC5wYWludCgpO1xuXHR9KTtcbn1cbi8vICNlbmRcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IC8+O1xufVxuXG4vLyAjYmVnaW4gQ2xhc3MgUGFpbnRlclN0YXJzXG5leHBvcnQgY2xhc3MgUGFpbnRlclN0YXJzIGV4dGVuZHMgVGdkUGFpbnRlciB7XG5cdC8vIE51bWJlciBvZiBzdGFyc1xuXHRwcml2YXRlIHJlYWRvbmx5IGNvdW50OiBudW1iZXI7XG5cdHByaXZhdGUgcmVhZG9ubHkgcHJnOiBUZ2RQcm9ncmFtO1xuXHRwcml2YXRlIHJlYWRvbmx5IHZhbzogVGdkVmVydGV4QXJyYXk7XG5cblx0cHJpdmF0ZSByZWFkb25seSBmaXhlZENhbWVyYSA9IG5ldyBUZ2RDYW1lcmFQZXJzcGVjdGl2ZSh7XG5cdFx0dHJhbnNmbzogeyBkaXN0YW5jZTogMCB9LFxuXHRcdG5lYXI6IDAuMSxcblx0XHRmYXI6IDIuMCxcblx0XHRmb3Z5OiBNYXRoLlBJIC8gMyxcblx0fSk7XG5cblx0LyoqXG5cdCAqIEBwYXJhbSBkYXRhIEEgc2VxdWVuY2Ugb2YgNCBmbG9hdHM6IGxvbmdpdHVkZSwgbGF0aXR1ZGUsIGJyaWdodG5lc3MgYW5kIGNvbG9yLlxuXHQgKi9cblx0Y29uc3RydWN0b3IoXG5cdFx0cHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0LFxuXHRcdGRhdGE6IEZsb2F0MzJBcnJheSxcblx0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLmNvdW50ID0gZGF0YS5sZW5ndGggPj4gMjtcblx0XHR0aGlzLnByZyA9IG5ldyBUZ2RQcm9ncmFtKGNvbnRleHQuZ2wsIHtcblx0XHRcdHZlcnQsXG5cdFx0XHRmcmFnLFxuXHRcdH0pO1xuXHRcdGNvbnN0IGRhdGFzZXQgPSBuZXcgVGdkRGF0YXNldCh7XG5cdFx0XHRhdHRTdGFyOiBcInZlYzRcIixcblx0XHR9KTtcblx0XHRkYXRhc2V0LnNldChcImF0dFN0YXJcIiwgZGF0YSk7XG5cdFx0dGhpcy52YW8gPSBuZXcgVGdkVmVydGV4QXJyYXkoY29udGV4dC5nbCwgdGhpcy5wcmcsIFtkYXRhc2V0XSk7XG5cdH1cblxuXHRwYWludCgpIHtcblx0XHRjb25zdCB7IGNvbnRleHQsIHByZywgdmFvLCBmaXhlZENhbWVyYSB9ID0gdGhpcztcblx0XHRjb25zdCB7IGNhbWVyYSwgZ2wgfSA9IGNvbnRleHQ7XG5cdFx0Zml4ZWRDYW1lcmEudHJhbnNmby5vcmllbnRhdGlvbiA9IGNhbWVyYS50cmFuc2ZvLm9yaWVudGF0aW9uO1xuXHRcdHByZy51c2UoKTtcblx0XHRwcmcudW5pZm9ybU1hdHJpeDRmdihcInVuaU1vZGVsVmlld01hdHJpeFwiLCBmaXhlZENhbWVyYS5tYXRyaXhNb2RlbFZpZXcpO1xuXHRcdHByZy51bmlmb3JtTWF0cml4NGZ2KFwidW5pUHJvamVjdGlvbk1hdHJpeFwiLCBmaXhlZENhbWVyYS5tYXRyaXhQcm9qZWN0aW9uKTtcblx0XHRwcmcudW5pZm9ybTFmKFxuXHRcdFx0XCJ1bmlWZWdhU2l6ZUluUGl4ZWxzXCIsXG5cdFx0XHRNYXRoLm1heChjb250ZXh0LndpZHRoLCBjb250ZXh0LmhlaWdodCkgKiAwLjA1LFxuXHRcdCk7XG5cdFx0dmFvLmJpbmQoKTtcblx0XHRnbC5kcmF3QXJyYXlzKGdsLlBPSU5UUywgMCwgdGhpcy5jb3VudCk7XG5cdH1cblxuXHRkZWxldGUoKSB7XG5cdFx0dGhpcy5wcmcuZGVsZXRlKCk7XG5cdFx0dGhpcy52YW8uZGVsZXRlKCk7XG5cdH1cbn1cbi8vICNlbmRcbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiIsIm1vZHVsZS5leHBvcnRzID0gSlNPTi5wYXJzZSgne1wiQWxwaGVyYXR6LCBTaXJyYWhcIjpbLTAuNTczMTY2MTI2MzU0OTM3OSwxLjk1MDA1NjM3MzI1MzI2NDVdLFwiQ2FwaFwiOlstMC4wNTcwNzIyNjY1NDAyMTQ1OCwyLjA1MTExMDkzNjk0MzczNl0sXCJBbGdlbmliXCI6Wy0wLjgxNDcxOTY5NDgzMDk1MzEsMS45MDk5MTM4MDA0NTczOTVdLFwiQW5rYWFcIjpbLTEuMjkxMTk0NTgwNjI1NDA1LDUuNTg1NDAyNjcyMjMyMjUzXSxcIkZ1bHVcIjpbLTAuMTU1NTA4ODM2MzUyNjk0NzcsMi4xMDgwMDg2NzA1NTg3NTFdLFwiU2NoZWRhclwiOlstMC4xMDk5NTU3NDI4NzU2NDI3NiwyLjExOTE3ODc3Nzc3MTUxNV0sXCJEaXBoZGFcIjpbLTEuNDA4MTMxNjQwNTA5MDI1MiwxLjk0MjcyNTk5MDM5NDg4ODRdLFwiQWNoaXJkXCI6Wy0wLjA4ODEzOTEyNzIyNTcxMzY0LDIuMTM5NzczNjYyOTQ1MDQ4XSxcIkNhc3R1bGFcIjpbLTAuMDY0MjI4MTE2NDczMzkxMzMsMi4xNTcyMjY5NTU0NjQ5OTFdLFwiTUlSQUNIXCI6Wy0wLjQ3Mjk4NDIyNzI5MDQ2MzM1LDIuMjE4MzEzNDc5Mjg0NzkzXSxcIld1cnJlblwiOlstMS4wNzcwNDI2ODE0MDU3MDA4LDUuMTk4MTE0MTExMjE0NzEyXSxcIlJldmF0aVwiOlstMC45NTc4MzY2OTM0OTQ0ODgxLDIuMzEzNjA4NDU2NDQzNjgzXSxcIkFkaGlsXCI6Wy0wLjI5NjcwNTk3MjgzOTAzNjA1LDIuMjQ0MTQ0MzUyMjE0MzA5XSxcIlJ1Y2hiYWhcIjpbLTQuMTAxNTIzNzQyMTg2Njc0NmUtMiwyLjIxOTg4NDI3NTYxMTU4NzddLFwiTG9kZXN0YXIsIE5vcnRoIFN0YXIsIFBvbGFyaXNcIjpbMC40NjE4MTQxMjAwNzc2OTk2LDIuMTUxNjQxOTAxODU4NjA5N10sXCJBbHBoZXJnXCI6Wy0wLjgxMDM1NjM3MTcwMDk2NzIsMi4zOTEyNzU2MDgxNTc0MzFdLFwiVGl0YXdpblwiOlstMC4zNjA1ODUwMjM0NjIwMjg1LDIuMzAzODM0NjEyNjMyNTE1XSxcIk5lbWJ1c1wiOlstMC4yMzYxNDMwNDc3OTQ4MzI3OCwyLjI4MzA2NTE5NDUzMzc4MjVdLFwiQWNoZXJuYXJcIjpbLTEuMDI2MDc5MDY3MjQ3NDY2Miw1LjA3NjExNTU5NjUwMDMwNzVdLFwiVG9yY3VsYXJcIjpbLTAuODk3NjIyODM0MzAwNjgzNywyLjUyMzkyMDYzMTMwOV0sXCJCYXRlbiBLYWl0b3NcIjpbLTEuMTg3Njk2NTU1OTgyMTQxMywyLjg5NTE1MjE2MzIwODE5MzZdLFwiU2VnaW5cIjpbMi44Nzk3OTMyNjU3OTA2NDM2ZS0yLDIuMjY2MTM1NTAwNzg5NDM3N10sXCJNb3RoYWxsYWhcIjpbLTAuNTQ4MDMzMzg1MTI2MjE5NSwyLjQxOTcyNDQ3NDk2NDkzOF0sXCJTaGVyYXRhblwiOlstMC42OTI1NDY2NDcxOTEzNSwyLjQ4MjU1NjMyODAzNjczNDRdLFwiQWxtYWNoXCI6Wy0wLjMyMzkzMzEwOTE3MDE0NzU2LDIuMzkwNDAyOTQzNTMxNDM0XSxcIkhhbWFsXCI6Wy0wLjYzMTgwOTE4OTIyMTk0NzQsMi41MjMyMjI0OTk2MDgyMDJdLFwiTWlyYSwgTWlyYSBBXCI6Wy0xLjAxMTk0MTkwMDMwNjMxMjEsMi45Mjc3ODk4MjAyMjA0ODc3XSxcImlvdCBDYXMgQUJcIjpbMC4xMDk3ODEyMDk5NTA0NDMzMywyLjMwNTkyOTAwNzczNDkwOF0sXCJLYWZmYWxqaWRobWFcIjpbLTAuODYxODQzNTg0NjM0Nzk5OSwyLjk0ODIxMDE3MjQ2ODgyMTRdLFwiTGlsaWkgQm9yZWFcIjpbLTAuNDcyOTg0MjI3MjkwNDYzMzUsMi42NDI3Nzc1NTMzNjk4MTM3XSxcIk1pcmFtXCI6Wy0wLjA1NTUwMTQ3MDIxMzQxOTY4LDIuNDI4NDUxMTIxMjI0OTFdLFwiQmhhcmFuaVwiOlstMC40OTkzMzg2OTg5OTU1Nzc3LDIuNjcwMDA0Njg5NzAwOTI1M10sXCJBbmdldGVuYXJcIjpbLTEuMDgzNjc0OTMyNTYzMjc5MywzLjYwOTM0MDg5MzEyNDI3MzZdLFwiQXpoYVwiOlstMC45NjUzNDE2MDkyNzgwNjM3LDMuMjY2MzgzNjk1MTA3Mzg4XSxcIkdvcmdvbmVhIFNlY3VuZGFcIjpbLTAuMjk1MzA5NzA5NDM3NDQwNiwyLjU4Mzc4NTQyNDY1MjQwNTVdLFwiTWVua2FyXCI6Wy0wLjc5NTY5NTYwNTk4NDIxNDgsMy4wMjUwMDQ2NTk1NTY1NzJdLFwiR29yZ29uZWEgVGVydGlhXCI6Wy0wLjI5Njg4MDUwNTc2NDIzNTQ3LDIuNjExMDEyNTYwOTgzNTE3XSxcIkFsZ29sLCBBbGdvbCBBLCBBbGdvbCBCLCBBbGdvbCBDXCI6Wy0wLjI2MDA1NDA1ODU0NzE1NTEzLDIuNjAwMTkxNTE5NjIxMTUyXSxcIk1pc2FtXCI6Wy0wLjE5OTQ5MTEzMzUwMjk1MTg2LDIuNTY3NzI4Mzk1NTM0MDU3N10sXCJHb3Jnb25lYSBRdWFydGFcIjpbLTAuMjc0NTQwMjkxMzM4NzA4MDUsMi42MjIwMDgxMzUyNzEwODFdLFwiQm90ZWluXCI6Wy0wLjU2MDk0ODgyMTU5MDk3NzUsMi44Mzc5MDUzNjM3NDI3Nzk2XSxcIkRhbGltXCI6Wy0xLjAzMDQ0MjM5MDM3NzQ1MjIsMy45MjI2Mjc0OTM4NTcyNTZdLFwiWmliYWxcIjpbLTAuODk1NTI4NDM5MTk4MjkwNSwzLjM0MzcwMTc4MDk3MDczN10sXCJNaXJmYWtcIjpbLTAuMTAyMjc2Mjk0MTY2ODY3NzIsMi41NTgxMjkwODQ2NDgwODg2XSxcIlJhblwiOlstMC44Mzg0NTYxNzI2NTgwNzU5LDMuNDE4NDAxODcyOTU2MDk0XSxcIkF0aWtcIjpbLTAuMzA5NjIxNDA5MzAzNzk0MDYsMi43OTg4MDk5ODg0OTgxMDcyXSxcIlJhbmFcIjpbLTAuODAyODUxNDU1OTE3MzkxNiwzLjQ1NzQ5NzI0ODIwMDc2NjZdLFwiQ2VsYWVubywgQ2VsZW5vXCI6Wy0wLjQxNDE2NjYzMTQ5ODI1NDQsMi44OTc5NDQ2OTAwMTEzODQ4XSxcIkVsZWN0cmFcIjpbLTAuNDE2MjYxMDI2NjAwNjQ3NiwyLjkwMDM4ODE1MDk2NDE3N10sXCJUYXlnZXRhLCBUYXlnZXRlXCI6Wy0wLjQxMDY3NTk3Mjk5NDI2NTgsMi44OTY4OTc0OTI0NjAxODhdLFwiTWFpYVwiOlstMC40MTAzMjY5MDcxNDM4NjY5LDIuOTAwMjEzNjE4MDM4OTc3M10sXCJBc3Rlcm9wZVwiOlstMC40MDc3MDg5MTMyNjU4NzU0LDIuODk4MTE5MjIyOTM2NTg0XSxcIk1lcm9wZVwiOlstMC40MTQ1MTU2OTczNDg2NTMzLDIuOTA3MTk0OTM1MDQ2OTU0Nl0sXCJNT0FJIDFcIjpbMC4xMjI2OTY2NDY0MTUyMDEzNywyLjQ2ODc2ODIyNjk0NTk3ODddLFwiQWxjeW9uZVwiOlstMC40MDkyNzk3MDk1OTI2NzAzLDIuOTA4OTQwMjY0Mjk4OTQ5XSxcIkF0bGFzXCI6Wy0wLjQwNTQzOTk4NTIzODI4MjgsMi45MTQ4NzQzODM3NTU3Mjk2XSxcIlBsZWlvbmVcIjpbLTAuNDA0MzkyNzg3Njg3MDg2MiwyLjkxNDAwMTcxOTEyOTczM10sXCJNZW5raGliLCBNZW5raWJcIjpbLTAuMjI4ODEyNjY0OTM2NDU2NiwyLjc5ODk4NDUyMTQyMzMwNjJdLFwiWmF1cmFrXCI6Wy0wLjc3NjE0NzkxODM2MTg3ODQsMy41ODA3MTc0OTMzOTE1NjY2XSxcIkJlaWRcIjpbLTAuNjcwMDMxODk5ODQwNjIzMiwzLjQ3ODc5MDI2NTA3NTA5NzVdLFwiS2VpZFwiOlstMC42NjMyMjUxMTU3NTc4NDUzLDMuNTAzMjI0ODc0NjAzMDE4M10sXCJQcmltYSBIeWFkdW1cIjpbLTAuNDE1NzM3NDI3ODI1MDQ5MywzLjEyNTUzNTYyNDQ3MTQ0NTRdLFwiU2VjdW5kYSBIeWFkdW1cIjpbLTAuMzg0MTQ2OTY4MzYzOTUxOTYsMy4xMDY4NjA2MDE0NzUxMDZdLFwiQmVlbWltXCI6Wy0wLjc3MTk1OTEyODE1NzA5MTksNC4xMDQ0OTA4MDE5MTUwNjRdLFwiQWluXCI6Wy0wLjM0NzY2OTU4Njk5NzI3MDQ2LDMuMDk5NzA0NzUxNTQxOTI5XSxcIkNoYW11a3V5XCI6Wy0wLjM4NDE0Njk2ODM2Mzk1MTk2LDMuMTQ3NzAxMzA1OTcxNzczM10sXCJBbGRlYmFyYW5cIjpbLTAuMzUzNDI5MTczNTI4ODUxNywzLjE1ODUyMjM0NzMzNDEzOF0sXCJUaGVlbWluXCI6Wy0wLjcyMDk5NTUxMzk5ODg1NzUsNC4wMzE4ODUxMDUwMzIxXSxcIlNjZXB0cnVtXCI6Wy0wLjYyNjM5ODY2ODU0MDc2NDksMy42ODgyMjk3NzUzMTQ0MTddLFwiVGFiaXRcIjpbLTAuNDAyNjQ3NDU4NDM1MDkxOCwzLjM0MTQzMjg1Mjk0MzE0NF0sXCJIYXNzYWxlaFwiOlstMC4xMDc1MTIyODE5MjI4NTA3LDIuOTc3MzU3MTcwOTc3MTI2N10sXCJBbG1hYXpcIjpbMi4wNTk0ODg1MTczNTMzMDg3ZS0yLDIuODQxMjIxNDg5MzIxNTY5XSxcIlNhY2xhdGVuaVwiOlstNy41MDQ5MTU3ODM1NzU2MTdlLTMsMi44ODAxNDIzMzE2NDEwNDNdLFwiTWFnb1wiOlswLjI5ODgwMDM2Nzk0MTQyOTIsMi40ODA0NjE5MzI5MzQzNDE0XSxcIkhhZWR1c1wiOlswLjAwNDcxMjM4ODk4MDM4NDY5LDIuODg1OTAxOTE4MTcyNjIzOF0sXCJDdXJzYVwiOlstMC40NDE3NDI4MzM2Nzk3NjQ4LDMuNTgzODU5MDg2MDQ1MTU2Ml0sXCJDYXBlbGxhXCI6WzAuMDc5NzYxNTQ2ODE2MTQwODcsMi44Mzc1NTYyOTc4OTIzODFdLFwiUmlnZWxcIjpbLTAuNDQwNjk1NjM2MTI4NTY4MiwzLjY1MTkyNjkyNjg3MjkzNTNdLFwiQmVsbGF0cml4XCI6Wy0wLjI3ODM4MDAxNTY5MzA5NTU2LDMuNDM3MDc2ODk1OTUyNDMzNF0sXCJFbG5hdGhcIjpbLTAuMDY1Mjc1MzE0MDI0NTg3OTMsMy4xMDY1MTE1MzU2MjQ3MDc1XSxcIk5paGFsXCI6Wy0wLjQ3NDcyOTU1NjU0MjQ1NzYzLDMuOTAxODU4MDc1NzU4NTIzM10sXCJNaW50YWthXCI6Wy0wLjMwOTYyMTQwOTMwMzc5NDA2LDMuNTU4MDI4MjEzMTE1NjQwNF0sXCJBcm5lYlwiOlstMC40Mzg3NzU3NzM5NTEzNzQ0NiwzLjg1NjMwNDk4MjI4MTQ3MV0sXCJsYW1iZGEgT3JpIFgtNVwiOlstMC4yMTQ1MDA5NjUwNzAxMDMwOCwzLjQxMDM3MzM1ODM5NjkyXSxcImxhbWJkYSBPcmkgWC0zXCI6Wy0wLjIwOTQzOTUxMDIzOTMxOTU2LDMuNDA0MjY0NzA2MDE0OTRdLFwiSGF0eXNhXCI6Wy0wLjM0MTczNTQ2NzU0MDQ4OTY3LDMuNjU2ODEzODQ4Nzc4NTE5Nl0sXCJBbG5pbGFtXCI6Wy0wLjMwMDg5NDc2MzA0MzgyMjQsMy41ODE1OTAxNTgwMTc1NjM4XSxcIlRpYW5ndWFuXCI6Wy0wLjA5ODQzNjU2OTgxMjQ4MDE4LDMuMjQwOTAxODg4MDI4MjcwNV0sXCJQaGFjdFwiOlstMC41MDM3MDIwMjIxMjU1NjM1LDQuMTY4MDIwNzg2Njg3NjU4XSxcIlNhaXBoXCI6Wy0wLjMyMjg4NTkxMTYxODk1MDk3LDMuNzQzOTA1Nzc4NDUzMDM2XSxcIldhem5cIjpbLTAuNDcyMjg2MDk1NTg5NjY1NTYsNC4yMTIzNTIxNDk2ODgzMTRdLFwiQmV0ZWxnZXVzZVwiOlstMC4xNTYzODE1MDA5Nzg2OTE5NCwzLjQ4Njk5MzMxMjU1OTQ3MDhdLFwiR29yZVxcJ3MgTm92YVwiOlstMC4wNDM0NTg2OTgzNzQ2NTg4MSwzLjI5Mzc4NTM2NDM2MzY5ODVdLFwiTWVua2FsaW5hblwiOlswLjE4MTY4ODc3NTEzMjYwOTcsMi45MjI3MjgzNjUzODk3MDQ1XSxcIk1haGFzaW1cIjpbMC4xMTc0NjA2NTg2NTkyMTgzOCwzLjA0MjgwNzAxNzkyNjkxNF0sXCJFbGt1cnVkXCI6Wy0wLjQyMzQxNjg3NjUzMzgyNDM3LDQuMjU3NTU2MTc3MzE0OTY3XSxcIlByb3B1c1wiOlswLjA0Mzk4MjI5NzE1MDI1NzEsMy4yOTYwNTQyOTIzOTEyOTE0XSxcIkZ1cnVkXCI6Wy0wLjMzOTExNzQ3MzY2MjQ5ODIsNC4xNDU1MDYwMzkzMzY5MzJdLFwiVGVqYXRcIjpbMC4wNzI3ODAyMjk4MDgxNjM1NCwzLjMxMTIzODY1Njg4MzY0Ml0sXCJNaXJ6YW1cIjpbLTAuMjQ5MDU4NDg0MjU5NTkwODIsMy45NDU0OTEzMDcwNTgzODE1XSxcIkNhbm9wdXNcIjpbLTAuNDQxMzkzNzY3ODI5MzY1OSw0LjU1ODk3NDUzOTEzNDM4OF0sXCIyMyBILiBDYW1cIjpbMC40NjA5NDE0NTU0NTE3MDI0NSwyLjM0OTAzODY0MDI1OTE2OF0sXCJBbGhlbmFcIjpbMC4wNzc2NjcxNTE3MTM3NDc2NiwzLjQzNDI4NDM2OTE0OTI0MjZdLFwiUGxhc2tldHQgc3RhciwgUGxhc2tldHRcXCdzIHN0YXJcIjpbLTUuNDEwNTIwNjgxMTgyNDIxNWUtMywzLjU5MzEwOTMzMTA4MDcyNjVdLFwiTWVic3V0YVwiOlswLjE2ODA3NTIwNjk2NzA1Mzk0LDMuMzA4MDk3MDY0MjMwMDUyXSxcIkFsemlyclwiOlswLjA3ODUzOTgxNjMzOTc0NDgzLDMuNTAzNTczOTQwNDUzNDE3XSxcIkRvZyBTdGFyLCBTaXJpdXMsIFNpcml1cyBBXCI6Wy0wLjE1NDk4NTIzNzU3NzA5NjQ4LDMuOTY1NzM3MTI2MzgxNTE1OF0sXCJBbHRhbGViYW4sIFRhbGViYW5cIjpbLTAuMzY0MDc1NjgxOTY2MDE3MTQsNC41NDA2NDg1ODE5ODg0NDldLFwiNTEgSC4gQ2VwXCI6WzAuNDgzODA1MjY4NjUyODI4MTQsMi4yMDI5NTQ1ODE4NjcyNDNdLFwiQWRoYXJhXCI6Wy0wLjE5Nzc0NTgwNDI1MDk1NzUzLDQuMTg1ODIzMTQ1MDU4XSxcIkNpdGFsYVwiOlstOC4zNzc1ODA0MDk1NzI3ODFlLTMsMy44MTczODQxMzk5NjE5OTc3XSxcIlVudXJndW5pdGVcIjpbLTAuMTc5MjQ1MzE0MTc5ODE3NjUsNC4xNzQzMDM5NzE5OTQ4MzhdLFwiTWVrYnVkYVwiOlswLjIwNzY5NDE4MDk4NzMyNTIzLDMuNDE2NDgyMDEwNzc4OTAwMl0sXCJNdWxpcGhlaW5cIjpbLTAuMDc2OTY5MDIwMDEyOTQ5OTMsMy45ODM3MTQwMTc2NzcwNTddLFwiV2V6ZW5cIjpbLTAuMTQ0MzM4NzI5MTM5OTMxMDQsNC4xNjEyMTQwMDI2MDQ4OF0sXCJBaGFkaVwiOlstMC4xOTY4NzMxMzk2MjQ5NjAzNiw0LjM0NjA0NDM3MDM5MTA4XSxcIldhc2F0XCI6WzAuMjc3MzMyODE4MTQxODk5LDMuNDIwNDk2MjY4MDU4NDg3XSxcIkFsdWRyYVwiOlstMC4xMTMyNzE4Njg0NTQ0MzE5OSw0LjIzNDUxNzgzMTE4ODY0M10sXCJHb21laXNhXCI6WzAuMjAzODU0NDU2NjMyOTM3NywzLjY1NjgxMzg0ODc3ODUxOTZdLFwiSGFkaXJcIjpbLTAuMjA3ODY4NzEzOTEyNTI0NjUsNC40NjM1MDUwMjkwNTAyOTldLFwiQ2FzdG9yIEJcIjpbMC4zOTIzNTAwMTU4NDgzMjUzLDMuMjcxNDQ1MTQ5OTM4MTcxXSxcIkNhc3RvciBBXCI6WzAuMzkyMzUwMDE1ODQ4MzI1MywzLjI3MTQ0NTE0OTkzODE3MV0sXCJKaXNodWlcIjpbMC40MjI4OTMyNzc3NTgyMjYwNSwzLjIyODMzNTUxNzQxMzkxMTJdLFwiUHJvY3lvbiwgUHJvY3lvbiBBXCI6WzAuMjI3NDE2NDAxNTM0ODYxMTIsMy43Mjk1OTQwNzg1ODY2ODI2XSxcIlBvbGx1eFwiOlswLjQwODU4MTU3Nzg5MTg3MjU1LDMuMzU1MDQ2NDIxMTA4Njk5N10sXCJBc21pZGlza2UsIEF6bWlkaSwgQXptaWRpc2tlXCI6WzkuOTQ4Mzc2NzM2MzY3Njc3ZS0zLDQuMjE0MjcyMDExODY1NTA4XSxcIk5hb3NcIjpbLTAuMDgyMjA1MDA3NzY4OTMyOTMsNC40Njc2OTM4MTkyNTUwODVdLFwiVHVyZWlzXCI6WzAuMDc2Nzk0NDg3MDg3NzUwNTEsNC4yNDM3NjgwNzYyMjQyMTJdLFwiUmVnb3JcIjpbLTAuMTM0MjE1ODE5NDc4MzYzOTUsNC41ODY3MjUyNzQyNDEwOTldLFwiQWx0YXJmLCBUYXJmXCI6WzAuNDAyMjk4MzkyNTg0NjkyOTcsMy43MzkzNjc5MjIzOTc4NTFdLFwiUGlhdXRvc1wiOlswLjUxNjQ0MjkyNTY2NTEyMjEsMy40Nzg5NjQ3OTgwMDAyOTczXSxcIkFsc2NpYXVrYXRcIjpbMC41OTkzNDYwNjUxMzQ4NTI4LDMuMDk2MDM5NTYwMTEyNzQxXSxcIk11c2NpZGFcIjpbMC42MTgzNzAxNTM5ODE1OTEsMi43MjIxOTAwMzQzMzU1NTU2XSxcIk1pbmNoaXJcIjpbMC40NDE3NDI4MzM2Nzk3NjQ4LDMuODg3MDIyNzc3MTE2NTcxNV0sXCJNZWxlcGhcIjpbMC41NjYzNTkzNDIyNzIxNiwzLjU5NjQyNTQ1NjY1OTUxNTVdLFwiQXNlbGx1cyBCb3JlYWxpc1wiOlswLjU4ODY5OTU1NjY5NzY4NzMsMy41NjM0Mzg3MzM3OTY4MjI1XSxcIkFzZWxsdXMgQXVzdHJhbGlzXCI6WzAuNTc0MjEzMzIzOTA2MTM0NCwzLjYzMDYzMzkwOTk5ODYwNDVdLFwiQXNobGVzaGFcIjpbMC40OTc5NDI0MzU1OTM5ODIyLDMuODUyMjkwNzI1MDAxODg0M10sXCJBbHNlcGhpbmFcIjpbLTAuMTI4NjMwNzY1ODcxOTgyMDgsNC43NDg2OTE4Mjg4MjYxNzFdLFwiQ29wZXJuaWN1c1wiOlswLjY1ODE2MzY2MDkyNzA2MTcsMy40MzQ2MzM0MzQ5OTk2NDFdLFwiVGFsaXRoYVwiOlswLjcxMjc5MjQ2NjUxNDQ4NDIsMi45OTM0MTQyMDAwOTU0NzQ0XSxcIkFjdWJlbnNcIjpbMC41ODUwMzQzNjUyNjg0OTkzLDMuNzc4ODEyMzYzNDkyOTIyN10sXCJBbGthcGhyYWhcIjpbMC43MjY1ODA1Njc2MDUyMzk1LDMuMDEyOTYxODg3NzE3ODExXSxcIk5haG5cIjpbMC42OTIwMjMwNDg0MTU3NTE3LDMuNTkyOTM0Nzk4MTU1NTI3XSxcIlN1aGFpbFwiOlswLjA0OTIxODI4NDkwNjI0MDA5LDQuNjQxNTI4NjEyNzUzNzJdLFwiTWlhcGxhY2lkdXNcIjpbLTAuMjUxNTAxOTQ1MjEyMzgyOSw0Ljk5MTI5MjU5NDg1MzM4NF0sXCJBc3BpZGlza2VcIjpbLTAuMTIyMzQ3NTgwNTY0ODAyNSw0Ljg2MDA0MzgzNTEwMzQxXSxcIkhEIDgwOTUxQUJcIjpbLTAuMzA3MDAzNDE1NDI1ODAyNTYsNS4wNjU2NDM2MjA5ODgzNDJdLFwiSW50ZXJjcnVzXCI6WzAuODA0MDczMTg2MzkzNzg3NywzLjA0MDcxMjYyMjgyNDUyMV0sXCJBbHBoYXJkXCI6WzAuNTA3MDE4MTQ3NzA0MzUyNyw0LjIxNDc5NTYxMDY0MTEwNl0sXCJBbHRlcmZcIjpbMC43ODI5NTQ3MDI0NDQ2NTYzLDMuNjA3NDIxMDMwOTQ3MDc5Nl0sXCJVa2RhaFwiOlswLjYyNzk2OTQ2NDg2NzU1OTcsNC4xMjc1MjkxNDgwNDEzOV0sXCJTdWJyYVwiOlswLjczNDA4NTQ4MzM4ODgxNTEsMy45MjAwMDk0OTk5NzkyNjRdLFwiWmhhbmdcIjpbMC41MTM4MjQ5MzE3ODcxMzA2LDQuMzg0NzkwNjc5Nzg1MzU0XSxcIlJhc2FsYXNcIjpbMC44NzcwMjc5NDkxMjcxNTA3LDMuNTYxMzQ0MzM4Njk0NDI5NV0sXCJGZWxpc1wiOlswLjQ3MjgwOTY5NDM2NTI2MzksNC40NTQ3NzgzODI3OTAzMjddLFwiUmVndWx1c1wiOlswLjg1NDE2NDEzNTkyNjAyNDgsMy45NTE5NDkwMjUyOTA3NjA1XSxcIkFkaGFmZXJhXCI6WzAuOTU5MDU4NDIzOTcwODg0MSwzLjY2OTIwNTY4NjQ2NzY3OV0sXCJUYW5pYSBCb3JlYWxpc1wiOlswLjk2MTUwMTg4NDkyMzY3NjIsMy4wNjk1MTA1NTU0ODI0MjczXSxcIlRhbmlhIEF1c3RyYWxpc1wiOlswLjk4MzY2NzU2NjQyNDAwNDEsMy4xMDQ5NDA3MzkyOTc5MTIzXSxcIlByYWVjaXB1YVwiOlsxLjExMjI5ODMzMjI5NTk4NiwzLjMxNjEyNTU3ODc4OTIyNjNdLFwiQ2hhbGF3YW5cIjpbMS4xMDYwMTUxNDY5ODg4MDY3LDMuMDY3OTM5NzU5MTU1NjMyNl0sXCJBbGtlc1wiOlswLjY0Nzg2NjIxODM0MDI5NTEsNC42OTU5ODI4ODU0MTU5NDNdLFwiTWVyYWtcIjpbMC45NTY0NDA0MzAwOTI4OTI2LDIuNjAzNTA3NjQ1MTk5OTQxXSxcIkR1YmhlXCI6WzAuODkwMjkyNDUxNDQyMzA3NSwyLjQ5MzIwMjgzNjQ3Mzg5OTZdLFwiWm9zbWFcIjpbMS4xNjY0MDM1MzkxMDc4MTA1LDMuOTEzMzc3MjQ4ODIxNjg1Nl0sXCJDaGVydGFuXCI6WzEuMTI3MzA4MTYzODYzMTM3NSw0LjEwNzk4MTQ2MDQxOTA1NF0sXCJBbHVsYSBCb3JlYWxpc1wiOlsxLjIwNTY3MzQ0NzI3NzY4MjksMy4zMjg4NjY0ODIzMjg3ODQ2XSxcIkdpYXVzYXJcIjpbMC44MDYzNDIxMTQ0MjEzODAzLDIuMzIwOTM4ODM5MzAyMDU5NF0sXCJGb3Jtb3NhXCI6WzEuMjQ0NzY4ODIyNTIyMzU1Nyw0LjAxMDc2NjYyMTA4Mjk2OV0sXCJBbGthZnphaCwgVGFpeWFuZ3Nob3VcIjpbMS4xNDcwMzAzODQ0MTA2NzMzLDIuNjIzNTc4OTMxNTk3ODc2XSxcIkRlbmVib2xhXCI6WzEuMjM1ODY3NjQzMzM3MTg0Nyw0LjM3NDY2Nzc3MDEyMzc4NzVdLFwiWmF2aWphdmFcIjpbMS4wNjAyODc1MjA1ODY1NTUyLDQuNzIxMTE1NjI2NjQ0NjYyXSxcIlBoZWNkYVwiOlsxLjA3MTI4MzA5NDg3NDExOTQsMi40NTgxMjE3MTg1MDg4MTRdLFwiVG9uYXRpdWhcIjpbMC42OTY3MzU0MzczOTYxMzY0LDIuMjA0Njk5OTExMTE5MjM3XSxcIkFsY2hpYmFcIjpbMC42NDc4NjYyMTgzNDAyOTUxLDUuMDcyOTc0MDAzODQ2NzE5XSxcIk1pbmthclwiOlswLjY4NTIxNjI2NDMzMjk3MzgsNS4wNzE3NTIyNzMzNzAzMjJdLFwiSW1haVwiOlswLjA2NjE0Nzk3ODY1MDU4NTEsNS4yMDUwOTU0MjgyMjI2ODldLFwiTWVncmV6XCI6WzEuMDM3MDc0NjQxNTM1MDMwNywyLjMxMzc4Mjk4OTM2ODg4MjZdLFwiR2llbmFoXCI6WzAuNzc2NjcxNTE3MTM3NDc2Niw1LjA3ODczMzU5MDM3ODNdLFwiWmFuaWFoXCI6WzEuMDY3OTY2OTY5Mjk1MzMwMiw0Ljk5ODYyMjk3NzcxMTc2XSxcIkdpbmFuXCI6WzMuOTI2OTkwODE2OTg3MjQxNGUtMiw1LjIyMjU0ODcyMDc0MjYzMl0sXCIqKiBTVEZBIDIxXCI6WzEuNDgwMzg4MjcxNTQxNTkwMSwzLjkzMDgzMDU0MTM0MTYyOV0sXCJBbGdvcmFiXCI6WzAuODAzNzI0MTIwNTQzMzg4Nyw1LjE1NzA5ODg3Mzc5Mjg0Nl0sXCJHYWNydXhcIjpbMC4wOTg2MTExMDI3Mzc2Nzk2Myw1LjIzODk1NDgxNTcxMTM3OV0sXCJDaGFyYVwiOlsxLjMxNDU4MTk5MjYwMjEyOSwyLjM3NTM5MzExMTk2NDI4MjZdLFwiS3JhelwiOlswLjY4NjA4ODkyODk1ODk3MSw1LjE5ODgxMjI0MjkxNTUwOV0sXCJQb3JyaW1hXCI6WzEuMDcwNDEwNDMwMjQ4MTIyMyw1LjE5ODQ2MzE3NzA2NTExMV0sXCJMYSBTdXBlcmJhXCI6WzEuMjUwNTI4NDA5MDUzOTM3MywyLjIwNjk2ODgzOTE0NjgyOTZdLFwiTWltb3NhXCI6WzAuMDU1NTAxNDcwMjEzNDE5NjgsNS4yNzg5MjI4NTU1ODIwNDhdLFwiVGlhbnlpXCI6WzAuODc4NDI0MjEyNTI4NzQ2LDIuMTU2MDA1MjI0OTg4NTk1M10sXCJBbGlvdGhcIjpbMS4wNjc0NDMzNzA1MTk3MzIsMi4xMzI0NDMyODAwODY2NzJdLFwiTWluZWxhdXZhXCI6WzEuMTU2MjgwNjI5NDQ2MjQzMyw1LjMzMjUwNDQ2MzYxODI3NV0sXCJDb3IgQ2Fyb2xpXCI6WzEuMzc0Nzk1ODUxNzk1OTMzMywyLjA2NDU0OTk3MjE4NDA5MjhdLFwiVGFpeWlcIjpbMC45MDE5ODYxNTc0MzA2Njk1LDIuMTMzODM5NTQzNDg4MjY3M10sXCJWaW5kZW1pYXRyaXhcIjpbMS4yODUwODU5MjgyNDM0MjQ4LDUuNDUxMzYxMzg1Njc5MDg4XSxcIk1pemFyIEFcIjpbMS4wNzQ3NzM3NTMzNzgxMDgsMS45NzQxNDE5MTY5MzA3ODYxXSxcIk1pemFyIEJcIjpbMS4wNzQ3NzM3NTMzNzgxMDgsMS45NzQxNDE5MTY5MzA3ODYxXSxcIlNwaWNhXCI6WzAuODg3MzI1MzkxNzEzOTE3Miw1LjUxNzE2MDI5ODQ3OTI3Nl0sXCJBbGNvclwiOlsxLjA3Mjg1Mzg5MTIwMDkxNDUsMS45NjgyMDc3OTc0NzQwMDUzXSxcIkhlemVcIjpbMS4wNTQwMDQzMzUyNzkzNzU1LDUuNjc2NjgzMzkyMTExNTU3XSxcIkhEIDExOTM2MUFCXCI6WzAuMzQ0ODc3MDYwMTk0MDc5NTQsNS40NjYzNzEyMTcyNDYyNF0sXCJBbGNhaWQsIEFsa2FpZFwiOlsxLjE0MDA0OTA2NzQwMjY5NiwxLjc1NzM3MjAyMzgzMzA5MDNdLFwiTXVwaHJpZFwiOlsxLjI3NDYxMzk1MjczMTQ1ODgsMC4wOTI1MDI0NTAzNTU2OTk0N10sXCJBZ2VuYSwgSGFkYXJcIjpbMC4wMjE4MTY2MTU2NDk5MjkxMiw1LjQ0MTQxMzAwODk0MjcyMV0sXCJNZW5rZW50XCI6WzAuNDIwMjc1MjgzODgwMjM0NTUsNS41NzU2Mjg4Mjg0MjEwODVdLFwiVGh1YmFuXCI6WzAuODg5NDE5Nzg2ODE2MzEwNCwxLjkyODkzNzg4OTMwNDEzM10sXCJLYW5nXCI6WzAuODMyNTIyMDUzMjAxMjk1Miw1LjgyMDg0NzU4ODMyNjI4OV0sXCJTeXJtYVwiOlswLjg5MTMzOTY0ODk5MzUwNDIsNS44OTQ4NDk1NDg2MTA4NDhdLFwiQXJjdHVydXNcIjpbMS4yMDYxOTcwNDYwNTMyODEyLDAuMjY0MjQyODQ4NzUxOTQxNV0sXCJYdWFuZ2VcIjpbMS4xMjg3MDQ0MjcyNjQ3MzI5LDEuNTE3OTEyODUwNDU5NDY4M10sXCJLaGFtYmFsaWFcIjpbMC43NzIzMDgxOTQwMDc0OTA4LDUuODE4OTI3NzI2MTQ5MDk0XSxcIkVsZ2FmYXJcIjpbMC45MTY0NzIzOTAyMjIyMjI0LDYuMDI1MjI1NjQzNzM0ODI1XSxcIlNlZ2ludXNcIjpbMS4xNTQ4ODQzNjYwNDQ2NDgsMS4xNzM5MDg0NTQ4OTEzODZdLFwiUmlnZWwgS2VudGF1cnVzLCBSaWdpbCBLZW50YXVydXNcIjpbLTEuMjM5MTgzNzY4OTE1OTczOWUtMiw1LjUxMTQwMDcxMTk0NzY5NF0sXCJUb2xpbWFuXCI6Wy0xLjIzOTE4Mzc2ODkxNTk3MzllLTIsNS41MTE0MDA3MTE5NDc2OTRdLFwiSXphclwiOlsxLjEzMDYyNDI4OTQ0MTkyNjcsMC42ODczMTA2NTk0MzUzNjcxXSxcIlp1YmVuZWxnZW51YmlcIjpbMC42NjMzOTk2NDg2ODMwNDQ2LDUuOTM5ODc5MDQzMzEyMzAyXSxcIk1lcmdhXCI6WzEuMDQ2NjczOTUyNDIwOTk5NCwxLjM5NTkxNDMzNTc0NTA2NDddLFwiS29jaGFiXCI6WzAuNzA2ODU4MzQ3MDU3NzAzNSwxLjk2NjExMzQwMjM3MTYxMjNdLFwiTmVra2FyXCI6WzEuMDQ3ODk1NjgyODk3Mzk1NSwxLjE4MDE5MTY0MDE5ODU2NTddLFwiQnJhY2hpdW1cIjpbMC40OTk1MTMyMzE5MjA3NzcxLDUuODg1NTk5MzAzNTc1Mjc5XSxcIkkgQm9vKlwiOlswLjk5NTg4NDg3MTE4Nzk2NDQsMS40MDI1NDY1ODY5MDI2NDMyXSxcIlp1YmVuZXNjaGFtYWxpXCI6WzAuNjg0NjkyNjY1NTU3Mzc1NCw2LjE0MzkwODAzMjg3MDQzODVdLFwiUGhlcmthZCBNaW5vclwiOlswLjcxNjI4MzEyNTAxODQ3MjgsMS44OTc1MjE5NjI3NjgyMzUxXSxcIkFsa2FsdXJvcHNcIjpbMC45ODI3OTQ5MDE3OTgwMDcsMS4wNTQwMDQzMzUyNzkzNzU1XSxcIlBoZXJrYWRcIjpbMC43MTI3OTI0NjY1MTQ0ODQyLDEuODkyOTg0MTA2NzEzMDQ5N10sXCJFZGFzaWNoXCI6WzAuODQ4NzUzNjE1MjQ0ODQyNSwxLjY0MDA4NTg5ODA5OTA3MTNdLFwiTnVzYWthblwiOlswLjk3MDU3NzU5NzAzNDA0NjcsMC43OTU2OTU2MDU5ODQyMTQ4XSxcIlp1YmVuZWxoYWtyYWJpXCI6WzAuNTYxOTk2MDE5MTQyMTc0MSw2LjEzNTAwNjg1MzY4NTI2OF0sXCJBbHBoZWNjYVwiOlswLjkzODQ2MzUzODc5NzM1MSwwLjczMDc2OTM1NzgxMDAyNTddLFwiVW51a2FsaGFpXCI6WzAuNzY5MzQxMTM0Mjc5MTAwNCwwLjI0NzgzNjc1Mzc4MzE5NDc4XSxcIkNob3dcIjpbMC44MzU0ODkxMTI5Mjk2ODU1LDAuNDUzNDM2NTM5NjY4MTI2OF0sXCJHdWRqYVwiOlswLjg0MzUxNzYyNzQ4ODg1OTQsMC41MjUzNDQxMDQ4NTAyOTMzXSxcIklrbGlsXCI6WzAuMzE4ODcxNjU0MzM5MzY0LDYuMDE0OTI4MjAxMTQ4MDU4XSxcIkZhbmdcIjpbMC4zNTMwODAxMDc2Nzg0NTI5LDYuMDYwMTMyMjI4Nzc0NzExNV0sXCJEc2NodWJiYVwiOlswLjM5MjUyNDU0ODc3MzUyNDY2LDYuMTEwMzk3NzExMjMyMTQ4XSxcIkphYmJhaFwiOlswLjM5NjE4OTc0MDIwMjcxMjgsNi4xODkxMTIwNjA0OTcwOTJdLFwiWWVkIFByaW9yXCI6WzAuNTYxOTk2MDE5MTQyMTc0MSwwLjE1NDQ2MTYzODgwMTQ5ODE2XSxcIlllZCBQb3N0ZXJpb3JcIjpbMC41Mzc3MzU5NDI1Mzk0NTI5LDAuMTQ5NDAwMTgzOTcwNzE0Nl0sXCJBbG5peWF0XCI6WzAuMjk2NzA1OTcyODM5MDM2MDUsNi4xMzE1MTYxOTUxODEyNzk1XSxcIkN1amFtXCI6WzAuNjc0MjIwNjkwMDQ1NDA5NSwwLjUxNDE3Mzk5NzYzNzUyOTVdLFwiQXRoZWJ5bmVcIjpbMC43MTQ3MTIzMjg2OTE2NzgsMS42MTU4MjU4MjE0OTYzNTAzXSxcIkFudGFyZXNcIjpbMC4yNjI4NDY1ODUzNTAzNDYwNSw2LjE0MjY4NjMwMjM5NDA0M10sXCJLb3JuZXBob3Jvc1wiOlswLjcwMTc5Njg5MjIyNjkxOTksMC42ODA4NTI5NDEyMDI5ODc5XSxcIk1hcmZpa1wiOlswLjU1NTg4NzM2Njc2MDE5NCwwLjI5ODgwMDM2Nzk0MTQyOTJdLFwiUGFpa2F1aGFsZVwiOlswLjIyMzU3NjY3NzE4MDQ3MzY0LDYuMTM1NTMwNDUyNDYwODY2XSxcIkF0cmlhXCI6Wy0wLjI2NjMzNzI0Mzg1NDMzNDY2LDUuNjExOTMxNjc2ODYyNTY4XSxcIkxhcmF3YWdcIjpbMC4xMTQ0OTM1OTg5MzA4MjgwMSw2LjA4ODA1NzQ5NjgwNjYyXSxcIlhhbWlkaW11cmFcIjpbMC4wNjgyNDIzNzM3NTI5NzgyOSw2LjA0MDkzMzYwNzAwMjc3M10sXCJQaXBpcmltYVwiOlswLjA2NzM2OTcwOTEyNjk4MTEyLDYuMDQyMzI5ODcwNDA0MzY5XSxcIk9BTyAxNjUzLTQwXCI6WzAuMDI1NDgxODA3MDc5MTE3MjEsNi4wMTMxODI4NzE4OTYwNjNdLFwiU2FiaWtcIjpbMC4yNDQ1MjA2MjgyMDQ0MDU1NywwLjExNzI4NjEyNTczNDAxODk1XSxcIkFsZGhpYmFoXCI6WzAuNjExNTYzMzY5ODk4ODEzMSwxLjY3NTY5MDYxNDgzOTc1Nl0sXCJMU0YgMVwiOlstMS45MTk4NjIxNzcxOTM3NjI1ZS0zLDYuMDgyODIxNTA5MDUwNjM3XSxcIlNhcmluXCI6WzAuNTQ4MzgyNDUwOTc2NjE4NCwwLjgxNzMzNzY4ODcwODk0NDVdLFwiTGVzYXRoXCI6Wy0zLjIxMTQwNTgyMzY2OTU2NjRlLTIsNi4xMzA4MTgwNjM0ODA0ODFdLFwiTWFhc3ltXCI6WzAuNDk2MzcxNjM5MjY3MTg3MzYsMC44NjM1ODg5MTM4ODY3OTQyXSxcIlNoYXVsYVwiOlstMy44NTcxNzc2NDY5MDc0Njg0ZS0yLDYuMTM5MDIxMTEwOTY0ODU1XSxcIlJhc3RhYmFuXCI6WzAuNTgxMzY5MTczODM5MzExMiwxLjM4ODkzMzAxODczNzA4NzRdLFwiU2FyZ2FzXCI6Wy0wLjEwNDM3MDY4OTI2OTI2MDkxLDYuMDU4NzM1OTY1MzczMTE1XSxcIlJhc2FsaGFndWVcIjpbMC4zOTM5MjA4MTIxNzUxMjAyLDAuNjI2NTczMjAxNDY1OTY0M10sXCJDZXJ2YW50ZXNcIjpbLTAuMjAwNzEyODYzOTc5MzQ3OSw1LjkzNTE2NjY1NDMzMTkxN10sXCJDZWJhbHJhaVwiOlswLjMwMDAyMjA5ODQxNzgyNTMsMC41MDk4MTA2NzQ1MDc1NDM3XSxcIkFscnViYVwiOlswLjU0NzMzNTI1MzQyNTQyMTgsMS40MjIyNjg4MDc0NTAxNzldLFwiRnV5dWVcIjpbLTAuMDg2MjE5MjY1MDQ4NTE5ODksNi4xNjk3Mzg5MDU3OTk5NTVdLFwiRHppYmFuXCI6WzAuNTQxNTc1NjY2ODkzODQwNSwxLjc5NzE2NTUzMDc3ODU2MV0sXCJHcnVtaXVtXCI6WzAuNTI3NjEzMDMyODc3ODg1OSwxLjQ4NjQ5NjkyMzkyMzU3MDZdLFwiRWx0YW5pblwiOlswLjUwOTk4NTIwNzQzMjc0MzEsMS4zNzk4NTczMDY2MjY3MTddLFwiQWxuYXNsXCI6Wy0wLjA3OTIzNzk0ODA0MDU0MjU2LDEuNjA1NzAyOTExODM0NzgzMmUtMl0sXCJZaWxkdW5cIjpbMC40OTI4ODA5ODA3NjMxOTg2NCwyLjA4MjAwMzI2NDcwNDAzNl0sXCJQb2xpc1wiOlstMi43OTI1MjY4MDMxOTA5MjczZS0yLDAuMTc0NTMyOTI1MTk5NDMyOTVdLFwiS2F1cyBNZWRpYVwiOlstMC4xMjQ3OTEwNDE1MTc1OTQ1NywwLjA1MjM1OTg3NzU1OTgyOTg5XSxcIkthdXMgQXVzdHJhbGlzXCI6Wy0wLjE3MTIxNjc5OTYyMDY0MzczLDYuMjY5MjIyNjczMTYzNjMyXSxcIkFsYXRoZmFyXCI6WzAuMzgwNDgxNzc2OTM0NzYzODcsMS4xNzUxMzAxODUzNjc3ODJdLFwiS2F1cyBCb3JlYWxpc1wiOlstMC4xMTM3OTU0NjcyMzAwMzAyOCwwLjEzMzY5MjIyMDcwMjc2NTY1XSxcIkZhZm5pclwiOlswLjQ3MzUwNzgyNjA2NjA2MTU3LDEuNjY1MzkzMTcyMjUyOTg5M10sXCJWZWdhXCI6WzAuMzM1ODAxMzQ4MDgzNzA5LDEuMTc3MDUwMDQ3NTQ0OTc1OV0sXCJYaWhlXCI6WzAuMzAwNTQ1Njk3MTkzNDIzNTYsMS4xNDczNzk0NTAyNjEwNzIxXSxcIlNoZWxpYWtcIjpbMC4yNTc5NTk2NjM0NDQ3NjE5LDEuMTAyODczNTU0MzM1MjE2OF0sXCJBaW5hbHJhbWlcIjpbLTAuMTg3MDk5Mjk1ODEzNzkyMTQsMC4yMjIzNTQ5NDY3MDQwNzc2XSxcIk51bmtpXCI6Wy0wLjIxNjk0NDQyNjAyMjg5NTE1LDAuMTY2ODUzNDc2NDkwNjU3OV0sXCJTdWxhZmF0XCI6WzAuMjIzNTc2Njc3MTgwNDczNjQsMS4xMDUxNDI0ODIzNjI4MDk1XSxcIkFzY2VsbGFcIjpbLTAuMjY3OTA4MDQwMTgxMTI5NTcsMC4xMTkzODA1MjA4MzY0MTIxNF0sXCJQb2xhcmlzIEF1c3RyYWxpc1wiOlstMC40ODM2MzA3MzU3Mjc2Mjg3LDUuMzA0MjMwMTI5NzM1OTY3XSxcIk9rYWJcIjpbMC4wNTY3MjMyMDA2ODk4MTU3MSwwLjgxNzg2MTI4NzQ4NDU0MjhdLFwiTWVyaWRpYW5hXCI6Wy0wLjM0MTkxMDAwMDQ2NTY4OTE1LDYuMjc1MTU2NzkyNjIwNDEzXSxcIkFsYmFsZGFoXCI6Wy0wLjIzMTk1NDI1NzU5MDA0NjM3LDAuMjc3MzMyODE4MTQxODk5XSxcIkd1bWFsYVwiOlstMC4yNzU0MTI5NTU5NjQ3MDUxNiwwLjIzNDkyMTMxNzMxODQzNjc3XSxcIkFsYWRmYXJcIjpbMC4yMjI1Mjk0Nzk2MjkyNzcwMiwxLjIzMjU1MTUxNzc1ODM5NTddLFwiQWx0YWlzXCI6WzAuNDAxNDI1NzI3OTU4Njk1OCwxLjcyMTc2NzMwNzA5MjQwNjJdLFwiQXJrYWIgUHJpb3JcIjpbLTAuNDE3NjU3MjkwMDAyMjQzMDUsNi4xNzE2NTg3Njc5NzcxNDldLFwiQXJrYWIgUG9zdGVyaW9yXCI6Wy0wLjQyMDc5ODg4MjY1NTgzMjgsNi4xNjU4OTkxODE0NDU1NjddLFwiUnVrYmF0XCI6Wy0wLjQwMjk5NjUyNDI4NTQ5MDcsNi4yNDMyMTcyNjczMDg5MTZdLFwiQW5zZXJcIjpbNS45MzQxMTk0NTY3ODA3MjA0ZS0yLDEuMDI5NTY5NzI1NzUxNDU1MV0sXCJBbHNhZmlcIjpbMC4zODIwNTI1NzMyNjE1NTg3LDEuNzY4MzY3NTk4MTIwNjU0Nl0sXCJTaGFtXCI6Wy0wLjAzNzM1MDA0NTk5MjY3ODY1LDAuOTUwMzMxNzc3NzEwOTEyNV0sXCJUYXJhemVkXCI6Wy0wLjEyMzU2OTMxMTA0MTE5ODUzLDAuODUwNDk4OTQ0NDk2ODM2N10sXCJGYXdhcmlzXCI6WzAuMTc4NzIxNzE1NDA0MjE5MzYsMS4zNzM3NDg2NTQyNDQ3MzY2XSxcIkFsdGFpclwiOlstMC4xNTU1MDg4MzYzNTI2OTQ3NywwLjgzMzIyMDE4NDkwMjA5MjldLFwiVHlsXCI6WzAuMzYzNTUyMDgzMTkwNDE4OCwxLjc4Nzc0MDc1MjgxNzc5MThdLFwiTGliZXJ0YXNcIjpbLTAuMTcxOTE0OTMxMzIxNDQxNDUsMC44MzQ0NDE5MTUzNzg0ODldLFwiVGVyZWJlbGx1bVwiOlstMC40MzcwMzA0NDQ2OTkzODAxLDAuMjU5MzU1OTI2ODQ2MzU3NF0sXCJBbHNoYWluXCI6Wy0wLjE5MzU1NzAxNDA0NjE3MTE1LDAuODA1MTIwMzgzOTQ0OTg0M10sXCJQcmltYSBHaWVkaVwiOlstMC40MzEwOTYzMjUyNDI1OTk0LDAuNTQyNjIyODY0NDQ1MDM3XSxcIkFsZ2VkaSwgR2llZGlcIjpbLTAuNDMzMDE2MTg3NDE5NzkzMTQsMC41NDI3OTczOTczNzAyMzY1XSxcIkFsc2hhdFwiOlstMC40NDQ3MDk4OTM0MDgxNTUyLDAuNTQ0MDE5MTI3ODQ2NjMyNV0sXCJEYWJpaCBNaW5vclwiOlstMC40NTkzNzA2NTkxMjQ5MDc1NCwwLjUwODIzOTg3ODE4MDc0ODhdLFwiRGFiaWgsIERhYmloIE1ham9yXCI6Wy0wLjQ2MDI0MzMyMzc1MDkwNDcsMC41MDg3NjM0NzY5NTYzNDddLFwiUGVhY29ja1wiOlstMC42MTQxODEzNjM3NzY4MDQ1LDUuOTUwMDAxOTUyOTczODY5XSxcIlNBRFJcIjpbMy4yNjM3NjU3MDEyMjkzOTY1ZS0yLDEuMzYzOTc0ODEwNDMzNTY4N10sXCJBbGR1bGZpblwiOlstMC4yODk1NTAxMjI5MDU4NTkyNCwwLjk2NzI2MTQ3MTQ1NTI1NzRdLFwiUm90YW5ldlwiOlstMC4yNzMxNDQwMjc5MzcxMTI1NywxLjAyNzY0OTg2MzU3NDI2MTJdLFwiU3VhbG9jaW4sIFN2YWxvY2luXCI6Wy0wLjI2NzM4NDQ0MTQwNTUzMTMsMS4wNTI0MzM1Mzg5NTI1ODA3XSxcIkRlbmViXCI6WzAuMDM0OTA2NTg1MDM5ODg2NTksMS40NzA5NjM0OTM1ODA4MjFdLFwiQWxqYW5haFwiOlstMC4wOTk2NTgzMDAyODg4NzYyMiwxLjMyNTQwMzAzMzk2NDQ5MzhdLFwiQWxiYWxpXCI6Wy0wLjUyNTM0NDEwNDg1MDI5MzMsMC42NTc2NDAwNjIxNTE0NjM0XSxcIk11c2ljYVwiOlstMC4zODM2MjMzNjk1ODgzNTM2NCwxLjAyNDMzMzczNzk5NTQ3Ml0sXCJQTiBPdSA0XCI6WzAuMTM5NDUxODA3MjM0MzQ2OTQsMS43MTk0OTgzNzkwNjQ4MTM1XSxcIktpdGFscGhhXCI6Wy0wLjUwMTA4NDAyODI0NzU3MiwwLjk4NDAxNjYzMjI3NDQwMzFdLFwiQWxkZXJhbWluXCI6WzAuMTYwMDQ2NjkyNDA3ODgwMDMsMS43NjI3ODI1NDQ1MTQyNzI5XSxcIlNhZGFsc3V1ZFwiOlstMC42NjExMzA3MjA2NTU0NTIxLDAuODM4MTA3MTA2ODA3Njc3MV0sXCJBbGZpcmtcIjpbMC4yNDQ4Njk2OTQwNTQ4MDQ0NCwxLjg3NjkyNzA3NzU5NDcwMl0sXCJCdW5kYVwiOlstMC43MDQwNjU4MjAyNTQ1MTI2LDAuODEwNzA1NDM3NTUxMzY2MV0sXCJOYXNoaXJhXCI6Wy0wLjc3OTYzODU3Njg2NTg2NywwLjYyODMxODUzMDcxNzk1ODZdLFwiQXplbGZhZmFnZVwiOlstMi4yNjg5MjgwMjc1OTI2Mjg0ZS0yLDEuNjY2NDQwMzY5ODA0MTg1OV0sXCJFbmlmXCI6Wy0wLjU0OTA4MDU4MjY3NzQxNjEsMS4xNDQ0MTIzOTA1MzI2ODE3XSxcIkVyYWtpcywgSGVyc2NoZWxcXCdzIEdhcm5ldCBTdGFyXCI6WzAuMDc1Mzk4MjIzNjg2MTU1MDQsMS43NTU4MDEyMjc1MDYyOTU1XSxcIkRlbmViIEFsZ2VkaVwiOlstMC44MDMwMjU5ODg4NDI1OTEsMC42NTYyNDM3OTg3NDk4Njc5XSxcIkFsZGhhbmFiXCI6Wy0wLjg5ODMyMDk2NjAwMTQ4MTQsMC4xMDY2Mzk2MTcyOTY4NTM1NV0sXCJTYWRhbG1lbGlrXCI6Wy0wLjczNDI2MDAxNjMxNDAxNDUsMS4wNDU5NzU4MjA3MjAyMDE3XSxcIkFsbmFpclwiOlstMC45MTU3NzQyNTg1MjE0MjQ3LDYuMTA4NjUyMzgxOTgwMTUzNV0sXCJCaWhhbVwiOlstMC42NzU2MTY5NTM0NDcwMDUsMS4xNzY1MjY0NDg3NjkzNzc0XSxcIkFuY2hhXCI6Wy0wLjg0ODU3OTA4MjMxOTY0MywwLjkzMzkyNTY4Mjc0MjE2NTddLFwiU2FkYWNoYmlhXCI6Wy0wLjgwMDA1ODkyOTExNDIwMDcsMS4wODUyNDU3Mjg4OTAwNzRdLFwiU2l0dWxhXCI6Wy0wLjg4NTc1NDU5NTM4NzEyMjIsMS4wOTM5NzIzNzUxNTAwNDU5XSxcIkhvbWFtXCI6Wy0wLjcwOTY1MDg3Mzg2MDg5NDMsMS4zNzYzNjY2NDgxMjI3Mjg0XSxcIlRpYWtpXCI6Wy0xLjAxMTQxODMwMTUzMDcxNCw2LjA0MzU1MTYwMDg4MDc2NV0sXCJNYXRhclwiOlstMC40MzU0NTk2NDgzNzI1ODUyLDEuNjE0NDI5NTU4MDk0NzU0N10sXCJTYWRhbGJhcmlcIjpbLTAuNTMzMzcyNjE5NDA5NDY3MSwxLjU4MjY2NDU2NTcwODQ1ODFdLFwic2lnIFBlZyBBXCI6Wy0wLjc1MjIzNjkwNzYwOTU1NjEsMS40MTE0NDc3NjYwODc4MTQ0XSxcIlNrYXRcIjpbLTEuMDU4ODkxMjU3MTg0OTU5OCwwLjg2NTMzNDI0MzEzODc4ODZdLFwiRm9tYWxoYXV0IEJcIjpbLTEuMTI3NjU3MjI5NzEzNTM2MywwLjI3ODIwNTQ4Mjc2Nzg5NjE0XSxcIkZvbWFsaGF1dFwiOlstMS4xMzI3MTg2ODQ1NDQzMiwwLjM1NzYxNzk2MzczMzYzODFdLFwiSGVsdmV0aW9zXCI6Wy0wLjYwNjE1Mjg0OTIxNzYzMDYsMS41NzE4NDM1MjQzNDYwOTMzXSxcIkZ1bWFsc2FtYWthaFwiOlstMC44NjU4NTc4NDE5MTQzODY5LDEuMzc1MTQ0OTE3NjQ2MzMyNF0sXCJTY2hlYXRcIjpbLTAuNTA3MDE4MTQ3NzA0MzUyNywxLjY3MDk3ODIyNTg1OTM3MV0sXCJNYXJrYWJcIjpbLTAuNzA0NzYzOTUxOTU1MzEwMywxLjU0MDc3NjY2MzY2MDU5NDJdLFwiU2FsbVwiOlstMC42MDQwNTg0NTQxMTUyMzc0LDEuNzAxODcwNTUzNjE5NjcwOF0sXCJBbGthcmFiXCI6Wy0wLjYxNzE0ODQyMzUwNTE5NDksMS43MjAwMjE5Nzc4NDA0MTE4XSxcIlZlcml0YXRlXCI6Wy0wLjM2NzM5MTgwNzU0NDgwNjQsMS44NTcyMDQ4NTcwNDcxNjZdLFwiRXJyYWlcIjpbMC4yNjcyMDk5MDg0ODAzMzE5LDIuMDc2NzY3Mjc2OTQ4MDUyN119JykiXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENhbWVyYVBlcnNwZWN0aXZlIiwiVGdkRGF0YXNldCIsIlRnZFBhaW50ZXIiLCJUZ2RQcm9ncmFtIiwiVGdkVGV4dHVyZTJEIiwiVGdkVmVydGV4QXJyYXkiLCJhc3NlcnRUeXBlIiwibmFtZXMiLCJmcmFnIiwidmVydCIsIlBhaW50ZXJOYW1lcyIsImNvbnRleHQiLCJNYXRoIiwiX21ha2VDYW52YXNGb3JOYW1lcyIsImNhbnZhcyIsImF0dExhdExuZyIsImF0dFVWIiwiZHNPYmplY3QiLCJGbG9hdDMyQXJyYXkiLCJkc0luc3RhbmNlIiwicHJnIiwidmFvIiwiX2RlbGV0ZSIsInBhaW50IiwiX3RoaXMiLCJ0ZXh0dXJlIiwiZml4ZWRDYW1lcmEiLCJjYW1lcmEiLCJnbCIsIm1ha2VDYW52YXNGb3JOYW1lcyIsImRvY3VtZW50IiwiRXJyb3IiLCJ3IiwiaCIsInNwYWNlIiwieCIsInkiLCJfaXRlcmF0b3JFcnJvciIsIk9iamVjdCIsIm5hbWUiLCJfYXR0TGF0TG5nIiwibWVhc3VyZSIsImNvb3JkcyIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsInRnZExvYWRBcnJheUJ1ZmZlciIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJTdGF0ZSIsIndlYmdsUHJlc2V0QmxlbmQiLCJWaWV3IiwiZGF0YVVSTCIsImluaXQiLCJjdHgiLCJidWZmIiwiZGF0YSIsInBhaW50ZXIiLCJQYWludGVyU3RhcnMiLCJkYXRhc2V0IiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNWO0FBRXZDLElBQU1FLFFBQVE7SUFBQyxhQUFZO0lBQTJoQixzQkFBcUI7QUFBMjZDO0FBQ3QvRCxJQUFNQyxPQUFPO0FBRUUsU0FBU0M7SUFDcEIscUJBQU87OzBCQUNILGtEQUFDO2dCQUFJLFdBQVU7MEJBQVksZ0VBQUNILCtDQUFJQTs7Ozs7Ozs7OzswQkFDaEMsa0RBQUNELHFEQUFRQTtnQkFBQyxPQUFPRTtnQkFBTyxNQUFNQzs7Ozs7Ozs7QUFFdEM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDTndCO0FBQzRCO0FBRWxCO0FBQ007QUFDQTtBQUVqQyxJQUFNWSw2QkFBTjs7Y0FBTUE7YUFBQUEsYUFhaUJDLE9BQW1CO2dDQWJwQ0Q7O2dCQWNYLGtCQWRXQSwyREFDWix3QkFBaUIsT0FBakIsU0FDQSx3QkFBaUIsT0FBakIsU0FDQSx3QkFBaUIsV0FBakIsU0FDQSx3QkFBaUIsU0FBakIsU0FFQSx3QkFBaUIsZUFBakIsZUFPNkJDLFVBQUFBLGVBUFosY0FBYyxJQUFJWCxvREFBb0JBLENBQUM7WUFDdkQsU0FBUztnQkFBRSxVQUFVO2dCQUFHLFVBQVU7b0JBQUM7b0JBQUc7b0JBQUc7aUJBQUU7WUFBQztZQUM1QyxNQUFNO1lBQ04sS0FBSztZQUNMLE1BQU1ZLEtBQUssRUFBRSxHQUFHO1FBQ2pCO1FBSUMsSUFBcUNDLHNCQUFBQSxzQkFBN0JDLFNBQTZCRCxvQkFBN0JDLFFBQVFDLFlBQXFCRixvQkFBckJFLFdBQVdDLFFBQVVILG9CQUFWRztRQUMzQixNQUFLLEtBQUssR0FBR0QsVUFBVSxNQUFNLElBQUk7UUFDakMsTUFBSyxPQUFPLEdBQUcsSUFBSVgsNENBQVlBLENBQUNPLFNBQzlCLFNBQVMsQ0FBQztZQUNWLFdBQVc7WUFDWCxXQUFXO1FBQ1osR0FDQyxVQUFVLENBQUNHLFFBQ1gsY0FBYztRQUNoQixJQUFNRyxXQUFXLElBQUloQiwwQ0FBVUEsQ0FBQztZQUMvQixXQUFXO1FBQ1o7UUFDQWdCLFNBQVMsR0FBRyxDQUFDLGFBQWEsSUFBSUMsYUFBYTtZQUFDO1lBQUc7WUFBRztZQUFHO1lBQUc7WUFBRztZQUFHO1lBQUc7U0FBRTtRQUNuRSxJQUFNQyxhQUFhLElBQUlsQiwwQ0FBVUEsQ0FDaEM7WUFDQyxXQUFXO1lBQ1gsT0FBTztRQUNSLEdBQ0E7WUFBRSxTQUFTO1FBQUU7UUFFZGtCLFdBQVcsR0FBRyxDQUFDLGFBQWEsSUFBSUQsYUFBYUg7UUFDN0NJLFdBQVcsR0FBRyxDQUFDLFNBQVMsSUFBSUQsYUFBYUY7UUFDekMsSUFBTUksTUFBTSxJQUFJakIsMENBQVVBLENBQUNRLFFBQVEsRUFBRSxFQUFFO1lBQUVGLE1BQUFBLG9DQUFJQTtZQUFFRCxNQUFBQSxvQ0FBSUE7UUFBQztRQUNwRCxJQUFNYSxNQUFNLElBQUloQiw4Q0FBY0EsQ0FBQ00sUUFBUSxFQUFFLEVBQUVTLEtBQUs7WUFBQ0g7WUFBVUU7U0FBVztRQUN0RSxNQUFLLEdBQUcsR0FBR0M7UUFDWCxNQUFLLEdBQUcsR0FBR0M7OztrQkF4Q0FYOztZQTJDWlksS0FBQUE7bUJBQUFBLFNBQUFBO2dCQUNDLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTTtnQkFDZixJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU07Z0JBQ2YsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNO1lBQ3BCOzs7WUFFQUMsS0FBQUE7bUJBQUFBLFNBQUFBO2dCQUNDLElBQW9EQyxRQUFBQSxJQUFJLEVBQWhEYixVQUE0Q2EsTUFBNUNiLFNBQVNTLE1BQW1DSSxNQUFuQ0osS0FBS0MsTUFBOEJHLE1BQTlCSCxLQUFLSSxVQUF5QkQsTUFBekJDLFNBQVNDLGNBQWdCRixNQUFoQkU7Z0JBQ3BDLElBQVFDLFNBQWVoQixRQUFmZ0IsUUFBUUMsS0FBT2pCLFFBQVBpQjtnQkFDaEJGLFlBQVksT0FBTyxDQUFDLFdBQVcsR0FBR0MsT0FBTyxPQUFPLENBQUMsV0FBVztnQkFDNURQLElBQUksR0FBRztnQkFDUEEsSUFBSSxTQUFTLENBQUMsYUFBYVQsUUFBUSxLQUFLLEdBQUdBLFFBQVEsTUFBTTtnQkFDekRTLElBQUksU0FBUyxDQUFDLG9CQUFvQlQsUUFBUSxNQUFNLEdBQUdBLFFBQVEsS0FBSztnQkFDaEVTLElBQUksZ0JBQWdCLENBQUMsc0JBQXNCTSxZQUFZLGVBQWU7Z0JBQ3RFTixJQUFJLGdCQUFnQixDQUFDLHVCQUF1Qk0sWUFBWSxnQkFBZ0I7Z0JBQ3hFRCxRQUFRLFFBQVEsQ0FBQyxHQUFHTCxLQUFLO2dCQUN6QkMsSUFBSSxJQUFJO2dCQUNSTyxHQUFHLG1CQUFtQixDQUFDQSxHQUFHLGNBQWMsRUFBRSxHQUFHLEdBQUcsSUFBSSxDQUFDLEtBQUs7WUFDM0Q7OztXQTdEWWxCO0VBQXFCUiwwQ0FBVUEsRUE4RDNDO0FBRUQ7O0NBRUMsR0FDRCxTQUFTMkI7SUFLUixJQUFNZixTQUFTZ0IsU0FBUyxhQUFhLENBQUM7SUFDdEMsSUFBTW5CLFVBQVVHLE9BQU8sVUFBVSxDQUFDO0lBQ2xDLElBQUksQ0FBQ0gsU0FBUyxNQUFNLElBQUlvQixNQUFNO0lBRTlCekIsc0RBQVVBLENBQUNDLDRCQUFLQSxFQUFFO1FBQUM7UUFBTztZQUFDO1lBQVM7WUFBVTtnQkFBRSxLQUFLO2dCQUFHLEtBQUs7WUFBRTtTQUFFO0tBQUM7SUFDbEUsSUFBTVEsWUFBc0IsRUFBRTtJQUM5QixJQUFNQyxRQUFrQixFQUFFO0lBQzFCLElBQU1nQixJQUFJO0lBQ1YsSUFBTUMsSUFBSTtJQUNWLElBQU1DLFFBQVE7SUFDZHBCLE9BQU8sS0FBSyxHQUFHa0I7SUFDZmxCLE9BQU8sTUFBTSxHQUFHbUI7SUFDaEJ0QixRQUFRLFNBQVMsQ0FBQyxHQUFHLEdBQUdxQixHQUFHQztJQUMzQnRCLFFBQVEsSUFBSSxHQUFHO0lBQ2ZBLFFBQVEsWUFBWSxHQUFHO0lBQ3ZCQSxRQUFRLFNBQVMsR0FBRztJQUNwQixJQUFJd0IsSUFBSTtJQUNSLElBQUlDLElBQUk7UUFDSEMsa0NBQUFBLDJCQUFBQTs7UUFBTCxRQUFLQSxZQUFjQyxPQUFPLElBQUksQ0FBQy9CLDRCQUFLQSxzQkFBL0I4QixTQUFBQSw2QkFBQUEsUUFBQUEseUJBQUFBLGlDQUErRDtZQUEvREEsSUFBTUUsT0FBTkY7Z0JBU0pHO1lBUkEsSUFBTUMsVUFBVTlCLFFBQVEsV0FBVyxDQUFDNEI7WUFDcEMsSUFBSUosSUFBSU0sUUFBUSxLQUFLLEdBQUdULElBQUlFLE9BQU87Z0JBQ2xDQyxJQUFJO2dCQUNKQyxLQUFLO1lBQ047WUFDQSxJQUFNTSxTQUFTbkMsNEJBQUssQ0FBQ2dDLEtBQUs7WUFDMUIsSUFBSSxDQUFDRyxRQUFRO1lBRWJGLENBQUFBLGFBQUFBLFdBQVUsSUFBSSxPQUFkQSxZQUFlLHFCQUFHRTtZQUNsQjFCLE1BQU0sSUFBSSxDQUFDbUIsSUFBSUgsR0FBSUksQ0FBQUEsSUFBSSxFQUFDLElBQUtILEdBQUlRLENBQUFBLFFBQVEsS0FBSyxHQUFHUCxRQUFRLEtBQUtGO1lBQzlEckIsUUFBUSxRQUFRLENBQUM0QixNQUFNSixHQUFHQztZQUMxQkQsS0FBS00sUUFBUSxLQUFLLEdBQUdQO1FBQ3RCOztRQWJLRztRQUFBQTs7O2lCQUFBQSw2QkFBQUE7Z0JBQUFBOzs7Z0JBQUFBO3NCQUFBQTs7OztJQWNMLE9BQU87UUFBRXZCLFFBQUFBO1FBQVFDLFdBQUFBO1FBQVdDLE9BQUFBO0lBQU07QUFDbkM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDNUd3QjtBQUVpQjtBQUNOO0FBQ1k7QUFDUDtBQUNBO0FBRXhDLFNBQVM7QUFDVCxTQUFTa0MsS0FBS0MsR0FBZTtJQUM1QixJQUFJUix3REFBd0JBLENBQUNRLEtBQUs7UUFDakMsY0FBYztJQUNmO0lBQ0FBLElBQUksR0FBRyxDQUFDLElBQUlOLCtDQUFlQSxDQUFDTSxLQUFLO1FBQUUsT0FBTztZQUFDO1lBQUc7WUFBRztZQUFHO1NBQUU7SUFBQztJQUN2REEsSUFBSSxLQUFLO0lBQ1RQLHNEQUFrQkEsQ0FBQ0ssMkJBQU9BLEVBQUUsSUFBSSxDQUFDLFNBQUNHO1FBQ2pDLElBQUksQ0FBQ0EsTUFBTTtRQUVYLElBQU1DLE9BQU8sSUFBSW5DLGFBQWFrQztRQUM5QixJQUFNRSxVQUFVLElBQUlDLGFBQWFKLEtBQUtFO1FBQ3RDRixJQUFJLEdBQUcsQ0FDTixJQUFJTCwrQ0FBZUEsQ0FBQ0ssS0FBSztZQUN4QixPQUFPSixzREFBc0I7WUFDN0IsVUFBVTtnQkFBQyxJQUFJckMsNENBQVlBLENBQUN5QztnQkFBTUc7YUFBUTtRQUMzQztRQUVESCxJQUFJLEtBQUs7SUFDVjtBQUNEO0FBQ0EsT0FBTztBQUVRLFNBQVN2RDtJQUN2QixxQkFBTyxrREFBQ29ELGdEQUFJQTtRQUFDLFNBQVNFOzs7Ozs7QUFDdkI7QUFFQSw0QkFBNEI7QUFDckIsSUFBTUssNkJBQU47O2NBQU1BO2FBQUFBLGFBaUJNNUMsT0FBbUIsRUFDcEMwQyxJQUFrQjtnQ0FsQlBFOztnQkFvQlgsa0JBcEJXQSwyREFDWixrQkFBa0I7UUFDbEIsd0JBQWlCLFNBQWpCLFNBQ0Esd0JBQWlCLE9BQWpCLFNBQ0Esd0JBQWlCLE9BQWpCLFNBRUEsd0JBQWlCLGVBQWpCLGVBV2tCNUMsVUFBQUEsZUFYRCxjQUFjLElBQUlYLG9EQUFvQkEsQ0FBQztZQUN2RCxTQUFTO2dCQUFFLFVBQVU7WUFBRTtZQUN2QixNQUFNO1lBQ04sS0FBSztZQUNMLE1BQU1ZLEtBQUssRUFBRSxHQUFHO1FBQ2pCO1FBVUMsTUFBSyxLQUFLLEdBQUd5QyxLQUFLLE1BQU0sSUFBSTtRQUM1QixNQUFLLEdBQUcsR0FBRyxJQUFJbEQsMENBQVVBLENBQUNRLFFBQVEsRUFBRSxFQUFFO1lBQ3JDRixNQUFBQSxvQ0FBSUE7WUFDSkQsTUFBQUEsb0NBQUlBO1FBQ0w7UUFDQSxJQUFNZ0QsVUFBVSxJQUFJdkQsMENBQVVBLENBQUM7WUFDOUIsU0FBUztRQUNWO1FBQ0F1RCxRQUFRLEdBQUcsQ0FBQyxXQUFXSDtRQUN2QixNQUFLLEdBQUcsR0FBRyxJQUFJaEQsOENBQWNBLENBQUNNLFFBQVEsRUFBRSxFQUFFLE1BQUssR0FBRyxFQUFFO1lBQUM2QztTQUFROzs7a0JBOUJsREQ7O1lBaUNaaEMsS0FBQUE7bUJBQUFBLFNBQUFBO2dCQUNDLElBQTJDQyxRQUFBQSxJQUFJLEVBQXZDYixVQUFtQ2EsTUFBbkNiLFNBQVNTLE1BQTBCSSxNQUExQkosS0FBS0MsTUFBcUJHLE1BQXJCSCxLQUFLSyxjQUFnQkYsTUFBaEJFO2dCQUMzQixJQUFRQyxTQUFlaEIsUUFBZmdCLFFBQVFDLEtBQU9qQixRQUFQaUI7Z0JBQ2hCRixZQUFZLE9BQU8sQ0FBQyxXQUFXLEdBQUdDLE9BQU8sT0FBTyxDQUFDLFdBQVc7Z0JBQzVEUCxJQUFJLEdBQUc7Z0JBQ1BBLElBQUksZ0JBQWdCLENBQUMsc0JBQXNCTSxZQUFZLGVBQWU7Z0JBQ3RFTixJQUFJLGdCQUFnQixDQUFDLHVCQUF1Qk0sWUFBWSxnQkFBZ0I7Z0JBQ3hFTixJQUFJLFNBQVMsQ0FDWix1QkFDQVIsS0FBSyxHQUFHLENBQUNELFFBQVEsS0FBSyxFQUFFQSxRQUFRLE1BQU0sSUFBSTtnQkFFM0NVLElBQUksSUFBSTtnQkFDUk8sR0FBRyxVQUFVLENBQUNBLEdBQUcsTUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLEtBQUs7WUFDdkM7OztZQUVBTixLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNO2dCQUNmLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTTtZQUNoQjs7O1dBbkRZaUM7RUFxRGIsT0FBTztDQXJEMkJyRCwwQ0FBVUEsRUFvRDNDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3BHeUM7QUFDakI7QUFDYTtBQUNHO0FBRXpDOztDQUVDLEdBQ0QsSUFBTTJELGVBQWU7QUFTckI7Ozs7Q0FJQyxHQUNjLFNBQVNsRSxTQUFTbUUsS0FBOEI7UUFBNUJDLFFBQUZELE1BQUVDLE9BQU9DLE9BQVRGLE1BQVNFO0lBQ3pDLElBQU1DLFFBQVFDLGNBQWNMO0lBQzVCLElBQWdDTSxtQ0FBQUEseUNBQWMsQ0FBQztlQUFNLENBQUNDLFFBQVFQO1lBQXZEUSxXQUF5QkYsb0JBQWZHLGNBQWVIO0lBQ2hDLElBQWdDSSxvQ0FBQUEseUNBQWMsQ0FBQyxZQUF4Q0MsV0FBeUJELHFCQUFmRSxjQUFlRjtJQUNoQyxJQUFNRyxVQUFVTCxZQUFZLENBQUNKO0lBQzdCLHFCQUNDLGtEQUFDO1FBQUksV0FBWSxjQUE0QixPQUFmTCx5REFBYzs7MEJBQzNDLGtEQUFDO2dCQUFJLFdBQVdBLHdEQUFhOztvQkFDM0JLLHVCQUNBLGtEQUFDUix5Q0FBVUE7d0JBQUMsU0FBUTt3QkFBV2tCLFNBQVMsU0FBVEE7bUNBQWVMLFlBQVksQ0FBQ0Q7O2tDQUN6REEsV0FBVyxjQUFjOzs7Ozs7b0JBRzNCSyx5QkFDQSxrREFBQ2pCLHlDQUFVQTt3QkFBQyxTQUFRO3dCQUFXa0IsU0FBUyxTQUFUQTttQ0FBZUYsWUFBWSxDQUFDRDs7a0NBQ3pEQSxXQUFXLHNCQUFzQjs7Ozs7Ozs7Ozs7O1lBSXBDRSx5QkFBVyxrREFBQ2YsdUNBQVVBO2dCQUFDLFVBQVM7Z0JBQU0sT0FBT2EsV0FBV1IsT0FBT0Q7Ozs7Ozs7Ozs7OztBQUduRTtBQUVBLFNBQVNLLFFBQVFRLEtBQWE7SUFDN0IsT0FBTyxPQUFPQyxXQUFXLGVBQWVBLE9BQU8sVUFBVSxDQUFDRCxPQUFPLE9BQU87QUFDekU7QUFFQSxTQUFTVixjQUFjVSxLQUFhO0lBQ25DLE9BQU9sQixxREFBMEIsQ0FDaEMsU0FBQ29CO1FBQ0EsSUFBTUMsUUFBUUYsT0FBTyxVQUFVLENBQUNEO1FBQ2hDRyxNQUFNLGdCQUFnQixDQUFDLFVBQVVEO1FBQ2pDLE9BQU87bUJBQU1DLE1BQU0sbUJBQW1CLENBQUMsVUFBVUQ7O0lBQ2xELEdBQ0E7ZUFBTVYsUUFBUVE7O0FBRWhCOzs7Ozs7Ozs7O0FDM0RvQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDQW5COzs7Ozs7Ozs7Ozs7Ozs7MEJBRWY7Ozs7Ozs7Ozs7Ozs7OzBCQUlDOzs7Ozs7OzswQkFFSDs7Ozs7Ozs7O29CQUVBO29CQUFBO2tDQUNBOzs7Ozs7b0JBQVc7b0JBQUE7a0NBQThEOzs7Ozs7b0JBQU07aUJBQUE7Ozs7Ozs7Ozs7Ozs7MENBRzdFOzs7Ozs7NEJBQUc7eUJBQUE7Ozs7Ozs7Ozs7MENBQ0g7Ozs7Ozs0QkFBRzt5QkFBQTs7Ozs7Ozs7OzswQ0FDSDs7Ozs7OzRCQUFHO3lCQUFBOzs7Ozs7Ozs7OzBDQUNIOzs7Ozs7NEJBQUc7eUJBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7b0JBRUw7b0JBQUE7a0NBQTBDOzs7Ozs7b0JBQVk7aUJBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O29CQTJCdEQ7b0JBQUE7a0NBQXlCOzs7Ozs7b0JBQW9CO2lCQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBd0M3Qzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzBCQW1CQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzBCQU9BOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzswQkFZQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztvQkFVQTtvQkFBQTtrQ0FBa0M7Ozs7OztvQkFBUztpQkFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBYzNDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNwSkE7QUFDQSxZQUFZLGVBQWU7QUFDM0IsWUFBWSxvQ0FBb0M7QUFDaEQ7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsV0FBVyx5QkFBeUI7QUFDcEM7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjLDhCQUE4QjtBQUM1QztBQUNBLGNBQWMsOERBQThEO0FBQzVFO0FBQ0EsY0FBYyw0QkFBNEI7QUFDMUM7QUFDQTs7QUFFeUI7O0FBRXpCLFdBQVcseUJBQXlCO0FBQ3BDOztBQUVBLG1CQUFtQixvQ0FBbUI7O0FBRXRDO0FBQ0E7QUFDQTtBQUNBLFdBQVcsOERBQThEO0FBQ3pFO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDTztBQUNQLDRCQUE0QixpQ0FBZ0I7O0FBRTVDO0FBQ0EsU0FBUyw4QkFBYTtBQUN0QjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLGNBQWM7QUFDZCxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLFdBQVcsaUJBQWlCO0FBQzVCO0FBQ0EsYUFBYTtBQUNiO0FBQ0EsZUFBZTtBQUNmO0FBQ087QUFDUCxhQUFhLHlCQUF5QjtBQUN0Qzs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7O0FBRUEsU0FBUyxvQ0FBbUI7QUFDNUI7QUFDQSxLQUFLLHFCQUFxQjtBQUMxQjtBQUNBO0FBQ0E7Ozs7O0FDbEZBLDhCQUE4Qix5cmpCQUF5cmpCLEUifQ==