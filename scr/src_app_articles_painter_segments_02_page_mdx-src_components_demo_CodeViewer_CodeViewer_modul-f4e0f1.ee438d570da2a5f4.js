"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_painter_segments_02_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-f4e0f1"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfcGFpbnRlcl9zZWdtZW50c18wMl9wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC1mNGUwZjEuZWU0MzhkNTcwZGEyYTVmNC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy8wMi9fL25ldXJvbi5kZW1vL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy8wMi9fL25ldXJvbi5kZW1vL25ldXJvbi5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy8wMi9fL25ldXJvbi5kZW1vL3N3Yy50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvcGFpbnRlci9zZWdtZW50cy8wMi9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbmV1cm9uLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkRldGFpbCAjMVwiOlwiXFx0XFx0Y29uc3QgeyBkYXRhLCBjZW50ZXIsIGJib3ggfSA9IG1ha2VTZWdtZW50c0RhdGEoYXNzZXRzLnRleHQuc3djKTtcXG5cXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnBvc2l0aW9uID0gY2VudGVyO1xcblxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSBNYXRoLm1heChiYm94LngsIGJib3gueSwgYmJveC56KTtcXG5cXHRcXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAxMCAqIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2U7XFxuXFx0XFx0Y29udGV4dC5jYW1lcmEubmVhciA9IDFlLTM7XFxuXFx0XFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdHNwZWVkWm9vbTogY29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSAqIDFlLTMsXFxuXFx0XFx0XFx0Z2VvOiB7XFxuXFx0XFx0XFx0XFx0bWluTGF0OiB0Z2RDYWxjRGVnVG9SYWQoLTYwKSxcXG5cXHRcXHRcXHRcXHRtYXhMYXQ6IHRnZENhbGNEZWdUb1JhZCg2MCksXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdGNvbG9yOiBbMC4zLCAwLjM1LCAwLjQsIDFdLFxcblxcdFxcdFxcdGRlcHRoOiAxLFxcblxcdFxcdH0pO1xcblxcdFxcdGNvbnN0IHNlZ21lbnRzID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50cyhjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGF0YXNldDogZGF0YS5tYWtlRGF0YXNldCxcXG5cXHRcXHRcXHRyb3VuZG5lc3M6IDYsXFxuXFx0XFx0XFx0bWluUmFkaXVzOiAwLjIsXFxuXFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoKSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjbGVhciwgc2VnbWVudHNdLFxcblxcdFxcdH0pO1xcblxcdFxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1wifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0Z2RDYWxjRGVnVG9SYWQsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcXG5cXHRUZ2RNYXRlcmlhbERpZmZ1c2UsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJTZWdtZW50cyxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxuaW1wb3J0IE5ldXJvblVSTCBmcm9tIFxcXCIuL0FBMDYyMi5zd2NcXFwiO1xcbmltcG9ydCB7IG1ha2VTZWdtZW50c0RhdGEgfSBmcm9tIFxcXCIuL3N3Y1xcXCI7XFxuXFxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xcblxcdHRyeSB7XFxuXFx0XFx0Y29uc3QgeyBkYXRhLCBjZW50ZXIsIGJib3ggfSA9IG1ha2VTZWdtZW50c0RhdGEoYXNzZXRzLnRleHQuc3djKTtcXG5cXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnBvc2l0aW9uID0gY2VudGVyO1xcblxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2UgPSBNYXRoLm1heChiYm94LngsIGJib3gueSwgYmJveC56KTtcXG5cXHRcXHRjb250ZXh0LmNhbWVyYS5mYXIgPSAxMCAqIGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uZGlzdGFuY2U7XFxuXFx0XFx0Y29udGV4dC5jYW1lcmEubmVhciA9IDFlLTM7XFxuXFx0XFx0bmV3IFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdChjb250ZXh0LCB7XFxuXFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdHNwZWVkWm9vbTogY29udGV4dC5jYW1lcmEudHJhbnNmby5kaXN0YW5jZSAqIDFlLTMsXFxuXFx0XFx0XFx0Z2VvOiB7XFxuXFx0XFx0XFx0XFx0bWluTGF0OiB0Z2RDYWxjRGVnVG9SYWQoLTYwKSxcXG5cXHRcXHRcXHRcXHRtYXhMYXQ6IHRnZENhbGNEZWdUb1JhZCg2MCksXFxuXFx0XFx0XFx0fSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBjbGVhciA9IG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xcblxcdFxcdFxcdGNvbG9yOiBbMC4zLCAwLjM1LCAwLjQsIDFdLFxcblxcdFxcdFxcdGRlcHRoOiAxLFxcblxcdFxcdH0pO1xcblxcdFxcdGNvbnN0IHNlZ21lbnRzID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50cyhjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGF0YXNldDogZGF0YS5tYWtlRGF0YXNldCxcXG5cXHRcXHRcXHRyb3VuZG5lc3M6IDYsXFxuXFx0XFx0XFx0bWluUmFkaXVzOiAwLjIsXFxuXFx0XFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoKSxcXG5cXHRcXHR9KTtcXG5cXHRcXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtjbGVhciwgc2VnbWVudHNdLFxcblxcdFxcdH0pO1xcblxcdFxcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XFxuXFx0XFx0Y29udGV4dC5wYWludCgpO1xcblxcdH0gY2F0Y2ggKGV4KSB7XFxuXFx0XFx0Y29uc29sZS5lcnJvcihcXFwiRXJyb3IgaW4gbmV1cm9uIGRlbW8hXFxcIiwgZXgpO1xcblxcdH1cXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxWaWV3XFxuXFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdGFzc2V0cz17e1xcblxcdFxcdFxcdFxcdHRleHQ6IHtcXG5cXHRcXHRcXHRcXHRcXHRzd2M6IE5ldXJvblVSTCxcXG5cXHRcXHRcXHRcXHR9LFxcblxcdFxcdFxcdH19XFxuXFx0XFx0Lz5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dGdkQ2FsY0RlZ1RvUmFkLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkTWF0ZXJpYWxEaWZmdXNlLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJTZWdtZW50cyxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IHR5cGUgQXNzZXRzIH0gZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG5pbXBvcnQgTmV1cm9uVVJMIGZyb20gXCIuL0FBMDYyMi5zd2NcIjtcbmltcG9ydCB7IG1ha2VTZWdtZW50c0RhdGEgfSBmcm9tIFwiLi9zd2NcIjtcblxuZnVuY3Rpb24gaW5pdChjb250ZXh0OiBUZ2RDb250ZXh0LCBhc3NldHM6IEFzc2V0cykge1xuXHR0cnkge1xuXHRcdC8vICNiZWdpblxuXHRcdGNvbnN0IHsgZGF0YSwgY2VudGVyLCBiYm94IH0gPSBtYWtlU2VnbWVudHNEYXRhKGFzc2V0cy50ZXh0LnN3Yyk7XG5cdFx0Y29udGV4dC5jYW1lcmEudHJhbnNmby5wb3NpdGlvbiA9IGNlbnRlcjtcblx0XHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlID0gTWF0aC5tYXgoYmJveC54LCBiYm94LnksIGJib3gueik7XG5cdFx0Y29udGV4dC5jYW1lcmEuZmFyID0gMTAgKiBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlO1xuXHRcdGNvbnRleHQuY2FtZXJhLm5lYXIgPSAxZS0zO1xuXHRcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY29udGV4dCwge1xuXHRcdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHRcdFx0c3BlZWRab29tOiBjb250ZXh0LmNhbWVyYS50cmFuc2ZvLmRpc3RhbmNlICogMWUtMyxcblx0XHRcdGdlbzoge1xuXHRcdFx0XHRtaW5MYXQ6IHRnZENhbGNEZWdUb1JhZCgtNjApLFxuXHRcdFx0XHRtYXhMYXQ6IHRnZENhbGNEZWdUb1JhZCg2MCksXG5cdFx0XHR9LFxuXHRcdH0pO1xuXHRcdGNvbnN0IGNsZWFyID0gbmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XG5cdFx0XHRjb2xvcjogWzAuMywgMC4zNSwgMC40LCAxXSxcblx0XHRcdGRlcHRoOiAxLFxuXHRcdH0pO1xuXHRcdGNvbnN0IHNlZ21lbnRzID0gbmV3IFRnZFBhaW50ZXJTZWdtZW50cyhjb250ZXh0LCB7XG5cdFx0XHRkYXRhc2V0OiBkYXRhLm1ha2VEYXRhc2V0LFxuXHRcdFx0cm91bmRuZXNzOiA2LFxuXHRcdFx0bWluUmFkaXVzOiAwLjIsXG5cdFx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRGlmZnVzZSgpLFxuXHRcdH0pO1xuXHRcdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxuXHRcdFx0Y2hpbGRyZW46IFtjbGVhciwgc2VnbWVudHNdLFxuXHRcdH0pO1xuXHRcdGNvbnRleHQuYWRkKGNsZWFyLCBzdGF0ZSk7XG5cdFx0Y29udGV4dC5wYWludCgpO1xuXHRcdC8vICNlbmRcblx0fSBjYXRjaCAoZXgpIHtcblx0XHRjb25zb2xlLmVycm9yKFwiRXJyb3IgaW4gbmV1cm9uIGRlbW8hXCIsIGV4KTtcblx0fVxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gKFxuXHRcdDxWaWV3XG5cdFx0XHRnaXptb1xuXHRcdFx0b25SZWFkeT17aW5pdH1cblx0XHRcdGFzc2V0cz17e1xuXHRcdFx0XHR0ZXh0OiB7XG5cdFx0XHRcdFx0c3djOiBOZXVyb25VUkwsXG5cdFx0XHRcdH0sXG5cdFx0XHR9fVxuXHRcdC8+XG5cdCk7XG59XG4iLCJpbXBvcnQge1xuXHR0eXBlIEFycmF5TnVtYmVyMixcblx0dHlwZSBBcnJheU51bWJlcjQsXG5cdFRnZFBhaW50ZXJTZWdtZW50c0RhdGEsXG5cdFRnZFZlYzMsXG5cdFRnZFZlYzQsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gbWFrZVNlZ21lbnRzRGF0YShzd2M6IHN0cmluZyk6IHtcblx0ZGF0YTogVGdkUGFpbnRlclNlZ21lbnRzRGF0YTtcblx0Y2VudGVyOiBUZ2RWZWMzO1xuXHRiYm94OiBUZ2RWZWMzO1xufSB7XG5cdGNvbnN0IGJib3ggPSBuZXcgVGdkVmVjMygpO1xuXHRjb25zdCBzb21hUG9pbnRzOiBQb2ludFtdID0gW107XG5cdGNvbnN0IGRhdGEgPSBuZXcgVGdkUGFpbnRlclNlZ21lbnRzRGF0YSgpO1xuXHRjb25zdCBwb2ludHMgPSBuZXcgTWFwPG51bWJlciwgUG9pbnQ+KCk7XG5cdGxldCBtYXhEaXN0YW5jZSA9IDA7XG5cdGZvciAoY29uc3QgcmF3TGluZSBvZiBmb3JFYWNoTGluZShzd2MpKSB7XG5cdFx0Y29uc3QgbGluZSA9IHN0cmlwQ29tbWVudChyYXdMaW5lKTtcblx0XHRjb25zdCBpdGVtcyA9IGxpbmUuc3BsaXQoL1xccysvKTtcblx0XHRpZiAoaXRlbXMubGVuZ3RoIDwgNykgY29udGludWU7XG5cblx0XHRjb25zdCBbaW5kZXgsIHR5cGUsIHgsIHksIHosIHJhZGl1cywgcGFyZW50XSA9IGl0ZW1zLm1hcCgocykgPT4gTnVtYmVyKHMpKTtcblx0XHRjb25zdCBCOiBQb2ludCA9IHtcblx0XHRcdHh5enI6IFt4LCB5LCB6LCByYWRpdXMgKiAwLjJdLFxuXHRcdFx0dXY6IFtub3JtYWxpemVUeXBlKHR5cGUpLCAwXSxcblx0XHRcdGluZmx1ZW5jZTogaW5kZXggPT09IDAgPyAwIDogMSxcblx0XHRcdHBhcmVudCxcblx0XHR9O1xuXHRcdHBvaW50cy5zZXQoaW5kZXgsIEIpO1xuXHRcdGNvbnN0IEEgPSBwb2ludHMuZ2V0KHBhcmVudCk7XG5cdFx0aWYgKEEpIHtcblx0XHRcdGNvbnN0IFt4eCwgeXksIHp6XSA9IEEueHl6cjtcblx0XHRcdC8vIENvbXB1dGluZyBkaXN0YW5jZS5cblx0XHRcdGNvbnN0IGRpc3RhbmNlID0gTWF0aC5zcXJ0KFxuXHRcdFx0XHQoeCAtIHh4KSAqICh4IC0geHgpICsgKHkgLSB5eSkgKiAoeSAtIHl5KSArICh6IC0genopICogKHogLSB6eiksXG5cdFx0XHQpO1xuXHRcdFx0Qi51dlsxXSA9IEEudXZbMV0gKyBkaXN0YW5jZTtcblx0XHRcdG1heERpc3RhbmNlID0gTWF0aC5tYXgobWF4RGlzdGFuY2UsIEIudXZbMV0pO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHQvLyBCIGlzIHBhcnQgb2YgdGhlIHNvbWFcblx0XHRcdHNvbWFQb2ludHMucHVzaChCKTtcblx0XHR9XG5cdH1cblx0Y29uc3QgY2VudGVyID0gbmV3IFRnZFZlYzMoKTtcblx0aWYgKHNvbWFQb2ludHMubGVuZ3RoID4gMCkge1xuXHRcdGZvciAoY29uc3QgcCBvZiBzb21hUG9pbnRzKSB7XG5cdFx0XHRjZW50ZXIuYWRkKHAueHl6cik7XG5cdFx0fVxuXHRcdGNlbnRlci5zY2FsZSgxIC8gc29tYVBvaW50cy5sZW5ndGgpO1xuXHR9XG5cdGNvbnN0IGludmVyc2VNYXhEaXN0YW5jZSA9IDEgLyBtYXhEaXN0YW5jZTtcblx0Zm9yIChjb25zdCBCIG9mIHBvaW50cy52YWx1ZXMoKSkge1xuXHRcdEIudXZbMV0gKj0gaW52ZXJzZU1heERpc3RhbmNlO1xuXHRcdGNvbnN0IEEgPSBwb2ludHMuZ2V0KEIucGFyZW50KTtcblx0XHRpZiAoQSkge1xuXHRcdFx0ZGF0YS5hZGQoQS54eXpyLCBCLnh5enIsIEEudXYsIEIudXYsIEEuaW5mbHVlbmNlLCBCLmluZmx1ZW5jZSk7XG5cdFx0XHRjb25zdCBbeCwgeSwgel0gPSBCLnh5enI7XG5cdFx0XHRiYm94LnggPSBNYXRoLm1heChiYm94LngsIE1hdGguYWJzKGNlbnRlci54IC0geCkpO1xuXHRcdFx0YmJveC55ID0gTWF0aC5tYXgoYmJveC55LCBNYXRoLmFicyhjZW50ZXIueSAtIHkpKTtcblx0XHRcdGJib3gueiA9IE1hdGgubWF4KGJib3gueiwgTWF0aC5hYnMoY2VudGVyLnogLSB6KSk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdC8vIFRoaXMgcG9pbnQgaXMgcGFydCBvZiB0aGUgc29tYS5cblx0XHR9XG5cdH1cblx0cmV0dXJuIHsgZGF0YSwgY2VudGVyLCBiYm94IH07XG59XG5cbmludGVyZmFjZSBQb2ludCB7XG5cdHh5enI6IEFycmF5TnVtYmVyNDtcblx0dXY6IEFycmF5TnVtYmVyMjtcblx0aW5mbHVlbmNlOiBudW1iZXI7XG5cdHBhcmVudDogbnVtYmVyO1xufVxuXG4vKipcbiAqIEdlbmVyYXRvciB0byBpdGVyYXRlIG9uIGVhY2ggbGluZXMgb2YgYSBiaWcgc3RyaW5nIGNvbnRlbnQuXG4gKi9cbmNvbnN0IGZvckVhY2hMaW5lID0gZnVuY3Rpb24qIChjb250ZW50OiBzdHJpbmcpIHtcblx0Y29uc3QgbGVuID0gY29udGVudC5sZW5ndGg7XG5cdGxldCBpbmRleCA9IDA7XG5cdGxldCBjdXJzb3IgPSAwO1xuXHR3aGlsZSAoaW5kZXggPiAtMSAmJiBpbmRleCA8IGxlbikge1xuXHRcdGluZGV4ID0gY29udGVudC5pbmRleE9mKFwiXFxuXCIsIGN1cnNvcik7XG5cdFx0aWYgKGluZGV4IDwgMCkgYnJlYWs7XG5cblx0XHR5aWVsZCBjb250ZW50LnN1YnN0cmluZyhjdXJzb3IsIGluZGV4KS50cmltKCk7XG5cdFx0Y3Vyc29yID0gaW5kZXggKyAxO1xuXHR9XG5cdHJldHVybiBjb250ZW50LnN1YnN0cmluZyhjdXJzb3IpLnRyaW0oKTtcbn07XG5cbmZ1bmN0aW9uIHN0cmlwQ29tbWVudChsaW5lOiBzdHJpbmcpOiBzdHJpbmcge1xuXHRjb25zdCBwb3MgPSBsaW5lLmluZGV4T2YoXCIjXCIpO1xuXHRpZiAocG9zIDwgMCkgcmV0dXJuIGxpbmU7XG5cblx0cmV0dXJuIGxpbmUuc3Vic3RyaW5nKDAsIHBvcykudHJpbSgpO1xufVxuXG4vKipcbiAqIFRoZXJlIGFyZSA0IHJlYWwgdHlwZXMgKHNvbWEsIGF4b24sIGFwaWNhbCBkZW5kcml0ZSBhbmQgYmFzYWwgZGVuZHJpdGUpLlxuICogV2UgdXNlIGEgZmlmdGggb25lIGZvciB1bmtub3duIHR5cGVzLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVUeXBlKHR5cGU6IG51bWJlcik6IG51bWJlciB7XG5cdGNvbnN0IGZhY3RvciA9IDEgLyA1O1xuXHRzd2l0Y2ggKHR5cGUpIHtcblx0XHRjYXNlIDE6XG5cdFx0XHRyZXR1cm4gMC41ICogZmFjdG9yO1xuXHRcdGNhc2UgMjpcblx0XHRcdHJldHVybiAxLjUgKiBmYWN0b3I7XG5cdFx0Y2FzZSAzOlxuXHRcdFx0cmV0dXJuIDIuNSAqIGZhY3Rvcjtcblx0XHRjYXNlIDQ6XG5cdFx0XHRyZXR1cm4gMy41ICogZmFjdG9yO1xuXHRcdGRlZmF1bHQ6XG5cdFx0XHRyZXR1cm4gNC41ICogZmFjdG9yO1xuXHR9XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsInRnZENhbGNEZWdUb1JhZCIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsIlRnZE1hdGVyaWFsRGlmZnVzZSIsIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJTZWdtZW50cyIsIlRnZFBhaW50ZXJTdGF0ZSIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiTmV1cm9uVVJMIiwibWFrZVNlZ21lbnRzRGF0YSIsImluaXQiLCJjb250ZXh0IiwiYXNzZXRzIiwiX21ha2VTZWdtZW50c0RhdGEiLCJkYXRhIiwiY2VudGVyIiwiYmJveCIsIk1hdGgiLCJjbGVhciIsInNlZ21lbnRzIiwic3RhdGUiLCJleCIsImNvbnNvbGUiLCJUZ2RQYWludGVyU2VnbWVudHNEYXRhIiwiVGdkVmVjMyIsInN3YyIsInNvbWFQb2ludHMiLCJwb2ludHMiLCJNYXAiLCJtYXhEaXN0YW5jZSIsIl9pdGVyYXRvckVycm9yIiwiZm9yRWFjaExpbmUiLCJyYXdMaW5lIiwibGluZSIsInN0cmlwQ29tbWVudCIsIml0ZW1zIiwiX2l0ZW1zX21hcCIsInMiLCJOdW1iZXIiLCJpbmRleCIsInR5cGUiLCJ4IiwieSIsInoiLCJyYWRpdXMiLCJwYXJlbnQiLCJCIiwibm9ybWFsaXplVHlwZSIsIkEiLCJfQV94eXpyIiwieHgiLCJ5eSIsInp6IiwiZGlzdGFuY2UiLCJfaXRlcmF0b3JFcnJvcjEiLCJwIiwiaW52ZXJzZU1heERpc3RhbmNlIiwiX2l0ZXJhdG9yRXJyb3IyIiwiQjEiLCJBMSIsIl9CX3h5enIiLCJ4MSIsInkxIiwiejEiLCJjb250ZW50IiwibGVuIiwiY3Vyc29yIiwicG9zIiwiZmFjdG9yIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwicGFyYW0iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ2pCO0FBRWhDLElBQU1FLFFBQVE7SUFBQyxhQUFZO0FBQW0vQjtBQUM5Z0MsSUFBTUMsT0FBTztBQUVFLFNBQVNDO0lBQ3BCLHFCQUFPOzswQkFDSCxrREFBQztnQkFBSSxXQUFVOzBCQUFZLGdFQUFDSCx3Q0FBSUE7Ozs7Ozs7Ozs7MEJBQ2hDLGtEQUFDRCxxREFBUUE7Z0JBQUMsT0FBT0U7Z0JBQU8sTUFBTUM7Ozs7Ozs7O0FBRXRDOzs7Ozs7Ozs7Ozs7Ozs7QUNMd0I7QUFDa0M7QUFFckI7QUFDSTtBQUV6QyxTQUFTWSxLQUFLQyxPQUFtQixFQUFFQyxNQUFjO0lBQ2hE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