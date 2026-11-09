"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_painter_segments_02_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-f4e0f1"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
30969(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/AA0622.29f83c4eda8c72e4.swc";

},
71421(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _neuron_demo__rspack_import_2 = __webpack_require__(28301);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Detail #1": "\t\tconst { data, center, bbox } = makeSegmentsData(assets.text.swc);\n\t\tcontext.camera.transfo.position = center;\n\t\tcontext.camera.transfo.distance = Math.max(bbox.x, bbox.y, bbox.z);\n\t\tcontext.camera.far = 10 * context.camera.transfo.distance;\n\t\tcontext.camera.near = 1e-3;\n\t\tnew TgdControllerCameraOrbit(context, {\n\t\t\tinertiaOrbit: 1000,\n\t\t\tspeedZoom: context.camera.transfo.distance * 1e-3,\n\t\t\tgeo: {\n\t\t\t\tminLat: tgdCalcDegToRad(-60),\n\t\t\t\tmaxLat: tgdCalcDegToRad(60),\n\t\t\t},\n\t\t});\n\t\tconst clear = new TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.35, 0.4, 1],\n\t\t\tdepth: 1,\n\t\t});\n\t\tconst segments = new TgdPainterSegments(context, {\n\t\t\tdataset: data.makeDataset,\n\t\t\troundness: 6,\n\t\t\tminRadius: 0.2,\n\t\t\tmaterial: new TgdMaterialDiffuse(),\n\t\t});\n\t\tconst state = new TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [clear, segments],\n\t\t});\n\t\tcontext.add(clear, state);\n\t\tcontext.paint();"
};
var FULL = "import {\n\ttgdCalcDegToRad,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterSegments,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport NeuronURL from \"./AA0622.swc\";\nimport { makeSegmentsData } from \"./swc\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\ttry {\n\t\tconst { data, center, bbox } = makeSegmentsData(assets.text.swc);\n\t\tcontext.camera.transfo.position = center;\n\t\tcontext.camera.transfo.distance = Math.max(bbox.x, bbox.y, bbox.z);\n\t\tcontext.camera.far = 10 * context.camera.transfo.distance;\n\t\tcontext.camera.near = 1e-3;\n\t\tnew TgdControllerCameraOrbit(context, {\n\t\t\tinertiaOrbit: 1000,\n\t\t\tspeedZoom: context.camera.transfo.distance * 1e-3,\n\t\t\tgeo: {\n\t\t\t\tminLat: tgdCalcDegToRad(-60),\n\t\t\t\tmaxLat: tgdCalcDegToRad(60),\n\t\t\t},\n\t\t});\n\t\tconst clear = new TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.35, 0.4, 1],\n\t\t\tdepth: 1,\n\t\t});\n\t\tconst segments = new TgdPainterSegments(context, {\n\t\t\tdataset: data.makeDataset,\n\t\t\troundness: 6,\n\t\t\tminRadius: 0.2,\n\t\t\tmaterial: new TgdMaterialDiffuse(),\n\t\t});\n\t\tconst state = new TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [clear, segments],\n\t\t});\n\t\tcontext.add(clear, state);\n\t\tcontext.paint();\n\t} catch (ex) {\n\t\tconsole.error(\"Error in neuron demo!\", ex);\n\t}\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tgizmo\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\ttext: {\n\t\t\t\t\tswc: NeuronURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_neuron_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/_/neuron.demo/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/_/neuron.demo/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/_/neuron.demo/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
28301(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _AA0622_swc__rspack_import_3 = __webpack_require__(30969);
/* import */ var _swc__rspack_import_4 = __webpack_require__(2892);





function init(context, assets) {
    try {
        // #begin
        var _makeSegmentsData = (0,_swc__rspack_import_4.makeSegmentsData)(assets.text.swc), data = _makeSegmentsData.data, center = _makeSegmentsData.center, bbox = _makeSegmentsData.bbox;
        context.camera.transfo.position = center;
        context.camera.transfo.distance = Math.max(bbox.x, bbox.y, bbox.z);
        context.camera.far = 10 * context.camera.transfo.distance;
        context.camera.near = 1e-3;
        new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
            inertiaOrbit: 1000,
            speedZoom: context.camera.transfo.distance * 1e-3,
            geo: {
                minLat: (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(-60),
                maxLat: (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(60)
            }
        });
        var clear = new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
            color: [
                0.3,
                0.35,
                0.4,
                1
            ],
            depth: 1
        });
        var segments = new _tolokoban_tgd__rspack_import_1.TgdPainterSegments(context, {
            dataset: data.makeDataset,
            roundness: 6,
            minRadius: 0.2,
            material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse()
        });
        var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
            depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
            children: [
                clear,
                segments
            ]
        });
        context.add(clear, state);
        context.paint();
    // #end
    } catch (ex) {
        console.error("Error in neuron demo!", ex);
    }
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        gizmo: true,
        onReady: init,
        assets: {
            text: {
                swc: _AA0622_swc__rspack_import_3
            }
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/_/neuron.demo/neuron.demo.tsx",
        lineNumber: 56,
        columnNumber: 3
    }, this);
}


},
2892(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  makeSegmentsData: () => (makeSegmentsData)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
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
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype), d = Object.defineProperty;
    return d(g, "next", {
        value: verb(0)
    }), d(g, "throw", {
        value: verb(1)
    }), d(g, "return", {
        value: verb(2)
    }), typeof Symbol === "function" && d(g, Symbol.iterator, {
        value: function() {
            return this;
        }
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}

function makeSegmentsData(swc) {
    var bbox = new _tolokoban_tgd__rspack_import_0.TgdVec3();
    var somaPoints = [];
    var data = new _tolokoban_tgd__rspack_import_0.TgdPainterSegmentsData();
    var points = new Map();
    var maxDistance = 0;
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = forEachLine(swc)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var rawLine = _step.value;
            var line = stripComment(rawLine);
            var items = line.split(/\s+/);
            if (items.length < 7) continue;
            var _items_map = _sliced_to_array(items.map(function(s) {
                return Number(s);
            }), 7), index = _items_map[0], type = _items_map[1], x = _items_map[2], y = _items_map[3], z = _items_map[4], radius = _items_map[5], parent = _items_map[6];
            var B = {
                xyzr: [
                    x,
                    y,
                    z,
                    radius * 0.2
                ],
                uv: [
                    normalizeType(type),
                    0
                ],
                influence: index === 0 ? 0 : 1,
                parent: parent
            };
            points.set(index, B);
            var A = points.get(parent);
            if (A) {
                var _A_xyzr = _sliced_to_array(A.xyzr, 3), xx = _A_xyzr[0], yy = _A_xyzr[1], zz = _A_xyzr[2];
                // Computing distance.
                var distance = Math.sqrt((x - xx) * (x - xx) + (y - yy) * (y - yy) + (z - zz) * (z - zz));
                B.uv[1] = A.uv[1] + distance;
                maxDistance = Math.max(maxDistance, B.uv[1]);
            } else {
                // B is part of the soma
                somaPoints.push(B);
            }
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
    var center = new _tolokoban_tgd__rspack_import_0.TgdVec3();
    if (somaPoints.length > 0) {
        var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
        try {
            for(var _iterator1 = somaPoints[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                var p = _step1.value;
                center.add(p.xyzr);
            }
        } catch (err) {
            _didIteratorError1 = true;
            _iteratorError1 = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                    _iterator1.return();
                }
            } finally{
                if (_didIteratorError1) {
                    throw _iteratorError1;
                }
            }
        }
        center.scale(1 / somaPoints.length);
    }
    var inverseMaxDistance = 1 / maxDistance;
    var _iteratorNormalCompletion2 = true, _didIteratorError2 = false, _iteratorError2 = undefined;
    try {
        for(var _iterator2 = points.values()[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true){
            var B1 = _step2.value;
            B1.uv[1] *= inverseMaxDistance;
            var A1 = points.get(B1.parent);
            if (A1) {
                data.add(A1.xyzr, B1.xyzr, A1.uv, B1.uv, A1.influence, B1.influence);
                var _B_xyzr = _sliced_to_array(B1.xyzr, 3), x1 = _B_xyzr[0], y1 = _B_xyzr[1], z1 = _B_xyzr[2];
                bbox.x = Math.max(bbox.x, Math.abs(center.x - x1));
                bbox.y = Math.max(bbox.y, Math.abs(center.y - y1));
                bbox.z = Math.max(bbox.z, Math.abs(center.z - z1));
            } else {
            // This point is part of the soma.
            }
        }
    } catch (err) {
        _didIteratorError2 = true;
        _iteratorError2 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                _iterator2.return();
            }
        } finally{
            if (_didIteratorError2) {
                throw _iteratorError2;
            }
        }
    }
    return {
        data: data,
        center: center,
        bbox: bbox
    };
}
/**
 * Generator to iterate on each lines of a big string content.
 */ var forEachLine = function forEachLine(content) {
    var len, index, cursor;
    return _ts_generator(this, function(_state) {
        switch(_state.label){
            case 0:
                len = content.length;
                index = 0;
                cursor = 0;
                _state.label = 1;
            case 1:
                if (!(index > -1 && index < len)) return [
                    3,
                    3
                ];
                index = content.indexOf("\n", cursor);
                if (index < 0) return [
                    3,
                    3
                ];
                return [
                    4,
                    content.substring(cursor, index).trim()
                ];
            case 2:
                _state.sent();
                cursor = index + 1;
                return [
                    3,
                    1
                ];
            case 3:
                return [
                    2,
                    content.substring(cursor).trim()
                ];
        }
    });
};
function stripComment(line) {
    var pos = line.indexOf("#");
    if (pos < 0) return line;
    return line.substring(0, pos).trim();
}
/**
 * There are 4 real types (soma, axon, apical dendrite and basal dendrite).
 * We use a fifth one for unknown types.
 */ function normalizeType(type) {
    var factor = 1 / 5;
    switch(type){
        case 1:
            return 0.5 * factor;
        case 2:
            return 1.5 * factor;
        case 3:
            return 2.5 * factor;
        case 4:
            return 3.5 * factor;
        default:
            return 4.5 * factor;
    }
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
40006(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _neuron_demo__rspack_import_1 = __webpack_require__(71421);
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
        h2: "h2"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/classes/TgdPainterSegments.html",
                    children: "TgdPainterSegments"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx",
                    lineNumber: 3,
                    columnNumber: 3
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Showing a neuron"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_neuron_demo__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/painter/segments/02/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zZWdtZW50c18wMl9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC1mNGUwZjEuOTIzNGE0YTFmNTA0NzliNC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2VnbWVudHMvMDIvXy9uZXVyb24uZGVtby9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2VnbWVudHMvMDIvXy9uZXVyb24uZGVtby9uZXVyb24uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2VnbWVudHMvMDIvXy9uZXVyb24uZGVtby9zd2MudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3BhaW50ZXIvc2VnbWVudHMvMDIvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL25ldXJvbi5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJEZXRhaWwgIzFcIjpcIlxcdFxcdGNvbnN0IHsgZGF0YSwgY2VudGVyLCBiYm94IH0gPSBtYWtlU2VnbWVudHNEYXRhKGFzc2V0cy50ZXh0LnN3Yyk7XFxuXFx0XFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5wb3NpdGlvbiA9IGNlbnRlcjtcXG5cXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gTWF0aC5tYXgoYmJveC54LCBiYm94LnksIGJib3gueik7XFxuXFx0XFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAgKiBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlO1xcblxcdFxcdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAxZS0zO1xcblxcdFxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRcXHRzcGVlZFpvb206IGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgKiAxZS0zLFxcblxcdFxcdFxcdGdlbzoge1xcblxcdFxcdFxcdFxcdG1pbkxhdDogdGdkQ2FsY0RlZ1RvUmFkKC02MCksXFxuXFx0XFx0XFx0XFx0bWF4TGF0OiB0Z2RDYWxjRGVnVG9SYWQoNjApLFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSk7XFxuXFx0XFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRjb2xvcjogWzAuMywgMC4zNSwgMC40LCAxXSxcXG5cXHRcXHRcXHRkZXB0aDogMSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBzZWdtZW50cyA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHMoY29udGV4dCwge1xcblxcdFxcdFxcdGRhdGFzZXQ6IGRhdGEubWFrZURhdGFzZXQsXFxuXFx0XFx0XFx0cm91bmRuZXNzOiA2LFxcblxcdFxcdFxcdG1pblJhZGl1czogMC4yLFxcblxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKCksXFxuXFx0XFx0fSk7XFxuXFx0XFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbY2xlYXIsIHNlZ21lbnRzXSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dGdkQ2FsY0RlZ1RvUmFkLFxcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXFxuXFx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyU2VnbWVudHMsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdHdlYmdsUHJlc2V0RGVwdGgsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IFZpZXcsIHsgdHlwZSBBc3NldHMgfSBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbmltcG9ydCBOZXVyb25VUkwgZnJvbSBcXFwiLi9BQTA2MjIuc3djXFxcIjtcXG5pbXBvcnQgeyBtYWtlU2VnbWVudHNEYXRhIH0gZnJvbSBcXFwiLi9zd2NcXFwiO1xcblxcbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcXG5cXHR0cnkge1xcblxcdFxcdGNvbnN0IHsgZGF0YSwgY2VudGVyLCBiYm94IH0gPSBtYWtlU2VnbWVudHNEYXRhKGFzc2V0cy50ZXh0LnN3Yyk7XFxuXFx0XFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5wb3NpdGlvbiA9IGNlbnRlcjtcXG5cXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gTWF0aC5tYXgoYmJveC54LCBiYm94LnksIGJib3gueik7XFxuXFx0XFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAgKiBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlO1xcblxcdFxcdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAxZS0zO1xcblxcdFxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xcblxcdFxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHRcXHRcXHRzcGVlZFpvb206IGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgKiAxZS0zLFxcblxcdFxcdFxcdGdlbzoge1xcblxcdFxcdFxcdFxcdG1pbkxhdDogdGdkQ2FsY0RlZ1RvUmFkKC02MCksXFxuXFx0XFx0XFx0XFx0bWF4TGF0OiB0Z2RDYWxjRGVnVG9SYWQoNjApLFxcblxcdFxcdFxcdH0sXFxuXFx0XFx0fSk7XFxuXFx0XFx0Y29uc3QgY2xlYXIgPSBuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRjb2xvcjogWzAuMywgMC4zNSwgMC40LCAxXSxcXG5cXHRcXHRcXHRkZXB0aDogMSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBzZWdtZW50cyA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHMoY29udGV4dCwge1xcblxcdFxcdFxcdGRhdGFzZXQ6IGRhdGEubWFrZURhdGFzZXQsXFxuXFx0XFx0XFx0cm91bmRuZXNzOiA2LFxcblxcdFxcdFxcdG1pblJhZGl1czogMC4yLFxcblxcdFxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxEaWZmdXNlKCksXFxuXFx0XFx0fSk7XFxuXFx0XFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbY2xlYXIsIHNlZ21lbnRzXSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpO1xcblxcdFxcdGNvbnRleHQucGFpbnQoKTtcXG5cXHR9IGNhdGNoIChleCkge1xcblxcdFxcdGNvbnNvbGUuZXJyb3IoXFxcIkVycm9yIGluIG5ldXJvbiBkZW1vIVxcXCIsIGV4KTtcXG5cXHR9XFxufVxcblxcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8Vmlld1xcblxcdFxcdFxcdGdpem1vXFxuXFx0XFx0XFx0b25SZWFkeT17aW5pdH1cXG5cXHRcXHRcXHRhc3NldHM9e3tcXG5cXHRcXHRcXHRcXHR0ZXh0OiB7XFxuXFx0XFx0XFx0XFx0XFx0c3djOiBOZXVyb25VUkwsXFxuXFx0XFx0XFx0XFx0fSxcXG5cXHRcXHRcXHR9fVxcblxcdFxcdC8+XFxuXFx0KTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHRnZENhbGNEZWdUb1JhZCxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyU2VnbWVudHMsXG5cdFRnZFBhaW50ZXJTdGF0ZSxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IE5ldXJvblVSTCBmcm9tIFwiLi9BQTA2MjIuc3djXCI7XG5pbXBvcnQgeyBtYWtlU2VnbWVudHNEYXRhIH0gZnJvbSBcIi4vc3djXCI7XG5cbmZ1bmN0aW9uIGluaXQoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMpIHtcblx0dHJ5IHtcblx0XHQvLyAjYmVnaW5cblx0XHRjb25zdCB7IGRhdGEsIGNlbnRlciwgYmJveCB9ID0gbWFrZVNlZ21lbnRzRGF0YShhc3NldHMudGV4dC5zd2MpO1xuXHRcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8ucG9zaXRpb24gPSBjZW50ZXI7XG5cdFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSA9IE1hdGgubWF4KGJib3gueCwgYmJveC55LCBiYm94LnopO1xuXHRcdGNvbnRleHQuY2FtZXJhLmZhciA9IDEwICogY29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZTtcblx0XHRjb250ZXh0LmNhbWVyYS5uZWFyID0gMWUtMztcblx0XHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcblx0XHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0XHRcdHNwZWVkWm9vbTogY29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSAqIDFlLTMsXG5cdFx0XHRnZW86IHtcblx0XHRcdFx0bWluTGF0OiB0Z2RDYWxjRGVnVG9SYWQoLTYwKSxcblx0XHRcdFx0bWF4TGF0OiB0Z2RDYWxjRGVnVG9SYWQoNjApLFxuXHRcdFx0fSxcblx0XHR9KTtcblx0XHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdFx0Y29sb3I6IFswLjMsIDAuMzUsIDAuNCwgMV0sXG5cdFx0XHRkZXB0aDogMSxcblx0XHR9KTtcblx0XHRjb25zdCBzZWdtZW50cyA9IG5ldyBUZ2RQYWludGVyU2VnbWVudHMoY29udGV4dCwge1xuXHRcdFx0ZGF0YXNldDogZGF0YS5tYWtlRGF0YXNldCxcblx0XHRcdHJvdW5kbmVzczogNixcblx0XHRcdG1pblJhZGl1czogMC4yLFxuXHRcdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoKSxcblx0XHR9KTtcblx0XHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRcdGNoaWxkcmVuOiBbY2xlYXIsIHNlZ21lbnRzXSxcblx0XHR9KTtcblx0XHRjb250ZXh0LmFkZChjbGVhciwgc3RhdGUpO1xuXHRcdGNvbnRleHQucGFpbnQoKTtcblx0XHQvLyAjZW5kXG5cdH0gY2F0Y2ggKGV4KSB7XG5cdFx0Y29uc29sZS5lcnJvcihcIkVycm9yIGluIG5ldXJvbiBkZW1vIVwiLCBleCk7XG5cdH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIChcblx0XHQ8Vmlld1xuXHRcdFx0Z2l6bW9cblx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRhc3NldHM9e3tcblx0XHRcdFx0dGV4dDoge1xuXHRcdFx0XHRcdHN3YzogTmV1cm9uVVJMLFxuXHRcdFx0XHR9LFxuXHRcdFx0fX1cblx0XHQvPlxuXHQpO1xufVxuIiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjIsXG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxuXHRUZ2RQYWludGVyU2VnbWVudHNEYXRhLFxuXHRUZ2RWZWMzLFxuXHRUZ2RWZWM0LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VTZWdtZW50c0RhdGEoc3djOiBzdHJpbmcpOiB7XG5cdGRhdGE6IFRnZFBhaW50ZXJTZWdtZW50c0RhdGE7XG5cdGNlbnRlcjogVGdkVmVjMztcblx0YmJveDogVGdkVmVjMztcbn0ge1xuXHRjb25zdCBiYm94ID0gbmV3IFRnZFZlYzMoKTtcblx0Y29uc3Qgc29tYVBvaW50czogUG9pbnRbXSA9IFtdO1xuXHRjb25zdCBkYXRhID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50c0RhdGEoKTtcblx0Y29uc3QgcG9pbnRzID0gbmV3IE1hcDxudW1iZXIsIFBvaW50PigpO1xuXHRsZXQgbWF4RGlzdGFuY2UgPSAwO1xuXHRmb3IgKGNvbnN0IHJhd0xpbmUgb2YgZm9yRWFjaExpbmUoc3djKSkge1xuXHRcdGNvbnN0IGxpbmUgPSBzdHJpcENvbW1lbnQocmF3TGluZSk7XG5cdFx0Y29uc3QgaXRlbXMgPSBsaW5lLnNwbGl0KC9cXHMrLyk7XG5cdFx0aWYgKGl0ZW1zLmxlbmd0aCA8IDcpIGNvbnRpbnVlO1xuXG5cdFx0Y29uc3QgW2luZGV4LCB0eXBlLCB4LCB5LCB6LCByYWRpdXMsIHBhcmVudF0gPSBpdGVtcy5tYXAoKHMpID0+IE51bWJlcihzKSk7XG5cdFx0Y29uc3QgQjogUG9pbnQgPSB7XG5cdFx0XHR4eXpyOiBbeCwgeSwgeiwgcmFkaXVzICogMC4yXSxcblx0XHRcdHV2OiBbbm9ybWFsaXplVHlwZSh0eXBlKSwgMF0sXG5cdFx0XHRpbmZsdWVuY2U6IGluZGV4ID09PSAwID8gMCA6IDEsXG5cdFx0XHRwYXJlbnQsXG5cdFx0fTtcblx0XHRwb2ludHMuc2V0KGluZGV4LCBCKTtcblx0XHRjb25zdCBBID0gcG9pbnRzLmdldChwYXJlbnQpO1xuXHRcdGlmIChBKSB7XG5cdFx0XHRjb25zdCBbeHgsIHl5LCB6el0gPSBBLnh5enI7XG5cdFx0XHQvLyBDb21wdXRpbmcgZGlzdGFuY2UuXG5cdFx0XHRjb25zdCBkaXN0YW5jZSA9IE1hdGguc3FydChcblx0XHRcdFx0KHggLSB4eCkgKiAoeCAtIHh4KSArICh5IC0geXkpICogKHkgLSB5eSkgKyAoeiAtIHp6KSAqICh6IC0genopLFxuXHRcdFx0KTtcblx0XHRcdEIudXZbMV0gPSBBLnV2WzFdICsgZGlzdGFuY2U7XG5cdFx0XHRtYXhEaXN0YW5jZSA9IE1hdGgubWF4KG1heERpc3RhbmNlLCBCLnV2WzFdKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Ly8gQiBpcyBwYXJ0IG9mIHRoZSBzb21hXG5cdFx0XHRzb21hUG9pbnRzLnB1c2goQik7XG5cdFx0fVxuXHR9XG5cdGNvbnN0IGNlbnRlciA9IG5ldyBUZ2RWZWMzKCk7XG5cdGlmIChzb21hUG9pbnRzLmxlbmd0aCA+IDApIHtcblx0XHRmb3IgKGNvbnN0IHAgb2Ygc29tYVBvaW50cykge1xuXHRcdFx0Y2VudGVyLmFkZChwLnh5enIpO1xuXHRcdH1cblx0XHRjZW50ZXIuc2NhbGUoMSAvIHNvbWFQb2ludHMubGVuZ3RoKTtcblx0fVxuXHRjb25zdCBpbnZlcnNlTWF4RGlzdGFuY2UgPSAxIC8gbWF4RGlzdGFuY2U7XG5cdGZvciAoY29uc3QgQiBvZiBwb2ludHMudmFsdWVzKCkpIHtcblx0XHRCLnV2WzFdICo9IGludmVyc2VNYXhEaXN0YW5jZTtcblx0XHRjb25zdCBBID0gcG9pbnRzLmdldChCLnBhcmVudCk7XG5cdFx0aWYgKEEpIHtcblx0XHRcdGRhdGEuYWRkKEEueHl6ciwgQi54eXpyLCBBLnV2LCBCLnV2LCBBLmluZmx1ZW5jZSwgQi5pbmZsdWVuY2UpO1xuXHRcdFx0Y29uc3QgW3gsIHksIHpdID0gQi54eXpyO1xuXHRcdFx0YmJveC54ID0gTWF0aC5tYXgoYmJveC54LCBNYXRoLmFicyhjZW50ZXIueCAtIHgpKTtcblx0XHRcdGJib3gueSA9IE1hdGgubWF4KGJib3gueSwgTWF0aC5hYnMoY2VudGVyLnkgLSB5KSk7XG5cdFx0XHRiYm94LnogPSBNYXRoLm1heChiYm94LnosIE1hdGguYWJzKGNlbnRlci56IC0geikpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHQvLyBUaGlzIHBvaW50IGlzIHBhcnQgb2YgdGhlIHNvbWEuXG5cdFx0fVxuXHR9XG5cdHJldHVybiB7IGRhdGEsIGNlbnRlciwgYmJveCB9O1xufVxuXG5pbnRlcmZhY2UgUG9pbnQge1xuXHR4eXpyOiBBcnJheU51bWJlcjQ7XG5cdHV2OiBBcnJheU51bWJlcjI7XG5cdGluZmx1ZW5jZTogbnVtYmVyO1xuXHRwYXJlbnQ6IG51bWJlcjtcbn1cblxuLyoqXG4gKiBHZW5lcmF0b3IgdG8gaXRlcmF0ZSBvbiBlYWNoIGxpbmVzIG9mIGEgYmlnIHN0cmluZyBjb250ZW50LlxuICovXG5jb25zdCBmb3JFYWNoTGluZSA9IGZ1bmN0aW9uKiAoY29udGVudDogc3RyaW5nKSB7XG5cdGNvbnN0IGxlbiA9IGNvbnRlbnQubGVuZ3RoO1xuXHRsZXQgaW5kZXggPSAwO1xuXHRsZXQgY3Vyc29yID0gMDtcblx0d2hpbGUgKGluZGV4ID4gLTEgJiYgaW5kZXggPCBsZW4pIHtcblx0XHRpbmRleCA9IGNvbnRlbnQuaW5kZXhPZihcIlxcblwiLCBjdXJzb3IpO1xuXHRcdGlmIChpbmRleCA8IDApIGJyZWFrO1xuXG5cdFx0eWllbGQgY29udGVudC5zdWJzdHJpbmcoY3Vyc29yLCBpbmRleCkudHJpbSgpO1xuXHRcdGN1cnNvciA9IGluZGV4ICsgMTtcblx0fVxuXHRyZXR1cm4gY29udGVudC5zdWJzdHJpbmcoY3Vyc29yKS50cmltKCk7XG59O1xuXG5mdW5jdGlvbiBzdHJpcENvbW1lbnQobGluZTogc3RyaW5nKTogc3RyaW5nIHtcblx0Y29uc3QgcG9zID0gbGluZS5pbmRleE9mKFwiI1wiKTtcblx0aWYgKHBvcyA8IDApIHJldHVybiBsaW5lO1xuXG5cdHJldHVybiBsaW5lLnN1YnN0cmluZygwLCBwb3MpLnRyaW0oKTtcbn1cblxuLyoqXG4gKiBUaGVyZSBhcmUgNCByZWFsIHR5cGVzIChzb21hLCBheG9uLCBhcGljYWwgZGVuZHJpdGUgYW5kIGJhc2FsIGRlbmRyaXRlKS5cbiAqIFdlIHVzZSBhIGZpZnRoIG9uZSBmb3IgdW5rbm93biB0eXBlcy5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplVHlwZSh0eXBlOiBudW1iZXIpOiBudW1iZXIge1xuXHRjb25zdCBmYWN0b3IgPSAxIC8gNTtcblx0c3dpdGNoICh0eXBlKSB7XG5cdFx0Y2FzZSAxOlxuXHRcdFx0cmV0dXJuIDAuNSAqIGZhY3Rvcjtcblx0XHRjYXNlIDI6XG5cdFx0XHRyZXR1cm4gMS41ICogZmFjdG9yO1xuXHRcdGNhc2UgMzpcblx0XHRcdHJldHVybiAyLjUgKiBmYWN0b3I7XG5cdFx0Y2FzZSA0OlxuXHRcdFx0cmV0dXJuIDMuNSAqIGZhY3Rvcjtcblx0XHRkZWZhdWx0OlxuXHRcdFx0cmV0dXJuIDQuNSAqIGZhY3Rvcjtcblx0fVxufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJ0Z2RDYWxjRGVnVG9SYWQiLCJUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQiLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyU2VnbWVudHMiLCJUZ2RQYWludGVyU3RhdGUiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsIk5ldXJvblVSTCIsIm1ha2VTZWdtZW50c0RhdGEiLCJpbml0IiwiY29udGV4dCIsImFzc2V0cyIsIl9tYWtlU2VnbWVudHNEYXRhIiwiZGF0YSIsImNlbnRlciIsImJib3giLCJNYXRoIiwiY2xlYXIiLCJzZWdtZW50cyIsInN0YXRlIiwiZXgiLCJjb25zb2xlIiwiVGdkUGFpbnRlclNlZ21lbnRzRGF0YSIsIlRnZFZlYzMiLCJzd2MiLCJzb21hUG9pbnRzIiwicG9pbnRzIiwiTWFwIiwibWF4RGlzdGFuY2UiLCJfaXRlcmF0b3JFcnJvciIsImZvckVhY2hMaW5lIiwicmF3TGluZSIsImxpbmUiLCJzdHJpcENvbW1lbnQiLCJpdGVtcyIsIl9pdGVtc19tYXAiLCJzIiwiTnVtYmVyIiwiaW5kZXgiLCJ0eXBlIiwieCIsInkiLCJ6IiwicmFkaXVzIiwicGFyZW50IiwiQiIsIm5vcm1hbGl6ZVR5cGUiLCJBIiwiX0FfeHl6ciIsInh4IiwieXkiLCJ6eiIsImRpc3RhbmNlIiwiX2l0ZXJhdG9yRXJyb3IxIiwicCIsImludmVyc2VNYXhEaXN0YW5jZSIsIl9pdGVyYXRvckVycm9yMiIsIkIxIiwiQTEiLCJfQl94eXpyIiwieDEiLCJ5MSIsInoxIiwiY29udGVudCIsImxlbiIsImN1cnNvciIsInBvcyIsImZhY3RvciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RsSzs7Q0FFQyxHQUNnRDtBQUNqQjtBQUVoQyxJQUFNRSxRQUFRO0lBQUMsYUFBWTtBQUFtL0I7QUFDOWdDLElBQU1DLE9BQU87QUFFRSxTQUFTQztJQUNwQixxQkFBTzs7MEJBQ0gsa0RBQUM7Z0JBQUksV0FBVTswQkFBWSxnRUFBQ0gsd0NBQUlBOzs7Ozs7Ozs7OzBCQUNoQyxrREFBQ0QscURBQVFBO2dCQUFDLE9BQU9FO2dCQUFPLE1BQU1DOzs7Ozs7OztBQUV0Qzs7Ozs7Ozs7Ozs7Ozs7O0FDTHdCO0FBQ2tDO0FBRXJCO0FBQ0k7QUFFekMsU0FBU1ksS0FBS0MsT0FBbUIsRUFBRUMsTUFBYztJQUNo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