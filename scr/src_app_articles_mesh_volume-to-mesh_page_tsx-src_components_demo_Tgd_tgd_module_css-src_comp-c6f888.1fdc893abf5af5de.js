"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_volume-to-mesh_page_tsx-src_components_demo_Tgd_tgd_module_css-src_comp-c6f888"], {
43717(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"flex1":"src-app-articles-mesh-volume-to-mesh-page-module_flex1_EI0H1Q"});

},
5918(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CONFIGURATIONS: () => (CONFIGURATIONS)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);

/**
 * For each configuration, we create triangles.
 */ var CONFIGURATIONS = (0,_tolokoban_tgd__rspack_import_0.tgdDataMarchingCubesConfigurations)().map(function(arr) {
    return arr.map(function(i) {
        return "ABCDEFGHIJKL".charAt(i);
    }).join("");
});


},
77975(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterCorners: () => (PainterCorners)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _geometry__rspack_import_1 = __webpack_require__(75506);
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


var PainterCorners = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterCorners, TgdPainter);
    function PainterCorners(context) {
        _class_call_check(this, PainterCorners);
        var _this;
        _this = _call_super(this, PainterCorners), _define_property(_this, "context", void 0), _define_property(_this, "texture", void 0), _define_property(_this, "dataset", void 0), _define_property(_this, "program", void 0), _define_property(_this, "vao", void 0), _define_property(_this, "_caseNumber", void 0), _this.context = context, _this._caseNumber = -1;
        _this.dataset = _this.createDataset();
        _this.program = _this.createProgram();
        _this.vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, _this.program, [
            _this.dataset
        ]);
        _this.texture = _this.createTexture();
        _this.caseNumber = 0;
        return _this;
    }
    _create_class(PainterCorners, [
        {
            key: "caseNumber",
            get: function get() {
                return this._caseNumber;
            },
            set: function set(value) {
                if (value === this._caseNumber) return;
                this._caseNumber = value;
                var colors = (0,_geometry__rspack_import_1.caseNumberToColors)(value);
                this.dataset.set("attColor", new Float32Array(colors));
                this.vao.updateDataset(this.dataset);
                this.context.paint();
            }
        },
        {
            key: "delete",
            value: function _delete() {
                this.texture.delete();
                this.program.delete();
                this.vao.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, program = _this.program, vao = _this.vao, texture = _this.texture;
                var gl = context.gl, camera = context.camera;
                program.use();
                texture.activate(0, program, "uniTexture");
                program.uniform1f("uniHalfScreenHeightInPixels", context.height * 0.5);
                program.uniformMatrix4fv("uniModelViewMatrix", camera.matrixModelView);
                program.uniformMatrix4fv("uniProjectionMatrix", camera.matrixProjection);
                vao.bind();
                gl.drawArrays(gl.POINTS, 0, 8);
                vao.unbind();
            }
        },
        {
            key: "createDataset",
            value: function createDataset() {
                var dataset = new _tolokoban_tgd__rspack_import_0.TgdDataset({
                    attPoint: "vec3",
                    attColor: "float"
                });
                dataset.set("attPoint", _geometry__rspack_import_1.cubeVertices);
                dataset.set("attColor", new Float32Array(_geometry__rspack_import_1.cubeVertices.length));
                return dataset;
            }
        },
        {
            key: "createProgram",
            value: function createProgram() {
                var vert = new _tolokoban_tgd__rspack_import_0.TgdShaderVertex({
                    uniforms: {
                        uniModelViewMatrix: "mat4",
                        uniProjectionMatrix: "mat4",
                        uniHalfScreenHeightInPixels: "float"
                    },
                    attributes: {
                        attPoint: "vec4",
                        attColor: "float"
                    },
                    varying: {
                        varColor: "float"
                    },
                    mainCode: [
                        "varColor = attColor;",
                        "gl_Position = uniProjectionMatrix * uniModelViewMatrix * attPoint;",
                        "gl_PointSize = 0.2 * uniHalfScreenHeightInPixels / gl_Position.w;"
                    ]
                }).code;
                var frag = new _tolokoban_tgd__rspack_import_0.TgdShaderFragment({
                    uniforms: {
                        uniTexture: "sampler2D"
                    },
                    varying: {
                        varColor: "float"
                    },
                    outputs: {
                        FragColor: "vec4"
                    },
                    mainCode: [
                        "vec2 pos = 2.0 * (gl_PointCoord.xy - vec2(.5));",
                        "float radius = dot(pos, pos);",
                        "if (radius > 1.0) discard;",
                        "vec2 uv = vec2(varColor, .5);",
                        "FragColor = texture(uniTexture, uv);"
                    ]
                }).code;
                var program = new _tolokoban_tgd__rspack_import_0.TgdProgram(this.context.gl, {
                    vert: vert,
                    frag: frag
                });
                return program;
            }
        },
        {
            key: "createTexture",
            value: function createTexture() {
                var texture = new _tolokoban_tgd__rspack_import_0.TgdTexture2D(this.context);
                texture.setParams({
                    magFilter: "NEAREST",
                    minFilter: "NEAREST",
                    wrapS: "CLAMP_TO_EDGE",
                    wrapT: "CLAMP_TO_EDGE"
                });
                texture.loadBitmap((0,_tolokoban_tgd__rspack_import_0.tgdCanvasCreatePalette)([
                    "#07f",
                    "#f00"
                ]));
                return texture;
            }
        }
    ]);
    return PainterCorners;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


},
75506(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  caseNumberToColors: () => (caseNumberToColors),
  cubeEdges: () => (cubeEdges),
  cubeMidPoints: () => (cubeMidPoints),
  cubeVertices: () => (cubeVertices),
  trianglesStringToElements: () => (trianglesStringToElements)
});
// prettier-ignore
var cubeEdges = new Uint8Array([
    0,
    1,
    0,
    2,
    0,
    4,
    1,
    3,
    1,
    5,
    2,
    3,
    2,
    6,
    3,
    7,
    4,
    5,
    4,
    6,
    5,
    7,
    6,
    7
]);
var P = +1;
var N = -1;
// prettier-ignore
var cubeVertices = new Float32Array([
    N,
    N,
    N,
    N,
    N,
    P,
    N,
    P,
    N,
    N,
    P,
    P,
    P,
    N,
    N,
    P,
    N,
    P,
    P,
    P,
    N,
    P,
    P,
    P
]);
var midPoints = [];
for(var i = 0; i < cubeEdges.length; i += 2){
    var a = 3 * cubeEdges[i];
    var b = 3 * cubeEdges[i + 1];
    var x = 0.5 * (cubeVertices[a + 0] + cubeVertices[b + 0]);
    var y = 0.5 * (cubeVertices[a + 1] + cubeVertices[b + 1]);
    var z = 0.5 * (cubeVertices[a + 2] + cubeVertices[b + 2]);
    midPoints.push(x, y, z);
}
var cubeMidPoints = new Float32Array(midPoints);
function trianglesStringToElements(value) {
    var elements = [];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = value.trim().toUpperCase()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var C = _step.value;
            if (C < "A" || C > "L") continue;
            elements.push(C.charCodeAt(0) - "A".charCodeAt(0));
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
    return elements;
}
/**
 * A case number defines what corner is inside (1) or outside (0)
 * of the volume.
 * @returns An array of 8 elements with 1 if the corner is inside,
 * and 0 if it is outside.
 */ function caseNumberToColors(value) {
    var colors = [];
    for(var i = 0; i < 8; i++){
        var mask = 1 << i;
        colors.push(value & mask ? 1 : 0);
    }
    return colors;
}


},
18866(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  useVolumeToMeshManager: () => (useVolumeToMeshManager)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _corners__rspack_import_2 = __webpack_require__(77975);
/* import */ var _mid_points__rspack_import_3 = __webpack_require__(32659);
/* import */ var _painter_cube__rspack_import_4 = __webpack_require__(56890);
/* import */ var _triangles__rspack_import_5 = __webpack_require__(32864);
/* import */ var _wireframe__rspack_import_6 = __webpack_require__(49043);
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
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
}







var VolumeToMeshManager = /*#__PURE__*/ function() {
    "use strict";
    function VolumeToMeshManager() {
        _class_call_check(this, VolumeToMeshManager);
        _define_property(this, "_context", null);
        _define_property(this, "midPointsPainter", null);
        _define_property(this, "cornersPainter", null);
        _define_property(this, "trianglesPainter", null);
        _define_property(this, "wireframePainter", null);
    }
    _create_class(VolumeToMeshManager, [
        {
            key: "context",
            set: function set(context) {
                var camera = context.camera;
                if (_instanceof(camera, _tolokoban_tgd__rspack_import_0.TgdCameraPerspective)) {
                    camera.fovy = (0,_tolokoban_tgd__rspack_import_0.tgdCalcDegToRad)(90);
                    camera.transfo.distance = 3;
                }
                new _tolokoban_tgd__rspack_import_0.TgdControllerCameraOrbit(context, {
                    inertiaOrbit: 1000
                });
                if (this._context) this._context.delete();
                this._context = context;
                var clear = new _tolokoban_tgd__rspack_import_0.TgdPainterClear(context, {
                    color: [
                        0,
                        0,
                        0,
                        1
                    ],
                    depth: 1
                });
                var state = new _tolokoban_tgd__rspack_import_0.TgdPainterState(context, {
                    depth: _tolokoban_tgd__rspack_import_0.webglPresetDepth.less,
                    cull: _tolokoban_tgd__rspack_import_0.webglPresetCull.off
                });
                var wireframe = new _wireframe__rspack_import_6.PainterWireframe(context);
                this.wireframePainter = wireframe;
                var midPoints = new _mid_points__rspack_import_3.PainterMidPoints(context);
                this.midPointsPainter = midPoints;
                var corners = new _corners__rspack_import_2.PainterCorners(context);
                this.cornersPainter = corners;
                var triangles = new _triangles__rspack_import_5.PainterTriangles(context);
                this.trianglesPainter = triangles;
                state.add(// new TgdPainterAxes(context, { scale: 2 }),
                new _painter_cube__rspack_import_4.PainterCube(context), wireframe, new _tolokoban_tgd__rspack_import_0.TgdPainterState(context, {
                    blend: _tolokoban_tgd__rspack_import_0.webglPresetBlend.premultipliedAlpha,
                    children: [
                        midPoints,
                        corners,
                        triangles
                    ]
                }));
                context.add(clear, state);
                context.paint();
            }
        },
        {
            key: "caseNumber",
            get: function get() {
                var _ref;
                var _this_cornersPainter;
                return (_ref = (_this_cornersPainter = this.cornersPainter) === null || _this_cornersPainter === void 0 ? void 0 : _this_cornersPainter.caseNumber) !== null && _ref !== void 0 ? _ref : 0;
            },
            set: /**
	 * There are 256 cases, ranging from 0 to 255.
	 */ function set(value) {
                var _this = this, corners = _this.cornersPainter, midPoints = _this.midPointsPainter;
                if (corners) corners.caseNumber = value;
                if (midPoints) midPoints.caseNumber = value;
            }
        },
        {
            key: "triangles",
            set: function set(value) {
                var _this = this, trianglesPainter = _this.trianglesPainter, wireframePainter = _this.wireframePainter;
                if (trianglesPainter) trianglesPainter.triangles = value;
                if (wireframePainter) wireframePainter.triangles = value;
            }
        }
    ]);
    return VolumeToMeshManager;
}();
function useVolumeToMeshManager() {
    var ref = react__rspack_import_1_default().useRef(null);
    if (!ref.current) ref.current = new VolumeToMeshManager();
    return ref.current;
}


},
32659(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterMidPoints: () => (PainterMidPoints)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _geometry__rspack_import_1 = __webpack_require__(75506);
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


var PainterMidPoints = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterMidPoints, TgdPainter);
    function PainterMidPoints(context) {
        _class_call_check(this, PainterMidPoints);
        var _this;
        _this = _call_super(this, PainterMidPoints), _define_property(_this, "context", void 0), _define_property(_this, "texture", void 0), _define_property(_this, "dataset", void 0), _define_property(_this, "program", void 0), _define_property(_this, "vao", void 0), _define_property(_this, "_caseNumber", void 0), _this.context = context, _this._caseNumber = 0;
        _this.dataset = _this.createDataset();
        _this.program = _this.createProgram();
        _this.vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, _this.program, [
            _this.dataset
        ]);
        _this.texture = _this.createTexture();
        return _this;
    }
    _create_class(PainterMidPoints, [
        {
            key: "caseNumber",
            get: function get() {
                return this._caseNumber;
            },
            set: function set(value) {
                if (value === this._caseNumber) return;
                this._caseNumber = value;
                var corners = (0,_geometry__rspack_import_1.caseNumberToColors)(value);
                var visibles = [];
                for(var i = 0; i < 12; i++){
                    var a = corners[_geometry__rspack_import_1.cubeEdges[i * 2]];
                    var b = corners[_geometry__rspack_import_1.cubeEdges[i * 2 + 1]];
                    visibles.push(a === b ? 0 : 1);
                }
                this.dataset.set("attVisible", new Float32Array(visibles));
                this.vao.updateDataset(this.dataset);
                this.context.paint();
            }
        },
        {
            key: "delete",
            value: function _delete() {
                this.texture.delete();
                this.program.delete();
                this.vao.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, program = _this.program, vao = _this.vao, texture = _this.texture;
                var gl = context.gl, camera = context.camera;
                program.use();
                texture.activate(0, program, "uniTexture");
                program.uniform1f("uniHalfScreenHeightInPixels", context.height * 0.5);
                program.uniformMatrix4fv("uniModelViewMatrix", camera.matrixModelView);
                program.uniformMatrix4fv("uniProjectionMatrix", camera.matrixProjection);
                vao.bind();
                gl.drawArrays(gl.POINTS, 0, 12);
                vao.unbind();
            }
        },
        {
            key: "createDataset",
            value: function createDataset() {
                var dataset = new _tolokoban_tgd__rspack_import_0.TgdDataset({
                    attPoint: "vec3",
                    attVisible: "float"
                });
                dataset.set("attPoint", _geometry__rspack_import_1.cubeMidPoints);
                return dataset;
            }
        },
        {
            key: "createProgram",
            value: function createProgram() {
                var vert = new _tolokoban_tgd__rspack_import_0.TgdShaderVertex({
                    uniforms: {
                        uniModelViewMatrix: "mat4",
                        uniProjectionMatrix: "mat4",
                        uniHalfScreenHeightInPixels: "float"
                    },
                    attributes: {
                        attPoint: "vec4",
                        attVisible: "float"
                    },
                    varying: {
                        varU: "float"
                    },
                    mainCode: [
                        "varU = float(gl_VertexID) / 12.0;",
                        "gl_Position = uniProjectionMatrix * uniModelViewMatrix * attPoint;",
                        "gl_PointSize = 0.2 * uniHalfScreenHeightInPixels / gl_Position.w;",
                        "gl_PointSize *= attVisible;"
                    ]
                }).code;
                var frag = new _tolokoban_tgd__rspack_import_0.TgdShaderFragment({
                    uniforms: {
                        uniTexture: "sampler2D"
                    },
                    varying: {
                        varU: "float"
                    },
                    outputs: {
                        FragColor: "vec4"
                    },
                    mainCode: [
                        "vec2 uv = vec2(varU, 0.0) + gl_PointCoord.xy * vec2(1.0 / 12.0, 1.0);",
                        "FragColor = texture(uniTexture, uv);",
                        "if (FragColor.a < .1) discard;"
                    ]
                }).code;
                var program = new _tolokoban_tgd__rspack_import_0.TgdProgram(this.context.gl, {
                    vert: vert,
                    frag: frag
                });
                return program;
            }
        },
        {
            key: "createTexture",
            value: function createTexture() {
                var texture = new _tolokoban_tgd__rspack_import_0.TgdTexture2D(this.context);
                texture.setParams({
                    magFilter: "LINEAR",
                    minFilter: "LINEAR"
                });
                var letters = "ABCDEFGHIJKL";
                var count = letters.length;
                var size = 64;
                var width = size * count;
                var height = size;
                var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_0.tgdCanvasCreateWithContext2D)(width, height), ctx = _tgdCanvasCreateWithContext2D.ctx, canvas = _tgdCanvasCreateWithContext2D.canvas;
                ctx.font = "bold ".concat(size, "px sans-serif");
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillStyle = "#0f0";
                for(var i = 0; i < count; i++){
                    var letter = letters.charAt(i);
                    var x = (i + 0.5) / count;
                    var y = 0.5;
                    ctx.fillText(letter, x * width, y * height);
                }
                texture.loadBitmap(canvas);
                return texture;
            }
        }
    ]);
    return PainterMidPoints;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


},
56890(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterCube: () => (PainterCube)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _geometry__rspack_import_1 = __webpack_require__(75506);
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


var PainterCube = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterCube, TgdPainter);
    function PainterCube(context) {
        _class_call_check(this, PainterCube);
        var _this;
        _this = _call_super(this, PainterCube), _define_property(_this, "context", void 0), _define_property(_this, "dataset", void 0), _define_property(_this, "program", void 0), _define_property(_this, "vao", void 0), _this.context = context;
        _this.dataset = _this.createDataset();
        _this.program = _this.createProgram();
        // prettier-ignore
        var elements = _geometry__rspack_import_1.cubeEdges;
        _this.vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, _this.program, [
            _this.dataset
        ], elements);
        return _this;
    }
    _create_class(PainterCube, [
        {
            key: "delete",
            value: function _delete() {
                this.program.delete();
                this.vao.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, program = _this.program, vao = _this.vao;
                var gl = context.gl, camera = context.camera;
                program.use();
                program.uniformMatrix4fv("uniModelViewMatrix", camera.matrixModelView);
                program.uniformMatrix4fv("uniProjectionMatrix", camera.matrixProjection);
                vao.bind();
                gl.drawElements(gl.LINES, 24, gl.UNSIGNED_BYTE, 0);
                vao.unbind();
            }
        },
        {
            key: "createDataset",
            value: function createDataset() {
                var dataset = new _tolokoban_tgd__rspack_import_0.TgdDataset({
                    attPoint: "vec3"
                });
                dataset.set("attPoint", _geometry__rspack_import_1.cubeVertices);
                return dataset;
            }
        },
        {
            key: "createProgram",
            value: function createProgram() {
                var vert = new _tolokoban_tgd__rspack_import_0.TgdShaderVertex({
                    uniforms: {
                        uniModelViewMatrix: "mat4",
                        uniProjectionMatrix: "mat4"
                    },
                    attributes: {
                        attPoint: "vec4"
                    },
                    varying: {
                        varColor: "vec3"
                    },
                    mainCode: [
                        "varColor = abs(attPoint.xyz);",
                        "gl_Position = uniProjectionMatrix * uniModelViewMatrix * attPoint;"
                    ]
                }).code;
                var frag = new _tolokoban_tgd__rspack_import_0.TgdShaderFragment({
                    uniforms: {
                        uniTexture: "sampler2D"
                    },
                    varying: {
                        varColor: "vec3"
                    },
                    outputs: {
                        FragColor: "vec4"
                    },
                    mainCode: [
                        "FragColor = vec4(varColor, 1.0);"
                    ]
                }).code;
                var program = new _tolokoban_tgd__rspack_import_0.TgdProgram(this.context.gl, {
                    vert: vert,
                    frag: frag
                });
                return program;
            }
        }
    ]);
    return PainterCube;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


},
32864(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterTriangles: () => (PainterTriangles)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _geometry__rspack_import_1 = __webpack_require__(75506);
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


var PainterTriangles = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterTriangles, TgdPainter);
    function PainterTriangles(context) {
        _class_call_check(this, PainterTriangles);
        var _this;
        _this = _call_super(this, PainterTriangles), _define_property(_this, "context", void 0), _define_property(_this, "dataset", void 0), _define_property(_this, "program", void 0), _define_property(_this, "vao", void 0), _define_property(_this, "elementsCount", void 0), _define_property(_this, "_triangles", void 0), _this.context = context, _this.elementsCount = 0, _this._triangles = "";
        _this.dataset = _this.createDataset();
        _this.program = _this.createProgram();
        var elements = new Uint8Array();
        _this.vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, _this.program, [
            _this.dataset
        ], elements);
        return _this;
    }
    _create_class(PainterTriangles, [
        {
            key: "triangles",
            set: function set(value) {
                var elements = (0,_geometry__rspack_import_1.trianglesStringToElements)(value);
                this.vao.updateElements(elements);
                this.elementsCount = elements.length;
                this.context.paint();
            }
        },
        {
            key: "delete",
            value: function _delete() {
                this.program.delete();
                this.vao.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, program = _this.program, vao = _this.vao, elementsCount = _this.elementsCount;
                var gl = context.gl, camera = context.camera;
                program.use();
                program.uniformMatrix4fv("uniModelViewMatrix", camera.matrixModelView);
                program.uniformMatrix4fv("uniProjectionMatrix", camera.matrixProjection);
                vao.bind();
                gl.drawElements(gl.TRIANGLES, elementsCount, gl.UNSIGNED_BYTE, 0);
                vao.unbind();
            }
        },
        {
            key: "createDataset",
            value: function createDataset() {
                var dataset = new _tolokoban_tgd__rspack_import_0.TgdDataset({
                    attPoint: "vec3"
                });
                dataset.set("attPoint", _geometry__rspack_import_1.cubeMidPoints);
                return dataset;
            }
        },
        {
            key: "createProgram",
            value: function createProgram() {
                var vert = new _tolokoban_tgd__rspack_import_0.TgdShaderVertex({
                    uniforms: {
                        uniModelViewMatrix: "mat4",
                        uniProjectionMatrix: "mat4",
                        uniLight: "float"
                    },
                    attributes: {
                        attPoint: "vec4"
                    },
                    mainCode: [
                        "gl_Position = uniProjectionMatrix * uniModelViewMatrix * attPoint;"
                    ]
                }).code;
                var frag = new _tolokoban_tgd__rspack_import_0.TgdShaderFragment({
                    uniforms: {
                        uniTexture: "sampler2D"
                    },
                    outputs: {
                        FragColor: "vec4"
                    },
                    mainCode: [
                        "float a = 1.0;",
                        "FragColor = vec4(",
                        "  .8 * (gl_FrontFacing ? vec3(0, .5, 1) : vec3(1, 0, 0)),",
                        "  a",
                        ");"
                    ]
                }).code;
                var program = new _tolokoban_tgd__rspack_import_0.TgdProgram(this.context.gl, {
                    vert: vert,
                    frag: frag
                });
                return program;
            }
        }
    ]);
    return PainterTriangles;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


},
49043(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PainterWireframe: () => (PainterWireframe)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _geometry__rspack_import_1 = __webpack_require__(75506);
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


var PainterWireframe = /*#__PURE__*/ function(TgdPainter) {
    "use strict";
    _inherits(PainterWireframe, TgdPainter);
    function PainterWireframe(context) {
        _class_call_check(this, PainterWireframe);
        var _this;
        _this = _call_super(this, PainterWireframe), _define_property(_this, "context", void 0), _define_property(_this, "dataset", void 0), _define_property(_this, "program", void 0), _define_property(_this, "vao", void 0), _define_property(_this, "elementsCount", void 0), _this.context = context, _this.elementsCount = 0;
        _this.dataset = _this.createDataset();
        _this.program = _this.createProgram();
        var elements = new Uint8Array();
        _this.vao = new _tolokoban_tgd__rspack_import_0.TgdVertexArray(context.gl, _this.program, [
            _this.dataset
        ], elements);
        return _this;
    }
    _create_class(PainterWireframe, [
        {
            key: "triangles",
            set: function set(value) {
                var elements = (0,_geometry__rspack_import_1.trianglesStringToElements)(value);
                var wireframe = [];
                for(var i = 0; i < elements.length; i += 3){
                    var a = elements[i];
                    var b = elements[i + 1];
                    var c = elements[i + 2];
                    wireframe.push(a, b, c, a);
                }
                this.vao.updateElements(wireframe);
                this.elementsCount = wireframe.length;
                this.context.paint();
            }
        },
        {
            key: "delete",
            value: function _delete() {
                this.program.delete();
                this.vao.delete();
            }
        },
        {
            key: "paint",
            value: function paint() {
                var _this = this, context = _this.context, program = _this.program, vao = _this.vao, elementsCount = _this.elementsCount;
                var gl = context.gl, camera = context.camera;
                program.use();
                program.uniformMatrix4fv("uniModelViewMatrix", camera.matrixModelView);
                program.uniformMatrix4fv("uniProjectionMatrix", camera.matrixProjection);
                vao.bind();
                gl.drawElements(gl.LINES, elementsCount, gl.UNSIGNED_BYTE, 0);
                vao.unbind();
            }
        },
        {
            key: "createDataset",
            value: function createDataset() {
                var dataset = new _tolokoban_tgd__rspack_import_0.TgdDataset({
                    attPoint: "vec3"
                });
                dataset.set("attPoint", _geometry__rspack_import_1.cubeMidPoints);
                return dataset;
            }
        },
        {
            key: "createProgram",
            value: function createProgram() {
                var vert = new _tolokoban_tgd__rspack_import_0.TgdShaderVertex({
                    uniforms: {
                        uniModelViewMatrix: "mat4",
                        uniProjectionMatrix: "mat4",
                        uniLight: "float"
                    },
                    attributes: {
                        attPoint: "vec4"
                    },
                    mainCode: [
                        "gl_Position = uniProjectionMatrix * ",
                        "  (uniModelViewMatrix * attPoint + vec4(0, 0, 0.02, 0));"
                    ]
                }).code;
                var frag = new _tolokoban_tgd__rspack_import_0.TgdShaderFragment({
                    uniforms: {
                        uniTexture: "sampler2D"
                    },
                    outputs: {
                        FragColor: "vec4"
                    },
                    mainCode: [
                        "FragColor = vec4(0,0,0,1);"
                    ]
                }).code;
                var program = new _tolokoban_tgd__rspack_import_0.TgdProgram(this.context.gl, {
                    vert: vert,
                    frag: frag
                });
                return program;
            }
        }
    ]);
    return PainterWireframe;
}(_tolokoban_tgd__rspack_import_0.TgdPainter);


},
88412(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Page)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _tolokoban_ui__rspack_import_3 = __webpack_require__(62430);
/* import */ var _tolokoban_tgd__rspack_import_4 = __webpack_require__(47578);
/* import */ var _manager__rspack_import_5 = __webpack_require__(18866);
/* import */ var _tolokoban_type_guards__rspack_import_6 = __webpack_require__(2197);
/* import */ var _page_module_css__rspack_import_7 = __webpack_require__(43717);
/* import */ var _geometry__rspack_import_8 = __webpack_require__(75506);
/* import */ var _configurations__rspack_import_9 = __webpack_require__(5918);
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










function Page() {
    var _useLocalStorageState = _sliced_to_array((0,_tolokoban_ui__rspack_import_3.useLocalStorageState)(0, "volume-to-mesh/caseNumber", function(value) {
        return (0,_tolokoban_tgd__rspack_import_4.tgdCalcClamp)(Math.floor((0,_tolokoban_type_guards__rspack_import_6.ensureNumber)(value, 0)), 0, 255);
    }), 2), caseNumber = _useLocalStorageState[0], setCaseNumber = _useLocalStorageState[1];
    var _React_useState = _sliced_to_array(react__rspack_import_1_default().useState(""), 2), triangles = _React_useState[0], setTriangles = _React_useState[1];
    var key = "volume-to-mesh/triangles/".concat(caseNumber);
    react__rspack_import_1_default().useEffect(function() {
        var _globalThis_localStorage_getItem;
        setTriangles((_globalThis_localStorage_getItem = globalThis.localStorage.getItem(key)) !== null && _globalThis_localStorage_getItem !== void 0 ? _globalThis_localStorage_getItem : _configurations__rspack_import_9.CONFIGURATIONS[caseNumber]);
        manager.caseNumber = caseNumber;
    }, [
        caseNumber
    ]);
    react__rspack_import_1_default().useEffect(function() {
        globalThis.localStorage.setItem(key, triangles.trim().toUpperCase());
        manager.triangles = triangles;
    }, [
        triangles
    ]);
    var handleLeft = function handleLeft() {
        setCaseNumber(caseNumber + 255 & 0xff);
    };
    var handleRight = function handleRight() {
        setCaseNumber(caseNumber + 1 & 0xff);
    };
    var manager = (0,_manager__rspack_import_5.useVolumeToMeshManager)();
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h1", {
                children: "Marching cubes"
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 53,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                        href: "https://en.wikipedia.org/wiki/Marching_cubes",
                        children: "Marching cubes"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 55,
                        columnNumber: 5
                    }, this),
                    " ",
                    "is a technique to generate meshes from a volume.",
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("br", {}, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 59,
                        columnNumber: 5
                    }, this),
                    "A volume is a function that tells you, for each point in a box, it you are inside or outside an object."
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 54,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                children: [
                    "A voxel is a unit cube. Each corner of a voxel is either inside the volume (",
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("b", {
                        children: "red"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 64,
                        columnNumber: 13
                    }, this),
                    ") or outside (",
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("b", {
                        children: "blue"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 64,
                        columnNumber: 37
                    }, this),
                    "). With triangles, touching the edges of the voxel, we need to separate the space between red and blue corners."
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 62,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                children: "A voxel has 8 corners, so we have 256 configurations."
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 68,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
                onReady: function onReady(context) {
                    manager.context = context;
                }
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 69,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewSlider, {
                className: _page_module_css__rspack_import_7["default"].flex1,
                wide: true,
                text: "".concat(caseNumber),
                value: caseNumber,
                onChange: setCaseNumber,
                min: 0,
                max: 255,
                step: 1
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 74,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("br", {}, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 84,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewPanel, {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewPanel, {
                        display: "flex",
                        alignItems: "center",
                        fullwidth: true,
                        gap: "M",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewInputText, {
                                label: "Triangles (from mid points ABCDEFGHIJKL)",
                                value: triangles,
                                onChange: setTriangles
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                                lineNumber: 91,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewFloatingButton, {
                                icon: _tolokoban_ui__rspack_import_3.IconArrowLeft,
                                onClick: handleLeft
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                                lineNumber: 96,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewFloatingButton, {
                                icon: _tolokoban_ui__rspack_import_3.IconArrowRight,
                                onClick: handleRight
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                                lineNumber: 97,
                                columnNumber: 6
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 90,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_3.ViewButton, {
                        onClick: handleReset,
                        icon: _tolokoban_ui__rspack_import_3.IconReset,
                        children: "Reset"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 99,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 85,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("br", {}, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 103,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("br", {}, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 104,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("details", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("summary", {
                        children: "List of triangles per configuration"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 106,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("pre", {
                        children: getTriangles()
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                        lineNumber: 107,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
                lineNumber: 105,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/volume-to-mesh/page.tsx",
        lineNumber: 52,
        columnNumber: 3
    }, this);
}
function handleReset() {
    var configurations = (0,_tolokoban_tgd__rspack_import_4.tgdDataMarchingCubesConfigurations)();
    for(var i = 0; i < configurations.length; i++){
        var config = configurations[i];
        var code = config.map(function(i) {
            return "ABCDEFGHIJKL".charAt(i);
        }).join("");
        globalThis.localStorage.setItem("volume-to-mesh/triangles/".concat(i), code);
    }
    location.reload();
}
function getTriangles() {
    var lines = [];
    for(var i = 0; i < 256; i++){
        var _globalThis_localStorage_getItem;
        var text = (_globalThis_localStorage_getItem = globalThis.localStorage.getItem("volume-to-mesh/triangles/".concat(i))) !== null && _globalThis_localStorage_getItem !== void 0 ? _globalThis_localStorage_getItem : "?";
        if (text === "?") lines.push("[ /* N/A /* ],");
        else {
            var elements = (0,_geometry__rspack_import_8.trianglesStringToElements)(text);
            lines.push("".concat(JSON.stringify(elements), ","));
        }
    }
    return lines.join("\n");
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF92b2x1bWUtdG8tbWVzaF9wYWdlX3RzeC1zcmNfY29tcG9uZW50c19kZW1vX1RnZF90Z2RfbW9kdWxlX2Nzcy1zcmNfY29tcC1jNmY4ODguMWZkYzg5M2FiZjVhZjVkZS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvYXBwL2FydGljbGVzL21lc2gvdm9sdW1lLXRvLW1lc2gvcGFnZS5tb2R1bGUuY3NzP2I5NjUiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvdm9sdW1lLXRvLW1lc2gvXy9jb25maWd1cmF0aW9ucy50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC92b2x1bWUtdG8tbWVzaC9fL2Nvcm5lcnMudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvdm9sdW1lLXRvLW1lc2gvXy9nZW9tZXRyeS50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC92b2x1bWUtdG8tbWVzaC9fL21hbmFnZXIudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvdm9sdW1lLXRvLW1lc2gvXy9taWQtcG9pbnRzLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL3ZvbHVtZS10by1tZXNoL18vcGFpbnRlci1jdWJlLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL3ZvbHVtZS10by1tZXNoL18vdHJpYW5nbGVzLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL3ZvbHVtZS10by1tZXNoL18vd2lyZWZyYW1lLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL3ZvbHVtZS10by1tZXNoL3BhZ2UudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJmbGV4MVwiOlwic3JjLWFwcC1hcnRpY2xlcy1tZXNoLXZvbHVtZS10by1tZXNoLXBhZ2UtbW9kdWxlX2ZsZXgxX0VJMEgxUVwifTsiLCJpbXBvcnQgeyB0Z2REYXRhTWFyY2hpbmdDdWJlc0NvbmZpZ3VyYXRpb25zIH0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbi8qKlxuICogRm9yIGVhY2ggY29uZmlndXJhdGlvbiwgd2UgY3JlYXRlIHRyaWFuZ2xlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IENPTkZJR1VSQVRJT05TOiBSZWFkb25seTxzdHJpbmdbXT4gPVxuXHR0Z2REYXRhTWFyY2hpbmdDdWJlc0NvbmZpZ3VyYXRpb25zKCkubWFwKChhcnIpID0+XG5cdFx0YXJyLm1hcCgoaSkgPT4gXCJBQkNERUZHSElKS0xcIi5jaGFyQXQoaSkpLmpvaW4oXCJcIiksXG5cdCk7XG4iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZERhdGFzZXQsXG5cdFRnZFBhaW50ZXIsXG5cdFRnZFByb2dyYW0sXG5cdFRnZFNoYWRlckZyYWdtZW50LFxuXHRUZ2RTaGFkZXJWZXJ0ZXgsXG5cdFRnZFRleHR1cmUyRCxcblx0VGdkVmVydGV4QXJyYXksXG5cdHRnZENhbnZhc0NyZWF0ZVBhbGV0dGUsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IHsgY2FzZU51bWJlclRvQ29sb3JzLCBjdWJlVmVydGljZXMgfSBmcm9tIFwiLi9nZW9tZXRyeVwiO1xuXG5leHBvcnQgY2xhc3MgUGFpbnRlckNvcm5lcnMgZXh0ZW5kcyBUZ2RQYWludGVyIHtcblx0cHJpdmF0ZSByZWFkb25seSB0ZXh0dXJlOiBUZ2RUZXh0dXJlMkQ7XG5cdHByaXZhdGUgcmVhZG9ubHkgZGF0YXNldDogVGdkRGF0YXNldDtcblx0cHJpdmF0ZSByZWFkb25seSBwcm9ncmFtOiBUZ2RQcm9ncmFtO1xuXHRwcml2YXRlIHJlYWRvbmx5IHZhbzogVGdkVmVydGV4QXJyYXk7XG5cdHByaXZhdGUgX2Nhc2VOdW1iZXIgPSAtMTtcblxuXHRjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuZGF0YXNldCA9IHRoaXMuY3JlYXRlRGF0YXNldCgpO1xuXHRcdHRoaXMucHJvZ3JhbSA9IHRoaXMuY3JlYXRlUHJvZ3JhbSgpO1xuXHRcdHRoaXMudmFvID0gbmV3IFRnZFZlcnRleEFycmF5KGNvbnRleHQuZ2wsIHRoaXMucHJvZ3JhbSwgW3RoaXMuZGF0YXNldF0pO1xuXHRcdHRoaXMudGV4dHVyZSA9IHRoaXMuY3JlYXRlVGV4dHVyZSgpO1xuXHRcdHRoaXMuY2FzZU51bWJlciA9IDA7XG5cdH1cblxuXHRnZXQgY2FzZU51bWJlcigpIHtcblx0XHRyZXR1cm4gdGhpcy5fY2FzZU51bWJlcjtcblx0fVxuXHRzZXQgY2FzZU51bWJlcih2YWx1ZTogbnVtYmVyKSB7XG5cdFx0aWYgKHZhbHVlID09PSB0aGlzLl9jYXNlTnVtYmVyKSByZXR1cm47XG5cblx0XHR0aGlzLl9jYXNlTnVtYmVyID0gdmFsdWU7XG5cdFx0Y29uc3QgY29sb3JzID0gY2FzZU51bWJlclRvQ29sb3JzKHZhbHVlKTtcblx0XHR0aGlzLmRhdGFzZXQuc2V0KFwiYXR0Q29sb3JcIiwgbmV3IEZsb2F0MzJBcnJheShjb2xvcnMpKTtcblx0XHR0aGlzLnZhby51cGRhdGVEYXRhc2V0KHRoaXMuZGF0YXNldCk7XG5cdFx0dGhpcy5jb250ZXh0LnBhaW50KCk7XG5cdH1cblxuXHRkZWxldGUoKTogdm9pZCB7XG5cdFx0dGhpcy50ZXh0dXJlLmRlbGV0ZSgpO1xuXHRcdHRoaXMucHJvZ3JhbS5kZWxldGUoKTtcblx0XHR0aGlzLnZhby5kZWxldGUoKTtcblx0fVxuXG5cdHBhaW50KCk6IHZvaWQge1xuXHRcdGNvbnN0IHsgY29udGV4dCwgcHJvZ3JhbSwgdmFvLCB0ZXh0dXJlIH0gPSB0aGlzO1xuXHRcdGNvbnN0IHsgZ2wsIGNhbWVyYSB9ID0gY29udGV4dDtcblx0XHRwcm9ncmFtLnVzZSgpO1xuXHRcdHRleHR1cmUuYWN0aXZhdGUoMCwgcHJvZ3JhbSwgXCJ1bmlUZXh0dXJlXCIpO1xuXHRcdHByb2dyYW0udW5pZm9ybTFmKFwidW5pSGFsZlNjcmVlbkhlaWdodEluUGl4ZWxzXCIsIGNvbnRleHQuaGVpZ2h0ICogMC41KTtcblx0XHRwcm9ncmFtLnVuaWZvcm1NYXRyaXg0ZnYoXCJ1bmlNb2RlbFZpZXdNYXRyaXhcIiwgY2FtZXJhLm1hdHJpeE1vZGVsVmlldyk7XG5cdFx0cHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFwidW5pUHJvamVjdGlvbk1hdHJpeFwiLCBjYW1lcmEubWF0cml4UHJvamVjdGlvbik7XG5cdFx0dmFvLmJpbmQoKTtcblx0XHRnbC5kcmF3QXJyYXlzKGdsLlBPSU5UUywgMCwgOCk7XG5cdFx0dmFvLnVuYmluZCgpO1xuXHR9XG5cblx0cHJpdmF0ZSBjcmVhdGVEYXRhc2V0KCkge1xuXHRcdGNvbnN0IGRhdGFzZXQgPSBuZXcgVGdkRGF0YXNldCh7XG5cdFx0XHRhdHRQb2ludDogXCJ2ZWMzXCIsXG5cdFx0XHRhdHRDb2xvcjogXCJmbG9hdFwiLFxuXHRcdH0pO1xuXHRcdGRhdGFzZXQuc2V0KFwiYXR0UG9pbnRcIiwgY3ViZVZlcnRpY2VzKTtcblx0XHRkYXRhc2V0LnNldChcImF0dENvbG9yXCIsIG5ldyBGbG9hdDMyQXJyYXkoY3ViZVZlcnRpY2VzLmxlbmd0aCkpO1xuXHRcdHJldHVybiBkYXRhc2V0O1xuXHR9XG5cblx0cHJpdmF0ZSBjcmVhdGVQcm9ncmFtKCk6IFRnZFByb2dyYW0ge1xuXHRcdGNvbnN0IHZlcnQgPSBuZXcgVGdkU2hhZGVyVmVydGV4KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaU1vZGVsVmlld01hdHJpeDogXCJtYXQ0XCIsXG5cdFx0XHRcdHVuaVByb2plY3Rpb25NYXRyaXg6IFwibWF0NFwiLFxuXHRcdFx0XHR1bmlIYWxmU2NyZWVuSGVpZ2h0SW5QaXhlbHM6IFwiZmxvYXRcIixcblx0XHRcdH0sXG5cdFx0XHRhdHRyaWJ1dGVzOiB7XG5cdFx0XHRcdGF0dFBvaW50OiBcInZlYzRcIixcblx0XHRcdFx0YXR0Q29sb3I6IFwiZmxvYXRcIixcblx0XHRcdH0sXG5cdFx0XHR2YXJ5aW5nOiB7IHZhckNvbG9yOiBcImZsb2F0XCIgfSxcblx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFwidmFyQ29sb3IgPSBhdHRDb2xvcjtcIixcblx0XHRcdFx0XCJnbF9Qb3NpdGlvbiA9IHVuaVByb2plY3Rpb25NYXRyaXggKiB1bmlNb2RlbFZpZXdNYXRyaXggKiBhdHRQb2ludDtcIixcblx0XHRcdFx0XCJnbF9Qb2ludFNpemUgPSAwLjIgKiB1bmlIYWxmU2NyZWVuSGVpZ2h0SW5QaXhlbHMgLyBnbF9Qb3NpdGlvbi53O1wiLFxuXHRcdFx0XSxcblx0XHR9KS5jb2RlO1xuXHRcdGNvbnN0IGZyYWcgPSBuZXcgVGdkU2hhZGVyRnJhZ21lbnQoe1xuXHRcdFx0dW5pZm9ybXM6IHtcblx0XHRcdFx0dW5pVGV4dHVyZTogXCJzYW1wbGVyMkRcIixcblx0XHRcdH0sXG5cdFx0XHR2YXJ5aW5nOiB7IHZhckNvbG9yOiBcImZsb2F0XCIgfSxcblx0XHRcdG91dHB1dHM6IHsgRnJhZ0NvbG9yOiBcInZlYzRcIiB9LFxuXHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XCJ2ZWMyIHBvcyA9IDIuMCAqIChnbF9Qb2ludENvb3JkLnh5IC0gdmVjMiguNSkpO1wiLFxuXHRcdFx0XHRcImZsb2F0IHJhZGl1cyA9IGRvdChwb3MsIHBvcyk7XCIsXG5cdFx0XHRcdFwiaWYgKHJhZGl1cyA+IDEuMCkgZGlzY2FyZDtcIixcblx0XHRcdFx0XCJ2ZWMyIHV2ID0gdmVjMih2YXJDb2xvciwgLjUpO1wiLFxuXHRcdFx0XHRcIkZyYWdDb2xvciA9IHRleHR1cmUodW5pVGV4dHVyZSwgdXYpO1wiLFxuXHRcdFx0XSxcblx0XHR9KS5jb2RlO1xuXHRcdGNvbnN0IHByb2dyYW0gPSBuZXcgVGdkUHJvZ3JhbSh0aGlzLmNvbnRleHQuZ2wsIHsgdmVydCwgZnJhZyB9KTtcblx0XHRyZXR1cm4gcHJvZ3JhbTtcblx0fVxuXG5cdGNyZWF0ZVRleHR1cmUoKTogVGdkVGV4dHVyZTJEIHtcblx0XHRjb25zdCB0ZXh0dXJlID0gbmV3IFRnZFRleHR1cmUyRCh0aGlzLmNvbnRleHQpO1xuXHRcdHRleHR1cmUuc2V0UGFyYW1zKHtcblx0XHRcdG1hZ0ZpbHRlcjogXCJORUFSRVNUXCIsXG5cdFx0XHRtaW5GaWx0ZXI6IFwiTkVBUkVTVFwiLFxuXHRcdFx0d3JhcFM6IFwiQ0xBTVBfVE9fRURHRVwiLFxuXHRcdFx0d3JhcFQ6IFwiQ0xBTVBfVE9fRURHRVwiLFxuXHRcdH0pO1xuXHRcdHRleHR1cmUubG9hZEJpdG1hcCh0Z2RDYW52YXNDcmVhdGVQYWxldHRlKFtcIiMwN2ZcIiwgXCIjZjAwXCJdKSk7XG5cdFx0cmV0dXJuIHRleHR1cmU7XG5cdH1cbn1cbiIsIi8vIHByZXR0aWVyLWlnbm9yZVxuZXhwb3J0IGNvbnN0IGN1YmVFZGdlcyA9IG5ldyBVaW50OEFycmF5KFtcblx0MCwgMSwgMCwgMiwgMCwgNCwgMSwgMywgMSwgNSwgMiwgMywgMiwgNiwgMywgNywgNCwgNSwgNCwgNiwgNSwgNywgNiwgNyxcbl0pO1xuXG5jb25zdCBQID0gKzE7XG5jb25zdCBOID0gLTE7XG5cbi8vIHByZXR0aWVyLWlnbm9yZVxuZXhwb3J0IGNvbnN0IGN1YmVWZXJ0aWNlcyA9IG5ldyBGbG9hdDMyQXJyYXkoW1xuXHROLFxuXHROLFxuXHROLCAvLyAwXG5cdE4sXG5cdE4sXG5cdFAsIC8vIDFcblx0Tixcblx0UCxcblx0TiwgLy8gMlxuXHROLFxuXHRQLFxuXHRQLCAvLyAzXG5cdFAsXG5cdE4sXG5cdE4sIC8vIDRcblx0UCxcblx0Tixcblx0UCwgLy8gNVxuXHRQLFxuXHRQLFxuXHROLCAvLyA2XG5cdFAsXG5cdFAsXG5cdFAsIC8vIDdcbl0pO1xuXG5jb25zdCBtaWRQb2ludHM6IG51bWJlcltdID0gW107XG5mb3IgKGxldCBpID0gMDsgaSA8IGN1YmVFZGdlcy5sZW5ndGg7IGkgKz0gMikge1xuXHRjb25zdCBhID0gMyAqIGN1YmVFZGdlc1tpXTtcblx0Y29uc3QgYiA9IDMgKiBjdWJlRWRnZXNbaSArIDFdO1xuXHRjb25zdCB4ID0gMC41ICogKGN1YmVWZXJ0aWNlc1thICsgMF0gKyBjdWJlVmVydGljZXNbYiArIDBdKTtcblx0Y29uc3QgeSA9IDAuNSAqIChjdWJlVmVydGljZXNbYSArIDFdICsgY3ViZVZlcnRpY2VzW2IgKyAxXSk7XG5cdGNvbnN0IHogPSAwLjUgKiAoY3ViZVZlcnRpY2VzW2EgKyAyXSArIGN1YmVWZXJ0aWNlc1tiICsgMl0pO1xuXHRtaWRQb2ludHMucHVzaCh4LCB5LCB6KTtcbn1cblxuZXhwb3J0IGNvbnN0IGN1YmVNaWRQb2ludHMgPSBuZXcgRmxvYXQzMkFycmF5KG1pZFBvaW50cyk7XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmlhbmdsZXNTdHJpbmdUb0VsZW1lbnRzKHZhbHVlOiBzdHJpbmcpIHtcblx0Y29uc3QgZWxlbWVudHM6IG51bWJlcltdID0gW107XG5cdGZvciAoY29uc3QgQyBvZiB2YWx1ZS50cmltKCkudG9VcHBlckNhc2UoKSkge1xuXHRcdGlmIChDIDwgXCJBXCIgfHwgQyA+IFwiTFwiKSBjb250aW51ZTtcblxuXHRcdGVsZW1lbnRzLnB1c2goQy5jaGFyQ29kZUF0KDApIC0gXCJBXCIuY2hhckNvZGVBdCgwKSk7XG5cdH1cblx0cmV0dXJuIGVsZW1lbnRzO1xufVxuXG4vKipcbiAqIEEgY2FzZSBudW1iZXIgZGVmaW5lcyB3aGF0IGNvcm5lciBpcyBpbnNpZGUgKDEpIG9yIG91dHNpZGUgKDApXG4gKiBvZiB0aGUgdm9sdW1lLlxuICogQHJldHVybnMgQW4gYXJyYXkgb2YgOCBlbGVtZW50cyB3aXRoIDEgaWYgdGhlIGNvcm5lciBpcyBpbnNpZGUsXG4gKiBhbmQgMCBpZiBpdCBpcyBvdXRzaWRlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY2FzZU51bWJlclRvQ29sb3JzKHZhbHVlOiBudW1iZXIpOiBudW1iZXJbXSB7XG5cdGNvbnN0IGNvbG9yczogbnVtYmVyW10gPSBbXTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcblx0XHRjb25zdCBtYXNrID0gMSA8PCBpO1xuXHRcdGNvbG9ycy5wdXNoKHZhbHVlICYgbWFzayA/IDEgOiAwKTtcblx0fVxuXHRyZXR1cm4gY29sb3JzO1xufVxuIiwiaW1wb3J0IHtcblx0VGdkQ2FtZXJhUGVyc3BlY3RpdmUsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxuXHRUZ2RQYWludGVyQXhlcyxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdHRnZENhbGNEZWdUb1JhZCxcblx0d2ViZ2xQcmVzZXRCbGVuZCxcblx0d2ViZ2xQcmVzZXRDdWxsLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgUGFpbnRlckNvcm5lcnMgfSBmcm9tIFwiLi9jb3JuZXJzXCI7XG5pbXBvcnQgeyBQYWludGVyTWlkUG9pbnRzIH0gZnJvbSBcIi4vbWlkLXBvaW50c1wiO1xuaW1wb3J0IHsgUGFpbnRlckN1YmUgfSBmcm9tIFwiLi9wYWludGVyLWN1YmVcIjtcbmltcG9ydCB7IFBhaW50ZXJUcmlhbmdsZXMgfSBmcm9tIFwiLi90cmlhbmdsZXNcIjtcbmltcG9ydCB7IFBhaW50ZXJXaXJlZnJhbWUgfSBmcm9tIFwiLi93aXJlZnJhbWVcIjtcblxuY2xhc3MgVm9sdW1lVG9NZXNoTWFuYWdlciB7XG5cdHByaXZhdGUgX2NvbnRleHQ6IFRnZENvbnRleHQgfCBudWxsID0gbnVsbDtcblx0cHJpdmF0ZSBtaWRQb2ludHNQYWludGVyOiBQYWludGVyTWlkUG9pbnRzIHwgbnVsbCA9IG51bGw7XG5cdHByaXZhdGUgY29ybmVyc1BhaW50ZXI6IFBhaW50ZXJDb3JuZXJzIHwgbnVsbCA9IG51bGw7XG5cdHByaXZhdGUgdHJpYW5nbGVzUGFpbnRlcjogUGFpbnRlclRyaWFuZ2xlcyB8IG51bGwgPSBudWxsO1xuXHRwcml2YXRlIHdpcmVmcmFtZVBhaW50ZXI6IFBhaW50ZXJXaXJlZnJhbWUgfCBudWxsID0gbnVsbDtcblxuXHRzZXQgY29udGV4dChjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdFx0Y29uc3QgeyBjYW1lcmEgfSA9IGNvbnRleHQ7XG5cdFx0aWYgKGNhbWVyYSBpbnN0YW5jZW9mIFRnZENhbWVyYVBlcnNwZWN0aXZlKSB7XG5cdFx0XHRjYW1lcmEuZm92eSA9IHRnZENhbGNEZWdUb1JhZCg5MCk7XG5cdFx0XHRjYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IDM7XG5cdFx0fVxuXHRcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuXHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdH0pO1xuXHRcdGlmICh0aGlzLl9jb250ZXh0KSB0aGlzLl9jb250ZXh0LmRlbGV0ZSgpO1xuXHRcdHRoaXMuX2NvbnRleHQgPSBjb250ZXh0O1xuXHRcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0XHRjb2xvcjogWzAsIDAsIDAsIDFdLFxuXHRcdFx0ZGVwdGg6IDEsXG5cdFx0fSk7XG5cdFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0XHRjdWxsOiB3ZWJnbFByZXNldEN1bGwub2ZmLFxuXHRcdH0pO1xuXHRcdGNvbnN0IHdpcmVmcmFtZSA9IG5ldyBQYWludGVyV2lyZWZyYW1lKGNvbnRleHQpO1xuXHRcdHRoaXMud2lyZWZyYW1lUGFpbnRlciA9IHdpcmVmcmFtZTtcblx0XHRjb25zdCBtaWRQb2ludHMgPSBuZXcgUGFpbnRlck1pZFBvaW50cyhjb250ZXh0KTtcblx0XHR0aGlzLm1pZFBvaW50c1BhaW50ZXIgPSBtaWRQb2ludHM7XG5cdFx0Y29uc3QgY29ybmVycyA9IG5ldyBQYWludGVyQ29ybmVycyhjb250ZXh0KTtcblx0XHR0aGlzLmNvcm5lcnNQYWludGVyID0gY29ybmVycztcblx0XHRjb25zdCB0cmlhbmdsZXMgPSBuZXcgUGFpbnRlclRyaWFuZ2xlcyhjb250ZXh0KTtcblx0XHR0aGlzLnRyaWFuZ2xlc1BhaW50ZXIgPSB0cmlhbmdsZXM7XG5cdFx0c3RhdGUuYWRkKFxuXHRcdFx0Ly8gbmV3IFRnZFBhaW50ZXJBeGVzKGNvbnRleHQsIHsgc2NhbGU6IDIgfSksXG5cdFx0XHRuZXcgUGFpbnRlckN1YmUoY29udGV4dCksXG5cdFx0XHR3aXJlZnJhbWUsXG5cdFx0XHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcblx0XHRcdFx0YmxlbmQ6IHdlYmdsUHJlc2V0QmxlbmQucHJlbXVsdGlwbGllZEFscGhhLFxuXHRcdFx0XHRjaGlsZHJlbjogW21pZFBvaW50cywgY29ybmVycywgdHJpYW5nbGVzXSxcblx0XHRcdH0pLFxuXHRcdCk7XG5cdFx0Y29udGV4dC5hZGQoY2xlYXIsIHN0YXRlKTtcblx0XHRjb250ZXh0LnBhaW50KCk7XG5cdH1cblxuXHQvKipcblx0ICogVGhlcmUgYXJlIDI1NiBjYXNlcywgcmFuZ2luZyBmcm9tIDAgdG8gMjU1LlxuXHQgKi9cblx0c2V0IGNhc2VOdW1iZXIodmFsdWU6IG51bWJlcikge1xuXHRcdGNvbnN0IHsgY29ybmVyc1BhaW50ZXI6IGNvcm5lcnMsIG1pZFBvaW50c1BhaW50ZXI6IG1pZFBvaW50cyB9ID0gdGhpcztcblx0XHRpZiAoY29ybmVycykgY29ybmVycy5jYXNlTnVtYmVyID0gdmFsdWU7XG5cdFx0aWYgKG1pZFBvaW50cykgbWlkUG9pbnRzLmNhc2VOdW1iZXIgPSB2YWx1ZTtcblx0fVxuXHRnZXQgY2FzZU51bWJlcigpIHtcblx0XHRyZXR1cm4gdGhpcy5jb3JuZXJzUGFpbnRlcj8uY2FzZU51bWJlciA/PyAwO1xuXHR9XG5cblx0c2V0IHRyaWFuZ2xlcyh2YWx1ZTogc3RyaW5nKSB7XG5cdFx0Y29uc3QgeyB0cmlhbmdsZXNQYWludGVyLCB3aXJlZnJhbWVQYWludGVyIH0gPSB0aGlzO1xuXHRcdGlmICh0cmlhbmdsZXNQYWludGVyKSB0cmlhbmdsZXNQYWludGVyLnRyaWFuZ2xlcyA9IHZhbHVlO1xuXHRcdGlmICh3aXJlZnJhbWVQYWludGVyKSB3aXJlZnJhbWVQYWludGVyLnRyaWFuZ2xlcyA9IHZhbHVlO1xuXHR9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VWb2x1bWVUb01lc2hNYW5hZ2VyKCk6IFZvbHVtZVRvTWVzaE1hbmFnZXIge1xuXHRjb25zdCByZWYgPSBSZWFjdC51c2VSZWY8Vm9sdW1lVG9NZXNoTWFuYWdlciB8IG51bGw+KG51bGwpO1xuXHRpZiAoIXJlZi5jdXJyZW50KSByZWYuY3VycmVudCA9IG5ldyBWb2x1bWVUb01lc2hNYW5hZ2VyKCk7XG5cdHJldHVybiByZWYuY3VycmVudDtcbn1cbiIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRGF0YXNldCxcblx0VGdkUGFpbnRlcixcblx0VGdkUHJvZ3JhbSxcblx0VGdkU2hhZGVyRnJhZ21lbnQsXG5cdFRnZFNoYWRlclZlcnRleCxcblx0VGdkVGV4dHVyZTJELFxuXHRUZ2RWZXJ0ZXhBcnJheSxcblx0dGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgeyBjYXNlTnVtYmVyVG9Db2xvcnMsIGN1YmVFZGdlcywgY3ViZU1pZFBvaW50cyB9IGZyb20gXCIuL2dlb21ldHJ5XCI7XG5cbmV4cG9ydCBjbGFzcyBQYWludGVyTWlkUG9pbnRzIGV4dGVuZHMgVGdkUGFpbnRlciB7XG5cdHByaXZhdGUgcmVhZG9ubHkgdGV4dHVyZTogVGdkVGV4dHVyZTJEO1xuXHRwcml2YXRlIHJlYWRvbmx5IGRhdGFzZXQ6IFRnZERhdGFzZXQ7XG5cdHByaXZhdGUgcmVhZG9ubHkgcHJvZ3JhbTogVGdkUHJvZ3JhbTtcblx0cHJpdmF0ZSByZWFkb25seSB2YW86IFRnZFZlcnRleEFycmF5O1xuXHRwcml2YXRlIF9jYXNlTnVtYmVyID0gMDtcblxuXHRjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuZGF0YXNldCA9IHRoaXMuY3JlYXRlRGF0YXNldCgpO1xuXHRcdHRoaXMucHJvZ3JhbSA9IHRoaXMuY3JlYXRlUHJvZ3JhbSgpO1xuXHRcdHRoaXMudmFvID0gbmV3IFRnZFZlcnRleEFycmF5KGNvbnRleHQuZ2wsIHRoaXMucHJvZ3JhbSwgW3RoaXMuZGF0YXNldF0pO1xuXHRcdHRoaXMudGV4dHVyZSA9IHRoaXMuY3JlYXRlVGV4dHVyZSgpO1xuXHR9XG5cblx0Z2V0IGNhc2VOdW1iZXIoKSB7XG5cdFx0cmV0dXJuIHRoaXMuX2Nhc2VOdW1iZXI7XG5cdH1cblx0c2V0IGNhc2VOdW1iZXIodmFsdWU6IG51bWJlcikge1xuXHRcdGlmICh2YWx1ZSA9PT0gdGhpcy5fY2FzZU51bWJlcikgcmV0dXJuO1xuXG5cdFx0dGhpcy5fY2FzZU51bWJlciA9IHZhbHVlO1xuXHRcdGNvbnN0IGNvcm5lcnMgPSBjYXNlTnVtYmVyVG9Db2xvcnModmFsdWUpO1xuXHRcdGNvbnN0IHZpc2libGVzOiBudW1iZXJbXSA9IFtdO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgMTI7IGkrKykge1xuXHRcdFx0Y29uc3QgYSA9IGNvcm5lcnNbY3ViZUVkZ2VzW2kgKiAyXV07XG5cdFx0XHRjb25zdCBiID0gY29ybmVyc1tjdWJlRWRnZXNbaSAqIDIgKyAxXV07XG5cdFx0XHR2aXNpYmxlcy5wdXNoKGEgPT09IGIgPyAwIDogMSk7XG5cdFx0fVxuXHRcdHRoaXMuZGF0YXNldC5zZXQoXCJhdHRWaXNpYmxlXCIsIG5ldyBGbG9hdDMyQXJyYXkodmlzaWJsZXMpKTtcblx0XHR0aGlzLnZhby51cGRhdGVEYXRhc2V0KHRoaXMuZGF0YXNldCk7XG5cdFx0dGhpcy5jb250ZXh0LnBhaW50KCk7XG5cdH1cblxuXHRkZWxldGUoKTogdm9pZCB7XG5cdFx0dGhpcy50ZXh0dXJlLmRlbGV0ZSgpO1xuXHRcdHRoaXMucHJvZ3JhbS5kZWxldGUoKTtcblx0XHR0aGlzLnZhby5kZWxldGUoKTtcblx0fVxuXG5cdHBhaW50KCk6IHZvaWQge1xuXHRcdGNvbnN0IHsgY29udGV4dCwgcHJvZ3JhbSwgdmFvLCB0ZXh0dXJlIH0gPSB0aGlzO1xuXHRcdGNvbnN0IHsgZ2wsIGNhbWVyYSB9ID0gY29udGV4dDtcblx0XHRwcm9ncmFtLnVzZSgpO1xuXHRcdHRleHR1cmUuYWN0aXZhdGUoMCwgcHJvZ3JhbSwgXCJ1bmlUZXh0dXJlXCIpO1xuXHRcdHByb2dyYW0udW5pZm9ybTFmKFwidW5pSGFsZlNjcmVlbkhlaWdodEluUGl4ZWxzXCIsIGNvbnRleHQuaGVpZ2h0ICogMC41KTtcblx0XHRwcm9ncmFtLnVuaWZvcm1NYXRyaXg0ZnYoXCJ1bmlNb2RlbFZpZXdNYXRyaXhcIiwgY2FtZXJhLm1hdHJpeE1vZGVsVmlldyk7XG5cdFx0cHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFwidW5pUHJvamVjdGlvbk1hdHJpeFwiLCBjYW1lcmEubWF0cml4UHJvamVjdGlvbik7XG5cdFx0dmFvLmJpbmQoKTtcblx0XHRnbC5kcmF3QXJyYXlzKGdsLlBPSU5UUywgMCwgMTIpO1xuXHRcdHZhby51bmJpbmQoKTtcblx0fVxuXG5cdHByaXZhdGUgY3JlYXRlRGF0YXNldCgpIHtcblx0XHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoe1xuXHRcdFx0YXR0UG9pbnQ6IFwidmVjM1wiLFxuXHRcdFx0YXR0VmlzaWJsZTogXCJmbG9hdFwiLFxuXHRcdH0pO1xuXHRcdGRhdGFzZXQuc2V0KFwiYXR0UG9pbnRcIiwgY3ViZU1pZFBvaW50cyk7XG5cdFx0cmV0dXJuIGRhdGFzZXQ7XG5cdH1cblxuXHRwcml2YXRlIGNyZWF0ZVByb2dyYW0oKTogVGdkUHJvZ3JhbSB7XG5cdFx0Y29uc3QgdmVydCA9IG5ldyBUZ2RTaGFkZXJWZXJ0ZXgoe1xuXHRcdFx0dW5pZm9ybXM6IHtcblx0XHRcdFx0dW5pTW9kZWxWaWV3TWF0cml4OiBcIm1hdDRcIixcblx0XHRcdFx0dW5pUHJvamVjdGlvbk1hdHJpeDogXCJtYXQ0XCIsXG5cdFx0XHRcdHVuaUhhbGZTY3JlZW5IZWlnaHRJblBpeGVsczogXCJmbG9hdFwiLFxuXHRcdFx0fSxcblx0XHRcdGF0dHJpYnV0ZXM6IHtcblx0XHRcdFx0YXR0UG9pbnQ6IFwidmVjNFwiLFxuXHRcdFx0XHRhdHRWaXNpYmxlOiBcImZsb2F0XCIsXG5cdFx0XHR9LFxuXHRcdFx0dmFyeWluZzogeyB2YXJVOiBcImZsb2F0XCIgfSxcblx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFwidmFyVSA9IGZsb2F0KGdsX1ZlcnRleElEKSAvIDEyLjA7XCIsXG5cdFx0XHRcdFwiZ2xfUG9zaXRpb24gPSB1bmlQcm9qZWN0aW9uTWF0cml4ICogdW5pTW9kZWxWaWV3TWF0cml4ICogYXR0UG9pbnQ7XCIsXG5cdFx0XHRcdFwiZ2xfUG9pbnRTaXplID0gMC4yICogdW5pSGFsZlNjcmVlbkhlaWdodEluUGl4ZWxzIC8gZ2xfUG9zaXRpb24udztcIixcblx0XHRcdFx0XCJnbF9Qb2ludFNpemUgKj0gYXR0VmlzaWJsZTtcIixcblx0XHRcdF0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBmcmFnID0gbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaVRleHR1cmU6IFwic2FtcGxlcjJEXCIsXG5cdFx0XHR9LFxuXHRcdFx0dmFyeWluZzogeyB2YXJVOiBcImZsb2F0XCIgfSxcblx0XHRcdG91dHB1dHM6IHsgRnJhZ0NvbG9yOiBcInZlYzRcIiB9LFxuXHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XCJ2ZWMyIHV2ID0gdmVjMih2YXJVLCAwLjApICsgZ2xfUG9pbnRDb29yZC54eSAqIHZlYzIoMS4wIC8gMTIuMCwgMS4wKTtcIixcblx0XHRcdFx0XCJGcmFnQ29sb3IgPSB0ZXh0dXJlKHVuaVRleHR1cmUsIHV2KTtcIixcblx0XHRcdFx0XCJpZiAoRnJhZ0NvbG9yLmEgPCAuMSkgZGlzY2FyZDtcIixcblx0XHRcdF0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBwcm9ncmFtID0gbmV3IFRnZFByb2dyYW0odGhpcy5jb250ZXh0LmdsLCB7IHZlcnQsIGZyYWcgfSk7XG5cdFx0cmV0dXJuIHByb2dyYW07XG5cdH1cblxuXHRjcmVhdGVUZXh0dXJlKCk6IFRnZFRleHR1cmUyRCB7XG5cdFx0Y29uc3QgdGV4dHVyZSA9IG5ldyBUZ2RUZXh0dXJlMkQodGhpcy5jb250ZXh0KTtcblx0XHR0ZXh0dXJlLnNldFBhcmFtcyh7XG5cdFx0XHRtYWdGaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0XHRtaW5GaWx0ZXI6IFwiTElORUFSXCIsXG5cdFx0fSk7XG5cdFx0Y29uc3QgbGV0dGVycyA9IFwiQUJDREVGR0hJSktMXCI7XG5cdFx0Y29uc3QgY291bnQgPSBsZXR0ZXJzLmxlbmd0aDtcblx0XHRjb25zdCBzaXplID0gNjQ7XG5cdFx0Y29uc3Qgd2lkdGggPSBzaXplICogY291bnQ7XG5cdFx0Y29uc3QgaGVpZ2h0ID0gc2l6ZTtcblx0XHRjb25zdCB7IGN0eCwgY2FudmFzIH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKHdpZHRoLCBoZWlnaHQpO1xuXHRcdGN0eC5mb250ID0gYGJvbGQgJHtzaXplfXB4IHNhbnMtc2VyaWZgO1xuXHRcdGN0eC50ZXh0QWxpZ24gPSBcImNlbnRlclwiO1xuXHRcdGN0eC50ZXh0QmFzZWxpbmUgPSBcIm1pZGRsZVwiO1xuXHRcdGN0eC5maWxsU3R5bGUgPSBcIiMwZjBcIjtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcblx0XHRcdGNvbnN0IGxldHRlciA9IGxldHRlcnMuY2hhckF0KGkpO1xuXHRcdFx0Y29uc3QgeCA9IChpICsgMC41KSAvIGNvdW50O1xuXHRcdFx0Y29uc3QgeSA9IDAuNTtcblx0XHRcdGN0eC5maWxsVGV4dChsZXR0ZXIsIHggKiB3aWR0aCwgeSAqIGhlaWdodCk7XG5cdFx0fVxuXHRcdHRleHR1cmUubG9hZEJpdG1hcChjYW52YXMpO1xuXHRcdHJldHVybiB0ZXh0dXJlO1xuXHR9XG59XG4iLCJpbXBvcnQge1xuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZERhdGFzZXQsXG5cdFRnZFBhaW50ZXIsXG5cdFRnZFByb2dyYW0sXG5cdFRnZFNoYWRlckZyYWdtZW50LFxuXHRUZ2RTaGFkZXJWZXJ0ZXgsXG5cdFRnZFZlcnRleEFycmF5LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCB7IGN1YmVFZGdlcywgY3ViZVZlcnRpY2VzIH0gZnJvbSBcIi4vZ2VvbWV0cnlcIjtcblxuZXhwb3J0IGNsYXNzIFBhaW50ZXJDdWJlIGV4dGVuZHMgVGdkUGFpbnRlciB7XG5cdHByaXZhdGUgcmVhZG9ubHkgZGF0YXNldDogVGdkRGF0YXNldDtcblx0cHJpdmF0ZSByZWFkb25seSBwcm9ncmFtOiBUZ2RQcm9ncmFtO1xuXHRwcml2YXRlIHJlYWRvbmx5IHZhbzogVGdkVmVydGV4QXJyYXk7XG5cblx0Y29uc3RydWN0b3IocHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLmRhdGFzZXQgPSB0aGlzLmNyZWF0ZURhdGFzZXQoKTtcblx0XHR0aGlzLnByb2dyYW0gPSB0aGlzLmNyZWF0ZVByb2dyYW0oKTtcblx0XHQvLyBwcmV0dGllci1pZ25vcmVcblx0XHRjb25zdCBlbGVtZW50cyA9IGN1YmVFZGdlcztcblx0XHR0aGlzLnZhbyA9IG5ldyBUZ2RWZXJ0ZXhBcnJheShcblx0XHRcdGNvbnRleHQuZ2wsXG5cdFx0XHR0aGlzLnByb2dyYW0sXG5cdFx0XHRbdGhpcy5kYXRhc2V0XSxcblx0XHRcdGVsZW1lbnRzLFxuXHRcdCk7XG5cdH1cblxuXHRkZWxldGUoKTogdm9pZCB7XG5cdFx0dGhpcy5wcm9ncmFtLmRlbGV0ZSgpO1xuXHRcdHRoaXMudmFvLmRlbGV0ZSgpO1xuXHR9XG5cblx0cGFpbnQoKTogdm9pZCB7XG5cdFx0Y29uc3QgeyBjb250ZXh0LCBwcm9ncmFtLCB2YW8gfSA9IHRoaXM7XG5cdFx0Y29uc3QgeyBnbCwgY2FtZXJhIH0gPSBjb250ZXh0O1xuXHRcdHByb2dyYW0udXNlKCk7XG5cdFx0cHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFwidW5pTW9kZWxWaWV3TWF0cml4XCIsIGNhbWVyYS5tYXRyaXhNb2RlbFZpZXcpO1xuXHRcdHByb2dyYW0udW5pZm9ybU1hdHJpeDRmdihcInVuaVByb2plY3Rpb25NYXRyaXhcIiwgY2FtZXJhLm1hdHJpeFByb2plY3Rpb24pO1xuXHRcdHZhby5iaW5kKCk7XG5cdFx0Z2wuZHJhd0VsZW1lbnRzKGdsLkxJTkVTLCAyNCwgZ2wuVU5TSUdORURfQllURSwgMCk7XG5cdFx0dmFvLnVuYmluZCgpO1xuXHR9XG5cblx0cHJpdmF0ZSBjcmVhdGVEYXRhc2V0KCkge1xuXHRcdGNvbnN0IGRhdGFzZXQgPSBuZXcgVGdkRGF0YXNldCh7XG5cdFx0XHRhdHRQb2ludDogXCJ2ZWMzXCIsXG5cdFx0fSk7XG5cdFx0ZGF0YXNldC5zZXQoXCJhdHRQb2ludFwiLCBjdWJlVmVydGljZXMpO1xuXHRcdHJldHVybiBkYXRhc2V0O1xuXHR9XG5cblx0cHJpdmF0ZSBjcmVhdGVQcm9ncmFtKCk6IFRnZFByb2dyYW0ge1xuXHRcdGNvbnN0IHZlcnQgPSBuZXcgVGdkU2hhZGVyVmVydGV4KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaU1vZGVsVmlld01hdHJpeDogXCJtYXQ0XCIsXG5cdFx0XHRcdHVuaVByb2plY3Rpb25NYXRyaXg6IFwibWF0NFwiLFxuXHRcdFx0fSxcblx0XHRcdGF0dHJpYnV0ZXM6IHtcblx0XHRcdFx0YXR0UG9pbnQ6IFwidmVjNFwiLFxuXHRcdFx0fSxcblx0XHRcdHZhcnlpbmc6IHtcblx0XHRcdFx0dmFyQ29sb3I6IFwidmVjM1wiLFxuXHRcdFx0fSxcblx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFwidmFyQ29sb3IgPSBhYnMoYXR0UG9pbnQueHl6KTtcIixcblx0XHRcdFx0XCJnbF9Qb3NpdGlvbiA9IHVuaVByb2plY3Rpb25NYXRyaXggKiB1bmlNb2RlbFZpZXdNYXRyaXggKiBhdHRQb2ludDtcIixcblx0XHRcdF0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBmcmFnID0gbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaVRleHR1cmU6IFwic2FtcGxlcjJEXCIsXG5cdFx0XHR9LFxuXHRcdFx0dmFyeWluZzoge1xuXHRcdFx0XHR2YXJDb2xvcjogXCJ2ZWMzXCIsXG5cdFx0XHR9LFxuXHRcdFx0b3V0cHV0czogeyBGcmFnQ29sb3I6IFwidmVjNFwiIH0sXG5cdFx0XHRtYWluQ29kZTogW1wiRnJhZ0NvbG9yID0gdmVjNCh2YXJDb2xvciwgMS4wKTtcIl0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBwcm9ncmFtID0gbmV3IFRnZFByb2dyYW0odGhpcy5jb250ZXh0LmdsLCB7IHZlcnQsIGZyYWcgfSk7XG5cdFx0cmV0dXJuIHByb2dyYW07XG5cdH1cbn1cbiIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkRGF0YXNldCxcblx0VGdkUGFpbnRlcixcblx0VGdkUHJvZ3JhbSxcblx0VGdkU2hhZGVyRnJhZ21lbnQsXG5cdFRnZFNoYWRlclZlcnRleCxcblx0VGdkVmVydGV4QXJyYXksXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuaW1wb3J0IHsgY3ViZU1pZFBvaW50cywgdHJpYW5nbGVzU3RyaW5nVG9FbGVtZW50cyB9IGZyb20gXCIuL2dlb21ldHJ5XCI7XG5cbmV4cG9ydCBjbGFzcyBQYWludGVyVHJpYW5nbGVzIGV4dGVuZHMgVGdkUGFpbnRlciB7XG5cdHByaXZhdGUgcmVhZG9ubHkgZGF0YXNldDogVGdkRGF0YXNldDtcblx0cHJpdmF0ZSByZWFkb25seSBwcm9ncmFtOiBUZ2RQcm9ncmFtO1xuXHRwcml2YXRlIHJlYWRvbmx5IHZhbzogVGdkVmVydGV4QXJyYXk7XG5cdHByaXZhdGUgZWxlbWVudHNDb3VudCA9IDA7XG5cdHByaXZhdGUgX3RyaWFuZ2xlcyA9IFwiXCI7XG5cblx0Y29uc3RydWN0b3IocHJpdmF0ZSByZWFkb25seSBjb250ZXh0OiBUZ2RDb250ZXh0KSB7XG5cdFx0c3VwZXIoKTtcblx0XHR0aGlzLmRhdGFzZXQgPSB0aGlzLmNyZWF0ZURhdGFzZXQoKTtcblx0XHR0aGlzLnByb2dyYW0gPSB0aGlzLmNyZWF0ZVByb2dyYW0oKTtcblx0XHRjb25zdCBlbGVtZW50cyA9IG5ldyBVaW50OEFycmF5KCk7XG5cdFx0dGhpcy52YW8gPSBuZXcgVGdkVmVydGV4QXJyYXkoXG5cdFx0XHRjb250ZXh0LmdsLFxuXHRcdFx0dGhpcy5wcm9ncmFtLFxuXHRcdFx0W3RoaXMuZGF0YXNldF0sXG5cdFx0XHRlbGVtZW50cyxcblx0XHQpO1xuXHR9XG5cblx0c2V0IHRyaWFuZ2xlcyh2YWx1ZTogc3RyaW5nKSB7XG5cdFx0Y29uc3QgZWxlbWVudHMgPSB0cmlhbmdsZXNTdHJpbmdUb0VsZW1lbnRzKHZhbHVlKTtcblx0XHR0aGlzLnZhby51cGRhdGVFbGVtZW50cyhlbGVtZW50cyk7XG5cdFx0dGhpcy5lbGVtZW50c0NvdW50ID0gZWxlbWVudHMubGVuZ3RoO1xuXHRcdHRoaXMuY29udGV4dC5wYWludCgpO1xuXHR9XG5cblx0ZGVsZXRlKCk6IHZvaWQge1xuXHRcdHRoaXMucHJvZ3JhbS5kZWxldGUoKTtcblx0XHR0aGlzLnZhby5kZWxldGUoKTtcblx0fVxuXG5cdHBhaW50KCk6IHZvaWQge1xuXHRcdGNvbnN0IHsgY29udGV4dCwgcHJvZ3JhbSwgdmFvLCBlbGVtZW50c0NvdW50IH0gPSB0aGlzO1xuXHRcdGNvbnN0IHsgZ2wsIGNhbWVyYSB9ID0gY29udGV4dDtcblx0XHRwcm9ncmFtLnVzZSgpO1xuXHRcdHByb2dyYW0udW5pZm9ybU1hdHJpeDRmdihcInVuaU1vZGVsVmlld01hdHJpeFwiLCBjYW1lcmEubWF0cml4TW9kZWxWaWV3KTtcblx0XHRwcm9ncmFtLnVuaWZvcm1NYXRyaXg0ZnYoXCJ1bmlQcm9qZWN0aW9uTWF0cml4XCIsIGNhbWVyYS5tYXRyaXhQcm9qZWN0aW9uKTtcblx0XHR2YW8uYmluZCgpO1xuXHRcdGdsLmRyYXdFbGVtZW50cyhnbC5UUklBTkdMRVMsIGVsZW1lbnRzQ291bnQsIGdsLlVOU0lHTkVEX0JZVEUsIDApO1xuXHRcdHZhby51bmJpbmQoKTtcblx0fVxuXG5cdHByaXZhdGUgY3JlYXRlRGF0YXNldCgpIHtcblx0XHRjb25zdCBkYXRhc2V0ID0gbmV3IFRnZERhdGFzZXQoe1xuXHRcdFx0YXR0UG9pbnQ6IFwidmVjM1wiLFxuXHRcdH0pO1xuXHRcdGRhdGFzZXQuc2V0KFwiYXR0UG9pbnRcIiwgY3ViZU1pZFBvaW50cyk7XG5cdFx0cmV0dXJuIGRhdGFzZXQ7XG5cdH1cblxuXHRwcml2YXRlIGNyZWF0ZVByb2dyYW0oKTogVGdkUHJvZ3JhbSB7XG5cdFx0Y29uc3QgdmVydCA9IG5ldyBUZ2RTaGFkZXJWZXJ0ZXgoe1xuXHRcdFx0dW5pZm9ybXM6IHtcblx0XHRcdFx0dW5pTW9kZWxWaWV3TWF0cml4OiBcIm1hdDRcIixcblx0XHRcdFx0dW5pUHJvamVjdGlvbk1hdHJpeDogXCJtYXQ0XCIsXG5cdFx0XHRcdHVuaUxpZ2h0OiBcImZsb2F0XCIsXG5cdFx0XHR9LFxuXHRcdFx0YXR0cmlidXRlczoge1xuXHRcdFx0XHRhdHRQb2ludDogXCJ2ZWM0XCIsXG5cdFx0XHR9LFxuXHRcdFx0bWFpbkNvZGU6IFtcblx0XHRcdFx0XCJnbF9Qb3NpdGlvbiA9IHVuaVByb2plY3Rpb25NYXRyaXggKiB1bmlNb2RlbFZpZXdNYXRyaXggKiBhdHRQb2ludDtcIixcblx0XHRcdF0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBmcmFnID0gbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaVRleHR1cmU6IFwic2FtcGxlcjJEXCIsXG5cdFx0XHR9LFxuXHRcdFx0b3V0cHV0czogeyBGcmFnQ29sb3I6IFwidmVjNFwiIH0sXG5cdFx0XHRtYWluQ29kZTogW1xuXHRcdFx0XHRcImZsb2F0IGEgPSAxLjA7XCIsXG5cdFx0XHRcdFwiRnJhZ0NvbG9yID0gdmVjNChcIixcblx0XHRcdFx0XCIgIC44ICogKGdsX0Zyb250RmFjaW5nID8gdmVjMygwLCAuNSwgMSkgOiB2ZWMzKDEsIDAsIDApKSxcIixcblx0XHRcdFx0XCIgIGFcIixcblx0XHRcdFx0XCIpO1wiLFxuXHRcdFx0XSxcblx0XHR9KS5jb2RlO1xuXHRcdGNvbnN0IHByb2dyYW0gPSBuZXcgVGdkUHJvZ3JhbSh0aGlzLmNvbnRleHQuZ2wsIHsgdmVydCwgZnJhZyB9KTtcblx0XHRyZXR1cm4gcHJvZ3JhbTtcblx0fVxufVxuIiwiaW1wb3J0IHtcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2REYXRhc2V0LFxuXHRUZ2RQYWludGVyLFxuXHRUZ2RQcm9ncmFtLFxuXHRUZ2RTaGFkZXJGcmFnbWVudCxcblx0VGdkU2hhZGVyVmVydGV4LFxuXHRUZ2RWZXJ0ZXhBcnJheSxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgeyBjdWJlTWlkUG9pbnRzLCB0cmlhbmdsZXNTdHJpbmdUb0VsZW1lbnRzIH0gZnJvbSBcIi4vZ2VvbWV0cnlcIjtcblxuZXhwb3J0IGNsYXNzIFBhaW50ZXJXaXJlZnJhbWUgZXh0ZW5kcyBUZ2RQYWludGVyIHtcblx0cHJpdmF0ZSByZWFkb25seSBkYXRhc2V0OiBUZ2REYXRhc2V0O1xuXHRwcml2YXRlIHJlYWRvbmx5IHByb2dyYW06IFRnZFByb2dyYW07XG5cdHByaXZhdGUgcmVhZG9ubHkgdmFvOiBUZ2RWZXJ0ZXhBcnJheTtcblx0cHJpdmF0ZSBlbGVtZW50c0NvdW50ID0gMDtcblxuXHRjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0XHRzdXBlcigpO1xuXHRcdHRoaXMuZGF0YXNldCA9IHRoaXMuY3JlYXRlRGF0YXNldCgpO1xuXHRcdHRoaXMucHJvZ3JhbSA9IHRoaXMuY3JlYXRlUHJvZ3JhbSgpO1xuXHRcdGNvbnN0IGVsZW1lbnRzID0gbmV3IFVpbnQ4QXJyYXkoKTtcblx0XHR0aGlzLnZhbyA9IG5ldyBUZ2RWZXJ0ZXhBcnJheShcblx0XHRcdGNvbnRleHQuZ2wsXG5cdFx0XHR0aGlzLnByb2dyYW0sXG5cdFx0XHRbdGhpcy5kYXRhc2V0XSxcblx0XHRcdGVsZW1lbnRzLFxuXHRcdCk7XG5cdH1cblxuXHRzZXQgdHJpYW5nbGVzKHZhbHVlOiBzdHJpbmcpIHtcblx0XHRjb25zdCBlbGVtZW50cyA9IHRyaWFuZ2xlc1N0cmluZ1RvRWxlbWVudHModmFsdWUpO1xuXHRcdGNvbnN0IHdpcmVmcmFtZTogbnVtYmVyW10gPSBbXTtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGVsZW1lbnRzLmxlbmd0aDsgaSArPSAzKSB7XG5cdFx0XHRjb25zdCBhID0gZWxlbWVudHNbaV07XG5cdFx0XHRjb25zdCBiID0gZWxlbWVudHNbaSArIDFdO1xuXHRcdFx0Y29uc3QgYyA9IGVsZW1lbnRzW2kgKyAyXTtcblx0XHRcdHdpcmVmcmFtZS5wdXNoKGEsIGIsIGMsIGEpO1xuXHRcdH1cblx0XHR0aGlzLnZhby51cGRhdGVFbGVtZW50cyh3aXJlZnJhbWUpO1xuXHRcdHRoaXMuZWxlbWVudHNDb3VudCA9IHdpcmVmcmFtZS5sZW5ndGg7XG5cdFx0dGhpcy5jb250ZXh0LnBhaW50KCk7XG5cdH1cblxuXHRkZWxldGUoKTogdm9pZCB7XG5cdFx0dGhpcy5wcm9ncmFtLmRlbGV0ZSgpO1xuXHRcdHRoaXMudmFvLmRlbGV0ZSgpO1xuXHR9XG5cblx0cGFpbnQoKTogdm9pZCB7XG5cdFx0Y29uc3QgeyBjb250ZXh0LCBwcm9ncmFtLCB2YW8sIGVsZW1lbnRzQ291bnQgfSA9IHRoaXM7XG5cdFx0Y29uc3QgeyBnbCwgY2FtZXJhIH0gPSBjb250ZXh0O1xuXHRcdHByb2dyYW0udXNlKCk7XG5cdFx0cHJvZ3JhbS51bmlmb3JtTWF0cml4NGZ2KFwidW5pTW9kZWxWaWV3TWF0cml4XCIsIGNhbWVyYS5tYXRyaXhNb2RlbFZpZXcpO1xuXHRcdHByb2dyYW0udW5pZm9ybU1hdHJpeDRmdihcInVuaVByb2plY3Rpb25NYXRyaXhcIiwgY2FtZXJhLm1hdHJpeFByb2plY3Rpb24pO1xuXHRcdHZhby5iaW5kKCk7XG5cdFx0Z2wuZHJhd0VsZW1lbnRzKGdsLkxJTkVTLCBlbGVtZW50c0NvdW50LCBnbC5VTlNJR05FRF9CWVRFLCAwKTtcblx0XHR2YW8udW5iaW5kKCk7XG5cdH1cblxuXHRwcml2YXRlIGNyZWF0ZURhdGFzZXQoKSB7XG5cdFx0Y29uc3QgZGF0YXNldCA9IG5ldyBUZ2REYXRhc2V0KHtcblx0XHRcdGF0dFBvaW50OiBcInZlYzNcIixcblx0XHR9KTtcblx0XHRkYXRhc2V0LnNldChcImF0dFBvaW50XCIsIGN1YmVNaWRQb2ludHMpO1xuXHRcdHJldHVybiBkYXRhc2V0O1xuXHR9XG5cblx0cHJpdmF0ZSBjcmVhdGVQcm9ncmFtKCk6IFRnZFByb2dyYW0ge1xuXHRcdGNvbnN0IHZlcnQgPSBuZXcgVGdkU2hhZGVyVmVydGV4KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaU1vZGVsVmlld01hdHJpeDogXCJtYXQ0XCIsXG5cdFx0XHRcdHVuaVByb2plY3Rpb25NYXRyaXg6IFwibWF0NFwiLFxuXHRcdFx0XHR1bmlMaWdodDogXCJmbG9hdFwiLFxuXHRcdFx0fSxcblx0XHRcdGF0dHJpYnV0ZXM6IHtcblx0XHRcdFx0YXR0UG9pbnQ6IFwidmVjNFwiLFxuXHRcdFx0fSxcblx0XHRcdG1haW5Db2RlOiBbXG5cdFx0XHRcdFwiZ2xfUG9zaXRpb24gPSB1bmlQcm9qZWN0aW9uTWF0cml4ICogXCIsXG5cdFx0XHRcdFwiICAodW5pTW9kZWxWaWV3TWF0cml4ICogYXR0UG9pbnQgKyB2ZWM0KDAsIDAsIDAuMDIsIDApKTtcIixcblx0XHRcdF0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBmcmFnID0gbmV3IFRnZFNoYWRlckZyYWdtZW50KHtcblx0XHRcdHVuaWZvcm1zOiB7XG5cdFx0XHRcdHVuaVRleHR1cmU6IFwic2FtcGxlcjJEXCIsXG5cdFx0XHR9LFxuXHRcdFx0b3V0cHV0czogeyBGcmFnQ29sb3I6IFwidmVjNFwiIH0sXG5cdFx0XHRtYWluQ29kZTogW1wiRnJhZ0NvbG9yID0gdmVjNCgwLDAsMCwxKTtcIl0sXG5cdFx0fSkuY29kZTtcblx0XHRjb25zdCBwcm9ncmFtID0gbmV3IFRnZFByb2dyYW0odGhpcy5jb250ZXh0LmdsLCB7IHZlcnQsIGZyYWcgfSk7XG5cdFx0cmV0dXJuIHByb2dyYW07XG5cdH1cbn1cbiIsImltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcbmltcG9ydCB7XG5cdEljb25BcnJvd0xlZnQsXG5cdEljb25BcnJvd1JpZ2h0LFxuXHRJY29uUmVzZXQsXG5cdHVzZUxvY2FsU3RvcmFnZVN0YXRlLFxuXHRWaWV3QnV0dG9uLFxuXHRWaWV3RmxvYXRpbmdCdXR0b24sXG5cdFZpZXdJbnB1dFRleHQsXG5cdFZpZXdQYW5lbCxcblx0Vmlld1NsaWRlcixcbn0gZnJvbSBcIkB0b2xva29iYW4vdWlcIjtcbmltcG9ydCB7XG5cdHRnZENhbGNDbGFtcCxcblx0dGdkRGF0YU1hcmNoaW5nQ3ViZXNDb25maWd1cmF0aW9ucyxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCB7IHVzZVZvbHVtZVRvTWVzaE1hbmFnZXIgfSBmcm9tIFwiLi9fL21hbmFnZXJcIjtcbmltcG9ydCB7IGVuc3VyZU51bWJlciB9IGZyb20gXCJAdG9sb2tvYmFuL3R5cGUtZ3VhcmRzXCI7XG5cbmltcG9ydCBzdHlsZXMgZnJvbSBcIi4vcGFnZS5tb2R1bGUuY3NzXCI7XG5pbXBvcnQgeyB0cmlhbmdsZXNTdHJpbmdUb0VsZW1lbnRzIH0gZnJvbSBcIi4vXy9nZW9tZXRyeVwiO1xuaW1wb3J0IHsgQ09ORklHVVJBVElPTlMgfSBmcm9tIFwiLi9fL2NvbmZpZ3VyYXRpb25zXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFBhZ2UoKSB7XG5cdGNvbnN0IFtjYXNlTnVtYmVyLCBzZXRDYXNlTnVtYmVyXSA9IHVzZUxvY2FsU3RvcmFnZVN0YXRlKFxuXHRcdDAsXG5cdFx0XCJ2b2x1bWUtdG8tbWVzaC9jYXNlTnVtYmVyXCIsXG5cdFx0KHZhbHVlKSA9PiB0Z2RDYWxjQ2xhbXAoTWF0aC5mbG9vcihlbnN1cmVOdW1iZXIodmFsdWUsIDApKSwgMCwgMjU1KSxcblx0KTtcblx0Y29uc3QgW3RyaWFuZ2xlcywgc2V0VHJpYW5nbGVzXSA9IFJlYWN0LnVzZVN0YXRlKFwiXCIpO1xuXHRjb25zdCBrZXkgPSBgdm9sdW1lLXRvLW1lc2gvdHJpYW5nbGVzLyR7Y2FzZU51bWJlcn1gO1xuXHRSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuXHRcdHNldFRyaWFuZ2xlcyhcblx0XHRcdGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oa2V5KSA/PyBDT05GSUdVUkFUSU9OU1tjYXNlTnVtYmVyXSxcblx0XHQpO1xuXHRcdG1hbmFnZXIuY2FzZU51bWJlciA9IGNhc2VOdW1iZXI7XG5cdH0sIFtjYXNlTnVtYmVyXSk7XG5cdFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG5cdFx0Z2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShrZXksIHRyaWFuZ2xlcy50cmltKCkudG9VcHBlckNhc2UoKSk7XG5cdFx0bWFuYWdlci50cmlhbmdsZXMgPSB0cmlhbmdsZXM7XG5cdH0sIFt0cmlhbmdsZXNdKTtcblx0Y29uc3QgaGFuZGxlTGVmdCA9ICgpID0+IHtcblx0XHRzZXRDYXNlTnVtYmVyKChjYXNlTnVtYmVyICsgMjU1KSAmIDB4ZmYpO1xuXHR9O1xuXHRjb25zdCBoYW5kbGVSaWdodCA9ICgpID0+IHtcblx0XHRzZXRDYXNlTnVtYmVyKChjYXNlTnVtYmVyICsgMSkgJiAweGZmKTtcblx0fTtcblx0Y29uc3QgbWFuYWdlciA9IHVzZVZvbHVtZVRvTWVzaE1hbmFnZXIoKTtcblx0cmV0dXJuIChcblx0XHQ8ZGl2PlxuXHRcdFx0PGgxPk1hcmNoaW5nIGN1YmVzPC9oMT5cblx0XHRcdDxwPlxuXHRcdFx0XHQ8YSBocmVmPVwiaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvTWFyY2hpbmdfY3ViZXNcIj5cblx0XHRcdFx0XHRNYXJjaGluZyBjdWJlc1xuXHRcdFx0XHQ8L2E+e1wiIFwifVxuXHRcdFx0XHRpcyBhIHRlY2huaXF1ZSB0byBnZW5lcmF0ZSBtZXNoZXMgZnJvbSBhIHZvbHVtZS5cblx0XHRcdFx0PGJyIC8+QSB2b2x1bWUgaXMgYSBmdW5jdGlvbiB0aGF0IHRlbGxzIHlvdSwgZm9yIGVhY2ggcG9pbnQgaW4gYSBib3gsIGl0XG5cdFx0XHRcdHlvdSBhcmUgaW5zaWRlIG9yIG91dHNpZGUgYW4gb2JqZWN0LlxuXHRcdFx0PC9wPlxuXHRcdFx0PHA+XG5cdFx0XHRcdEEgdm94ZWwgaXMgYSB1bml0IGN1YmUuIEVhY2ggY29ybmVyIG9mIGEgdm94ZWwgaXMgZWl0aGVyIGluc2lkZSB0aGVcblx0XHRcdFx0dm9sdW1lICg8Yj5yZWQ8L2I+KSBvciBvdXRzaWRlICg8Yj5ibHVlPC9iPikuIFdpdGggdHJpYW5nbGVzLCB0b3VjaGluZ1xuXHRcdFx0XHR0aGUgZWRnZXMgb2YgdGhlIHZveGVsLCB3ZSBuZWVkIHRvIHNlcGFyYXRlIHRoZSBzcGFjZSBiZXR3ZWVuIHJlZCBhbmRcblx0XHRcdFx0Ymx1ZSBjb3JuZXJzLlxuXHRcdFx0PC9wPlxuXHRcdFx0PHA+QSB2b3hlbCBoYXMgOCBjb3JuZXJzLCBzbyB3ZSBoYXZlIDI1NiBjb25maWd1cmF0aW9ucy48L3A+XG5cdFx0XHQ8Vmlld1xuXHRcdFx0XHRvblJlYWR5PXsoY29udGV4dCkgPT4ge1xuXHRcdFx0XHRcdG1hbmFnZXIuY29udGV4dCA9IGNvbnRleHQ7XG5cdFx0XHRcdH19XG5cdFx0XHQvPlxuXHRcdFx0PFZpZXdTbGlkZXJcblx0XHRcdFx0Y2xhc3NOYW1lPXtzdHlsZXMuZmxleDF9XG5cdFx0XHRcdHdpZGVcblx0XHRcdFx0dGV4dD17YCR7Y2FzZU51bWJlcn1gfVxuXHRcdFx0XHR2YWx1ZT17Y2FzZU51bWJlcn1cblx0XHRcdFx0b25DaGFuZ2U9e3NldENhc2VOdW1iZXJ9XG5cdFx0XHRcdG1pbj17MH1cblx0XHRcdFx0bWF4PXsyNTV9XG5cdFx0XHRcdHN0ZXA9ezF9XG5cdFx0XHQ+PC9WaWV3U2xpZGVyPlxuXHRcdFx0PGJyIC8+XG5cdFx0XHQ8Vmlld1BhbmVsXG5cdFx0XHRcdGRpc3BsYXk9XCJmbGV4XCJcblx0XHRcdFx0anVzdGlmeUNvbnRlbnQ9XCJzcGFjZS1iZXR3ZWVuXCJcblx0XHRcdFx0YWxpZ25JdGVtcz1cImNlbnRlclwiXG5cdFx0XHQ+XG5cdFx0XHRcdDxWaWV3UGFuZWwgZGlzcGxheT1cImZsZXhcIiBhbGlnbkl0ZW1zPVwiY2VudGVyXCIgZnVsbHdpZHRoIGdhcD1cIk1cIj5cblx0XHRcdFx0XHQ8Vmlld0lucHV0VGV4dFxuXHRcdFx0XHRcdFx0bGFiZWw9XCJUcmlhbmdsZXMgKGZyb20gbWlkIHBvaW50cyBBQkNERUZHSElKS0wpXCJcblx0XHRcdFx0XHRcdHZhbHVlPXt0cmlhbmdsZXN9XG5cdFx0XHRcdFx0XHRvbkNoYW5nZT17c2V0VHJpYW5nbGVzfVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0PFZpZXdGbG9hdGluZ0J1dHRvbiBpY29uPXtJY29uQXJyb3dMZWZ0fSBvbkNsaWNrPXtoYW5kbGVMZWZ0fSAvPlxuXHRcdFx0XHRcdDxWaWV3RmxvYXRpbmdCdXR0b24gaWNvbj17SWNvbkFycm93UmlnaHR9IG9uQ2xpY2s9e2hhbmRsZVJpZ2h0fSAvPlxuXHRcdFx0XHQ8L1ZpZXdQYW5lbD5cblx0XHRcdFx0PFZpZXdCdXR0b24gb25DbGljaz17aGFuZGxlUmVzZXR9IGljb249e0ljb25SZXNldH0+XG5cdFx0XHRcdFx0UmVzZXRcblx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0PC9WaWV3UGFuZWw+XG5cdFx0XHQ8YnIgLz5cblx0XHRcdDxiciAvPlxuXHRcdFx0PGRldGFpbHM+XG5cdFx0XHRcdDxzdW1tYXJ5Pkxpc3Qgb2YgdHJpYW5nbGVzIHBlciBjb25maWd1cmF0aW9uPC9zdW1tYXJ5PlxuXHRcdFx0XHQ8cHJlPntnZXRUcmlhbmdsZXMoKX08L3ByZT5cblx0XHRcdDwvZGV0YWlscz5cblx0XHQ8L2Rpdj5cblx0KTtcbn1cblxuZnVuY3Rpb24gaGFuZGxlUmVzZXQoKSB7XG5cdGNvbnN0IGNvbmZpZ3VyYXRpb25zID0gdGdkRGF0YU1hcmNoaW5nQ3ViZXNDb25maWd1cmF0aW9ucygpO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IGNvbmZpZ3VyYXRpb25zLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgY29uZmlnID0gY29uZmlndXJhdGlvbnNbaV07XG5cdFx0Y29uc3QgY29kZSA9IGNvbmZpZy5tYXAoKGkpID0+IFwiQUJDREVGR0hJSktMXCIuY2hhckF0KGkpKS5qb2luKFwiXCIpO1xuXHRcdGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oYHZvbHVtZS10by1tZXNoL3RyaWFuZ2xlcy8ke2l9YCwgY29kZSk7XG5cdH1cblx0bG9jYXRpb24ucmVsb2FkKCk7XG59XG5cbmZ1bmN0aW9uIGdldFRyaWFuZ2xlcygpIHtcblx0Y29uc3QgbGluZXM6IHN0cmluZ1tdID0gW107XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgMjU2OyBpKyspIHtcblx0XHRjb25zdCB0ZXh0ID1cblx0XHRcdGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oYHZvbHVtZS10by1tZXNoL3RyaWFuZ2xlcy8ke2l9YCkgPz8gXCI/XCI7XG5cdFx0aWYgKHRleHQgPT09IFwiP1wiKSBsaW5lcy5wdXNoKFwiWyAvKiBOL0EgLyogXSxcIik7XG5cdFx0ZWxzZSB7XG5cdFx0XHRjb25zdCBlbGVtZW50cyA9IHRyaWFuZ2xlc1N0cmluZ1RvRWxlbWVudHModGV4dCk7XG5cdFx0XHRsaW5lcy5wdXNoKGAke0pTT04uc3RyaW5naWZ5KGVsZW1lbnRzKX0sYCk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBsaW5lcy5qb2luKFwiXFxuXCIpO1xufVxuIl0sIm5hbWVzIjpbInRnZERhdGFNYXJjaGluZ0N1YmVzQ29uZmlndXJhdGlvbnMiLCJDT05GSUdVUkFUSU9OUyIsImFyciIsImkiLCJUZ2REYXRhc2V0IiwiVGdkUGFpbnRlciIsIlRnZFByb2dyYW0iLCJUZ2RTaGFkZXJGcmFnbWVudCIsIlRnZFNoYWRlclZlcnRleCIsIlRnZFRleHR1cmUyRCIsIlRnZFZlcnRleEFycmF5IiwidGdkQ2FudmFzQ3JlYXRlUGFsZXR0ZSIsImNhc2VOdW1iZXJUb0NvbG9ycyIsImN1YmVWZXJ0aWNlcyIsIlBhaW50ZXJDb3JuZXJzIiwiY29udGV4dCIsInZhbHVlIiwiY29sb3JzIiwiRmxvYXQzMkFycmF5IiwiX2RlbGV0ZSIsInBhaW50IiwiX3RoaXMiLCJwcm9ncmFtIiwidmFvIiwidGV4dHVyZSIsImdsIiwiY2FtZXJhIiwiY3JlYXRlRGF0YXNldCIsImRhdGFzZXQiLCJjcmVhdGVQcm9ncmFtIiwidmVydCIsImZyYWciLCJjcmVhdGVUZXh0dXJlIiwiY3ViZUVkZ2VzIiwiVWludDhBcnJheSIsIlAiLCJOIiwibWlkUG9pbnRzIiwiYSIsImIiLCJ4IiwieSIsInoiLCJjdWJlTWlkUG9pbnRzIiwidHJpYW5nbGVzU3RyaW5nVG9FbGVtZW50cyIsImVsZW1lbnRzIiwiX2l0ZXJhdG9yRXJyb3IiLCJDIiwibWFzayIsIlRnZENhbWVyYVBlcnNwZWN0aXZlIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlclN0YXRlIiwidGdkQ2FsY0RlZ1RvUmFkIiwid2ViZ2xQcmVzZXRCbGVuZCIsIndlYmdsUHJlc2V0Q3VsbCIsIndlYmdsUHJlc2V0RGVwdGgiLCJSZWFjdCIsIlBhaW50ZXJNaWRQb2ludHMiLCJQYWludGVyQ3ViZSIsIlBhaW50ZXJUcmlhbmdsZXMiLCJQYWludGVyV2lyZWZyYW1lIiwiVm9sdW1lVG9NZXNoTWFuYWdlciIsIl9pbnN0YW5jZW9mIiwiY2xlYXIiLCJzdGF0ZSIsIndpcmVmcmFtZSIsImNvcm5lcnMiLCJ0cmlhbmdsZXMiLCJfdGhpc19jb3JuZXJzUGFpbnRlciIsInRyaWFuZ2xlc1BhaW50ZXIiLCJ3aXJlZnJhbWVQYWludGVyIiwidXNlVm9sdW1lVG9NZXNoTWFuYWdlciIsInJlZiIsInRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQiLCJ2aXNpYmxlcyIsImxldHRlcnMiLCJjb3VudCIsInNpemUiLCJ3aWR0aCIsImhlaWdodCIsIl90Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwiY3R4IiwiY2FudmFzIiwibGV0dGVyIiwiZWxlbWVudHNDb3VudCIsImMiLCJWaWV3IiwiSWNvbkFycm93TGVmdCIsIkljb25BcnJvd1JpZ2h0IiwiSWNvblJlc2V0IiwidXNlTG9jYWxTdG9yYWdlU3RhdGUiLCJWaWV3QnV0dG9uIiwiVmlld0Zsb2F0aW5nQnV0dG9uIiwiVmlld0lucHV0VGV4dCIsIlZpZXdQYW5lbCIsIlZpZXdTbGlkZXIiLCJ0Z2RDYWxjQ2xhbXAiLCJlbnN1cmVOdW1iZXIiLCJzdHlsZXMiLCJQYWdlIiwiX3VzZUxvY2FsU3RvcmFnZVN0YXRlIiwiTWF0aCIsImNhc2VOdW1iZXIiLCJzZXRDYXNlTnVtYmVyIiwiX1JlYWN0X3VzZVN0YXRlIiwic2V0VHJpYW5nbGVzIiwia2V5IiwiX2dsb2JhbFRoaXNfbG9jYWxTdG9yYWdlX2dldEl0ZW0iLCJtYW5hZ2VyIiwiZ2xvYmFsVGhpcyIsImhhbmRsZUxlZnQiLCJoYW5kbGVSaWdodCIsIm9uUmVhZHkiLCJoYW5kbGVSZXNldCIsImdldFRyaWFuZ2xlcyIsImNvbmZpZ3VyYXRpb25zIiwiY29uZmlnIiwiY29kZSIsImxvY2F0aW9uIiwibGluZXMiLCJ0ZXh0IiwiSlNPTiJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyx3RUFBd0UsRTs7Ozs7Ozs7O0FDRHBCO0FBRXBFOztDQUVDLEdBQ00sSUFBTUMsaUJBQ1pELHNFQUFrQ0EsR0FBRyxHQUFHLENBQUMsU0FBQ0U7V0FDekNBLElBQUksR0FBRyxDQUFDLFNBQUNDO2VBQU0sZUFBZSxNQUFNLENBQUNBO09BQUksSUFBSSxDQUFDO0dBQzdDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRXFCO0FBQ3NDO0FBRXZELElBQU1XLCtCQUFOOztjQUFNQTthQUFBQSxlQU9pQkMsT0FBbUI7Z0NBUHBDRDs7Z0JBUVgsa0JBUldBLDZEQUNaLHdCQUFpQixXQUFqQixTQUNBLHdCQUFpQixXQUFqQixTQUNBLHdCQUFpQixXQUFqQixTQUNBLHdCQUFpQixPQUFqQixTQUNBLHdCQUFRLGVBQVIsZUFFNkJDLFVBQUFBLGVBRnJCLGNBQWMsQ0FBQztRQUl0QixNQUFLLE9BQU8sR0FBRyxNQUFLLGFBQWE7UUFDakMsTUFBSyxPQUFPLEdBQUcsTUFBSyxhQUFhO1FBQ2pDLE1BQUssR0FBRyxHQUFHLElBQUlMLDhDQUFjQSxDQUFDSyxRQUFRLEVBQUUsRUFBRSxNQUFLLE9BQU8sRUFBRTtZQUFDLE1BQUssT0FBTztTQUFDO1FBQ3RFLE1BQUssT0FBTyxHQUFHLE1BQUssYUFBYTtRQUNqQyxNQUFLLFVBQVUsR0FBRzs7O2tCQWJQRDs7WUFnQlI7aUJBQUo7Z0JBQ0MsT0FBTyxJQUFJLENBQUMsV0FBVztZQUN4QjtpQkFDQSxhQUFlRSxLQUFhO2dCQUMzQixJQUFJQSxVQUFVLElBQUksQ0FBQyxXQUFXLEVBQUU7Z0JBRWhDLElBQUksQ0FBQyxXQUFXLEdBQUdBO2dCQUNuQixJQUFNQyxTQUFTTCxpREFBa0JBLENBQUNJO2dCQUNsQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxZQUFZLElBQUlFLGFBQWFEO2dCQUM5QyxJQUFJLENBQUMsR0FBRyxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsT0FBTztnQkFDbkMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxLQUFLO1lBQ25COzs7WUFFQUUsS0FBQUE7bUJBQUFBLFNBQUFBO2dCQUNDLElBQUksQ0FBQyxPQUFPLENBQUMsTUFBTTtnQkFDbkIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNO2dCQUNuQixJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU07WUFDaEI7OztZQUVBQyxLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBMkNDLFFBQUFBLElBQUksRUFBdkNOLFVBQW1DTSxNQUFuQ04sU0FBU08sVUFBMEJELE1BQTFCQyxTQUFTQyxNQUFpQkYsTUFBakJFLEtBQUtDLFVBQVlILE1BQVpHO2dCQUMvQixJQUFRQyxLQUFlVixRQUFmVSxJQUFJQyxTQUFXWCxRQUFYVztnQkFDWkosUUFBUSxHQUFHO2dCQUNYRSxRQUFRLFFBQVEsQ0FBQyxHQUFHRixTQUFTO2dCQUM3QkEsUUFBUSxTQUFTLENBQUMsK0JBQStCUCxRQUFRLE1BQU0sR0FBRztnQkFDbEVPLFFBQVEsZ0JBQWdCLENBQUMsc0JBQXNCSSxPQUFPLGVBQWU7Z0JBQ3JFSixRQUFRLGdCQUFnQixDQUFDLHVCQUF1QkksT0FBTyxnQkFBZ0I7Z0JBQ3ZFSCxJQUFJLElBQUk7Z0JBQ1JFLEdBQUcsVUFBVSxDQUFDQSxHQUFHLE1BQU0sRUFBRSxHQUFHO2dCQUM1QkYsSUFBSSxNQUFNO1lBQ1g7OztZQUVRSSxLQUFBQTttQkFBUixTQUFRQTtnQkFDUCxJQUFNQyxVQUFVLElBQUl4QiwwQ0FBVUEsQ0FBQztvQkFDOUIsVUFBVTtvQkFDVixVQUFVO2dCQUNYO2dCQUNBd0IsUUFBUSxHQUFHLENBQUMsWUFBWWYsdUNBQVlBO2dCQUNwQ2UsUUFBUSxHQUFHLENBQUMsWUFBWSxJQUFJVixhQUFhTCw4Q0FBbUI7Z0JBQzVELE9BQU9lO1lBQ1I7OztZQUVRQyxLQUFBQTttQkFBUixTQUFRQTtnQkFDUCxJQUFNQyxPQUFPLElBQUl0QiwrQ0FBZUEsQ0FBQztvQkFDaEMsVUFBVTt3QkFDVCxvQkFBb0I7d0JBQ3BCLHFCQUFxQjt3QkFDckIsNkJBQTZCO29CQUM5QjtvQkFDQSxZQUFZO3dCQUNYLFVBQVU7d0JBQ1YsVUFBVTtvQkFDWDtvQkFDQSxTQUFTO3dCQUFFLFVBQVU7b0JBQVE7b0JBQzdCLFVBQVU7d0JBQ1Q7d0JBQ0E7d0JBQ0E7cUJBQ0E7Z0JBQ0YsR0FBRyxJQUFJO2dCQUNQLElBQU11QixPQUFPLElBQUl4QixpREFBaUJBLENBQUM7b0JBQ2xDLFVBQVU7d0JBQ1QsWUFBWTtvQkFDYjtvQkFDQSxTQUFTO3dCQUFFLFVBQVU7b0JBQVE7b0JBQzdCLFNBQVM7d0JBQUUsV0FBVztvQkFBTztvQkFDN0IsVUFBVTt3QkFDVDt3QkFDQTt3QkFDQTt3QkFDQTt3QkFDQTtxQkFDQTtnQkFDRixHQUFHLElBQUk7Z0JBQ1AsSUFBTWUsVUFBVSxJQUFJaEIsMENBQVVBLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLEVBQUU7b0JBQUV3QixNQUFBQTtvQkFBTUMsTUFBQUE7Z0JBQUs7Z0JBQzdELE9BQU9UO1lBQ1I7OztZQUVBVSxLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBTVIsVUFBVSxJQUFJZiw0Q0FBWUEsQ0FBQyxJQUFJLENBQUMsT0FBTztnQkFDN0NlLFFBQVEsU0FBUyxDQUFDO29CQUNqQixXQUFXO29CQUNYLFdBQVc7b0JBQ1gsT0FBTztvQkFDUCxPQUFPO2dCQUNSO2dCQUNBQSxRQUFRLFVBQVUsQ0FBQ2IsMERBQXNCQSxDQUFDO29CQUFDO29CQUFRO2lCQUFPO2dCQUMxRCxPQUFPYTtZQUNSOzs7V0F4R1lWO0VBQXVCVCwwQ0FBVUEsRUF5RzdDOzs7Ozs7Ozs7Ozs7O0FDdEhELGtCQUFrQjtBQUNYLElBQU00QixZQUFZLElBQUlDLFdBQVc7SUFDdkM7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0lBQUc7SUFBRztJQUFHO0NBQ3JFLEVBQUU7QUFFSCxJQUFNQyxJQUFJLENBQUM7QUFDWCxJQUFNQyxJQUFJLENBQUM7QUFFWCxrQkFBa0I7QUFDWCxJQUFNdkIsZUFBZSxJQUFJSyxhQUFhO0lBQzVDa0I7SUFDQUE7SUFDQUE7SUFDQUE7SUFDQUE7SUFDQUQ7SUFDQUM7SUFDQUQ7SUFDQUM7SUFDQUE7SUFDQUQ7SUFDQUE7SUFDQUE7SUFDQUM7SUFDQUE7SUFDQUQ7SUFDQUM7SUFDQUQ7SUFDQUE7SUFDQUE7SUFDQUM7SUFDQUQ7SUFDQUE7SUFDQUE7Q0FDQSxFQUFFO0FBRUgsSUFBTUUsWUFBc0IsRUFBRTtBQUM5QixJQUFLLElBQUlsQyxJQUFJLEdBQUdBLElBQUk4QixVQUFVLE1BQU0sRUFBRTlCLEtBQUssRUFBRztJQUM3QyxJQUFNbUMsSUFBSSxJQUFJTCxTQUFTLENBQUM5QixFQUFFO0lBQzFCLElBQU1vQyxJQUFJLElBQUlOLFNBQVMsQ0FBQzlCLElBQUksRUFBRTtJQUM5QixJQUFNcUMsSUFBSSxNQUFPM0IsQ0FBQUEsWUFBWSxDQUFDeUIsSUFBSSxFQUFFLEdBQUd6QixZQUFZLENBQUMwQixJQUFJLEVBQUM7SUFDekQsSUFBTUUsSUFBSSxNQUFPNUIsQ0FBQUEsWUFBWSxDQUFDeUIsSUFBSSxFQUFFLEdBQUd6QixZQUFZLENBQUMwQixJQUFJLEVBQUM7SUFDekQsSUFBTUcsSUFBSSxNQUFPN0IsQ0FBQUEsWUFBWSxDQUFDeUIsSUFBSSxFQUFFLEdBQUd6QixZQUFZLENBQUMwQixJQUFJLEVBQUM7SUFDekRGLFVBQVUsSUFBSSxDQUFDRyxHQUFHQyxHQUFHQztBQUN0QjtBQUVPLElBQU1DLGdCQUFnQixJQUFJekIsYUFBYW1CLFdBQVc7QUFFbEQsU0FBU08sMEJBQTBCNUIsS0FBYTtJQUN0RCxJQUFNNkIsV0FBcUIsRUFBRTtRQUN4QkMsa0NBQUFBLDJCQUFBQTs7UUFBTCxRQUFLQSxZQUFXOUIsTUFBTSxJQUFJLEdBQUcsV0FBVyx1QkFBbkM4QixTQUFBQSw2QkFBQUEsUUFBQUEseUJBQUFBLGlDQUF1QztZQUF2Q0EsSUFBTUMsSUFBTkQ7WUFDSixJQUFJQyxJQUFJLE9BQU9BLElBQUksS0FBSztZQUV4QkYsU0FBUyxJQUFJLENBQUNFLEVBQUUsVUFBVSxDQUFDLEtBQUssSUFBSSxVQUFVLENBQUM7UUFDaEQ7O1FBSktEO1FBQUFBOzs7aUJBQUFBLDZCQUFBQTtnQkFBQUE7OztnQkFBQUE7c0JBQUFBOzs7O0lBS0wsT0FBT0Q7QUFDUjtBQUVBOzs7OztDQUtDLEdBQ00sU0FBU2pDLG1CQUFtQkksS0FBYTtJQUMvQyxJQUFNQyxTQUFtQixFQUFFO0lBQzNCLElBQUssSUFBSWQsSUFBSSxHQUFHQSxJQUFJLEdBQUdBLElBQUs7UUFDM0IsSUFBTTZDLE9BQU8sS0FBSzdDO1FBQ2xCYyxPQUFPLElBQUksQ0FBQ0QsUUFBUWdDLE9BQU8sSUFBSTtJQUNoQztJQUNBLE9BQU8vQjtBQUNSOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUM1RHdCO0FBRUU7QUFDaUI7QUFDSztBQUNIO0FBQ0U7QUFDQTtBQUUvQyxJQUFNNkMsb0NBQU47O2FBQU1BO2dDQUFBQTtRQUNMLHVCQUFRLFlBQThCO1FBQ3RDLHVCQUFRLG9CQUE0QztRQUNwRCx1QkFBUSxrQkFBd0M7UUFDaEQsdUJBQVEsb0JBQTRDO1FBQ3BELHVCQUFRLG9CQUE0Qzs7a0JBTC9DQTs7WUFPRDtpQkFBSixhQUFZL0MsT0FBbUI7Z0JBQzlCLElBQVFXLFNBQVdYLFFBQVhXO2dCQUNSLElBQVVxQyxZQUFOckMsUUFBa0J1QixvREFBb0JBLEdBQUU7b0JBQzNDdkIsT0FBTyxJQUFJLEdBQUcyQixtREFBZUEsQ0FBQztvQkFDOUIzQixPQUFPLE9BQU8sQ0FBQyxRQUFRLEdBQUc7Z0JBQzNCO2dCQUNBLElBQUl3Qix3REFBd0JBLENBQUNuQyxTQUFTO29CQUNyQyxjQUFjO2dCQUNmO2dCQUNBLElBQUksSUFBSSxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLE1BQU07Z0JBQ3ZDLElBQUksQ0FBQyxRQUFRLEdBQUdBO2dCQUNoQixJQUFNaUQsUUFBUSxJQUFJYiwrQ0FBZUEsQ0FBQ3BDLFNBQVM7b0JBQzFDLE9BQU87d0JBQUM7d0JBQUc7d0JBQUc7d0JBQUc7cUJBQUU7b0JBQ25CLE9BQU87Z0JBQ1I7Z0JBQ0EsSUFBTWtELFFBQVEsSUFBSWIsK0NBQWVBLENBQUNyQyxTQUFTO29CQUMxQyxPQUFPeUMscURBQXFCO29CQUM1QixNQUFNRCxtREFBbUI7Z0JBQzFCO2dCQUNBLElBQU1XLFlBQVksSUFBSUwsNENBQWdCQSxDQUFDOUM7Z0JBQ3ZDLElBQUksQ0FBQyxnQkFBZ0IsR0FBR21EO2dCQUN4QixJQUFNN0IsWUFBWSxJQUFJcUIsNkNBQWdCQSxDQUFDM0M7Z0JBQ3ZDLElBQUksQ0FBQyxnQkFBZ0IsR0FBR3NCO2dCQUN4QixJQUFNOEIsVUFBVSxJQUFJckQsd0NBQWNBLENBQUNDO2dCQUNuQyxJQUFJLENBQUMsY0FBYyxHQUFHb0Q7Z0JBQ3RCLElBQU1DLFlBQVksSUFBSVIsNENBQWdCQSxDQUFDN0M7Z0JBQ3ZDLElBQUksQ0FBQyxnQkFBZ0IsR0FBR3FEO2dCQUN4QkgsTUFBTSxHQUFHLENBQ1IsNkNBQTZDO2dCQUM3QyxJQUFJTiwwQ0FBV0EsQ0FBQzVDLFVBQ2hCbUQsV0FDQSxJQUFJZCwrQ0FBZUEsQ0FBQ3JDLFNBQVM7b0JBQzVCLE9BQU91QyxtRUFBbUM7b0JBQzFDLFVBQVU7d0JBQUNqQjt3QkFBVzhCO3dCQUFTQztxQkFBVTtnQkFDMUM7Z0JBRURyRCxRQUFRLEdBQUcsQ0FBQ2lELE9BQU9DO2dCQUNuQmxELFFBQVEsS0FBSztZQUNkOzs7WUFLSTtpQkFLSjs7b0JBQ1FzRDtnQkFBUCxnQkFBT0EsdUJBQUFBLElBQUksQ0FBQyxjQUFjLGNBQW5CQSwyQ0FBQUEscUJBQXFCLFVBQVUsdUNBQUk7WUFDM0M7aUJBVkE7O0VBRUMsR0FDRCxhQUFlckQsS0FBYTtnQkFDM0IsSUFBaUVLLFFBQUFBLElBQUksRUFBN0M4QyxVQUF5QzlDLE1BQXpELGdCQUEyQ2dCLFlBQWNoQixNQUFoQztnQkFDakMsSUFBSThDLFNBQVNBLFFBQVEsVUFBVSxHQUFHbkQ7Z0JBQ2xDLElBQUlxQixXQUFXQSxVQUFVLFVBQVUsR0FBR3JCO1lBQ3ZDOzs7WUFLSTtpQkFBSixhQUFjQSxLQUFhO2dCQUMxQixJQUErQ0ssUUFBQUEsSUFBSSxFQUEzQ2lELG1CQUF1Q2pELE1BQXZDaUQsa0JBQWtCQyxtQkFBcUJsRCxNQUFyQmtEO2dCQUMxQixJQUFJRCxrQkFBa0JBLGlCQUFpQixTQUFTLEdBQUd0RDtnQkFDbkQsSUFBSXVELGtCQUFrQkEsaUJBQWlCLFNBQVMsR0FBR3ZEO1lBQ3BEOzs7V0EvREs4Qzs7QUFrRUMsU0FBU1U7SUFDZixJQUFNQyxNQUFNaEIsdUNBQVksQ0FBNkI7SUFDckQsSUFBSSxDQUFDZ0IsSUFBSSxPQUFPLEVBQUVBLElBQUksT0FBTyxHQUFHLElBQUlYO0lBQ3BDLE9BQU9XLElBQUksT0FBTztBQUNuQjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2hGd0I7QUFDa0Q7QUFFbkUsSUFBTWYsaUNBQU47O2NBQU1BO2FBQUFBLGlCQU9pQjNDLE9BQW1CO2dDQVBwQzJDOztnQkFRWCxrQkFSV0EsK0RBQ1osd0JBQWlCLFdBQWpCLFNBQ0Esd0JBQWlCLFdBQWpCLFNBQ0Esd0JBQWlCLFdBQWpCLFNBQ0Esd0JBQWlCLE9BQWpCLFNBQ0Esd0JBQVEsZUFBUixlQUU2QjNDLFVBQUFBLGVBRnJCLGNBQWM7UUFJckIsTUFBSyxPQUFPLEdBQUcsTUFBSyxhQUFhO1FBQ2pDLE1BQUssT0FBTyxHQUFHLE1BQUssYUFBYTtRQUNqQyxNQUFLLEdBQUcsR0FBRyxJQUFJTCw4Q0FBY0EsQ0FBQ0ssUUFBUSxFQUFFLEVBQUUsTUFBSyxPQUFPLEVBQUU7WUFBQyxNQUFLLE9BQU87U0FBQztRQUN0RSxNQUFLLE9BQU8sR0FBRyxNQUFLLGFBQWE7OztrQkFadEIyQzs7WUFlUjtpQkFBSjtnQkFDQyxPQUFPLElBQUksQ0FBQyxXQUFXO1lBQ3hCO2lCQUNBLGFBQWUxQyxLQUFhO2dCQUMzQixJQUFJQSxVQUFVLElBQUksQ0FBQyxXQUFXLEVBQUU7Z0JBRWhDLElBQUksQ0FBQyxXQUFXLEdBQUdBO2dCQUNuQixJQUFNbUQsVUFBVXZELGlEQUFrQkEsQ0FBQ0k7Z0JBQ25DLElBQU0yRCxXQUFxQixFQUFFO2dCQUM3QixJQUFLLElBQUl4RSxJQUFJLEdBQUdBLElBQUksSUFBSUEsSUFBSztvQkFDNUIsSUFBTW1DLElBQUk2QixPQUFPLENBQUNsQyxvQ0FBUyxDQUFDOUIsSUFBSSxFQUFFLENBQUM7b0JBQ25DLElBQU1vQyxJQUFJNEIsT0FBTyxDQUFDbEMsb0NBQVMsQ0FBQzlCLElBQUksSUFBSSxFQUFFLENBQUM7b0JBQ3ZDd0UsU0FBUyxJQUFJLENBQUNyQyxNQUFNQyxJQUFJLElBQUk7Z0JBQzdCO2dCQUNBLElBQUksQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLGNBQWMsSUFBSXJCLGFBQWF5RDtnQkFDaEQsSUFBSSxDQUFDLEdBQUcsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLE9BQU87Z0JBQ25DLElBQUksQ0FBQyxPQUFPLENBQUMsS0FBSztZQUNuQjs7O1lBRUF4RCxLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNO2dCQUNuQixJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU07Z0JBQ25CLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTTtZQUNoQjs7O1lBRUFDLEtBQUFBO21CQUFBQSxTQUFBQTtnQkFDQyxJQUEyQ0MsUUFBQUEsSUFBSSxFQUF2Q04sVUFBbUNNLE1BQW5DTixTQUFTTyxVQUEwQkQsTUFBMUJDLFNBQVNDLE1BQWlCRixNQUFqQkUsS0FBS0MsVUFBWUgsTUFBWkc7Z0JBQy9CLElBQVFDLEtBQWVWLFFBQWZVLElBQUlDLFNBQVdYLFFBQVhXO2dCQUNaSixRQUFRLEdBQUc7Z0JBQ1hFLFFBQVEsUUFBUSxDQUFDLEdBQUdGLFNBQVM7Z0JBQzdCQSxRQUFRLFNBQVMsQ0FBQywrQkFBK0JQLFFBQVEsTUFBTSxHQUFHO2dCQUNsRU8sUUFBUSxnQkFBZ0IsQ0FBQyxzQkFBc0JJLE9BQU8sZUFBZTtnQkFDckVKLFFBQVEsZ0JBQWdCLENBQUMsdUJBQXVCSSxPQUFPLGdCQUFnQjtnQkFDdkVILElBQUksSUFBSTtnQkFDUkUsR0FBRyxVQUFVLENBQUNBLEdBQUcsTUFBTSxFQUFFLEdBQUc7Z0JBQzVCRixJQUFJLE1BQU07WUFDWDs7O1lBRVFJLEtBQUFBO21CQUFSLFNBQVFBO2dCQUNQLElBQU1DLFVBQVUsSUFBSXhCLDBDQUFVQSxDQUFDO29CQUM5QixVQUFVO29CQUNWLFlBQVk7Z0JBQ2I7Z0JBQ0F3QixRQUFRLEdBQUcsQ0FBQyxZQUFZZSx3Q0FBYUE7Z0JBQ3JDLE9BQU9mO1lBQ1I7OztZQUVRQyxLQUFBQTttQkFBUixTQUFRQTtnQkFDUCxJQUFNQyxPQUFPLElBQUl0QiwrQ0FBZUEsQ0FBQztvQkFDaEMsVUFBVTt3QkFDVCxvQkFBb0I7d0JBQ3BCLHFCQUFxQjt3QkFDckIsNkJBQTZCO29CQUM5QjtvQkFDQSxZQUFZO3dCQUNYLFVBQVU7d0JBQ1YsWUFBWTtvQkFDYjtvQkFDQSxTQUFTO3dCQUFFLE1BQU07b0JBQVE7b0JBQ3pCLFVBQVU7d0JBQ1Q7d0JBQ0E7d0JBQ0E7d0JBQ0E7cUJBQ0E7Z0JBQ0YsR0FBRyxJQUFJO2dCQUNQLElBQU11QixPQUFPLElBQUl4QixpREFBaUJBLENBQUM7b0JBQ2xDLFVBQVU7d0JBQ1QsWUFBWTtvQkFDYjtvQkFDQSxTQUFTO3dCQUFFLE1BQU07b0JBQVE7b0JBQ3pCLFNBQVM7d0JBQUUsV0FBVztvQkFBTztvQkFDN0IsVUFBVTt3QkFDVDt3QkFDQTt3QkFDQTtxQkFDQTtnQkFDRixHQUFHLElBQUk7Z0JBQ1AsSUFBTWUsVUFBVSxJQUFJaEIsMENBQVVBLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLEVBQUU7b0JBQUV3QixNQUFBQTtvQkFBTUMsTUFBQUE7Z0JBQUs7Z0JBQzdELE9BQU9UO1lBQ1I7OztZQUVBVSxLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBTVIsVUFBVSxJQUFJZiw0Q0FBWUEsQ0FBQyxJQUFJLENBQUMsT0FBTztnQkFDN0NlLFFBQVEsU0FBUyxDQUFDO29CQUNqQixXQUFXO29CQUNYLFdBQVc7Z0JBQ1o7Z0JBQ0EsSUFBTW9ELFVBQVU7Z0JBQ2hCLElBQU1DLFFBQVFELFFBQVEsTUFBTTtnQkFDNUIsSUFBTUUsT0FBTztnQkFDYixJQUFNQyxRQUFRRCxPQUFPRDtnQkFDckIsSUFBTUcsU0FBU0Y7Z0JBQ2YsSUFBd0JHLGdDQUFBQSxnRUFBNEJBLENBQUNGLE9BQU9DLFNBQXBERSxNQUFnQkQsOEJBQWhCQyxLQUFLQyxTQUFXRiw4QkFBWEU7Z0JBQ2JELElBQUksSUFBSSxHQUFJLFFBQVksT0FBTEosTUFBSztnQkFDeEJJLElBQUksU0FBUyxHQUFHO2dCQUNoQkEsSUFBSSxZQUFZLEdBQUc7Z0JBQ25CQSxJQUFJLFNBQVMsR0FBRztnQkFDaEIsSUFBSyxJQUFJL0UsSUFBSSxHQUFHQSxJQUFJMEUsT0FBTzFFLElBQUs7b0JBQy9CLElBQU1pRixTQUFTUixRQUFRLE1BQU0sQ0FBQ3pFO29CQUM5QixJQUFNcUMsSUFBS3JDLENBQUFBLElBQUksR0FBRSxJQUFLMEU7b0JBQ3RCLElBQU1wQyxJQUFJO29CQUNWeUMsSUFBSSxRQUFRLENBQUNFLFFBQVE1QyxJQUFJdUMsT0FBT3RDLElBQUl1QztnQkFDckM7Z0JBQ0F4RCxRQUFRLFVBQVUsQ0FBQzJEO2dCQUNuQixPQUFPM0Q7WUFDUjs7O1dBekhZa0M7RUFBeUJyRCwwQ0FBVUEsRUEwSC9DOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDL0h1QjtBQUM2QjtBQUU5QyxJQUFNc0QsNEJBQU47O2NBQU1BO2FBQUFBLFlBS2lCNUMsT0FBbUI7Z0NBTHBDNEM7O2dCQU1YLGtCQU5XQSwwREFDWix3QkFBaUIsV0FBakIsU0FDQSx3QkFBaUIsV0FBakIsU0FDQSx3QkFBaUIsT0FBakIsZUFFNkI1QyxVQUFBQTtRQUU1QixNQUFLLE9BQU8sR0FBRyxNQUFLLGFBQWE7UUFDakMsTUFBSyxPQUFPLEdBQUcsTUFBSyxhQUFhO1FBQ2pDLGtCQUFrQjtRQUNsQixJQUFNOEIsV0FBV1osb0NBQVNBO1FBQzFCLE1BQUssR0FBRyxHQUFHLElBQUl2Qiw4Q0FBY0EsQ0FDNUJLLFFBQVEsRUFBRSxFQUNWLE1BQUssT0FBTyxFQUNaO1lBQUMsTUFBSyxPQUFPO1NBQUMsRUFDZDhCOzs7a0JBZlVjOztZQW1CWnhDLEtBQUFBO21CQUFBQSxTQUFBQTtnQkFDQyxJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU07Z0JBQ25CLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTTtZQUNoQjs7O1lBRUFDLEtBQUFBO21CQUFBQSxTQUFBQTtnQkFDQyxJQUFrQ0MsUUFBQUEsSUFBSSxFQUE5Qk4sVUFBMEJNLE1BQTFCTixTQUFTTyxVQUFpQkQsTUFBakJDLFNBQVNDLE1BQVFGLE1BQVJFO2dCQUMxQixJQUFRRSxLQUFlVixRQUFmVSxJQUFJQyxTQUFXWCxRQUFYVztnQkFDWkosUUFBUSxHQUFHO2dCQUNYQSxRQUFRLGdCQUFnQixDQUFDLHNCQUFzQkksT0FBTyxlQUFlO2dCQUNyRUosUUFBUSxnQkFBZ0IsQ0FBQyx1QkFBdUJJLE9BQU8sZ0JBQWdCO2dCQUN2RUgsSUFBSSxJQUFJO2dCQUNSRSxHQUFHLFlBQVksQ0FBQ0EsR0FBRyxLQUFLLEVBQUUsSUFBSUEsR0FBRyxhQUFhLEVBQUU7Z0JBQ2hERixJQUFJLE1BQU07WUFDWDs7O1lBRVFJLEtBQUFBO21CQUFSLFNBQVFBO2dCQUNQLElBQU1DLFVBQVUsSUFBSXhCLDBDQUFVQSxDQUFDO29CQUM5QixVQUFVO2dCQUNYO2dCQUNBd0IsUUFBUSxHQUFHLENBQUMsWUFBWWYsdUNBQVlBO2dCQUNwQyxPQUFPZTtZQUNSOzs7WUFFUUMsS0FBQUE7bUJBQVIsU0FBUUE7Z0JBQ1AsSUFBTUMsT0FBTyxJQUFJdEIsK0NBQWVBLENBQUM7b0JBQ2hDLFVBQVU7d0JBQ1Qsb0JBQW9CO3dCQUNwQixxQkFBcUI7b0JBQ3RCO29CQUNBLFlBQVk7d0JBQ1gsVUFBVTtvQkFDWDtvQkFDQSxTQUFTO3dCQUNSLFVBQVU7b0JBQ1g7b0JBQ0EsVUFBVTt3QkFDVDt3QkFDQTtxQkFDQTtnQkFDRixHQUFHLElBQUk7Z0JBQ1AsSUFBTXVCLE9BQU8sSUFBSXhCLGlEQUFpQkEsQ0FBQztvQkFDbEMsVUFBVTt3QkFDVCxZQUFZO29CQUNiO29CQUNBLFNBQVM7d0JBQ1IsVUFBVTtvQkFDWDtvQkFDQSxTQUFTO3dCQUFFLFdBQVc7b0JBQU87b0JBQzdCLFVBQVU7d0JBQUM7cUJBQW1DO2dCQUMvQyxHQUFHLElBQUk7Z0JBQ1AsSUFBTWUsVUFBVSxJQUFJaEIsMENBQVVBLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxFQUFFLEVBQUU7b0JBQUV3QixNQUFBQTtvQkFBTUMsTUFBQUE7Z0JBQUs7Z0JBQzdELE9BQU9UO1lBQ1I7OztXQXhFWXFDO0VBQW9CdEQsMENBQVVBLEVBeUUxQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQzVFdUI7QUFDOEM7QUFFL0QsSUFBTXVELGlDQUFOOztjQUFNQTthQUFBQSxpQkFPaUI3QyxPQUFtQjtnQ0FQcEM2Qzs7Z0JBUVgsa0JBUldBLCtEQUNaLHdCQUFpQixXQUFqQixTQUNBLHdCQUFpQixXQUFqQixTQUNBLHdCQUFpQixPQUFqQixTQUNBLHdCQUFRLGlCQUFSLFNBQ0Esd0JBQVEsY0FBUixlQUU2QjdDLFVBQUFBLGVBSHJCLGdCQUFnQixTQUNoQixhQUFhO1FBSXBCLE1BQUssT0FBTyxHQUFHLE1BQUssYUFBYTtRQUNqQyxNQUFLLE9BQU8sR0FBRyxNQUFLLGFBQWE7UUFDakMsSUFBTThCLFdBQVcsSUFBSVg7UUFDckIsTUFBSyxHQUFHLEdBQUcsSUFBSXhCLDhDQUFjQSxDQUM1QkssUUFBUSxFQUFFLEVBQ1YsTUFBSyxPQUFPLEVBQ1o7WUFBQyxNQUFLLE9BQU87U0FBQyxFQUNkOEI7OztrQkFoQlVlOztZQW9CUjtpQkFBSixhQUFjNUMsS0FBYTtnQkFDMUIsSUFBTTZCLFdBQVdELHdEQUF5QkEsQ0FBQzVCO2dCQUMzQyxJQUFJLENBQUMsR0FBRyxDQUFDLGNBQWMsQ0FBQzZCO2dCQUN4QixJQUFJLENBQUMsYUFBYSxHQUFHQSxTQUFTLE1BQU07Z0JBQ3BDLElBQUksQ0FBQyxPQUFPLENBQUMsS0FBSztZQUNuQjs7O1lBRUExQixLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNO2dCQUNuQixJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU07WUFDaEI7OztZQUVBQyxLQUFBQTttQkFBQUEsU0FBQUE7Z0JBQ0MsSUFBaURDLFFBQUFBLElBQUksRUFBN0NOLFVBQXlDTSxNQUF6Q04sU0FBU08sVUFBZ0NELE1BQWhDQyxTQUFTQyxNQUF1QkYsTUFBdkJFLEtBQUs4RCxnQkFBa0JoRSxNQUFsQmdFO2dCQUMvQixJQUFRNUQsS0FBZVYsUUFBZlUsSUFBSUMsU0FBV1gsUUFBWFc7Z0JBQ1pKLFFBQVEsR0FBRztnQkFDWEEsUUFBUSxnQkFBZ0IsQ0FBQyxzQkFBc0JJLE9BQU8sZUFBZTtnQkFDckVKLFFBQVEsZ0JBQWdCLENBQUMsdUJBQXVCSSxPQUFPLGdCQUFnQjtnQkFDdkVILElBQUksSUFBSTtnQkFDUkUsR0FBRyxZQUFZLENBQUNBLEdBQUcsU0FBUyxFQUFFNEQsZUFBZTVELEdBQUcsYUFBYSxFQUFFO2dCQUMvREYsSUFBSSxNQUFNO1lBQ1g7OztZQUVRSSxLQUFBQTttQkFBUixTQUFRQTtnQkFDUCxJQUFNQyxVQUFVLElBQUl4QiwwQ0FBVUEsQ0FBQztvQkFDOUIsVUFBVTtnQkFDWDtnQkFDQXdCLFFBQVEsR0FBRyxDQUFDLFlBQVllLHdDQUFhQTtnQkFDckMsT0FBT2Y7WUFDUjs7O1lBRVFDLEtBQUFBO21CQUFSLFNBQVFBO2dCQUNQLElBQU1DLE9BQU8sSUFBSXRCLCtDQUFlQSxDQUFDO29CQUNoQyxVQUFVO3dCQUNULG9CQUFvQjt3QkFDcEIscUJBQXFCO3dCQUNyQixVQUFVO29CQUNYO29CQUNBLFlBQVk7d0JBQ1gsVUFBVTtvQkFDWDtvQkFDQSxVQUFVO3dCQUNUO3FCQUNBO2dCQUNGLEdBQUcsSUFBSTtnQkFDUCxJQUFNdUIsT0FBTyxJQUFJeEIsaURBQWlCQSxDQUFDO29CQUNsQyxVQUFVO3dCQUNULFlBQVk7b0JBQ2I7b0JBQ0EsU0FBUzt3QkFBRSxXQUFXO29CQUFPO29CQUM3QixVQUFVO3dCQUNUO3dCQUNBO3dCQUNBO3dCQUNBO3dCQUNBO3FCQUNBO2dCQUNGLEdBQUcsSUFBSTtnQkFDUCxJQUFNZSxVQUFVLElBQUloQiwwQ0FBVUEsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsRUFBRTtvQkFBRXdCLE1BQUFBO29CQUFNQyxNQUFBQTtnQkFBSztnQkFDN0QsT0FBT1Q7WUFDUjs7O1dBaEZZc0M7RUFBeUJ2RCwwQ0FBVUEsRUFpRi9DOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDcEZ1QjtBQUM4QztBQUUvRCxJQUFNd0QsaUNBQU47O2NBQU1BO2FBQUFBLGlCQU1pQjlDLE9BQW1CO2dDQU5wQzhDOztnQkFPWCxrQkFQV0EsK0RBQ1osd0JBQWlCLFdBQWpCLFNBQ0Esd0JBQWlCLFdBQWpCLFNBQ0Esd0JBQWlCLE9BQWpCLFNBQ0Esd0JBQVEsaUJBQVIsZUFFNkI5QyxVQUFBQSxlQUZyQixnQkFBZ0I7UUFJdkIsTUFBSyxPQUFPLEdBQUcsTUFBSyxhQUFhO1FBQ2pDLE1BQUssT0FBTyxHQUFHLE1BQUssYUFBYTtRQUNqQyxJQUFNOEIsV0FBVyxJQUFJWDtRQUNyQixNQUFLLEdBQUcsR0FBRyxJQUFJeEIsOENBQWNBLENBQzVCSyxRQUFRLEVBQUUsRUFDVixNQUFLLE9BQU8sRUFDWjtZQUFDLE1BQUssT0FBTztTQUFDLEVBQ2Q4Qjs7O2tCQWZVZ0I7O1lBbUJSO2lCQUFKLGFBQWM3QyxLQUFhO2dCQUMxQixJQUFNNkIsV0FBV0Qsd0RBQXlCQSxDQUFDNUI7Z0JBQzNDLElBQU1rRCxZQUFzQixFQUFFO2dCQUM5QixJQUFLLElBQUkvRCxJQUFJLEdBQUdBLElBQUkwQyxTQUFTLE1BQU0sRUFBRTFDLEtBQUssRUFBRztvQkFDNUMsSUFBTW1DLElBQUlPLFFBQVEsQ0FBQzFDLEVBQUU7b0JBQ3JCLElBQU1vQyxJQUFJTSxRQUFRLENBQUMxQyxJQUFJLEVBQUU7b0JBQ3pCLElBQU1tRixJQUFJekMsUUFBUSxDQUFDMUMsSUFBSSxFQUFFO29CQUN6QitELFVBQVUsSUFBSSxDQUFDNUIsR0FBR0MsR0FBRytDLEdBQUdoRDtnQkFDekI7Z0JBQ0EsSUFBSSxDQUFDLEdBQUcsQ0FBQyxjQUFjLENBQUM0QjtnQkFDeEIsSUFBSSxDQUFDLGFBQWEsR0FBR0EsVUFBVSxNQUFNO2dCQUNyQyxJQUFJLENBQUMsT0FBTyxDQUFDLEtBQUs7WUFDbkI7OztZQUVBL0MsS0FBQUE7bUJBQUFBLFNBQUFBO2dCQUNDLElBQUksQ0FBQyxPQUFPLENBQUMsTUFBTTtnQkFDbkIsSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNO1lBQ2hCOzs7WUFFQUMsS0FBQUE7bUJBQUFBLFNBQUFBO2dCQUNDLElBQWlEQyxRQUFBQSxJQUFJLEVBQTdDTixVQUF5Q00sTUFBekNOLFNBQVNPLFVBQWdDRCxNQUFoQ0MsU0FBU0MsTUFBdUJGLE1BQXZCRSxLQUFLOEQsZ0JBQWtCaEUsTUFBbEJnRTtnQkFDL0IsSUFBUTVELEtBQWVWLFFBQWZVLElBQUlDLFNBQVdYLFFBQVhXO2dCQUNaSixRQUFRLEdBQUc7Z0JBQ1hBLFFBQVEsZ0JBQWdCLENBQUMsc0JBQXNCSSxPQUFPLGVBQWU7Z0JBQ3JFSixRQUFRLGdCQUFnQixDQUFDLHVCQUF1QkksT0FBTyxnQkFBZ0I7Z0JBQ3ZFSCxJQUFJLElBQUk7Z0JBQ1JFLEdBQUcsWUFBWSxDQUFDQSxHQUFHLEtBQUssRUFBRTRELGVBQWU1RCxHQUFHLGFBQWEsRUFBRTtnQkFDM0RGLElBQUksTUFBTTtZQUNYOzs7WUFFUUksS0FBQUE7bUJBQVIsU0FBUUE7Z0JBQ1AsSUFBTUMsVUFBVSxJQUFJeEIsMENBQVVBLENBQUM7b0JBQzlCLFVBQVU7Z0JBQ1g7Z0JBQ0F3QixRQUFRLEdBQUcsQ0FBQyxZQUFZZSx3Q0FBYUE7Z0JBQ3JDLE9BQU9mO1lBQ1I7OztZQUVRQyxLQUFBQTttQkFBUixTQUFRQTtnQkFDUCxJQUFNQyxPQUFPLElBQUl0QiwrQ0FBZUEsQ0FBQztvQkFDaEMsVUFBVTt3QkFDVCxvQkFBb0I7d0JBQ3BCLHFCQUFxQjt3QkFDckIsVUFBVTtvQkFDWDtvQkFDQSxZQUFZO3dCQUNYLFVBQVU7b0JBQ1g7b0JBQ0EsVUFBVTt3QkFDVDt3QkFDQTtxQkFDQTtnQkFDRixHQUFHLElBQUk7Z0JBQ1AsSUFBTXVCLE9BQU8sSUFBSXhCLGlEQUFpQkEsQ0FBQztvQkFDbEMsVUFBVTt3QkFDVCxZQUFZO29CQUNiO29CQUNBLFNBQVM7d0JBQUUsV0FBVztvQkFBTztvQkFDN0IsVUFBVTt3QkFBQztxQkFBNkI7Z0JBQ3pDLEdBQUcsSUFBSTtnQkFDUCxJQUFNZSxVQUFVLElBQUloQiwwQ0FBVUEsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsRUFBRTtvQkFBRXdCLE1BQUFBO29CQUFNQyxNQUFBQTtnQkFBSztnQkFDN0QsT0FBT1Q7WUFDUjs7O1dBakZZdUM7RUFBeUJ4RCwwQ0FBVUEsRUFrRi9DOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDN0Z5QjtBQUNlO0FBV2xCO0FBSUM7QUFFNkI7QUFDQztBQUVmO0FBQ2tCO0FBQ0w7QUFFckMsU0FBUytGO0lBQ3ZCLElBQW9DQyx5Q0FBQUEsdURBQW9CQSxDQUN2RCxHQUNBLDZCQUNBLFNBQUNyRjtlQUFVaUYsZ0RBQVlBLENBQUNLLEtBQUssS0FBSyxDQUFDSix3REFBWUEsQ0FBQ2xGLE9BQU8sS0FBSyxHQUFHO1lBSHpEdUYsYUFBNkJGLDBCQUFqQkcsZ0JBQWlCSDtJQUtwQyxJQUFrQ0ksbUNBQUFBLHlDQUFjLENBQUMsU0FBMUNyQyxZQUEyQnFDLG9CQUFoQkMsZUFBZ0JEO0lBQ2xDLElBQU1FLE1BQU8sNEJBQXNDLE9BQVhKO0lBQ3hDOUMsMENBQWUsQ0FBQztZQUVkbUQ7UUFEREYsY0FDQ0UsbUNBQUFBLFdBQVcsWUFBWSxDQUFDLE9BQU8sQ0FBQ0Qsa0JBQWhDQyw4Q0FBQUEsbUNBQXdDM0csK0NBQWMsQ0FBQ3NHLFdBQVc7UUFFbkVNLFFBQVEsVUFBVSxHQUFHTjtJQUN0QixHQUFHO1FBQUNBO0tBQVc7SUFDZjlDLDBDQUFlLENBQUM7UUFDZnFELFdBQVcsWUFBWSxDQUFDLE9BQU8sQ0FBQ0gsS0FBS3ZDLFVBQVUsSUFBSSxHQUFHLFdBQVc7UUFDakV5QyxRQUFRLFNBQVMsR0FBR3pDO0lBQ3JCLEdBQUc7UUFBQ0E7S0FBVTtJQUNkLElBQU0yQyxhQUFhO1FBQ2xCUCxjQUFlRCxhQUFhLE1BQU87SUFDcEM7SUFDQSxJQUFNUyxjQUFjO1FBQ25CUixjQUFlRCxhQUFhLElBQUs7SUFDbEM7SUFDQSxJQUFNTSxVQUFVckMsb0RBQXNCQTtJQUN0QyxxQkFDQyxrREFBQzs7MEJBQ0Esa0RBQUM7MEJBQUc7Ozs7OzswQkFDSixrREFBQzs7a0NBQ0Esa0RBQUM7d0JBQUUsTUFBSztrQ0FBK0M7Ozs7OztvQkFFbEQ7b0JBQUk7a0NBRVQsa0RBQUM7Ozs7O29CQUFLOzs7Ozs7OzBCQUdQLGtEQUFDOztvQkFBRTtrQ0FFTSxrREFBQztrQ0FBRTs7Ozs7O29CQUFPO2tDQUFjLGtEQUFDO2tDQUFFOzs7Ozs7b0JBQVE7Ozs7Ozs7MEJBSTVDLGtEQUFDOzBCQUFFOzs7Ozs7MEJBQ0gsa0RBQUNlLGdEQUFJQTtnQkFDSjBCLFNBQVMsU0FBVEEsUUFBVWxHO29CQUNUOEYsUUFBUSxPQUFPLEdBQUc5RjtnQkFDbkI7Ozs7OzswQkFFRCxrREFBQ2lGLHlDQUFVQTtnQkFDVixXQUFXRyxrREFBWTtnQkFDdkIsSUFBSTtnQkFDSixNQUFPLEdBQWEsT0FBWEk7Z0JBQ1QsT0FBT0E7Z0JBQ1AsVUFBVUM7Z0JBQ1YsS0FBSztnQkFDTCxLQUFLO2dCQUNMLE1BQU07Ozs7OzswQkFFUCxrREFBQzs7Ozs7MEJBQ0Qsa0RBQUNULHdDQUFTQTtnQkFDVCxTQUFRO2dCQUNSLGdCQUFlO2dCQUNmLFlBQVc7O2tDQUVYLGtEQUFDQSx3Q0FBU0E7d0JBQUMsU0FBUTt3QkFBTyxZQUFXO3dCQUFTLFNBQVM7d0JBQUMsS0FBSTs7MENBQzNELGtEQUFDRCw0Q0FBYUE7Z0NBQ2IsT0FBTTtnQ0FDTixPQUFPMUI7Z0NBQ1AsVUFBVXNDOzs7Ozs7MENBRVgsa0RBQUNiLGlEQUFrQkE7Z0NBQUMsTUFBTUwsNENBQWFBO2dDQUFFLFNBQVN1Qjs7Ozs7OzBDQUNsRCxrREFBQ2xCLGlEQUFrQkE7Z0NBQUMsTUFBTUosNkNBQWNBO2dDQUFFLFNBQVN1Qjs7Ozs7Ozs7Ozs7O2tDQUVwRCxrREFBQ3BCLHlDQUFVQTt3QkFBQyxTQUFTc0I7d0JBQWEsTUFBTXhCLHdDQUFTQTtrQ0FBRTs7Ozs7Ozs7Ozs7OzBCQUlwRCxrREFBQzs7Ozs7MEJBQ0Qsa0RBQUM7Ozs7OzBCQUNELGtEQUFDOztrQ0FDQSxrREFBQztrQ0FBUTs7Ozs7O2tDQUNULGtEQUFDO2tDQUFLeUI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUlWO0FBRUEsU0FBU0Q7SUFDUixJQUFNRSxpQkFBaUJwSCxzRUFBa0NBO0lBQ3pELElBQUssSUFBSUcsSUFBSSxHQUFHQSxJQUFJaUgsZUFBZSxNQUFNLEVBQUVqSCxJQUFLO1FBQy9DLElBQU1rSCxTQUFTRCxjQUFjLENBQUNqSCxFQUFFO1FBQ2hDLElBQU1tSCxPQUFPRCxPQUFPLEdBQUcsQ0FBQyxTQUFDbEg7bUJBQU0sZUFBZSxNQUFNLENBQUNBO1dBQUksSUFBSSxDQUFDO1FBQzlEMkcsV0FBVyxZQUFZLENBQUMsT0FBTyxDQUFFLDRCQUE2QixPQUFGM0csSUFBS21IO0lBQ2xFO0lBQ0FDLFNBQVMsTUFBTTtBQUNoQjtBQUVBLFNBQVNKO0lBQ1IsSUFBTUssUUFBa0IsRUFBRTtJQUMxQixJQUFLLElBQUlySCxJQUFJLEdBQUdBLElBQUksS0FBS0EsSUFBSztZQUU1QnlHO1FBREQsSUFBTWEsUUFDTGIsbUNBQUFBLFdBQVcsWUFBWSxDQUFDLE9BQU8sQ0FBRSw0QkFBNkIsT0FBRnpHLGlCQUE1RHlHLDhDQUFBQSxtQ0FBb0U7UUFDckUsSUFBSWEsU0FBUyxLQUFLRCxNQUFNLElBQUksQ0FBQzthQUN4QjtZQUNKLElBQU0zRSxXQUFXRCx3REFBeUJBLENBQUM2RTtZQUMzQ0QsTUFBTSxJQUFJLENBQUUsR0FBMkIsT0FBekJFLEtBQUssU0FBUyxDQUFDN0UsV0FBVTtRQUN4QztJQUNEO0lBQ0EsT0FBTzJFLE1BQU0sSUFBSSxDQUFDO0FBQ25CIn0=