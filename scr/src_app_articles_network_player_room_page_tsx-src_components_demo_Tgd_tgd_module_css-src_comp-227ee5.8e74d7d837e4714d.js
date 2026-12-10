"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_network_player_room_page_tsx-src_components_demo_Tgd_tgd_module_css-src_comp-227ee5"], {
81587(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"page":"src-app-articles-network-player-[room]-page-module_page_ChEA4Q","form":"src-app-articles-network-player-[room]-page-module_form_MQ5sal","status":"src-app-articles-network-player-[room]-page-module_status_G9haer","error":"src-app-articles-network-player-[room]-page-module_error_KkoQ2p","header":"src-app-articles-network-player-[room]-page-module_header_osBpMK","footer":"src-app-articles-network-player-[room]-page-module_footer_oX135I","reconnecting":"src-app-articles-network-player-[room]-page-module_reconnecting_h6uQhU"});

},
69851(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  MAX_PLAYERS: () => (MAX_PLAYERS),
  isMessageToPlayer: () => (isMessageToPlayer),
  isMessageToServer: () => (isMessageToServer),
  makePlayerUrl: () => (makePlayerUrl)
});
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
/**
 * Messages shared by the server demo and the player page.
 * Use `type` aliases, not interfaces: they must be assignable to `TgdJsonValue`.
 */ var MAX_PLAYERS = 4;
function isMessageToServer(data) {
    if (!data || (typeof data === "undefined" ? "undefined" : _type_of(data)) !== "object") return false;
    var type = data.type, nickname = data.nickname, quat = data.quat;
    if (type === "join") return typeof nickname === "string";
    if (type === "orientation") {
        return Array.isArray(quat) && quat.length === 4 && quat.every(function(value) {
            return typeof value === "number";
        });
    }
    return false;
}
function isMessageToPlayer(data) {
    if (!data || (typeof data === "undefined" ? "undefined" : _type_of(data)) !== "object") return false;
    var type = data.type, accepted = data.accepted, nickname = data.nickname, reason = data.reason;
    if (type === "start") return true;
    if (type !== "join-answer") return false;
    if (accepted === true) return typeof nickname === "string";
    return accepted === false && (reason === "taken" || reason === "full" || reason === "started");
}
/**
 * URL of the page a player opens on their phone (encoded in the QR Code).
 */ function makePlayerUrl(roomId) {
    var _window_location = window.location, origin = _window_location.origin, pathname = _window_location.pathname;
    return "".concat(origin).concat(pathname, "#/articles/network/player/").concat(roomId);
}


},
20310(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Page)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _app_routes__rspack_import_4 = __webpack_require__(58226);
/* import */ var _components_demo_Tgd__rspack_import_5 = __webpack_require__(43475);
/* import */ var _protocol__rspack_import_6 = __webpack_require__(69851);
/* import */ var _page_module_css__rspack_import_7 = __webpack_require__(81587);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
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








var NICKNAME_STORAGE_KEY = "tgd-doc/network/nickname";
/**
 * The page a player opens on their phone by scanning the QR Code of the server.
 */ function Page() {
    var room = (0,_app_routes__rspack_import_4.useRouteParamAsString)("room");
    // Incremented to start a new connection after a "Disconnect".
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(0), 2), session = _React_useState[0], setSession = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(null), 2), client = _React_useState1[0], setClient = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState({
        step: "joining"
    }), 2), status = _React_useState2[0], setStatus = _React_useState2[1];
    var _React_useState3 = _sliced_to_array(react__rspack_import_3_default().useState(""), 2), error = _React_useState3[0], setError = _React_useState3[1];
    var _React_useState4 = _sliced_to_array(react__rspack_import_3_default().useState(loadNickname), 2), nickname = _React_useState4[0], setNickname = _React_useState4[1];
    var _React_useState5 = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), joined = _React_useState5[0], setJoined = _React_useState5[1];
    // Waiting for the answer of the server to our nickname.
    var _React_useState6 = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), joining = _React_useState6[0], setJoining = _React_useState6[1];
    var _React_useState7 = _sliced_to_array(react__rspack_import_3_default().useState(""), 2), refusal = _React_useState7[0], setRefusal = _React_useState7[1];
    var _React_useState8 = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), started = _React_useState8[0], setStarted = _React_useState8[1];
    // Nickname accepted by the server: sent again at each reconnection.
    var refJoinedNickname = react__rspack_import_3_default().useRef(null);
    // Nickname to send as soon as we are connected.
    var refPendingNickname = react__rspack_import_3_default().useRef(null);
    // Only refs and state setters: they don't change between renders.
    var callbacks = react__rspack_import_3_default().useMemo(function() {
        return {
            onAccepted: function onAccepted(name) {
                refJoinedNickname.current = name;
                refPendingNickname.current = null;
                setJoining(false);
                setJoined(true);
            },
            onRefused: function onRefused(text) {
                refJoinedNickname.current = null;
                refPendingNickname.current = null;
                setJoining(false);
                setJoined(false);
                setRefusal(text);
            }
        };
    }, []);
    react__rspack_import_3_default().useEffect(function() {
        if (!room) return;
        var client;
        try {
            // The connection starts in the background, before the nickname is known.
            client = new _tolokoban_tgd__rspack_import_1.TgdComClient({
                id: room,
                messageTypeGuard: _protocol__rspack_import_6.isMessageToPlayer
            });
        } catch (ex) {
            setError(_instanceof(ex, Error) ? ex.message : String(ex));
            return;
        }
        client.eventStatus.addListener(setStatus);
        client.eventError.addListener(function(param) {
            var text = param.text;
            return setError(text);
        });
        client.eventConnect.addListener(function() {
            var _refJoinedNickname_current;
            setError("");
            var name = (_refJoinedNickname_current = refJoinedNickname.current) !== null && _refJoinedNickname_current !== void 0 ? _refJoinedNickname_current : refPendingNickname.current;
            if (name) void requestJoin(client, name, callbacks);
        });
        client.eventMessage.addListener(function(param) {
            var message = param.message;
            if (message.type === "start") setStarted(true);
        });
        setClient(client);
        return function() {
            return client.delete();
        };
    }, [
        room,
        session,
        callbacks
    ]);
    var handleJoin = function handleJoin() {
        var name = nickname.trim();
        if (!name || joining) return;
        saveNickname(name);
        refPendingNickname.current = name;
        setRefusal("");
        setJoining(true);
        // If we are not connected yet, `eventConnect` will send it.
        if (client) void requestJoin(client, name, callbacks);
    };
    var handleDisconnect = function handleDisconnect() {
        return client === null || client === void 0 ? void 0 : client.disconnect();
    };
    var handleJoinAgain = function handleJoinAgain() {
        refJoinedNickname.current = null;
        refPendingNickname.current = null;
        setJoined(false);
        setJoining(false);
        setRefusal("");
        setStarted(false);
        setError("");
        setStatus({
            step: "joining"
        });
        setSession(session + 1);
    };
    if (!joined) {
        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            className: _page_module_css__rspack_import_7["default"].page,
            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("form", {
                className: _page_module_css__rspack_import_7["default"].form,
                onSubmit: function onSubmit(event) {
                    event.preventDefault();
                    handleJoin();
                },
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h1", {
                        children: "Join the game"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 138,
                        columnNumber: 6
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewInputText, {
                        label: "Your nickname",
                        value: nickname,
                        onChange: function onChange(value) {
                            setNickname(value);
                            setRefusal("");
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 139,
                        columnNumber: 6
                    }, this),
                    refusal && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                        className: _page_module_css__rspack_import_7["default"].error,
                        children: refusal
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 147,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                        enabled: nickname.trim().length > 0 && !joining,
                        onClick: handleJoin,
                        children: joining ? "Joining..." : "Join"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 148,
                        columnNumber: 6
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(StatusLine, {
                        status: status,
                        error: error
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 154,
                        columnNumber: 6
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 131,
                columnNumber: 5
            }, this)
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
            lineNumber: 130,
            columnNumber: 4
        }, this);
    }
    if (status.step === "disconnected") {
        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            className: _page_module_css__rspack_import_7["default"].page,
            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _page_module_css__rspack_import_7["default"].form,
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                        children: describeDisconnection(status.reason)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 164,
                        columnNumber: 6
                    }, this),
                    error && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                        className: _page_module_css__rspack_import_7["default"].error,
                        children: error
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 165,
                        columnNumber: 16
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                        onClick: handleJoinAgain,
                        children: "Join again"
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 166,
                        columnNumber: 6
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 163,
                columnNumber: 5
            }, this)
        }, void 0, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
            lineNumber: 162,
            columnNumber: 4
        }, this);
    }
    // The cube is shown once connected, and stays during the reconnection attempts.
    var showCube = client && (status.step === "connected" || status.step === "reconnecting");
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _page_module_css__rspack_import_7["default"].page,
        children: [
            showCube ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_5["default"], {
                        fullscreen: true,
                        onReady: function onReady(context) {
                            return initCube(context, client);
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 179,
                        columnNumber: 6
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: _page_module_css__rspack_import_7["default"].header,
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("b", {
                                children: refJoinedNickname.current
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                                lineNumber: 181,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                children: started ? "Orbit around the cube with your finger!" : "Waiting for the game to start..."
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                                lineNumber: 182,
                                columnNumber: 7
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                        lineNumber: 180,
                        columnNumber: 6
                    }, this)
                ]
            }, void 0, true) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _page_module_css__rspack_import_7["default"].form,
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(StatusLine, {
                    status: status,
                    error: error
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                    lineNumber: 191,
                    columnNumber: 6
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 190,
                columnNumber: 5
            }, this),
            status.step === "reconnecting" && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _page_module_css__rspack_import_7["default"].reconnecting,
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(StatusLine, {
                    status: status,
                    error: error
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                    lineNumber: 196,
                    columnNumber: 6
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 195,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _page_module_css__rspack_import_7["default"].footer,
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                    color: "error",
                    onClick: handleDisconnect,
                    children: "Disconnect"
                }, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                    lineNumber: 200,
                    columnNumber: 5
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 199,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
        lineNumber: 176,
        columnNumber: 3
    }, this);
}
function StatusLine(param) {
    var status = param.status, error = param.error;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _page_module_css__rspack_import_7["default"].status,
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                children: describeStatus(status)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 217,
                columnNumber: 4
            }, this),
            error && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _page_module_css__rspack_import_7["default"].error,
                children: error
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
                lineNumber: 218,
                columnNumber: 14
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/player/[room]/page.tsx",
        lineNumber: 216,
        columnNumber: 3
    }, this);
}
function describeStatus(status) {
    switch(status.step){
        case "joining":
            return "Looking for the server...";
        case "waiting":
            return "Waiting for the server...";
        case "negotiating":
            return "Connecting...";
        case "connected":
            return "Connected.";
        case "reconnecting":
            return "Connection lost. Reconnecting (attempt ".concat(status.attempt, ")...");
        case "disconnected":
            return describeDisconnection(status.reason);
    }
}
function describeDisconnection(reason) {
    switch(reason){
        case "kicked":
            return "The game has started without you.";
        case "left":
            return "You have left the game.";
        default:
            return "The connection with the server has been lost.";
    }
}
// #begin requestJoin()
/**
 * Ask the server if it accepts this nickname.
 * Does nothing if we are not connected: `eventConnect` calls it again.
 */ function requestJoin(client, nickname, callbacks) {
    return _async_to_generator(function() {
        var answer, message;
        return _ts_generator(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (client.status.step !== "connected") return [
                        2
                    ];
                    return [
                        4,
                        client.query({
                            message: {
                                type: "join",
                                nickname: nickname
                            }
                        })
                    ];
                case 1:
                    answer = _state.sent();
                    if ((0,_tolokoban_tgd__rspack_import_1.isTgdComError)(answer)) {
                        // Lost connection during the query: try again at the next connection.
                        if (answer.code === _tolokoban_tgd__rspack_import_1.TgdComErrorCode.NOT_CONNECTED) return [
                            2
                        ];
                        callbacks.onRefused(answer.text);
                        return [
                            2
                        ];
                    }
                    message = answer.message;
                    if (message.type !== "join-answer") return [
                        2
                    ];
                    if (message.accepted) callbacks.onAccepted(message.nickname);
                    else callbacks.onRefused(describeRefusal(message.reason, nickname));
                    return [
                        2
                    ];
            }
        });
    })();
}
// #end
function describeRefusal(reason, nickname) {
    switch(reason){
        case "taken":
            return '"'.concat(nickname, '" is already used by another player. Please choose another nickname.');
        case "full":
            return "The game is full.";
        case "started":
            return "The game has already started.";
    }
}
// #begin initCube()
function initCube(context, client) {
    var camera = context.camera;
    // Start with a view from above and from the right.
    camera.transfo.setEulerRotation(-20, 30, 0);
    var cube = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryBox(),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialDiffuse({
            color: "#f90"
        })
    });
    context.add(// The size of the canvas is only known at paint time (and changes with the
    // orientation of the phone): fit the space at every frame, so the cube is never cut.
    function() {
        return camera.fitSpaceAtTarget(2, 2);
    }, new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0.1,
            0.1,
            0.15,
            1
        ],
        depth: 1
    }), new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
        depth: "less",
        cull: "back",
        children: [
            cube
        ]
    }));
    // The finger orbits the camera around the cube.
    // No zoom and no panning: only the orientation is sent to the server.
    var orbiter = new _tolokoban_tgd__rspack_import_1.TgdControllerCameraOrbit(context, {
        inertiaOrbit: 1000,
        minZoom: 1,
        maxZoom: 1,
        speedPanning: 0
    });
    orbiter.eventChange.addListener(function(camera) {
        return sendOrientation(client, camera);
    });
    sendOrientation(client, camera);
    context.paint();
}
// #end
// #begin sendOrientation()
function sendOrientation(client, camera) {
    var _camera_transfo_orientation = camera.transfo.orientation, x = _camera_transfo_orientation.x, y = _camera_transfo_orientation.y, z = _camera_transfo_orientation.z, w = _camera_transfo_orientation.w;
    // Squashed: only the last orientation matters.
    void client.sendMessage({
        squash: 1,
        message: {
            type: "orientation",
            quat: [
                x,
                y,
                z,
                w
            ]
        }
    });
}
// #end
function loadNickname() {
    var _ref;
    var _globalThis_localStorage;
    return (_ref = (_globalThis_localStorage = globalThis.localStorage) === null || _globalThis_localStorage === void 0 ? void 0 : _globalThis_localStorage.getItem(NICKNAME_STORAGE_KEY)) !== null && _ref !== void 0 ? _ref : "";
}
function saveNickname(nickname) {
    var _globalThis_localStorage;
    (_globalThis_localStorage = globalThis.localStorage) === null || _globalThis_localStorage === void 0 ? void 0 : _globalThis_localStorage.setItem(NICKNAME_STORAGE_KEY, nickname);
}


},

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbmV0d29ya19wbGF5ZXJfcm9vbV9wYWdlX3RzeC1zcmNfY29tcG9uZW50c19kZW1vX1RnZF90Z2RfbW9kdWxlX2Nzcy1zcmNfY29tcC0yMjdlZTUuOGU3NGQ3ZDgzN2U0NzE0ZC5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvYXBwL2FydGljbGVzL25ldHdvcmsvcGxheWVyL1tyb29tXS9wYWdlLm1vZHVsZS5jc3M/NmY0MyIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbmV0d29yay9fcHJvdG9jb2wvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL25ldHdvcmsvcGxheWVyL1tyb29tXS9wYWdlLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFnZVwiOlwic3JjLWFwcC1hcnRpY2xlcy1uZXR3b3JrLXBsYXllci1bcm9vbV0tcGFnZS1tb2R1bGVfcGFnZV9DaEVBNFFcIixcImZvcm1cIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1wbGF5ZXItW3Jvb21dLXBhZ2UtbW9kdWxlX2Zvcm1fTVE1c2FsXCIsXCJzdGF0dXNcIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1wbGF5ZXItW3Jvb21dLXBhZ2UtbW9kdWxlX3N0YXR1c19HOWhhZXJcIixcImVycm9yXCI6XCJzcmMtYXBwLWFydGljbGVzLW5ldHdvcmstcGxheWVyLVtyb29tXS1wYWdlLW1vZHVsZV9lcnJvcl9La29RMnBcIixcImhlYWRlclwiOlwic3JjLWFwcC1hcnRpY2xlcy1uZXR3b3JrLXBsYXllci1bcm9vbV0tcGFnZS1tb2R1bGVfaGVhZGVyX29zQnBNS1wiLFwiZm9vdGVyXCI6XCJzcmMtYXBwLWFydGljbGVzLW5ldHdvcmstcGxheWVyLVtyb29tXS1wYWdlLW1vZHVsZV9mb290ZXJfb1gxMzVJXCIsXCJyZWNvbm5lY3RpbmdcIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1wbGF5ZXItW3Jvb21dLXBhZ2UtbW9kdWxlX3JlY29ubmVjdGluZ19oNnVRaFVcIn07IiwiaW1wb3J0IHR5cGUgeyBBcnJheU51bWJlcjQgfSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuXG4vKipcbiAqIE1lc3NhZ2VzIHNoYXJlZCBieSB0aGUgc2VydmVyIGRlbW8gYW5kIHRoZSBwbGF5ZXIgcGFnZS5cbiAqIFVzZSBgdHlwZWAgYWxpYXNlcywgbm90IGludGVyZmFjZXM6IHRoZXkgbXVzdCBiZSBhc3NpZ25hYmxlIHRvIGBUZ2RKc29uVmFsdWVgLlxuICovXG5cbmV4cG9ydCBjb25zdCBNQVhfUExBWUVSUyA9IDRcblxuLyoqXG4gKiBTZW50IGJ5IHRoZSBwaG9uZXMuXG4gKiAtIGBqb2luYDogYSAqKnF1ZXJ5KiosIHNlbnQgYXQgZWFjaCAocmUpY29ubmVjdGlvbiBvbmNlIHRoZSBwbGF5ZXIgaGFzIGNob3NlbiBhIG5pY2tuYW1lLlxuICogICBUaGUgc2VydmVyIGFuc3dlcnMgd2l0aCBhIGBqb2luLWFuc3dlcmAuXG4gKiAtIGBvcmllbnRhdGlvbmA6IHRoZSBxdWF0ZXJuaW9uIG9mIHRoZSBjYW1lcmEgb2YgdGhlIHBob25lLCBzZW50IHdpdGggYHNxdWFzaDogMWAuXG4gKi9cbmV4cG9ydCB0eXBlIE1lc3NhZ2VUb1NlcnZlciA9XG5cdHwgeyB0eXBlOiBcImpvaW5cIjsgbmlja25hbWU6IHN0cmluZyB9XG5cdHwgeyB0eXBlOiBcIm9yaWVudGF0aW9uXCI7IHF1YXQ6IEFycmF5TnVtYmVyNCB9XG5cbi8qKlxuICogV2h5IHRoZSBzZXJ2ZXIgcmVmdXNlcyBhIHBsYXllci5cbiAqIC0gYHRha2VuYDogYW5vdGhlciBwbGF5ZXIgYWxyZWFkeSB1c2VzIHRoaXMgbmlja25hbWUuXG4gKiAtIGBmdWxsYDogdGhlcmUgYXJlIGFscmVhZHkgYE1BWF9QTEFZRVJTYCBwbGF5ZXJzLlxuICogLSBgc3RhcnRlZGA6IHRoZSBnYW1lIGhhcyBhbHJlYWR5IHN0YXJ0ZWQuXG4gKi9cbmV4cG9ydCB0eXBlIEpvaW5SZWZ1c2FsID0gXCJ0YWtlblwiIHwgXCJmdWxsXCIgfCBcInN0YXJ0ZWRcIlxuXG4vKipcbiAqIFNlbnQgYnkgdGhlIHNlcnZlci5cbiAqIC0gYGpvaW4tYW5zd2VyYDogdGhlIGFuc3dlciB0byB0aGUgYGpvaW5gIHF1ZXJ5LiBgbmlja25hbWVgIGlzIHRoZSBhY2NlcHRlZCBvbmVcbiAqICAgKHRyaW1tZWQgYW5kIHNob3J0ZW5lZCBieSB0aGUgc2VydmVyKS5cbiAqIC0gYHN0YXJ0YDogdGhlIGdhbWUgc3RhcnRzLlxuICovXG5leHBvcnQgdHlwZSBNZXNzYWdlVG9QbGF5ZXIgPVxuXHR8IHsgdHlwZTogXCJqb2luLWFuc3dlclwiOyBhY2NlcHRlZDogdHJ1ZTsgbmlja25hbWU6IHN0cmluZyB9XG5cdHwgeyB0eXBlOiBcImpvaW4tYW5zd2VyXCI7IGFjY2VwdGVkOiBmYWxzZTsgcmVhc29uOiBKb2luUmVmdXNhbCB9XG5cdHwgeyB0eXBlOiBcInN0YXJ0XCIgfVxuXG5leHBvcnQgZnVuY3Rpb24gaXNNZXNzYWdlVG9TZXJ2ZXIoZGF0YTogdW5rbm93bik6IGRhdGEgaXMgTWVzc2FnZVRvU2VydmVyIHtcblx0aWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm4gZmFsc2VcblxuXHRjb25zdCB7IHR5cGUsIG5pY2tuYW1lLCBxdWF0IH0gPSBkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+XG5cdGlmICh0eXBlID09PSBcImpvaW5cIikgcmV0dXJuIHR5cGVvZiBuaWNrbmFtZSA9PT0gXCJzdHJpbmdcIlxuXHRpZiAodHlwZSA9PT0gXCJvcmllbnRhdGlvblwiKSB7XG5cdFx0cmV0dXJuIChcblx0XHRcdEFycmF5LmlzQXJyYXkocXVhdCkgJiZcblx0XHRcdHF1YXQubGVuZ3RoID09PSA0ICYmXG5cdFx0XHRxdWF0LmV2ZXJ5KCh2YWx1ZSkgPT4gdHlwZW9mIHZhbHVlID09PSBcIm51bWJlclwiKVxuXHRcdClcblx0fVxuXHRyZXR1cm4gZmFsc2Vcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzTWVzc2FnZVRvUGxheWVyKGRhdGE6IHVua25vd24pOiBkYXRhIGlzIE1lc3NhZ2VUb1BsYXllciB7XG5cdGlmICghZGF0YSB8fCB0eXBlb2YgZGF0YSAhPT0gXCJvYmplY3RcIikgcmV0dXJuIGZhbHNlXG5cblx0Y29uc3QgeyB0eXBlLCBhY2NlcHRlZCwgbmlja25hbWUsIHJlYXNvbiB9ID0gZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuXHRpZiAodHlwZSA9PT0gXCJzdGFydFwiKSByZXR1cm4gdHJ1ZVxuXHRpZiAodHlwZSAhPT0gXCJqb2luLWFuc3dlclwiKSByZXR1cm4gZmFsc2VcblxuXHRpZiAoYWNjZXB0ZWQgPT09IHRydWUpIHJldHVybiB0eXBlb2Ygbmlja25hbWUgPT09IFwic3RyaW5nXCJcblx0cmV0dXJuIChcblx0XHRhY2NlcHRlZCA9PT0gZmFsc2UgJiZcblx0XHQocmVhc29uID09PSBcInRha2VuXCIgfHwgcmVhc29uID09PSBcImZ1bGxcIiB8fCByZWFzb24gPT09IFwic3RhcnRlZFwiKVxuXHQpXG59XG5cbi8qKlxuICogVVJMIG9mIHRoZSBwYWdlIGEgcGxheWVyIG9wZW5zIG9uIHRoZWlyIHBob25lIChlbmNvZGVkIGluIHRoZSBRUiBDb2RlKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1ha2VQbGF5ZXJVcmwocm9vbUlkOiBzdHJpbmcpOiBzdHJpbmcge1xuXHRjb25zdCB7IG9yaWdpbiwgcGF0aG5hbWUgfSA9IHdpbmRvdy5sb2NhdGlvblxuXHRyZXR1cm4gYCR7b3JpZ2lufSR7cGF0aG5hbWV9Iy9hcnRpY2xlcy9uZXR3b3JrL3BsYXllci8ke3Jvb21JZH1gXG59XG4iLCJpbXBvcnQge1xuXHRpc1RnZENvbUVycm9yLFxuXHR0eXBlIFRnZENhbWVyYSxcblx0VGdkQ29tQ2xpZW50LFxuXHR0eXBlIFRnZENvbUNsaWVudFN0YXR1cyxcblx0VGdkQ29tRXJyb3JDb2RlLFxuXHR0eXBlIFRnZENvbnRleHQsXG5cdFRnZENvbnRyb2xsZXJDYW1lcmFPcmJpdCxcblx0VGdkR2VvbWV0cnlCb3gsXG5cdFRnZE1hdGVyaWFsRGlmZnVzZSxcblx0VGdkUGFpbnRlckNsZWFyLFxuXHRUZ2RQYWludGVyTWVzaCxcblx0VGdkUGFpbnRlclN0YXRlLFxufSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuaW1wb3J0IHsgVmlld0J1dHRvbiwgVmlld0lucHV0VGV4dCB9IGZyb20gXCJAdG9sb2tvYmFuL3VpXCJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IHsgdXNlUm91dGVQYXJhbUFzU3RyaW5nIH0gZnJvbSBcIkAvYXBwL3JvdXRlc1wiXG5pbXBvcnQgVmlldyBmcm9tIFwiQC9jb21wb25lbnRzL2RlbW8vVGdkXCJcbmltcG9ydCB7XG5cdGlzTWVzc2FnZVRvUGxheWVyLFxuXHR0eXBlIEpvaW5SZWZ1c2FsLFxuXHR0eXBlIE1lc3NhZ2VUb1BsYXllcixcblx0dHlwZSBNZXNzYWdlVG9TZXJ2ZXIsXG59IGZyb20gXCIuLi8uLi9fcHJvdG9jb2xcIlxuaW1wb3J0IFN0eWxlcyBmcm9tIFwiLi9wYWdlLm1vZHVsZS5jc3NcIlxuXG50eXBlIENsaWVudCA9IFRnZENvbUNsaWVudDxNZXNzYWdlVG9TZXJ2ZXIsIE1lc3NhZ2VUb1BsYXllcj5cblxuaW50ZXJmYWNlIEpvaW5DYWxsYmFja3Mge1xuXHRvbkFjY2VwdGVkKG5pY2tuYW1lOiBzdHJpbmcpOiB2b2lkXG5cdG9uUmVmdXNlZCh0ZXh0OiBzdHJpbmcpOiB2b2lkXG59XG5cbmNvbnN0IE5JQ0tOQU1FX1NUT1JBR0VfS0VZID0gXCJ0Z2QtZG9jL25ldHdvcmsvbmlja25hbWVcIlxuXG4vKipcbiAqIFRoZSBwYWdlIGEgcGxheWVyIG9wZW5zIG9uIHRoZWlyIHBob25lIGJ5IHNjYW5uaW5nIHRoZSBRUiBDb2RlIG9mIHRoZSBzZXJ2ZXIuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFBhZ2UoKSB7XG5cdGNvbnN0IHJvb20gPSB1c2VSb3V0ZVBhcmFtQXNTdHJpbmcoXCJyb29tXCIpXG5cdC8vIEluY3JlbWVudGVkIHRvIHN0YXJ0IGEgbmV3IGNvbm5lY3Rpb24gYWZ0ZXIgYSBcIkRpc2Nvbm5lY3RcIi5cblx0Y29uc3QgW3Nlc3Npb24sIHNldFNlc3Npb25dID0gUmVhY3QudXNlU3RhdGUoMClcblx0Y29uc3QgW2NsaWVudCwgc2V0Q2xpZW50XSA9IFJlYWN0LnVzZVN0YXRlPENsaWVudCB8IG51bGw+KG51bGwpXG5cdGNvbnN0IFtzdGF0dXMsIHNldFN0YXR1c10gPSBSZWFjdC51c2VTdGF0ZTxUZ2RDb21DbGllbnRTdGF0dXM+KHtcblx0XHRzdGVwOiBcImpvaW5pbmdcIixcblx0fSlcblx0Y29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSBSZWFjdC51c2VTdGF0ZShcIlwiKVxuXHRjb25zdCBbbmlja25hbWUsIHNldE5pY2tuYW1lXSA9IFJlYWN0LnVzZVN0YXRlKGxvYWROaWNrbmFtZSlcblx0Y29uc3QgW2pvaW5lZCwgc2V0Sm9pbmVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHQvLyBXYWl0aW5nIGZvciB0aGUgYW5zd2VyIG9mIHRoZSBzZXJ2ZXIgdG8gb3VyIG5pY2tuYW1lLlxuXHRjb25zdCBbam9pbmluZywgc2V0Sm9pbmluZ10gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcblx0Y29uc3QgW3JlZnVzYWwsIHNldFJlZnVzYWxdID0gUmVhY3QudXNlU3RhdGUoXCJcIilcblx0Y29uc3QgW3N0YXJ0ZWQsIHNldFN0YXJ0ZWRdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXG5cdC8vIE5pY2tuYW1lIGFjY2VwdGVkIGJ5IHRoZSBzZXJ2ZXI6IHNlbnQgYWdhaW4gYXQgZWFjaCByZWNvbm5lY3Rpb24uXG5cdGNvbnN0IHJlZkpvaW5lZE5pY2tuYW1lID0gUmVhY3QudXNlUmVmPHN0cmluZyB8IG51bGw+KG51bGwpXG5cdC8vIE5pY2tuYW1lIHRvIHNlbmQgYXMgc29vbiBhcyB3ZSBhcmUgY29ubmVjdGVkLlxuXHRjb25zdCByZWZQZW5kaW5nTmlja25hbWUgPSBSZWFjdC51c2VSZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcblx0Ly8gT25seSByZWZzIGFuZCBzdGF0ZSBzZXR0ZXJzOiB0aGV5IGRvbid0IGNoYW5nZSBiZXR3ZWVuIHJlbmRlcnMuXG5cdGNvbnN0IGNhbGxiYWNrcyA9IFJlYWN0LnVzZU1lbW88Sm9pbkNhbGxiYWNrcz4oXG5cdFx0KCkgPT4gKHtcblx0XHRcdG9uQWNjZXB0ZWQ6IChuYW1lKSA9PiB7XG5cdFx0XHRcdHJlZkpvaW5lZE5pY2tuYW1lLmN1cnJlbnQgPSBuYW1lXG5cdFx0XHRcdHJlZlBlbmRpbmdOaWNrbmFtZS5jdXJyZW50ID0gbnVsbFxuXHRcdFx0XHRzZXRKb2luaW5nKGZhbHNlKVxuXHRcdFx0XHRzZXRKb2luZWQodHJ1ZSlcblx0XHRcdH0sXG5cdFx0XHRvblJlZnVzZWQ6ICh0ZXh0KSA9PiB7XG5cdFx0XHRcdHJlZkpvaW5lZE5pY2tuYW1lLmN1cnJlbnQgPSBudWxsXG5cdFx0XHRcdHJlZlBlbmRpbmdOaWNrbmFtZS5jdXJyZW50ID0gbnVsbFxuXHRcdFx0XHRzZXRKb2luaW5nKGZhbHNlKVxuXHRcdFx0XHRzZXRKb2luZWQoZmFsc2UpXG5cdFx0XHRcdHNldFJlZnVzYWwodGV4dClcblx0XHRcdH0sXG5cdFx0fSksXG5cdFx0W10sXG5cdClcblx0UmVhY3QudXNlRWZmZWN0KCgpID0+IHtcblx0XHRpZiAoIXJvb20pIHJldHVyblxuXG5cdFx0bGV0IGNsaWVudDogQ2xpZW50XG5cdFx0dHJ5IHtcblx0XHRcdC8vIFRoZSBjb25uZWN0aW9uIHN0YXJ0cyBpbiB0aGUgYmFja2dyb3VuZCwgYmVmb3JlIHRoZSBuaWNrbmFtZSBpcyBrbm93bi5cblx0XHRcdGNsaWVudCA9IG5ldyBUZ2RDb21DbGllbnQoe1xuXHRcdFx0XHRpZDogcm9vbSxcblx0XHRcdFx0bWVzc2FnZVR5cGVHdWFyZDogaXNNZXNzYWdlVG9QbGF5ZXIsXG5cdFx0XHR9KVxuXHRcdH0gY2F0Y2ggKGV4KSB7XG5cdFx0XHRzZXRFcnJvcihleCBpbnN0YW5jZW9mIEVycm9yID8gZXgubWVzc2FnZSA6IFN0cmluZyhleCkpXG5cdFx0XHRyZXR1cm5cblx0XHR9XG5cdFx0Y2xpZW50LmV2ZW50U3RhdHVzLmFkZExpc3RlbmVyKHNldFN0YXR1cylcblx0XHRjbGllbnQuZXZlbnRFcnJvci5hZGRMaXN0ZW5lcigoeyB0ZXh0IH0pID0+IHNldEVycm9yKHRleHQpKVxuXHRcdGNsaWVudC5ldmVudENvbm5lY3QuYWRkTGlzdGVuZXIoKCkgPT4ge1xuXHRcdFx0c2V0RXJyb3IoXCJcIilcblx0XHRcdGNvbnN0IG5hbWUgPSByZWZKb2luZWROaWNrbmFtZS5jdXJyZW50ID8/IHJlZlBlbmRpbmdOaWNrbmFtZS5jdXJyZW50XG5cdFx0XHRpZiAobmFtZSkgdm9pZCByZXF1ZXN0Sm9pbihjbGllbnQsIG5hbWUsIGNhbGxiYWNrcylcblx0XHR9KVxuXHRcdGNsaWVudC5ldmVudE1lc3NhZ2UuYWRkTGlzdGVuZXIoKHsgbWVzc2FnZSB9KSA9PiB7XG5cdFx0XHRpZiAobWVzc2FnZS50eXBlID09PSBcInN0YXJ0XCIpIHNldFN0YXJ0ZWQodHJ1ZSlcblx0XHR9KVxuXHRcdHNldENsaWVudChjbGllbnQpXG5cdFx0cmV0dXJuICgpID0+IGNsaWVudC5kZWxldGUoKVxuXHR9LCBbcm9vbSwgc2Vzc2lvbiwgY2FsbGJhY2tzXSlcblx0Y29uc3QgaGFuZGxlSm9pbiA9ICgpID0+IHtcblx0XHRjb25zdCBuYW1lID0gbmlja25hbWUudHJpbSgpXG5cdFx0aWYgKCFuYW1lIHx8IGpvaW5pbmcpIHJldHVyblxuXG5cdFx0c2F2ZU5pY2tuYW1lKG5hbWUpXG5cdFx0cmVmUGVuZGluZ05pY2tuYW1lLmN1cnJlbnQgPSBuYW1lXG5cdFx0c2V0UmVmdXNhbChcIlwiKVxuXHRcdHNldEpvaW5pbmcodHJ1ZSlcblx0XHQvLyBJZiB3ZSBhcmUgbm90IGNvbm5lY3RlZCB5ZXQsIGBldmVudENvbm5lY3RgIHdpbGwgc2VuZCBpdC5cblx0XHRpZiAoY2xpZW50KSB2b2lkIHJlcXVlc3RKb2luKGNsaWVudCwgbmFtZSwgY2FsbGJhY2tzKVxuXHR9XG5cdGNvbnN0IGhhbmRsZURpc2Nvbm5lY3QgPSAoKSA9PiBjbGllbnQ/LmRpc2Nvbm5lY3QoKVxuXHRjb25zdCBoYW5kbGVKb2luQWdhaW4gPSAoKSA9PiB7XG5cdFx0cmVmSm9pbmVkTmlja25hbWUuY3VycmVudCA9IG51bGxcblx0XHRyZWZQZW5kaW5nTmlja25hbWUuY3VycmVudCA9IG51bGxcblx0XHRzZXRKb2luZWQoZmFsc2UpXG5cdFx0c2V0Sm9pbmluZyhmYWxzZSlcblx0XHRzZXRSZWZ1c2FsKFwiXCIpXG5cdFx0c2V0U3RhcnRlZChmYWxzZSlcblx0XHRzZXRFcnJvcihcIlwiKVxuXHRcdHNldFN0YXR1cyh7IHN0ZXA6IFwiam9pbmluZ1wiIH0pXG5cdFx0c2V0U2Vzc2lvbihzZXNzaW9uICsgMSlcblx0fVxuXG5cdGlmICgham9pbmVkKSB7XG5cdFx0cmV0dXJuIChcblx0XHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZXMucGFnZX0+XG5cdFx0XHRcdDxmb3JtXG5cdFx0XHRcdFx0Y2xhc3NOYW1lPXtTdHlsZXMuZm9ybX1cblx0XHRcdFx0XHRvblN1Ym1pdD17KGV2ZW50KSA9PiB7XG5cdFx0XHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpXG5cdFx0XHRcdFx0XHRoYW5kbGVKb2luKClcblx0XHRcdFx0XHR9fVxuXHRcdFx0XHQ+XG5cdFx0XHRcdFx0PGgxPkpvaW4gdGhlIGdhbWU8L2gxPlxuXHRcdFx0XHRcdDxWaWV3SW5wdXRUZXh0XG5cdFx0XHRcdFx0XHRsYWJlbD1cIllvdXIgbmlja25hbWVcIlxuXHRcdFx0XHRcdFx0dmFsdWU9e25pY2tuYW1lfVxuXHRcdFx0XHRcdFx0b25DaGFuZ2U9eyh2YWx1ZSkgPT4ge1xuXHRcdFx0XHRcdFx0XHRzZXROaWNrbmFtZSh2YWx1ZSlcblx0XHRcdFx0XHRcdFx0c2V0UmVmdXNhbChcIlwiKVxuXHRcdFx0XHRcdFx0fX1cblx0XHRcdFx0XHQvPlxuXHRcdFx0XHRcdHtyZWZ1c2FsICYmIDxwIGNsYXNzTmFtZT17U3R5bGVzLmVycm9yfT57cmVmdXNhbH08L3A+fVxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uXG5cdFx0XHRcdFx0XHRlbmFibGVkPXtuaWNrbmFtZS50cmltKCkubGVuZ3RoID4gMCAmJiAham9pbmluZ31cblx0XHRcdFx0XHRcdG9uQ2xpY2s9e2hhbmRsZUpvaW59XG5cdFx0XHRcdFx0PlxuXHRcdFx0XHRcdFx0e2pvaW5pbmcgPyBcIkpvaW5pbmcuLi5cIiA6IFwiSm9pblwifVxuXHRcdFx0XHRcdDwvVmlld0J1dHRvbj5cblx0XHRcdFx0XHQ8U3RhdHVzTGluZSBzdGF0dXM9e3N0YXR1c30gZXJyb3I9e2Vycm9yfSAvPlxuXHRcdFx0XHQ8L2Zvcm0+XG5cdFx0XHQ8L2Rpdj5cblx0XHQpXG5cdH1cblxuXHRpZiAoc3RhdHVzLnN0ZXAgPT09IFwiZGlzY29ubmVjdGVkXCIpIHtcblx0XHRyZXR1cm4gKFxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5wYWdlfT5cblx0XHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5mb3JtfT5cblx0XHRcdFx0XHQ8cD57ZGVzY3JpYmVEaXNjb25uZWN0aW9uKHN0YXR1cy5yZWFzb24pfTwvcD5cblx0XHRcdFx0XHR7ZXJyb3IgJiYgPHAgY2xhc3NOYW1lPXtTdHlsZXMuZXJyb3J9PntlcnJvcn08L3A+fVxuXHRcdFx0XHRcdDxWaWV3QnV0dG9uIG9uQ2xpY2s9e2hhbmRsZUpvaW5BZ2Fpbn0+Sm9pbiBhZ2FpbjwvVmlld0J1dHRvbj5cblx0XHRcdFx0PC9kaXY+XG5cdFx0XHQ8L2Rpdj5cblx0XHQpXG5cdH1cblxuXHQvLyBUaGUgY3ViZSBpcyBzaG93biBvbmNlIGNvbm5lY3RlZCwgYW5kIHN0YXlzIGR1cmluZyB0aGUgcmVjb25uZWN0aW9uIGF0dGVtcHRzLlxuXHRjb25zdCBzaG93Q3ViZSA9XG5cdFx0Y2xpZW50ICYmIChzdGF0dXMuc3RlcCA9PT0gXCJjb25uZWN0ZWRcIiB8fCBzdGF0dXMuc3RlcCA9PT0gXCJyZWNvbm5lY3RpbmdcIilcblx0cmV0dXJuIChcblx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLnBhZ2V9PlxuXHRcdFx0e3Nob3dDdWJlID8gKFxuXHRcdFx0XHQ8PlxuXHRcdFx0XHRcdDxWaWV3IGZ1bGxzY3JlZW4gb25SZWFkeT17KGNvbnRleHQpID0+IGluaXRDdWJlKGNvbnRleHQsIGNsaWVudCl9IC8+XG5cdFx0XHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5oZWFkZXJ9PlxuXHRcdFx0XHRcdFx0PGI+e3JlZkpvaW5lZE5pY2tuYW1lLmN1cnJlbnR9PC9iPlxuXHRcdFx0XHRcdFx0PHNwYW4+XG5cdFx0XHRcdFx0XHRcdHtzdGFydGVkXG5cdFx0XHRcdFx0XHRcdFx0PyBcIk9yYml0IGFyb3VuZCB0aGUgY3ViZSB3aXRoIHlvdXIgZmluZ2VyIVwiXG5cdFx0XHRcdFx0XHRcdFx0OiBcIldhaXRpbmcgZm9yIHRoZSBnYW1lIHRvIHN0YXJ0Li4uXCJ9XG5cdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDwvPlxuXHRcdFx0KSA6IChcblx0XHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5mb3JtfT5cblx0XHRcdFx0XHQ8U3RhdHVzTGluZSBzdGF0dXM9e3N0YXR1c30gZXJyb3I9e2Vycm9yfSAvPlxuXHRcdFx0XHQ8L2Rpdj5cblx0XHRcdCl9XG5cdFx0XHR7c3RhdHVzLnN0ZXAgPT09IFwicmVjb25uZWN0aW5nXCIgJiYgKFxuXHRcdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLnJlY29ubmVjdGluZ30+XG5cdFx0XHRcdFx0PFN0YXR1c0xpbmUgc3RhdHVzPXtzdGF0dXN9IGVycm9yPXtlcnJvcn0gLz5cblx0XHRcdFx0PC9kaXY+XG5cdFx0XHQpfVxuXHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5mb290ZXJ9PlxuXHRcdFx0XHQ8Vmlld0J1dHRvbiBjb2xvcj1cImVycm9yXCIgb25DbGljaz17aGFuZGxlRGlzY29ubmVjdH0+XG5cdFx0XHRcdFx0RGlzY29ubmVjdFxuXHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHQ8L2Rpdj5cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBTdGF0dXNMaW5lKHtcblx0c3RhdHVzLFxuXHRlcnJvcixcbn06IHtcblx0c3RhdHVzOiBUZ2RDb21DbGllbnRTdGF0dXNcblx0ZXJyb3I6IHN0cmluZ1xufSkge1xuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZXMuc3RhdHVzfT5cblx0XHRcdDxkaXY+e2Rlc2NyaWJlU3RhdHVzKHN0YXR1cyl9PC9kaXY+XG5cdFx0XHR7ZXJyb3IgJiYgPGRpdiBjbGFzc05hbWU9e1N0eWxlcy5lcnJvcn0+e2Vycm9yfTwvZGl2Pn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBkZXNjcmliZVN0YXR1cyhzdGF0dXM6IFRnZENvbUNsaWVudFN0YXR1cyk6IHN0cmluZyB7XG5cdHN3aXRjaCAoc3RhdHVzLnN0ZXApIHtcblx0XHRjYXNlIFwiam9pbmluZ1wiOlxuXHRcdFx0cmV0dXJuIFwiTG9va2luZyBmb3IgdGhlIHNlcnZlci4uLlwiXG5cdFx0Y2FzZSBcIndhaXRpbmdcIjpcblx0XHRcdHJldHVybiBcIldhaXRpbmcgZm9yIHRoZSBzZXJ2ZXIuLi5cIlxuXHRcdGNhc2UgXCJuZWdvdGlhdGluZ1wiOlxuXHRcdFx0cmV0dXJuIFwiQ29ubmVjdGluZy4uLlwiXG5cdFx0Y2FzZSBcImNvbm5lY3RlZFwiOlxuXHRcdFx0cmV0dXJuIFwiQ29ubmVjdGVkLlwiXG5cdFx0Y2FzZSBcInJlY29ubmVjdGluZ1wiOlxuXHRcdFx0cmV0dXJuIGBDb25uZWN0aW9uIGxvc3QuIFJlY29ubmVjdGluZyAoYXR0ZW1wdCAke3N0YXR1cy5hdHRlbXB0fSkuLi5gXG5cdFx0Y2FzZSBcImRpc2Nvbm5lY3RlZFwiOlxuXHRcdFx0cmV0dXJuIGRlc2NyaWJlRGlzY29ubmVjdGlvbihzdGF0dXMucmVhc29uKVxuXHR9XG59XG5cbmZ1bmN0aW9uIGRlc2NyaWJlRGlzY29ubmVjdGlvbihyZWFzb246IHN0cmluZyk6IHN0cmluZyB7XG5cdHN3aXRjaCAocmVhc29uKSB7XG5cdFx0Y2FzZSBcImtpY2tlZFwiOlxuXHRcdFx0cmV0dXJuIFwiVGhlIGdhbWUgaGFzIHN0YXJ0ZWQgd2l0aG91dCB5b3UuXCJcblx0XHRjYXNlIFwibGVmdFwiOlxuXHRcdFx0cmV0dXJuIFwiWW91IGhhdmUgbGVmdCB0aGUgZ2FtZS5cIlxuXHRcdGRlZmF1bHQ6XG5cdFx0XHRyZXR1cm4gXCJUaGUgY29ubmVjdGlvbiB3aXRoIHRoZSBzZXJ2ZXIgaGFzIGJlZW4gbG9zdC5cIlxuXHR9XG59XG5cbi8vICNiZWdpbiByZXF1ZXN0Sm9pbigpXG4vKipcbiAqIEFzayB0aGUgc2VydmVyIGlmIGl0IGFjY2VwdHMgdGhpcyBuaWNrbmFtZS5cbiAqIERvZXMgbm90aGluZyBpZiB3ZSBhcmUgbm90IGNvbm5lY3RlZDogYGV2ZW50Q29ubmVjdGAgY2FsbHMgaXQgYWdhaW4uXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIHJlcXVlc3RKb2luKFxuXHRjbGllbnQ6IENsaWVudCxcblx0bmlja25hbWU6IHN0cmluZyxcblx0Y2FsbGJhY2tzOiBKb2luQ2FsbGJhY2tzLFxuKSB7XG5cdGlmIChjbGllbnQuc3RhdHVzLnN0ZXAgIT09IFwiY29ubmVjdGVkXCIpIHJldHVyblxuXG5cdGNvbnN0IGFuc3dlciA9IGF3YWl0IGNsaWVudC5xdWVyeSh7IG1lc3NhZ2U6IHsgdHlwZTogXCJqb2luXCIsIG5pY2tuYW1lIH0gfSlcblx0aWYgKGlzVGdkQ29tRXJyb3IoYW5zd2VyKSkge1xuXHRcdC8vIExvc3QgY29ubmVjdGlvbiBkdXJpbmcgdGhlIHF1ZXJ5OiB0cnkgYWdhaW4gYXQgdGhlIG5leHQgY29ubmVjdGlvbi5cblx0XHRpZiAoYW5zd2VyLmNvZGUgPT09IFRnZENvbUVycm9yQ29kZS5OT1RfQ09OTkVDVEVEKSByZXR1cm5cblxuXHRcdGNhbGxiYWNrcy5vblJlZnVzZWQoYW5zd2VyLnRleHQpXG5cdFx0cmV0dXJuXG5cdH1cblx0Y29uc3QgeyBtZXNzYWdlIH0gPSBhbnN3ZXJcblx0aWYgKG1lc3NhZ2UudHlwZSAhPT0gXCJqb2luLWFuc3dlclwiKSByZXR1cm5cblxuXHRpZiAobWVzc2FnZS5hY2NlcHRlZCkgY2FsbGJhY2tzLm9uQWNjZXB0ZWQobWVzc2FnZS5uaWNrbmFtZSlcblx0ZWxzZSBjYWxsYmFja3Mub25SZWZ1c2VkKGRlc2NyaWJlUmVmdXNhbChtZXNzYWdlLnJlYXNvbiwgbmlja25hbWUpKVxufVxuLy8gI2VuZFxuXG5mdW5jdGlvbiBkZXNjcmliZVJlZnVzYWwocmVhc29uOiBKb2luUmVmdXNhbCwgbmlja25hbWU6IHN0cmluZyk6IHN0cmluZyB7XG5cdHN3aXRjaCAocmVhc29uKSB7XG5cdFx0Y2FzZSBcInRha2VuXCI6XG5cdFx0XHRyZXR1cm4gYFwiJHtuaWNrbmFtZX1cIiBpcyBhbHJlYWR5IHVzZWQgYnkgYW5vdGhlciBwbGF5ZXIuIFBsZWFzZSBjaG9vc2UgYW5vdGhlciBuaWNrbmFtZS5gXG5cdFx0Y2FzZSBcImZ1bGxcIjpcblx0XHRcdHJldHVybiBcIlRoZSBnYW1lIGlzIGZ1bGwuXCJcblx0XHRjYXNlIFwic3RhcnRlZFwiOlxuXHRcdFx0cmV0dXJuIFwiVGhlIGdhbWUgaGFzIGFscmVhZHkgc3RhcnRlZC5cIlxuXHR9XG59XG5cbi8vICNiZWdpbiBpbml0Q3ViZSgpXG5mdW5jdGlvbiBpbml0Q3ViZShjb250ZXh0OiBUZ2RDb250ZXh0LCBjbGllbnQ6IENsaWVudCkge1xuXHRjb25zdCB7IGNhbWVyYSB9ID0gY29udGV4dFxuXHQvLyBTdGFydCB3aXRoIGEgdmlldyBmcm9tIGFib3ZlIGFuZCBmcm9tIHRoZSByaWdodC5cblx0Y2FtZXJhLnRyYW5zZm8uc2V0RXVsZXJSb3RhdGlvbigtMjAsIDMwLCAwKVxuXHRjb25zdCBjdWJlID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcblx0XHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5Qm94KCksXG5cdFx0bWF0ZXJpYWw6IG5ldyBUZ2RNYXRlcmlhbERpZmZ1c2UoeyBjb2xvcjogXCIjZjkwXCIgfSksXG5cdH0pXG5cdGNvbnRleHQuYWRkKFxuXHRcdC8vIFRoZSBzaXplIG9mIHRoZSBjYW52YXMgaXMgb25seSBrbm93biBhdCBwYWludCB0aW1lIChhbmQgY2hhbmdlcyB3aXRoIHRoZVxuXHRcdC8vIG9yaWVudGF0aW9uIG9mIHRoZSBwaG9uZSk6IGZpdCB0aGUgc3BhY2UgYXQgZXZlcnkgZnJhbWUsIHNvIHRoZSBjdWJlIGlzIG5ldmVyIGN1dC5cblx0XHQoKSA9PiBjYW1lcmEuZml0U3BhY2VBdFRhcmdldCgyLCAyKSxcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLjEsIDAuMSwgMC4xNSwgMV0sIGRlcHRoOiAxIH0pLFxuXHRcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xuXHRcdFx0ZGVwdGg6IFwibGVzc1wiLFxuXHRcdFx0Y3VsbDogXCJiYWNrXCIsXG5cdFx0XHRjaGlsZHJlbjogW2N1YmVdLFxuXHRcdH0pLFxuXHQpXG5cdC8vIFRoZSBmaW5nZXIgb3JiaXRzIHRoZSBjYW1lcmEgYXJvdW5kIHRoZSBjdWJlLlxuXHQvLyBObyB6b29tIGFuZCBubyBwYW5uaW5nOiBvbmx5IHRoZSBvcmllbnRhdGlvbiBpcyBzZW50IHRvIHRoZSBzZXJ2ZXIuXG5cdGNvbnN0IG9yYml0ZXIgPSBuZXcgVGdkQ29udHJvbGxlckNhbWVyYU9yYml0KGNvbnRleHQsIHtcblx0XHRpbmVydGlhT3JiaXQ6IDEwMDAsXG5cdFx0bWluWm9vbTogMSxcblx0XHRtYXhab29tOiAxLFxuXHRcdHNwZWVkUGFubmluZzogMCxcblx0fSlcblx0b3JiaXRlci5ldmVudENoYW5nZS5hZGRMaXN0ZW5lcigoY2FtZXJhKSA9PiBzZW5kT3JpZW50YXRpb24oY2xpZW50LCBjYW1lcmEpKVxuXHRzZW5kT3JpZW50YXRpb24oY2xpZW50LCBjYW1lcmEpXG5cdGNvbnRleHQucGFpbnQoKVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gc2VuZE9yaWVudGF0aW9uKClcbmZ1bmN0aW9uIHNlbmRPcmllbnRhdGlvbihjbGllbnQ6IENsaWVudCwgY2FtZXJhOiBUZ2RDYW1lcmEpIHtcblx0Y29uc3QgeyB4LCB5LCB6LCB3IH0gPSBjYW1lcmEudHJhbnNmby5vcmllbnRhdGlvblxuXHQvLyBTcXVhc2hlZDogb25seSB0aGUgbGFzdCBvcmllbnRhdGlvbiBtYXR0ZXJzLlxuXHR2b2lkIGNsaWVudC5zZW5kTWVzc2FnZSh7XG5cdFx0c3F1YXNoOiAxLFxuXHRcdG1lc3NhZ2U6IHsgdHlwZTogXCJvcmllbnRhdGlvblwiLCBxdWF0OiBbeCwgeSwgeiwgd10gfSxcblx0fSlcbn1cbi8vICNlbmRcblxuZnVuY3Rpb24gbG9hZE5pY2tuYW1lKCk6IHN0cmluZyB7XG5cdHJldHVybiBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShOSUNLTkFNRV9TVE9SQUdFX0tFWSkgPz8gXCJcIlxufVxuXG5mdW5jdGlvbiBzYXZlTmlja25hbWUobmlja25hbWU6IHN0cmluZykge1xuXHRnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShOSUNLTkFNRV9TVE9SQUdFX0tFWSwgbmlja25hbWUpXG59XG4iXSwibmFtZXMiOlsiTUFYX1BMQVlFUlMiLCJpc01lc3NhZ2VUb1NlcnZlciIsImRhdGEiLCJfdHlwZV9vZiIsInR5cGUiLCJuaWNrbmFtZSIsInF1YXQiLCJBcnJheSIsInZhbHVlIiwiaXNNZXNzYWdlVG9QbGF5ZXIiLCJhY2NlcHRlZCIsInJlYXNvbiIsIm1ha2VQbGF5ZXJVcmwiLCJyb29tSWQiLCJfd2luZG93X2xvY2F0aW9uIiwib3JpZ2luIiwicGF0aG5hbWUiLCJpc1RnZENvbUVycm9yIiwiVGdkQ29tQ2xpZW50IiwiVGdkQ29tRXJyb3JDb2RlIiwiVGdkQ29udHJvbGxlckNhbWVyYU9yYml0IiwiVGdkR2VvbWV0cnlCb3giLCJUZ2RNYXRlcmlhbERpZmZ1c2UiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTdGF0ZSIsIlZpZXdCdXR0b24iLCJWaWV3SW5wdXRUZXh0IiwiUmVhY3QiLCJ1c2VSb3V0ZVBhcmFtQXNTdHJpbmciLCJWaWV3IiwiU3R5bGVzIiwiTklDS05BTUVfU1RPUkFHRV9LRVkiLCJQYWdlIiwicm9vbSIsIl9SZWFjdF91c2VTdGF0ZSIsInNlc3Npb24iLCJzZXRTZXNzaW9uIiwiX1JlYWN0X3VzZVN0YXRlMSIsImNsaWVudCIsInNldENsaWVudCIsIl9SZWFjdF91c2VTdGF0ZTIiLCJzdGF0dXMiLCJzZXRTdGF0dXMiLCJfUmVhY3RfdXNlU3RhdGUzIiwiZXJyb3IiLCJzZXRFcnJvciIsIl9SZWFjdF91c2VTdGF0ZTQiLCJsb2FkTmlja25hbWUiLCJzZXROaWNrbmFtZSIsIl9SZWFjdF91c2VTdGF0ZTUiLCJqb2luZWQiLCJzZXRKb2luZWQiLCJfUmVhY3RfdXNlU3RhdGU2Iiwiam9pbmluZyIsInNldEpvaW5pbmciLCJfUmVhY3RfdXNlU3RhdGU3IiwicmVmdXNhbCIsInNldFJlZnVzYWwiLCJfUmVhY3RfdXNlU3RhdGU4Iiwic3RhcnRlZCIsInNldFN0YXJ0ZWQiLCJyZWZKb2luZWROaWNrbmFtZSIsInJlZlBlbmRpbmdOaWNrbmFtZSIsImNhbGxiYWNrcyIsIm9uQWNjZXB0ZWQiLCJuYW1lIiwib25SZWZ1c2VkIiwidGV4dCIsImV4IiwiX2luc3RhbmNlb2YiLCJFcnJvciIsIlN0cmluZyIsIl9yZWZKb2luZWROaWNrbmFtZV9jdXJyZW50IiwicmVxdWVzdEpvaW4iLCJtZXNzYWdlIiwiaGFuZGxlSm9pbiIsInNhdmVOaWNrbmFtZSIsImhhbmRsZURpc2Nvbm5lY3QiLCJoYW5kbGVKb2luQWdhaW4iLCJvblN1Ym1pdCIsImV2ZW50Iiwib25DaGFuZ2UiLCJTdGF0dXNMaW5lIiwiZGVzY3JpYmVEaXNjb25uZWN0aW9uIiwic2hvd0N1YmUiLCJvblJlYWR5IiwiY29udGV4dCIsImluaXRDdWJlIiwicGFyYW0iLCJkZXNjcmliZVN0YXR1cyIsImFuc3dlciIsImRlc2NyaWJlUmVmdXNhbCIsImNhbWVyYSIsImN1YmUiLCJvcmJpdGVyIiwic2VuZE9yaWVudGF0aW9uIiwiX2NhbWVyYV90cmFuc2ZvX29yaWVudGF0aW9uIiwieCIsInkiLCJ6IiwidyIsIl9nbG9iYWxUaGlzX2xvY2FsU3RvcmFnZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQyxzaEJBQXNoQixFOzs7Ozs7Ozs7Ozs7Ozs7QUNDdGlCOzs7Q0FHQyxHQUVNLElBQU1BLGNBQWMsRUFBQztBQStCckIsU0FBU0Msa0JBQWtCQyxJQUFhO0lBQzlDLElBQUksQ0FBQ0EsUUFBUUMsQ0FBQUEsT0FBT0QscUNBQVBDLFNBQU9ELEtBQUcsTUFBTSxVQUFVLE9BQU87SUFFOUMsSUFBUUUsT0FBeUJGLEtBQXpCRSxNQUFNQyxXQUFtQkgsS0FBbkJHLFVBQVVDLE9BQVNKLEtBQVRJO0lBQ3hCLElBQUlGLFNBQVMsUUFBUSxPQUFPLE9BQU9DLGFBQWE7SUFDaEQsSUFBSUQsU0FBUyxlQUFlO1FBQzNCLE9BQ0NHLE1BQU0sT0FBTyxDQUFDRCxTQUNkQSxLQUFLLE1BQU0sS0FBSyxLQUNoQkEsS0FBSyxLQUFLLENBQUMsU0FBQ0U7bUJBQVUsT0FBT0EsVUFBVTs7SUFFekM7SUFDQSxPQUFPO0FBQ1I7QUFFTyxTQUFTQyxrQkFBa0JQLElBQWE7SUFDOUMsSUFBSSxDQUFDQSxRQUFRQyxDQUFBQSxPQUFPRCxxQ0FBUEMsU0FBT0QsS0FBRyxNQUFNLFVBQVUsT0FBTztJQUU5QyxJQUFRRSxPQUFxQ0YsS0FBckNFLE1BQU1NLFdBQStCUixLQUEvQlEsVUFBVUwsV0FBcUJILEtBQXJCRyxVQUFVTSxTQUFXVCxLQUFYUztJQUNsQyxJQUFJUCxTQUFTLFNBQVMsT0FBTztJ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