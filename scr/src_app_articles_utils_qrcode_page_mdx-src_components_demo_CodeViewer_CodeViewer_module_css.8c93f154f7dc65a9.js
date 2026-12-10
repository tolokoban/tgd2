"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_utils_qrcode_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css"], {
9779(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"InputFile":"src-components-InputFile-InputFile-module_InputFile_i4po6F"});

},
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
98974(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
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




function Demo() {
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState("https://tolokoban.github.io/tgd2"), 2), text = _React_useState[0], setText = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState("M"), 2), errorCorrection = _React_useState1[0], setErrorCorrection = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState(null), 2), decoded = _React_useState2[0], setDecoded = _React_useState2[1];
    var _React_useState3 = _sliced_to_array(react__rspack_import_3_default().useState(""), 2), error = _React_useState3[0], setError = _React_useState3[1];
    var refContainer = react__rspack_import_3_default().useRef(null);
    react__rspack_import_3_default().useEffect(function() {
        var container = refContainer.current;
        if (!container) return;
        try {
            var canvas = createAndCheck(text, errorCorrection, setDecoded);
            container.replaceChildren(canvas);
            setError("");
        } catch (ex) {
            container.replaceChildren();
            setError(_instanceof(ex, Error) ? ex.message : "".concat(ex));
        }
    }, [
        text,
        errorCorrection
    ]);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputText, {
                label: "Text to encode",
                value: text,
                onChange: setText
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                lineNumber: 26,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewOptions, {
                label: "Error correction",
                value: errorCorrection,
                onChange: function onChange(value) {
                    return setErrorCorrection(value);
                },
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "L (7%)"
                    }, "L", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                        lineNumber: 31,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "M (15%)"
                    }, "M", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                        lineNumber: 32,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "Q (25%)"
                    }, "Q", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                        lineNumber: 33,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        children: "H (30%)"
                    }, "H", false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                        lineNumber: 34,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                lineNumber: 27,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                ref: refContainer
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                lineNumber: 36,
                columnNumber: 13
            }, this),
            error ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                style: {
                    color: "#f77"
                },
                children: error
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                lineNumber: 38,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                        children: "tgdQRCodeRead()"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                        lineNumber: 41,
                        columnNumber: 21
                    }, this),
                    " reads back: ",
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("b", {
                        children: decoded !== null && decoded !== void 0 ? decoded : "(nothing)"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                        lineNumber: 41,
                        columnNumber: 62
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
                lineNumber: 40,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/create.demo.tsx",
        lineNumber: 25,
        columnNumber: 9
    }, this);
}
// #begin createAndCheck()
function createAndCheck(text, errorCorrection, setDecoded) {
    var canvas = (0,_tolokoban_tgd__rspack_import_1.tgdQRCodeCreate)(text, {
        size: 256,
        errorCorrection: errorCorrection,
        margin: 2
    });
    // Decode the image we just created, to check the round trip.
    setDecoded((0,_tolokoban_tgd__rspack_import_1.tgdQRCodeRead)(canvas));
    return canvas;
} // #end


},
20577(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _create_demo__rspack_import_2 = __webpack_require__(98974);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "createAndCheck()": "function createAndCheck(\n    text: string,\n    errorCorrection: TgdQRCodeErrorCorrection,\n    setDecoded: (text: string | null) => void,\n): HTMLCanvasElement {\n    const canvas = tgdQRCodeCreate(text, {\n        size: 256,\n        errorCorrection,\n        margin: 2,\n    })\n    // Decode the image we just created, to check the round trip.\n    setDecoded(tgdQRCodeRead(canvas))\n    return canvas\n}"
};
var FULL = "import { type TgdQRCodeErrorCorrection, tgdQRCodeCreate, tgdQRCodeRead } from \"@tolokoban/tgd\"\nimport { ViewInputText, ViewOptions } from \"@tolokoban/ui\"\nimport React from \"react\"\n\nexport default function Demo() {\n    const [text, setText] = React.useState(\"https://tolokoban.github.io/tgd2\")\n    const [errorCorrection, setErrorCorrection] = React.useState<TgdQRCodeErrorCorrection>(\"M\")\n    const [decoded, setDecoded] = React.useState<string | null>(null)\n    const [error, setError] = React.useState(\"\")\n    const refContainer = React.useRef<HTMLDivElement | null>(null)\n    React.useEffect(() => {\n        const container = refContainer.current\n        if (!container) return\n\n        try {\n            const canvas = createAndCheck(text, errorCorrection, setDecoded)\n            container.replaceChildren(canvas)\n            setError(\"\")\n        } catch (ex) {\n            container.replaceChildren()\n            setError(ex instanceof Error ? ex.message : `${ex}`)\n        }\n    }, [text, errorCorrection])\n    return (\n        <div>\n            <ViewInputText label=\"Text to encode\" value={text} onChange={setText} />\n            <ViewOptions\n                label=\"Error correction\"\n                value={errorCorrection}\n                onChange={(value) => setErrorCorrection(value as TgdQRCodeErrorCorrection)}>\n                <div key=\"L\">L (7%)</div>\n                <div key=\"M\">M (15%)</div>\n                <div key=\"Q\">Q (25%)</div>\n                <div key=\"H\">H (30%)</div>\n            </ViewOptions>\n            <div ref={refContainer} />\n            {error ? (\n                <p style={{ color: \"#f77\" }}>{error}</p>\n            ) : (\n                <p>\n                    <code>tgdQRCodeRead()</code> reads back: <b>{decoded ?? \"(nothing)\"}</b>\n                </p>\n            )}\n        </div>\n    )\n}\n\nfunction createAndCheck(\n    text: string,\n    errorCorrection: TgdQRCodeErrorCorrection,\n    setDecoded: (text: string | null) => void,\n): HTMLCanvasElement {\n    const canvas = tgdQRCodeCreate(text, {\n        size: 256,\n        errorCorrection,\n        margin: 2,\n    })\n    // Decode the image we just created, to check the round trip.\n    setDecoded(tgdQRCodeRead(canvas))\n    return canvas\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_create_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_create/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
48731(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _photo_demo__rspack_import_2 = __webpack_require__(58796);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "findAndRead()": "function findAndRead(photo: HTMLCanvasElement) {\n\tconst geometry = tgdQRCodeFind(photo)\n\tif (!geometry) return { extracted: null, text: null }\n\n\tconst extracted = tgdQRCodeExtract(photo, geometry)\n\t// Draw the outline after the extraction, so it does not alter the QR Code.\n\tdrawGeometry(photo, geometry)\n\treturn { extracted, text: tgdQRCodeRead(extracted) }\n}",
    "drawGeometry()": 'function drawGeometry(canvas: HTMLCanvasElement, geometry: TgdQRCodeGeometry) {\n\tconst ctx = canvas.getContext("2d")\n\tif (!ctx) return\n\n\tconst { x0, y0, x1, y1, x2, y2, x3, y3 } = geometry\n\tctx.strokeStyle = "#f0f"\n\tctx.lineWidth = Math.max(3, canvas.width / 100)\n\tctx.beginPath()\n\tctx.moveTo(x0, y0)\n\tctx.lineTo(x1, y1)\n\tctx.lineTo(x2, y2)\n\tctx.lineTo(x3, y3)\n\tctx.closePath()\n\tctx.stroke()\n}',
    "makeSamplePhoto()": '/**\n * A fake photo: a rotated QR Code on a gradient.\n */\nfunction makeSamplePhoto(): HTMLCanvasElement {\n\tconst canvas = document.createElement("canvas")\n\tcanvas.width = 640\n\tcanvas.height = 480\n\tconst ctx = canvas.getContext("2d")\n\tif (!ctx) return canvas\n\n\tconst gradient = ctx.createLinearGradient(0, 0, 640, 480)\n\tgradient.addColorStop(0, "#555")\n\tgradient.addColorStop(1, "#ccc")\n\tctx.fillStyle = gradient\n\tctx.fillRect(0, 0, 640, 480)\n\tconst qrcode = tgdQRCodeCreate("Found me!", { size: 220, margin: 2 })\n\tctx.save()\n\tctx.translate(320, 240)\n\tctx.rotate(0.5)\n\tctx.transform(1, 0.15, -0.1, 0.9, 0, 0)\n\tctx.drawImage(qrcode, -110, -110)\n\tctx.restore()\n\treturn canvas\n}',
    "imageToCanvas()": '/**\n * Photos from phones are big: 1024 pixels are enough to find a QR Code.\n */\nfunction imageToCanvas(img: HTMLImageElement): HTMLCanvasElement {\n\tconst scale = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight))\n\tconst canvas = document.createElement("canvas")\n\tcanvas.width = Math.round(img.naturalWidth * scale)\n\tcanvas.height = Math.round(img.naturalHeight * scale)\n\tcanvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height)\n\tURL.revokeObjectURL(img.src)\n\treturn canvas\n}'
};
var FULL = 'import {\n\ttype TgdQRCodeGeometry,\n\ttgdQRCodeCreate,\n\ttgdQRCodeExtract,\n\ttgdQRCodeFind,\n\ttgdQRCodeRead,\n} from "@tolokoban/tgd"\nimport React from "react"\nimport InputFile from "@/components/InputFile"\n\nexport default function Demo() {\n\tconst [result, setResult] = React.useState("")\n\tconst refPhoto = React.useRef<HTMLDivElement | null>(null)\n\tconst refExtracted = React.useRef<HTMLDivElement | null>(null)\n\tconst analyze = React.useCallback((photo: HTMLCanvasElement) => {\n\t\tconst photoContainer = refPhoto.current\n\t\tconst extractedContainer = refExtracted.current\n\t\tif (!photoContainer || !extractedContainer) return\n\n\t\tconst { extracted, text } = findAndRead(photo)\n\t\tphoto.style.width = "100%"\n\t\tphotoContainer.replaceChildren(photo)\n\t\textractedContainer.replaceChildren(...(extracted ? [extracted] : []))\n\t\tsetResult(text ?? "No QR Code has been found.")\n\t}, [])\n\tReact.useEffect(() => analyze(makeSamplePhoto()), [analyze])\n\tconst handleLoad = ({ data, type }: { data: ArrayBuffer | string; type: string }) => {\n\t\tconst img = new Image()\n\t\timg.onload = () => analyze(imageToCanvas(img))\n\t\timg.src = URL.createObjectURL(new Blob([data], { type }))\n\t}\n\treturn (\n\t\t<div>\n\t\t\t<InputFile accept="image/*" onLoad={handleLoad}>\n\t\t\t\tLoad your own photo\n\t\t\t</InputFile>\n\t\t\t<div style={{ display: "flex", gap: "1em", alignItems: "flex-start" }}>\n\t\t\t\t<div ref={refPhoto} style={{ flex: "2 1 0" }} />\n\t\t\t\t<div ref={refExtracted} style={{ flex: "1 1 0" }} />\n\t\t\t</div>\n\t\t\t<p>\n\t\t\t\tResult: <b>{result}</b>\n\t\t\t</p>\n\t\t</div>\n\t)\n}\n\nfunction findAndRead(photo: HTMLCanvasElement) {\n\tconst geometry = tgdQRCodeFind(photo)\n\tif (!geometry) return { extracted: null, text: null }\n\n\tconst extracted = tgdQRCodeExtract(photo, geometry)\n\t// Draw the outline after the extraction, so it does not alter the QR Code.\n\tdrawGeometry(photo, geometry)\n\treturn { extracted, text: tgdQRCodeRead(extracted) }\n}\n\nfunction drawGeometry(canvas: HTMLCanvasElement, geometry: TgdQRCodeGeometry) {\n\tconst ctx = canvas.getContext("2d")\n\tif (!ctx) return\n\n\tconst { x0, y0, x1, y1, x2, y2, x3, y3 } = geometry\n\tctx.strokeStyle = "#f0f"\n\tctx.lineWidth = Math.max(3, canvas.width / 100)\n\tctx.beginPath()\n\tctx.moveTo(x0, y0)\n\tctx.lineTo(x1, y1)\n\tctx.lineTo(x2, y2)\n\tctx.lineTo(x3, y3)\n\tctx.closePath()\n\tctx.stroke()\n}\n\n/**\n * A fake photo: a rotated QR Code on a gradient.\n */\nfunction makeSamplePhoto(): HTMLCanvasElement {\n\tconst canvas = document.createElement("canvas")\n\tcanvas.width = 640\n\tcanvas.height = 480\n\tconst ctx = canvas.getContext("2d")\n\tif (!ctx) return canvas\n\n\tconst gradient = ctx.createLinearGradient(0, 0, 640, 480)\n\tgradient.addColorStop(0, "#555")\n\tgradient.addColorStop(1, "#ccc")\n\tctx.fillStyle = gradient\n\tctx.fillRect(0, 0, 640, 480)\n\tconst qrcode = tgdQRCodeCreate("Found me!", { size: 220, margin: 2 })\n\tctx.save()\n\tctx.translate(320, 240)\n\tctx.rotate(0.5)\n\tctx.transform(1, 0.15, -0.1, 0.9, 0, 0)\n\tctx.drawImage(qrcode, -110, -110)\n\tctx.restore()\n\treturn canvas\n}\n\n/**\n * Photos from phones are big: 1024 pixels are enough to find a QR Code.\n */\nfunction imageToCanvas(img: HTMLImageElement): HTMLCanvasElement {\n\tconst scale = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight))\n\tconst canvas = document.createElement("canvas")\n\tcanvas.width = Math.round(img.naturalWidth * scale)\n\tcanvas.height = Math.round(img.naturalHeight * scale)\n\tcanvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height)\n\tURL.revokeObjectURL(img.src)\n\treturn canvas\n}\n';
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_photo_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/index.tsx",
                    lineNumber: 24,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/index.tsx",
                lineNumber: 23,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/index.tsx",
                lineNumber: 26,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true);
}


},
58796(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var react__rspack_import_2 = __webpack_require__(96540);
/* import */ var react__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_2);
/* import */ var _components_InputFile__rspack_import_3 = __webpack_require__(5242);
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




function Demo() {
    var _React_useState = _sliced_to_array(react__rspack_import_2_default().useState(""), 2), result = _React_useState[0], setResult = _React_useState[1];
    var refPhoto = react__rspack_import_2_default().useRef(null);
    var refExtracted = react__rspack_import_2_default().useRef(null);
    var analyze = react__rspack_import_2_default().useCallback(function(photo) {
        var _extractedContainer;
        var photoContainer = refPhoto.current;
        var extractedContainer = refExtracted.current;
        if (!photoContainer || !extractedContainer) return;
        var _findAndRead = findAndRead(photo), extracted = _findAndRead.extracted, text = _findAndRead.text;
        photo.style.width = "100%";
        photoContainer.replaceChildren(photo);
        (_extractedContainer = extractedContainer).replaceChildren.apply(_extractedContainer, _to_consumable_array(extracted ? [
            extracted
        ] : []));
        setResult(text !== null && text !== void 0 ? text : "No QR Code has been found.");
    }, []);
    react__rspack_import_2_default().useEffect(function() {
        return analyze(makeSamplePhoto());
    }, [
        analyze
    ]);
    var handleLoad = function handleLoad(param) {
        var data = param.data, type = param.type;
        var img = new Image();
        img.onload = function() {
            return analyze(imageToCanvas(img));
        };
        img.src = URL.createObjectURL(new Blob([
            data
        ], {
            type: type
        }));
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_InputFile__rspack_import_3["default"], {
                accept: "image/*",
                onLoad: handleLoad,
                children: "Load your own photo"
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
                lineNumber: 28,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                style: {
                    display: "flex",
                    gap: "1em",
                    alignItems: "flex-start"
                },
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        ref: refPhoto,
                        style: {
                            flex: "2 1 0"
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
                        lineNumber: 32,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        ref: refExtracted,
                        style: {
                            flex: "1 1 0"
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
                        lineNumber: 33,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
                lineNumber: 31,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                children: [
                    "Result: ",
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("b", {
                        children: result
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
                        lineNumber: 36,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
                lineNumber: 35,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_photo/photo.demo.tsx",
        lineNumber: 27,
        columnNumber: 9
    }, this);
}
// #begin findAndRead()
function findAndRead(photo) {
    var geometry = (0,_tolokoban_tgd__rspack_import_1.tgdQRCodeFind)(photo);
    if (!geometry) return {
        extracted: null,
        text: null
    };
    var extracted = (0,_tolokoban_tgd__rspack_import_1.tgdQRCodeExtract)(photo, geometry);
    // Draw the outline after the extraction, so it does not alter the QR Code.
    drawGeometry(photo, geometry);
    return {
        extracted: extracted,
        text: (0,_tolokoban_tgd__rspack_import_1.tgdQRCodeRead)(extracted)
    };
}
// #end
// #begin drawGeometry()
function drawGeometry(canvas, geometry) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var x0 = geometry.x0, y0 = geometry.y0, x1 = geometry.x1, y1 = geometry.y1, x2 = geometry.x2, y2 = geometry.y2, x3 = geometry.x3, y3 = geometry.y3;
    ctx.strokeStyle = "#f0f";
    ctx.lineWidth = Math.max(3, canvas.width / 100);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.stroke();
}
// #end
// #begin makeSamplePhoto()
/**
 * A fake photo: a rotated QR Code on a gradient.
 */ function makeSamplePhoto() {
    var canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 480;
    var ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    var gradient = ctx.createLinearGradient(0, 0, 640, 480);
    gradient.addColorStop(0, "#555");
    gradient.addColorStop(1, "#ccc");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 640, 480);
    var qrcode = (0,_tolokoban_tgd__rspack_import_1.tgdQRCodeCreate)("Found me!", {
        size: 220,
        margin: 2
    });
    ctx.save();
    ctx.translate(320, 240);
    ctx.rotate(0.5);
    ctx.transform(1, 0.15, -0.1, 0.9, 0, 0);
    ctx.drawImage(qrcode, -110, -110);
    ctx.restore();
    return canvas;
}
// #end
// #begin imageToCanvas()
/**
 * Photos from phones are big: 1024 pixels are enough to find a QR Code.
 */ function imageToCanvas(img) {
    var _canvas_getContext;
    var scale = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight));
    var canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    (_canvas_getContext = canvas.getContext("2d")) === null || _canvas_getContext === void 0 ? void 0 : _canvas_getContext.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(img.src);
    return canvas;
} // #end


},
19678(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _webcam_demo__rspack_import_2 = __webpack_require__(69692);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "scan()": "function scan(video: HTMLVideoElement, overlay: HTMLCanvasElement, signal: AbortSignal) {\n    return tgdQRCodeWebcam({\n        signal,\n        video,\n        onFrame: (geometry) => drawOverlay(overlay, video, geometry),\n    })\n}",
    "drawOverlay()": "function drawOverlay(overlay: HTMLCanvasElement, video: HTMLVideoElement, geometry: TgdQRCodeGeometry | null) {\n    // The geometry is in the pixels of the video stream.\n    overlay.width = video.videoWidth\n    overlay.height = video.videoHeight\n    const ctx = overlay.getContext(\"2d\")\n    if (!ctx || !geometry) return\n\n    const { x0, y0, x1, y1, x2, y2, x3, y3 } = geometry\n    ctx.strokeStyle = \"#0f0\"\n    ctx.lineWidth = 4\n    ctx.beginPath()\n    ctx.moveTo(x0, y0)\n    ctx.lineTo(x1, y1)\n    ctx.lineTo(x2, y2)\n    ctx.lineTo(x3, y3)\n    ctx.closePath()\n    ctx.stroke()\n}"
};
var FULL = "import { type TgdQRCodeGeometry, tgdQRCodeWebcam } from \"@tolokoban/tgd\"\nimport { IconCamera, IconClose, ViewButton } from \"@tolokoban/ui\"\nimport React from \"react\"\n\nexport default function Demo() {\n    const [scanning, setScanning] = React.useState(false)\n    const [result, setResult] = React.useState(\"\")\n    const refVideo = React.useRef<HTMLVideoElement | null>(null)\n    const refOverlay = React.useRef<HTMLCanvasElement | null>(null)\n    const refAbort = React.useRef<AbortController | null>(null)\n    // Stop the webcam if the user leaves the page.\n    React.useEffect(() => () => refAbort.current?.abort(), [])\n    const start = () => {\n        const video = refVideo.current\n        const overlay = refOverlay.current\n        if (!video || !overlay) return\n\n        const abort = new AbortController()\n        refAbort.current = abort\n        setScanning(true)\n        setResult(\"\")\n        scan(video, overlay, abort.signal)\n            .then((text) => setResult(text ?? \"Cancelled.\"))\n            .catch((ex) => setResult(`Error: ${ex instanceof Error ? ex.message : ex}`))\n            .finally(() => setScanning(false))\n    }\n    return (\n        <div>\n            {scanning ? (\n                <ViewButton icon={IconClose} onClick={() => refAbort.current?.abort()}>\n                    Stop\n                </ViewButton>\n            ) : (\n                <ViewButton icon={IconCamera} onClick={start}>\n                    Scan a QR Code with the webcam\n                </ViewButton>\n            )}\n            <div\n                style={{\n                    position: \"relative\",\n                    maxWidth: \"480px\",\n                    display: scanning ? \"block\" : \"none\",\n                }}>\n                <video ref={refVideo} style={{ width: \"100%\", display: \"block\" }} />\n                <canvas ref={refOverlay} style={{ position: \"absolute\", inset: 0, width: \"100%\", height: \"100%\" }} />\n            </div>\n            {result && (\n                <p>\n                    Result: <b>{result}</b>\n                </p>\n            )}\n        </div>\n    )\n}\n\nfunction scan(video: HTMLVideoElement, overlay: HTMLCanvasElement, signal: AbortSignal) {\n    return tgdQRCodeWebcam({\n        signal,\n        video,\n        onFrame: (geometry) => drawOverlay(overlay, video, geometry),\n    })\n}\n\nfunction drawOverlay(overlay: HTMLCanvasElement, video: HTMLVideoElement, geometry: TgdQRCodeGeometry | null) {\n    // The geometry is in the pixels of the video stream.\n    overlay.width = video.videoWidth\n    overlay.height = video.videoHeight\n    const ctx = overlay.getContext(\"2d\")\n    if (!ctx || !geometry) return\n\n    const { x0, y0, x1, y1, x2, y2, x3, y3 } = geometry\n    ctx.strokeStyle = \"#0f0\"\n    ctx.lineWidth = 4\n    ctx.beginPath()\n    ctx.moveTo(x0, y0)\n    ctx.lineTo(x1, y1)\n    ctx.lineTo(x2, y2)\n    ctx.lineTo(x3, y3)\n    ctx.closePath()\n    ctx.stroke()\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_webcam_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
69692(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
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




function Demo() {
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), scanning = _React_useState[0], setScanning = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(""), 2), result = _React_useState1[0], setResult = _React_useState1[1];
    var refVideo = react__rspack_import_3_default().useRef(null);
    var refOverlay = react__rspack_import_3_default().useRef(null);
    var refAbort = react__rspack_import_3_default().useRef(null);
    // Stop the webcam if the user leaves the page.
    react__rspack_import_3_default().useEffect(function() {
        return function() {
            var _refAbort_current;
            return (_refAbort_current = refAbort.current) === null || _refAbort_current === void 0 ? void 0 : _refAbort_current.abort();
        };
    }, []);
    var start = function start() {
        var video = refVideo.current;
        var overlay = refOverlay.current;
        if (!video || !overlay) return;
        var abort = new AbortController();
        refAbort.current = abort;
        setScanning(true);
        setResult("");
        scan(video, overlay, abort.signal).then(function(text) {
            return setResult(text !== null && text !== void 0 ? text : "Cancelled.");
        }).catch(function(ex) {
            return setResult("Error: ".concat(_instanceof(ex, Error) ? ex.message : ex));
        }).finally(function() {
            return setScanning(false);
        });
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        children: [
            scanning ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                icon: _tolokoban_ui__rspack_import_2.IconClose,
                onClick: function onClick() {
                    var _refAbort_current;
                    return (_refAbort_current = refAbort.current) === null || _refAbort_current === void 0 ? void 0 : _refAbort_current.abort();
                },
                children: "Stop"
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                lineNumber: 30,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                icon: _tolokoban_ui__rspack_import_2.IconCamera,
                onClick: start,
                children: "Scan a QR Code with the webcam"
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                lineNumber: 34,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                style: {
                    position: "relative",
                    maxWidth: "480px",
                    display: scanning ? "block" : "none"
                },
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("video", {
                        ref: refVideo,
                        style: {
                            width: "100%",
                            display: "block"
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                        lineNumber: 44,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("canvas", {
                        ref: refOverlay,
                        style: {
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%"
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                        lineNumber: 45,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                lineNumber: 38,
                columnNumber: 13
            }, this),
            result && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                children: [
                    "Result: ",
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("b", {
                        children: result
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                        lineNumber: 49,
                        columnNumber: 29
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
                lineNumber: 48,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/_webcam/webcam.demo.tsx",
        lineNumber: 28,
        columnNumber: 9
    }, this);
}
// #begin scan()
function scan(video, overlay, signal) {
    return (0,_tolokoban_tgd__rspack_import_1.tgdQRCodeWebcam)({
        signal: signal,
        video: video,
        onFrame: function onFrame(geometry) {
            return drawOverlay(overlay, video, geometry);
        }
    });
}
// #end
// #begin drawOverlay()
function drawOverlay(overlay, video, geometry) {
    // The geometry is in the pixels of the video stream.
    overlay.width = video.videoWidth;
    overlay.height = video.videoHeight;
    var ctx = overlay.getContext("2d");
    if (!ctx || !geometry) return;
    var x0 = geometry.x0, y0 = geometry.y0, x1 = geometry.x1, y1 = geometry.y1, x2 = geometry.x2, y2 = geometry.y2, x3 = geometry.x3, y3 = geometry.y3;
    ctx.strokeStyle = "#0f0";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.stroke();
} // #end


},
43012(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (InputFile)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var _InputFile_module_css__rspack_import_3 = __webpack_require__(9779);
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




var $ = _tolokoban_ui__rspack_import_2.Theme.classNames;
function InputFile(param) {
    var className = param.className, accept = param.accept, children = param.children, onLoad = param.onLoad;
    var ref = react__rspack_import_1_default().useRef(null);
    var handleClick = function handleClick() {
        var input = ref.current;
        if (!input) return;
        input.click();
    };
    var handleChange = function handleChange() {
        var input = ref.current;
        if (!input || !input.files) return;
        var _input_files = _sliced_to_array(input.files, 1), file = _input_files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(evt) {
            var _ref;
            var _evt_target;
            onLoad({
                name: file.name,
                size: file.size,
                type: file.type,
                data: (_ref = (_evt_target = evt.target) === null || _evt_target === void 0 ? void 0 : _evt_target.result) !== null && _ref !== void 0 ? _ref : ""
            });
        };
        reader.readAsArrayBuffer(file);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: $.join(className, _InputFile_module_css__rspack_import_3["default"].InputFile),
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                ref: ref,
                type: "file",
                accept: accept,
                onChange: handleChange
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/InputFile/InputFile.tsx",
                lineNumber: 52,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                icon: _tolokoban_ui__rspack_import_2.IconImport,
                onClick: handleClick,
                children: children
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/InputFile/InputFile.tsx",
                lineNumber: 53,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/components/InputFile/InputFile.tsx",
        lineNumber: 51,
        columnNumber: 3
    }, this);
}


},
5242(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport safe */ _InputFile__rspack_import_0["default"])
});
/* import */ var _InputFile__rspack_import_0 = __webpack_require__(43012);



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
55839(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_4 = __webpack_require__(28453);
/* import */ var _create__rspack_import_1 = __webpack_require__(20577);
/* import */ var _photo__rspack_import_2 = __webpack_require__(48731);
/* import */ var _webcam__rspack_import_3 = __webpack_require__(19678);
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
        code: "code",
        h1: "h1",
        h2: "h2",
        hr: "hr",
        li: "li",
        ol: "ol",
        p: "p",
        pre: "pre",
        span: "span",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_4.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "QR Codes"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Create and read QR Codes, without any external library."
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/functions/tgdQRCodeCreate.html",
                    children: "tgdQRCodeCreate"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                    lineNumber: 9,
                    columnNumber: 4
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 9,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_create__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "tgdQRCodeCreate(text, options)"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 13,
                        columnNumber: 1
                    }, this),
                    " returns a square canvas. The text is encoded in UTF-8 with the\nsmallest version (from 1 to 40) that can hold it. Options:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "size"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 16,
                                columnNumber: 3
                            }, this),
                            ": side of the canvas, in pixels (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "256"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 16,
                                columnNumber: 50
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "errorCorrection"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 17,
                                columnNumber: 3
                            }, this),
                            ": ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"L\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 17,
                                columnNumber: 22
                            }, this),
                            ", ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"M\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 17,
                                columnNumber: 29
                            }, this),
                            ", ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"Q\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 17,
                                columnNumber: 36
                            }, this),
                            " or ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"H\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 17,
                                columnNumber: 45
                            }, this),
                            " (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"M\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 17,
                                columnNumber: 60
                            }, this),
                            "). The higher, the more damage the code survives, and the bigger it gets."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "margin"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 18,
                                columnNumber: 3
                            }, this),
                            ": white border, in modules (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "4"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 18,
                                columnNumber: 47
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "colorDark"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 19,
                                columnNumber: 3
                            }, this),
                            " / ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "colorLight"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 19,
                                columnNumber: 17
                            }, this),
                            ": CSS colors (default black on white)."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 16,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Reading a QR Code from a picture"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 21,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_photo__rspack_import_2["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 23,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "Reading a QR Code from a photo takes three steps:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 25,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ol, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "docs/functions/tgdQRCodeFind.html",
                                children: "tgdQRCodeFind"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 27,
                                columnNumber: 4
                            }, this),
                            " looks for the QR Code, even rotated or seen in\nperspective, and returns its ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "docs/interfaces/TgdQRCodeGeometry.html",
                                children: "geometry"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 28,
                                columnNumber: 33
                            }, this),
                            ": its four corners\nand its number of modules (the little squares), or ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "null"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 29,
                                columnNumber: 55
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 27,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "docs/functions/tgdQRCodeExtract.html",
                                children: "tgdQRCodeExtract"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 30,
                                columnNumber: 4
                            }, this),
                            " samples each module of this geometry and\npaints a straight, pure black and white QR Code."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 30,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                                href: "docs/functions/tgdQRCodeRead.html",
                                children: "tgdQRCodeRead"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 32,
                                columnNumber: 4
                            }, this),
                            " decodes it, and returns the text or ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "null"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 32,
                                columnNumber: 91
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 32,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 27,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
                        }, this),
                        " geometry = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "tgdQRCodeFind"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
                        }, this),
                        "(photo)\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "if"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
                        }, this),
                        " (geometry) {\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "const"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
                        }, this),
                        " text = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "tgdQRCodeRead"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "tgdQRCodeExtract"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
                        }, this),
                        "(photo, geometry))\n}\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                    lineNumber: 34,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 34,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "docs/functions/tgdQRCodeWebcam.html",
                    children: "tgdQRCodeWebcam"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                    lineNumber: 41,
                    columnNumber: 4
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 41,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_webcam__rspack_import_3["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 43,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "tgdQRCodeWebcam(options)"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 45,
                        columnNumber: 1
                    }, this),
                    " opens the webcam (the back camera on phones), and resolves to the text of\nthe first QR Code it reads. Then it stops the webcam. Options:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 45,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "signal"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 48,
                                columnNumber: 3
                            }, this),
                            ": an ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "AbortSignal"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 48,
                                columnNumber: 16
                            }, this),
                            " to stop scanning. The promise then resolves to ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "null"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 48,
                                columnNumber: 77
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 48,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "video"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 49,
                                columnNumber: 3
                            }, this),
                            ": a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "<video>"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 49,
                                columnNumber: 14
                            }, this),
                            " element to show the stream to the user."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 49,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "onFrame(geometry)"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 50,
                                columnNumber: 3
                            }, this),
                            ": called after each scan, with the geometry of the QR Code (or ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "null"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 50,
                                columnNumber: 85
                            }, this),
                            "), in\npixels of the video stream. Useful to draw a frame around the code."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 50,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "facingMode"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 52,
                                columnNumber: 3
                            }, this),
                            ": ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"environment\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 52,
                                columnNumber: 17
                            }, this),
                            " (default) or ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "\"user\""
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 52,
                                columnNumber: 46
                            }, this),
                            "."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 52,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "interval"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 53,
                                columnNumber: 3
                            }, this),
                            ": seconds between two scans (default ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "0.1"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                                lineNumber: 53,
                                columnNumber: 50
                            }, this),
                            ")."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                        lineNumber: 53,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 48,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 55,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/articles/utils",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                    lineNumber: 57,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
                lineNumber: 57,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_4.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/utils/qrcode/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfdXRpbHNfcXJjb2RlX3BhZ2VfbWR4LXNyY19jb21wb25lbnRzX2RlbW9fQ29kZVZpZXdlcl9Db2RlVmlld2VyX21vZHVsZV9jc3MuOGM5M2YxNTRmN2RjNjVhOS5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9JbnB1dEZpbGUvSW5wdXRGaWxlLm1vZHVsZS5jc3M/NDEwOCIsIndlYnBhY2s6Ly90b2xva29iYW4udGdkLy4vc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9EZW1vQ29kZS5tb2R1bGUuY3NzP2NlNDIiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL3V0aWxzL3FyY29kZS9fY3JlYXRlL2NyZWF0ZS5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvdXRpbHMvcXJjb2RlL19jcmVhdGUvaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy91dGlscy9xcmNvZGUvX3Bob3RvL2luZGV4LnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvdXRpbHMvcXJjb2RlL19waG90by9waG90by5kZW1vLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvdXRpbHMvcXJjb2RlL193ZWJjYW0vaW5kZXgudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2FwcC9hcnRpY2xlcy91dGlscy9xcmNvZGUvX3dlYmNhbS93ZWJjYW0uZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9JbnB1dEZpbGUvSW5wdXRGaWxlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL0lucHV0RmlsZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvRGVtb0NvZGUudHN4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvc3JjL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZS9pbmRleC50cyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvdXRpbHMvcXJjb2RlL3BhZ2UubWR4IiwiL2hvbWUvdG9sb2tvYmFuL0NvZGUvZ2l0aHViL2dhbWUvdGdkMi9kb2Mvbm9kZV9tb2R1bGVzL0BtZHgtanMvcmVhY3QvbGliL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBjc3MtZXh0cmFjdC1yc3BhY2stcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJJbnB1dEZpbGVcIjpcInNyYy1jb21wb25lbnRzLUlucHV0RmlsZS1JbnB1dEZpbGUtbW9kdWxlX0lucHV0RmlsZV9pNHBvNkZcIn07IiwiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIkRlbW9Db2RlXCI6XCJzcmMtY29tcG9uZW50cy1kZW1vLURlbW9Db2RlLURlbW9Db2RlLW1vZHVsZV9EZW1vQ29kZV9EMDF5UXRcIixcImJ1dHRvbnNcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX2J1dHRvbnNfVnZXMVU5XCJ9OyIsImltcG9ydCB7IHR5cGUgVGdkUVJDb2RlRXJyb3JDb3JyZWN0aW9uLCB0Z2RRUkNvZGVDcmVhdGUsIHRnZFFSQ29kZVJlYWQgfSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHsgVmlld0lucHV0VGV4dCwgVmlld09wdGlvbnMgfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcbiAgICBjb25zdCBbdGV4dCwgc2V0VGV4dF0gPSBSZWFjdC51c2VTdGF0ZShcImh0dHBzOi8vdG9sb2tvYmFuLmdpdGh1Yi5pby90Z2QyXCIpXG4gICAgY29uc3QgW2Vycm9yQ29ycmVjdGlvbiwgc2V0RXJyb3JDb3JyZWN0aW9uXSA9IFJlYWN0LnVzZVN0YXRlPFRnZFFSQ29kZUVycm9yQ29ycmVjdGlvbj4oXCJNXCIpXG4gICAgY29uc3QgW2RlY29kZWQsIHNldERlY29kZWRdID0gUmVhY3QudXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBbZXJyb3IsIHNldEVycm9yXSA9IFJlYWN0LnVzZVN0YXRlKFwiXCIpXG4gICAgY29uc3QgcmVmQ29udGFpbmVyID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbClcbiAgICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgICAgICBjb25zdCBjb250YWluZXIgPSByZWZDb250YWluZXIuY3VycmVudFxuICAgICAgICBpZiAoIWNvbnRhaW5lcikgcmV0dXJuXG5cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IGNhbnZhcyA9IGNyZWF0ZUFuZENoZWNrKHRleHQsIGVycm9yQ29ycmVjdGlvbiwgc2V0RGVjb2RlZClcbiAgICAgICAgICAgIGNvbnRhaW5lci5yZXBsYWNlQ2hpbGRyZW4oY2FudmFzKVxuICAgICAgICAgICAgc2V0RXJyb3IoXCJcIilcbiAgICAgICAgfSBjYXRjaCAoZXgpIHtcbiAgICAgICAgICAgIGNvbnRhaW5lci5yZXBsYWNlQ2hpbGRyZW4oKVxuICAgICAgICAgICAgc2V0RXJyb3IoZXggaW5zdGFuY2VvZiBFcnJvciA/IGV4Lm1lc3NhZ2UgOiBgJHtleH1gKVxuICAgICAgICB9XG4gICAgfSwgW3RleHQsIGVycm9yQ29ycmVjdGlvbl0pXG4gICAgcmV0dXJuIChcbiAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxWaWV3SW5wdXRUZXh0IGxhYmVsPVwiVGV4dCB0byBlbmNvZGVcIiB2YWx1ZT17dGV4dH0gb25DaGFuZ2U9e3NldFRleHR9IC8+XG4gICAgICAgICAgICA8Vmlld09wdGlvbnNcbiAgICAgICAgICAgICAgICBsYWJlbD1cIkVycm9yIGNvcnJlY3Rpb25cIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtlcnJvckNvcnJlY3Rpb259XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyh2YWx1ZSkgPT4gc2V0RXJyb3JDb3JyZWN0aW9uKHZhbHVlIGFzIFRnZFFSQ29kZUVycm9yQ29ycmVjdGlvbil9PlxuICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiTFwiPkwgKDclKTwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYga2V5PVwiTVwiPk0gKDE1JSk8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGtleT1cIlFcIj5RICgyNSUpPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBrZXk9XCJIXCI+SCAoMzAlKTwvZGl2PlxuICAgICAgICAgICAgPC9WaWV3T3B0aW9ucz5cbiAgICAgICAgICAgIDxkaXYgcmVmPXtyZWZDb250YWluZXJ9IC8+XG4gICAgICAgICAgICB7ZXJyb3IgPyAoXG4gICAgICAgICAgICAgICAgPHAgc3R5bGU9e3sgY29sb3I6IFwiI2Y3N1wiIH19PntlcnJvcn08L3A+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgIDxwPlxuICAgICAgICAgICAgICAgICAgICA8Y29kZT50Z2RRUkNvZGVSZWFkKCk8L2NvZGU+IHJlYWRzIGJhY2s6IDxiPntkZWNvZGVkID8/IFwiKG5vdGhpbmcpXCJ9PC9iPlxuICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuICAgIClcbn1cblxuLy8gI2JlZ2luIGNyZWF0ZUFuZENoZWNrKClcbmZ1bmN0aW9uIGNyZWF0ZUFuZENoZWNrKFxuICAgIHRleHQ6IHN0cmluZyxcbiAgICBlcnJvckNvcnJlY3Rpb246IFRnZFFSQ29kZUVycm9yQ29ycmVjdGlvbixcbiAgICBzZXREZWNvZGVkOiAodGV4dDogc3RyaW5nIHwgbnVsbCkgPT4gdm9pZCxcbik6IEhUTUxDYW52YXNFbGVtZW50IHtcbiAgICBjb25zdCBjYW52YXMgPSB0Z2RRUkNvZGVDcmVhdGUodGV4dCwge1xuICAgICAgICBzaXplOiAyNTYsXG4gICAgICAgIGVycm9yQ29ycmVjdGlvbixcbiAgICAgICAgbWFyZ2luOiAyLFxuICAgIH0pXG4gICAgLy8gRGVjb2RlIHRoZSBpbWFnZSB3ZSBqdXN0IGNyZWF0ZWQsIHRvIGNoZWNrIHRoZSByb3VuZCB0cmlwLlxuICAgIHNldERlY29kZWQodGdkUVJDb2RlUmVhZChjYW52YXMpKVxuICAgIHJldHVybiBjYW52YXNcbn1cbi8vICNlbmRcbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL2NyZWF0ZS5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJjcmVhdGVBbmRDaGVjaygpXCI6XCJmdW5jdGlvbiBjcmVhdGVBbmRDaGVjayhcXG4gICAgdGV4dDogc3RyaW5nLFxcbiAgICBlcnJvckNvcnJlY3Rpb246IFRnZFFSQ29kZUVycm9yQ29ycmVjdGlvbixcXG4gICAgc2V0RGVjb2RlZDogKHRleHQ6IHN0cmluZyB8IG51bGwpID0+IHZvaWQsXFxuKTogSFRNTENhbnZhc0VsZW1lbnQge1xcbiAgICBjb25zdCBjYW52YXMgPSB0Z2RRUkNvZGVDcmVhdGUodGV4dCwge1xcbiAgICAgICAgc2l6ZTogMjU2LFxcbiAgICAgICAgZXJyb3JDb3JyZWN0aW9uLFxcbiAgICAgICAgbWFyZ2luOiAyLFxcbiAgICB9KVxcbiAgICAvLyBEZWNvZGUgdGhlIGltYWdlIHdlIGp1c3QgY3JlYXRlZCwgdG8gY2hlY2sgdGhlIHJvdW5kIHRyaXAuXFxuICAgIHNldERlY29kZWQodGdkUVJDb2RlUmVhZChjYW52YXMpKVxcbiAgICByZXR1cm4gY2FudmFzXFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHsgdHlwZSBUZ2RRUkNvZGVFcnJvckNvcnJlY3Rpb24sIHRnZFFSQ29kZUNyZWF0ZSwgdGdkUVJDb2RlUmVhZCB9IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdJbnB1dFRleHQsIFZpZXdPcHRpb25zIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgW3RleHQsIHNldFRleHRdID0gUmVhY3QudXNlU3RhdGUoXFxcImh0dHBzOi8vdG9sb2tvYmFuLmdpdGh1Yi5pby90Z2QyXFxcIilcXG4gICAgY29uc3QgW2Vycm9yQ29ycmVjdGlvbiwgc2V0RXJyb3JDb3JyZWN0aW9uXSA9IFJlYWN0LnVzZVN0YXRlPFRnZFFSQ29kZUVycm9yQ29ycmVjdGlvbj4oXFxcIk1cXFwiKVxcbiAgICBjb25zdCBbZGVjb2RlZCwgc2V0RGVjb2RlZF0gPSBSZWFjdC51c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKVxcbiAgICBjb25zdCBbZXJyb3IsIHNldEVycm9yXSA9IFJlYWN0LnVzZVN0YXRlKFxcXCJcXFwiKVxcbiAgICBjb25zdCByZWZDb250YWluZXIgPSBSZWFjdC51c2VSZWY8SFRNTERpdkVsZW1lbnQgfCBudWxsPihudWxsKVxcbiAgICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xcbiAgICAgICAgY29uc3QgY29udGFpbmVyID0gcmVmQ29udGFpbmVyLmN1cnJlbnRcXG4gICAgICAgIGlmICghY29udGFpbmVyKSByZXR1cm5cXG5cXG4gICAgICAgIHRyeSB7XFxuICAgICAgICAgICAgY29uc3QgY2FudmFzID0gY3JlYXRlQW5kQ2hlY2sodGV4dCwgZXJyb3JDb3JyZWN0aW9uLCBzZXREZWNvZGVkKVxcbiAgICAgICAgICAgIGNvbnRhaW5lci5yZXBsYWNlQ2hpbGRyZW4oY2FudmFzKVxcbiAgICAgICAgICAgIHNldEVycm9yKFxcXCJcXFwiKVxcbiAgICAgICAgfSBjYXRjaCAoZXgpIHtcXG4gICAgICAgICAgICBjb250YWluZXIucmVwbGFjZUNoaWxkcmVuKClcXG4gICAgICAgICAgICBzZXRFcnJvcihleCBpbnN0YW5jZW9mIEVycm9yID8gZXgubWVzc2FnZSA6IGAke2V4fWApXFxuICAgICAgICB9XFxuICAgIH0sIFt0ZXh0LCBlcnJvckNvcnJlY3Rpb25dKVxcbiAgICByZXR1cm4gKFxcbiAgICAgICAgPGRpdj5cXG4gICAgICAgICAgICA8Vmlld0lucHV0VGV4dCBsYWJlbD1cXFwiVGV4dCB0byBlbmNvZGVcXFwiIHZhbHVlPXt0ZXh0fSBvbkNoYW5nZT17c2V0VGV4dH0gLz5cXG4gICAgICAgICAgICA8Vmlld09wdGlvbnNcXG4gICAgICAgICAgICAgICAgbGFiZWw9XFxcIkVycm9yIGNvcnJlY3Rpb25cXFwiXFxuICAgICAgICAgICAgICAgIHZhbHVlPXtlcnJvckNvcnJlY3Rpb259XFxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWUpID0+IHNldEVycm9yQ29ycmVjdGlvbih2YWx1ZSBhcyBUZ2RRUkNvZGVFcnJvckNvcnJlY3Rpb24pfT5cXG4gICAgICAgICAgICAgICAgPGRpdiBrZXk9XFxcIkxcXFwiPkwgKDclKTwvZGl2PlxcbiAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiTVxcXCI+TSAoMTUlKTwvZGl2PlxcbiAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiUVxcXCI+USAoMjUlKTwvZGl2PlxcbiAgICAgICAgICAgICAgICA8ZGl2IGtleT1cXFwiSFxcXCI+SCAoMzAlKTwvZGl2PlxcbiAgICAgICAgICAgIDwvVmlld09wdGlvbnM+XFxuICAgICAgICAgICAgPGRpdiByZWY9e3JlZkNvbnRhaW5lcn0gLz5cXG4gICAgICAgICAgICB7ZXJyb3IgPyAoXFxuICAgICAgICAgICAgICAgIDxwIHN0eWxlPXt7IGNvbG9yOiBcXFwiI2Y3N1xcXCIgfX0+e2Vycm9yfTwvcD5cXG4gICAgICAgICAgICApIDogKFxcbiAgICAgICAgICAgICAgICA8cD5cXG4gICAgICAgICAgICAgICAgICAgIDxjb2RlPnRnZFFSQ29kZVJlYWQoKTwvY29kZT4gcmVhZHMgYmFjazogPGI+e2RlY29kZWQgPz8gXFxcIihub3RoaW5nKVxcXCJ9PC9iPlxcbiAgICAgICAgICAgICAgICA8L3A+XFxuICAgICAgICAgICAgKX1cXG4gICAgICAgIDwvZGl2PlxcbiAgICApXFxufVxcblxcbmZ1bmN0aW9uIGNyZWF0ZUFuZENoZWNrKFxcbiAgICB0ZXh0OiBzdHJpbmcsXFxuICAgIGVycm9yQ29ycmVjdGlvbjogVGdkUVJDb2RlRXJyb3JDb3JyZWN0aW9uLFxcbiAgICBzZXREZWNvZGVkOiAodGV4dDogc3RyaW5nIHwgbnVsbCkgPT4gdm9pZCxcXG4pOiBIVE1MQ2FudmFzRWxlbWVudCB7XFxuICAgIGNvbnN0IGNhbnZhcyA9IHRnZFFSQ29kZUNyZWF0ZSh0ZXh0LCB7XFxuICAgICAgICBzaXplOiAyNTYsXFxuICAgICAgICBlcnJvckNvcnJlY3Rpb24sXFxuICAgICAgICBtYXJnaW46IDIsXFxuICAgIH0pXFxuICAgIC8vIERlY29kZSB0aGUgaW1hZ2Ugd2UganVzdCBjcmVhdGVkLCB0byBjaGVjayB0aGUgcm91bmQgdHJpcC5cXG4gICAgc2V0RGVjb2RlZCh0Z2RRUkNvZGVSZWFkKGNhbnZhcykpXFxuICAgIHJldHVybiBjYW52YXNcXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3Bob3RvLmRlbW9cIlxuXG5jb25zdCBGT0NVUyA9IHtcbiAgICBcImZpbmRBbmRSZWFkKClcIjpcbiAgICAgICAgXCJmdW5jdGlvbiBmaW5kQW5kUmVhZChwaG90bzogSFRNTENhbnZhc0VsZW1lbnQpIHtcXG5cXHRjb25zdCBnZW9tZXRyeSA9IHRnZFFSQ29kZUZpbmQocGhvdG8pXFxuXFx0aWYgKCFnZW9tZXRyeSkgcmV0dXJuIHsgZXh0cmFjdGVkOiBudWxsLCB0ZXh0OiBudWxsIH1cXG5cXG5cXHRjb25zdCBleHRyYWN0ZWQgPSB0Z2RRUkNvZGVFeHRyYWN0KHBob3RvLCBnZW9tZXRyeSlcXG5cXHQvLyBEcmF3IHRoZSBvdXRsaW5lIGFmdGVyIHRoZSBleHRyYWN0aW9uLCBzbyBpdCBkb2VzIG5vdCBhbHRlciB0aGUgUVIgQ29kZS5cXG5cXHRkcmF3R2VvbWV0cnkocGhvdG8sIGdlb21ldHJ5KVxcblxcdHJldHVybiB7IGV4dHJhY3RlZCwgdGV4dDogdGdkUVJDb2RlUmVhZChleHRyYWN0ZWQpIH1cXG59XCIsXG4gICAgXCJkcmF3R2VvbWV0cnkoKVwiOlxuICAgICAgICAnZnVuY3Rpb24gZHJhd0dlb21ldHJ5KGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIGdlb21ldHJ5OiBUZ2RRUkNvZGVHZW9tZXRyeSkge1xcblxcdGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIilcXG5cXHRpZiAoIWN0eCkgcmV0dXJuXFxuXFxuXFx0Y29uc3QgeyB4MCwgeTAsIHgxLCB5MSwgeDIsIHkyLCB4MywgeTMgfSA9IGdlb21ldHJ5XFxuXFx0Y3R4LnN0cm9rZVN0eWxlID0gXCIjZjBmXCJcXG5cXHRjdHgubGluZVdpZHRoID0gTWF0aC5tYXgoMywgY2FudmFzLndpZHRoIC8gMTAwKVxcblxcdGN0eC5iZWdpblBhdGgoKVxcblxcdGN0eC5tb3ZlVG8oeDAsIHkwKVxcblxcdGN0eC5saW5lVG8oeDEsIHkxKVxcblxcdGN0eC5saW5lVG8oeDIsIHkyKVxcblxcdGN0eC5saW5lVG8oeDMsIHkzKVxcblxcdGN0eC5jbG9zZVBhdGgoKVxcblxcdGN0eC5zdHJva2UoKVxcbn0nLFxuICAgIFwibWFrZVNhbXBsZVBob3RvKClcIjpcbiAgICAgICAgJy8qKlxcbiAqIEEgZmFrZSBwaG90bzogYSByb3RhdGVkIFFSIENvZGUgb24gYSBncmFkaWVudC5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlU2FtcGxlUGhvdG8oKTogSFRNTENhbnZhc0VsZW1lbnQge1xcblxcdGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJjYW52YXNcIilcXG5cXHRjYW52YXMud2lkdGggPSA2NDBcXG5cXHRjYW52YXMuaGVpZ2h0ID0gNDgwXFxuXFx0Y29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXCIyZFwiKVxcblxcdGlmICghY3R4KSByZXR1cm4gY2FudmFzXFxuXFxuXFx0Y29uc3QgZ3JhZGllbnQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgMCwgNjQwLCA0ODApXFxuXFx0Z3JhZGllbnQuYWRkQ29sb3JTdG9wKDAsIFwiIzU1NVwiKVxcblxcdGdyYWRpZW50LmFkZENvbG9yU3RvcCgxLCBcIiNjY2NcIilcXG5cXHRjdHguZmlsbFN0eWxlID0gZ3JhZGllbnRcXG5cXHRjdHguZmlsbFJlY3QoMCwgMCwgNjQwLCA0ODApXFxuXFx0Y29uc3QgcXJjb2RlID0gdGdkUVJDb2RlQ3JlYXRlKFwiRm91bmQgbWUhXCIsIHsgc2l6ZTogMjIwLCBtYXJnaW46IDIgfSlcXG5cXHRjdHguc2F2ZSgpXFxuXFx0Y3R4LnRyYW5zbGF0ZSgzMjAsIDI0MClcXG5cXHRjdHgucm90YXRlKDAuNSlcXG5cXHRjdHgudHJhbnNmb3JtKDEsIDAuMTUsIC0wLjEsIDAuOSwgMCwgMClcXG5cXHRjdHguZHJhd0ltYWdlKHFyY29kZSwgLTExMCwgLTExMClcXG5cXHRjdHgucmVzdG9yZSgpXFxuXFx0cmV0dXJuIGNhbnZhc1xcbn0nLFxuICAgIFwiaW1hZ2VUb0NhbnZhcygpXCI6XG4gICAgICAgICcvKipcXG4gKiBQaG90b3MgZnJvbSBwaG9uZXMgYXJlIGJpZzogMTAyNCBwaXhlbHMgYXJlIGVub3VnaCB0byBmaW5kIGEgUVIgQ29kZS5cXG4gKi9cXG5mdW5jdGlvbiBpbWFnZVRvQ2FudmFzKGltZzogSFRNTEltYWdlRWxlbWVudCk6IEhUTUxDYW52YXNFbGVtZW50IHtcXG5cXHRjb25zdCBzY2FsZSA9IE1hdGgubWluKDEsIDEwMjQgLyBNYXRoLm1heChpbWcubmF0dXJhbFdpZHRoLCBpbWcubmF0dXJhbEhlaWdodCkpXFxuXFx0Y29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImNhbnZhc1wiKVxcblxcdGNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQoaW1nLm5hdHVyYWxXaWR0aCAqIHNjYWxlKVxcblxcdGNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKGltZy5uYXR1cmFsSGVpZ2h0ICogc2NhbGUpXFxuXFx0Y2FudmFzLmdldENvbnRleHQoXCIyZFwiKT8uZHJhd0ltYWdlKGltZywgMCwgMCwgY2FudmFzLndpZHRoLCBjYW52YXMuaGVpZ2h0KVxcblxcdFVSTC5yZXZva2VPYmplY3RVUkwoaW1nLnNyYylcXG5cXHRyZXR1cm4gY2FudmFzXFxufScsXG59XG5jb25zdCBGVUxMID1cbiAgICAnaW1wb3J0IHtcXG5cXHR0eXBlIFRnZFFSQ29kZUdlb21ldHJ5LFxcblxcdHRnZFFSQ29kZUNyZWF0ZSxcXG5cXHR0Z2RRUkNvZGVFeHRyYWN0LFxcblxcdHRnZFFSQ29kZUZpbmQsXFxuXFx0dGdkUVJDb2RlUmVhZCxcXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXFxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXFxuaW1wb3J0IElucHV0RmlsZSBmcm9tIFwiQC9jb21wb25lbnRzL0lucHV0RmlsZVwiXFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRjb25zdCBbcmVzdWx0LCBzZXRSZXN1bHRdID0gUmVhY3QudXNlU3RhdGUoXCJcIilcXG5cXHRjb25zdCByZWZQaG90byA9IFJlYWN0LnVzZVJlZjxIVE1MRGl2RWxlbWVudCB8IG51bGw+KG51bGwpXFxuXFx0Y29uc3QgcmVmRXh0cmFjdGVkID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbClcXG5cXHRjb25zdCBhbmFseXplID0gUmVhY3QudXNlQ2FsbGJhY2soKHBob3RvOiBIVE1MQ2FudmFzRWxlbWVudCkgPT4ge1xcblxcdFxcdGNvbnN0IHBob3RvQ29udGFpbmVyID0gcmVmUGhvdG8uY3VycmVudFxcblxcdFxcdGNvbnN0IGV4dHJhY3RlZENvbnRhaW5lciA9IHJlZkV4dHJhY3RlZC5jdXJyZW50XFxuXFx0XFx0aWYgKCFwaG90b0NvbnRhaW5lciB8fCAhZXh0cmFjdGVkQ29udGFpbmVyKSByZXR1cm5cXG5cXG5cXHRcXHRjb25zdCB7IGV4dHJhY3RlZCwgdGV4dCB9ID0gZmluZEFuZFJlYWQocGhvdG8pXFxuXFx0XFx0cGhvdG8uc3R5bGUud2lkdGggPSBcIjEwMCVcIlxcblxcdFxcdHBob3RvQ29udGFpbmVyLnJlcGxhY2VDaGlsZHJlbihwaG90bylcXG5cXHRcXHRleHRyYWN0ZWRDb250YWluZXIucmVwbGFjZUNoaWxkcmVuKC4uLihleHRyYWN0ZWQgPyBbZXh0cmFjdGVkXSA6IFtdKSlcXG5cXHRcXHRzZXRSZXN1bHQodGV4dCA/PyBcIk5vIFFSIENvZGUgaGFzIGJlZW4gZm91bmQuXCIpXFxuXFx0fSwgW10pXFxuXFx0UmVhY3QudXNlRWZmZWN0KCgpID0+IGFuYWx5emUobWFrZVNhbXBsZVBob3RvKCkpLCBbYW5hbHl6ZV0pXFxuXFx0Y29uc3QgaGFuZGxlTG9hZCA9ICh7IGRhdGEsIHR5cGUgfTogeyBkYXRhOiBBcnJheUJ1ZmZlciB8IHN0cmluZzsgdHlwZTogc3RyaW5nIH0pID0+IHtcXG5cXHRcXHRjb25zdCBpbWcgPSBuZXcgSW1hZ2UoKVxcblxcdFxcdGltZy5vbmxvYWQgPSAoKSA9PiBhbmFseXplKGltYWdlVG9DYW52YXMoaW1nKSlcXG5cXHRcXHRpbWcuc3JjID0gVVJMLmNyZWF0ZU9iamVjdFVSTChuZXcgQmxvYihbZGF0YV0sIHsgdHlwZSB9KSlcXG5cXHR9XFxuXFx0cmV0dXJuIChcXG5cXHRcXHQ8ZGl2PlxcblxcdFxcdFxcdDxJbnB1dEZpbGUgYWNjZXB0PVwiaW1hZ2UvKlwiIG9uTG9hZD17aGFuZGxlTG9hZH0+XFxuXFx0XFx0XFx0XFx0TG9hZCB5b3VyIG93biBwaG90b1xcblxcdFxcdFxcdDwvSW5wdXRGaWxlPlxcblxcdFxcdFxcdDxkaXYgc3R5bGU9e3sgZGlzcGxheTogXCJmbGV4XCIsIGdhcDogXCIxZW1cIiwgYWxpZ25JdGVtczogXCJmbGV4LXN0YXJ0XCIgfX0+XFxuXFx0XFx0XFx0XFx0PGRpdiByZWY9e3JlZlBob3RvfSBzdHlsZT17eyBmbGV4OiBcIjIgMSAwXCIgfX0gLz5cXG5cXHRcXHRcXHRcXHQ8ZGl2IHJlZj17cmVmRXh0cmFjdGVkfSBzdHlsZT17eyBmbGV4OiBcIjEgMSAwXCIgfX0gLz5cXG5cXHRcXHRcXHQ8L2Rpdj5cXG5cXHRcXHRcXHQ8cD5cXG5cXHRcXHRcXHRcXHRSZXN1bHQ6IDxiPntyZXN1bHR9PC9iPlxcblxcdFxcdFxcdDwvcD5cXG5cXHRcXHQ8L2Rpdj5cXG5cXHQpXFxufVxcblxcbmZ1bmN0aW9uIGZpbmRBbmRSZWFkKHBob3RvOiBIVE1MQ2FudmFzRWxlbWVudCkge1xcblxcdGNvbnN0IGdlb21ldHJ5ID0gdGdkUVJDb2RlRmluZChwaG90bylcXG5cXHRpZiAoIWdlb21ldHJ5KSByZXR1cm4geyBleHRyYWN0ZWQ6IG51bGwsIHRleHQ6IG51bGwgfVxcblxcblxcdGNvbnN0IGV4dHJhY3RlZCA9IHRnZFFSQ29kZUV4dHJhY3QocGhvdG8sIGdlb21ldHJ5KVxcblxcdC8vIERyYXcgdGhlIG91dGxpbmUgYWZ0ZXIgdGhlIGV4dHJhY3Rpb24sIHNvIGl0IGRvZXMgbm90IGFsdGVyIHRoZSBRUiBDb2RlLlxcblxcdGRyYXdHZW9tZXRyeShwaG90bywgZ2VvbWV0cnkpXFxuXFx0cmV0dXJuIHsgZXh0cmFjdGVkLCB0ZXh0OiB0Z2RRUkNvZGVSZWFkKGV4dHJhY3RlZCkgfVxcbn1cXG5cXG5mdW5jdGlvbiBkcmF3R2VvbWV0cnkoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgZ2VvbWV0cnk6IFRnZFFSQ29kZUdlb21ldHJ5KSB7XFxuXFx0Y29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXCIyZFwiKVxcblxcdGlmICghY3R4KSByZXR1cm5cXG5cXG5cXHRjb25zdCB7IHgwLCB5MCwgeDEsIHkxLCB4MiwgeTIsIHgzLCB5MyB9ID0gZ2VvbWV0cnlcXG5cXHRjdHguc3Ryb2tlU3R5bGUgPSBcIiNmMGZcIlxcblxcdGN0eC5saW5lV2lkdGggPSBNYXRoLm1heCgzLCBjYW52YXMud2lkdGggLyAxMDApXFxuXFx0Y3R4LmJlZ2luUGF0aCgpXFxuXFx0Y3R4Lm1vdmVUbyh4MCwgeTApXFxuXFx0Y3R4LmxpbmVUbyh4MSwgeTEpXFxuXFx0Y3R4LmxpbmVUbyh4MiwgeTIpXFxuXFx0Y3R4LmxpbmVUbyh4MywgeTMpXFxuXFx0Y3R4LmNsb3NlUGF0aCgpXFxuXFx0Y3R4LnN0cm9rZSgpXFxufVxcblxcbi8qKlxcbiAqIEEgZmFrZSBwaG90bzogYSByb3RhdGVkIFFSIENvZGUgb24gYSBncmFkaWVudC5cXG4gKi9cXG5mdW5jdGlvbiBtYWtlU2FtcGxlUGhvdG8oKTogSFRNTENhbnZhc0VsZW1lbnQge1xcblxcdGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJjYW52YXNcIilcXG5cXHRjYW52YXMud2lkdGggPSA2NDBcXG5cXHRjYW52YXMuaGVpZ2h0ID0gNDgwXFxuXFx0Y29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXCIyZFwiKVxcblxcdGlmICghY3R4KSByZXR1cm4gY2FudmFzXFxuXFxuXFx0Y29uc3QgZ3JhZGllbnQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgMCwgNjQwLCA0ODApXFxuXFx0Z3JhZGllbnQuYWRkQ29sb3JTdG9wKDAsIFwiIzU1NVwiKVxcblxcdGdyYWRpZW50LmFkZENvbG9yU3RvcCgxLCBcIiNjY2NcIilcXG5cXHRjdHguZmlsbFN0eWxlID0gZ3JhZGllbnRcXG5cXHRjdHguZmlsbFJlY3QoMCwgMCwgNjQwLCA0ODApXFxuXFx0Y29uc3QgcXJjb2RlID0gdGdkUVJDb2RlQ3JlYXRlKFwiRm91bmQgbWUhXCIsIHsgc2l6ZTogMjIwLCBtYXJnaW46IDIgfSlcXG5cXHRjdHguc2F2ZSgpXFxuXFx0Y3R4LnRyYW5zbGF0ZSgzMjAsIDI0MClcXG5cXHRjdHgucm90YXRlKDAuNSlcXG5cXHRjdHgudHJhbnNmb3JtKDEsIDAuMTUsIC0wLjEsIDAuOSwgMCwgMClcXG5cXHRjdHguZHJhd0ltYWdlKHFyY29kZSwgLTExMCwgLTExMClcXG5cXHRjdHgucmVzdG9yZSgpXFxuXFx0cmV0dXJuIGNhbnZhc1xcbn1cXG5cXG4vKipcXG4gKiBQaG90b3MgZnJvbSBwaG9uZXMgYXJlIGJpZzogMTAyNCBwaXhlbHMgYXJlIGVub3VnaCB0byBmaW5kIGEgUVIgQ29kZS5cXG4gKi9cXG5mdW5jdGlvbiBpbWFnZVRvQ2FudmFzKGltZzogSFRNTEltYWdlRWxlbWVudCk6IEhUTUxDYW52YXNFbGVtZW50IHtcXG5cXHRjb25zdCBzY2FsZSA9IE1hdGgubWluKDEsIDEwMjQgLyBNYXRoLm1heChpbWcubmF0dXJhbFdpZHRoLCBpbWcubmF0dXJhbEhlaWdodCkpXFxuXFx0Y29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImNhbnZhc1wiKVxcblxcdGNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQoaW1nLm5hdHVyYWxXaWR0aCAqIHNjYWxlKVxcblxcdGNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKGltZy5uYXR1cmFsSGVpZ2h0ICogc2NhbGUpXFxuXFx0Y2FudmFzLmdldENvbnRleHQoXCIyZFwiKT8uZHJhd0ltYWdlKGltZywgMCwgMCwgY2FudmFzLndpZHRoLCBjYW52YXMuaGVpZ2h0KVxcblxcdFVSTC5yZXZva2VPYmplY3RVUkwoaW1nLnNyYylcXG5cXHRyZXR1cm4gY2FudmFzXFxufVxcbidcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gKFxuICAgICAgICA8PlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj5cbiAgICAgICAgICAgICAgICA8RGVtbyAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgICAgICA8Lz5cbiAgICApXG59XG4iLCJpbXBvcnQgeyB0eXBlIFRnZFFSQ29kZUdlb21ldHJ5LCB0Z2RRUkNvZGVDcmVhdGUsIHRnZFFSQ29kZUV4dHJhY3QsIHRnZFFSQ29kZUZpbmQsIHRnZFFSQ29kZVJlYWQgfSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgSW5wdXRGaWxlIGZyb20gXCJAL2NvbXBvbmVudHMvSW5wdXRGaWxlXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcbiAgICBjb25zdCBbcmVzdWx0LCBzZXRSZXN1bHRdID0gUmVhY3QudXNlU3RhdGUoXCJcIilcbiAgICBjb25zdCByZWZQaG90byA9IFJlYWN0LnVzZVJlZjxIVE1MRGl2RWxlbWVudCB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgcmVmRXh0cmFjdGVkID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbClcbiAgICBjb25zdCBhbmFseXplID0gUmVhY3QudXNlQ2FsbGJhY2soKHBob3RvOiBIVE1MQ2FudmFzRWxlbWVudCkgPT4ge1xuICAgICAgICBjb25zdCBwaG90b0NvbnRhaW5lciA9IHJlZlBob3RvLmN1cnJlbnRcbiAgICAgICAgY29uc3QgZXh0cmFjdGVkQ29udGFpbmVyID0gcmVmRXh0cmFjdGVkLmN1cnJlbnRcbiAgICAgICAgaWYgKCFwaG90b0NvbnRhaW5lciB8fCAhZXh0cmFjdGVkQ29udGFpbmVyKSByZXR1cm5cblxuICAgICAgICBjb25zdCB7IGV4dHJhY3RlZCwgdGV4dCB9ID0gZmluZEFuZFJlYWQocGhvdG8pXG4gICAgICAgIHBob3RvLnN0eWxlLndpZHRoID0gXCIxMDAlXCJcbiAgICAgICAgcGhvdG9Db250YWluZXIucmVwbGFjZUNoaWxkcmVuKHBob3RvKVxuICAgICAgICBleHRyYWN0ZWRDb250YWluZXIucmVwbGFjZUNoaWxkcmVuKC4uLihleHRyYWN0ZWQgPyBbZXh0cmFjdGVkXSA6IFtdKSlcbiAgICAgICAgc2V0UmVzdWx0KHRleHQgPz8gXCJObyBRUiBDb2RlIGhhcyBiZWVuIGZvdW5kLlwiKVxuICAgIH0sIFtdKVxuICAgIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiBhbmFseXplKG1ha2VTYW1wbGVQaG90bygpKSwgW2FuYWx5emVdKVxuICAgIGNvbnN0IGhhbmRsZUxvYWQgPSAoeyBkYXRhLCB0eXBlIH06IHsgZGF0YTogQXJyYXlCdWZmZXIgfCBzdHJpbmc7IHR5cGU6IHN0cmluZyB9KSA9PiB7XG4gICAgICAgIGNvbnN0IGltZyA9IG5ldyBJbWFnZSgpXG4gICAgICAgIGltZy5vbmxvYWQgPSAoKSA9PiBhbmFseXplKGltYWdlVG9DYW52YXMoaW1nKSlcbiAgICAgICAgaW1nLnNyYyA9IFVSTC5jcmVhdGVPYmplY3RVUkwobmV3IEJsb2IoW2RhdGFdLCB7IHR5cGUgfSkpXG4gICAgfVxuICAgIHJldHVybiAoXG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8SW5wdXRGaWxlIGFjY2VwdD1cImltYWdlLypcIiBvbkxvYWQ9e2hhbmRsZUxvYWR9PlxuICAgICAgICAgICAgICAgIExvYWQgeW91ciBvd24gcGhvdG9cbiAgICAgICAgICAgIDwvSW5wdXRGaWxlPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiBcImZsZXhcIiwgZ2FwOiBcIjFlbVwiLCBhbGlnbkl0ZW1zOiBcImZsZXgtc3RhcnRcIiB9fT5cbiAgICAgICAgICAgICAgICA8ZGl2IHJlZj17cmVmUGhvdG99IHN0eWxlPXt7IGZsZXg6IFwiMiAxIDBcIiB9fSAvPlxuICAgICAgICAgICAgICAgIDxkaXYgcmVmPXtyZWZFeHRyYWN0ZWR9IHN0eWxlPXt7IGZsZXg6IFwiMSAxIDBcIiB9fSAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8cD5cbiAgICAgICAgICAgICAgICBSZXN1bHQ6IDxiPntyZXN1bHR9PC9iPlxuICAgICAgICAgICAgPC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICApXG59XG5cbi8vICNiZWdpbiBmaW5kQW5kUmVhZCgpXG5mdW5jdGlvbiBmaW5kQW5kUmVhZChwaG90bzogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICBjb25zdCBnZW9tZXRyeSA9IHRnZFFSQ29kZUZpbmQocGhvdG8pXG4gICAgaWYgKCFnZW9tZXRyeSkgcmV0dXJuIHsgZXh0cmFjdGVkOiBudWxsLCB0ZXh0OiBudWxsIH1cblxuICAgIGNvbnN0IGV4dHJhY3RlZCA9IHRnZFFSQ29kZUV4dHJhY3QocGhvdG8sIGdlb21ldHJ5KVxuICAgIC8vIERyYXcgdGhlIG91dGxpbmUgYWZ0ZXIgdGhlIGV4dHJhY3Rpb24sIHNvIGl0IGRvZXMgbm90IGFsdGVyIHRoZSBRUiBDb2RlLlxuICAgIGRyYXdHZW9tZXRyeShwaG90bywgZ2VvbWV0cnkpXG4gICAgcmV0dXJuIHsgZXh0cmFjdGVkLCB0ZXh0OiB0Z2RRUkNvZGVSZWFkKGV4dHJhY3RlZCkgfVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gZHJhd0dlb21ldHJ5KClcbmZ1bmN0aW9uIGRyYXdHZW9tZXRyeShjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50LCBnZW9tZXRyeTogVGdkUVJDb2RlR2VvbWV0cnkpIHtcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpXG4gICAgaWYgKCFjdHgpIHJldHVyblxuXG4gICAgY29uc3QgeyB4MCwgeTAsIHgxLCB5MSwgeDIsIHkyLCB4MywgeTMgfSA9IGdlb21ldHJ5XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gXCIjZjBmXCJcbiAgICBjdHgubGluZVdpZHRoID0gTWF0aC5tYXgoMywgY2FudmFzLndpZHRoIC8gMTAwKVxuICAgIGN0eC5iZWdpblBhdGgoKVxuICAgIGN0eC5tb3ZlVG8oeDAsIHkwKVxuICAgIGN0eC5saW5lVG8oeDEsIHkxKVxuICAgIGN0eC5saW5lVG8oeDIsIHkyKVxuICAgIGN0eC5saW5lVG8oeDMsIHkzKVxuICAgIGN0eC5jbG9zZVBhdGgoKVxuICAgIGN0eC5zdHJva2UoKVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gbWFrZVNhbXBsZVBob3RvKClcbi8qKlxuICogQSBmYWtlIHBob3RvOiBhIHJvdGF0ZWQgUVIgQ29kZSBvbiBhIGdyYWRpZW50LlxuICovXG5mdW5jdGlvbiBtYWtlU2FtcGxlUGhvdG8oKTogSFRNTENhbnZhc0VsZW1lbnQge1xuICAgIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJjYW52YXNcIilcbiAgICBjYW52YXMud2lkdGggPSA2NDBcbiAgICBjYW52YXMuaGVpZ2h0ID0gNDgwXG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoXCIyZFwiKVxuICAgIGlmICghY3R4KSByZXR1cm4gY2FudmFzXG5cbiAgICBjb25zdCBncmFkaWVudCA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCAwLCA2NDAsIDQ4MClcbiAgICBncmFkaWVudC5hZGRDb2xvclN0b3AoMCwgXCIjNTU1XCIpXG4gICAgZ3JhZGllbnQuYWRkQ29sb3JTdG9wKDEsIFwiI2NjY1wiKVxuICAgIGN0eC5maWxsU3R5bGUgPSBncmFkaWVudFxuICAgIGN0eC5maWxsUmVjdCgwLCAwLCA2NDAsIDQ4MClcbiAgICBjb25zdCBxcmNvZGUgPSB0Z2RRUkNvZGVDcmVhdGUoXCJGb3VuZCBtZSFcIiwgeyBzaXplOiAyMjAsIG1hcmdpbjogMiB9KVxuICAgIGN0eC5zYXZlKClcbiAgICBjdHgudHJhbnNsYXRlKDMyMCwgMjQwKVxuICAgIGN0eC5yb3RhdGUoMC41KVxuICAgIGN0eC50cmFuc2Zvcm0oMSwgMC4xNSwgLTAuMSwgMC45LCAwLCAwKVxuICAgIGN0eC5kcmF3SW1hZ2UocXJjb2RlLCAtMTEwLCAtMTEwKVxuICAgIGN0eC5yZXN0b3JlKClcbiAgICByZXR1cm4gY2FudmFzXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBpbWFnZVRvQ2FudmFzKClcbi8qKlxuICogUGhvdG9zIGZyb20gcGhvbmVzIGFyZSBiaWc6IDEwMjQgcGl4ZWxzIGFyZSBlbm91Z2ggdG8gZmluZCBhIFFSIENvZGUuXG4gKi9cbmZ1bmN0aW9uIGltYWdlVG9DYW52YXMoaW1nOiBIVE1MSW1hZ2VFbGVtZW50KTogSFRNTENhbnZhc0VsZW1lbnQge1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5taW4oMSwgMTAyNCAvIE1hdGgubWF4KGltZy5uYXR1cmFsV2lkdGgsIGltZy5uYXR1cmFsSGVpZ2h0KSlcbiAgICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiY2FudmFzXCIpXG4gICAgY2FudmFzLndpZHRoID0gTWF0aC5yb3VuZChpbWcubmF0dXJhbFdpZHRoICogc2NhbGUpXG4gICAgY2FudmFzLmhlaWdodCA9IE1hdGgucm91bmQoaW1nLm5hdHVyYWxIZWlnaHQgKiBzY2FsZSlcbiAgICBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpPy5kcmF3SW1hZ2UoaW1nLCAwLCAwLCBjYW52YXMud2lkdGgsIGNhbnZhcy5oZWlnaHQpXG4gICAgVVJMLnJldm9rZU9iamVjdFVSTChpbWcuc3JjKVxuICAgIHJldHVybiBjYW52YXNcbn1cbi8vICNlbmRcbiIsIi8qKlxuICogV2FybmluZyEgVGhpcyBjb2RlIGhhcyBiZWVuIGdlbmVyYXRlZCBhdXRvbWF0aWNhbGx5LlxuICovXG5pbXBvcnQgRGVtb0NvZGUgZnJvbSBcIkAvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlXCJcbmltcG9ydCBEZW1vIGZyb20gXCIuL3dlYmNhbS5kZW1vXCJcblxuY29uc3QgRk9DVVMgPSB7XCJzY2FuKClcIjpcImZ1bmN0aW9uIHNjYW4odmlkZW86IEhUTUxWaWRlb0VsZW1lbnQsIG92ZXJsYXk6IEhUTUxDYW52YXNFbGVtZW50LCBzaWduYWw6IEFib3J0U2lnbmFsKSB7XFxuICAgIHJldHVybiB0Z2RRUkNvZGVXZWJjYW0oe1xcbiAgICAgICAgc2lnbmFsLFxcbiAgICAgICAgdmlkZW8sXFxuICAgICAgICBvbkZyYW1lOiAoZ2VvbWV0cnkpID0+IGRyYXdPdmVybGF5KG92ZXJsYXksIHZpZGVvLCBnZW9tZXRyeSksXFxuICAgIH0pXFxufVwiLFwiZHJhd092ZXJsYXkoKVwiOlwiZnVuY3Rpb24gZHJhd092ZXJsYXkob3ZlcmxheTogSFRNTENhbnZhc0VsZW1lbnQsIHZpZGVvOiBIVE1MVmlkZW9FbGVtZW50LCBnZW9tZXRyeTogVGdkUVJDb2RlR2VvbWV0cnkgfCBudWxsKSB7XFxuICAgIC8vIFRoZSBnZW9tZXRyeSBpcyBpbiB0aGUgcGl4ZWxzIG9mIHRoZSB2aWRlbyBzdHJlYW0uXFxuICAgIG92ZXJsYXkud2lkdGggPSB2aWRlby52aWRlb1dpZHRoXFxuICAgIG92ZXJsYXkuaGVpZ2h0ID0gdmlkZW8udmlkZW9IZWlnaHRcXG4gICAgY29uc3QgY3R4ID0gb3ZlcmxheS5nZXRDb250ZXh0KFxcXCIyZFxcXCIpXFxuICAgIGlmICghY3R4IHx8ICFnZW9tZXRyeSkgcmV0dXJuXFxuXFxuICAgIGNvbnN0IHsgeDAsIHkwLCB4MSwgeTEsIHgyLCB5MiwgeDMsIHkzIH0gPSBnZW9tZXRyeVxcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBcXFwiIzBmMFxcXCJcXG4gICAgY3R4LmxpbmVXaWR0aCA9IDRcXG4gICAgY3R4LmJlZ2luUGF0aCgpXFxuICAgIGN0eC5tb3ZlVG8oeDAsIHkwKVxcbiAgICBjdHgubGluZVRvKHgxLCB5MSlcXG4gICAgY3R4LmxpbmVUbyh4MiwgeTIpXFxuICAgIGN0eC5saW5lVG8oeDMsIHkzKVxcbiAgICBjdHguY2xvc2VQYXRoKClcXG4gICAgY3R4LnN0cm9rZSgpXFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHsgdHlwZSBUZ2RRUkNvZGVHZW9tZXRyeSwgdGdkUVJDb2RlV2ViY2FtIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi90Z2RcXFwiXFxuaW1wb3J0IHsgSWNvbkNhbWVyYSwgSWNvbkNsb3NlLCBWaWV3QnV0dG9uIH0gZnJvbSBcXFwiQHRvbG9rb2Jhbi91aVxcXCJcXG5pbXBvcnQgUmVhY3QgZnJvbSBcXFwicmVhY3RcXFwiXFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG4gICAgY29uc3QgW3NjYW5uaW5nLCBzZXRTY2FubmluZ10gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcXG4gICAgY29uc3QgW3Jlc3VsdCwgc2V0UmVzdWx0XSA9IFJlYWN0LnVzZVN0YXRlKFxcXCJcXFwiKVxcbiAgICBjb25zdCByZWZWaWRlbyA9IFJlYWN0LnVzZVJlZjxIVE1MVmlkZW9FbGVtZW50IHwgbnVsbD4obnVsbClcXG4gICAgY29uc3QgcmVmT3ZlcmxheSA9IFJlYWN0LnVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudCB8IG51bGw+KG51bGwpXFxuICAgIGNvbnN0IHJlZkFib3J0ID0gUmVhY3QudXNlUmVmPEFib3J0Q29udHJvbGxlciB8IG51bGw+KG51bGwpXFxuICAgIC8vIFN0b3AgdGhlIHdlYmNhbSBpZiB0aGUgdXNlciBsZWF2ZXMgdGhlIHBhZ2UuXFxuICAgIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiAoKSA9PiByZWZBYm9ydC5jdXJyZW50Py5hYm9ydCgpLCBbXSlcXG4gICAgY29uc3Qgc3RhcnQgPSAoKSA9PiB7XFxuICAgICAgICBjb25zdCB2aWRlbyA9IHJlZlZpZGVvLmN1cnJlbnRcXG4gICAgICAgIGNvbnN0IG92ZXJsYXkgPSByZWZPdmVybGF5LmN1cnJlbnRcXG4gICAgICAgIGlmICghdmlkZW8gfHwgIW92ZXJsYXkpIHJldHVyblxcblxcbiAgICAgICAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKClcXG4gICAgICAgIHJlZkFib3J0LmN1cnJlbnQgPSBhYm9ydFxcbiAgICAgICAgc2V0U2Nhbm5pbmcodHJ1ZSlcXG4gICAgICAgIHNldFJlc3VsdChcXFwiXFxcIilcXG4gICAgICAgIHNjYW4odmlkZW8sIG92ZXJsYXksIGFib3J0LnNpZ25hbClcXG4gICAgICAgICAgICAudGhlbigodGV4dCkgPT4gc2V0UmVzdWx0KHRleHQgPz8gXFxcIkNhbmNlbGxlZC5cXFwiKSlcXG4gICAgICAgICAgICAuY2F0Y2goKGV4KSA9PiBzZXRSZXN1bHQoYEVycm9yOiAke2V4IGluc3RhbmNlb2YgRXJyb3IgPyBleC5tZXNzYWdlIDogZXh9YCkpXFxuICAgICAgICAgICAgLmZpbmFsbHkoKCkgPT4gc2V0U2Nhbm5pbmcoZmFsc2UpKVxcbiAgICB9XFxuICAgIHJldHVybiAoXFxuICAgICAgICA8ZGl2PlxcbiAgICAgICAgICAgIHtzY2FubmluZyA/IChcXG4gICAgICAgICAgICAgICAgPFZpZXdCdXR0b24gaWNvbj17SWNvbkNsb3NlfSBvbkNsaWNrPXsoKSA9PiByZWZBYm9ydC5jdXJyZW50Py5hYm9ydCgpfT5cXG4gICAgICAgICAgICAgICAgICAgIFN0b3BcXG4gICAgICAgICAgICAgICAgPC9WaWV3QnV0dG9uPlxcbiAgICAgICAgICAgICkgOiAoXFxuICAgICAgICAgICAgICAgIDxWaWV3QnV0dG9uIGljb249e0ljb25DYW1lcmF9IG9uQ2xpY2s9e3N0YXJ0fT5cXG4gICAgICAgICAgICAgICAgICAgIFNjYW4gYSBRUiBDb2RlIHdpdGggdGhlIHdlYmNhbVxcbiAgICAgICAgICAgICAgICA8L1ZpZXdCdXR0b24+XFxuICAgICAgICAgICAgKX1cXG4gICAgICAgICAgICA8ZGl2XFxuICAgICAgICAgICAgICAgIHN0eWxlPXt7XFxuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogXFxcInJlbGF0aXZlXFxcIixcXG4gICAgICAgICAgICAgICAgICAgIG1heFdpZHRoOiBcXFwiNDgwcHhcXFwiLFxcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogc2Nhbm5pbmcgPyBcXFwiYmxvY2tcXFwiIDogXFxcIm5vbmVcXFwiLFxcbiAgICAgICAgICAgICAgICB9fT5cXG4gICAgICAgICAgICAgICAgPHZpZGVvIHJlZj17cmVmVmlkZW99IHN0eWxlPXt7IHdpZHRoOiBcXFwiMTAwJVxcXCIsIGRpc3BsYXk6IFxcXCJibG9ja1xcXCIgfX0gLz5cXG4gICAgICAgICAgICAgICAgPGNhbnZhcyByZWY9e3JlZk92ZXJsYXl9IHN0eWxlPXt7IHBvc2l0aW9uOiBcXFwiYWJzb2x1dGVcXFwiLCBpbnNldDogMCwgd2lkdGg6IFxcXCIxMDAlXFxcIiwgaGVpZ2h0OiBcXFwiMTAwJVxcXCIgfX0gLz5cXG4gICAgICAgICAgICA8L2Rpdj5cXG4gICAgICAgICAgICB7cmVzdWx0ICYmIChcXG4gICAgICAgICAgICAgICAgPHA+XFxuICAgICAgICAgICAgICAgICAgICBSZXN1bHQ6IDxiPntyZXN1bHR9PC9iPlxcbiAgICAgICAgICAgICAgICA8L3A+XFxuICAgICAgICAgICAgKX1cXG4gICAgICAgIDwvZGl2PlxcbiAgICApXFxufVxcblxcbmZ1bmN0aW9uIHNjYW4odmlkZW86IEhUTUxWaWRlb0VsZW1lbnQsIG92ZXJsYXk6IEhUTUxDYW52YXNFbGVtZW50LCBzaWduYWw6IEFib3J0U2lnbmFsKSB7XFxuICAgIHJldHVybiB0Z2RRUkNvZGVXZWJjYW0oe1xcbiAgICAgICAgc2lnbmFsLFxcbiAgICAgICAgdmlkZW8sXFxuICAgICAgICBvbkZyYW1lOiAoZ2VvbWV0cnkpID0+IGRyYXdPdmVybGF5KG92ZXJsYXksIHZpZGVvLCBnZW9tZXRyeSksXFxuICAgIH0pXFxufVxcblxcbmZ1bmN0aW9uIGRyYXdPdmVybGF5KG92ZXJsYXk6IEhUTUxDYW52YXNFbGVtZW50LCB2aWRlbzogSFRNTFZpZGVvRWxlbWVudCwgZ2VvbWV0cnk6IFRnZFFSQ29kZUdlb21ldHJ5IHwgbnVsbCkge1xcbiAgICAvLyBUaGUgZ2VvbWV0cnkgaXMgaW4gdGhlIHBpeGVscyBvZiB0aGUgdmlkZW8gc3RyZWFtLlxcbiAgICBvdmVybGF5LndpZHRoID0gdmlkZW8udmlkZW9XaWR0aFxcbiAgICBvdmVybGF5LmhlaWdodCA9IHZpZGVvLnZpZGVvSGVpZ2h0XFxuICAgIGNvbnN0IGN0eCA9IG92ZXJsYXkuZ2V0Q29udGV4dChcXFwiMmRcXFwiKVxcbiAgICBpZiAoIWN0eCB8fCAhZ2VvbWV0cnkpIHJldHVyblxcblxcbiAgICBjb25zdCB7IHgwLCB5MCwgeDEsIHkxLCB4MiwgeTIsIHgzLCB5MyB9ID0gZ2VvbWV0cnlcXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gXFxcIiMwZjBcXFwiXFxuICAgIGN0eC5saW5lV2lkdGggPSA0XFxuICAgIGN0eC5iZWdpblBhdGgoKVxcbiAgICBjdHgubW92ZVRvKHgwLCB5MClcXG4gICAgY3R4LmxpbmVUbyh4MSwgeTEpXFxuICAgIGN0eC5saW5lVG8oeDIsIHkyKVxcbiAgICBjdHgubGluZVRvKHgzLCB5MylcXG4gICAgY3R4LmNsb3NlUGF0aCgpXFxuICAgIGN0eC5zdHJva2UoKVxcbn1cXG5cIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29udGFpbmVyKCkge1xuICAgIHJldHVybiA8PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImhhbGYtbGVmdFwiPjxEZW1vIC8+PC9kaXY+XG4gICAgICAgIDxEZW1vQ29kZSBmb2N1cz17Rk9DVVN9IGZ1bGw9e0ZVTEx9IC8+XG4gICAgPC8+XG59IiwiaW1wb3J0IHsgdHlwZSBUZ2RRUkNvZGVHZW9tZXRyeSwgdGdkUVJDb2RlV2ViY2FtIH0gZnJvbSBcIkB0b2xva29iYW4vdGdkXCJcbmltcG9ydCB7IEljb25DYW1lcmEsIEljb25DbG9zZSwgVmlld0J1dHRvbiB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuICAgIGNvbnN0IFtzY2FubmluZywgc2V0U2Nhbm5pbmddID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG4gICAgY29uc3QgW3Jlc3VsdCwgc2V0UmVzdWx0XSA9IFJlYWN0LnVzZVN0YXRlKFwiXCIpXG4gICAgY29uc3QgcmVmVmlkZW8gPSBSZWFjdC51c2VSZWY8SFRNTFZpZGVvRWxlbWVudCB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgcmVmT3ZlcmxheSA9IFJlYWN0LnVzZVJlZjxIVE1MQ2FudmFzRWxlbWVudCB8IG51bGw+KG51bGwpXG4gICAgY29uc3QgcmVmQWJvcnQgPSBSZWFjdC51c2VSZWY8QWJvcnRDb250cm9sbGVyIHwgbnVsbD4obnVsbClcbiAgICAvLyBTdG9wIHRoZSB3ZWJjYW0gaWYgdGhlIHVzZXIgbGVhdmVzIHRoZSBwYWdlLlxuICAgIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiAoKSA9PiByZWZBYm9ydC5jdXJyZW50Py5hYm9ydCgpLCBbXSlcbiAgICBjb25zdCBzdGFydCA9ICgpID0+IHtcbiAgICAgICAgY29uc3QgdmlkZW8gPSByZWZWaWRlby5jdXJyZW50XG4gICAgICAgIGNvbnN0IG92ZXJsYXkgPSByZWZPdmVybGF5LmN1cnJlbnRcbiAgICAgICAgaWYgKCF2aWRlbyB8fCAhb3ZlcmxheSkgcmV0dXJuXG5cbiAgICAgICAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKClcbiAgICAgICAgcmVmQWJvcnQuY3VycmVudCA9IGFib3J0XG4gICAgICAgIHNldFNjYW5uaW5nKHRydWUpXG4gICAgICAgIHNldFJlc3VsdChcIlwiKVxuICAgICAgICBzY2FuKHZpZGVvLCBvdmVybGF5LCBhYm9ydC5zaWduYWwpXG4gICAgICAgICAgICAudGhlbigodGV4dCkgPT4gc2V0UmVzdWx0KHRleHQgPz8gXCJDYW5jZWxsZWQuXCIpKVxuICAgICAgICAgICAgLmNhdGNoKChleCkgPT4gc2V0UmVzdWx0KGBFcnJvcjogJHtleCBpbnN0YW5jZW9mIEVycm9yID8gZXgubWVzc2FnZSA6IGV4fWApKVxuICAgICAgICAgICAgLmZpbmFsbHkoKCkgPT4gc2V0U2Nhbm5pbmcoZmFsc2UpKVxuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICA8ZGl2PlxuICAgICAgICAgICAge3NjYW5uaW5nID8gKFxuICAgICAgICAgICAgICAgIDxWaWV3QnV0dG9uIGljb249e0ljb25DbG9zZX0gb25DbGljaz17KCkgPT4gcmVmQWJvcnQuY3VycmVudD8uYWJvcnQoKX0+XG4gICAgICAgICAgICAgICAgICAgIFN0b3BcbiAgICAgICAgICAgICAgICA8L1ZpZXdCdXR0b24+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgIDxWaWV3QnV0dG9uIGljb249e0ljb25DYW1lcmF9IG9uQ2xpY2s9e3N0YXJ0fT5cbiAgICAgICAgICAgICAgICAgICAgU2NhbiBhIFFSIENvZGUgd2l0aCB0aGUgd2ViY2FtXG4gICAgICAgICAgICAgICAgPC9WaWV3QnV0dG9uPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogXCJyZWxhdGl2ZVwiLFxuICAgICAgICAgICAgICAgICAgICBtYXhXaWR0aDogXCI0ODBweFwiLFxuICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBzY2FubmluZyA/IFwiYmxvY2tcIiA6IFwibm9uZVwiLFxuICAgICAgICAgICAgICAgIH19PlxuICAgICAgICAgICAgICAgIDx2aWRlbyByZWY9e3JlZlZpZGVvfSBzdHlsZT17eyB3aWR0aDogXCIxMDAlXCIsIGRpc3BsYXk6IFwiYmxvY2tcIiB9fSAvPlxuICAgICAgICAgICAgICAgIDxjYW52YXMgcmVmPXtyZWZPdmVybGF5fSBzdHlsZT17eyBwb3NpdGlvbjogXCJhYnNvbHV0ZVwiLCBpbnNldDogMCwgd2lkdGg6IFwiMTAwJVwiLCBoZWlnaHQ6IFwiMTAwJVwiIH19IC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIHtyZXN1bHQgJiYgKFxuICAgICAgICAgICAgICAgIDxwPlxuICAgICAgICAgICAgICAgICAgICBSZXN1bHQ6IDxiPntyZXN1bHR9PC9iPlxuICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICl9XG4gICAgICAgIDwvZGl2PlxuICAgIClcbn1cblxuLy8gI2JlZ2luIHNjYW4oKVxuZnVuY3Rpb24gc2Nhbih2aWRlbzogSFRNTFZpZGVvRWxlbWVudCwgb3ZlcmxheTogSFRNTENhbnZhc0VsZW1lbnQsIHNpZ25hbDogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGdkUVJDb2RlV2ViY2FtKHtcbiAgICAgICAgc2lnbmFsLFxuICAgICAgICB2aWRlbyxcbiAgICAgICAgb25GcmFtZTogKGdlb21ldHJ5KSA9PiBkcmF3T3ZlcmxheShvdmVybGF5LCB2aWRlbywgZ2VvbWV0cnkpLFxuICAgIH0pXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBkcmF3T3ZlcmxheSgpXG5mdW5jdGlvbiBkcmF3T3ZlcmxheShvdmVybGF5OiBIVE1MQ2FudmFzRWxlbWVudCwgdmlkZW86IEhUTUxWaWRlb0VsZW1lbnQsIGdlb21ldHJ5OiBUZ2RRUkNvZGVHZW9tZXRyeSB8IG51bGwpIHtcbiAgICAvLyBUaGUgZ2VvbWV0cnkgaXMgaW4gdGhlIHBpeGVscyBvZiB0aGUgdmlkZW8gc3RyZWFtLlxuICAgIG92ZXJsYXkud2lkdGggPSB2aWRlby52aWRlb1dpZHRoXG4gICAgb3ZlcmxheS5oZWlnaHQgPSB2aWRlby52aWRlb0hlaWdodFxuICAgIGNvbnN0IGN0eCA9IG92ZXJsYXkuZ2V0Q29udGV4dChcIjJkXCIpXG4gICAgaWYgKCFjdHggfHwgIWdlb21ldHJ5KSByZXR1cm5cblxuICAgIGNvbnN0IHsgeDAsIHkwLCB4MSwgeTEsIHgyLCB5MiwgeDMsIHkzIH0gPSBnZW9tZXRyeVxuICAgIGN0eC5zdHJva2VTdHlsZSA9IFwiIzBmMFwiXG4gICAgY3R4LmxpbmVXaWR0aCA9IDRcbiAgICBjdHguYmVnaW5QYXRoKClcbiAgICBjdHgubW92ZVRvKHgwLCB5MClcbiAgICBjdHgubGluZVRvKHgxLCB5MSlcbiAgICBjdHgubGluZVRvKHgyLCB5MilcbiAgICBjdHgubGluZVRvKHgzLCB5MylcbiAgICBjdHguY2xvc2VQYXRoKClcbiAgICBjdHguc3Ryb2tlKClcbn1cbi8vICNlbmRcbiIsImltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IEljb25JbXBvcnQsIFRoZW1lLCBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIjtcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9JbnB1dEZpbGUubW9kdWxlLmNzc1wiO1xuXG5jb25zdCAkID0gVGhlbWUuY2xhc3NOYW1lcztcblxuZXhwb3J0IGludGVyZmFjZSBJbnB1dEZpbGVQcm9wcyB7XG5cdGNsYXNzTmFtZT86IHN0cmluZztcblx0Y2hpbGRyZW46IFJlYWN0LlJlYWN0Tm9kZTtcblx0YWNjZXB0OiBzdHJpbmc7XG5cdG9uTG9hZChmaWxlOiB7XG5cdFx0bmFtZTogc3RyaW5nO1xuXHRcdHNpemU6IG51bWJlcjtcblx0XHR0eXBlOiBzdHJpbmc7XG5cdFx0ZGF0YTogQXJyYXlCdWZmZXIgfCBzdHJpbmc7XG5cdH0pOiB2b2lkO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBJbnB1dEZpbGUoe1xuXHRjbGFzc05hbWUsXG5cdGFjY2VwdCxcblx0Y2hpbGRyZW4sXG5cdG9uTG9hZCxcbn06IElucHV0RmlsZVByb3BzKSB7XG5cdGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZjxIVE1MSW5wdXRFbGVtZW50IHwgbnVsbD4obnVsbCk7XG5cdGNvbnN0IGhhbmRsZUNsaWNrID0gKCkgPT4ge1xuXHRcdGNvbnN0IGlucHV0ID0gcmVmLmN1cnJlbnQ7XG5cdFx0aWYgKCFpbnB1dCkgcmV0dXJuO1xuXG5cdFx0aW5wdXQuY2xpY2soKTtcblx0fTtcblx0Y29uc3QgaGFuZGxlQ2hhbmdlID0gKCkgPT4ge1xuXHRcdGNvbnN0IGlucHV0ID0gcmVmLmN1cnJlbnQ7XG5cdFx0aWYgKCFpbnB1dCB8fCAhaW5wdXQuZmlsZXMpIHJldHVybjtcblxuXHRcdGNvbnN0IFtmaWxlXSA9IGlucHV0LmZpbGVzO1xuXHRcdGlmICghZmlsZSkgcmV0dXJuO1xuXG5cdFx0Y29uc3QgcmVhZGVyID0gbmV3IEZpbGVSZWFkZXIoKTtcblx0XHRyZWFkZXIub25sb2FkID0gKGV2dCkgPT4ge1xuXHRcdFx0b25Mb2FkKHtcblx0XHRcdFx0bmFtZTogZmlsZS5uYW1lLFxuXHRcdFx0XHRzaXplOiBmaWxlLnNpemUsXG5cdFx0XHRcdHR5cGU6IGZpbGUudHlwZSxcblx0XHRcdFx0ZGF0YTogZXZ0LnRhcmdldD8ucmVzdWx0ID8/IFwiXCIsXG5cdFx0XHR9KTtcblx0XHR9O1xuXHRcdHJlYWRlci5yZWFkQXNBcnJheUJ1ZmZlcihmaWxlKTtcblx0fTtcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17JC5qb2luKGNsYXNzTmFtZSwgU3R5bGUuSW5wdXRGaWxlKX0+XG5cdFx0XHQ8aW5wdXQgcmVmPXtyZWZ9IHR5cGU9XCJmaWxlXCIgYWNjZXB0PXthY2NlcHR9IG9uQ2hhbmdlPXtoYW5kbGVDaGFuZ2V9IC8+XG5cdFx0XHQ8Vmlld0J1dHRvbiBpY29uPXtJY29uSW1wb3J0fSBvbkNsaWNrPXtoYW5kbGVDbGlja30+XG5cdFx0XHRcdHtjaGlsZHJlbn1cblx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHQ8L2Rpdj5cblx0KTtcbn1cbiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLi9JbnB1dEZpbGVcIjtcbiIsImltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFwiQHRvbG9rb2Jhbi91aVwiXG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCJcbmltcG9ydCBDb2RlVmlld2VyIGZyb20gXCIuLi9Db2RlVmlld2VyXCJcbmltcG9ydCBTdHlsZSBmcm9tIFwiLi9EZW1vQ29kZS5tb2R1bGUuY3NzXCJcblxuLyoqXG4gKiBNdXN0IG1hdGNoIHRoZSBzbWFsbCBzY3JlZW4gYnJlYWtwb2ludCBvZiBgQXJ0aWNsZUxheW91dC5tb2R1bGUuY3NzYC5cbiAqL1xuY29uc3QgU01BTExfU0NSRUVOID0gXCIod2lkdGggPD0gNjQwcHgpXCJcblxuZXhwb3J0IGludGVyZmFjZSBEZW1vQ29kZVByb3BzIHtcblx0LyoqIENvZGUgcmVnaW9ucyB0byBzaG93IGJ5IGRlZmF1bHQuICovXG5cdGZvY3VzOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG5cdC8qKiBUaGUgd2hvbGUgY29kZSBvZiB0aGUgZGVtby4gKi9cblx0ZnVsbDogc3RyaW5nXG59XG5cbi8qKlxuICogUmlnaHQgaGFsZiBvZiBhIGRlbW86IHRoZSBjb2RlIHZpZXdlci5cbiAqIE9uIHNtYWxsIHNjcmVlbnMsIHRoZSBjb2RlIGlzIGNvbGxhcHNlZCBieSBkZWZhdWx0IHRvIGtlZXAgdGhlIGRlbW9cbiAqIHZpc2libGUgd2l0aG91dCBzY3JvbGxpbmcuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERlbW9Db2RlKHsgZm9jdXMsIGZ1bGwgfTogRGVtb0NvZGVQcm9wcykge1xuXHRjb25zdCBzbWFsbCA9IHVzZU1lZGlhUXVlcnkoU01BTExfU0NSRUVOKVxuXHRjb25zdCBbZXhwYW5kZWQsIHNldEV4cGFuZGVkXSA9IFJlYWN0LnVzZVN0YXRlKCgpID0+ICFtYXRjaGVzKFNNQUxMX1NDUkVFTikpXG5cdGNvbnN0IFtzaG93RnVsbCwgc2V0U2hvd0Z1bGxdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdGNvbnN0IHZpc2libGUgPSBleHBhbmRlZCB8fCAhc21hbGxcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17YGhhbGYtcmlnaHQgJHtTdHlsZS5EZW1vQ29kZX1gfT5cblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZS5idXR0b25zfT5cblx0XHRcdFx0e3NtYWxsICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRFeHBhbmRlZCghZXhwYW5kZWQpfT5cblx0XHRcdFx0XHRcdHtleHBhbmRlZCA/IFwiSGlkZSBjb2RlXCIgOiBcIlNob3cgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdFx0e3Zpc2libGUgJiYgKFxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIHZhcmlhbnQ9XCJlbGV2YXRlZFwiIG9uQ2xpY2s9eygpID0+IHNldFNob3dGdWxsKCFzaG93RnVsbCl9PlxuXHRcdFx0XHRcdFx0e3Nob3dGdWxsID8gXCJTaG93IGNvZGUgZGV0YWlsc1wiIDogXCJTaG93IGZ1bGwgY29kZVwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0KX1cblx0XHRcdDwvZGl2PlxuXHRcdFx0e3Zpc2libGUgJiYgPENvZGVWaWV3ZXIgbGFuZ3VhZ2U9XCJ0c3hcIiB2YWx1ZT17c2hvd0Z1bGwgPyBmdWxsIDogZm9jdXN9IC8+fVxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIG1hdGNoZXMocXVlcnk6IHN0cmluZyk6IGJvb2xlYW4ge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSkubWF0Y2hlc1xufVxuXG5mdW5jdGlvbiB1c2VNZWRpYVF1ZXJ5KHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIFJlYWN0LnVzZVN5bmNFeHRlcm5hbFN0b3JlKFxuXHRcdChvbkNoYW5nZSkgPT4ge1xuXHRcdFx0Y29uc3QgbWVkaWEgPSB3aW5kb3cubWF0Y2hNZWRpYShxdWVyeSlcblx0XHRcdG1lZGlhLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0XHRyZXR1cm4gKCkgPT4gbWVkaWEucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBvbkNoYW5nZSlcblx0XHR9LFxuXHRcdCgpID0+IG1hdGNoZXMocXVlcnkpLFxuXHQpXG59XG4iLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi4vRGVtb0NvZGVcIlxuIiwiIiwiLyoqXG4gKiBAaW1wb3J0IHtNRFhDb21wb25lbnRzfSBmcm9tICdtZHgvdHlwZXMuanMnXG4gKiBAaW1wb3J0IHtDb21wb25lbnQsIFJlYWN0RWxlbWVudCwgUmVhY3ROb2RlfSBmcm9tICdyZWFjdCdcbiAqL1xuXG4vKipcbiAqIEBjYWxsYmFjayBNZXJnZUNvbXBvbmVudHNcbiAqICAgQ3VzdG9tIG1lcmdlIGZ1bmN0aW9uLlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gY3VycmVudENvbXBvbmVudHNcbiAqICAgQ3VycmVudCBjb21wb25lbnRzIGZyb20gdGhlIGNvbnRleHQuXG4gKiBAcmV0dXJucyB7TURYQ29tcG9uZW50c31cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzLlxuICpcbiAqIEB0eXBlZGVmIFByb3BzXG4gKiAgIENvbmZpZ3VyYXRpb24gZm9yIGBNRFhQcm92aWRlcmAuXG4gKiBAcHJvcGVydHkge1JlYWN0Tm9kZSB8IG51bGwgfCB1bmRlZmluZWR9IFtjaGlsZHJlbl1cbiAqICAgQ2hpbGRyZW4gKG9wdGlvbmFsKS5cbiAqIEBwcm9wZXJ0eSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz4gfCBNZXJnZUNvbXBvbmVudHMgfCBudWxsIHwgdW5kZWZpbmVkfSBbY29tcG9uZW50c11cbiAqICAgQWRkaXRpb25hbCBjb21wb25lbnRzIHRvIHVzZSBvciBhIGZ1bmN0aW9uIHRoYXQgY3JlYXRlcyB0aGVtIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge2Jvb2xlYW4gfCBudWxsIHwgdW5kZWZpbmVkfSBbZGlzYWJsZVBhcmVudENvbnRleHQ9ZmFsc2VdXG4gKiAgIFR1cm4gb2ZmIG91dGVyIGNvbXBvbmVudCBjb250ZXh0IChkZWZhdWx0OiBgZmFsc2VgKS5cbiAqL1xuXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbi8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG5jb25zdCBlbXB0eUNvbXBvbmVudHMgPSB7fVxuXG5jb25zdCBNRFhDb250ZXh0ID0gUmVhY3QuY3JlYXRlQ29udGV4dChlbXB0eUNvbXBvbmVudHMpXG5cbi8qKlxuICogR2V0IGN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBNRFggQ29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1EWENvbXBvbmVudHMoY29tcG9uZW50cykge1xuICBjb25zdCBjb250ZXh0Q29tcG9uZW50cyA9IFJlYWN0LnVzZUNvbnRleHQoTURYQ29udGV4dClcblxuICAvLyBNZW1vaXplIHRvIGF2b2lkIHVubmVjZXNzYXJ5IHRvcC1sZXZlbCBjb250ZXh0IGNoYW5nZXNcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gQ3VzdG9tIG1lcmdlIHZpYSBhIGZ1bmN0aW9uIHByb3BcbiAgICAgIGlmICh0eXBlb2YgY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gY29tcG9uZW50cyhjb250ZXh0Q29tcG9uZW50cylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsuLi5jb250ZXh0Q29tcG9uZW50cywgLi4uY29tcG9uZW50c31cbiAgICB9LFxuICAgIFtjb250ZXh0Q29tcG9uZW50cywgY29tcG9uZW50c11cbiAgKVxufVxuXG4vKipcbiAqIFByb3ZpZGVyIGZvciBNRFggY29udGV4dC5cbiAqXG4gKiBAcGFyYW0ge1JlYWRvbmx5PFByb3BzPn0gcHJvcGVydGllc1xuICogICBQcm9wZXJ0aWVzLlxuICogQHJldHVybnMge1JlYWN0RWxlbWVudH1cbiAqICAgRWxlbWVudC5cbiAqIEBzYXRpc2ZpZXMge0NvbXBvbmVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIE1EWFByb3ZpZGVyKHByb3BlcnRpZXMpIHtcbiAgLyoqIEB0eXBlIHtSZWFkb25seTxNRFhDb21wb25lbnRzPn0gKi9cbiAgbGV0IGFsbENvbXBvbmVudHNcblxuICBpZiAocHJvcGVydGllcy5kaXNhYmxlUGFyZW50Q29udGV4dCkge1xuICAgIGFsbENvbXBvbmVudHMgPVxuICAgICAgdHlwZW9mIHByb3BlcnRpZXMuY29tcG9uZW50cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BlcnRpZXMuY29tcG9uZW50cyhlbXB0eUNvbXBvbmVudHMpXG4gICAgICAgIDogcHJvcGVydGllcy5jb21wb25lbnRzIHx8IGVtcHR5Q29tcG9uZW50c1xuICB9IGVsc2Uge1xuICAgIGFsbENvbXBvbmVudHMgPSB1c2VNRFhDb21wb25lbnRzKHByb3BlcnRpZXMuY29tcG9uZW50cylcbiAgfVxuXG4gIHJldHVybiBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgIE1EWENvbnRleHQuUHJvdmlkZXIsXG4gICAge3ZhbHVlOiBhbGxDb21wb25lbnRzfSxcbiAgICBwcm9wZXJ0aWVzLmNoaWxkcmVuXG4gIClcbn1cbiJdLCJuYW1lcyI6WyJ0Z2RRUkNvZGVDcmVhdGUiLCJ0Z2RRUkNvZGVSZWFkIiwiVmlld0lucHV0VGV4dCIsIlZpZXdPcHRpb25zIiwiUmVhY3QiLCJEZW1vIiwiX1JlYWN0X3VzZVN0YXRlIiwidGV4dCIsInNldFRleHQiLCJfUmVhY3RfdXNlU3RhdGUxIiwiZXJyb3JDb3JyZWN0aW9uIiwic2V0RXJyb3JDb3JyZWN0aW9uIiwiX1JlYWN0X3VzZVN0YXRlMiIsImRlY29kZWQiLCJzZXREZWNvZGVkIiwiX1JlYWN0X3VzZVN0YXRlMyIsImVycm9yIiwic2V0RXJyb3IiLCJyZWZDb250YWluZXIiLCJjb250YWluZXIiLCJjYW52YXMiLCJjcmVhdGVBbmRDaGVjayIsImV4IiwiX2luc3RhbmNlb2YiLCJFcnJvciIsIm9uQ2hhbmdlIiwidmFsdWUiLCJEZW1vQ29kZSIsIkZPQ1VTIiwiRlVMTCIsIkRlbW9Db250YWluZXIiLCJ0Z2RRUkNvZGVFeHRyYWN0IiwidGdkUVJDb2RlRmluZCIsIklucHV0RmlsZSIsInJlc3VsdCIsInNldFJlc3VsdCIsInJlZlBob3RvIiwicmVmRXh0cmFjdGVkIiwiYW5hbHl6ZSIsInBob3RvIiwiX2V4dHJhY3RlZENvbnRhaW5lciIsInBob3RvQ29udGFpbmVyIiwiZXh0cmFjdGVkQ29udGFpbmVyIiwiX2ZpbmRBbmRSZWFkIiwiZXh0cmFjdGVkIiwibWFrZVNhbXBsZVBob3RvIiwiaGFuZGxlTG9hZCIsImRhdGEiLCJ0eXBlIiwiaW1nIiwiSW1hZ2UiLCJpbWFnZVRvQ2FudmFzIiwiVVJMIiwiQmxvYiIsImZpbmRBbmRSZWFkIiwiZ2VvbWV0cnkiLCJkcmF3R2VvbWV0cnkiLCJjdHgiLCJ4MCIsInkwIiwieDEiLCJ5MSIsIngyIiwieTIiLCJ4MyIsInkzIiwiTWF0aCIsImRvY3VtZW50IiwiZ3JhZGllbnQiLCJxcmNvZGUiLCJfY2FudmFzX2dldENvbnRleHQiLCJzY2FsZSIsInRnZFFSQ29kZVdlYmNhbSIsIkljb25DYW1lcmEiLCJJY29uQ2xvc2UiLCJWaWV3QnV0dG9uIiwic2Nhbm5pbmciLCJzZXRTY2FubmluZyIsInJlZlZpZGVvIiwicmVmT3ZlcmxheSIsInJlZkFib3J0IiwiX3JlZkFib3J0X2N1cnJlbnQiLCJzdGFydCIsInZpZGVvIiwib3ZlcmxheSIsImFib3J0IiwiQWJvcnRDb250cm9sbGVyIiwic2NhbiIsIm9uQ2xpY2siLCJzaWduYWwiLCJvbkZyYW1lIiwiZHJhd092ZXJsYXkiLCJJY29uSW1wb3J0IiwiVGhlbWUiLCJTdHlsZSIsIiQiLCJwYXJhbSIsImNsYXNzTmFtZSIsImFjY2VwdCIsImNoaWxkcmVuIiwib25Mb2FkIiwicmVmIiwiaGFuZGxlQ2xpY2siLCJpbnB1dCIsImhhbmRsZUNoYW5nZSIsIl9pbnB1dF9maWxlcyIsImZpbGUiLCJyZWFkZXIiLCJGaWxlUmVhZGVyIiwiZXZ0IiwiX2V2dF90YXJnZXQiLCJkZWZhdWx0IiwiQ29kZVZpZXdlciIsIlNNQUxMX1NDUkVFTiIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJxdWVyeSIsIndpbmRvdyIsIm1lZGlhIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQSxzREFBZSxDQUFDLHlFQUF5RSxFOzs7Ozs7OztBQ0R6RjtBQUNBLHNEQUFlLENBQUMsa0pBQWtKLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRHBFO0FBQ3BDO0FBQ2pDO0FBRVYsU0FBU0s7SUFDcEIsSUFBd0JDLG1DQUFBQSx5Q0FBYyxDQUFDLHlDQUFoQ0MsT0FBaUJELG9CQUFYRSxVQUFXRjtJQUN4QixJQUE4Q0csb0NBQUFBLHlDQUFjLENBQTJCLFVBQWhGQyxrQkFBdUNELHFCQUF0QkUscUJBQXNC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