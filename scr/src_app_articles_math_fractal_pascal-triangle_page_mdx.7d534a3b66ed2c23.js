"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_math_fractal_pascal-triangle_page_mdx"], {
55632(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"main":"src-app-articles-math-fractal-pascal-triangle-_-triangle-module_main_ksikX0"});

},
33793(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"canvas2d":"src-components-Canvas2d-Canvas2d-module_canvas2d_kmyJp7"});

},
17015(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  makeCanvasTriangleSlow: () => (makeCanvasTriangleSlow)
});
/* import */ var _tolokoban_tgd__rspack_import_0 = __webpack_require__(47578);
/* import */ var _util__rspack_import_1 = __webpack_require__(79255);
/* import */ var _row_generator__rspack_import_2 = __webpack_require__(23663);



function makeCanvasTriangleSlow(size, modulo) {
    var colors = (0,_util__rspack_import_1.makeColors)(modulo, 50);
    var _tgdCanvasCreateWithContext2D = (0,_tolokoban_tgd__rspack_import_0.tgdCanvasCreateWithContext2D)(size, size), canvas = _tgdCanvasCreateWithContext2D.canvas, ctx = _tgdCanvasCreateWithContext2D.ctx;
    var generator = new _row_generator__rspack_import_2.RowGenerator();
    for(var row = 0; row < size; row++){
        var line = generator.next();
        for(var col = 0; col <= row; col++){
            var value = line[col] % modulo;
            var color = colors[value];
            ctx.fillStyle = color;
            ctx.fillRect(col, row, 1, 1);
        }
    }
    return canvas;
}


},
23663(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  RowGenerator: () => (RowGenerator)
});
/* import */ var _util__rspack_import_0 = __webpack_require__(79255);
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

var RowGenerator = /*#__PURE__*/ function() {
    "use strict";
    function RowGenerator() {
        var modulo = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 256;
        _class_call_check(this, RowGenerator);
        _define_property(this, "modulo", void 0);
        _define_property(this, "current", void 0);
        this.modulo = modulo;
        this.current = [];
    }
    _create_class(RowGenerator, [
        {
            key: "next",
            value: function next() {
                var _this = this;
                var current = this.current;
                if (current.length === 0) {
                    this.current = [
                        1
                    ];
                } else {
                    var newCurrent = (0,_util__rspack_import_0.range)(this.current.length + 1).map(function(index) {
                        var _current_, _current_index;
                        return (((_current_ = current[index - 1]) !== null && _current_ !== void 0 ? _current_ : 0) + ((_current_index = current[index]) !== null && _current_index !== void 0 ? _current_index : 0)) % _this.modulo;
                    });
                    this.current = newCurrent;
                }
                return this.current.slice();
            }
        }
    ]);
    return RowGenerator;
}();


},
69777(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Test: () => (Test)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_Canvas2d__rspack_import_1 = __webpack_require__(83074);
/* import */ var _canvas__rspack_import_2 = __webpack_require__(17015);



function Test() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_Canvas2d__rspack_import_1.ViewCanvas2d, {
        factory: function factory() {
            return (0,_canvas__rspack_import_2.makeCanvasTriangleSlow)(1024, 13);
        }
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/_/test.tsx",
        lineNumber: 5,
        columnNumber: 9
    }, this);
}


},
84665(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PascalTriangle: () => (PascalTriangle)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _triangle_module_css__rspack_import_2 = __webpack_require__(55632);
/* import */ var _util__rspack_import_3 = __webpack_require__(79255);
/* import */ var _row_generator__rspack_import_4 = __webpack_require__(23663);





function PascalTriangle(param) {
    var _this = this;
    var rows = param.rows, modulo = param.modulo;
    var colors = useColors(modulo);
    var generator = new _row_generator__rspack_import_4.RowGenerator();
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _triangle_module_css__rspack_import_2["default"].main,
        children: (0,_util__rspack_import_3.range)(rows).map(function(row) {
            return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                children: generator.next().map(function(value, index) {
                    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        style: {
                            background: colors[value % modulo]
                        },
                        title: "".concat(value),
                        children: value
                    }, index, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/_/triangle.tsx",
                        lineNumber: 20,
                        columnNumber: 7
                    }, _this);
                })
            }, row, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/_/triangle.tsx",
                lineNumber: 18,
                columnNumber: 5
            }, _this);
        })
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/_/triangle.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, this);
}
function useColors(modulo) {
    return react__rspack_import_1_default().useMemo(function() {
        return (0,_util__rspack_import_3.makeColors)(modulo);
    }, [
        modulo
    ]);
}


},
79255(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  makeColors: () => (makeColors),
  range: () => (range)
});
function range(count) {
    return Array.from(Array(count).keys());
}
function makeColors(count) {
    var lightness = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 33;
    return range(count + 1).map(function(index) {
        return "lch(".concat(lightness, "% 130% ").concat(Math.round(260 + index * 360 / count) % 360, "deg) /* index = ").concat(index, " */");
    });
}


},
2178(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewCanvas2d: () => (ViewCanvas2d)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_ui__rspack_import_1 = __webpack_require__(62430);
/* import */ var _Canvas2d_module_css__rspack_import_2 = __webpack_require__(33793);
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



var $ = _tolokoban_ui__rspack_import_1.Theme.classNames;
function ViewCanvas2d(props) {
    var style = _object_spread({}, (0,_tolokoban_ui__rspack_import_1.styleCommon)(props));
    var handleMount = function handleMount(img) {
        if (!img) return;
        var canvas = props.factory();
        img.width = canvas.width;
        img.height = canvas.height;
        img.src = canvas.toDataURL();
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: $.join(props.className, _Canvas2d_module_css__rspack_import_2["default"].canvas2d),
        style: style,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("img", {
            ref: handleMount
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/Canvas2d/Canvas2d.tsx",
            lineNumber: 27,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/Canvas2d/Canvas2d.tsx",
        lineNumber: 26,
        columnNumber: 3
    }, this);
}


},
83074(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ViewCanvas2d: () => (/* reexport safe */ _Canvas2d__rspack_import_0.ViewCanvas2d)
});
/* import */ var _Canvas2d__rspack_import_0 = __webpack_require__(2178);



},
95787(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_3 = __webpack_require__(28453);
/* import */ var _triangle__rspack_import_1 = __webpack_require__(84665);
/* import */ var _test__rspack_import_2 = __webpack_require__(69777);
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
        p: "p"
    }, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Pascal triangle and fractals"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                lineNumber: 4,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "https://en.wikipedia.org/wiki/Pascal%27s_triangle",
                        children: "pascal triangle"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                        lineNumber: 6,
                        columnNumber: 5
                    }, this),
                    " has\nmany properties. One of them deals with fractals."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Look at this triangle below. We have set colors depending on the oddness of the\nvalue (orange for odd, blue for even)."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_triangle__rspack_import_1.PascalTriangle, {
                rows: 11,
                modulo: 2
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "You can see triangles appearing. But it would be better to have a view from far\nand that's we will do in this example."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_test__rspack_import_2.Test, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
                lineNumber: 17,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_3.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/math/fractal/pascal-triangle/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbWF0aF9mcmFjdGFsX3Bhc2NhbC10cmlhbmdsZV9wYWdlX21keC43ZDUzNGEzYjY2ZWQyYzIzLmpzIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9sb2tvYmFuLnRnZC8uL3NyYy9hcHAvYXJ0aWNsZXMvbWF0aC9mcmFjdGFsL3Bhc2NhbC10cmlhbmdsZS9fL3RyaWFuZ2xlLm1vZHVsZS5jc3M/NDRhYiIsIndlYnBhY2s6Ly90b2xva29iYW4udGdkLy4vc3JjL2NvbXBvbmVudHMvQ2FudmFzMmQvQ2FudmFzMmQubW9kdWxlLmNzcz80MzJmIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tYXRoL2ZyYWN0YWwvcGFzY2FsLXRyaWFuZ2xlL18vY2FudmFzLnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tYXRoL2ZyYWN0YWwvcGFzY2FsLXRyaWFuZ2xlL18vcm93LWdlbmVyYXRvci50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbWF0aC9mcmFjdGFsL3Bhc2NhbC10cmlhbmdsZS9fL3Rlc3QudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tYXRoL2ZyYWN0YWwvcGFzY2FsLXRyaWFuZ2xlL18vdHJpYW5nbGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tYXRoL2ZyYWN0YWwvcGFzY2FsLXRyaWFuZ2xlL18vdXRpbC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL0NhbnZhczJkL0NhbnZhczJkLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL0NhbnZhczJkL2luZGV4LnRzIiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy9tYXRoL2ZyYWN0YWwvcGFzY2FsLXRyaWFuZ2xlL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtYWluXCI6XCJzcmMtYXBwLWFydGljbGVzLW1hdGgtZnJhY3RhbC1wYXNjYWwtdHJpYW5nbGUtXy10cmlhbmdsZS1tb2R1bGVfbWFpbl9rc2lrWDBcIn07IiwiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNhbnZhczJkXCI6XCJzcmMtY29tcG9uZW50cy1DYW52YXMyZC1DYW52YXMyZC1tb2R1bGVfY2FudmFzMmRfa215SnA3XCJ9OyIsImltcG9ydCB7IHRnZENhbnZhc0NyZWF0ZVdpdGhDb250ZXh0MkQgfSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIjtcblxuaW1wb3J0IHsgbWFrZUNvbG9ycyB9IGZyb20gXCIuL3V0aWxcIjtcbmltcG9ydCB7IFJvd0dlbmVyYXRvciB9IGZyb20gXCIuL3Jvdy1nZW5lcmF0b3JcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VDYW52YXNUcmlhbmdsZVNsb3coc2l6ZTogbnVtYmVyLCBtb2R1bG86IG51bWJlcikge1xuXHRjb25zdCBjb2xvcnMgPSBtYWtlQ29sb3JzKG1vZHVsbywgNTApO1xuXHRjb25zdCB7IGNhbnZhcywgY3R4IH0gPSB0Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEKHNpemUsIHNpemUpO1xuXHRjb25zdCBnZW5lcmF0b3IgPSBuZXcgUm93R2VuZXJhdG9yKCk7XG5cdGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IHNpemU7IHJvdysrKSB7XG5cdFx0Y29uc3QgbGluZSA9IGdlbmVyYXRvci5uZXh0KCk7XG5cdFx0Zm9yIChsZXQgY29sID0gMDsgY29sIDw9IHJvdzsgY29sKyspIHtcblx0XHRcdGNvbnN0IHZhbHVlID0gbGluZVtjb2xdICUgbW9kdWxvO1xuXHRcdFx0Y29uc3QgY29sb3IgPSBjb2xvcnNbdmFsdWVdO1xuXHRcdFx0Y3R4LmZpbGxTdHlsZSA9IGNvbG9yO1xuXHRcdFx0Y3R4LmZpbGxSZWN0KGNvbCwgcm93LCAxLCAxKTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIGNhbnZhcztcbn1cbiIsImltcG9ydCB7IHJhbmdlIH0gZnJvbSBcIi4vdXRpbFwiO1xuXG5leHBvcnQgY2xhc3MgUm93R2VuZXJhdG9yIHtcblx0cHJpdmF0ZSBjdXJyZW50OiBudW1iZXJbXSA9IFtdO1xuXG5cdGNvbnN0cnVjdG9yKHB1YmxpYyByZWFkb25seSBtb2R1bG8gPSAyNTYpIHt9XG5cblx0bmV4dCgpOiBudW1iZXJbXSB7XG5cdFx0Y29uc3QgeyBjdXJyZW50IH0gPSB0aGlzO1xuXHRcdGlmIChjdXJyZW50Lmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0dGhpcy5jdXJyZW50ID0gWzFdO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb25zdCBuZXdDdXJyZW50OiBudW1iZXJbXSA9IHJhbmdlKHRoaXMuY3VycmVudC5sZW5ndGggKyAxKS5tYXAoXG5cdFx0XHRcdChpbmRleCkgPT5cblx0XHRcdFx0XHQoKGN1cnJlbnRbaW5kZXggLSAxXSA/PyAwKSArIChjdXJyZW50W2luZGV4XSA/PyAwKSkgJSB0aGlzLm1vZHVsbyxcblx0XHRcdCk7XG5cdFx0XHR0aGlzLmN1cnJlbnQgPSBuZXdDdXJyZW50O1xuXHRcdH1cblxuXHRcdHJldHVybiB0aGlzLmN1cnJlbnQuc2xpY2UoKTtcblx0fVxufVxuIiwiaW1wb3J0IHsgVmlld0NhbnZhczJkIH0gZnJvbSBcIkAvY29tcG9uZW50cy9DYW52YXMyZFwiO1xuaW1wb3J0IHsgbWFrZUNhbnZhc1RyaWFuZ2xlU2xvdyB9IGZyb20gXCIuL2NhbnZhc1wiO1xuXG5leHBvcnQgZnVuY3Rpb24gVGVzdCgpIHtcblx0cmV0dXJuIDxWaWV3Q2FudmFzMmQgZmFjdG9yeT17KCkgPT4gbWFrZUNhbnZhc1RyaWFuZ2xlU2xvdygxMDI0LCAxMyl9IC8+O1xufVxuIiwiaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuXG5pbXBvcnQgc3R5bGVzIGZyb20gXCIuL3RyaWFuZ2xlLm1vZHVsZS5jc3NcIjtcbmltcG9ydCB7IG1ha2VDb2xvcnMsIHJhbmdlIH0gZnJvbSBcIi4vdXRpbFwiO1xuaW1wb3J0IHsgUm93R2VuZXJhdG9yIH0gZnJvbSBcIi4vcm93LWdlbmVyYXRvclwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIFBhc2NhbFRyaWFuZ2xlUHJvcHMge1xuXHRyb3dzOiBudW1iZXI7XG5cdG1vZHVsbzogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gUGFzY2FsVHJpYW5nbGUoeyByb3dzLCBtb2R1bG8gfTogUGFzY2FsVHJpYW5nbGVQcm9wcykge1xuXHRjb25zdCBjb2xvcnM6IHN0cmluZ1tdID0gdXNlQ29sb3JzKG1vZHVsbyk7XG5cdGNvbnN0IGdlbmVyYXRvciA9IG5ldyBSb3dHZW5lcmF0b3IoKTtcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17c3R5bGVzLm1haW59PlxuXHRcdFx0e3JhbmdlKHJvd3MpLm1hcCgocm93KSA9PiAoXG5cdFx0XHRcdDxkaXYga2V5PXtyb3d9PlxuXHRcdFx0XHRcdHtnZW5lcmF0b3IubmV4dCgpLm1hcCgodmFsdWUsIGluZGV4KSA9PiAoXG5cdFx0XHRcdFx0XHQ8ZGl2XG5cdFx0XHRcdFx0XHRcdGtleT17aW5kZXh9XG5cdFx0XHRcdFx0XHRcdHN0eWxlPXt7IGJhY2tncm91bmQ6IGNvbG9yc1t2YWx1ZSAlIG1vZHVsb10gfX1cblx0XHRcdFx0XHRcdFx0dGl0bGU9e2Ake3ZhbHVlfWB9XG5cdFx0XHRcdFx0XHQ+XG5cdFx0XHRcdFx0XHRcdHt2YWx1ZX1cblx0XHRcdFx0XHRcdDwvZGl2PlxuXHRcdFx0XHRcdCkpfVxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdCkpfVxuXHRcdDwvZGl2PlxuXHQpO1xufVxuXG5mdW5jdGlvbiB1c2VDb2xvcnMobW9kdWxvOiBudW1iZXIpOiBzdHJpbmdbXSB7XG5cdHJldHVybiBSZWFjdC51c2VNZW1vKCgpID0+IG1ha2VDb2xvcnMobW9kdWxvKSwgW21vZHVsb10pO1xufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIHJhbmdlKGNvdW50OiBudW1iZXIpOiBudW1iZXJbXSB7XG5cdHJldHVybiBBcnJheS5mcm9tKEFycmF5KGNvdW50KS5rZXlzKCkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWFrZUNvbG9ycyhjb3VudDogbnVtYmVyLCBsaWdodG5lc3MgPSAzMyk6IHN0cmluZ1tdIHtcblx0cmV0dXJuIHJhbmdlKGNvdW50ICsgMSkubWFwKFxuXHRcdChpbmRleCkgPT5cblx0XHRcdGBsY2goJHtsaWdodG5lc3N9JSAxMzAlICR7TWF0aC5yb3VuZCgyNjAgKyAoaW5kZXggKiAzNjApIC8gY291bnQpICUgMzYwfWRlZykgLyogaW5kZXggPSAke2luZGV4fSAqL2AsXG5cdCk7XG59XG4iLCJpbXBvcnQgdHlwZSAqIGFzIFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuXG5pbXBvcnQgeyBUaGVtZSwgdHlwZSBDb21tb25Qcm9wcywgc3R5bGVDb21tb24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiO1xuXG5pbXBvcnQgU3R5bGVzIGZyb20gXCIuL0NhbnZhczJkLm1vZHVsZS5jc3NcIjtcblxuY29uc3QgJCA9IFRoZW1lLmNsYXNzTmFtZXM7XG5cbmV4cG9ydCB0eXBlIFZpZXdDYW52YXMyZFByb3BzID0gQ29tbW9uUHJvcHMgJiB7XG5cdGZhY3RvcnkoKTogSFRNTENhbnZhc0VsZW1lbnQ7XG59O1xuXG5leHBvcnQgZnVuY3Rpb24gVmlld0NhbnZhczJkKHByb3BzOiBWaWV3Q2FudmFzMmRQcm9wcykge1xuXHRjb25zdCBzdHlsZTogUmVhY3QuQ1NTUHJvcGVydGllcyA9IHtcblx0XHQuLi5zdHlsZUNvbW1vbihwcm9wcyksXG5cdH07XG5cdGNvbnN0IGhhbmRsZU1vdW50ID0gKGltZzogSFRNTEltYWdlRWxlbWVudCB8IG51bGwpID0+IHtcblx0XHRpZiAoIWltZykgcmV0dXJuO1xuXG5cdFx0Y29uc3QgY2FudmFzID0gcHJvcHMuZmFjdG9yeSgpO1xuXHRcdGltZy53aWR0aCA9IGNhbnZhcy53aWR0aDtcblx0XHRpbWcuaGVpZ2h0ID0gY2FudmFzLmhlaWdodDtcblx0XHRpbWcuc3JjID0gY2FudmFzLnRvRGF0YVVSTCgpO1xuXHR9O1xuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXskLmpvaW4ocHJvcHMuY2xhc3NOYW1lLCBTdHlsZXMuY2FudmFzMmQpfSBzdHlsZT17c3R5bGV9PlxuXHRcdFx0PGltZyByZWY9e2hhbmRsZU1vdW50fSAvPlxuXHRcdDwvZGl2PlxuXHQpO1xufVxuIiwiZXhwb3J0ICogZnJvbSBcIi4vQ2FudmFzMmRcIjtcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsidGdkQ2FudmFzQ3JlYXRlV2l0aENvbnRleHQyRCIsIm1ha2VDb2xvcnMiLCJSb3dHZW5lcmF0b3IiLCJtYWtlQ2FudmFzVHJpYW5nbGVTbG93Iiwic2l6ZSIsIm1vZHVsbyIsImNvbG9ycyIsIl90Z2RDYW52YXNDcmVhdGVXaXRoQ29udGV4dDJEIiwiY2FudmFzIiwiY3R4IiwiZ2VuZXJhdG9yIiwicm93IiwibGluZSIsImNvbCIsInZhbHVlIiwiY29sb3IiLCJyYW5nZSIsIm5leHQiLCJjdXJyZW50IiwibmV3Q3VycmVudCIsImluZGV4IiwiX2N1cnJlbnRfIiwiX2N1cnJlbnRfaW5kZXgiLCJWaWV3Q2FudmFzMmQiLCJUZXN0IiwiZmFjdG9yeSIsIlJlYWN0Iiwic3R5bGVzIiwiUGFzY2FsVHJpYW5nbGUiLCJwYXJhbSIsInJvd3MiLCJ1c2VDb2xvcnMiLCJjb3VudCIsIkFycmF5IiwibGlnaHRuZXNzIiwiTWF0aCIsIlRoZW1lIiwic3R5bGVDb21tb24iLCJTdHlsZXMiLCIkIiwicHJvcHMiLCJzdHlsZSIsImhhbmRsZU1vdW50IiwiaW1nIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLHFGQUFxRixFOzs7Ozs7OztBQ0RyRztBQUNBLHNEQUFlLENBQUMscUVBQXFFLEU7Ozs7Ozs7Ozs7O0FDRHZCO0FBRTFCO0FBQ1c7QUFFeEMsU0FBU0csdUJBQXVCQyxJQUFZLEVBQUVDLE1BQWM7SUFDbEUsSUFBTUMsU0FBU0wscUNBQVVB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