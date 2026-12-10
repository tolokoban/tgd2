"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["default-src_components_demo_CodeViewer_index_ts"], {
62169(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"CodeViewer":"src-components-demo-CodeViewer-CodeViewer-module_CodeViewer_PtL7M5","popup":"src-components-demo-CodeViewer-CodeViewer-module_popup_nSDZCR"});

},
21276(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (CodeViewerView)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var prismjs__rspack_import_1 = __webpack_require__(28848);
/* import */ var prismjs__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(prismjs__rspack_import_1);
/* import */ var react__rspack_import_2 = __webpack_require__(96540);
/* import */ var react__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_2);
/* import */ var _CodeViewer_module_css__rspack_import_3 = __webpack_require__(62169);
/* import */ var _grammar__rspack_import_4 = __webpack_require__(80114);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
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



// import "prismjs/themes/prism-coy.css"


function CodeViewerView(props) {
    var value = props.value;
    if (typeof value === "string") {
        var singleProps = _object_spread_props(_object_spread({}, props), {
            value: value
        });
        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(SingleCodeViewerView, _object_spread({}, singleProps), void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
            lineNumber: 21,
            columnNumber: 10
        }, this);
    }
    var multiProps = _object_spread_props(_object_spread({}, props), {
        value: value
    });
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MultiCodeViewerView, _object_spread({}, multiProps), void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
        lineNumber: 27,
        columnNumber: 9
    }, this);
}
function SingleCodeViewerView(props) {
    var refTimeout = react__rspack_import_2.useRef(0);
    var _React_useState = _sliced_to_array(react__rspack_import_2.useState(false), 2), popup = _React_useState[0], setPopup = _React_useState[1];
    var refCode = react__rspack_import_2.useRef(null);
    react__rspack_import_2.useEffect(function() {
        window.setTimeout(function() {
            var code = refCode.current;
            if (!code) return;
            var html = prismjs__rspack_import_1_default().highlight(props.value, (0,_grammar__rspack_import_4.getGrammarForLanguage)(props.language), props.language);
            code.innerHTML = html;
        }, 100);
    }, [
        props.value,
        props.language,
        refCode.current
    ]);
    var handleDoubleClick = function handleDoubleClick() {
        navigator.clipboard.writeText(props.value).then(function() {
            setPopup(true);
            window.clearTimeout(refTimeout.current);
            refTimeout.current = window.setTimeout(function() {
                return setPopup(false);
            }, 7000);
        });
    };
    var handlePopupClick = function handlePopupClick() {
        setPopup(false);
        window.clearTimeout(refTimeout.current);
        refTimeout.current = 0;
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: getClassNames(props),
        onDoubleClick: handleDoubleClick,
        id: props.id,
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("pre", {
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                    ref: refCode,
                    className: "language-".concat(props.language)
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                    lineNumber: 70,
                    columnNumber: 5
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                lineNumber: 69,
                columnNumber: 4
            }, this),
            popup && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                className: _CodeViewer_module_css__rspack_import_3["default"].popup,
                onClick: handlePopupClick,
                type: "button",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    children: "This code has been copied to the clipboard!"
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                    lineNumber: 78,
                    columnNumber: 6
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                lineNumber: 73,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
        lineNumber: 64,
        columnNumber: 3
    }, this);
}
function getClassNames(props) {
    var classNames = [
        _CodeViewer_module_css__rspack_import_3["default"].CodeViewer
    ];
    if (typeof props.className === "string") {
        classNames.push(props.className);
    }
    return classNames.join(" ");
}
function MultiCodeViewerView(props) {
    var _this = this;
    var captions = Object.keys(props.value);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: captions.map(function(caption, index) {
            return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("details", {
                open: false,
                id: props.id,
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("summary", {
                        children: caption
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                        lineNumber: 104,
                        columnNumber: 6
                    }, _this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(SingleCodeViewerView, {
                        value: props.value[caption],
                        language: props.language
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                        lineNumber: 105,
                        columnNumber: 6
                    }, _this)
                ]
            }, caption, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/demo/CodeViewer/CodeViewer.tsx",
                lineNumber: 103,
                columnNumber: 5
            }, _this);
        })
    }, void 0, false);
}


},
80114(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getGrammarForLanguage: () => (getGrammarForLanguage)
});
/* import */ var prismjs__rspack_import_0 = __webpack_require__(28848);
/* import */ var prismjs__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(prismjs__rspack_import_0);
/* import */ var prismjs_components_prism_javascript__rspack_import_1 = __webpack_require__(25723);
/* import */ var prismjs_components_prism_javascript__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(prismjs_components_prism_javascript__rspack_import_1);
/* import */ var prismjs_components_prism_jsx__rspack_import_2 = __webpack_require__(65903);
/* import */ var prismjs_components_prism_jsx__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(prismjs_components_prism_jsx__rspack_import_2);
/* import */ var prismjs_components_prism_typescript__rspack_import_3 = __webpack_require__(59587);
/* import */ var prismjs_components_prism_typescript__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(prismjs_components_prism_typescript__rspack_import_3);
/* import */ var prismjs_components_prism_tsx__rspack_import_4 = __webpack_require__(82769);
/* import */ var prismjs_components_prism_tsx__rspack_import_4_default = /*#__PURE__*/__webpack_require__.n(prismjs_components_prism_tsx__rspack_import_4);
/* import */ var prismjs_components_prism_c__rspack_import_5 = __webpack_require__(50271);
/* import */ var prismjs_components_prism_c__rspack_import_5_default = /*#__PURE__*/__webpack_require__.n(prismjs_components_prism_c__rspack_import_5);
/* import */ var prismjs_components_prism_glsl__rspack_import_6 = __webpack_require__(73980);
/* import */ var prismjs_components_prism_glsl__rspack_import_6_default = /*#__PURE__*/__webpack_require__.n(prismjs_components_prism_glsl__rspack_import_6);







function getGrammarForLanguage(language) {
    switch(language){
        case "ts":
            return (prismjs__rspack_import_0_default().languages.typescript);
        case "tsx":
            return (prismjs__rspack_import_0_default().languages.tsx);
        case "frag":
        case "vert":
            return (prismjs__rspack_import_0_default().languages.glsl);
        default:
            return GLSL;
    }
}
var TYPES = [
    "bvec2",
    "bvec3",
    "bvec4",
    "dmat2",
    "dmat2x2",
    "dmat2x3",
    "dmat2x4",
    "dmat3",
    "dmat3x2",
    "dmat3x3",
    "dmat3x4",
    "dmat4",
    "dmat4x2",
    "dmat4x3",
    "dmat4x4",
    "dvec2",
    "dvec3",
    "dvec4",
    "float",
    "fvec2",
    "fvec3",
    "fvec4",
    "isampler1D",
    "isampler1DArray",
    "isampler2D",
    "isampler2DArray",
    "isampler2DMS",
    "isampler2DMSArray",
    "isampler2DRect",
    "isampler3D",
    "isamplerBuffer",
    "isamplerCube",
    "isamplerCubeArray",
    "ivec2",
    "ivec3",
    "ivec4",
    "mat2",
    "mat2x2",
    "mat2x3",
    "mat2x4",
    "mat3",
    "mat3x2",
    "mat3x3",
    "mat3x4",
    "mat4",
    "mat4x2",
    "mat4x3",
    "mat4x4",
    "sample",
    "sampler1D",
    "sampler1DArray",
    "sampler1DArrayShadow",
    "sampler1DShadow",
    "sampler2D",
    "sampler2DArray",
    "sampler2DArrayShadow",
    "sampler2DMS",
    "sampler2DMSArray",
    "sampler2DRect",
    "sampler2DRectShadow",
    "sampler2DShadow",
    "sampler3D",
    "samplerBuffer",
    "samplerCube",
    "samplerCubeArray",
    "samplerCubeArrayShadow",
    "samplerCubeShadow",
    "usampler1D",
    "usampler1DArray",
    "usampler2D",
    "usampler2DArray",
    "usampler2DMS",
    "usampler2DMSArray",
    "usampler2DRect",
    "usampler3D",
    "usamplerBuffer",
    "usamplerCube",
    "usamplerCubeArray",
    "uvec2",
    "uvec3",
    "uvec4",
    "vec2",
    "vec3",
    "vec4",
    "void"
];
var KEYWORDS = [
    "centroid",
    "const",
    "discard",
    "else",
    "flat",
    "highp",
    "if",
    "in",
    "inout",
    "invariant",
    "layout",
    "lowp",
    "mediump",
    "noperspective",
    "out",
    "patch",
    "precision",
    "smooth",
    "subroutine",
    "uniform",
    // Reserved for future.
    "active",
    "asm",
    "cast",
    "class",
    "common",
    "enum",
    "extern",
    "external",
    "filter",
    "fixed",
    "goto",
    "half",
    "hvec2",
    "hvec3",
    "hvec4",
    "iimage1D",
    "iimage1DArray",
    "iimage2D",
    "iimage2DArray",
    "iimage3D",
    "iimageBuffer",
    "iimageCube",
    "image1D",
    "image1DArray",
    "image1DArrayShadow",
    "image1DShadow",
    "image2D",
    "image2DArray",
    "image2DArrayShadow",
    "image2DShadow",
    "image3D",
    "imageBuffer",
    "imageCube",
    "inline",
    "input",
    "interface",
    "long",
    "namespace",
    "noinline",
    "output",
    "packed",
    "partition",
    "public",
    "row_major",
    "sampler3DRect",
    "short",
    "sizeof",
    "static",
    "superp",
    "template",
    "this",
    "typedef",
    "uimage1D",
    "uimage1DArray",
    "uimage2D",
    "uimage2DArray",
    "uimage3D",
    "uimageBuffer",
    "uimageCube",
    "union",
    "unsigned",
    "using",
    "volatile"
];
var GLOBALS = [
    "gl_DepthRange",
    "gl_DepthRange.diff",
    "gl_DepthRange.far",
    "gl_DepthRange.near",
    "gl_FragCoord",
    "gl_FragDepth",
    "gl_FrontFacing",
    "gl_InstanceID",
    "gl_PointCoord",
    "gl_PointSize",
    "gl_Position",
    "gl_VertexID"
];
var FUNCTIONS = [
    "abs",
    "acos",
    "acosh",
    "all",
    "any",
    "asin",
    "asinh",
    "atan",
    "atanh",
    "ceil",
    "clamp",
    "cos",
    "cosh",
    "cross",
    "degrees",
    "determinant",
    "dFdx",
    "dFdy",
    "distance",
    "dot",
    "equal",
    "exp",
    "exp2",
    "faceforward",
    "floatBitsToInt",
    "floatBitsToUint",
    "floor",
    "fract",
    "fwidth",
    "greaterThan",
    "greaterThanEqual",
    "intBitsToFloat",
    "inverse",
    "inversesqrt",
    "isinf",
    "isnan",
    "length",
    "lessThan",
    "lessThanEqual",
    "log",
    "log2",
    "matrixCompMult",
    "max",
    "min",
    "mix",
    "mod",
    "modf",
    "normalize",
    "not",
    "notEqual",
    "outerProduct",
    "packHalf2x16",
    "packSnorm2x16",
    "packUnorm2x16",
    "pow",
    "radians",
    "reflect",
    "refract",
    "round",
    "roundEven",
    "sign",
    "sin",
    "sinh",
    "smoothstep",
    "sqrt",
    "step",
    "tan",
    "tanh",
    "texelFetch",
    "texelFetchOffset",
    "texture",
    "textureGrad",
    "textureGradOffset",
    "textureLod",
    "textureLodOffset",
    "textureOffset",
    "textureProj",
    "textureProjGrad",
    "textureProjGradOffset",
    "textureProjLod",
    "textureProjLodOffset",
    "textureProjOffset",
    "textureSize",
    "transpose",
    "trunc",
    "uintBitsToFloat",
    "unpackHalf2x16",
    "unpackSnorm2x16",
    "unpackUnorm2x16"
];
var GLSL = {
    comment: [
        {
            pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/g,
            lookbehind: true,
            greedy: true
        },
        {
            pattern: /(^|[^\\:])\/\/.*/g,
            lookbehind: true,
            greedy: true
        },
        {
            pattern: /^#.+$/g,
            lookbehind: false,
            greedy: true
        }
    ],
    number: {
        pattern: /(^|[^\w$])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?|\d+(?:_\d+)*n|(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?)(?![\w$])/,
        lookbehind: true
    },
    type: makeIdentifiersRX(TYPES),
    keyword: makeIdentifiersRX(KEYWORDS),
    global: makeIdentifiersRX(GLOBALS),
    function: makeIdentifiersRX(FUNCTIONS)
};
function makeIdentifiersRX(words) {
    return {
        pattern: new RegExp("(?:[^a-zA-Z0-9_])(".concat(words.join("|"), ")(?=[^a-zA-Z0-9_])")),
        lookbehind: false,
        greedy: true
    };
}


},
16391(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport safe */ _CodeViewer__rspack_import_0["default"])
});
/* import */ var _CodeViewer__rspack_import_0 = __webpack_require__(21276);



},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL2RlZmF1bHQtc3JjX2NvbXBvbmVudHNfZGVtb19Db2RlVmlld2VyX2luZGV4X3RzLjM5NTlkZmM2ODY4OTdmMGMuanMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2xva29iYW4udGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9Db2RlVmlld2VyL0NvZGVWaWV3ZXIubW9kdWxlLmNzcz9hMmEzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9Db2RlVmlld2VyL0NvZGVWaWV3ZXIudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9Db2RlVmlld2VyL2dyYW1tYXIudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0NvZGVWaWV3ZXIvaW5kZXgudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkNvZGVWaWV3ZXJcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tQ29kZVZpZXdlci1Db2RlVmlld2VyLW1vZHVsZV9Db2RlVmlld2VyX1B0TDdNNVwiLFwicG9wdXBcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tQ29kZVZpZXdlci1Db2RlVmlld2VyLW1vZHVsZV9wb3B1cF9uU0RaQ1JcIn07IiwiaW1wb3J0IFByaXNtIGZyb20gXCJwcmlzbWpzXCI7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbi8vIGltcG9ydCBcInByaXNtanMvdGhlbWVzL3ByaXNtLWNveS5jc3NcIlxuaW1wb3J0IFN0eWxlIGZyb20gXCIuL0NvZGVWaWV3ZXIubW9kdWxlLmNzc1wiO1xuaW1wb3J0IHsgZ2V0R3JhbW1hckZvckxhbmd1YWdlIH0gZnJvbSBcIi4vZ3JhbW1hclwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIENvZGVWaWV3ZXJWaWV3UHJvcHMge1xuXHRpZD86IHN0cmluZztcblx0Y2xhc3NOYW1lPzogc3RyaW5nO1xuXHR2YWx1ZTogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPjtcblx0bGFuZ3VhZ2U6IHN0cmluZztcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQ29kZVZpZXdlclZpZXcocHJvcHM6IENvZGVWaWV3ZXJWaWV3UHJvcHMpIHtcblx0Y29uc3QgeyB2YWx1ZSB9ID0gcHJvcHM7XG5cdGlmICh0eXBlb2YgdmFsdWUgPT09IFwic3RyaW5nXCIpIHtcblx0XHRjb25zdCBzaW5nbGVQcm9wczogU2luZ2xlQ29kZVZpZXdlclZpZXdQcm9wcyA9IHtcblx0XHRcdC4uLnByb3BzLFxuXHRcdFx0dmFsdWUsXG5cdFx0fTtcblx0XHRyZXR1cm4gPFNpbmdsZUNvZGVWaWV3ZXJWaWV3IHsuLi5zaW5nbGVQcm9wc30gLz47XG5cdH1cblx0Y29uc3QgbXVsdGlQcm9wczogTXVsdGlDb2RlVmlld2VyVmlld1Byb3BzID0ge1xuXHRcdC4uLnByb3BzLFxuXHRcdHZhbHVlLFxuXHR9O1xuXHRyZXR1cm4gPE11bHRpQ29kZVZpZXdlclZpZXcgey4uLm11bHRpUHJvcHN9IC8+O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNpbmdsZUNvZGVWaWV3ZXJWaWV3UHJvcHMgZXh0ZW5kcyBDb2RlVmlld2VyVmlld1Byb3BzIHtcblx0dmFsdWU6IHN0cmluZztcbn1cblxuZnVuY3Rpb24gU2luZ2xlQ29kZVZpZXdlclZpZXcocHJvcHM6IFNpbmdsZUNvZGVWaWV3ZXJWaWV3UHJvcHMpIHtcblx0Y29uc3QgcmVmVGltZW91dCA9IFJlYWN0LnVzZVJlZigwKTtcblx0Y29uc3QgW3BvcHVwLCBzZXRQb3B1cF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSk7XG5cdGNvbnN0IHJlZkNvZGUgPSBSZWFjdC51c2VSZWY8bnVsbCB8IEhUTUxFbGVtZW50PihudWxsKTtcblx0UmVhY3QudXNlRWZmZWN0KCgpID0+IHtcblx0XHR3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRjb25zdCBjb2RlID0gcmVmQ29kZS5jdXJyZW50O1xuXHRcdFx0aWYgKCFjb2RlKSByZXR1cm47XG5cblx0XHRcdGNvbnN0IGh0bWwgPSBQcmlzbS5oaWdobGlnaHQoXG5cdFx0XHRcdHByb3BzLnZhbHVlLFxuXHRcdFx0XHRnZXRHcmFtbWFyRm9yTGFuZ3VhZ2UocHJvcHMubGFuZ3VhZ2UpLFxuXHRcdFx0XHRwcm9wcy5sYW5ndWFnZSxcblx0XHRcdCk7XG5cdFx0XHRjb2RlLmlubmVySFRNTCA9IGh0bWw7XG5cdFx0fSwgMTAwKTtcblx0fSwgW3Byb3BzLnZhbHVlLCBwcm9wcy5sYW5ndWFnZSwgcmVmQ29kZS5jdXJyZW50XSk7XG5cdGNvbnN0IGhhbmRsZURvdWJsZUNsaWNrID0gKCkgPT4ge1xuXHRcdG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KHByb3BzLnZhbHVlKS50aGVuKCgpID0+IHtcblx0XHRcdHNldFBvcHVwKHRydWUpO1xuXHRcdFx0d2luZG93LmNsZWFyVGltZW91dChyZWZUaW1lb3V0LmN1cnJlbnQpO1xuXHRcdFx0cmVmVGltZW91dC5jdXJyZW50ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4gc2V0UG9wdXAoZmFsc2UpLCA3MDAwKTtcblx0XHR9KTtcblx0fTtcblx0Y29uc3QgaGFuZGxlUG9wdXBDbGljayA9ICgpID0+IHtcblx0XHRzZXRQb3B1cChmYWxzZSk7XG5cdFx0d2luZG93LmNsZWFyVGltZW91dChyZWZUaW1lb3V0LmN1cnJlbnQpO1xuXHRcdHJlZlRpbWVvdXQuY3VycmVudCA9IDA7XG5cdH07XG5cdHJldHVybiAoXG5cdFx0PGRpdlxuXHRcdFx0Y2xhc3NOYW1lPXtnZXRDbGFzc05hbWVzKHByb3BzKX1cblx0XHRcdG9uRG91YmxlQ2xpY2s9e2hhbmRsZURvdWJsZUNsaWNrfVxuXHRcdFx0aWQ9e3Byb3BzLmlkfVxuXHRcdD5cblx0XHRcdDxwcmU+XG5cdFx0XHRcdDxjb2RlIHJlZj17cmVmQ29kZX0gY2xhc3NOYW1lPXtgbGFuZ3VhZ2UtJHtwcm9wcy5sYW5ndWFnZX1gfSAvPlxuXHRcdFx0PC9wcmU+XG5cdFx0XHR7cG9wdXAgJiYgKFxuXHRcdFx0XHQ8YnV0dG9uXG5cdFx0XHRcdFx0Y2xhc3NOYW1lPXtTdHlsZS5wb3B1cH1cblx0XHRcdFx0XHRvbkNsaWNrPXtoYW5kbGVQb3B1cENsaWNrfVxuXHRcdFx0XHRcdHR5cGU9XCJidXR0b25cIlxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0PGRpdj5UaGlzIGNvZGUgaGFzIGJlZW4gY29waWVkIHRvIHRoZSBjbGlwYm9hcmQhPC9kaXY+XG5cdFx0XHRcdDwvYnV0dG9uPlxuXHRcdFx0KX1cblx0XHQ8L2Rpdj5cblx0KTtcbn1cblxuZnVuY3Rpb24gZ2V0Q2xhc3NOYW1lcyhwcm9wczogQ29kZVZpZXdlclZpZXdQcm9wcyk6IHN0cmluZyB7XG5cdGNvbnN0IGNsYXNzTmFtZXMgPSBbU3R5bGUuQ29kZVZpZXdlcl07XG5cdGlmICh0eXBlb2YgcHJvcHMuY2xhc3NOYW1lID09PSBcInN0cmluZ1wiKSB7XG5cdFx0Y2xhc3NOYW1lcy5wdXNoKHByb3BzLmNsYXNzTmFtZSk7XG5cdH1cblxuXHRyZXR1cm4gY2xhc3NOYW1lcy5qb2luKFwiIFwiKTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBNdWx0aUNvZGVWaWV3ZXJWaWV3UHJvcHMgZXh0ZW5kcyBDb2RlVmlld2VyVmlld1Byb3BzIHtcblx0dmFsdWU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz47XG59XG5cbmZ1bmN0aW9uIE11bHRpQ29kZVZpZXdlclZpZXcocHJvcHM6IE11bHRpQ29kZVZpZXdlclZpZXdQcm9wcykge1xuXHRjb25zdCBjYXB0aW9ucyA9IE9iamVjdC5rZXlzKHByb3BzLnZhbHVlKTtcblx0cmV0dXJuIChcblx0XHQ8PlxuXHRcdFx0e2NhcHRpb25zLm1hcCgoY2FwdGlvbiwgaW5kZXgpID0+IChcblx0XHRcdFx0PGRldGFpbHMga2V5PXtjYXB0aW9ufSBvcGVuPXtmYWxzZX0gaWQ9e3Byb3BzLmlkfT5cblx0XHRcdFx0XHQ8c3VtbWFyeT57Y2FwdGlvbn08L3N1bW1hcnk+XG5cdFx0XHRcdFx0PFNpbmdsZUNvZGVWaWV3ZXJWaWV3XG5cdFx0XHRcdFx0XHR2YWx1ZT17cHJvcHMudmFsdWVbY2FwdGlvbl19XG5cdFx0XHRcdFx0XHRsYW5ndWFnZT17cHJvcHMubGFuZ3VhZ2V9XG5cdFx0XHRcdFx0Lz5cblx0XHRcdFx0PC9kZXRhaWxzPlxuXHRcdFx0KSl9XG5cdFx0PC8+XG5cdCk7XG59XG4iLCJpbXBvcnQgUHJpc20gZnJvbSBcInByaXNtanNcIjtcbmltcG9ydCBcInByaXNtanMvY29tcG9uZW50cy9wcmlzbS1qYXZhc2NyaXB0XCI7XG5pbXBvcnQgXCJwcmlzbWpzL2NvbXBvbmVudHMvcHJpc20tanN4XCI7XG5pbXBvcnQgXCJwcmlzbWpzL2NvbXBvbmVudHMvcHJpc20tdHlwZXNjcmlwdFwiO1xuaW1wb3J0IFwicHJpc21qcy9jb21wb25lbnRzL3ByaXNtLXRzeFwiO1xuaW1wb3J0IFwicHJpc21qcy9jb21wb25lbnRzL3ByaXNtLWNcIjtcbmltcG9ydCBcInByaXNtanMvY29tcG9uZW50cy9wcmlzbS1nbHNsXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRHcmFtbWFyRm9yTGFuZ3VhZ2UobGFuZ3VhZ2U6IHN0cmluZyk6IFByaXNtLkdyYW1tYXIge1xuXHRzd2l0Y2ggKGxhbmd1YWdlKSB7XG5cdFx0Y2FzZSBcInRzXCI6XG5cdFx0XHRyZXR1cm4gUHJpc20ubGFuZ3VhZ2VzLnR5cGVzY3JpcHQ7XG5cdFx0Y2FzZSBcInRzeFwiOlxuXHRcdFx0cmV0dXJuIFByaXNtLmxhbmd1YWdlcy50c3g7XG5cdFx0Y2FzZSBcImZyYWdcIjpcblx0XHRjYXNlIFwidmVydFwiOlxuXHRcdFx0cmV0dXJuIFByaXNtLmxhbmd1YWdlcy5nbHNsO1xuXHRcdGRlZmF1bHQ6XG5cdFx0XHRyZXR1cm4gR0xTTDtcblx0fVxufVxuXG5jb25zdCBUWVBFUyA9IFtcblx0XCJidmVjMlwiLFxuXHRcImJ2ZWMzXCIsXG5cdFwiYnZlYzRcIixcblx0XCJkbWF0MlwiLFxuXHRcImRtYXQyeDJcIixcblx0XCJkbWF0MngzXCIsXG5cdFwiZG1hdDJ4NFwiLFxuXHRcImRtYXQzXCIsXG5cdFwiZG1hdDN4MlwiLFxuXHRcImRtYXQzeDNcIixcblx0XCJkbWF0M3g0XCIsXG5cdFwiZG1hdDRcIixcblx0XCJkbWF0NHgyXCIsXG5cdFwiZG1hdDR4M1wiLFxuXHRcImRtYXQ0eDRcIixcblx0XCJkdmVjMlwiLFxuXHRcImR2ZWMzXCIsXG5cdFwiZHZlYzRcIixcblx0XCJmbG9hdFwiLFxuXHRcImZ2ZWMyXCIsXG5cdFwiZnZlYzNcIixcblx0XCJmdmVjNFwiLFxuXHRcImlzYW1wbGVyMURcIixcblx0XCJpc2FtcGxlcjFEQXJyYXlcIixcblx0XCJpc2FtcGxlcjJEXCIsXG5cdFwiaXNhbXBsZXIyREFycmF5XCIsXG5cdFwiaXNhbXBsZXIyRE1TXCIsXG5cdFwiaXNhbXBsZXIyRE1TQXJyYXlcIixcblx0XCJpc2FtcGxlcjJEUmVjdFwiLFxuXHRcImlzYW1wbGVyM0RcIixcblx0XCJpc2FtcGxlckJ1ZmZlclwiLFxuXHRcImlzYW1wbGVyQ3ViZVwiLFxuXHRcImlzYW1wbGVyQ3ViZUFycmF5XCIsXG5cdFwiaXZlYzJcIixcblx0XCJpdmVjM1wiLFxuXHRcIml2ZWM0XCIsXG5cdFwibWF0MlwiLFxuXHRcIm1hdDJ4MlwiLFxuXHRcIm1hdDJ4M1wiLFxuXHRcIm1hdDJ4NFwiLFxuXHRcIm1hdDNcIixcblx0XCJtYXQzeDJcIixcblx0XCJtYXQzeDNcIixcblx0XCJtYXQzeDRcIixcblx0XCJtYXQ0XCIsXG5cdFwibWF0NHgyXCIsXG5cdFwibWF0NHgzXCIsXG5cdFwibWF0NHg0XCIsXG5cdFwic2FtcGxlXCIsXG5cdFwic2FtcGxlcjFEXCIsXG5cdFwic2FtcGxlcjFEQXJyYXlcIixcblx0XCJzYW1wbGVyMURBcnJheVNoYWRvd1wiLFxuXHRcInNhbXBsZXIxRFNoYWRvd1wiLFxuXHRcInNhbXBsZXIyRFwiLFxuXHRcInNhbXBsZXIyREFycmF5XCIsXG5cdFwic2FtcGxlcjJEQXJyYXlTaGFkb3dcIixcblx0XCJzYW1wbGVyMkRNU1wiLFxuXHRcInNhbXBsZXIyRE1TQXJyYXlcIixcblx0XCJzYW1wbGVyMkRSZWN0XCIsXG5cdFwic2FtcGxlcjJEUmVjdFNoYWRvd1wiLFxuXHRcInNhbXBsZXIyRFNoYWRvd1wiLFxuXHRcInNhbXBsZXIzRFwiLFxuXHRcInNhbXBsZXJCdWZmZXJcIixcblx0XCJzYW1wbGVyQ3ViZVwiLFxuXHRcInNhbXBsZXJDdWJlQXJyYXlcIixcblx0XCJzYW1wbGVyQ3ViZUFycmF5U2hhZG93XCIsXG5cdFwic2FtcGxlckN1YmVTaGFkb3dcIixcblx0XCJ1c2FtcGxlcjFEXCIsXG5cdFwidXNhbXBsZXIxREFycmF5XCIsXG5cdFwidXNhbXBsZXIyRFwiLFxuXHRcInVzYW1wbGVyMkRBcnJheVwiLFxuXHRcInVzYW1wbGVyMkRNU1wiLFxuXHRcInVzYW1wbGVyMkRNU0FycmF5XCIsXG5cdFwidXNhbXBsZXIyRFJlY3RcIixcblx0XCJ1c2FtcGxlcjNEXCIsXG5cdFwidXNhbXBsZXJCdWZmZXJcIixcblx0XCJ1c2FtcGxlckN1YmVcIixcblx0XCJ1c2FtcGxlckN1YmVBcnJheVwiLFxuXHRcInV2ZWMyXCIsXG5cdFwidXZlYzNcIixcblx0XCJ1dmVjNFwiLFxuXHRcInZlYzJcIixcblx0XCJ2ZWMzXCIsXG5cdFwidmVjNFwiLFxuXHRcInZvaWRcIixcbl07XG5cbmNvbnN0IEtFWVdPUkRTID0gW1xuXHRcImNlbnRyb2lkXCIsXG5cdFwiY29uc3RcIixcblx0XCJkaXNjYXJkXCIsXG5cdFwiZWxzZVwiLFxuXHRcImZsYXRcIixcblx0XCJoaWdocFwiLFxuXHRcImlmXCIsXG5cdFwiaW5cIixcblx0XCJpbm91dFwiLFxuXHRcImludmFyaWFudFwiLFxuXHRcImxheW91dFwiLFxuXHRcImxvd3BcIixcblx0XCJtZWRpdW1wXCIsXG5cdFwibm9wZXJzcGVjdGl2ZVwiLFxuXHRcIm91dFwiLFxuXHRcInBhdGNoXCIsXG5cdFwicHJlY2lzaW9uXCIsXG5cdFwic21vb3RoXCIsXG5cdFwic3Vicm91dGluZVwiLFxuXHRcInVuaWZvcm1cIixcblx0Ly8gUmVzZXJ2ZWQgZm9yIGZ1dHVyZS5cblx0XCJhY3RpdmVcIixcblx0XCJhc21cIixcblx0XCJjYXN0XCIsXG5cdFwiY2xhc3NcIixcblx0XCJjb21tb25cIixcblx0XCJlbnVtXCIsXG5cdFwiZXh0ZXJuXCIsXG5cdFwiZXh0ZXJuYWxcIixcblx0XCJmaWx0ZXJcIixcblx0XCJmaXhlZFwiLFxuXHRcImdvdG9cIixcblx0XCJoYWxmXCIsXG5cdFwiaHZlYzJcIixcblx0XCJodmVjM1wiLFxuXHRcImh2ZWM0XCIsXG5cdFwiaWltYWdlMURcIixcblx0XCJpaW1hZ2UxREFycmF5XCIsXG5cdFwiaWltYWdlMkRcIixcblx0XCJpaW1hZ2UyREFycmF5XCIsXG5cdFwiaWltYWdlM0RcIixcblx0XCJpaW1hZ2VCdWZmZXJcIixcblx0XCJpaW1hZ2VDdWJlXCIsXG5cdFwiaW1hZ2UxRFwiLFxuXHRcImltYWdlMURBcnJheVwiLFxuXHRcImltYWdlMURBcnJheVNoYWRvd1wiLFxuXHRcImltYWdlMURTaGFkb3dcIixcblx0XCJpbWFnZTJEXCIsXG5cdFwiaW1hZ2UyREFycmF5XCIsXG5cdFwiaW1hZ2UyREFycmF5U2hhZG93XCIsXG5cdFwiaW1hZ2UyRFNoYWRvd1wiLFxuXHRcImltYWdlM0RcIixcblx0XCJpbWFnZUJ1ZmZlclwiLFxuXHRcImltYWdlQ3ViZVwiLFxuXHRcImlubGluZVwiLFxuXHRcImlucHV0XCIsXG5cdFwiaW50ZXJmYWNlXCIsXG5cdFwibG9uZ1wiLFxuXHRcIm5hbWVzcGFjZVwiLFxuXHRcIm5vaW5saW5lXCIsXG5cdFwib3V0cHV0XCIsXG5cdFwicGFja2VkXCIsXG5cdFwicGFydGl0aW9uXCIsXG5cdFwicHVibGljXCIsXG5cdFwicm93X21ham9yXCIsXG5cdFwic2FtcGxlcjNEUmVjdFwiLFxuXHRcInNob3J0XCIsXG5cdFwic2l6ZW9mXCIsXG5cdFwic3RhdGljXCIsXG5cdFwic3VwZXJwXCIsXG5cdFwidGVtcGxhdGVcIixcblx0XCJ0aGlzXCIsXG5cdFwidHlwZWRlZlwiLFxuXHRcInVpbWFnZTFEXCIsXG5cdFwidWltYWdlMURBcnJheVwiLFxuXHRcInVpbWFnZTJEXCIsXG5cdFwidWltYWdlMkRBcnJheVwiLFxuXHRcInVpbWFnZTNEXCIsXG5cdFwidWltYWdlQnVmZmVyXCIsXG5cdFwidWltYWdlQ3ViZVwiLFxuXHRcInVuaW9uXCIsXG5cdFwidW5zaWduZWRcIixcblx0XCJ1c2luZ1wiLFxuXHRcInZvbGF0aWxlXCIsXG5dO1xuXG5jb25zdCBHTE9CQUxTID0gW1xuXHRcImdsX0RlcHRoUmFuZ2VcIixcblx0XCJnbF9EZXB0aFJhbmdlLmRpZmZcIixcblx0XCJnbF9EZXB0aFJhbmdlLmZhclwiLFxuXHRcImdsX0RlcHRoUmFuZ2UubmVhclwiLFxuXHRcImdsX0ZyYWdDb29yZFwiLFxuXHRcImdsX0ZyYWdEZXB0aFwiLFxuXHRcImdsX0Zyb250RmFjaW5nXCIsXG5cdFwiZ2xfSW5zdGFuY2VJRFwiLFxuXHRcImdsX1BvaW50Q29vcmRcIixcblx0XCJnbF9Qb2ludFNpemVcIixcblx0XCJnbF9Qb3NpdGlvblwiLFxuXHRcImdsX1ZlcnRleElEXCIsXG5dO1xuXG5jb25zdCBGVU5DVElPTlMgPSBbXG5cdFwiYWJzXCIsXG5cdFwiYWNvc1wiLFxuXHRcImFjb3NoXCIsXG5cdFwiYWxsXCIsXG5cdFwiYW55XCIsXG5cdFwiYXNpblwiLFxuXHRcImFzaW5oXCIsXG5cdFwiYXRhblwiLFxuXHRcImF0YW5oXCIsXG5cdFwiY2VpbFwiLFxuXHRcImNsYW1wXCIsXG5cdFwiY29zXCIsXG5cdFwiY29zaFwiLFxuXHRcImNyb3NzXCIsXG5cdFwiZGVncmVlc1wiLFxuXHRcImRldGVybWluYW50XCIsXG5cdFwiZEZkeFwiLFxuXHRcImRGZHlcIixcblx0XCJkaXN0YW5jZVwiLFxuXHRcImRvdFwiLFxuXHRcImVxdWFsXCIsXG5cdFwiZXhwXCIsXG5cdFwiZXhwMlwiLFxuXHRcImZhY2Vmb3J3YXJkXCIsXG5cdFwiZmxvYXRCaXRzVG9JbnRcIixcblx0XCJmbG9hdEJpdHNUb1VpbnRcIixcblx0XCJmbG9vclwiLFxuXHRcImZyYWN0XCIsXG5cdFwiZndpZHRoXCIsXG5cdFwiZ3JlYXRlclRoYW5cIixcblx0XCJncmVhdGVyVGhhbkVxdWFsXCIsXG5cdFwiaW50Qml0c1RvRmxvYXRcIixcblx0XCJpbnZlcnNlXCIsXG5cdFwiaW52ZXJzZXNxcnRcIixcblx0XCJpc2luZlwiLFxuXHRcImlzbmFuXCIsXG5cdFwibGVuZ3RoXCIsXG5cdFwibGVzc1RoYW5cIixcblx0XCJsZXNzVGhhbkVxdWFsXCIsXG5cdFwibG9nXCIsXG5cdFwibG9nMlwiLFxuXHRcIm1hdHJpeENvbXBNdWx0XCIsXG5cdFwibWF4XCIsXG5cdFwibWluXCIsXG5cdFwibWl4XCIsXG5cdFwibW9kXCIsXG5cdFwibW9kZlwiLFxuXHRcIm5vcm1hbGl6ZVwiLFxuXHRcIm5vdFwiLFxuXHRcIm5vdEVxdWFsXCIsXG5cdFwib3V0ZXJQcm9kdWN0XCIsXG5cdFwicGFja0hhbGYyeDE2XCIsXG5cdFwicGFja1Nub3JtMngxNlwiLFxuXHRcInBhY2tVbm9ybTJ4MTZcIixcblx0XCJwb3dcIixcblx0XCJyYWRpYW5zXCIsXG5cdFwicmVmbGVjdFwiLFxuXHRcInJlZnJhY3RcIixcblx0XCJyb3VuZFwiLFxuXHRcInJvdW5kRXZlblwiLFxuXHRcInNpZ25cIixcblx0XCJzaW5cIixcblx0XCJzaW5oXCIsXG5cdFwic21vb3Roc3RlcFwiLFxuXHRcInNxcnRcIixcblx0XCJzdGVwXCIsXG5cdFwidGFuXCIsXG5cdFwidGFuaFwiLFxuXHRcInRleGVsRmV0Y2hcIixcblx0XCJ0ZXhlbEZldGNoT2Zmc2V0XCIsXG5cdFwidGV4dHVyZVwiLFxuXHRcInRleHR1cmVHcmFkXCIsXG5cdFwidGV4dHVyZUdyYWRPZmZzZXRcIixcblx0XCJ0ZXh0dXJlTG9kXCIsXG5cdFwidGV4dHVyZUxvZE9mZnNldFwiLFxuXHRcInRleHR1cmVPZmZzZXRcIixcblx0XCJ0ZXh0dXJlUHJvalwiLFxuXHRcInRleHR1cmVQcm9qR3JhZFwiLFxuXHRcInRleHR1cmVQcm9qR3JhZE9mZnNldFwiLFxuXHRcInRleHR1cmVQcm9qTG9kXCIsXG5cdFwidGV4dHVyZVByb2pMb2RPZmZzZXRcIixcblx0XCJ0ZXh0dXJlUHJvak9mZnNldFwiLFxuXHRcInRleHR1cmVTaXplXCIsXG5cdFwidHJhbnNwb3NlXCIsXG5cdFwidHJ1bmNcIixcblx0XCJ1aW50Qml0c1RvRmxvYXRcIixcblx0XCJ1bnBhY2tIYWxmMngxNlwiLFxuXHRcInVucGFja1Nub3JtMngxNlwiLFxuXHRcInVucGFja1Vub3JtMngxNlwiLFxuXTtcblxuY29uc3QgR0xTTDogUHJpc20uR3JhbW1hciA9IHtcblx0Y29tbWVudDogW1xuXHRcdHtcblx0XHRcdHBhdHRlcm46IC8oXnxbXlxcXFxdKVxcL1xcKltcXHNcXFNdKj8oPzpcXCpcXC98JCkvZyxcblx0XHRcdGxvb2tiZWhpbmQ6IHRydWUsXG5cdFx0XHRncmVlZHk6IHRydWUsXG5cdFx0fSxcblx0XHR7XG5cdFx0XHRwYXR0ZXJuOiAvKF58W15cXFxcOl0pXFwvXFwvLiovZyxcblx0XHRcdGxvb2tiZWhpbmQ6IHRydWUsXG5cdFx0XHRncmVlZHk6IHRydWUsXG5cdFx0fSxcblx0XHR7XG5cdFx0XHRwYXR0ZXJuOiAvXiMuKyQvZyxcblx0XHRcdGxvb2tiZWhpbmQ6IGZhbHNlLFxuXHRcdFx0Z3JlZWR5OiB0cnVlLFxuXHRcdH0sXG5cdF0sXG5cdG51bWJlcjoge1xuXHRcdHBhdHRlcm46XG5cdFx0XHQvKF58W15cXHckXSkoPzpOYU58SW5maW5pdHl8MFtiQl1bMDFdKyg/Ol9bMDFdKykqbj98MFtvT11bMC03XSsoPzpfWzAtN10rKSpuP3wwW3hYXVtcXGRBLUZhLWZdKyg/Ol9bXFxkQS1GYS1mXSspKm4/fFxcZCsoPzpfXFxkKykqbnwoPzpcXGQrKD86X1xcZCspKig/OlxcLig/OlxcZCsoPzpfXFxkKykqKT8pP3xcXC5cXGQrKD86X1xcZCspKikoPzpbRWVdWystXT9cXGQrKD86X1xcZCspKik/KSg/IVtcXHckXSkvLFxuXHRcdGxvb2tiZWhpbmQ6IHRydWUsXG5cdH0sXG5cdHR5cGU6IG1ha2VJZGVudGlmaWVyc1JYKFRZUEVTKSxcblx0a2V5d29yZDogbWFrZUlkZW50aWZpZXJzUlgoS0VZV09SRFMpLFxuXHRnbG9iYWw6IG1ha2VJZGVudGlmaWVyc1JYKEdMT0JBTFMpLFxuXHRmdW5jdGlvbjogbWFrZUlkZW50aWZpZXJzUlgoRlVOQ1RJT05TKSxcbn07XG5cbmZ1bmN0aW9uIG1ha2VJZGVudGlmaWVyc1JYKHdvcmRzOiBzdHJpbmdbXSkge1xuXHRyZXR1cm4ge1xuXHRcdHBhdHRlcm46IG5ldyBSZWdFeHAoXG5cdFx0XHRgKD86W15hLXpBLVowLTlfXSkoJHt3b3Jkcy5qb2luKFwifFwiKX0pKD89W15hLXpBLVowLTlfXSlgLFxuXHRcdCksXG5cdFx0bG9va2JlaGluZDogZmFsc2UsXG5cdFx0Z3JlZWR5OiB0cnVlLFxuXHR9O1xufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0NvZGVWaWV3ZXJcIjtcbiJdLCJuYW1lcyI6WyJQcmlzbSIsIlJlYWN0IiwiU3R5bGUiLCJnZXRHcmFtbWFyRm9yTGFuZ3VhZ2UiLCJDb2RlVmlld2VyVmlldyIsInByb3BzIiwidmFsdWUiLCJzaW5nbGVQcm9wcyIsIlNpbmdsZUNvZGVWaWV3ZXJWaWV3IiwibXVsdGlQcm9wcyIsIk11bHRpQ29kZVZpZXdlclZpZXciLCJyZWZUaW1lb3V0IiwiX1JlYWN0X3VzZVN0YXRlIiwicG9wdXAiLCJzZXRQb3B1cCIsInJlZkNvZGUiLCJ3aW5kb3ciLCJjb2RlIiwiaHRtbCIsImhhbmRsZURvdWJsZUNsaWNrIiwibmF2aWdhdG9yIiwiaGFuZGxlUG9wdXBDbGljayIsImdldENsYXNzTmFtZXMiLCJjbGFzc05hbWVzIiwiY2FwdGlvbnMiLCJPYmplY3QiLCJjYXB0aW9uIiwiaW5kZXgiLCJsYW5ndWFnZSIsIkdMU0wiLCJUWVBFUyIsIktFWVdPUkRTIiwiR0xPQkFMUyIsIkZVTkNUSU9OUyIsIm1ha2VJZGVudGlmaWVyc1JYIiwid29yZHMiLCJSZWdFeHAiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLDBKQUEwSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEOUk7QUFDRztBQUMvQix3Q0FBd0M7QUFDSTtBQUNNO0FBU25DLFNBQVNJLGVBQWVDLEtBQTBCO0lBQ2hFLElBQVFDLFFBQVVELE1BQVZDO0lBQ1IsSUFBSSxPQUFPQSxVQUFVLFVBQVU7UUFDOUIsSUFBTUMsY0FBeUMsd0NBQzNDRjtZQUNIQyxPQUFBQTs7UUFFRCxxQkFBTyxrREFBQ0UseUNBQXlCRDs7Ozs7SUFDbEM7SUFDQSxJQUFNRSxhQUF1Qyx3Q0FDekNKO1FBQ0hDLE9BQUFBOztJQUVELHFCQUFPLGtEQUFDSSx3Q0FBd0JEOzs7OztBQUNqQztBQU1BLFNBQVNELHFCQUFxQkgsS0FBZ0M7SUFDN0QsSUFBTU0sYUFBYVYsNkJBQVksQ0FBQztJQUNoQyxJQUEwQlcsbUNBQUFBLCtCQUFjLENBQUMsWUFBbENDLFFBQW1CRCxvQkFBWkUsV0FBWUY7SUFDMUIsSUFBTUcsVUFBVWQsNkJBQVksQ0FBcUI7SUFDakRBLGdDQUFlLENBQUM7UUFDZmUsT0FBTyxVQUFVLENBQUM7WUFDakIsSUFBTUMsT0FBT0YsUUFBUSxPQUFPO1lBQzVCLElBQUksQ0FBQ0UsTUFBTTtZQUVYLElBQU1DLE9BQU9sQiw0Q0FBZSxDQUMzQkssTUFBTSxLQUFLLEVBQ1hGLG1EQUFxQkEsQ0FBQ0UsTUFBTSxRQUFRLEdBQ3BDQSxNQUFNLFFBQVE7WUFFZlksS0FBSyxTQUFTLEdBQUdDO1FBQ2xCLEdBQUc7SUFDSixHQUFHO1FBQUNiLE1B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