"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_custom-shader_holes_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-1a12f1"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfY3VzdG9tLXNoYWRlcl9ob2xlc19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC0xYTEyZjEuNTUxZTA2ZDIwOWQ1N2YzMy5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvY3VzdG9tLXNoYWRlci9ob2xlcy9fL1NoaWVsZC9TaGllbGQuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL2N1c3RvbS1zaGFkZXIvaG9sZXMvXy9TaGllbGQvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9jdXN0b20tc2hhZGVyL2hvbGVzL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7XG5cdHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2RNYXRlcmlhbCxcblx0VGdkUGFpbnRlckJhY2tncm91bmQsXG5cdFRnZFBhaW50ZXJDbGVhcixcblx0VGdkUGFpbnRlck1lc2hHbHRmLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdHR5cGUgVGdkUHJvZ3JhbSxcblx0VGdkVGV4dHVyZTJELFxuXHRUZ2RWZWMzLFxuXHRUZ2RWZWM0LFxuXHR3ZWJnbFByZXNldEJsZW5kLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCI7XG5pbXBvcnQgQXNzZXRHbGIgZnJvbSBcIi4uL2Fzc2V0cy9zaGllbGQuZ2xiXCI7XG5pbXBvcnQgQXNzZXRCYWNrZ3JvdW5kIGZyb20gXCIuLi9hc3NldHMvYmFja2dyb3VuZC5wbmdcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gVmlld1NoaWVsZCgpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHRpbWFnZToge1xuXHRcdFx0XHRcdGJhY2tncm91bmQ6IEFzc2V0QmFja2dyb3VuZCxcblx0XHRcdFx0fSxcblx0XHRcdFx0Z2xiOiB7XG5cdFx0XHRcdFx0c2hpZWxkOiBBc3NldEdsYixcblx0XHRcdFx0fSxcblx0XHRcdH19XG5cdFx0Lz5cblx0KTtcbn1cblxuLy8gI3JlZ2lvbiBJbml0aWFsaXNpbmcgV2ViR0xcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0Y29uc3QgYXNzZXQgPSBhc3NldHMuZ2xiLnNoaWVsZDtcblx0Y29uc3QgYmFja2dyb3VuZCA9IGFzc2V0cy5pbWFnZS5iYWNrZ3JvdW5kO1xuXG5cdGNvbnN0IHcgPSA0MDk2O1xuXHRjb25zdCBoID0gdztcblx0Y29uc3QgeyBjYW52YXMsIGN0eCB9ID0gdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCh3LCBoKTtcblx0Y29uc3QgaG9sZXMgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoY2FudmFzKTtcblx0Y3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcblx0bGV0IGNvdW50ID0gMDtcblx0d2luZG93LnNldEludGVydmFsKCgpID0+IHtcblx0XHRpZiAoY291bnQgPiA1OSkge1xuXHRcdFx0Y3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcblx0XHRcdGNvdW50ID0gMDtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRjb3VudCsrO1xuXHRcdGN0eC5maWxsU3R5bGUgPSBcIiNmZmZcIjtcblx0XHRjb25zdCB4ID0gTWF0aC5yYW5kb20oKSAqIHc7XG5cdFx0Y29uc3QgeSA9IE1hdGgucmFuZG9tKCkgKiBoO1xuXHRcdGNvbnN0IHIgPSA1MCArIDQwMCAqIE1hdGgucmFuZG9tKCk7XG5cdFx0Y3R4LmJlZ2luUGF0aCgpO1xuXHRcdGN0eC5lbGxpcHNlKHgsIHksIHIsIHIsIDAsIDAsIE1hdGguUEkgKiAyKTtcblx0XHRjdHguZmlsbCgpO1xuXHRcdGhvbGVzLmxvYWRCaXRtYXAoY2FudmFzKTtcblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH0sIDUwMCk7XG5cdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAyLjU7XG5cdGNvbnN0IHBhaW50ZXIgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcblx0XHRhc3NldCxcblx0XHRtYXRlcmlhbDogKHsgY29sb3IgfSkgPT4ge1xuXHRcdFx0aWYgKCEoY29sb3IgaW5zdGFuY2VvZiBUZ2RUZXh0dXJlMkQpKSB0aHJvdyBFcnJvcihcIk5vIGFiZWRvIHByb3ZpZGVkIVwiKTtcblxuXHRcdFx0cmV0dXJuIG5ldyBNYXRlcmlhbEhvbGUoeyBhYmVkbzogY29sb3IsIGhvbGVzIH0pO1xuXHRcdH0sXG5cdH0pO1xuXHRjb25zdCBvcmJpdGVyID0gbmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XG5cdFx0aW5lcnRpYU9yYml0OiA1MDAsXG5cdH0pO1xuXHRjb250ZXh0LmFkZChcblx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRibGVuZDogd2ViZ2xQcmVzZXRCbGVuZC5hbHBoYSxcblx0XHRcdGNoaWxkcmVuOiBbXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdFx0XHRcdGNvbG9yOiBuZXcgVGdkVmVjNCgwLjUsIDAuNSwgMC41LCAxKSxcblx0XHRcdFx0XHRkZXB0aDogMSxcblx0XHRcdFx0fSksXG5cdFx0XHRcdG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XG5cdFx0XHRcdFx0dGV4dHVyZTogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGJhY2tncm91bmQpLFxuXHRcdFx0XHR9KSxcblx0XHRcdFx0cGFpbnRlcixcblx0XHRcdF0sXG5cdFx0fSksXG5cdCk7XG5cdGNvbnRleHQucGFpbnQoKTtcblx0Y29udGV4dC5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcihcImRibGNsaWNrXCIsICgpID0+IHtcblx0XHRvcmJpdGVyLnJlc2V0KDMwMCk7XG5cdH0pO1xufVxuLy8gI2VuZHJlZ2lvblxuXG4vLyAjcmVnaW9uIENsYXNzIE1hdGVyaWFsSG9sZVxuaW50ZXJmYWNlIE1hdGVyaWFsSG9sZU9wdGlvbnMge1xuXHRhYmVkbzogVGdkVGV4dHVyZTJEO1xuXHRob2xlczogVGdkVGV4dHVyZTJEO1xufVxuXG5jbGFzcyBNYXRlcmlhbEhvbGUgZXh0ZW5kcyBUZ2RNYXRlcmlhbCB7XG5cdHByaXZhdGUgcmVhZG9ubHkgbGlnaHREaXJlY3Rpb24gPSBuZXcgVGdkVmVjMygwLjEsIDAuMiwgMSk7XG5cblx0Y29uc3RydWN0b3IocHJpdmF0ZSByZWFkb25seSBvcHRpb25zOiBNYXRlcmlhbEhvbGVPcHRpb25zKSB7XG5cdFx0c3VwZXIoe1xuXHRcdFx0dW5pZm9ybXM6IHtcblx0XHRcdFx0dGV4QWJlZG86IFwic2FtcGxlcjJEXCIsXG5cdFx0XHRcdHRleEhvbGVzOiBcInNhbXBsZXIyRFwiLFxuXHRcdFx0XHR1bmlMaWdodERpcjogXCJ2ZWMzXCIsXG5cdFx0XHR9LFxuXHRcdFx0dmFyeWluZ3M6IHtcblx0XHRcdFx0dmFyTm9ybWFsOiBcInZlYzNcIixcblx0XHRcdFx0dmFyVVY6IFwidmVjMlwiLFxuXHRcdFx0fSxcblx0XHRcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xuXHRcdFx0XHRcInZlYzMgbm9ybWFsID0gbm9ybWFsaXplKHZhck5vcm1hbCk7XCIsXG5cdFx0XHRcdGBmbG9hdCBsaWdodCA9IGFicyhkb3Qobm9ybWFsLCB1bmlMaWdodERpcikpO2AsXG5cdFx0XHRcdGBsaWdodCA9IHBvdyhsaWdodCwgOS4wKSAqIDAuOTtgLFxuXHRcdFx0XHRgbGlnaHQgKz0gMC4yO2AsXG5cdFx0XHRcdGB2ZWMzIGNvbG9yID0gdGV4dHVyZSh0ZXhBYmVkbywgdmFyVVYpLnJnYjtgLFxuXHRcdFx0XHRgZmxvYXQgc3BlYyA9IG1heCgwLjAsIHJlZmxlY3QodW5pTGlnaHREaXIsIG5vcm1hbCkueik7YCxcblx0XHRcdFx0YHNwZWMgPSBwb3coc3BlYywgMjAuMCk7YCxcblx0XHRcdFx0YHZlYzMgaG9sZXMgPSB0ZXh0dXJlKHRleEhvbGVzLCB2YXJVVikucmdiO2AsXG5cdFx0XHRcdGBpZiAoaG9sZXMuciA+IDAuOTkpIGRpc2NhcmQ7YCxcblx0XHRcdFx0YHJldHVybiB2ZWM0KGNvbG9yICogbGlnaHQgKyBzcGVjICsgaG9sZXMgKiAwLjI1LCAxLjAgLSBob2xlcy5yKTtgLFxuXHRcdFx0XSxcblx0XHRcdHZlcnRleFNoYWRlckNvZGU6IFtcblx0XHRcdFx0XCJ2YXJOb3JtYWwgPSBtYXQzKHVuaU1vZGVsVmlld01hdHJpeCkgKiBOT1JNQUw7XCIsXG5cdFx0XHRcdFwidmFyVVYgPSBURVhDT09SRF8wO1wiLFxuXHRcdFx0XSxcblx0XHRcdHNldFVuaWZvcm1zOiAoeyBwcm9ncmFtIH06IHsgcHJvZ3JhbTogVGdkUHJvZ3JhbSB9KTogdm9pZCA9PiB7XG5cdFx0XHRcdHByb2dyYW0udW5pZm9ybTNmdihcInVuaUxpZ2h0RGlyXCIsIHRoaXMubGlnaHREaXJlY3Rpb24pO1xuXG5cdFx0XHRcdHRoaXMub3B0aW9ucy5hYmVkby5hY3RpdmF0ZSgwLCBwcm9ncmFtLCBcInRleEFiZWRvXCIpO1xuXHRcdFx0XHR0aGlzLm9wdGlvbnMuaG9sZXMuYWN0aXZhdGUoMSwgcHJvZ3JhbSwgXCJ0ZXhIb2xlc1wiKTtcblx0XHRcdH0sXG5cdFx0fSk7XG5cdH1cbn1cbi8vI2VuZHJlZ2lvblxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vU2hpZWxkLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpc2luZyBXZWJHTFwiOlwiZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdGNvbnN0IGFzc2V0ID0gYXNzZXRzLmdsYi5zaGllbGQ7XFxuXFx0Y29uc3QgYmFja2dyb3VuZCA9IGFzc2V0cy5pbWFnZS5iYWNrZ3JvdW5kO1xcblxcblxcdGNvbnN0IHcgPSA0MDk2O1xcblxcdGNvbnN0IGggPSB3O1xcblxcdGNvbnN0IHsgY2FudmFzLCBjdHggfSA9IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQodywgaCk7XFxuXFx0Y29uc3QgaG9sZXMgPSBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xcblxcdGxldCBjb3VudCA9IDA7XFxuXFx0d2luZG93LnNldEludGVydmFsKCgpID0+IHtcXG5cXHRcXHRpZiAoY291bnQgPiA1OSkge1xcblxcdFxcdFxcdGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XFxuXFx0XFx0XFx0Y291bnQgPSAwO1xcblxcdFxcdFxcdHJldHVybjtcXG5cXHRcXHR9XFxuXFxuXFx0XFx0Y291bnQrKztcXG5cXHRcXHRjdHguZmlsbFN0eWxlID0gXFxcIiNmZmZcXFwiO1xcblxcdFxcdGNvbnN0IHggPSBNYXRoLnJhbmRvbSgpICogdztcXG5cXHRcXHRjb25zdCB5ID0gTWF0aC5yYW5kb20oKSAqIGg7XFxuXFx0XFx0Y29uc3QgciA9IDUwICsgNDAwICogTWF0aC5yYW5kb20oKTtcXG5cXHRcXHRjdHguYmVnaW5QYXRoKCk7XFxuXFx0XFx0Y3R4LmVsbGlwc2UoeCwgeSwgciwgciwgMCwgMCwgTWF0aC5QSSAqIDIpO1xcblxcdFxcdGN0eC5maWxsKCk7XFxuXFx0XFx0aG9sZXMubG9hZEJpdG1hcChjYW52YXMpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9LCA1MDApO1xcblxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSAyLjU7XFxuXFx0Y29uc3QgcGFpbnRlciA9IG5ldyBUZ2RQYWludGVyTWVzaEdsdGYoY29udGV4dCwge1xcblxcdFxcdGFzc2V0LFxcblxcdFxcdG1hdGVyaWFsOiAoeyBjb2xvciB9KSA9PiB7XFxuXFx0XFx0XFx0aWYgKCEoY29sb3IgaW5zdGFuY2VvZiBUZ2RUZXh0dXJlMkQpKSB0aHJvdyBFcnJvcihcXFwiTm8gYWJlZG8gcHJvdmlkZWQhXFxcIik7XFxuXFxuXFx0XFx0XFx0cmV0dXJuIG5ldyBNYXRlcmlhbEhvbGUoeyBhYmVkbzogY29sb3IsIGhvbGVzIH0pO1xcblxcdFxcdH0sXFxuXFx0fSk7XFxuXFx0Y29uc3Qgb3JiaXRlciA9IG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogNTAwLFxcblxcdH0pO1xcblxcdGNvbnRleHQuYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0YmxlbmQ6IHdlYmdsUHJlc2V0QmxlbmQuYWxwaGEsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHRjb2xvcjogbmV3IFRnZFZlYzQoMC41LCAwLjUsIDAuNSwgMSksXFxuXFx0XFx0XFx0XFx0XFx0ZGVwdGg6IDEsXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJCYWNrZ3JvdW5kKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHR0ZXh0dXJlOiBuZXcgVGdkVGV4dHVyZTJEKGNvbnRleHQpLmxvYWRCaXRtYXAoYmFja2dyb3VuZCksXFxuXFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0cGFpbnRlcixcXG5cXHRcXHRcXHRdLFxcblxcdFxcdH0pLFxcblxcdCk7XFxuXFx0Y29udGV4dC5wYWludCgpO1xcblxcdGNvbnRleHQuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoXFxcImRibGNsaWNrXFxcIiwgKCkgPT4ge1xcblxcdFxcdG9yYml0ZXIucmVzZXQoMzAwKTtcXG5cXHR9KTtcXG59XCIsXCJDbGFzcyBNYXRlcmlhbEhvbGVcIjpcImludGVyZmFjZSBNYXRlcmlhbEhvbGVPcHRpb25zIHtcXG5cXHRhYmVkbzogVGdkVGV4dHVyZTJEO1xcblxcdGhvbGVzOiBUZ2RUZXh0dXJlMkQ7XFxufVxcblxcbmNsYXNzIE1hdGVyaWFsSG9sZSBleHRlbmRzIFRnZE1hdGVyaWFsIHtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IGxpZ2h0RGlyZWN0aW9uID0gbmV3IFRnZFZlYzMoMC4xLCAwLjIsIDEpO1xcblxcblxcdGNvbnN0cnVjdG9yKHByaXZhdGUgcmVhZG9ubHkgb3B0aW9uczogTWF0ZXJpYWxIb2xlT3B0aW9ucykge1xcblxcdFxcdHN1cGVyKHtcXG5cXHRcXHRcXHR1bmlmb3Jtczoge1xcblxcdFxcdFxcdFxcdHRleEFiZWRvOiBcXFwic2FtcGxlcjJEXFxcIixcXG5cXHRcXHRcXHRcXHR0ZXhIb2xlczogXFxcInNhbXBsZXIyRFxcXCIsXFxuXFx0XFx0XFx0XFx0dW5pTGlnaHREaXI6IFxcXCJ2ZWMzXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHZhcnlpbmdzOiB7XFxuXFx0XFx0XFx0XFx0dmFyTm9ybWFsOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0XFx0dmFyVVY6IFxcXCJ2ZWMyXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcXCJ2ZWMzIG5vcm1hbCA9IG5vcm1hbGl6ZSh2YXJOb3JtYWwpO1xcXCIsXFxuXFx0XFx0XFx0XFx0YGZsb2F0IGxpZ2h0ID0gYWJzKGRvdChub3JtYWwsIHVuaUxpZ2h0RGlyKSk7YCxcXG5cXHRcXHRcXHRcXHRgbGlnaHQgPSBwb3cobGlnaHQsIDkuMCkgKiAwLjk7YCxcXG5cXHRcXHRcXHRcXHRgbGlnaHQgKz0gMC4yO2AsXFxuXFx0XFx0XFx0XFx0YHZlYzMgY29sb3IgPSB0ZXh0dXJlKHRleEFiZWRvLCB2YXJVVikucmdiO2AsXFxuXFx0XFx0XFx0XFx0YGZsb2F0IHNwZWMgPSBtYXgoMC4wLCByZWZsZWN0KHVuaUxpZ2h0RGlyLCBub3JtYWwpLnopO2AsXFxuXFx0XFx0XFx0XFx0YHNwZWMgPSBwb3coc3BlYywgMjAuMCk7YCxcXG5cXHRcXHRcXHRcXHRgdmVjMyBob2xlcyA9IHRleHR1cmUodGV4SG9sZXMsIHZhclVWKS5yZ2I7YCxcXG5cXHRcXHRcXHRcXHRgaWYgKGhvbGVzLnIgPiAwLjk5KSBkaXNjYXJkO2AsXFxuXFx0XFx0XFx0XFx0YHJldHVybiB2ZWM0KGNvbG9yICogbGlnaHQgKyBzcGVjICsgaG9sZXMgKiAwLjI1LCAxLjAgLSBob2xlcy5yKTtgLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0dmVydGV4U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcXCJ2YXJOb3JtYWwgPSBtYXQzKHVuaU1vZGVsVmlld01hdHJpeCkgKiBOT1JNQUw7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwidmFyVVYgPSBURVhDT09SRF8wO1xcXCIsXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRzZXRVbmlmb3JtczogKHsgcHJvZ3JhbSB9OiB7IHByb2dyYW06IFRnZFByb2dyYW0gfSk6IHZvaWQgPT4ge1xcblxcdFxcdFxcdFxcdHByb2dyYW0udW5pZm9ybTNmdihcXFwidW5pTGlnaHREaXJcXFwiLCB0aGlzLmxpZ2h0RGlyZWN0aW9uKTtcXG5cXG5cXHRcXHRcXHRcXHR0aGlzLm9wdGlvbnMuYWJlZG8uYWN0aXZhdGUoMCwgcHJvZ3JhbSwgXFxcInRleEFiZWRvXFxcIik7XFxuXFx0XFx0XFx0XFx0dGhpcy5vcHRpb25zLmhvbGVzLmFjdGl2YXRlKDEsIHByb2dyYW0sIFxcXCJ0ZXhIb2xlc1xcXCIpO1xcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSk7XFxuXFx0fVxcbn1cIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCAqIGFzIFJlYWN0IGZyb20gXFxcInJlYWN0XFxcIjtcXG5pbXBvcnQge1xcblxcdHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcXG5cXHRUZ2RNYXRlcmlhbCxcXG5cXHRUZ2RQYWludGVyQmFja2dyb3VuZCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2hHbHRmLFxcblxcdFRnZFBhaW50ZXJTdGF0ZSxcXG5cXHR0eXBlIFRnZFByb2dyYW0sXFxuXFx0VGdkVGV4dHVyZTJELFxcblxcdFRnZFZlYzMsXFxuXFx0VGdkVmVjNCxcXG5cXHR3ZWJnbFByZXNldEJsZW5kLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuXFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcbmltcG9ydCBBc3NldEdsYiBmcm9tIFxcXCIuLi9hc3NldHMvc2hpZWxkLmdsYlxcXCI7XFxuaW1wb3J0IEFzc2V0QmFja2dyb3VuZCBmcm9tIFxcXCIuLi9hc3NldHMvYmFja2dyb3VuZC5wbmdcXFwiO1xcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFZpZXdTaGllbGQoKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdG9uUmVhZHk9e2luaXR9XFxuXFx0XFx0XFx0YXNzZXRzPXt7XFxuXFx0XFx0XFx0XFx0aW1hZ2U6IHtcXG5cXHRcXHRcXHRcXHRcXHRiYWNrZ3JvdW5kOiBBc3NldEJhY2tncm91bmQsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHRcXHRnbGI6IHtcXG5cXHRcXHRcXHRcXHRcXHRzaGllbGQ6IEFzc2V0R2xiLFxcblxcdFxcdFxcdFxcdH0sXFxuXFx0XFx0XFx0fX1cXG5cXHRcXHQvPlxcblxcdCk7XFxufVxcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHRjb25zdCBhc3NldCA9IGFzc2V0cy5nbGIuc2hpZWxkO1xcblxcdGNvbnN0IGJhY2tncm91bmQgPSBhc3NldHMuaW1hZ2UuYmFja2dyb3VuZDtcXG5cXG5cXHRjb25zdCB3ID0gNDA5NjtcXG5cXHRjb25zdCBoID0gdztcXG5cXHRjb25zdCB7IGNhbnZhcywgY3R4IH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKHcsIGgpO1xcblxcdGNvbnN0IGhvbGVzID0gbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGNhbnZhcyk7XFxuXFx0Y3R4LmNsZWFyUmVjdCgwLCAwLCB3LCBoKTtcXG5cXHRsZXQgY291bnQgPSAwO1xcblxcdHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XFxuXFx0XFx0aWYgKGNvdW50ID4gNTkpIHtcXG5cXHRcXHRcXHRjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xcblxcdFxcdFxcdGNvdW50ID0gMDtcXG5cXHRcXHRcXHRyZXR1cm47XFxuXFx0XFx0fVxcblxcblxcdFxcdGNvdW50Kys7XFxuXFx0XFx0Y3R4LmZpbGxTdHlsZSA9IFxcXCIjZmZmXFxcIjtcXG5cXHRcXHRjb25zdCB4ID0gTWF0aC5yYW5kb20oKSAqIHc7XFxuXFx0XFx0Y29uc3QgeSA9IE1hdGgucmFuZG9tKCkgKiBoO1xcblxcdFxcdGNvbnN0IHIgPSA1MCArIDQwMCAqIE1hdGgucmFuZG9tKCk7XFxuXFx0XFx0Y3R4LmJlZ2luUGF0aCgpO1xcblxcdFxcdGN0eC5lbGxpcHNlKHgsIHksIHIsIHIsIDAsIDAsIE1hdGguUEkgKiAyKTtcXG5cXHRcXHRjdHguZmlsbCgpO1xcblxcdFxcdGhvbGVzLmxvYWRCaXRtYXAoY2FudmFzKTtcXG5cXHRcXHRjb250ZXh0LnBhaW50KCk7XFxuXFx0fSwgNTAwKTtcXG5cXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gMi41O1xcblxcdGNvbnN0IHBhaW50ZXIgPSBuZXcgVGdkUGFpbnRlck1lc2hHbHRmKGNvbnRleHQsIHtcXG5cXHRcXHRhc3NldCxcXG5cXHRcXHRtYXRlcmlhbDogKHsgY29sb3IgfSkgPT4ge1xcblxcdFxcdFxcdGlmICghKGNvbG9yIGluc3RhbmNlb2YgVGdkVGV4dHVyZTJEKSkgdGhyb3cgRXJyb3IoXFxcIk5vIGFiZWRvIHByb3ZpZGVkIVxcXCIpO1xcblxcblxcdFxcdFxcdHJldHVybiBuZXcgTWF0ZXJpYWxIb2xlKHsgYWJlZG86IGNvbG9yLCBob2xlcyB9KTtcXG5cXHRcXHR9LFxcblxcdH0pO1xcblxcdGNvbnN0IG9yYml0ZXIgPSBuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcXG5cXHRcXHRpbmVydGlhT3JiaXQ6IDUwMCxcXG5cXHR9KTtcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGJsZW5kOiB3ZWJnbFByZXNldEJsZW5kLmFscGhhLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0Y29sb3I6IG5ldyBUZ2RWZWM0KDAuNSwgMC41LCAwLjUsIDEpLFxcblxcdFxcdFxcdFxcdFxcdGRlcHRoOiAxLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdG5ldyBUZ2RQYWludGVyQmFja2dyb3VuZChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0dGV4dHVyZTogbmV3IFRnZFRleHR1cmUyRChjb250ZXh0KS5sb2FkQml0bWFwKGJhY2tncm91bmQpLFxcblxcdFxcdFxcdFxcdH0pLFxcblxcdFxcdFxcdFxcdHBhaW50ZXIsXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHR9KSxcXG5cXHQpO1xcblxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHRjb250ZXh0LmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKFxcXCJkYmxjbGlja1xcXCIsICgpID0+IHtcXG5cXHRcXHRvcmJpdGVyLnJlc2V0KDMwMCk7XFxuXFx0fSk7XFxufVxcblxcbmludGVyZmFjZSBNYXRlcmlhbEhvbGVPcHRpb25zIHtcXG5cXHRhYmVkbzogVGdkVGV4dHVyZTJEO1xcblxcdGhvbGVzOiBUZ2RUZXh0dXJlMkQ7XFxufVxcblxcbmNsYXNzIE1hdGVyaWFsSG9sZSBleHRlbmRzIFRnZE1hdGVyaWFsIHtcXG5cXHRwcml2YXRlIHJlYWRvbmx5IGxpZ2h0RGlyZWN0aW9uID0gbmV3IFRnZFZlYzMoMC4xLCAwLjIsIDEpO1xcblxcblxcdGNvbnN0cnVjdG9yKHByaXZhdGUgcmVhZG9ubHkgb3B0aW9uczogTWF0ZXJpYWxIb2xlT3B0aW9ucykge1xcblxcdFxcdHN1cGVyKHtcXG5cXHRcXHRcXHR1bmlmb3Jtczoge1xcblxcdFxcdFxcdFxcdHRleEFiZWRvOiBcXFwic2FtcGxlcjJEXFxcIixcXG5cXHRcXHRcXHRcXHR0ZXhIb2xlczogXFxcInNhbXBsZXIyRFxcXCIsXFxuXFx0XFx0XFx0XFx0dW5pTGlnaHREaXI6IFxcXCJ2ZWMzXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdHZhcnlpbmdzOiB7XFxuXFx0XFx0XFx0XFx0dmFyTm9ybWFsOiBcXFwidmVjM1xcXCIsXFxuXFx0XFx0XFx0XFx0dmFyVVY6IFxcXCJ2ZWMyXFxcIixcXG5cXHRcXHRcXHR9LFxcblxcdFxcdFxcdGZyYWdtZW50U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcXCJ2ZWMzIG5vcm1hbCA9IG5vcm1hbGl6ZSh2YXJOb3JtYWwpO1xcXCIsXFxuXFx0XFx0XFx0XFx0YGZsb2F0IGxpZ2h0ID0gYWJzKGRvdChub3JtYWwsIHVuaUxpZ2h0RGlyKSk7YCxcXG5cXHRcXHRcXHRcXHRgbGlnaHQgPSBwb3cobGlnaHQsIDkuMCkgKiAwLjk7YCxcXG5cXHRcXHRcXHRcXHRgbGlnaHQgKz0gMC4yO2AsXFxuXFx0XFx0XFx0XFx0YHZlYzMgY29sb3IgPSB0ZXh0dXJlKHRleEFiZWRvLCB2YXJVVikucmdiO2AsXFxuXFx0XFx0XFx0XFx0YGZsb2F0IHNwZWMgPSBtYXgoMC4wLCByZWZsZWN0KHVuaUxpZ2h0RGlyLCBub3JtYWwpLnopO2AsXFxuXFx0XFx0XFx0XFx0YHNwZWMgPSBwb3coc3BlYywgMjAuMCk7YCxcXG5cXHRcXHRcXHRcXHRgdmVjMyBob2xlcyA9IHRleHR1cmUodGV4SG9sZXMsIHZhclVWKS5yZ2I7YCxcXG5cXHRcXHRcXHRcXHRgaWYgKGhvbGVzLnIgPiAwLjk5KSBkaXNjYXJkO2AsXFxuXFx0XFx0XFx0XFx0YHJldHVybiB2ZWM0KGNvbG9yICogbGlnaHQgKyBzcGVjICsgaG9sZXMgKiAwLjI1LCAxLjAgLSBob2xlcy5yKTtgLFxcblxcdFxcdFxcdF0sXFxuXFx0XFx0XFx0dmVydGV4U2hhZGVyQ29kZTogW1xcblxcdFxcdFxcdFxcdFxcXCJ2YXJOb3JtYWwgPSBtYXQzKHVuaU1vZGVsVmlld01hdHJpeCkgKiBOT1JNQUw7XFxcIixcXG5cXHRcXHRcXHRcXHRcXFwidmFyVVYgPSBURVhDT09SRF8wO1xcXCIsXFxuXFx0XFx0XFx0XSxcXG5cXHRcXHRcXHRzZXRVbmlmb3JtczogKHsgcHJvZ3JhbSB9OiB7IHByb2dyYW06IFRnZFByb2dyYW0gfSk6IHZvaWQgPT4ge1xcblxcdFxcdFxcdFxcdHByb2dyYW0udW5pZm9ybTNmdihcXFwidW5pTGlnaHREaXJcXFwiLCB0aGlzLmxpZ2h0RGlyZWN0aW9uKTtcXG5cXG5cXHRcXHRcXHRcXHR0aGlzLm9wdGlvbnMuYWJlZG8uYWN0aXZhdGUoMCwgcHJvZ3JhbSwgXFxcInRleEFiZWRvXFxcIik7XFxuXFx0XFx0XFx0XFx0dGhpcy5vcHRpb25zLmhvbGVzLmFjdGl2YXRlKDEsIHByb2dyYW0sIFxcXCJ0ZXhIb2xlc1xcXCIpO1xcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSk7XFxuXFx0fVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIlJlYWN0IiwidGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsIlRnZE1hdGVyaWFsIiwiVGdkUGFpbnRlckJhY2tncm91bmQiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaEdsdGYiLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlMkQiLCJUZ2RWZWMzIiwiVGdkVmVjNCIsIndlYmdsUHJlc2V0QmxlbmQiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsIkFzc2V0R2xiIiwiQXNzZXRCYWNrZ3JvdW5kIiwiVmlld1NoaWVsZCIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiYXNzZXQiLCJiYWNrZ3JvdW5kIiwidyIsImgiLCJfdGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCIsImNhbnZhcyIsImN0eCIsImhvbGVzIiwiY291bnQiLCJ3aW5kb3ciLCJ4IiwiTWF0aCIsInkiLCJyIiwicGFpbnRlciIsIm1hdGVyaWFsIiwiY29sb3IiLCJfaW5zdGFuY2VvZiIsIkVycm9yIiwiTWF0ZXJpYWxIb2xlIiwib3JiaXRlciIsIm9wdGlvbnMiLCJzZXRVbmlmb3JtcyIsInByb2dyYW0iLCJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVmlld0J1dHRvbiIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUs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