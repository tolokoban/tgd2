"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_custom-shader_holes_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-1a12f1"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
67496(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/background.208b55e8a2b87b4d.png";

},
67467(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/shield.01e1d6d9a55620b3.glb";

},
62268(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (ViewShield)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _tolokoban_tgd__rspack_import_2 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_3 = __webpack_require__(43475);
/* import */ var _assets_shield_glb__rspack_import_4 = __webpack_require__(67467);
/* import */ var _assets_background_png__rspack_import_5 = __webpack_require__(67496);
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
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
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






function ViewShield() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_3["default"], {
        onReady: init,
        assets: {
            image: {
                background: _assets_background_png__rspack_import_5
            },
            glb: {
                shield: _assets_shield_glb__rspack_import_4
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/_/Shield/Shield.demo.tsx",
        lineNumber: 25,
        columnNumber: 3
    }, this);
}
// #region Initialising WebGL
function init(context, assets) {
    var asset = assets.glb.shield;
    var background = assets.image.background;
    var w = 4096;
    var h = w;
    var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_2.tgdCanvasCreateWithContext2D)(w, h), canvas = _tgdCanvasCreateWithContext2D.canvas, ctx = _tgdCanvasCreateWithContext2D.ctx;
    var holes = new _tolokoban_tgd__rspack_import_2.TgdTexture2D(context).loadBitmap(canvas);
    ctx.clearRect(0, 0, w, h);
    var count = 0;
    window.setInterval(function() {
        if (count > 59) {
            ctx.clearRect(0, 0, w, h);
            count = 0;
            return;
        }
        count++;
        ctx.fillStyle = "#fff";
        var x = Math.random() * w;
        var y = Math.random() * h;
        var r = 50 + 400 * Math.random();
        ctx.beginPath();
        ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
        ctx.fill();
        holes.loadBitmap(canvas);
        context.paint();
    }, 500);
    context.camera.transfo.distance = 2.5;
    var painter = new _tolokoban_tgd__rspack_import_2.TgdPainterMeshGltf(context, {
        asset: asset,
        material: function material(param) {
            var color = param.color;
            if (!_instanceof(color, _tolokoban_tgd__rspack_import_2.TgdTexture2D)) throw Error("No abedo provided!");
            return new MaterialHole({
                abedo: color,
                holes: holes
            });
        }
    });
    var orbiter = new _tolokoban_tgd__rspack_import_2.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 500
    });
    context.add(new _tolokoban_tgd__rspack_import_2.TgdPainterState(context, {
        depth: _tolokoban_tgd__rspack_import_2.webglPresetDepth.less,
        blend: _tolokoban_tgd__rspack_import_2.webglPresetBlend.alpha,
        children: [
            new _tolokoban_tgd__rspack_import_2.TgdPainterClear(context, {
                color: new _tolokoban_tgd__rspack_import_2.TgdVec4(0.5, 0.5, 0.5, 1),
                depth: 1
            }),
            new _tolokoban_tgd__rspack_import_2.TgdPainterBackground(context, {
                texture: new _tolokoban_tgd__rspack_import_2.TgdTexture2D(context).loadBitmap(background)
            }),
            painter
        ]
    }));
    context.paint();
    context.canvas.addEventListener("dblclick", function() {
        orbiter.reset(300);
    });
}
var MaterialHole = /*#__PURE__*/ function(TgdMaterial) {
    "use strict";
    _inherits(MaterialHole, TgdMaterial);
    function MaterialHole(options) {
        _class_call_check(this, MaterialHole);
        var _this;
        _this = _call_super(this, MaterialHole, [
            {
                uniforms: {
                    texAbedo: "sampler2D",
                    texHoles: "sampler2D",
                    uniLightDir: "vec3"
                },
                varyings: {
                    varNormal: "vec3",
                    varUV: "vec2"
                },
                fragmentShaderCode: [
                    "vec3 normal = normalize(varNormal);",
                    "float light = abs(dot(normal, uniLightDir));",
                    "light = pow(light, 9.0) * 0.9;",
                    "light += 0.2;",
                    "vec3 color = texture(texAbedo, varUV).rgb;",
                    "float spec = max(0.0, reflect(uniLightDir, normal).z);",
                    "spec = pow(spec, 20.0);",
                    "vec3 holes = texture(texHoles, varUV).rgb;",
                    "if (holes.r > 0.99) discard;",
                    "return vec4(color * light + spec + holes * 0.25, 1.0 - holes.r);"
                ],
                vertexShaderCode: [
                    "varNormal = mat3(uniModelViewMatrix) * NORMAL;",
                    "varUV = TEXCOORD_0;"
                ],
                setUniforms: function setUniforms(param) {
                    var program = param.program;
                    program.uniform3fv("uniLightDir", _assert_this_initialized(_this).lightDirection);
                    _assert_this_initialized(_this).options.abedo.activate(0, program, "texAbedo");
                    _assert_this_initialized(_this).options.holes.activate(1, program, "texHoles");
                }
            }
        ]), _define_property(_this, "options", void 0), _define_property(_this, "lightDirection", void 0), _this.options = options, _this.lightDirection = new _tolokoban_tgd__rspack_import_2.TgdVec3(0.1, 0.2, 1);
        return _this;
    }
    return MaterialHole;
} //#endregion
(_tolokoban_tgd__rspack_import_2.TgdMaterial);


},
54262(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _Shield_demo__rspack_import_2 = __webpack_require__(62268);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initialising WebGL": "function init(context: TgdContext, assets: Assets) {\n\tconst asset = assets.glb.shield;\n\tconst background = assets.image.background;\n\n\tconst w = 4096;\n\tconst h = w;\n\tconst { canvas, ctx } = tgdCanvasCreateWithContext2D(w, h);\n\tconst holes = new TgdTexture2D(context).loadBitmap(canvas);\n\tctx.clearRect(0, 0, w, h);\n\tlet count = 0;\n\twindow.setInterval(() => {\n\t\tif (count > 59) {\n\t\t\tctx.clearRect(0, 0, w, h);\n\t\t\tcount = 0;\n\t\t\treturn;\n\t\t}\n\n\t\tcount++;\n\t\tctx.fillStyle = \"#fff\";\n\t\tconst x = Math.random() * w;\n\t\tconst y = Math.random() * h;\n\t\tconst r = 50 + 400 * Math.random();\n\t\tctx.beginPath();\n\t\tctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);\n\t\tctx.fill();\n\t\tholes.loadBitmap(canvas);\n\t\tcontext.paint();\n\t}, 500);\n\tcontext.camera.transfo.distance = 2.5;\n\tconst painter = new TgdPainterMeshGltf(context, {\n\t\tasset,\n\t\tmaterial: ({ color }) => {\n\t\t\tif (!(color instanceof TgdTexture2D)) throw Error(\"No abedo provided!\");\n\n\t\t\treturn new MaterialHole({ abedo: color, holes });\n\t\t},\n\t});\n\tconst orbiter = new TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 500,\n\t});\n\tcontext.add(\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tblend: webglPresetBlend.alpha,\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterClear(context, {\n\t\t\t\t\tcolor: new TgdVec4(0.5, 0.5, 0.5, 1),\n\t\t\t\t\tdepth: 1,\n\t\t\t\t}),\n\t\t\t\tnew TgdPainterBackground(context, {\n\t\t\t\t\ttexture: new TgdTexture2D(context).loadBitmap(background),\n\t\t\t\t}),\n\t\t\t\tpainter,\n\t\t\t],\n\t\t}),\n\t);\n\tcontext.paint();\n\tcontext.canvas.addEventListener(\"dblclick\", () => {\n\t\torbiter.reset(300);\n\t});\n}",
    "Class MaterialHole": "interface MaterialHoleOptions {\n\tabedo: TgdTexture2D;\n\tholes: TgdTexture2D;\n}\n\nclass MaterialHole extends TgdMaterial {\n\tprivate readonly lightDirection = new TgdVec3(0.1, 0.2, 1);\n\n\tconstructor(private readonly options: MaterialHoleOptions) {\n\t\tsuper({\n\t\t\tuniforms: {\n\t\t\t\ttexAbedo: \"sampler2D\",\n\t\t\t\ttexHoles: \"sampler2D\",\n\t\t\t\tuniLightDir: \"vec3\",\n\t\t\t},\n\t\t\tvaryings: {\n\t\t\t\tvarNormal: \"vec3\",\n\t\t\t\tvarUV: \"vec2\",\n\t\t\t},\n\t\t\tfragmentShaderCode: [\n\t\t\t\t\"vec3 normal = normalize(varNormal);\",\n\t\t\t\t`float light = abs(dot(normal, uniLightDir));`,\n\t\t\t\t`light = pow(light, 9.0) * 0.9;`,\n\t\t\t\t`light += 0.2;`,\n\t\t\t\t`vec3 color = texture(texAbedo, varUV).rgb;`,\n\t\t\t\t`float spec = max(0.0, reflect(uniLightDir, normal).z);`,\n\t\t\t\t`spec = pow(spec, 20.0);`,\n\t\t\t\t`vec3 holes = texture(texHoles, varUV).rgb;`,\n\t\t\t\t`if (holes.r > 0.99) discard;`,\n\t\t\t\t`return vec4(color * light + spec + holes * 0.25, 1.0 - holes.r);`,\n\t\t\t],\n\t\t\tvertexShaderCode: [\n\t\t\t\t\"varNormal = mat3(uniModelViewMatrix) * NORMAL;\",\n\t\t\t\t\"varUV = TEXCOORD_0;\",\n\t\t\t],\n\t\t\tsetUniforms: ({ program }: { program: TgdProgram }): void => {\n\t\t\t\tprogram.uniform3fv(\"uniLightDir\", this.lightDirection);\n\n\t\t\t\tthis.options.abedo.activate(0, program, \"texAbedo\");\n\t\t\t\tthis.options.holes.activate(1, program, \"texHoles\");\n\t\t\t},\n\t\t});\n\t}\n}"
};
var FULL = "import * as React from \"react\";\nimport {\n\ttgdCanvasCreateWithContext2D,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterial,\n\tTgdPainterBackground,\n\tTgdPainterClear,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\ttype TgdProgram,\n\tTgdTexture2D,\n\tTgdVec3,\n\tTgdVec4,\n\twebglPresetBlend,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport AssetGlb from \"../assets/shield.glb\";\nimport AssetBackground from \"../assets/background.png\";\n\nexport default function ViewShield() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\tbackground: AssetBackground,\n\t\t\t\t},\n\t\t\t\tglb: {\n\t\t\t\t\tshield: AssetGlb,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst asset = assets.glb.shield;\n\tconst background = assets.image.background;\n\n\tconst w = 4096;\n\tconst h = w;\n\tconst { canvas, ctx } = tgdCanvasCreateWithContext2D(w, h);\n\tconst holes = new TgdTexture2D(context).loadBitmap(canvas);\n\tctx.clearRect(0, 0, w, h);\n\tlet count = 0;\n\twindow.setInterval(() => {\n\t\tif (count > 59) {\n\t\t\tctx.clearRect(0, 0, w, h);\n\t\t\tcount = 0;\n\t\t\treturn;\n\t\t}\n\n\t\tcount++;\n\t\tctx.fillStyle = \"#fff\";\n\t\tconst x = Math.random() * w;\n\t\tconst y = Math.random() * h;\n\t\tconst r = 50 + 400 * Math.random();\n\t\tctx.beginPath();\n\t\tctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);\n\t\tctx.fill();\n\t\tholes.loadBitmap(canvas);\n\t\tcontext.paint();\n\t}, 500);\n\tcontext.camera.transfo.distance = 2.5;\n\tconst painter = new TgdPainterMeshGltf(context, {\n\t\tasset,\n\t\tmaterial: ({ color }) => {\n\t\t\tif (!(color instanceof TgdTexture2D)) throw Error(\"No abedo provided!\");\n\n\t\t\treturn new MaterialHole({ abedo: color, holes });\n\t\t},\n\t});\n\tconst orbiter = new TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 500,\n\t});\n\tcontext.add(\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tblend: webglPresetBlend.alpha,\n\t\t\tchildren: [\n\t\t\t\tnew TgdPainterClear(context, {\n\t\t\t\t\tcolor: new TgdVec4(0.5, 0.5, 0.5, 1),\n\t\t\t\t\tdepth: 1,\n\t\t\t\t}),\n\t\t\t\tnew TgdPainterBackground(context, {\n\t\t\t\t\ttexture: new TgdTexture2D(context).loadBitmap(background),\n\t\t\t\t}),\n\t\t\t\tpainter,\n\t\t\t],\n\t\t}),\n\t);\n\tcontext.paint();\n\tcontext.canvas.addEventListener(\"dblclick\", () => {\n\t\torbiter.reset(300);\n\t});\n}\n\ninterface MaterialHoleOptions {\n\tabedo: TgdTexture2D;\n\tholes: TgdTexture2D;\n}\n\nclass MaterialHole extends TgdMaterial {\n\tprivate readonly lightDirection = new TgdVec3(0.1, 0.2, 1);\n\n\tconstructor(private readonly options: MaterialHoleOptions) {\n\t\tsuper({\n\t\t\tuniforms: {\n\t\t\t\ttexAbedo: \"sampler2D\",\n\t\t\t\ttexHoles: \"sampler2D\",\n\t\t\t\tuniLightDir: \"vec3\",\n\t\t\t},\n\t\t\tvaryings: {\n\t\t\t\tvarNormal: \"vec3\",\n\t\t\t\tvarUV: \"vec2\",\n\t\t\t},\n\t\t\tfragmentShaderCode: [\n\t\t\t\t\"vec3 normal = normalize(varNormal);\",\n\t\t\t\t`float light = abs(dot(normal, uniLightDir));`,\n\t\t\t\t`light = pow(light, 9.0) * 0.9;`,\n\t\t\t\t`light += 0.2;`,\n\t\t\t\t`vec3 color = texture(texAbedo, varUV).rgb;`,\n\t\t\t\t`float spec = max(0.0, reflect(uniLightDir, normal).z);`,\n\t\t\t\t`spec = pow(spec, 20.0);`,\n\t\t\t\t`vec3 holes = texture(texHoles, varUV).rgb;`,\n\t\t\t\t`if (holes.r > 0.99) discard;`,\n\t\t\t\t`return vec4(color * light + spec + holes * 0.25, 1.0 - holes.r);`,\n\t\t\t],\n\t\t\tvertexShaderCode: [\n\t\t\t\t\"varNormal = mat3(uniModelViewMatrix) * NORMAL;\",\n\t\t\t\t\"varUV = TEXCOORD_0;\",\n\t\t\t],\n\t\t\tsetUniforms: ({ program }: { program: TgdProgram }): void => {\n\t\t\t\tprogram.uniform3fv(\"uniLightDir\", this.lightDirection);\n\n\t\t\t\tthis.options.abedo.activate(0, program, \"texAbedo\");\n\t\t\t\tthis.options.holes.activate(1, program, \"texHoles\");\n\t\t\t},\n\t\t});\n\t}\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_Shield_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/_/Shield/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/_/Shield/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/_/Shield/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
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
76272(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _Shield__rspack_import_1 = __webpack_require__(54262);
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
        h1: "h1",
        p: "p"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Punching holes in a shield"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "In this example, we randomly punch some holes in a mesh. For this, we use two\ntextures: one for the abedo of the mesh, and another one for the holes."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "As usual, you can move the shield with your pointer."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_Shield__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx",
                lineNumber: 10,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/custom-shader/holes/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfY3VzdG9tLXNoYWRlcl9ob2xlc19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC0xYTEyZjEuMzRhZjEyMDBiOTRmNmM5MC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL2N1c3RvbS1zaGFkZXIvaG9sZXMvXy9TaGllbGQvU2hpZWxkLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9jdXN0b20tc2hhZGVyL2hvbGVzL18vU2hpZWxkL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvY3VzdG9tLXNoYWRlci9ob2xlcy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0ICogYXMgUmVhY3QgZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQge1xuXHR0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkTWF0ZXJpYWwsXG5cdFRnZFBhaW50ZXJCYWNrZ3JvdW5kLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoR2x0Zixcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR0eXBlIFRnZFByb2dyYW0sXG5cdFRnZFRleHR1cmUyRCxcblx0VGdkVmVjMyxcblx0VGdkVmVjNCxcblx0d2ViZ2xQcmVzZXRCbGVuZCxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuaW1wb3J0IEFzc2V0R2xiIGZyb20gXCIuLi9hc3NldHMvc2hpZWxkLmdsYlwiO1xuaW1wb3J0IEFzc2V0QmFja2dyb3VuZCBmcm9tIFwiLi4vYXNzZXRzL2JhY2tncm91bmQucG5nXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFZpZXdTaGllbGQoKSB7XG5cdHJldHVybiAoXG5cdFx0PFZpZXdcblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0aW1hZ2U6IHtcblx0XHRcdFx0XHRiYWNrZ3JvdW5kOiBBc3NldEJhY2tncm91bmQsXG5cdFx0XHRcdH0sXG5cdFx0XHRcdGdsYjoge1xuXHRcdFx0XHRcdHNoaWVsZDogQXNzZXRHbGIsXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG5cbi8vICNyZWdpb24gSW5pdGlhbGlzaW5nIFdlYkdMXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XG5cdGNvbnN0IGFzc2V0ID0gYXNzZXRzLmdsYi5zaGllbGQ7XG5cdGNvbnN0IGJhY2tncm91bmQgPSBhc3NldHMuaW1hZ2UuYmFja2dyb3VuZDtcblxuXHRjb25zdCB3ID0gNDA5Njtcblx0Y29uc3QgaCA9IHc7XG5cdGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQodywgaCk7XG5cdGNvbnN0IGhvbGVzID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGNhbnZhcyk7XG5cdGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XG5cdGxldCBjb3VudCA9IDA7XG5cdHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XG5cdFx0aWYgKGNvdW50ID4gNTkpIHtcblx0XHRcdGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XG5cdFx0XHRjb3VudCA9IDA7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Y291bnQrKztcblx0XHRjdHguZmlsbFN0eWxlID0gXCIjZmZmXCI7XG5cdFx0Y29uc3QgeCA9IE1hdGgucmFuZG9tKCkgKiB3O1xuXHRcdGNvbnN0IHkgPSBNYXRoLnJhbmRvbSgpICogaDtcblx0XHRjb25zdCByID0gNTAgKyA0MDAgKiBNYXRoLnJhbmRvbSgpO1xuXHRcdGN0eC5iZWdpblBhdGgoKTtcblx0XHRjdHguZWxsaXBzZSh4LCB5LCByLCByLCAwLCAwLCBNYXRoLlBJICogMik7XG5cdFx0Y3R4LmZpbGwoKTtcblx0XHRob2xlcy5sb2FkQml0bWFwKGNhbnZhcyk7XG5cdFx0Y29udGV4dC5wYWludCgpO1xuXHR9LCA1MDApO1xuXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMi41O1xuXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XG5cdFx0YXNzZXQsXG5cdFx0bWF0ZXJpYWw6ICh7IGNvbG9yIH0pID0+IHtcblx0XHRcdGlmICghKGNvbG9yIGluc3RhbmNlb2YgVGdkVGV4dHVyZTJEKSkgdGhyb3cgRXJyb3IoXCJObyBhYmVkbyBwcm92aWRlZCFcIik7XG5cblx0XHRcdHJldHVybiBuZXcgTWF0ZXJpYWxIb2xlKHsgYWJlZG86IGNvbG9yLCBob2xlcyB9KTtcblx0XHR9LFxuXHR9KTtcblx0Y29uc3Qgb3JiaXRlciA9IG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuXHRcdGluZXJ0aWFPcmJpdDogNTAwLFxuXHR9KTtcblx0Y29udGV4dC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHRcdFx0YmxlbmQ6IHdlYmdsUHJlc2V0QmxlbmQuYWxwaGEsXG5cdFx0XHRjaGlsZHJlbjogW1xuXHRcdFx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcblx0XHRcdFx0XHRjb2xvcjogbmV3IFRnZFZlYzQoMC41LCAwLjUsIDAuNSwgMSksXG5cdFx0XHRcdFx0ZGVwdGg6IDEsXG5cdFx0XHRcdH0pLFxuXHRcdFx0XHRuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwge1xuXHRcdFx0XHRcdHRleHR1cmU6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChiYWNrZ3JvdW5kKSxcblx0XHRcdFx0fSksXG5cdFx0XHRcdHBhaW50ZXIsXG5cdFx0XHRdLFxuXHRcdH0pLFxuXHQpO1xuXHRjb250ZXh0LnBhaW50KCk7XG5cdGNvbnRleHQuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoXCJkYmxjbGlja1wiLCAoKSA9PiB7XG5cdFx0b3JiaXRlci5yZXNldCgzMDApO1xuXHR9KTtcbn1cbi8vICNlbmRyZWdpb25cblxuLy8gI3JlZ2lvbiBDbGFzcyBNYXRlcmlhbEhvbGVcbmludGVyZmFjZSBNYXRlcmlhbEhvbGVPcHRpb25zIHtcblx0YWJlZG86IFRnZFRleHR1cmUyRDtcblx0aG9sZXM6IFRnZFRleHR1cmUyRDtcbn1cblxuY2xhc3MgTWF0ZXJpYWxIb2xlIGV4dGVuZHMgVGdkTWF0ZXJpYWwge1xuXHRwcml2YXRlIHJlYWRvbmx5IGxpZ2h0RGlyZWN0aW9uID0gbmV3IFRnZFZlYzMoMC4xLCAwLjIsIDEpO1xuXG5cdGNvbnN0cnVjdG9yKHByaXZhdGUgcmVhZG9ubHkgb3B0aW9uczogTWF0ZXJpYWxIb2xlT3B0aW9ucykge1xuXHRcdHN1cGVyKHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHRleEFiZWRvOiBcInNhbXBsZXIyRFwiLFxuXHRcdFx0XHR0ZXhIb2xlczogXCJzYW1wbGVyMkRcIixcblx0XHRcdFx0dW5pTGlnaHREaXI6IFwidmVjM1wiLFxuXHRcdFx0fSxcblx0XHRcdHZhcnlpbmdzOiB7XG5cdFx0XHRcdHZhck5vcm1hbDogXCJ2ZWMzXCIsXG5cdFx0XHRcdHZhclVWOiBcInZlYzJcIixcblx0XHRcdH0sXG5cdFx0XHRmcmFnbWVudFNoYWRlckNvZGU6IFtcblx0XHRcdFx0XCJ2ZWMzIG5vcm1hbCA9IG5vcm1hbGl6ZSh2YXJOb3JtYWwpO1wiLFxuXHRcdFx0XHRgZmxvYXQgbGlnaHQgPSBhYnMoZG90KG5vcm1hbCwgdW5pTGlnaHREaXIpKTtgLFxuXHRcdFx0XHRgbGlnaHQgPSBwb3cobGlnaHQsIDkuMCkgKiAwLjk7YCxcblx0XHRcdFx0YGxpZ2h0ICs9IDAuMjtgLFxuXHRcdFx0XHRgdmVjMyBjb2xvciA9IHRleHR1cmUodGV4QWJlZG8sIHZhclVWKS5yZ2I7YCxcblx0XHRcdFx0YGZsb2F0IHNwZWMgPSBtYXgoMC4wLCByZWZsZWN0KHVuaUxpZ2h0RGlyLCBub3JtYWwpLnopO2AsXG5cdFx0XHRcdGBzcGVjID0gcG93KHNwZWMsIDIwLjApO2AsXG5cdFx0XHRcdGB2ZWMzIGhvbGVzID0gdGV4dHVyZSh0ZXhIb2xlcywgdmFyVVYpLnJnYjtgLFxuXHRcdFx0XHRgaWYgKGhvbGVzLnIgPiAwLjk5KSBkaXNjYXJkO2AsXG5cdFx0XHRcdGByZXR1cm4gdmVjNChjb2xvciAqIGxpZ2h0ICsgc3BlYyArIGhvbGVzICogMC4yNSwgMS4wIC0gaG9sZXMucik7YCxcblx0XHRcdF0sXG5cdFx0XHR2ZXJ0ZXhTaGFkZXJDb2RlOiBbXG5cdFx0XHRcdFwidmFyTm9ybWFsID0gbWF0Myh1bmlNb2RlbFZpZXdNYXRyaXgpICogTk9STUFMO1wiLFxuXHRcdFx0XHRcInZhclVWID0gVEVYQ09PUkRfMDtcIixcblx0XHRcdF0sXG5cdFx0XHRzZXRVbmlmb3JtczogKHsgcHJvZ3JhbSB9OiB7IHByb2dyYW06IFRnZFByb2dyYW0gfSk6IHZvaWQgPT4ge1xuXHRcdFx0XHRwcm9ncmFtLnVuaWZvcm0zZnYoXCJ1bmlMaWdodERpclwiLCB0aGlzLmxpZ2h0RGlyZWN0aW9uKTtcblxuXHRcdFx0XHR0aGlzLm9wdGlvbnMuYWJlZG8uYWN0aXZhdGUoMCwgcHJvZ3JhbSwgXCJ0ZXhBYmVkb1wiKTtcblx0XHRcdFx0dGhpcy5vcHRpb25zLmhvbGVzLmFjdGl2YXRlKDEsIHByb2dyYW0sIFwidGV4SG9sZXNcIik7XG5cdFx0XHR9LFxuXHRcdH0pO1xuXHR9XG59XG4vLyNlbmRyZWdpb25cbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL1NoaWVsZC5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXNpbmcgV2ViR0xcIjpcImZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBhc3NldCA9IGFzc2V0cy5nbGIuc2hpZWxkO1xcblxcdGNvbnN0IGJhY2tncm91bmQgPSBhc3NldHMuaW1hZ2UuYmFja2dyb3VuZDtcXG5cXG5cXHRjb25zdCB3ID0gNDA5NjtcXG5cXHRjb25zdCBoID0gdztcXG5cXHRjb25zdCB7IGNhbnZhcywgY3R4IH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKHcsIGgpO1xcblxcdGNvbnN0IGhvbGVzID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGNhbnZhcyk7XFxuXFx0Y3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcXG5cXHRsZXQgY291bnQgPSAwO1xcblxcdHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XFxuXFx0XFx0aWYgKGNvdW50ID4gNTkpIHtcXG5cXHRcXHRcXHRjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xcblxcdFxcdFxcdGNvdW50ID0gMDtcXG5cXHRcXHRcXHRyZXR1cm47XFxuXFx0XFx0fVxcblxcblxcdFxcdGNvdW50Kys7XFxuXFx0XFx0Y3R4LmZpbGxTdHlsZSA9IFxcXCIjZmZmXFxcIjtcXG5cXHRcXHRjb25zdCB4ID0gTWF0aC5yYW5kb20oKSAqIHc7XFxuXFx0XFx0Y29uc3QgeSA9IE1hdGgucmFuZG9tKCkgKiBoO1xcblxcdFxcdGNvbnN0IHIgPSA1MCArIDQwMCAqIE1hdGgucmFuZG9tKCk7XFxuXFx0XFx0Y3R4LmJlZ2luUGF0aCgpO1xcblxcdFxcdGN0eC5lbGxpcHNlKHgsIHksIHIsIHIsIDAsIDAsIE1hdGguUEkgKiAyKTtcXG5cXHRcXHRjdHguZmlsbCgpO1xcblxcdFxcdGhvbGVzLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fSwgNTAwKTtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMi41O1xcblxcdGNvbnN0IHBhaW50ZXIgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldCxcXG5cXHRcXHRtYXRlcmlhbDogKHsgY29sb3IgfSkgPT4ge1xcblxcdFxcdFxcdGlmICghKGNvbG9yIGluc3RhbmNlb2YgVGdkVGV4dHVyZTJEKSkgdGhyb3cgRXJyb3IoXFxcIk5vIGFiZWRvIHByb3ZpZGVkIVxcXCIpO1xcblxcblxcdFxcdFxcdHJldHVybiBuZXcgTWF0ZXJpYWxIb2xlKHsgYWJlZG86IGNvbG9yLCBob2xlcyB9KTtcXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnN0IG9yYml0ZXIgPSBuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDUwMCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGJsZW5kOiB3ZWJnbFByZXNldEJsZW5kLmFscGhhLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDAuNSwgMC41LCAwLjUsIDEpLFxcblxcdFxcdFxcdFxcdFxcdGRlcHRoOiAxLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0dGV4dHVyZTogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGJhY2tncm91bmQpLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdHBhaW50ZXIsXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRjb250ZXh0LmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKFxcXCJkYmxjbGlja1xcXCIsICgpID0+IHtcXG5cXHRcXHRvcmJpdGVyLnJlc2V0KDMwMCk7XFxuXFx0fSk7XFxufVwiLFwiQ2xhc3MgTWF0ZXJpYWxIb2xlXCI6XCJpbnRlcmZhY2UgTWF0ZXJpYWxIb2xlT3B0aW9ucyB7XFxuXFx0YWJlZG86IFRnZFRleHR1cmUyRDtcXG5cXHRob2xlczogVGdkVGV4dHVyZTJEO1xcbn1cXG5cXG5jbGFzcyBNYXRlcmlhbEhvbGUgZXh0ZW5kcyBUZ2RNYXRlcmlhbCB7XFxuXFx0cHJpdmF0ZSByZWFkb25seSBsaWdodERpcmVjdGlvbiA9IG5ldyBUZ2RWZWMzKDAuMSwgMC4yLCAxKTtcXG5cXG5cXHRjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IG9wdGlvbnM6IE1hdGVyaWFsSG9sZU9wdGlvbnMpIHtcXG5cXHRcXHRzdXBlcih7XFxuXFx0XFx0XFx0dW5pZm9ybXM6IHtcXG5cXHRcXHRcXHRcXHR0ZXhBYmVkbzogXFxcInNhbXBsZXIyRFxcXCIsXFxuXFx0XFx0XFx0XFx0dGV4SG9sZXM6IFxcXCJzYW1wbGVyMkRcXFwiLFxcblxcdFxcdFxcdFxcdHVuaUxpZ2h0RGlyOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR2YXJ5aW5nczoge1xcblxcdFxcdFxcdFxcdHZhck5vcm1hbDogXFxcInZlYzNcXFwiLFxcblxcdFxcdFxcdFxcdHZhclVWOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRmcmFnbWVudFNoYWRlckNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXFwidmVjMyBub3JtYWwgPSBub3JtYWxpemUodmFyTm9ybWFsKTtcXFwiLFxcblxcdFxcdFxcdFxcdGBmbG9hdCBsaWdodCA9IGFicyhkb3Qobm9ybWFsLCB1bmlMaWdodERpcikpO2AsXFxuXFx0XFx0XFx0XFx0YGxpZ2h0ID0gcG93KGxpZ2h0LCA5LjApICogMC45O2AsXFxuXFx0XFx0XFx0XFx0YGxpZ2h0ICs9IDAuMjtgLFxcblxcdFxcdFxcdFxcdGB2ZWMzIGNvbG9yID0gdGV4dHVyZSh0ZXhBYmVkbywgdmFyVVYpLnJnYjtgLFxcblxcdFxcdFxcdFxcdGBmbG9hdCBzcGVjID0gbWF4KDAuMCwgcmVmbGVjdCh1bmlMaWdodERpciwgbm9ybWFsKS56KTtgLFxcblxcdFxcdFxcdFxcdGBzcGVjID0gcG93KHNwZWMsIDIwLjApO2AsXFxuXFx0XFx0XFx0XFx0YHZlYzMgaG9sZXMgPSB0ZXh0dXJlKHRleEhvbGVzLCB2YXJVVikucmdiO2AsXFxuXFx0XFx0XFx0XFx0YGlmIChob2xlcy5yID4gMC45OSkgZGlzY2FyZDtgLFxcblxcdFxcdFxcdFxcdGByZXR1cm4gdmVjNChjb2xvciAqIGxpZ2h0ICsgc3BlYyArIGhvbGVzICogMC4yNSwgMS4wIC0gaG9sZXMucik7YCxcXG5cXHRcXHRcXHRdLFxcblxcdFxcdFxcdHZlcnRleFNoYWRlckNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXFwidmFyTm9ybWFsID0gbWF0Myh1bmlNb2RlbFZpZXdNYXRyaXgpICogTk9STUFMO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFxcInZhclVWID0gVEVYQ09PUkRfMDtcXFwiLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0c2V0VW5pZm9ybXM6ICh7IHByb2dyYW0gfTogeyBwcm9ncmFtOiBUZ2RQcm9ncmFtIH0pOiB2b2lkID0+IHtcXG5cXHRcXHRcXHRcXHRwcm9ncmFtLnVuaWZvcm0zZnYoXFxcInVuaUxpZ2h0RGlyXFxcIiwgdGhpcy5saWdodERpcmVjdGlvbik7XFxuXFxuXFx0XFx0XFx0XFx0dGhpcy5vcHRpb25zLmFiZWRvLmFjdGl2YXRlKDAsIHByb2dyYW0sIFxcXCJ0ZXhBYmVkb1xcXCIpO1xcblxcdFxcdFxcdFxcdHRoaXMub3B0aW9ucy5ob2xlcy5hY3RpdmF0ZSgxLCBwcm9ncmFtLCBcXFwidGV4SG9sZXNcXFwiKTtcXG5cXHRcXHRcXHR9LFxcblxcdFxcdH0pO1xcblxcdH1cXG59XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCI7XFxuaW1wb3J0IHtcXG5cXHR0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJELFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkTWF0ZXJpYWwsXFxuXFx0VGdkUGFpbnRlckJhY2tncm91bmQsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoR2x0ZixcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0dHlwZSBUZ2RQcm9ncmFtLFxcblxcdFRnZFRleHR1cmUyRCxcXG5cXHRUZ2RWZWMzLFxcblxcdFRnZFZlYzQsXFxuXFx0d2ViZ2xQcmVzZXRCbGVuZCxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5pbXBvcnQgQXNzZXRHbGIgZnJvbSBcXFwiLi4vYXNzZXRzL3NoaWVsZC5nbGJcXFwiO1xcbmltcG9ydCBBc3NldEJhY2tncm91bmQgZnJvbSBcXFwiLi4vYXNzZXRzL2JhY2tncm91bmQucG5nXFxcIjtcXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBWaWV3U2hpZWxkKCkge1xcblxcdHJldHVybiAoXFxuXFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGFzc2V0cz17e1xcblxcdFxcdFxcdFxcdGltYWdlOiB7XFxuXFx0XFx0XFx0XFx0XFx0YmFja2dyb3VuZDogQXNzZXRCYWNrZ3JvdW5kLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0XFx0Z2xiOiB7XFxuXFx0XFx0XFx0XFx0XFx0c2hpZWxkOiBBc3NldEdsYixcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzKSB7XFxuXFx0Y29uc3QgYXNzZXQgPSBhc3NldHMuZ2xiLnNoaWVsZDtcXG5cXHRjb25zdCBiYWNrZ3JvdW5kID0gYXNzZXRzLmltYWdlLmJhY2tncm91bmQ7XFxuXFxuXFx0Y29uc3QgdyA9IDQwOTY7XFxuXFx0Y29uc3QgaCA9IHc7XFxuXFx0Y29uc3QgeyBjYW52YXMsIGN0eCB9ID0gdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCh3LCBoKTtcXG5cXHRjb25zdCBob2xlcyA9IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChjYW52YXMpO1xcblxcdGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XFxuXFx0bGV0IGNvdW50ID0gMDtcXG5cXHR3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xcblxcdFxcdGlmIChjb3VudCA+IDU5KSB7XFxuXFx0XFx0XFx0Y3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcXG5cXHRcXHRcXHRjb3VudCA9IDA7XFxuXFx0XFx0XFx0cmV0dXJuO1xcblxcdFxcdH1cXG5cXG5cXHRcXHRjb3VudCsrO1xcblxcdFxcdGN0eC5maWxsU3R5bGUgPSBcXFwiI2ZmZlxcXCI7XFxuXFx0XFx0Y29uc3QgeCA9IE1hdGgucmFuZG9tKCkgKiB3O1xcblxcdFxcdGNvbnN0IHkgPSBNYXRoLnJhbmRvbSgpICogaDtcXG5cXHRcXHRjb25zdCByID0gNTAgKyA0MDAgKiBNYXRoLnJhbmRvbSgpO1xcblxcdFxcdGN0eC5iZWdpblBhdGgoKTtcXG5cXHRcXHRjdHguZWxsaXBzZSh4LCB5LCByLCByLCAwLCAwLCBNYXRoLlBJICogMik7XFxuXFx0XFx0Y3R4LmZpbGwoKTtcXG5cXHRcXHRob2xlcy5sb2FkQml0bWFwKGNhbnZhcyk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH0sIDUwMCk7XFxuXFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDIuNTtcXG5cXHRjb25zdCBwYWludGVyID0gbmV3IFRnZFBhaW50ZXJNZXNoR2x0Zihjb250ZXh0LCB7XFxuXFx0XFx0YXNzZXQsXFxuXFx0XFx0bWF0ZXJpYWw6ICh7IGNvbG9yIH0pID0+IHtcXG5cXHRcXHRcXHRpZiAoIShjb2xvciBpbnN0YW5jZW9mIFRnZFRleHR1cmUyRCkpIHRocm93IEVycm9yKFxcXCJObyBhYmVkbyBwcm92aWRlZCFcXFwiKTtcXG5cXG5cXHRcXHRcXHRyZXR1cm4gbmV3IE1hdGVyaWFsSG9sZSh7IGFiZWRvOiBjb2xvciwgaG9sZXMgfSk7XFxuXFx0XFx0fSxcXG5cXHR9KTtcXG5cXHRjb25zdCBvcmJpdGVyID0gbmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiA1MDAsXFxuXFx0fSk7XFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRcXHRibGVuZDogd2ViZ2xQcmVzZXRCbGVuZC5hbHBoYSxcXG5cXHRcXHRcXHRjaGlsZHJlbjogW1xcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdGNvbG9yOiBuZXcgVGdkVmVjNCgwLjUsIDAuNSwgMC41LCAxKSxcXG5cXHRcXHRcXHRcXHRcXHRkZXB0aDogMSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlckJhY2tncm91bmQoY29udGV4dCwge1xcblxcdFxcdFxcdFxcdFxcdHRleHR1cmU6IG5ldyBUZ2RUZXh0dXJlMkQoY29udGV4dCkubG9hZEJpdG1hcChiYWNrZ3JvdW5kKSxcXG5cXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHRwYWludGVyLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0fSksXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0Y29udGV4dC5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcihcXFwiZGJsY2xpY2tcXFwiLCAoKSA9PiB7XFxuXFx0XFx0b3JiaXRlci5yZXNldCgzMDApO1xcblxcdH0pO1xcbn1cXG5cXG5pbnRlcmZhY2UgTWF0ZXJpYWxIb2xlT3B0aW9ucyB7XFxuXFx0YWJlZG86IFRnZFRleHR1cmUyRDtcXG5cXHRob2xlczogVGdkVGV4dHVyZTJEO1xcbn1cXG5cXG5jbGFzcyBNYXRlcmlhbEhvbGUgZXh0ZW5kcyBUZ2RNYXRlcmlhbCB7XFxuXFx0cHJpdmF0ZSByZWFkb25seSBsaWdodERpcmVjdGlvbiA9IG5ldyBUZ2RWZWMzKDAuMSwgMC4yLCAxKTtcXG5cXG5cXHRjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IG9wdGlvbnM6IE1hdGVyaWFsSG9sZU9wdGlvbnMpIHtcXG5cXHRcXHRzdXBlcih7XFxuXFx0XFx0XFx0dW5pZm9ybXM6IHtcXG5cXHRcXHRcXHRcXHR0ZXhBYmVkbzogXFxcInNhbXBsZXIyRFxcXCIsXFxuXFx0XFx0XFx0XFx0dGV4SG9sZXM6IFxcXCJzYW1wbGVyMkRcXFwiLFxcblxcdFxcdFxcdFxcdHVuaUxpZ2h0RGlyOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR2YXJ5aW5nczoge1xcblxcdFxcdFxcdFxcdHZhck5vcm1hbDogXFxcInZlYzNcXFwiLFxcblxcdFxcdFxcdFxcdHZhclVWOiBcXFwidmVjMlxcXCIsXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRmcmFnbWVudFNoYWRlckNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXFwidmVjMyBub3JtYWwgPSBub3JtYWxpemUodmFyTm9ybWFsKTtcXFwiLFxcblxcdFxcdFxcdFxcdGBmbG9hdCBsaWdodCA9IGFicyhkb3Qobm9ybWFsLCB1bmlMaWdodERpcikpO2AsXFxuXFx0XFx0XFx0XFx0YGxpZ2h0ID0gcG93KGxpZ2h0LCA5LjApICogMC45O2AsXFxuXFx0XFx0XFx0XFx0YGxpZ2h0ICs9IDAuMjtgLFxcblxcdFxcdFxcdFxcdGB2ZWMzIGNvbG9yID0gdGV4dHVyZSh0ZXhBYmVkbywgdmFyVVYpLnJnYjtgLFxcblxcdFxcdFxcdFxcdGBmbG9hdCBzcGVjID0gbWF4KDAuMCwgcmVmbGVjdCh1bmlMaWdodERpciwgbm9ybWFsKS56KTtgLFxcblxcdFxcdFxcdFxcdGBzcGVjID0gcG93KHNwZWMsIDIwLjApO2AsXFxuXFx0XFx0XFx0XFx0YHZlYzMgaG9sZXMgPSB0ZXh0dXJlKHRleEhvbGVzLCB2YXJVVikucmdiO2AsXFxuXFx0XFx0XFx0XFx0YGlmIChob2xlcy5yID4gMC45OSkgZGlzY2FyZDtgLFxcblxcdFxcdFxcdFxcdGByZXR1cm4gdmVjNChjb2xvciAqIGxpZ2h0ICsgc3BlYyArIGhvbGVzICogMC4yNSwgMS4wIC0gaG9sZXMucik7YCxcXG5cXHRcXHRcXHRdLFxcblxcdFxcdFxcdHZlcnRleFNoYWRlckNvZGU6IFtcXG5cXHRcXHRcXHRcXHRcXFwidmFyTm9ybWFsID0gbWF0Myh1bmlNb2RlbFZpZXdNYXRyaXgpICogTk9STUFMO1xcXCIsXFxuXFx0XFx0XFx0XFx0XFxcInZhclVWID0gVEVYQ09PUkRfMDtcXFwiLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0c2V0VW5pZm9ybXM6ICh7IHByb2dyYW0gfTogeyBwcm9ncmFtOiBUZ2RQcm9ncmFtIH0pOiB2b2lkID0+IHtcXG5cXHRcXHRcXHRcXHRwcm9ncmFtLnVuaWZvcm0zZnYoXFxcInVuaUxpZ2h0RGlyXFxcIiwgdGhpcy5saWdodERpcmVjdGlvbik7XFxuXFxuXFx0XFx0XFx0XFx0dGhpcy5vcHRpb25zLmFiZWRvLmFjdGl2YXRlKDAsIHByb2dyYW0sIFxcXCJ0ZXhBYmVkb1xcXCIpO1xcblxcdFxcdFxcdFxcdHRoaXMub3B0aW9ucy5ob2xlcy5hY3RpdmF0ZSgxLCBwcm9ncmFtLCBcXFwidGV4SG9sZXNcXFwiKTtcXG5cXHRcXHRcXHR9LFxcblxcdFxcdH0pO1xcblxcdH1cXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJSZWFjdCIsInRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQiLCJUZ2RNYXRlcmlhbCIsIlRnZFBhaW50ZXJCYWNrZ3JvdW5kIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2hHbHRmIiwiVGdkUGFpbnRlclN0YXRlIiwiVGdkVGV4dHVyZTJEIiwiVGdkVmVjMyIsIlRnZFZlYzQiLCJ3ZWJnbFByZXNldEJsZW5kIiwid2ViZ2xQcmVzZXREZXB0aCIsIlZpZXciLCJBc3NldEdsYiIsIkFzc2V0QmFja2dyb3VuZCIsIlZpZXdTaGllbGQiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsImFzc2V0IiwiYmFja2dyb3VuZCIsInciLCJoIiwiX3RnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJjYW52YXMiLCJjdHgiLCJob2xlcyIsImNvdW50Iiwid2luZG93IiwieCIsIk1hdGgiLCJ5IiwiciIsInBhaW50ZXIiLCJtYXRlcmlhbCIsImNvbG9yIiwiX2luc3RhbmNlb2YiLCJFcnJvciIsIk1hdGVyaWFsSG9sZSIsIm9yYml0ZXIiLCJvcHRpb25zIiwic2V0VW5pZm9ybXMiLCJwcm9ncmFtIiwiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJwYXJhbSIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIl9SZWFjdF91c2VTdGF0ZSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwiX1JlYWN0X3VzZVN0YXRlMSIsInNob3dGdWxsIiwic2V0U2hvd0Z1bGwiLCJ2aXNpYmxlIiwib25DbGljayIsInF1ZXJ5Iiwib25DaGFuZ2UiLCJtZWRpYSIsImRlZmF1bHQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBLHNEQUFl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