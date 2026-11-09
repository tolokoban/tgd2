"use strict";
(self["webpackChunk_tolokoban_tgd"] = self["webpackChunk_tolokoban_tgd"] || []).push([["src_app_articles_mesh_marching-cubes_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-bd055b"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
92788(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _marching_cubes_demo__rspack_import_2 = __webpack_require__(37221);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tconst options: MakeGeometryFromVolumeOptions = {\n\t\tbboxCorner,\n\t\tbboxSize,\n\t\tvoxelSize: 1 / 16,\n\t\tsdfPoint(x, y, z) {\n\t\t\tconst p: ArrayNumber3 = [x, y, z];\n\t\t\tconst o: ArrayNumber3 = [0, 0.5, 0];\n\t\t\tlet distance = tgdSdfSphere(p, [0, 0, 0], 0.8);\n\t\t\tfor (const sdf of sdfList) {\n\t\t\t\tdistance = Math.min(distance, sdf(p));\n\t\t\t}\n\t\t\treturn distance;\n\t\t},\n\t\tsmoothingLevel: 2,\n\t};\n\tconst geometry = tgdMakeGeometryFromVolume(options);\n\tconst mesh = new TgdPainterMesh(ctx, {\n\t\tgeometry,\n\t\tmaterial: new TgdMaterialFaceOrientation(),\n\t});\n\tconst state = new TgdPainterState(ctx, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [mesh],\n\t});\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, { color: [0.2, 0.2, 0.2, 1], depth: 1 }),\n\t\tstate,\n\t);\n\tctx.paint();"
};
var FULL = "import {\n\ttype ArrayNumber3,\n\ttype ArrayNumber4,\n\ttype MakeGeometryFromVolumeOptions,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterialFaceOrientation,\n\tTgdPainterAxes,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\ttgdCalcDegToRad,\n\ttgdCalcRandom,\n\ttgdMakeGeometryFromVolume,\n\ttgdSdfCapsule,\n\ttgdSdfSphere,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View from \"@/components/demo/Tgd\";\n\ntype Tree = {\n\tpoint: ArrayNumber4;\n\tchildren?: Tree[];\n};\n\nfunction init(ctx: TgdContext) {\n\tctx.camera.fitSpaceAtTarget(12, 12);\n\tnew TgdControllerCameraOrbit(ctx, {\n\t\tinertiaOrbit: 1000,\n\t});\n\tconst tree: Tree = {\n\t\tpoint: [0, 0.5, 0, 0.5],\n\t\tchildren: [\n\t\t\tdendrite(1, 0.5, 85, 0),\n\t\t\tdendrite(1, 0.5, -60, 0),\n\t\t\tdendrite(1, 0.5, -60, 120),\n\t\t\tdendrite(1, 0.5, -60, 240),\n\t\t],\n\t};\n\tconst bbox = computeBBox(tree);\n\tconst bboxCorner = bbox.min;\n\tconst bboxSize: ArrayNumber3 = [\n\t\tbbox.max[0] - bbox.min[0],\n\t\tbbox.max[1] - bbox.min[1],\n\t\tbbox.max[2] - bbox.min[2],\n\t];\n\tconsole.log(\"🐞 [marching-cubes.demo@61] bbox =\", bbox); // @FIXME: Remove this line written on 2026-02-10 at 15:57\n\tconsole.log(\n\t\t\"🐞 [marching-cubes.demo@61] bboxCorner, bboxSize =\",\n\t\tbboxCorner,\n\t\tbboxSize,\n\t); // @FIXME: Remove this line written on 2026-02-10 at 15:56\n\tconst sdfList: Array<(p: ArrayNumber3) => number> = makeListOfSDF(tree);\n\tconst options: MakeGeometryFromVolumeOptions = {\n\t\tbboxCorner,\n\t\tbboxSize,\n\t\tvoxelSize: 1 / 16,\n\t\tsdfPoint(x, y, z) {\n\t\t\tconst p: ArrayNumber3 = [x, y, z];\n\t\t\tconst o: ArrayNumber3 = [0, 0.5, 0];\n\t\t\tlet distance = tgdSdfSphere(p, [0, 0, 0], 0.8);\n\t\t\tfor (const sdf of sdfList) {\n\t\t\t\tdistance = Math.min(distance, sdf(p));\n\t\t\t}\n\t\t\treturn distance;\n\t\t},\n\t\tsmoothingLevel: 2,\n\t};\n\tconst geometry = tgdMakeGeometryFromVolume(options);\n\tconst mesh = new TgdPainterMesh(ctx, {\n\t\tgeometry,\n\t\tmaterial: new TgdMaterialFaceOrientation(),\n\t});\n\tconst state = new TgdPainterState(ctx, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [mesh],\n\t});\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, { color: [0.2, 0.2, 0.2, 1], depth: 1 }),\n\t\tstate,\n\t);\n\tctx.paint();\n\tstate.add(new TgdPainterAxes(ctx, { scale: 2 }));\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} gizmo options={{ alpha: false }} />;\n}\n\nfunction makeListOfSDF(tree: Tree): ((p: ArrayNumber3) => number)[] {\n\tconst sdfList: ((p: ArrayNumber3) => number)[] = [];\n\trecursiveListOfSDF(tree, sdfList);\n\treturn sdfList;\n}\n\nfunction recursiveListOfSDF(\n\t{ point, children }: Tree,\n\tsdfList: ((p: ArrayNumber3) => number)[],\n) {\n\tif (!children) return;\n\n\tconst [x0, y0, z0, r0] = point;\n\tfor (const child of children) {\n\t\tconst [x1, y1, z1, r1] = child.point;\n\t\tconst sdf = (p: ArrayNumber3) =>\n\t\t\ttgdSdfCapsule(p, [x0, y0, z0], [x1, y1, z1], r0, r1);\n\t\tsdfList.push(sdf);\n\t\trecursiveListOfSDF(child, sdfList);\n\t}\n}\n\ninterface BBox {\n\tmin: ArrayNumber3;\n\tmax: ArrayNumber3;\n}\n\nfunction computeBBox(tree: Tree): BBox {\n\tconst fringe = [tree];\n\tconst min: ArrayNumber3 = [\n\t\tNumber.POSITIVE_INFINITY,\n\t\tNumber.POSITIVE_INFINITY,\n\t\tNumber.POSITIVE_INFINITY,\n\t];\n\tconst max: ArrayNumber3 = [\n\t\tNumber.NEGATIVE_INFINITY,\n\t\tNumber.NEGATIVE_INFINITY,\n\t\tNumber.NEGATIVE_INFINITY,\n\t];\n\twhile (fringe.length > 0) {\n\t\tconst item = fringe.pop();\n\t\tif (!item) continue;\n\n\t\tconst [x, y, z, r0] = item.point;\n\t\tconsole.log(\"🐞 [marching-cubes.demo@150] x, y, z =\", x, y, z); // @FIXME: Remove this line written on 2026-02-10 at 16:02\n\t\tconst r = r0 * 1.1;\n\t\tmin[0] = Math.min(min[0], x - r);\n\t\tmax[0] = Math.max(min[0], x + r);\n\t\tmin[1] = Math.min(min[1], y - r);\n\t\tmax[1] = Math.max(min[1], y + r);\n\t\tmin[2] = Math.min(min[2], z - r);\n\t\tmax[2] = Math.max(min[2], z + r);\n\t\tif (item.children) fringe.push(...item.children);\n\t}\n\treturn { min, max };\n}\n\nfunction dendrite(\n\tlength: number,\n\tradius: number,\n\tlat: number,\n\tlng: number,\n\tx = 0,\n\ty = 0,\n\tz = 0,\n): Tree {\n\tconst radius2 = radius * tgdCalcRandom(0.5, 1.1);\n\tconst lat0 = lat + tgdCalcRandom(-30, 30);\n\tconst lng0 = lng + tgdCalcRandom(-30, 30);\n\tconst latAng = tgdCalcDegToRad(lat0);\n\tconst lngAng = tgdCalcDegToRad(lng0);\n\tconst vy = Math.sin(latAng);\n\tconst r = Math.cos(latAng);\n\tconst vx = r * Math.cos(lngAng);\n\tconst vz = r * Math.sin(lngAng);\n\tconst x2 = x + vx * length;\n\tconst y2 = y + vy * length;\n\tconst z2 = z + vz * length;\n\tconst tree: Tree = {\n\t\tpoint: [x, y, z, radius],\n\t\tchildren: [],\n\t};\n\tif (radius2 > 0.1) {\n\t\tconst count = Math.max(1, Math.floor(tgdCalcRandom(0, 3)));\n\t\tfor (let loop = 0; loop < count; loop++) {\n\t\t\ttree.children?.push(\n\t\t\t\tdendrite(\n\t\t\t\t\tlength * tgdCalcRandom(0.5, 1.1),\n\t\t\t\t\tradius2,\n\t\t\t\t\tlat0 + tgdCalcRandom(-30, 30),\n\t\t\t\t\tlng0 + tgdCalcRandom(-30, 30),\n\t\t\t\t\tx2,\n\t\t\t\t\ty2,\n\t\t\t\t\tz2,\n\t\t\t\t),\n\t\t\t);\n\t\t}\n\t}\n\treturn tree;\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_marching_cubes_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/_/marching-cubes/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/_/marching-cubes/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/_/marching-cubes/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
37221(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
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
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}



function init(ctx) {
    ctx.camera.fitSpaceAtTarget(12, 12);
    new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(ctx, {
        inertiaOrbit: 1000
    });
    var tree = {
        point: [
            0,
            0.5,
            0,
            0.5
        ],
        children: [
            dendrite(1, 0.5, 85, 0),
            dendrite(1, 0.5, -60, 0),
            dendrite(1, 0.5, -60, 120),
            dendrite(1, 0.5, -60, 240)
        ]
    };
    var bbox = computeBBox(tree);
    var bboxCorner = bbox.min;
    var bboxSize = [
        bbox.max[0] - bbox.min[0],
        bbox.max[1] - bbox.min[1],
        bbox.max[2] - bbox.min[2]
    ];
    console.log("🐞 [marching-cubes.demo@61] bbox =", bbox); // @FIXME: Remove this line written on 2026-02-10 at 15:57
    console.log("🐞 [marching-cubes.demo@61] bboxCorner, bboxSize =", bboxCorner, bboxSize); // @FIXME: Remove this line written on 2026-02-10 at 15:56
    var sdfList = makeListOfSDF(tree);
    // #begin Initializing WebGL
    var options = {
        bboxCorner: bboxCorner,
        bboxSize: bboxSize,
        voxelSize: 1 / 16,
        sdfPoint: function sdfPoint(x, y, z) {
            var p = [
                x,
                y,
                z
            ];
            var o = [
                0,
                0.5,
                0
            ];
            var distance = (0,_tolokoban_tgd__rspack_import_1.tgdSdfSphere)(p, [
                0,
                0,
                0
            ], 0.8);
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = sdfList[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var sdf = _step.value;
                    distance = Math.min(distance, sdf(p));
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
            return distance;
        },
        smoothingLevel: 2
    };
    var geometry = (0,_tolokoban_tgd__rspack_import_1.tgdMakeGeometryFromVolume)(options);
    var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(ctx, {
        geometry: geometry,
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialFaceOrientation()
    });
    var state = new _tolokoban_tgd__rspack_import_1.TgdPainterState(ctx, {
        depth: _tolokoban_tgd__rspack_import_1.webglPresetDepth.less,
        children: [
            mesh
        ]
    });
    ctx.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(ctx, {
        color: [
            0.2,
            0.2,
            0.2,
            1
        ],
        depth: 1
    }), state);
    ctx.paint();
    // #end
    state.add(new _tolokoban_tgd__rspack_import_1.TgdPainterAxes(ctx, {
        scale: 2
    }));
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
        onReady: init,
        gizmo: true,
        options: {
            alpha: false
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/_/marching-cubes/marching-cubes.demo.tsx",
        lineNumber: 90,
        columnNumber: 9
    }, this);
}
function makeListOfSDF(tree) {
    var sdfList = [];
    recursiveListOfSDF(tree, sdfList);
    return sdfList;
}
function recursiveListOfSDF(param, sdfList) {
    var point = param.point, children = param.children;
    if (!children) return;
    var _point = _sliced_to_array(point, 4), x0 = _point[0], y0 = _point[1], z0 = _point[2], r0 = _point[3];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        var _loop = function() {
            var child = _step.value;
            var _child_point = _sliced_to_array(child.point, 4), x1 = _child_point[0], y1 = _child_point[1], z1 = _child_point[2], r1 = _child_point[3];
            var sdf = function sdf(p) {
                return (0,_tolokoban_tgd__rspack_import_1.tgdSdfCapsule)(p, [
                    x0,
                    y0,
                    z0
                ], [
                    x1,
                    y1,
                    z1
                ], r0, r1);
            };
            sdfList.push(sdf);
            recursiveListOfSDF(child, sdfList);
        };
        for(var _iterator = children[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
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
}
function computeBBox(tree) {
    var fringe = [
        tree
    ];
    var min = [
        Number.POSITIVE_INFINITY,
        Number.POSITIVE_INFINITY,
        Number.POSITIVE_INFINITY
    ];
    var max = [
        Number.NEGATIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
        Number.NEGATIVE_INFINITY
    ];
    while(fringe.length > 0){
        var _fringe;
        var item = fringe.pop();
        if (!item) continue;
        var _item_point = _sliced_to_array(item.point, 4), x = _item_point[0], y = _item_point[1], z = _item_point[2], r0 = _item_point[3];
        console.log("🐞 [marching-cubes.demo@150] x, y, z =", x, y, z); // @FIXME: Remove this line written on 2026-02-10 at 16:02
        var r = r0 * 1.1;
        min[0] = Math.min(min[0], x - r);
        max[0] = Math.max(min[0], x + r);
        min[1] = Math.min(min[1], y - r);
        max[1] = Math.max(min[1], y + r);
        min[2] = Math.min(min[2], z - r);
        max[2] = Math.max(min[2], z + r);
        if (item.children) (_fringe = fringe).push.apply(_fringe, _to_consumable_array(item.children));
    }
    return {
        min: min,
        max: max
    };
}
function dendrite(length, radius, lat, lng) {
    var x = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, y = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : 0, z = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 0;
    var radius2 = radius * (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(0.5, 1.1);
    var lat0 = lat + (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(-30, 30);
    var lng0 = lng + (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(-30, 30);
    var latAng = (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(lat0);
    var lngAng = (0,_tolokoban_tgd__rspack_import_1.tgdCalcDegToRad)(lng0);
    var vy = Math.sin(latAng);
    var r = Math.cos(latAng);
    var vx = r * Math.cos(lngAng);
    var vz = r * Math.sin(lngAng);
    var x2 = x + vx * length;
    var y2 = y + vy * length;
    var z2 = z + vz * length;
    var tree = {
        point: [
            x,
            y,
            z,
            radius
        ],
        children: []
    };
    if (radius2 > 0.1) {
        var count = Math.max(1, Math.floor((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(0, 3)));
        for(var loop = 0; loop < count; loop++){
            var _tree_children;
            (_tree_children = tree.children) === null || _tree_children === void 0 ? void 0 : _tree_children.push(dendrite(length * (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(0.5, 1.1), radius2, lat0 + (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(-30, 30), lng0 + (0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom)(-30, 30), x2, y2, z2));
        }
    }
    return tree;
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
68859(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _marching_cubes__rspack_import_1 = __webpack_require__(92788);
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
                children: "Marching cubes"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_marching_cubes__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "You can see how to create the 256 configurations for marching cubes\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "#/articles/mesh/volume-to-mesh",
                        children: "here"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx",
                        lineNumber: 10,
                        columnNumber: 1
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/marching-cubes/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXJjaGluZy1jdWJlc19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC1iZDA1NWIuMTQzYWFlZjlmN2I2ZTNlYS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL0B0b2xva29iYW4vdGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWFyY2hpbmctY3ViZXMvXy9tYXJjaGluZy1jdWJlcy9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL21lc2gvbWFyY2hpbmctY3ViZXMvXy9tYXJjaGluZy1jdWJlcy9tYXJjaGluZy1jdWJlcy5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXJjaGluZy1jdWJlcy9wYWdlLm1keCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL25vZGVfbW9kdWxlcy9AbWR4LWpzL3JlYWN0L2xpYi9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vbWFyY2hpbmctY3ViZXMuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiSW5pdGlhbGl6aW5nIFdlYkdMXCI6XCJcXHRjb25zdCBvcHRpb25zOiBNYWtlR2VvbWV0cnlGcm9tVm9sdW1lT3B0aW9ucyA9IHtcXG5cXHRcXHRiYm94Q29ybmVyLFxcblxcdFxcdGJib3hTaXplLFxcblxcdFxcdHZveGVsU2l6ZTogMSAvIDE2LFxcblxcdFxcdHNkZlBvaW50KHgsIHksIHopIHtcXG5cXHRcXHRcXHRjb25zdCBwOiBBcnJheU51bWJlcjMgPSBbeCwgeSwgel07XFxuXFx0XFx0XFx0Y29uc3QgbzogQXJyYXlOdW1iZXIzID0gWzAsIDAuNSwgMF07XFxuXFx0XFx0XFx0bGV0IGRpc3RhbmNlID0gdGdkU2RmU3BoZXJlKHAsIFswLCAwLCAwXSwgMC44KTtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHNkZiBvZiBzZGZMaXN0KSB7XFxuXFx0XFx0XFx0XFx0ZGlzdGFuY2UgPSBNYXRoLm1pbihkaXN0YW5jZSwgc2RmKHApKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0cmV0dXJuIGRpc3RhbmNlO1xcblxcdFxcdH0sXFxuXFx0XFx0c21vb3RoaW5nTGV2ZWw6IDIsXFxuXFx0fTtcXG5cXHRjb25zdCBnZW9tZXRyeSA9IHRnZE1ha2VHZW9tZXRyeUZyb21Wb2x1bWUob3B0aW9ucyk7XFxuXFx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjdHgsIHtcXG5cXHRcXHRnZW9tZXRyeSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKCksXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0Y2hpbGRyZW46IFttZXNoXSxcXG5cXHR9KTtcXG5cXHRjdHguYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY3R4LCB7IGNvbG9yOiBbMC4yLCAwLjIsIDAuMiwgMV0sIGRlcHRoOiAxIH0pLFxcblxcdFxcdHN0YXRlLFxcblxcdCk7XFxuXFx0Y3R4LnBhaW50KCk7XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgQXJyYXlOdW1iZXIzLFxcblxcdHR5cGUgQXJyYXlOdW1iZXI0LFxcblxcdHR5cGUgTWFrZUdlb21ldHJ5RnJvbVZvbHVtZU9wdGlvbnMsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcXG5cXHRUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbixcXG5cXHRUZ2RQYWludGVyQXhlcyxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdHRnZENhbGNEZWdUb1JhZCxcXG5cXHR0Z2RDYWxjUmFuZG9tLFxcblxcdHRnZE1ha2VHZW9tZXRyeUZyb21Wb2x1bWUsXFxuXFx0dGdkU2RmQ2Fwc3VsZSxcXG5cXHR0Z2RTZGZTcGhlcmUsXFxuXFx0d2ViZ2xQcmVzZXREZXB0aCxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIjtcXG5cXG5pbXBvcnQgVmlldyBmcm9tIFxcXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcXFwiO1xcblxcbnR5cGUgVHJlZSA9IHtcXG5cXHRwb2ludDogQXJyYXlOdW1iZXI0O1xcblxcdGNoaWxkcmVuPzogVHJlZVtdO1xcbn07XFxuXFxuZnVuY3Rpb24gaW5pdChjdHg6IFRnZENvbnRleHQpIHtcXG5cXHRjdHguY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoMTIsIDEyKTtcXG5cXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGN0eCwge1xcblxcdFxcdGluZXJ0aWFPcmJpdDogMTAwMCxcXG5cXHR9KTtcXG5cXHRjb25zdCB0cmVlOiBUcmVlID0ge1xcblxcdFxcdHBvaW50OiBbMCwgMC41LCAwLCAwLjVdLFxcblxcdFxcdGNoaWxkcmVuOiBbXFxuXFx0XFx0XFx0ZGVuZHJpdGUoMSwgMC41LCA4NSwgMCksXFxuXFx0XFx0XFx0ZGVuZHJpdGUoMSwgMC41LCAtNjAsIDApLFxcblxcdFxcdFxcdGRlbmRyaXRlKDEsIDAuNSwgLTYwLCAxMjApLFxcblxcdFxcdFxcdGRlbmRyaXRlKDEsIDAuNSwgLTYwLCAyNDApLFxcblxcdFxcdF0sXFxuXFx0fTtcXG5cXHRjb25zdCBiYm94ID0gY29tcHV0ZUJCb3godHJlZSk7XFxuXFx0Y29uc3QgYmJveENvcm5lciA9IGJib3gubWluO1xcblxcdGNvbnN0IGJib3hTaXplOiBBcnJheU51bWJlcjMgPSBbXFxuXFx0XFx0YmJveC5tYXhbMF0gLSBiYm94Lm1pblswXSxcXG5cXHRcXHRiYm94Lm1heFsxXSAtIGJib3gubWluWzFdLFxcblxcdFxcdGJib3gubWF4WzJdIC0gYmJveC5taW5bMl0sXFxuXFx0XTtcXG5cXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbbWFyY2hpbmctY3ViZXMuZGVtb0A2MV0gYmJveCA9XFxcIiwgYmJveCk7IC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDItMTAgYXQgMTU6NTdcXG5cXHRjb25zb2xlLmxvZyhcXG5cXHRcXHRcXFwi8J+QniBbbWFyY2hpbmctY3ViZXMuZGVtb0A2MV0gYmJveENvcm5lciwgYmJveFNpemUgPVxcXCIsXFxuXFx0XFx0YmJveENvcm5lcixcXG5cXHRcXHRiYm94U2l6ZSxcXG5cXHQpOyAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTAyLTEwIGF0IDE1OjU2XFxuXFx0Y29uc3Qgc2RmTGlzdDogQXJyYXk8KHA6IEFycmF5TnVtYmVyMykgPT4gbnVtYmVyPiA9IG1ha2VMaXN0T2ZTREYodHJlZSk7XFxuXFx0Y29uc3Qgb3B0aW9uczogTWFrZUdlb21ldHJ5RnJvbVZvbHVtZU9wdGlvbnMgPSB7XFxuXFx0XFx0YmJveENvcm5lcixcXG5cXHRcXHRiYm94U2l6ZSxcXG5cXHRcXHR2b3hlbFNpemU6IDEgLyAxNixcXG5cXHRcXHRzZGZQb2ludCh4LCB5LCB6KSB7XFxuXFx0XFx0XFx0Y29uc3QgcDogQXJyYXlOdW1iZXIzID0gW3gsIHksIHpdO1xcblxcdFxcdFxcdGNvbnN0IG86IEFycmF5TnVtYmVyMyA9IFswLCAwLjUsIDBdO1xcblxcdFxcdFxcdGxldCBkaXN0YW5jZSA9IHRnZFNkZlNwaGVyZShwLCBbMCwgMCwgMF0sIDAuOCk7XFxuXFx0XFx0XFx0Zm9yIChjb25zdCBzZGYgb2Ygc2RmTGlzdCkge1xcblxcdFxcdFxcdFxcdGRpc3RhbmNlID0gTWF0aC5taW4oZGlzdGFuY2UsIHNkZihwKSk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdFxcdHJldHVybiBkaXN0YW5jZTtcXG5cXHRcXHR9LFxcblxcdFxcdHNtb290aGluZ0xldmVsOiAyLFxcblxcdH07XFxuXFx0Y29uc3QgZ2VvbWV0cnkgPSB0Z2RNYWtlR2VvbWV0cnlGcm9tVm9sdW1lKG9wdGlvbnMpO1xcblxcdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7XFxuXFx0XFx0Z2VvbWV0cnksXFxuXFx0XFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbigpLFxcblxcdH0pO1xcblxcdGNvbnN0IHN0YXRlID0gbmV3IFRnZFBhaW50ZXJTdGF0ZShjdHgsIHtcXG5cXHRcXHRkZXB0aDogd2ViZ2xQcmVzZXREZXB0aC5sZXNzLFxcblxcdFxcdGNoaWxkcmVuOiBbbWVzaF0sXFxuXFx0fSk7XFxuXFx0Y3R4LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGN0eCwgeyBjb2xvcjogWzAuMiwgMC4yLCAwLjIsIDFdLCBkZXB0aDogMSB9KSxcXG5cXHRcXHRzdGF0ZSxcXG5cXHQpO1xcblxcdGN0eC5wYWludCgpO1xcblxcdHN0YXRlLmFkZChuZXcgVGdkUGFpbnRlckF4ZXMoY3R4LCB7IHNjYWxlOiAyIH0pKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gZ2l6bW8gb3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX0gLz47XFxufVxcblxcbmZ1bmN0aW9uIG1ha2VMaXN0T2ZTREYodHJlZTogVHJlZSk6ICgocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXIpW10ge1xcblxcdGNvbnN0IHNkZkxpc3Q6ICgocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXIpW10gPSBbXTtcXG5cXHRyZWN1cnNpdmVMaXN0T2ZTREYodHJlZSwgc2RmTGlzdCk7XFxuXFx0cmV0dXJuIHNkZkxpc3Q7XFxufVxcblxcbmZ1bmN0aW9uIHJlY3Vyc2l2ZUxpc3RPZlNERihcXG5cXHR7IHBvaW50LCBjaGlsZHJlbiB9OiBUcmVlLFxcblxcdHNkZkxpc3Q6ICgocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXIpW10sXFxuKSB7XFxuXFx0aWYgKCFjaGlsZHJlbikgcmV0dXJuO1xcblxcblxcdGNvbnN0IFt4MCwgeTAsIHowLCByMF0gPSBwb2ludDtcXG5cXHRmb3IgKGNvbnN0IGNoaWxkIG9mIGNoaWxkcmVuKSB7XFxuXFx0XFx0Y29uc3QgW3gxLCB5MSwgejEsIHIxXSA9IGNoaWxkLnBvaW50O1xcblxcdFxcdGNvbnN0IHNkZiA9IChwOiBBcnJheU51bWJlcjMpID0+XFxuXFx0XFx0XFx0dGdkU2RmQ2Fwc3VsZShwLCBbeDAsIHkwLCB6MF0sIFt4MSwgeTEsIHoxXSwgcjAsIHIxKTtcXG5cXHRcXHRzZGZMaXN0LnB1c2goc2RmKTtcXG5cXHRcXHRyZWN1cnNpdmVMaXN0T2ZTREYoY2hpbGQsIHNkZkxpc3QpO1xcblxcdH1cXG59XFxuXFxuaW50ZXJmYWNlIEJCb3gge1xcblxcdG1pbjogQXJyYXlOdW1iZXIzO1xcblxcdG1heDogQXJyYXlOdW1iZXIzO1xcbn1cXG5cXG5mdW5jdGlvbiBjb21wdXRlQkJveCh0cmVlOiBUcmVlKTogQkJveCB7XFxuXFx0Y29uc3QgZnJpbmdlID0gW3RyZWVdO1xcblxcdGNvbnN0IG1pbjogQXJyYXlOdW1iZXIzID0gW1xcblxcdFxcdE51bWJlci5QT1NJVElWRV9JTkZJTklUWSxcXG5cXHRcXHROdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksXFxuXFx0XFx0TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLFxcblxcdF07XFxuXFx0Y29uc3QgbWF4OiBBcnJheU51bWJlcjMgPSBbXFxuXFx0XFx0TnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLFxcblxcdFxcdE51bWJlci5ORUdBVElWRV9JTkZJTklUWSxcXG5cXHRcXHROdW1iZXIuTkVHQVRJVkVfSU5GSU5JVFksXFxuXFx0XTtcXG5cXHR3aGlsZSAoZnJpbmdlLmxlbmd0aCA+IDApIHtcXG5cXHRcXHRjb25zdCBpdGVtID0gZnJpbmdlLnBvcCgpO1xcblxcdFxcdGlmICghaXRlbSkgY29udGludWU7XFxuXFxuXFx0XFx0Y29uc3QgW3gsIHksIHosIHIwXSA9IGl0ZW0ucG9pbnQ7XFxuXFx0XFx0Y29uc29sZS5sb2coXFxcIvCfkJ4gW21hcmNoaW5nLWN1YmVzLmRlbW9AMTUwXSB4LCB5LCB6ID1cXFwiLCB4LCB5LCB6KTsgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wMi0xMCBhdCAxNjowMlxcblxcdFxcdGNvbnN0IHIgPSByMCAqIDEuMTtcXG5cXHRcXHRtaW5bMF0gPSBNYXRoLm1pbihtaW5bMF0sIHggLSByKTtcXG5cXHRcXHRtYXhbMF0gPSBNYXRoLm1heChtaW5bMF0sIHggKyByKTtcXG5cXHRcXHRtaW5bMV0gPSBNYXRoLm1pbihtaW5bMV0sIHkgLSByKTtcXG5cXHRcXHRtYXhbMV0gPSBNYXRoLm1heChtaW5bMV0sIHkgKyByKTtcXG5cXHRcXHRtaW5bMl0gPSBNYXRoLm1pbihtaW5bMl0sIHogLSByKTtcXG5cXHRcXHRtYXhbMl0gPSBNYXRoLm1heChtaW5bMl0sIHogKyByKTtcXG5cXHRcXHRpZiAoaXRlbS5jaGlsZHJlbikgZnJpbmdlLnB1c2goLi4uaXRlbS5jaGlsZHJlbik7XFxuXFx0fVxcblxcdHJldHVybiB7IG1pbiwgbWF4IH07XFxufVxcblxcbmZ1bmN0aW9uIGRlbmRyaXRlKFxcblxcdGxlbmd0aDogbnVtYmVyLFxcblxcdHJhZGl1czogbnVtYmVyLFxcblxcdGxhdDogbnVtYmVyLFxcblxcdGxuZzogbnVtYmVyLFxcblxcdHggPSAwLFxcblxcdHkgPSAwLFxcblxcdHogPSAwLFxcbik6IFRyZWUge1xcblxcdGNvbnN0IHJhZGl1czIgPSByYWRpdXMgKiB0Z2RDYWxjUmFuZG9tKDAuNSwgMS4xKTtcXG5cXHRjb25zdCBsYXQwID0gbGF0ICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKTtcXG5cXHRjb25zdCBsbmcwID0gbG5nICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKTtcXG5cXHRjb25zdCBsYXRBbmcgPSB0Z2RDYWxjRGVnVG9SYWQobGF0MCk7XFxuXFx0Y29uc3QgbG5nQW5nID0gdGdkQ2FsY0RlZ1RvUmFkKGxuZzApO1xcblxcdGNvbnN0IHZ5ID0gTWF0aC5zaW4obGF0QW5nKTtcXG5cXHRjb25zdCByID0gTWF0aC5jb3MobGF0QW5nKTtcXG5cXHRjb25zdCB2eCA9IHIgKiBNYXRoLmNvcyhsbmdBbmcpO1xcblxcdGNvbnN0IHZ6ID0gciAqIE1hdGguc2luKGxuZ0FuZyk7XFxuXFx0Y29uc3QgeDIgPSB4ICsgdnggKiBsZW5ndGg7XFxuXFx0Y29uc3QgeTIgPSB5ICsgdnkgKiBsZW5ndGg7XFxuXFx0Y29uc3QgejIgPSB6ICsgdnogKiBsZW5ndGg7XFxuXFx0Y29uc3QgdHJlZTogVHJlZSA9IHtcXG5cXHRcXHRwb2ludDogW3gsIHksIHosIHJhZGl1c10sXFxuXFx0XFx0Y2hpbGRyZW46IFtdLFxcblxcdH07XFxuXFx0aWYgKHJhZGl1czIgPiAwLjEpIHtcXG5cXHRcXHRjb25zdCBjb3VudCA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCAzKSkpO1xcblxcdFxcdGZvciAobGV0IGxvb3AgPSAwOyBsb29wIDwgY291bnQ7IGxvb3ArKykge1xcblxcdFxcdFxcdHRyZWUuY2hpbGRyZW4/LnB1c2goXFxuXFx0XFx0XFx0XFx0ZGVuZHJpdGUoXFxuXFx0XFx0XFx0XFx0XFx0bGVuZ3RoICogdGdkQ2FsY1JhbmRvbSgwLjUsIDEuMSksXFxuXFx0XFx0XFx0XFx0XFx0cmFkaXVzMixcXG5cXHRcXHRcXHRcXHRcXHRsYXQwICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKSxcXG5cXHRcXHRcXHRcXHRcXHRsbmcwICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKSxcXG5cXHRcXHRcXHRcXHRcXHR4MixcXG5cXHRcXHRcXHRcXHRcXHR5MixcXG5cXHRcXHRcXHRcXHRcXHR6MixcXG5cXHRcXHRcXHRcXHQpLFxcblxcdFxcdFxcdCk7XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRyZXR1cm4gdHJlZTtcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgQXJyYXlOdW1iZXIzLFxuXHR0eXBlIEFycmF5TnVtYmVyNCxcblx0dHlwZSBNYWtlR2VvbWV0cnlGcm9tVm9sdW1lT3B0aW9ucyxcblx0dHlwZSBUZ2RDb250ZXh0LFxuXHRUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQsXG5cdFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxuXHRUZ2RQYWludGVyQXhlcyxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxuXHR0Z2RDYWxjRGVnVG9SYWQsXG5cdHRnZENhbGNSYW5kb20sXG5cdHRnZE1ha2VHZW9tZXRyeUZyb21Wb2x1bWUsXG5cdHRnZFNkZkNhcHN1bGUsXG5cdHRnZFNkZlNwaGVyZSxcblx0d2ViZ2xQcmVzZXREZXB0aCxcbn0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCI7XG5cbmltcG9ydCBWaWV3IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxudHlwZSBUcmVlID0ge1xuXHRwb2ludDogQXJyYXlOdW1iZXI0O1xuXHRjaGlsZHJlbj86IFRyZWVbXTtcbn07XG5cbmZ1bmN0aW9uIGluaXQoY3R4OiBUZ2RDb250ZXh0KSB7XG5cdGN0eC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgxMiwgMTIpO1xuXHRuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGN0eCwge1xuXHRcdGluZXJ0aWFPcmJpdDogMTAwMCxcblx0fSk7XG5cdGNvbnN0IHRyZWU6IFRyZWUgPSB7XG5cdFx0cG9pbnQ6IFswLCAwLjUsIDAsIDAuNV0sXG5cdFx0Y2hpbGRyZW46IFtcblx0XHRcdGRlbmRyaXRlKDEsIDAuNSwgODUsIDApLFxuXHRcdFx0ZGVuZHJpdGUoMSwgMC41LCAtNjAsIDApLFxuXHRcdFx0ZGVuZHJpdGUoMSwgMC41LCAtNjAsIDEyMCksXG5cdFx0XHRkZW5kcml0ZSgxLCAwLjUsIC02MCwgMjQwKSxcblx0XHRdLFxuXHR9O1xuXHRjb25zdCBiYm94ID0gY29tcHV0ZUJCb3godHJlZSk7XG5cdGNvbnN0IGJib3hDb3JuZXIgPSBiYm94Lm1pbjtcblx0Y29uc3QgYmJveFNpemU6IEFycmF5TnVtYmVyMyA9IFtcblx0XHRiYm94Lm1heFswXSAtIGJib3gubWluWzBdLFxuXHRcdGJib3gubWF4WzFdIC0gYmJveC5taW5bMV0sXG5cdFx0YmJveC5tYXhbMl0gLSBiYm94Lm1pblsyXSxcblx0XTtcblx0Y29uc29sZS5sb2coXCLwn5CeIFttYXJjaGluZy1jdWJlcy5kZW1vQDYxXSBiYm94ID1cIiwgYmJveCk7IC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDItMTAgYXQgMTU6NTdcblx0Y29uc29sZS5sb2coXG5cdFx0XCLwn5CeIFttYXJjaGluZy1jdWJlcy5kZW1vQDYxXSBiYm94Q29ybmVyLCBiYm94U2l6ZSA9XCIsXG5cdFx0YmJveENvcm5lcixcblx0XHRiYm94U2l6ZSxcblx0KTsgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wMi0xMCBhdCAxNTo1NlxuXHRjb25zdCBzZGZMaXN0OiBBcnJheTwocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXI+ID0gbWFrZUxpc3RPZlNERih0cmVlKTtcblx0Ly8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuXHRjb25zdCBvcHRpb25zOiBNYWtlR2VvbWV0cnlGcm9tVm9sdW1lT3B0aW9ucyA9IHtcblx0XHRiYm94Q29ybmVyLFxuXHRcdGJib3hTaXplLFxuXHRcdHZveGVsU2l6ZTogMSAvIDE2LFxuXHRcdHNkZlBvaW50KHgsIHksIHopIHtcblx0XHRcdGNvbnN0IHA6IEFycmF5TnVtYmVyMyA9IFt4LCB5LCB6XTtcblx0XHRcdGNvbnN0IG86IEFycmF5TnVtYmVyMyA9IFswLCAwLjUsIDBdO1xuXHRcdFx0bGV0IGRpc3RhbmNlID0gdGdkU2RmU3BoZXJlKHAsIFswLCAwLCAwXSwgMC44KTtcblx0XHRcdGZvciAoY29uc3Qgc2RmIG9mIHNkZkxpc3QpIHtcblx0XHRcdFx0ZGlzdGFuY2UgPSBNYXRoLm1pbihkaXN0YW5jZSwgc2RmKHApKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBkaXN0YW5jZTtcblx0XHR9LFxuXHRcdHNtb290aGluZ0xldmVsOiAyLFxuXHR9O1xuXHRjb25zdCBnZW9tZXRyeSA9IHRnZE1ha2VHZW9tZXRyeUZyb21Wb2x1bWUob3B0aW9ucyk7XG5cdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY3R4LCB7XG5cdFx0Z2VvbWV0cnksXG5cdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbigpLFxuXHR9KTtcblx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xuXHRcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXG5cdFx0Y2hpbGRyZW46IFttZXNoXSxcblx0fSk7XG5cdGN0eC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLjIsIDAuMiwgMC4yLCAxXSwgZGVwdGg6IDEgfSksXG5cdFx0c3RhdGUsXG5cdCk7XG5cdGN0eC5wYWludCgpO1xuXHQvLyAjZW5kXG5cdHN0YXRlLmFkZChuZXcgVGdkUGFpbnRlckF4ZXMoY3R4LCB7IHNjYWxlOiAyIH0pKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcblx0cmV0dXJuIDxWaWV3IG9uUmVhZHk9e2luaXR9IGdpem1vIG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19IC8+O1xufVxuXG5mdW5jdGlvbiBtYWtlTGlzdE9mU0RGKHRyZWU6IFRyZWUpOiAoKHA6IEFycmF5TnVtYmVyMykgPT4gbnVtYmVyKVtdIHtcblx0Y29uc3Qgc2RmTGlzdDogKChwOiBBcnJheU51bWJlcjMpID0+IG51bWJlcilbXSA9IFtdO1xuXHRyZWN1cnNpdmVMaXN0T2ZTREYodHJlZSwgc2RmTGlzdCk7XG5cdHJldHVybiBzZGZMaXN0O1xufVxuXG5mdW5jdGlvbiByZWN1cnNpdmVMaXN0T2ZTREYoXG5cdHsgcG9pbnQsIGNoaWxkcmVuIH06IFRyZWUsXG5cdHNkZkxpc3Q6ICgocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXIpW10sXG4pIHtcblx0aWYgKCFjaGlsZHJlbikgcmV0dXJuO1xuXG5cdGNvbnN0IFt4MCwgeTAsIHowLCByMF0gPSBwb2ludDtcblx0Zm9yIChjb25zdCBjaGlsZCBvZiBjaGlsZHJlbikge1xuXHRcdGNvbnN0IFt4MSwgeTEsIHoxLCByMV0gPSBjaGlsZC5wb2ludDtcblx0XHRjb25zdCBzZGYgPSAocDogQXJyYXlOdW1iZXIzKSA9PlxuXHRcdFx0dGdkU2RmQ2Fwc3VsZShwLCBbeDAsIHkwLCB6MF0sIFt4MSwgeTEsIHoxXSwgcjAsIHIxKTtcblx0XHRzZGZMaXN0LnB1c2goc2RmKTtcblx0XHRyZWN1cnNpdmVMaXN0T2ZTREYoY2hpbGQsIHNkZkxpc3QpO1xuXHR9XG59XG5cbmludGVyZmFjZSBCQm94IHtcblx0bWluOiBBcnJheU51bWJlcjM7XG5cdG1heDogQXJyYXlOdW1iZXIzO1xufVxuXG5mdW5jdGlvbiBjb21wdXRlQkJveCh0cmVlOiBUcmVlKTogQkJveCB7XG5cdGNvbnN0IGZyaW5nZSA9IFt0cmVlXTtcblx0Y29uc3QgbWluOiBBcnJheU51bWJlcjMgPSBbXG5cdFx0TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLFxuXHRcdE51bWJlci5QT1NJVElWRV9JTkZJTklUWSxcblx0XHROdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksXG5cdF07XG5cdGNvbnN0IG1heDogQXJyYXlOdW1iZXIzID0gW1xuXHRcdE51bWJlci5ORUdBVElWRV9JTkZJTklUWSxcblx0XHROdW1iZXIuTkVHQVRJVkVfSU5GSU5JVFksXG5cdFx0TnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLFxuXHRdO1xuXHR3aGlsZSAoZnJpbmdlLmxlbmd0aCA+IDApIHtcblx0XHRjb25zdCBpdGVtID0gZnJpbmdlLnBvcCgpO1xuXHRcdGlmICghaXRlbSkgY29udGludWU7XG5cblx0XHRjb25zdCBbeCwgeSwgeiwgcjBdID0gaXRlbS5wb2ludDtcblx0XHRjb25zb2xlLmxvZyhcIvCfkJ4gW21hcmNoaW5nLWN1YmVzLmRlbW9AMTUwXSB4LCB5LCB6ID1cIiwgeCwgeSwgeik7IC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDItMTAgYXQgMTY6MDJcblx0XHRjb25zdCByID0gcjAgKiAxLjE7XG5cdFx0bWluWzBdID0gTWF0aC5taW4obWluWzBdLCB4IC0gcik7XG5cdFx0bWF4WzBdID0gTWF0aC5tYXgobWluWzBdLCB4ICsgcik7XG5cdFx0bWluWzFdID0gTWF0aC5taW4obWluWzFdLCB5IC0gcik7XG5cdFx0bWF4WzFdID0gTWF0aC5tYXgobWluWzFdLCB5ICsgcik7XG5cdFx0bWluWzJdID0gTWF0aC5taW4obWluWzJdLCB6IC0gcik7XG5cdFx0bWF4WzJdID0gTWF0aC5tYXgobWluWzJdLCB6ICsgcik7XG5cdFx0aWYgKGl0ZW0uY2hpbGRyZW4pIGZyaW5nZS5wdXNoKC4uLml0ZW0uY2hpbGRyZW4pO1xuXHR9XG5cdHJldHVybiB7IG1pbiwgbWF4IH07XG59XG5cbmZ1bmN0aW9uIGRlbmRyaXRlKFxuXHRsZW5ndGg6IG51bWJlcixcblx0cmFkaXVzOiBudW1iZXIsXG5cdGxhdDogbnVtYmVyLFxuXHRsbmc6IG51bWJlcixcblx0eCA9IDAsXG5cdHkgPSAwLFxuXHR6ID0gMCxcbik6IFRyZWUge1xuXHRjb25zdCByYWRpdXMyID0gcmFkaXVzICogdGdkQ2FsY1JhbmRvbSgwLjUsIDEuMSk7XG5cdGNvbnN0IGxhdDAgPSBsYXQgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApO1xuXHRjb25zdCBsbmcwID0gbG5nICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKTtcblx0Y29uc3QgbGF0QW5nID0gdGdkQ2FsY0RlZ1RvUmFkKGxhdDApO1xuXHRjb25zdCBsbmdBbmcgPSB0Z2RDYWxjRGVnVG9SYWQobG5nMCk7XG5cdGNvbnN0IHZ5ID0gTWF0aC5zaW4obGF0QW5nKTtcblx0Y29uc3QgciA9IE1hdGguY29zKGxhdEFuZyk7XG5cdGNvbnN0IHZ4ID0gciAqIE1hdGguY29zKGxuZ0FuZyk7XG5cdGNvbnN0IHZ6ID0gciAqIE1hdGguc2luKGxuZ0FuZyk7XG5cdGNvbnN0IHgyID0geCArIHZ4ICogbGVuZ3RoO1xuXHRjb25zdCB5MiA9IHkgKyB2eSAqIGxlbmd0aDtcblx0Y29uc3QgejIgPSB6ICsgdnogKiBsZW5ndGg7XG5cdGNvbnN0IHRyZWU6IFRyZWUgPSB7XG5cdFx0cG9pbnQ6IFt4LCB5LCB6LCByYWRpdXNdLFxuXHRcdGNoaWxkcmVuOiBbXSxcblx0fTtcblx0aWYgKHJhZGl1czIgPiAwLjEpIHtcblx0XHRjb25zdCBjb3VudCA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3IodGdkQ2FsY1JhbmRvbSgwLCAzKSkpO1xuXHRcdGZvciAobGV0IGxvb3AgPSAwOyBsb29wIDwgY291bnQ7IGxvb3ArKykge1xuXHRcdFx0dHJlZS5jaGlsZHJlbj8ucHVzaChcblx0XHRcdFx0ZGVuZHJpdGUoXG5cdFx0XHRcdFx0bGVuZ3RoICogdGdkQ2FsY1JhbmRvbSgwLjUsIDEuMSksXG5cdFx0XHRcdFx0cmFkaXVzMixcblx0XHRcdFx0XHRsYXQwICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKSxcblx0XHRcdFx0XHRsbmcwICsgdGdkQ2FsY1JhbmRvbSgtMzAsIDMwKSxcblx0XHRcdFx0XHR4Mixcblx0XHRcdFx0XHR5Mixcblx0XHRcdFx0XHR6Mixcblx0XHRcdFx0KSxcblx0XHRcdCk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0cmVlO1xufVxuIiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIkRlbW9Db2RlIiwiRGVtbyIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQiLCJUZ2RNYXRlcmlhbEZhY2VPcmllbnRhdGlvbiIsIlRnZFBhaW50ZXJBeGVzIiwiVGdkUGFpbnRlckNsZWFyIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyU3RhdGUiLCJ0Z2RDYWxjRGVnVG9SYWQiLCJ0Z2RDYWxjUmFuZG9tIiwidGdkTWFrZUdlb21ldHJ5RnJvbVZvbHVtZSIsInRnZFNkZkNhcHN1bGUiLCJ0Z2RTZGZTcGhlcmUiLCJ3ZWJnbFByZXNldERlcHRoIiwiVmlldyIsImluaXQiLCJjdHgiLCJ0cmVlIiwiZGVuZHJpdGUiLCJiYm94IiwiY29tcHV0ZUJCb3giLCJiYm94Q29ybmVyIiwiYmJveFNpemUiLCJjb25zb2xlIiwic2RmTGlzdCIsIm1ha2VMaXN0T2ZTREYiLCJvcHRpb25zIiwic2RmUG9pbnQiLCJ4IiwieSIsInoiLCJwIiwibyIsImRpc3RhbmNlIiwiX2l0ZXJhdG9yRXJyb3IiLCJzZGYiLCJNYXRoIiwiZ2VvbWV0cnkiLCJtZXNoIiwic3RhdGUiLCJyZWN1cnNpdmVMaXN0T2ZTREYiLCJwYXJhbSIsInBvaW50IiwiY2hpbGRyZW4iLCJfcG9pbnQiLCJ4MCIsInkwIiwiejAiLCJyMCIsImNoaWxkIiwiX2NoaWxkX3BvaW50IiwieDEiLCJ5MSIsInoxIiwicjEiLCJmcmluZ2UiLCJtaW4iLCJOdW1iZXIiLCJtYXgiLCJfZnJpbmdlIiwiaXRlbSIsIl9pdGVtX3BvaW50IiwiciIsImxlbmd0aCIsInJhZGl1cyIsImxhdCIsImxuZyIsInJhZGl1czIiLCJsYXQwIiwibG5nMCIsImxhdEFuZyIsImxuZ0FuZyIsInZ5IiwidngiLCJ2eiIsIngyIiwieTIiLCJ6MiIsImNvdW50IiwibG9vcCIsIl90cmVlX2NoaWxkcmVuIiwiVmlld0J1dHRvbiIsIlJlYWN0IiwiQ29kZVZpZXdlciIsIlN0eWxlIiwiU01BTExfU0NSRUVOIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7O0FDRGxLOztDQUVDLEdBQ2dEO0FBQ1Q7QUFFeEMsSUFBTUUsUUFBUTtJQUFDLHNCQUFxQjtBQUF5ekI7QUFDNzFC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