"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_mesh_material_mirror_page_mdx-src_components_demo_CodeViewer_CodeViewer_modu-a258af"], {
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
78548(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negX.5e969cdd56fe60c8.webp";

},
63255(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negY.e41d4e67fbca3346.webp";

},
37782(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negZ.e631d3c4668c80c2.webp";

},
69776(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posX.8e22a07fffb759b5.webp";

},
95539(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posY.e93acb6847a80db5.webp";

},
61266(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posZ.b0ad3f58297deef6.webp";

},
59440(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _components_demo_Tgd__rspack_import_2 = __webpack_require__(43475);
/* import */ var _assets_cubemap_4096_graffiti_posX_webp__rspack_import_3 = __webpack_require__(69776);
/* import */ var _assets_cubemap_4096_graffiti_posY_webp__rspack_import_4 = __webpack_require__(95539);
/* import */ var _assets_cubemap_4096_graffiti_posZ_webp__rspack_import_5 = __webpack_require__(61266);
/* import */ var _assets_cubemap_4096_graffiti_negX_webp__rspack_import_6 = __webpack_require__(78548);
/* import */ var _assets_cubemap_4096_graffiti_negY_webp__rspack_import_7 = __webpack_require__(63255);
/* import */ var _assets_cubemap_4096_graffiti_negZ_webp__rspack_import_8 = __webpack_require__(37782);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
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









function init(context) {
    // #begin Initializing WebGL
    context.camera.fitSpaceAtTarget(3, 3);
    var skybox = _tolokoban_tgd__rspack_import_1.TgdTextureCube.lazyLoad(context, {
        size: 4096,
        posX: _assets_cubemap_4096_graffiti_posX_webp__rspack_import_3,
        posY: _assets_cubemap_4096_graffiti_posY_webp__rspack_import_4,
        posZ: _assets_cubemap_4096_graffiti_posZ_webp__rspack_import_5,
        negX: _assets_cubemap_4096_graffiti_negX_webp__rspack_import_6,
        negY: _assets_cubemap_4096_graffiti_negY_webp__rspack_import_7,
        negZ: _assets_cubemap_4096_graffiti_negZ_webp__rspack_import_8
    });
    var node = new _tolokoban_tgd__rspack_import_1.TgdPainterNode();
    for(var _i = 0, _iter = [
        -0.5,
        +0.5
    ]; _i < _iter.length; _i++){
        var x = _iter[_i];
        for(var _i1 = 0, _iter1 = [
            -0.5,
            +0.5
        ]; _i1 < _iter1.length; _i1++){
            var y = _iter1[_i1];
            for(var _i2 = 0, _iter2 = [
                -0.5,
                +0.5
            ]; _i2 < _iter2.length; _i2++){
                var z = _iter2[_i2];
                var material = new _tolokoban_tgd__rspack_import_1.TgdMaterialMirror({
                    roughness: (x + y + z + 1.5) % 2 === 0 ? 0 : 0.7,
                    skybox: skybox,
                    tint: z > 0 ? "#fff" : _to_consumable_array((0,_tolokoban_tgd__rspack_import_1.tgdCalcRandom3)()).concat([
                        1
                    ])
                });
                var mesh = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
                    material: material,
                    geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox({
                        center: [
                            x,
                            y,
                            z
                        ]
                    })
                });
                node.add(mesh);
            }
        }
    }
    // #end
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
        camera: context.camera,
        texture: skybox
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            node
        ]
    }), function(time) {
        context.camera.transfo.setEulerRotation(0, time * 5, 0);
        node.transfo.setEulerRotation(time * 3, 0, 0);
    });
    context.play();
}
function Demo() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_2["default"], {
            onReady: init,
            options: {
                alpha: false
            },
            gizmo: true,
            controller: {
                inertiaOrbit: 1000
            }
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/_material/_material.demo.tsx",
            lineNumber: 79,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/_material/_material.demo.tsx",
        lineNumber: 78,
        columnNumber: 3
    }, this);
}


},
73507(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _material_demo__rspack_import_2 = __webpack_require__(59440);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Initializing WebGL": "\tcontext.camera.fitSpaceAtTarget(3, 3);\n\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 4096,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t});\n\tconst node = new TgdPainterNode();\n\tfor (const x of [-0.5, +0.5]) {\n\t\tfor (const y of [-0.5, +0.5]) {\n\t\t\tfor (const z of [-0.5, +0.5]) {\n\t\t\t\tconst material = new TgdMaterialMirror({\n\t\t\t\t\troughness: (x + y + z + 1.5) % 2 === 0 ? 0 : 0.7,\n\t\t\t\t\tskybox,\n\t\t\t\t\ttint: z > 0 ? \"#fff\" : ([...tgdCalcRandom3(), 1] as ArrayNumber4),\n\t\t\t\t});\n\t\t\t\tconst mesh = new TgdPainterMesh(context, {\n\t\t\t\t\tmaterial,\n\t\t\t\t\tgeometry: new TgdGeometryBox({\n\t\t\t\t\t\tcenter: [x, y, z],\n\t\t\t\t\t}),\n\t\t\t\t});\n\t\t\t\tnode.add(mesh);\n\t\t\t}\n\t\t}\n\t}"
};
var FULL = "import {\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterState,\n\tTgdTextureCube,\n\tTgdPainterSkybox,\n\tTgdMaterialMirror,\n\tTgdPainterMesh,\n\tTgdPainterNode,\n\tTgdGeometryBox,\n\ttgdCalcRandom3,\n\ttype ArrayNumber4,\n} from \"@tolokoban/tgd\";\nimport View, { Assets } from \"@/components/demo/Tgd\";\n\nimport PosX from \"@/assets/cubemap/4096/graffiti/posX.webp\";\nimport PosY from \"@/assets/cubemap/4096/graffiti/posY.webp\";\nimport PosZ from \"@/assets/cubemap/4096/graffiti/posZ.webp\";\nimport NegX from \"@/assets/cubemap/4096/graffiti/negX.webp\";\nimport NegY from \"@/assets/cubemap/4096/graffiti/negY.webp\";\nimport NegZ from \"@/assets/cubemap/4096/graffiti/negZ.webp\";\n\nfunction init(context: TgdContext) {\n\tcontext.camera.fitSpaceAtTarget(3, 3);\n\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 4096,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t});\n\tconst node = new TgdPainterNode();\n\tfor (const x of [-0.5, +0.5]) {\n\t\tfor (const y of [-0.5, +0.5]) {\n\t\t\tfor (const z of [-0.5, +0.5]) {\n\t\t\t\tconst material = new TgdMaterialMirror({\n\t\t\t\t\troughness: (x + y + z + 1.5) % 2 === 0 ? 0 : 0.7,\n\t\t\t\t\tskybox,\n\t\t\t\t\ttint: z > 0 ? \"#fff\" : ([...tgdCalcRandom3(), 1] as ArrayNumber4),\n\t\t\t\t});\n\t\t\t\tconst mesh = new TgdPainterMesh(context, {\n\t\t\t\t\tmaterial,\n\t\t\t\t\tgeometry: new TgdGeometryBox({\n\t\t\t\t\t\tcenter: [x, y, z],\n\t\t\t\t\t}),\n\t\t\t\t});\n\t\t\t\tnode.add(mesh);\n\t\t\t}\n\t\t}\n\t}\n\tcontext.add(\n\t\tnew TgdPainterSkybox(context, {\n\t\t\tcamera: context.camera,\n\t\t\ttexture: skybox,\n\t\t}),\n\t\tnew TgdPainterClear(context, {\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [node],\n\t\t}),\n\t\t(time) => {\n\t\t\tcontext.camera.transfo.setEulerRotation(0, time * 5, 0);\n\t\t\tnode.transfo.setEulerRotation(time * 3, 0, 0);\n\t\t},\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<div>\n\t\t\t<View\n\t\t\t\tonReady={init}\n\t\t\t\toptions={{ alpha: false }}\n\t\t\t\tgizmo\n\t\t\t\tcontroller={{\n\t\t\t\t\tinertiaOrbit: 1000,\n\t\t\t\t}}\n\t\t\t></View>\n\t\t</div>\n\t);\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/_material/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/_material/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/_material/index.tsx",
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
75308(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _material__rspack_import_1 = __webpack_require__(73507);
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
                children: "Mirror material"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Reflects a skybox texture with tint and roughness."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_material__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/mesh/material",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
                    lineNumber: 11,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/mesh/material/mirror/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWVzaF9tYXRlcmlhbF9taXJyb3JfcGFnZV9tZHgtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX0NvZGVWaWV3ZXJfbW9kdS1hMjU4YWYuOTQ5ZTc3ZDAwMTc3YmQyNS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9taXJyb3IvX21hdGVyaWFsL19tYXRlcmlhbC5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9taXJyb3IvX21hdGVyaWFsL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWVzaC9tYXRlcmlhbC9taXJyb3IvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7XG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmVDdWJlLFxuXHRUZ2RQYWludGVyU2t5Ym94LFxuXHRUZ2RNYXRlcmlhbE1pcnJvcixcblx0VGdkUGFpbnRlck1lc2gsXG5cdFRnZFBhaW50ZXJOb2RlLFxuXHRUZ2RHZW9tZXRyeUJveCxcblx0dGdkQ2FsY1JhbmRvbTMsXG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcbmltcG9ydCBWaWV3LCB7IEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIjtcblxuaW1wb3J0IFBvc1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvNDA5Ni9ncmFmZml0aS9wb3NYLndlYnBcIjtcbmltcG9ydCBQb3NZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvcG9zWS53ZWJwXCI7XG5pbXBvcnQgUG9zWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC80MDk2L2dyYWZmaXRpL3Bvc1oud2VicFwiO1xuaW1wb3J0IE5lZ1ggZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvNDA5Ni9ncmFmZml0aS9uZWdYLndlYnBcIjtcbmltcG9ydCBOZWdZIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvbmVnWS53ZWJwXCI7XG5pbXBvcnQgTmVnWiBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC80MDk2L2dyYWZmaXRpL25lZ1oud2VicFwiO1xuXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcblx0Ly8gI2JlZ2luIEluaXRpYWxpemluZyBXZWJHTFxuXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDMsIDMpO1xuXHRjb25zdCBza3lib3ggPSBUZ2RUZXh0dXJlQ3ViZS5sYXp5TG9hZChjb250ZXh0LCB7XG5cdFx0c2l6ZTogNDA5Nixcblx0XHRwb3NYOiBQb3NYLFxuXHRcdHBvc1k6IFBvc1ksXG5cdFx0cG9zWjogUG9zWixcblx0XHRuZWdYOiBOZWdYLFxuXHRcdG5lZ1k6IE5lZ1ksXG5cdFx0bmVnWjogTmVnWixcblx0fSk7XG5cdGNvbnN0IG5vZGUgPSBuZXcgVGdkUGFpbnRlck5vZGUoKTtcblx0Zm9yIChjb25zdCB4IG9mIFstMC41LCArMC41XSkge1xuXHRcdGZvciAoY29uc3QgeSBvZiBbLTAuNSwgKzAuNV0pIHtcblx0XHRcdGZvciAoY29uc3QgeiBvZiBbLTAuNSwgKzAuNV0pIHtcblx0XHRcdFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxNaXJyb3Ioe1xuXHRcdFx0XHRcdHJvdWdobmVzczogKHggKyB5ICsgeiArIDEuNSkgJSAyID09PSAwID8gMCA6IDAuNyxcblx0XHRcdFx0XHRza3lib3gsXG5cdFx0XHRcdFx0dGludDogeiA+IDAgPyBcIiNmZmZcIiA6IChbLi4udGdkQ2FsY1JhbmRvbTMoKSwgMV0gYXMgQXJyYXlOdW1iZXI0KSxcblx0XHRcdFx0fSk7XG5cdFx0XHRcdGNvbnN0IG1lc2ggPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xuXHRcdFx0XHRcdG1hdGVyaWFsLFxuXHRcdFx0XHRcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlCb3goe1xuXHRcdFx0XHRcdFx0Y2VudGVyOiBbeCwgeSwgel0sXG5cdFx0XHRcdFx0fSksXG5cdFx0XHRcdH0pO1xuXHRcdFx0XHRub2RlLmFkZChtZXNoKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0Ly8gI2VuZFxuXHRjb250ZXh0LmFkZChcblx0XHRuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7XG5cdFx0XHRjYW1lcmE6IGNvbnRleHQuY2FtZXJhLFxuXHRcdFx0dGV4dHVyZTogc2t5Ym94LFxuXHRcdH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IDEsXG5cdFx0fSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0XHRjdWxsOiBcImJhY2tcIixcblx0XHRcdGNoaWxkcmVuOiBbbm9kZV0sXG5cdFx0fSksXG5cdFx0KHRpbWUpID0+IHtcblx0XHRcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCB0aW1lICogNSwgMCk7XG5cdFx0XHRub2RlLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbih0aW1lICogMywgMCwgMCk7XG5cdFx0fSxcblx0KTtcblx0Y29udGV4dC5wbGF5KCk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW8oKSB7XG5cdHJldHVybiAoXG5cdFx0PGRpdj5cblx0XHRcdDxWaWV3XG5cdFx0XHRcdG9uUmVhZHk9e2luaXR9XG5cdFx0XHRcdG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19XG5cdFx0XHRcdGdpem1vXG5cdFx0XHRcdGNvbnRyb2xsZXI9e3tcblx0XHRcdFx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0XHRcdH19XG5cdFx0XHQ+PC9WaWV3PlxuXHRcdDwvZGl2PlxuXHQpO1xufVxuIiwiLyoqXG4gKiBXYXJuaW5nISBUaGlzIGNvZGUgaGFzIGJlZW4gZ2VuZXJhdGVkIGF1dG9tYXRpY2FsbHkuXG4gKi9cbmltcG9ydCBEZW1vQ29kZSBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGVcIlxuaW1wb3J0IERlbW8gZnJvbSBcIi4vX21hdGVyaWFsLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcIkluaXRpYWxpemluZyBXZWJHTFwiOlwiXFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCgzLCAzKTtcXG5cXHRjb25zdCBza3lib3ggPSBUZ2RUZXh0dXJlQ3ViZS5sYXp5TG9hZChjb250ZXh0LCB7XFxuXFx0XFx0c2l6ZTogNDA5NixcXG5cXHRcXHRwb3NYOiBQb3NYLFxcblxcdFxcdHBvc1k6IFBvc1ksXFxuXFx0XFx0cG9zWjogUG9zWixcXG5cXHRcXHRuZWdYOiBOZWdYLFxcblxcdFxcdG5lZ1k6IE5lZ1ksXFxuXFx0XFx0bmVnWjogTmVnWixcXG5cXHR9KTtcXG5cXHRjb25zdCBub2RlID0gbmV3IFRnZFBhaW50ZXJOb2RlKCk7XFxuXFx0Zm9yIChjb25zdCB4IG9mIFstMC41LCArMC41XSkge1xcblxcdFxcdGZvciAoY29uc3QgeSBvZiBbLTAuNSwgKzAuNV0pIHtcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHogb2YgWy0wLjUsICswLjVdKSB7XFxuXFx0XFx0XFx0XFx0Y29uc3QgbWF0ZXJpYWwgPSBuZXcgVGdkTWF0ZXJpYWxNaXJyb3Ioe1xcblxcdFxcdFxcdFxcdFxcdHJvdWdobmVzczogKHggKyB5ICsgeiArIDEuNSkgJSAyID09PSAwID8gMCA6IDAuNyxcXG5cXHRcXHRcXHRcXHRcXHRza3lib3gsXFxuXFx0XFx0XFx0XFx0XFx0dGludDogeiA+IDAgPyBcXFwiI2ZmZlxcXCIgOiAoWy4uLnRnZENhbGNSYW5kb20zKCksIDFdIGFzIEFycmF5TnVtYmVyNCksXFxuXFx0XFx0XFx0XFx0fSk7XFxuXFx0XFx0XFx0XFx0Y29uc3QgbWVzaCA9IG5ldyBUZ2RQYWludGVyTWVzaChjb250ZXh0LCB7XFxuXFx0XFx0XFx0XFx0XFx0bWF0ZXJpYWwsXFxuXFx0XFx0XFx0XFx0XFx0Z2VvbWV0cnk6IG5ldyBUZ2RHZW9tZXRyeUJveCh7XFxuXFx0XFx0XFx0XFx0XFx0XFx0Y2VudGVyOiBbeCwgeSwgel0sXFxuXFx0XFx0XFx0XFx0XFx0fSksXFxuXFx0XFx0XFx0XFx0fSk7XFxuXFx0XFx0XFx0XFx0bm9kZS5hZGQobWVzaCk7XFxuXFx0XFx0XFx0fVxcblxcdFxcdH1cXG5cXHR9XCJ9XG5jb25zdCBGVUxMID0gXCJpbXBvcnQge1xcblxcdHR5cGUgVGdkQ29udGV4dCxcXG5cXHRUZ2RQYWludGVyQ2xlYXIsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmVDdWJlLFxcblxcdFRnZFBhaW50ZXJTa3lib3gsXFxuXFx0VGdkTWF0ZXJpYWxNaXJyb3IsXFxuXFx0VGdkUGFpbnRlck1lc2gsXFxuXFx0VGdkUGFpbnRlck5vZGUsXFxuXFx0VGdkR2VvbWV0cnlCb3gsXFxuXFx0dGdkQ2FsY1JhbmRvbTMsXFxuXFx0dHlwZSBBcnJheU51bWJlcjQsXFxufSBmcm9tIFxcXCJAdG9sb2tvYmFuL3RnZFxcXCI7XFxuaW1wb3J0IFZpZXcsIHsgQXNzZXRzIH0gZnJvbSBcXFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXFxcIjtcXG5cXG5pbXBvcnQgUG9zWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvcG9zWC53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvcG9zWS53ZWJwXFxcIjtcXG5pbXBvcnQgUG9zWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvcG9zWi53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWCBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvbmVnWC53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWSBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvbmVnWS53ZWJwXFxcIjtcXG5pbXBvcnQgTmVnWiBmcm9tIFxcXCJAL2Fzc2V0cy9jdWJlbWFwLzQwOTYvZ3JhZmZpdGkvbmVnWi53ZWJwXFxcIjtcXG5cXG5mdW5jdGlvbiBpbml0KGNvbnRleHQ6IFRnZENvbnRleHQpIHtcXG5cXHRjb250ZXh0LmNhbWVyYS5maXRTcGFjZUF0VGFyZ2V0KDMsIDMpO1xcblxcdGNvbnN0IHNreWJveCA9IFRnZFRleHR1cmVDdWJlLmxhenlMb2FkKGNvbnRleHQsIHtcXG5cXHRcXHRzaXplOiA0MDk2LFxcblxcdFxcdHBvc1g6IFBvc1gsXFxuXFx0XFx0cG9zWTogUG9zWSxcXG5cXHRcXHRwb3NaOiBQb3NaLFxcblxcdFxcdG5lZ1g6IE5lZ1gsXFxuXFx0XFx0bmVnWTogTmVnWSxcXG5cXHRcXHRuZWdaOiBOZWdaLFxcblxcdH0pO1xcblxcdGNvbnN0IG5vZGUgPSBuZXcgVGdkUGFpbnRlck5vZGUoKTtcXG5cXHRmb3IgKGNvbnN0IHggb2YgWy0wLjUsICswLjVdKSB7XFxuXFx0XFx0Zm9yIChjb25zdCB5IG9mIFstMC41LCArMC41XSkge1xcblxcdFxcdFxcdGZvciAoY29uc3QgeiBvZiBbLTAuNSwgKzAuNV0pIHtcXG5cXHRcXHRcXHRcXHRjb25zdCBtYXRlcmlhbCA9IG5ldyBUZ2RNYXRlcmlhbE1pcnJvcih7XFxuXFx0XFx0XFx0XFx0XFx0cm91Z2huZXNzOiAoeCArIHkgKyB6ICsgMS41KSAlIDIgPT09IDAgPyAwIDogMC43LFxcblxcdFxcdFxcdFxcdFxcdHNreWJveCxcXG5cXHRcXHRcXHRcXHRcXHR0aW50OiB6ID4gMCA/IFxcXCIjZmZmXFxcIiA6IChbLi4udGdkQ2FsY1JhbmRvbTMoKSwgMV0gYXMgQXJyYXlOdW1iZXI0KSxcXG5cXHRcXHRcXHRcXHR9KTtcXG5cXHRcXHRcXHRcXHRjb25zdCBtZXNoID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRcXHRcXHRtYXRlcmlhbCxcXG5cXHRcXHRcXHRcXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KHtcXG5cXHRcXHRcXHRcXHRcXHRcXHRjZW50ZXI6IFt4LCB5LCB6XSxcXG5cXHRcXHRcXHRcXHRcXHR9KSxcXG5cXHRcXHRcXHRcXHR9KTtcXG5cXHRcXHRcXHRcXHRub2RlLmFkZChtZXNoKTtcXG5cXHRcXHRcXHR9XFxuXFx0XFx0fVxcblxcdH1cXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7XFxuXFx0XFx0XFx0Y2FtZXJhOiBjb250ZXh0LmNhbWVyYSxcXG5cXHRcXHRcXHR0ZXh0dXJlOiBza3lib3gsXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IDEsXFxuXFx0XFx0fSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XFxuXFx0XFx0XFx0ZGVwdGg6IFxcXCJsZXNzXFxcIixcXG5cXHRcXHRcXHRjdWxsOiBcXFwiYmFja1xcXCIsXFxuXFx0XFx0XFx0Y2hpbGRyZW46IFtub2RlXSxcXG5cXHRcXHR9KSxcXG5cXHRcXHQodGltZSkgPT4ge1xcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigwLCB0aW1lICogNSwgMCk7XFxuXFx0XFx0XFx0bm9kZS50cmFuc2ZvLnNldEV1bGVyUm90YXRpb24odGltZSAqIDMsIDAsIDApO1xcblxcdFxcdH0sXFxuXFx0KTtcXG5cXHRjb250ZXh0LnBsYXkoKTtcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxkaXY+XFxuXFx0XFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRcXHRvblJlYWR5PXtpbml0fVxcblxcdFxcdFxcdFxcdG9wdGlvbnM9e3sgYWxwaGE6IGZhbHNlIH19XFxuXFx0XFx0XFx0XFx0Z2l6bW9cXG5cXHRcXHRcXHRcXHRjb250cm9sbGVyPXt7XFxuXFx0XFx0XFx0XFx0XFx0aW5lcnRpYU9yYml0OiAxMDAwLFxcblxcdFxcdFxcdFxcdH19XFxuXFx0XFx0XFx0PjwvVmlldz5cXG5cXHRcXHQ8L2Rpdj5cXG5cXHQpO1xcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IENvZGVWaWV3ZXIgZnJvbSBcIi4uL0NvZGVWaWV3ZXJcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0RlbW9Db2RlLm1vZHVsZS5jc3NcIlxuXG4vKipcbiAqIE11c3QgbWF0Y2ggdGhlIHNtYWxsIHNjcmVlbiBicmVha3BvaW50IG9mIGBBcnRpY2xlTGF5b3V0Lm1vZHVsZS5jc3NgLlxuICovXG5jb25zdCBTTUFMTF9TQ1JFRU4gPSBcIih3aWR0aCA8PSA2NDBweClcIlxuXG5leHBvcnQgaW50ZXJmYWNlIERlbW9Db2RlUHJvcHMge1xuXHQvKiogQ29kZSByZWdpb25zIHRvIHNob3cgYnkgZGVmYXVsdC4gKi9cblx0Zm9jdXM6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cblx0LyoqIFRoZSB3aG9sZSBjb2RlIG9mIHRoZSBkZW1vLiAqL1xuXHRmdWxsOiBzdHJpbmdcbn1cblxuLyoqXG4gKiBSaWdodCBoYWxmIG9mIGEgZGVtbzogdGhlIGNvZGUgdmlld2VyLlxuICogT24gc21hbGwgc2NyZWVucywgdGhlIGNvZGUgaXMgY29sbGFwc2VkIGJ5IGRlZmF1bHQgdG8ga2VlcCB0aGUgZGVtb1xuICogdmlzaWJsZSB3aXRob3V0IHNjcm9sbGluZy5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvZGUoeyBmb2N1cywgZnVsbCB9OiBEZW1vQ29kZVByb3BzKSB7XG5cdGNvbnN0IHNtYWxsID0gdXNlTWVkaWFRdWVyeShTTUFMTF9TQ1JFRU4pXG5cdGNvbnN0IFtleHBhbmRlZCwgc2V0RXhwYW5kZWRdID0gUmVhY3QudXNlU3RhdGUoKCkgPT4gIW1hdGNoZXMoU01BTExfU0NSRUVOKSlcblx0Y29uc3QgW3Nob3dGdWxsLCBzZXRTaG93RnVsbF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgdmlzaWJsZSA9IGV4cGFuZGVkIHx8ICFzbWFsbFxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtgaGFsZi1yaWdodCAke1N0eWxlLkRlbW9Db2RlfWB9PlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlLmJ1dHRvbnN9PlxuXHRcdFx0XHR7c21hbGwgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldEV4cGFuZGVkKCFleHBhbmRlZCl9PlxuXHRcdFx0XHRcdFx0e2V4cGFuZGVkID8gXCJIaWRlIGNvZGVcIiA6IFwiU2hvdyBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHR7dmlzaWJsZSAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0U2hvd0Z1bGwoIXNob3dGdWxsKX0+XG5cdFx0XHRcdFx0XHR7c2hvd0Z1bGwgPyBcIlNob3cgY29kZSBkZXRhaWxzXCIgOiBcIlNob3cgZnVsbCBjb2RlXCJ9XG5cdFx0XHRcdFx0PC9WaWV3QnV0dG9uPlxuXHRcdFx0XHQpfVxuXHRcdFx0PC9kaXY+XG5cdFx0XHR7dmlzaWJsZSAmJiA8Q29kZVZpZXdlciBsYW5ndWFnZT1cInRzeFwiIHZhbHVlPXtzaG93RnVsbCA/IGZ1bGwgOiBmb2N1c30gLz59XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuZnVuY3Rpb24gbWF0Y2hlcyhxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiICYmIHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KS5tYXRjaGVzXG59XG5cbmZ1bmN0aW9uIHVzZU1lZGlhUXVlcnkocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gUmVhY3QudXNlU3luY0V4dGVybmFsU3RvcmUoXG5cdFx0KG9uQ2hhbmdlKSA9PiB7XG5cdFx0XHRjb25zdCBtZWRpYSA9IHdpbmRvdy5tYXRjaE1lZGlhKHF1ZXJ5KVxuXHRcdFx0bWVkaWEuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHRcdHJldHVybiAoKSA9PiBtZWRpYS5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdH0sXG5cdFx0KCkgPT4gbWF0Y2hlcyhxdWVyeSksXG5cdClcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9EZW1vQ29kZVwiXG4iLCIiLCIvKipcbiAqIEBpbXBvcnQge01EWENvbXBvbmVudHN9IGZyb20gJ21keC90eXBlcy5qcydcbiAqIEBpbXBvcnQge0NvbXBvbmVudCwgUmVhY3RFbGVtZW50LCBSZWFjdE5vZGV9IGZyb20gJ3JlYWN0J1xuICovXG5cbi8qKlxuICogQGNhbGxiYWNrIE1lcmdlQ29tcG9uZW50c1xuICogICBDdXN0b20gbWVyZ2UgZnVuY3Rpb24uXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSBjdXJyZW50Q29tcG9uZW50c1xuICogICBDdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgY29udGV4dC5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMuXG4gKlxuICogQHR5cGVkZWYgUHJvcHNcbiAqICAgQ29uZmlndXJhdGlvbiBmb3IgYE1EWFByb3ZpZGVyYC5cbiAqIEBwcm9wZXJ0eSB7UmVhY3ROb2RlIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NoaWxkcmVuXVxuICogICBDaGlsZHJlbiAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbiB8IG51bGwgfCB1bmRlZmluZWR9IFtkaXNhYmxlUGFyZW50Q29udGV4dD1mYWxzZV1cbiAqICAgVHVybiBvZmYgb3V0ZXIgY29tcG9uZW50IGNvbnRleHQgKGRlZmF1bHQ6IGBmYWxzZWApLlxuICovXG5cbmltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcblxuLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbmNvbnN0IGVtcHR5Q29tcG9uZW50cyA9IHt9XG5cbmNvbnN0IE1EWENvbnRleHQgPSBSZWFjdC5jcmVhdGVDb250ZXh0KGVtcHR5Q29tcG9uZW50cylcblxuLyoqXG4gKiBHZXQgY3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIE1EWCBDb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQ3VycmVudCBjb21wb25lbnRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTURYQ29tcG9uZW50cyhjb21wb25lbnRzKSB7XG4gIGNvbnN0IGNvbnRleHRDb21wb25lbnRzID0gUmVhY3QudXNlQ29udGV4dChNRFhDb250ZXh0KVxuXG4gIC8vIE1lbW9pemUgdG8gYXZvaWQgdW5uZWNlc3NhcnkgdG9wLWxldmVsIGNvbnRleHQgY2hhbmdlc1xuICByZXR1cm4gUmVhY3QudXNlTWVtbyhcbiAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyBDdXN0b20gbWVyZ2UgdmlhIGEgZnVuY3Rpb24gcHJvcFxuICAgICAgaWYgKHR5cGVvZiBjb21wb25lbnRzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnRzKGNvbnRleHRDb21wb25lbnRzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gey4uLmNvbnRleHRDb21wb25lbnRzLCAuLi5jb21wb25lbnRzfVxuICAgIH0sXG4gICAgW2NvbnRleHRDb21wb25lbnRzLCBjb21wb25lbnRzXVxuICApXG59XG5cbi8qKlxuICogUHJvdmlkZXIgZm9yIE1EWCBjb250ZXh0LlxuICpcbiAqIEBwYXJhbSB7UmVhZG9ubHk8UHJvcHM+fSBwcm9wZXJ0aWVzXG4gKiAgIFByb3BlcnRpZXMuXG4gKiBAcmV0dXJucyB7UmVhY3RFbGVtZW50fVxuICogICBFbGVtZW50LlxuICogQHNhdGlzZmllcyB7Q29tcG9uZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gTURYUHJvdmlkZXIocHJvcGVydGllcykge1xuICAvKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuICBsZXQgYWxsQ29tcG9uZW50c1xuXG4gIGlmIChwcm9wZXJ0aWVzLmRpc2FibGVQYXJlbnRDb250ZXh0KSB7XG4gICAgYWxsQ29tcG9uZW50cyA9XG4gICAgICB0eXBlb2YgcHJvcGVydGllcy5jb21wb25lbnRzID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gcHJvcGVydGllcy5jb21wb25lbnRzKGVtcHR5Q29tcG9uZW50cylcbiAgICAgICAgOiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgfHwgZW1wdHlDb21wb25lbnRzXG4gIH0gZWxzZSB7XG4gICAgYWxsQ29tcG9uZW50cyA9IHVzZU1EWENvbXBvbmVudHMocHJvcGVydGllcy5jb21wb25lbnRzKVxuICB9XG5cbiAgcmV0dXJuIFJlYWN0LmNyZWF0ZUVsZW1lbnQoXG4gICAgTURYQ29udGV4dC5Qcm92aWRlcixcbiAgICB7dmFsdWU6IGFsbENvbXBvbmVudHN9LFxuICAgIHByb3BlcnRpZXMuY2hpbGRyZW5cbiAgKVxufVxuIl0sIm5hbWVzIjpbIlRnZFBhaW50ZXJDbGVhciIsIlRnZFBhaW50ZXJTdGF0ZSIsIlRnZFRleHR1cmVDdWJlIiwiVGdkUGFpbnRlclNreWJveCIsIlRnZE1hdGVyaWFsTWlycm9yIiwiVGdkUGFpbnRlck1lc2giLCJUZ2RQYWludGVyTm9kZSIsIlRnZEdlb21ldHJ5Qm94IiwidGdkQ2FsY1JhbmRvbTMiLCJWaWV3IiwiUG9zWCIsIlBvc1kiLCJQb3NaIiwiTmVnWCIsIk5lZ1kiLCJOZWdaIiwiaW5pdCIsImNvbnRleHQiLCJza3lib3giLCJub2RlIiwiX2l0ZXIiLCJ4IiwiX2l0ZXIxIiwieSIsIl9pdGVyMiIsInoiLCJtYXRlcmlhbCIsIm1lc2giLCJ0aW1lIiwiRGVtbyIsIkRlbW9Db2RlIiwiRk9DVVMiLCJGVUxMIiwiRGVtb0NvbnRhaW5lciIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsInBhcmFtIiwiZm9jdXMiLCJmdWxsIiwic21hbGwiLCJ1c2VNZWRpYVF1ZXJ5IiwiX1JlYWN0X3VzZVN0YXRlIiwibWF0Y2hlcyIsImV4cGFuZGVkIiwic2V0RXhwYW5kZWQiLCJfUmVhY3RfdXNlU3RhdGUxIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxrSkFBa0osRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1cxSTtBQUM2QjtBQUVPO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUU1RCxTQUFTZ0IsS0FBS0MsT0FBbUI7SUFDaEMsNEJBQTRCO0lBQzVCQSxRQUFRLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxHQUFHO0lBQ25DLElBQU1DLFNBQVNoQix1REFBdUIsQ0FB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