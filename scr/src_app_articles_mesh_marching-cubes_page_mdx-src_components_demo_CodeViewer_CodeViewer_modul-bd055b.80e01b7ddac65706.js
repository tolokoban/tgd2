"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_marching-cubes_page_mdx-src_components_demo_CodeViewer_CodeViewer_modul-bd055b"], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXJjaGluZy1jdWJlc19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bC1iZDA1NWIuODBlMDFiN2RkYWM2NTcwNi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXJjaGluZy1jdWJlcy9fL21hcmNoaW5nLWN1YmVzL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXJjaGluZy1jdWJlcy9fL21hcmNoaW5nLWN1YmVzL21hcmNoaW5nLWN1YmVzLmRlbW8udHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tZXNoL21hcmNoaW5nLWN1YmVzL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJEZW1vQ29kZVwiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfRGVtb0NvZGVfRDAxeVF0XCIsXCJidXR0b25zXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9idXR0b25zX1Z2VzFVOVwifTsiLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9tYXJjaGluZy1jdWJlcy5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJJbml0aWFsaXppbmcgV2ViR0xcIjpcIlxcdGNvbnN0IG9wdGlvbnM6IE1ha2VHZW9tZXRyeUZyb21Wb2x1bWVPcHRpb25zID0ge1xcblxcdFxcdGJib3hDb3JuZXIsXFxuXFx0XFx0YmJveFNpemUsXFxuXFx0XFx0dm94ZWxTaXplOiAxIC8gMTYsXFxuXFx0XFx0c2RmUG9pbnQoeCwgeSwgeikge1xcblxcdFxcdFxcdGNvbnN0IHA6IEFycmF5TnVtYmVyMyA9IFt4LCB5LCB6XTtcXG5cXHRcXHRcXHRjb25zdCBvOiBBcnJheU51bWJlcjMgPSBbMCwgMC41LCAwXTtcXG5cXHRcXHRcXHRsZXQgZGlzdGFuY2UgPSB0Z2RTZGZTcGhlcmUocCwgWzAsIDAsIDBdLCAwLjgpO1xcblxcdFxcdFxcdGZvciAoY29uc3Qgc2RmIG9mIHNkZkxpc3QpIHtcXG5cXHRcXHRcXHRcXHRkaXN0YW5jZSA9IE1hdGgubWluKGRpc3RhbmNlLCBzZGYocCkpO1xcblxcdFxcdFxcdH1cXG5cXHRcXHRcXHRyZXR1cm4gZGlzdGFuY2U7XFxuXFx0XFx0fSxcXG5cXHRcXHRzbW9vdGhpbmdMZXZlbDogMixcXG5cXHR9O1xcblxcdGNvbnN0IGdlb21ldHJ5ID0gdGdkTWFrZUdlb21ldHJ5RnJvbVZvbHVtZShvcHRpb25zKTtcXG5cXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGN0eCwge1xcblxcdFxcdGdlb21ldHJ5LFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24oKSxcXG5cXHR9KTtcXG5cXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY3R4LCB7XFxuXFx0XFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcXG5cXHRcXHRjaGlsZHJlbjogW21lc2hdLFxcblxcdH0pO1xcblxcdGN0eC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjdHgsIHsgY29sb3I6IFswLjIsIDAuMiwgMC4yLCAxXSwgZGVwdGg6IDEgfSksXFxuXFx0XFx0c3RhdGUsXFxuXFx0KTtcXG5cXHRjdHgucGFpbnQoKTtcIn1cbmNvbnN0IEZVTEwgPSBcImltcG9ydCB7XFxuXFx0dHlwZSBBcnJheU51bWJlcjMsXFxuXFx0dHlwZSBBcnJheU51bWJlcjQsXFxuXFx0dHlwZSBNYWtlR2VvbWV0cnlGcm9tVm9sdW1lT3B0aW9ucyxcXG5cXHR0eXBlIFRnZENvbnRleHQsXFxuXFx0VGdkQ29udHJvbGxlckNhbWVyYU9yYml0LFxcblxcdFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uLFxcblxcdFRnZFBhaW50ZXJBeGVzLFxcblxcdFRnZFBhaW50ZXJDbGVhcixcXG5cXHRUZ2RQYWludGVyTWVzaCxcXG5cXHRUZ2RQYWludGVyU3RhdGUsXFxuXFx0dGdkQ2FsY0RlZ1RvUmFkLFxcblxcdHRnZENhbGNSYW5kb20sXFxuXFx0dGdkTWFrZUdlb21ldHJ5RnJvbVZvbHVtZSxcXG5cXHR0Z2RTZGZDYXBzdWxlLFxcblxcdHRnZFNkZlNwaGVyZSxcXG5cXHR3ZWJnbFByZXNldERlcHRoLFxcbn0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiO1xcblxcbmltcG9ydCBWaWV3IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCI7XFxuXFxudHlwZSBUcmVlID0ge1xcblxcdHBvaW50OiBBcnJheU51bWJlcjQ7XFxuXFx0Y2hpbGRyZW4/OiBUcmVlW107XFxufTtcXG5cXG5mdW5jdGlvbiBpbml0KGN0eDogVGdkQ29udGV4dCkge1xcblxcdGN0eC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgxMiwgMTIpO1xcblxcdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY3R4LCB7XFxuXFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdH0pO1xcblxcdGNvbnN0IHRyZWU6IFRyZWUgPSB7XFxuXFx0XFx0cG9pbnQ6IFswLCAwLjUsIDAsIDAuNV0sXFxuXFx0XFx0Y2hpbGRyZW46IFtcXG5cXHRcXHRcXHRkZW5kcml0ZSgxLCAwLjUsIDg1LCAwKSxcXG5cXHRcXHRcXHRkZW5kcml0ZSgxLCAwLjUsIC02MCwgMCksXFxuXFx0XFx0XFx0ZGVuZHJpdGUoMSwgMC41LCAtNjAsIDEyMCksXFxuXFx0XFx0XFx0ZGVuZHJpdGUoMSwgMC41LCAtNjAsIDI0MCksXFxuXFx0XFx0XSxcXG5cXHR9O1xcblxcdGNvbnN0IGJib3ggPSBjb21wdXRlQkJveCh0cmVlKTtcXG5cXHRjb25zdCBiYm94Q29ybmVyID0gYmJveC5taW47XFxuXFx0Y29uc3QgYmJveFNpemU6IEFycmF5TnVtYmVyMyA9IFtcXG5cXHRcXHRiYm94Lm1heFswXSAtIGJib3gubWluWzBdLFxcblxcdFxcdGJib3gubWF4WzFdIC0gYmJveC5taW5bMV0sXFxuXFx0XFx0YmJveC5tYXhbMl0gLSBiYm94Lm1pblsyXSxcXG5cXHRdO1xcblxcdGNvbnNvbGUubG9nKFxcXCLwn5CeIFttYXJjaGluZy1jdWJlcy5kZW1vQDYxXSBiYm94ID1cXFwiLCBiYm94KTsgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wMi0xMCBhdCAxNTo1N1xcblxcdGNvbnNvbGUubG9nKFxcblxcdFxcdFxcXCLwn5CeIFttYXJjaGluZy1jdWJlcy5kZW1vQDYxXSBiYm94Q29ybmVyLCBiYm94U2l6ZSA9XFxcIixcXG5cXHRcXHRiYm94Q29ybmVyLFxcblxcdFxcdGJib3hTaXplLFxcblxcdCk7IC8vIEBGSVhNRTogUmVtb3ZlIHRoaXMgbGluZSB3cml0dGVuIG9uIDIwMjYtMDItMTAgYXQgMTU6NTZcXG5cXHRjb25zdCBzZGZMaXN0OiBBcnJheTwocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXI+ID0gbWFrZUxpc3RPZlNERih0cmVlKTtcXG5cXHRjb25zdCBvcHRpb25zOiBNYWtlR2VvbWV0cnlGcm9tVm9sdW1lT3B0aW9ucyA9IHtcXG5cXHRcXHRiYm94Q29ybmVyLFxcblxcdFxcdGJib3hTaXplLFxcblxcdFxcdHZveGVsU2l6ZTogMSAvIDE2LFxcblxcdFxcdHNkZlBvaW50KHgsIHksIHopIHtcXG5cXHRcXHRcXHRjb25zdCBwOiBBcnJheU51bWJlcjMgPSBbeCwgeSwgel07XFxuXFx0XFx0XFx0Y29uc3QgbzogQXJyYXlOdW1iZXIzID0gWzAsIDAuNSwgMF07XFxuXFx0XFx0XFx0bGV0IGRpc3RhbmNlID0gdGdkU2RmU3BoZXJlKHAsIFswLCAwLCAwXSwgMC44KTtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHNkZiBvZiBzZGZMaXN0KSB7XFxuXFx0XFx0XFx0XFx0ZGlzdGFuY2UgPSBNYXRoLm1pbihkaXN0YW5jZSwgc2RmKHApKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0XFx0cmV0dXJuIGRpc3RhbmNlO1xcblxcdFxcdH0sXFxuXFx0XFx0c21vb3RoaW5nTGV2ZWw6IDIsXFxuXFx0fTtcXG5cXHRjb25zdCBnZW9tZXRyeSA9IHRnZE1ha2VHZW9tZXRyeUZyb21Wb2x1bWUob3B0aW9ucyk7XFxuXFx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjdHgsIHtcXG5cXHRcXHRnZW9tZXRyeSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKCksXFxuXFx0fSk7XFxuXFx0Y29uc3Qgc3RhdGUgPSBuZXcgVGdkUGFpbnRlclN0YXRlKGN0eCwge1xcblxcdFxcdGRlcHRoOiB3ZWJnbFByZXNldERlcHRoLmxlc3MsXFxuXFx0XFx0Y2hpbGRyZW46IFttZXNoXSxcXG5cXHR9KTtcXG5cXHRjdHguYWRkKFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY3R4LCB7IGNvbG9yOiBbMC4yLCAwLjIsIDAuMiwgMV0sIGRlcHRoOiAxIH0pLFxcblxcdFxcdHN0YXRlLFxcblxcdCk7XFxuXFx0Y3R4LnBhaW50KCk7XFxuXFx0c3RhdGUuYWRkKG5ldyBUZ2RQYWludGVyQXhlcyhjdHgsIHsgc2NhbGU6IDIgfSkpO1xcbn1cXG5cXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xcblxcdHJldHVybiA8VmlldyBvblJlYWR5PXtpbml0fSBnaXptbyBvcHRpb25zPXt7IGFscGhhOiBmYWxzZSB9fSAvPjtcXG59XFxuXFxuZnVuY3Rpb24gbWFrZUxpc3RPZlNERih0cmVlOiBUcmVlKTogKChwOiBBcnJheU51bWJlcjMpID0+IG51bWJlcilbXSB7XFxuXFx0Y29uc3Qgc2RmTGlzdDogKChwOiBBcnJheU51bWJlcjMpID0+IG51bWJlcilbXSA9IFtdO1xcblxcdHJlY3Vyc2l2ZUxpc3RPZlNERih0cmVlLCBzZGZMaXN0KTtcXG5cXHRyZXR1cm4gc2RmTGlzdDtcXG59XFxuXFxuZnVuY3Rpb24gcmVjdXJzaXZlTGlzdE9mU0RGKFxcblxcdHsgcG9pbnQsIGNoaWxkcmVuIH06IFRyZWUsXFxuXFx0c2RmTGlzdDogKChwOiBBcnJheU51bWJlcjMpID0+IG51bWJlcilbXSxcXG4pIHtcXG5cXHRpZiAoIWNoaWxkcmVuKSByZXR1cm47XFxuXFxuXFx0Y29uc3QgW3gwLCB5MCwgejAsIHIwXSA9IHBvaW50O1xcblxcdGZvciAoY29uc3QgY2hpbGQgb2YgY2hpbGRyZW4pIHtcXG5cXHRcXHRjb25zdCBbeDEsIHkxLCB6MSwgcjFdID0gY2hpbGQucG9pbnQ7XFxuXFx0XFx0Y29uc3Qgc2RmID0gKHA6IEFycmF5TnVtYmVyMykgPT5cXG5cXHRcXHRcXHR0Z2RTZGZDYXBzdWxlKHAsIFt4MCwgeTAsIHowXSwgW3gxLCB5MSwgejFdLCByMCwgcjEpO1xcblxcdFxcdHNkZkxpc3QucHVzaChzZGYpO1xcblxcdFxcdHJlY3Vyc2l2ZUxpc3RPZlNERihjaGlsZCwgc2RmTGlzdCk7XFxuXFx0fVxcbn1cXG5cXG5pbnRlcmZhY2UgQkJveCB7XFxuXFx0bWluOiBBcnJheU51bWJlcjM7XFxuXFx0bWF4OiBBcnJheU51bWJlcjM7XFxufVxcblxcbmZ1bmN0aW9uIGNvbXB1dGVCQm94KHRyZWU6IFRyZWUpOiBCQm94IHtcXG5cXHRjb25zdCBmcmluZ2UgPSBbdHJlZV07XFxuXFx0Y29uc3QgbWluOiBBcnJheU51bWJlcjMgPSBbXFxuXFx0XFx0TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLFxcblxcdFxcdE51bWJlci5QT1NJVElWRV9JTkZJTklUWSxcXG5cXHRcXHROdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksXFxuXFx0XTtcXG5cXHRjb25zdCBtYXg6IEFycmF5TnVtYmVyMyA9IFtcXG5cXHRcXHROdW1iZXIuTkVHQVRJVkVfSU5GSU5JVFksXFxuXFx0XFx0TnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLFxcblxcdFxcdE51bWJlci5ORUdBVElWRV9JTkZJTklUWSxcXG5cXHRdO1xcblxcdHdoaWxlIChmcmluZ2UubGVuZ3RoID4gMCkge1xcblxcdFxcdGNvbnN0IGl0ZW0gPSBmcmluZ2UucG9wKCk7XFxuXFx0XFx0aWYgKCFpdGVtKSBjb250aW51ZTtcXG5cXG5cXHRcXHRjb25zdCBbeCwgeSwgeiwgcjBdID0gaXRlbS5wb2ludDtcXG5cXHRcXHRjb25zb2xlLmxvZyhcXFwi8J+QniBbbWFyY2hpbmctY3ViZXMuZGVtb0AxNTBdIHgsIHksIHogPVxcXCIsIHgsIHksIHopOyAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTAyLTEwIGF0IDE2OjAyXFxuXFx0XFx0Y29uc3QgciA9IHIwICogMS4xO1xcblxcdFxcdG1pblswXSA9IE1hdGgubWluKG1pblswXSwgeCAtIHIpO1xcblxcdFxcdG1heFswXSA9IE1hdGgubWF4KG1pblswXSwgeCArIHIpO1xcblxcdFxcdG1pblsxXSA9IE1hdGgubWluKG1pblsxXSwgeSAtIHIpO1xcblxcdFxcdG1heFsxXSA9IE1hdGgubWF4KG1pblsxXSwgeSArIHIpO1xcblxcdFxcdG1pblsyXSA9IE1hdGgubWluKG1pblsyXSwgeiAtIHIpO1xcblxcdFxcdG1heFsyXSA9IE1hdGgubWF4KG1pblsyXSwgeiArIHIpO1xcblxcdFxcdGlmIChpdGVtLmNoaWxkcmVuKSBmcmluZ2UucHVzaCguLi5pdGVtLmNoaWxkcmVuKTtcXG5cXHR9XFxuXFx0cmV0dXJuIHsgbWluLCBtYXggfTtcXG59XFxuXFxuZnVuY3Rpb24gZGVuZHJpdGUoXFxuXFx0bGVuZ3RoOiBudW1iZXIsXFxuXFx0cmFkaXVzOiBudW1iZXIsXFxuXFx0bGF0OiBudW1iZXIsXFxuXFx0bG5nOiBudW1iZXIsXFxuXFx0eCA9IDAsXFxuXFx0eSA9IDAsXFxuXFx0eiA9IDAsXFxuKTogVHJlZSB7XFxuXFx0Y29uc3QgcmFkaXVzMiA9IHJhZGl1cyAqIHRnZENhbGNSYW5kb20oMC41LCAxLjEpO1xcblxcdGNvbnN0IGxhdDAgPSBsYXQgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApO1xcblxcdGNvbnN0IGxuZzAgPSBsbmcgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApO1xcblxcdGNvbnN0IGxhdEFuZyA9IHRnZENhbGNEZWdUb1JhZChsYXQwKTtcXG5cXHRjb25zdCBsbmdBbmcgPSB0Z2RDYWxjRGVnVG9SYWQobG5nMCk7XFxuXFx0Y29uc3QgdnkgPSBNYXRoLnNpbihsYXRBbmcpO1xcblxcdGNvbnN0IHIgPSBNYXRoLmNvcyhsYXRBbmcpO1xcblxcdGNvbnN0IHZ4ID0gciAqIE1hdGguY29zKGxuZ0FuZyk7XFxuXFx0Y29uc3QgdnogPSByICogTWF0aC5zaW4obG5nQW5nKTtcXG5cXHRjb25zdCB4MiA9IHggKyB2eCAqIGxlbmd0aDtcXG5cXHRjb25zdCB5MiA9IHkgKyB2eSAqIGxlbmd0aDtcXG5cXHRjb25zdCB6MiA9IHogKyB2eiAqIGxlbmd0aDtcXG5cXHRjb25zdCB0cmVlOiBUcmVlID0ge1xcblxcdFxcdHBvaW50OiBbeCwgeSwgeiwgcmFkaXVzXSxcXG5cXHRcXHRjaGlsZHJlbjogW10sXFxuXFx0fTtcXG5cXHRpZiAocmFkaXVzMiA+IDAuMSkge1xcblxcdFxcdGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcih0Z2RDYWxjUmFuZG9tKDAsIDMpKSk7XFxuXFx0XFx0Zm9yIChsZXQgbG9vcCA9IDA7IGxvb3AgPCBjb3VudDsgbG9vcCsrKSB7XFxuXFx0XFx0XFx0dHJlZS5jaGlsZHJlbj8ucHVzaChcXG5cXHRcXHRcXHRcXHRkZW5kcml0ZShcXG5cXHRcXHRcXHRcXHRcXHRsZW5ndGggKiB0Z2RDYWxjUmFuZG9tKDAuNSwgMS4xKSxcXG5cXHRcXHRcXHRcXHRcXHRyYWRpdXMyLFxcblxcdFxcdFxcdFxcdFxcdGxhdDAgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApLFxcblxcdFxcdFxcdFxcdFxcdGxuZzAgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApLFxcblxcdFxcdFxcdFxcdFxcdHgyLFxcblxcdFxcdFxcdFxcdFxcdHkyLFxcblxcdFxcdFxcdFxcdFxcdHoyLFxcblxcdFxcdFxcdFxcdCksXFxuXFx0XFx0XFx0KTtcXG5cXHRcXHR9XFxuXFx0fVxcblxcdHJldHVybiB0cmVlO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHtcblx0dHlwZSBBcnJheU51bWJlcjMsXG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxuXHR0eXBlIE1ha2VHZW9tZXRyeUZyb21Wb2x1bWVPcHRpb25zLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkTWF0ZXJpYWxGYWNlT3JpZW50YXRpb24sXG5cdFRnZFBhaW50ZXJBeGVzLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdHRnZENhbGNEZWdUb1JhZCxcblx0dGdkQ2FsY1JhbmRvbSxcblx0dGdkTWFrZUdlb21ldHJ5RnJvbVZvbHVtZSxcblx0dGdkU2RmQ2Fwc3VsZSxcblx0dGdkU2RmU3BoZXJlLFxuXHR3ZWJnbFByZXNldERlcHRoLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IFZpZXcgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL1RnZFwiO1xuXG50eXBlIFRyZWUgPSB7XG5cdHBvaW50OiBBcnJheU51bWJlcjQ7XG5cdGNoaWxkcmVuPzogVHJlZVtdO1xufTtcblxuZnVuY3Rpb24gaW5pdChjdHg6IFRnZENvbnRleHQpIHtcblx0Y3R4LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDEyLCAxMik7XG5cdG5ldyBUZ2RDb250cm9sbGVyQ2FtZXJhT3JiaXQoY3R4LCB7XG5cdFx0aW5lcnRpYU9yYml0OiAxMDAwLFxuXHR9KTtcblx0Y29uc3QgdHJlZTogVHJlZSA9IHtcblx0XHRwb2ludDogWzAsIDAuNSwgMCwgMC41XSxcblx0XHRjaGlsZHJlbjogW1xuXHRcdFx0ZGVuZHJpdGUoMSwgMC41LCA4NSwgMCksXG5cdFx0XHRkZW5kcml0ZSgxLCAwLjUsIC02MCwgMCksXG5cdFx0XHRkZW5kcml0ZSgxLCAwLjUsIC02MCwgMTIwKSxcblx0XHRcdGRlbmRyaXRlKDEsIDAuNSwgLTYwLCAyNDApLFxuXHRcdF0sXG5cdH07XG5cdGNvbnN0IGJib3ggPSBjb21wdXRlQkJveCh0cmVlKTtcblx0Y29uc3QgYmJveENvcm5lciA9IGJib3gubWluO1xuXHRjb25zdCBiYm94U2l6ZTogQXJyYXlOdW1iZXIzID0gW1xuXHRcdGJib3gubWF4WzBdIC0gYmJveC5taW5bMF0sXG5cdFx0YmJveC5tYXhbMV0gLSBiYm94Lm1pblsxXSxcblx0XHRiYm94Lm1heFsyXSAtIGJib3gubWluWzJdLFxuXHRdO1xuXHRjb25zb2xlLmxvZyhcIvCfkJ4gW21hcmNoaW5nLWN1YmVzLmRlbW9ANjFdIGJib3ggPVwiLCBiYm94KTsgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wMi0xMCBhdCAxNTo1N1xuXHRjb25zb2xlLmxvZyhcblx0XHRcIvCfkJ4gW21hcmNoaW5nLWN1YmVzLmRlbW9ANjFdIGJib3hDb3JuZXIsIGJib3hTaXplID1cIixcblx0XHRiYm94Q29ybmVyLFxuXHRcdGJib3hTaXplLFxuXHQpOyAvLyBARklYTUU6IFJlbW92ZSB0aGlzIGxpbmUgd3JpdHRlbiBvbiAyMDI2LTAyLTEwIGF0IDE1OjU2XG5cdGNvbnN0IHNkZkxpc3Q6IEFycmF5PChwOiBBcnJheU51bWJlcjMpID0+IG51bWJlcj4gPSBtYWtlTGlzdE9mU0RGKHRyZWUpO1xuXHQvLyAjYmVnaW4gSW5pdGlhbGl6aW5nIFdlYkdMXG5cdGNvbnN0IG9wdGlvbnM6IE1ha2VHZW9tZXRyeUZyb21Wb2x1bWVPcHRpb25zID0ge1xuXHRcdGJib3hDb3JuZXIsXG5cdFx0YmJveFNpemUsXG5cdFx0dm94ZWxTaXplOiAxIC8gMTYsXG5cdFx0c2RmUG9pbnQoeCwgeSwgeikge1xuXHRcdFx0Y29uc3QgcDogQXJyYXlOdW1iZXIzID0gW3gsIHksIHpdO1xuXHRcdFx0Y29uc3QgbzogQXJyYXlOdW1iZXIzID0gWzAsIDAuNSwgMF07XG5cdFx0XHRsZXQgZGlzdGFuY2UgPSB0Z2RTZGZTcGhlcmUocCwgWzAsIDAsIDBdLCAwLjgpO1xuXHRcdFx0Zm9yIChjb25zdCBzZGYgb2Ygc2RmTGlzdCkge1xuXHRcdFx0XHRkaXN0YW5jZSA9IE1hdGgubWluKGRpc3RhbmNlLCBzZGYocCkpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGRpc3RhbmNlO1xuXHRcdH0sXG5cdFx0c21vb3RoaW5nTGV2ZWw6IDIsXG5cdH07XG5cdGNvbnN0IGdlb21ldHJ5ID0gdGdkTWFrZUdlb21ldHJ5RnJvbVZvbHVtZShvcHRpb25zKTtcblx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjdHgsIHtcblx0XHRnZW9tZXRyeSxcblx0XHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uKCksXG5cdH0pO1xuXHRjb25zdCBzdGF0ZSA9IG5ldyBUZ2RQYWludGVyU3RhdGUoY3R4LCB7XG5cdFx0ZGVwdGg6IHdlYmdsUHJlc2V0RGVwdGgubGVzcyxcblx0XHRjaGlsZHJlbjogW21lc2hdLFxuXHR9KTtcblx0Y3R4LmFkZChcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGN0eCwgeyBjb2xvcjogWzAuMiwgMC4yLCAwLjIsIDFdLCBkZXB0aDogMSB9KSxcblx0XHRzdGF0ZSxcblx0KTtcblx0Y3R4LnBhaW50KCk7XG5cdC8vICNlbmRcblx0c3RhdGUuYWRkKG5ldyBUZ2RQYWludGVyQXhlcyhjdHgsIHsgc2NhbGU6IDIgfSkpO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRyZXR1cm4gPFZpZXcgb25SZWFkeT17aW5pdH0gZ2l6bW8gb3B0aW9ucz17eyBhbHBoYTogZmFsc2UgfX0gLz47XG59XG5cbmZ1bmN0aW9uIG1ha2VMaXN0T2ZTREYodHJlZTogVHJlZSk6ICgocDogQXJyYXlOdW1iZXIzKSA9PiBudW1iZXIpW10ge1xuXHRjb25zdCBzZGZMaXN0OiAoKHA6IEFycmF5TnVtYmVyMykgPT4gbnVtYmVyKVtdID0gW107XG5cdHJlY3Vyc2l2ZUxpc3RPZlNERih0cmVlLCBzZGZMaXN0KTtcblx0cmV0dXJuIHNkZkxpc3Q7XG59XG5cbmZ1bmN0aW9uIHJlY3Vyc2l2ZUxpc3RPZlNERihcblx0eyBwb2ludCwgY2hpbGRyZW4gfTogVHJlZSxcblx0c2RmTGlzdDogKChwOiBBcnJheU51bWJlcjMpID0+IG51bWJlcilbXSxcbikge1xuXHRpZiAoIWNoaWxkcmVuKSByZXR1cm47XG5cblx0Y29uc3QgW3gwLCB5MCwgejAsIHIwXSA9IHBvaW50O1xuXHRmb3IgKGNvbnN0IGNoaWxkIG9mIGNoaWxkcmVuKSB7XG5cdFx0Y29uc3QgW3gxLCB5MSwgejEsIHIxXSA9IGNoaWxkLnBvaW50O1xuXHRcdGNvbnN0IHNkZiA9IChwOiBBcnJheU51bWJlcjMpID0+XG5cdFx0XHR0Z2RTZGZDYXBzdWxlKHAsIFt4MCwgeTAsIHowXSwgW3gxLCB5MSwgejFdLCByMCwgcjEpO1xuXHRcdHNkZkxpc3QucHVzaChzZGYpO1xuXHRcdHJlY3Vyc2l2ZUxpc3RPZlNERihjaGlsZCwgc2RmTGlzdCk7XG5cdH1cbn1cblxuaW50ZXJmYWNlIEJCb3gge1xuXHRtaW46IEFycmF5TnVtYmVyMztcblx0bWF4OiBBcnJheU51bWJlcjM7XG59XG5cbmZ1bmN0aW9uIGNvbXB1dGVCQm94KHRyZWU6IFRyZWUpOiBCQm94IHtcblx0Y29uc3QgZnJpbmdlID0gW3RyZWVdO1xuXHRjb25zdCBtaW46IEFycmF5TnVtYmVyMyA9IFtcblx0XHROdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksXG5cdFx0TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLFxuXHRcdE51bWJlci5QT1NJVElWRV9JTkZJTklUWSxcblx0XTtcblx0Y29uc3QgbWF4OiBBcnJheU51bWJlcjMgPSBbXG5cdFx0TnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLFxuXHRcdE51bWJlci5ORUdBVElWRV9JTkZJTklUWSxcblx0XHROdW1iZXIuTkVHQVRJVkVfSU5GSU5JVFksXG5cdF07XG5cdHdoaWxlIChmcmluZ2UubGVuZ3RoID4gMCkge1xuXHRcdGNvbnN0IGl0ZW0gPSBmcmluZ2UucG9wKCk7XG5cdFx0aWYgKCFpdGVtKSBjb250aW51ZTtcblxuXHRcdGNvbnN0IFt4LCB5LCB6LCByMF0gPSBpdGVtLnBvaW50O1xuXHRcdGNvbnNvbGUubG9nKFwi8J+QniBbbWFyY2hpbmctY3ViZXMuZGVtb0AxNTBdIHgsIHksIHogPVwiLCB4LCB5LCB6KTsgLy8gQEZJWE1FOiBSZW1vdmUgdGhpcyBsaW5lIHdyaXR0ZW4gb24gMjAyNi0wMi0xMCBhdCAxNjowMlxuXHRcdGNvbnN0IHIgPSByMCAqIDEuMTtcblx0XHRtaW5bMF0gPSBNYXRoLm1pbihtaW5bMF0sIHggLSByKTtcblx0XHRtYXhbMF0gPSBNYXRoLm1heChtaW5bMF0sIHggKyByKTtcblx0XHRtaW5bMV0gPSBNYXRoLm1pbihtaW5bMV0sIHkgLSByKTtcblx0XHRtYXhbMV0gPSBNYXRoLm1heChtaW5bMV0sIHkgKyByKTtcblx0XHRtaW5bMl0gPSBNYXRoLm1pbihtaW5bMl0sIHogLSByKTtcblx0XHRtYXhbMl0gPSBNYXRoLm1heChtaW5bMl0sIHogKyByKTtcblx0XHRpZiAoaXRlbS5jaGlsZHJlbikgZnJpbmdlLnB1c2goLi4uaXRlbS5jaGlsZHJlbik7XG5cdH1cblx0cmV0dXJuIHsgbWluLCBtYXggfTtcbn1cblxuZnVuY3Rpb24gZGVuZHJpdGUoXG5cdGxlbmd0aDogbnVtYmVyLFxuXHRyYWRpdXM6IG51bWJlcixcblx0bGF0OiBudW1iZXIsXG5cdGxuZzogbnVtYmVyLFxuXHR4ID0gMCxcblx0eSA9IDAsXG5cdHogPSAwLFxuKTogVHJlZSB7XG5cdGNvbnN0IHJhZGl1czIgPSByYWRpdXMgKiB0Z2RDYWxjUmFuZG9tKDAuNSwgMS4xKTtcblx0Y29uc3QgbGF0MCA9IGxhdCArIHRnZENhbGNSYW5kb20oLTMwLCAzMCk7XG5cdGNvbnN0IGxuZzAgPSBsbmcgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApO1xuXHRjb25zdCBsYXRBbmcgPSB0Z2RDYWxjRGVnVG9SYWQobGF0MCk7XG5cdGNvbnN0IGxuZ0FuZyA9IHRnZENhbGNEZWdUb1JhZChsbmcwKTtcblx0Y29uc3QgdnkgPSBNYXRoLnNpbihsYXRBbmcpO1xuXHRjb25zdCByID0gTWF0aC5jb3MobGF0QW5nKTtcblx0Y29uc3QgdnggPSByICogTWF0aC5jb3MobG5nQW5nKTtcblx0Y29uc3QgdnogPSByICogTWF0aC5zaW4obG5nQW5nKTtcblx0Y29uc3QgeDIgPSB4ICsgdnggKiBsZW5ndGg7XG5cdGNvbnN0IHkyID0geSArIHZ5ICogbGVuZ3RoO1xuXHRjb25zdCB6MiA9IHogKyB2eiAqIGxlbmd0aDtcblx0Y29uc3QgdHJlZTogVHJlZSA9IHtcblx0XHRwb2ludDogW3gsIHksIHosIHJhZGl1c10sXG5cdFx0Y2hpbGRyZW46IFtdLFxuXHR9O1xuXHRpZiAocmFkaXVzMiA+IDAuMSkge1xuXHRcdGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcih0Z2RDYWxjUmFuZG9tKDAsIDMpKSk7XG5cdFx0Zm9yIChsZXQgbG9vcCA9IDA7IGxvb3AgPCBjb3VudDsgbG9vcCsrKSB7XG5cdFx0XHR0cmVlLmNoaWxkcmVuPy5wdXNoKFxuXHRcdFx0XHRkZW5kcml0ZShcblx0XHRcdFx0XHRsZW5ndGggKiB0Z2RDYWxjUmFuZG9tKDAuNSwgMS4xKSxcblx0XHRcdFx0XHRyYWRpdXMyLFxuXHRcdFx0XHRcdGxhdDAgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApLFxuXHRcdFx0XHRcdGxuZzAgKyB0Z2RDYWxjUmFuZG9tKC0zMCwgMzApLFxuXHRcdFx0XHRcdHgyLFxuXHRcdFx0XHRcdHkyLFxuXHRcdFx0XHRcdHoyLFxuXHRcdFx0XHQpLFxuXHRcdFx0KTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIHRyZWU7XG59XG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiRGVtb0NvZGUiLCJEZW1vIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCIsIlRnZE1hdGVyaWFsRmFjZU9yaWVudGF0aW9uIiwiVGdkUGFpbnRlckF4ZXMiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsInRnZENhbGNEZWdUb1JhZCIsInRnZENhbGNSYW5kb20iLCJ0Z2RNYWtlR2VvbWV0cnlGcm9tVm9sdW1lIiwidGdkU2RmQ2Fwc3VsZSIsInRnZFNkZlNwaGVyZSIsIndlYmdsUHJlc2V0RGVwdGgiLCJWaWV3IiwiaW5pdCIsImN0eCIsInRyZWUiLCJkZW5kcml0ZSIsImJib3giLCJjb21wdXRlQkJveCIsImJib3hDb3JuZXIiLCJiYm94U2l6ZSIsImNvbnNvbGUiLCJzZGZMaXN0IiwibWFrZUxpc3RPZlNERiIsIm9wdGlvbnMiLCJzZGZQb2ludCIsIngiLCJ5IiwieiIsInAiLCJvIiwiZGlzdGFuY2UiLCJfaXRlcmF0b3JFcnJvciIsInNkZiIsIk1hdGgiLCJnZW9tZXRyeSIsIm1lc2giLCJzdGF0ZSIsInJlY3Vyc2l2ZUxpc3RPZlNERiIsInBhcmFtIiwicG9pbnQiLCJjaGlsZHJlbiIsIl9wb2ludCIsIngwIiwieTAiLCJ6MCIsInIwIiwiY2hpbGQiLCJfY2hpbGRfcG9pbnQiLCJ4MSIsInkxIiwiejEiLCJyMSIsImZyaW5nZSIsIm1pbiIsIk51bWJlciIsIm1heCIsIl9mcmluZ2UiLCJpdGVtIiwiX2l0ZW1fcG9pbnQiLCJyIiwibGVuZ3RoIiwicmFkaXVzIiwibGF0IiwibG5nIiwicmFkaXVzMiIsImxhdDAiLCJsbmcwIiwibGF0QW5nIiwibG5nQW5nIiwidnkiLCJ2eCIsInZ6IiwieDIiLCJ5MiIsInoyIiwiY291bnQiLCJsb29wIiwiX3RyZWVfY2hpbGRyZW4iLCJWaWV3QnV0dG9uIiwiUmVhY3QiLCJDb2RlVmlld2VyIiwiU3R5bGUiLCJTTUFMTF9TQ1JFRU4iLCJmb2N1cyIsImZ1bGwiLCJzbWFsbCIsInVzZU1lZGlhUXVlcnkiLCJfUmVhY3RfdXNlU3RhdGUiLCJtYXRjaGVzIiwiZXhwYW5kZWQiLCJzZXRFeHBhbmRlZCIsIl9SZWFjdF91c2VTdGF0ZTEiLCJzaG93RnVsbCIsInNldFNob3dGdWxsIiwidmlzaWJsZSIsIm9uQ2xpY2siLCJxdWVyeSIsIndpbmRvdyIsIm9uQ2hhbmdlIiwibWVkaWEiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7QUNEbEs7O0NBRUMsR0FDZ0Q7QUFDVDtBQUV4QyxJQUFNRSxRQUFRO0lBQUMsc0JBQXFCO0FBQXl6QjtBQUM3MUIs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