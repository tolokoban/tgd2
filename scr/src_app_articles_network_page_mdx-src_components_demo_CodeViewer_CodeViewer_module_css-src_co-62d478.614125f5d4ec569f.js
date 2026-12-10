"use strict";
(self["webpackChunktolokoban_tgd"] = self["webpackChunktolokoban_tgd"] || []).push([["src_app_articles_network_page_mdx-src_components_demo_CodeViewer_CodeViewer_module_css-src_co-62d478"], {
21156(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"demo":"src-app-articles-network-_server-server-module_demo_yZAmz3","lobby":"src-app-articles-network-_server-server-module_lobby_UkDhJd","qrcode":"src-app-articles-network-_server-server-module_qrcode_ehe3kL","players":"src-app-articles-network-_server-server-module_players_kKhKij","code":"src-app-articles-network-_server-server-module_code_Gg3iS_","overlay":"src-app-articles-network-_server-server-module_overlay_qXvcnC","nickname":"src-app-articles-network-_server-server-module_nickname_ANQZd_","left":"src-app-articles-network-_server-server-module_left_jxdaOD","fullscreen":"src-app-articles-network-_server-server-module_fullscreen__qL0WD"});

},
82947(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (__rspack_default_export)
});
// extracted by css-extract-rspack-plugin
/* export default */ const __rspack_default_export = ({"DemoCode":"src-components-demo-DemoCode-DemoCode-module_DemoCode_D01yQt","buttons":"src-components-demo-DemoCode-DemoCode-module_buttons_VvW1U9"});

},
56735(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negX.6997b22ac1d3c989.webp";

},
12444(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negY.4360b2d7fd824d08.webp";

},
29305(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/negZ.9ede69dc0bde1bb1.webp";

},
12599(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posX.4083d9709c18bba2.webp";

},
70740(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posY.25febb9fa4b1da65.webp";

},
68081(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "img/posZ.2c62d2ea48ae91f6.webp";

},
48905(module, __unused_rspack_exports, __webpack_require__) {
module.exports = __webpack_require__.p + "bin/suzanne-glass.9ff51970b62c6c3f.glb";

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
71364(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DemoContainer)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _components_demo_DemoCode__rspack_import_1 = __webpack_require__(94290);
/* import */ var _server_demo__rspack_import_2 = __webpack_require__(81896);

/**
 * Warning! This code has been generated automatically.
 */ 

var FOCUS = {
    "Creating the server": "\t\tconst server: Server = new TgdComServer({\n\t\t\tmessageTypeGuard: isMessageToServer,\n\t\t\t// The phones join with a query: the answer tells them if their nickname is accepted.\n\t\t\tonQuery: async ({ clientId, message }) => ({\n\t\t\t\tmessage: handleQuery(game, clientId, message),\n\t\t\t}),\n\t\t})\n\t\tconst game: Game = {\n\t\t\tserver,\n\t\t\tplayers: new Map(),\n\t\t\tstarted: false,\n\t\t\trefresh: () => setPlayers(Array.from(game.players.values())),\n\t\t}\n\t\tserver.eventReady.addListener(({ id }) => setUrl(makePlayerUrl(id)))\n\t\tserver.eventMessage.addListener(({ clientId, message }) =>\n\t\t\thandleMessage(game, clientId, message),\n\t\t)\n\t\tserver.eventConnect.addListener(({ clientId }) =>\n\t\t\thandleConnect(game, clientId),\n\t\t)\n\t\tserver.eventDisconnect.addListener(({ clientId }) =>\n\t\t\thandleDisconnect(game, clientId),\n\t\t)\n\t\tserver.eventError.addListener((error) => console.warn(error.text, error))",
    "handleMessage()": "function handleMessage(game: Game, clientId: string, message: MessageToServer) {\n\tif (message.type !== \"orientation\") return\n\n\t// The painter reads it at every frame.\n\tconst player = game.players.get(clientId)\n\tif (player) player.quat = message.quat\n}",
    "handleQuery()": "/**\n * Answer the `join` query of a phone.\n * A refused phone stays connected and can try another nickname.\n */\nfunction handleQuery(\n\tgame: Game,\n\tclientId: string,\n\tmessage: MessageToServer,\n): MessageToPlayer {\n\tconst { server, players } = game\n\t// Only `join` is sent as a query.\n\tif (message.type !== \"join\") {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"started\" }\n\t}\n\n\tconst nickname = message.nickname.trim().slice(0, 16) || \"Anonymous\"\n\tif (isNicknameTaken(players, clientId, nickname)) {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"taken\" }\n\t}\n\n\tconst player = players.get(clientId)\n\tif (player) {\n\t\t// A known player coming back (after a reconnection or a reload of the phone page).\n\t\tplayer.nickname = nickname\n\t\tplayer.connected = true\n\t} else if (game.started) {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"started\" }\n\t} else if (players.size >= MAX_PLAYERS) {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"full\" }\n\t} else {\n\t\tplayers.set(clientId, {\n\t\t\tclientId,\n\t\t\tnickname,\n\t\t\tconnected: true,\n\t\t\tquat: [0, 0, 0, 1],\n\t\t})\n\t}\n\tif (game.started) {\n\t\t// It can arrive before the answer: the phone handles both orders.\n\t\tvoid server.sendMessage({ clientId, message: { type: \"start\" } })\n\t}\n\tgame.refresh()\n\treturn { type: \"join-answer\", accepted: true, nickname }\n}",
    "isNicknameTaken()": "/** Nicknames are compared without case: \"Alice\" and \"alice\" are the same player. */\nfunction isNicknameTaken(\n\tplayers: Map<string, Player>,\n\tclientId: string,\n\tnickname: string,\n): boolean {\n\tconst name = nickname.toLowerCase()\n\tfor (const player of players.values()) {\n\t\tif (player.clientId !== clientId && player.nickname.toLowerCase() === name) {\n\t\t\treturn true\n\t\t}\n\t}\n\treturn false\n}",
    "handleConnect()": "function handleConnect(game: Game, clientId: string) {\n\t// Before the nickname, a connected phone is not a player yet.\n\tconst player = game.players.get(clientId)\n\tif (!player) return\n\n\tplayer.connected = true\n\tgame.refresh()\n}",
    "handleDisconnect()": "function handleDisconnect(game: Game, clientId: string) {\n\tconst player = game.players.get(clientId)\n\tif (!player) return\n\n\tif (game.started) player.connected = false\n\telse game.players.delete(clientId)\n\tgame.refresh()\n}",
    "startGame()": "function startGame(game: Game) {\n\tconst { server, players } = game\n\tgame.started = true\n\t// Only the clients already known can (re)connect now.\n\tserver.lock()\n\t// Phones connected without a nickname will not play.\n\tfor (const clientId of server.listClients()) {\n\t\tif (!players.has(clientId)) server.disconnect(clientId)\n\t}\n\tvoid server.sendMessage({ message: { type: \"start\" } })\n\tgame.refresh()\n}",
    "initGame()": "function initGame(context: TgdContext, assets: Assets, game: Game) {\n\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 1024,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t})\n\tconst suzanne = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometryGltf({ data: assets.glb.suzanne }),\n\t\tmaterial: new TgdMaterialMirror({\n\t\t\tskybox,\n\t\t\troughness: 0.25,\n\t\t\ttint: \"#dde\",\n\t\t}),\n\t\t// The horns make the model taller: center it on the target of the camera.\n\t\ttransfo: { position: [0, -0.3, 0] },\n\t})\n\t// Painted once per player, in their part of the screen.\n\tconst scene: TgdPainter[] = [\n\t\tnew TgdPainterSkybox(context, { camera: context.camera, texture: skybox }),\n\t\tnew TgdPainterClear(context, { depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [suzanne],\n\t\t}),\n\t]\n\t// The players are fixed once the game has started.\n\tconst players = Array.from(game.players.values())\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { color: [0, 0, 0, 1], depth: 1 }),\n\t\t(time, delta) => paintPlayers(context, players, scene, time, delta),\n\t)\n\tcontext.play()\n}",
    "paintPlayers()": "function paintPlayers(\n\tcontext: TgdContext,\n\tplayers: Player[],\n\tscene: TgdPainter[],\n\ttime: number,\n\tdelta: number,\n) {\n\tplayers.forEach((player, slot) => {\n\t\tconst viewport = computeViewport(\n\t\t\tslot,\n\t\t\tplayers.length,\n\t\t\tcontext.width,\n\t\t\tcontext.height,\n\t\t)\n\t\t// Viewport, scissor and camera aspect ratio are restored afterward.\n\t\tcontext.viewportExec(() => {\n\t\t\t// Same point of view as the camera of the player's phone.\n\t\t\tcontext.camera.transfo.setOrientation(player.quat)\n\t\t\tcontext.camera.fitSpaceAtTarget(4, 4)\n\t\t\tfor (const painter of scene) painter.paint(time, delta)\n\t\t}, viewport)\n\t})\n}",
    "computeViewport()": "/**\n * 1 player: full screen.\n * 2 players: two columns (landscape) or two rows (portrait).\n * 3 or 4 players: four quadrants.\n * WebGL viewports start at the bottom left corner.\n */\nfunction computeViewport(\n\tslot: number,\n\tcount: number,\n\twidth: number,\n\theight: number,\n) {\n\tif (count === 1) return { x: 0, y: 0, width, height }\n\n\tconst w = Math.floor(width / 2)\n\tconst h = Math.floor(height / 2)\n\tif (count === 2) {\n\t\treturn width >= height\n\t\t\t? { x: slot * w, y: 0, width: w, height }\n\t\t\t: { x: 0, y: (1 - slot) * h, width, height: h }\n\t}\n\tconst col = slot % 2\n\tconst row = Math.floor(slot / 2)\n\treturn { x: col * w, y: (1 - row) * h, width: w, height: h }\n}"
};
var FULL = "import {\n\ttype ArrayNumber4,\n\tTgdComServer,\n\ttype TgdContext,\n\tTgdGeometryGltf,\n\tTgdMaterialMirror,\n\ttype TgdPainter,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterSkybox,\n\tTgdPainterState,\n\tTgdTextureCube,\n\ttgdQRCodeCreate,\n} from \"@tolokoban/tgd\"\nimport { ViewButton } from \"@tolokoban/ui\"\nimport React from \"react\"\nimport View, { type Assets } from \"@/components/demo/Tgd\"\n// Suzanne with horns. Only the geometry of this file is used.\nimport SuzanneURL from \"@/assets/mesh/suzanne-glass.glb\"\nimport NegX from \"@/assets/cubemap/1024/warehouse/negX.webp\"\nimport NegY from \"@/assets/cubemap/1024/warehouse/negY.webp\"\nimport NegZ from \"@/assets/cubemap/1024/warehouse/negZ.webp\"\nimport PosX from \"@/assets/cubemap/1024/warehouse/posX.webp\"\nimport PosY from \"@/assets/cubemap/1024/warehouse/posY.webp\"\nimport PosZ from \"@/assets/cubemap/1024/warehouse/posZ.webp\"\nimport {\n\tisMessageToServer,\n\tMAX_PLAYERS,\n\ttype MessageToPlayer,\n\ttype MessageToServer,\n\tmakePlayerUrl,\n} from \"../_protocol\"\nimport Styles from \"./server.module.css\"\n\ntype Server = TgdComServer<MessageToPlayer, MessageToServer>\n\ninterface Player {\n\tclientId: string\n\tnickname: string\n\tconnected: boolean\n\tquat: ArrayNumber4\n}\n\ninterface Game {\n\tserver: Server\n\t/** Players who have sent a nickname, in order of arrival. */\n\tplayers: Map<string, Player>\n\tstarted: boolean\n\t/** Ask React to render the players again. */\n\trefresh(): void\n}\n\nexport default function Demo() {\n\tconst refRoot = React.useRef<HTMLDivElement | null>(null)\n\tconst [game, setGame] = React.useState<Game | null>(null)\n\tconst [url, setUrl] = React.useState(\"\")\n\tconst [players, setPlayers] = React.useState<Player[]>([])\n\tconst [started, setStarted] = React.useState(false)\n\tReact.useEffect(() => {\n\t\tconst server: Server = new TgdComServer({\n\t\t\tmessageTypeGuard: isMessageToServer,\n\t\t\t// The phones join with a query: the answer tells them if their nickname is accepted.\n\t\t\tonQuery: async ({ clientId, message }) => ({\n\t\t\t\tmessage: handleQuery(game, clientId, message),\n\t\t\t}),\n\t\t})\n\t\tconst game: Game = {\n\t\t\tserver,\n\t\t\tplayers: new Map(),\n\t\t\tstarted: false,\n\t\t\trefresh: () => setPlayers(Array.from(game.players.values())),\n\t\t}\n\t\tserver.eventReady.addListener(({ id }) => setUrl(makePlayerUrl(id)))\n\t\tserver.eventMessage.addListener(({ clientId, message }) =>\n\t\t\thandleMessage(game, clientId, message),\n\t\t)\n\t\tserver.eventConnect.addListener(({ clientId }) =>\n\t\t\thandleConnect(game, clientId),\n\t\t)\n\t\tserver.eventDisconnect.addListener(({ clientId }) =>\n\t\t\thandleDisconnect(game, clientId),\n\t\t)\n\t\tserver.eventError.addListener((error) => console.warn(error.text, error))\n\t\tsetGame(game)\n\t\treturn () => server.delete()\n\t}, [])\n\tconst handleStart = () => {\n\t\tif (!game) return\n\n\t\tstartGame(game)\n\t\tsetStarted(true)\n\t}\n\tconst handleFullscreen = () => void refRoot.current?.requestFullscreen()\n\n\treturn (\n\t\t<div className={Styles.demo} ref={refRoot}>\n\t\t\t{started && game ? (\n\t\t\t\t<>\n\t\t\t\t\t<View\n\t\t\t\t\t\tfullscreen\n\t\t\t\t\t\tassets={{ glb: { suzanne: SuzanneURL } }}\n\t\t\t\t\t\tonReady={(context, assets) => initGame(context, assets, game)}\n\t\t\t\t\t/>\n\t\t\t\t\t<div className={Styles.overlay} data-count={players.length}>\n\t\t\t\t\t\t{players.map((player) => (\n\t\t\t\t\t\t\t<div key={player.clientId}>\n\t\t\t\t\t\t\t\t<span className={Styles.nickname}>{player.nickname}</span>\n\t\t\t\t\t\t\t\t{!player.connected && (\n\t\t\t\t\t\t\t\t\t<span className={Styles.left}>\n\t\t\t\t\t\t\t\t\t\t{`${player.nickname} has left`}\n\t\t\t\t\t\t\t\t\t</span>\n\t\t\t\t\t\t\t\t)}\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t))}\n\t\t\t\t\t</div>\n\t\t\t\t</>\n\t\t\t) : (\n\t\t\t\t<div className={Styles.lobby}>\n\t\t\t\t\t<div className={Styles.qrcode}>\n\t\t\t\t\t\t{url ? (\n\t\t\t\t\t\t\t<>\n\t\t\t\t\t\t\t\t<QRCode url={url} />\n\t\t\t\t\t\t\t\t<a href={url} target=\"_blank\" rel=\"noreferrer\">\n\t\t\t\t\t\t\t\t\tOpen the player page\n\t\t\t\t\t\t\t\t</a>\n\t\t\t\t\t\t\t</>\n\t\t\t\t\t\t) : (\n\t\t\t\t\t\t\t<p>Joining the signaling server...</p>\n\t\t\t\t\t\t)}\n\t\t\t\t\t</div>\n\t\t\t\t\t<div className={Styles.players}>\n\t\t\t\t\t\t<h2>\n\t\t\t\t\t\t\tPlayers ({players.length}/{MAX_PLAYERS})\n\t\t\t\t\t\t</h2>\n\t\t\t\t\t\t{players.length === 0 ? (\n\t\t\t\t\t\t\t<p>Scan the QR Code with your phone to join.</p>\n\t\t\t\t\t\t) : (\n\t\t\t\t\t\t\t<ul>\n\t\t\t\t\t\t\t\t{players.map((player) => (\n\t\t\t\t\t\t\t\t\t<li key={player.clientId}>{player.nickname}</li>\n\t\t\t\t\t\t\t\t))}\n\t\t\t\t\t\t\t</ul>\n\t\t\t\t\t\t)}\n\t\t\t\t\t\t<ViewButton enabled={players.length > 0} onClick={handleStart}>\n\t\t\t\t\t\t\tStart\n\t\t\t\t\t\t</ViewButton>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t)}\n\t\t\t<button\n\t\t\t\tclassName={Styles.fullscreen}\n\t\t\t\ttype=\"button\"\n\t\t\t\tonClick={handleFullscreen}\n\t\t\t>\n\t\t\t\tFullscreen\n\t\t\t</button>\n\t\t</div>\n\t)\n}\n\nfunction QRCode({ url }: { url: string }) {\n\tconst refContainer = React.useRef<HTMLDivElement | null>(null)\n\tReact.useEffect(() => {\n\t\trefContainer.current?.replaceChildren(\n\t\t\ttgdQRCodeCreate(url, { size: 512, margin: 2 }),\n\t\t)\n\t}, [url])\n\treturn <div className={Styles.code} ref={refContainer} />\n}\n\nfunction handleMessage(game: Game, clientId: string, message: MessageToServer) {\n\tif (message.type !== \"orientation\") return\n\n\t// The painter reads it at every frame.\n\tconst player = game.players.get(clientId)\n\tif (player) player.quat = message.quat\n}\n\n/**\n * Answer the `join` query of a phone.\n * A refused phone stays connected and can try another nickname.\n */\nfunction handleQuery(\n\tgame: Game,\n\tclientId: string,\n\tmessage: MessageToServer,\n): MessageToPlayer {\n\tconst { server, players } = game\n\t// Only `join` is sent as a query.\n\tif (message.type !== \"join\") {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"started\" }\n\t}\n\n\tconst nickname = message.nickname.trim().slice(0, 16) || \"Anonymous\"\n\tif (isNicknameTaken(players, clientId, nickname)) {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"taken\" }\n\t}\n\n\tconst player = players.get(clientId)\n\tif (player) {\n\t\t// A known player coming back (after a reconnection or a reload of the phone page).\n\t\tplayer.nickname = nickname\n\t\tplayer.connected = true\n\t} else if (game.started) {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"started\" }\n\t} else if (players.size >= MAX_PLAYERS) {\n\t\treturn { type: \"join-answer\", accepted: false, reason: \"full\" }\n\t} else {\n\t\tplayers.set(clientId, {\n\t\t\tclientId,\n\t\t\tnickname,\n\t\t\tconnected: true,\n\t\t\tquat: [0, 0, 0, 1],\n\t\t})\n\t}\n\tif (game.started) {\n\t\t// It can arrive before the answer: the phone handles both orders.\n\t\tvoid server.sendMessage({ clientId, message: { type: \"start\" } })\n\t}\n\tgame.refresh()\n\treturn { type: \"join-answer\", accepted: true, nickname }\n}\n\n/** Nicknames are compared without case: \"Alice\" and \"alice\" are the same player. */\nfunction isNicknameTaken(\n\tplayers: Map<string, Player>,\n\tclientId: string,\n\tnickname: string,\n): boolean {\n\tconst name = nickname.toLowerCase()\n\tfor (const player of players.values()) {\n\t\tif (player.clientId !== clientId && player.nickname.toLowerCase() === name) {\n\t\t\treturn true\n\t\t}\n\t}\n\treturn false\n}\n\nfunction handleConnect(game: Game, clientId: string) {\n\t// Before the nickname, a connected phone is not a player yet.\n\tconst player = game.players.get(clientId)\n\tif (!player) return\n\n\tplayer.connected = true\n\tgame.refresh()\n}\n\nfunction handleDisconnect(game: Game, clientId: string) {\n\tconst player = game.players.get(clientId)\n\tif (!player) return\n\n\tif (game.started) player.connected = false\n\telse game.players.delete(clientId)\n\tgame.refresh()\n}\n\nfunction startGame(game: Game) {\n\tconst { server, players } = game\n\tgame.started = true\n\t// Only the clients already known can (re)connect now.\n\tserver.lock()\n\t// Phones connected without a nickname will not play.\n\tfor (const clientId of server.listClients()) {\n\t\tif (!players.has(clientId)) server.disconnect(clientId)\n\t}\n\tvoid server.sendMessage({ message: { type: \"start\" } })\n\tgame.refresh()\n}\n\nfunction initGame(context: TgdContext, assets: Assets, game: Game) {\n\tconst skybox = TgdTextureCube.lazyLoad(context, {\n\t\tsize: 1024,\n\t\tposX: PosX,\n\t\tposY: PosY,\n\t\tposZ: PosZ,\n\t\tnegX: NegX,\n\t\tnegY: NegY,\n\t\tnegZ: NegZ,\n\t})\n\tconst suzanne = new TgdPainterMesh(context, {\n\t\tgeometry: new TgdGeometryGltf({ data: assets.glb.suzanne }),\n\t\tmaterial: new TgdMaterialMirror({\n\t\t\tskybox,\n\t\t\troughness: 0.25,\n\t\t\ttint: \"#dde\",\n\t\t}),\n\t\t// The horns make the model taller: center it on the target of the camera.\n\t\ttransfo: { position: [0, -0.3, 0] },\n\t})\n\t// Painted once per player, in their part of the screen.\n\tconst scene: TgdPainter[] = [\n\t\tnew TgdPainterSkybox(context, { camera: context.camera, texture: skybox }),\n\t\tnew TgdPainterClear(context, { depth: 1 }),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tcull: \"back\",\n\t\t\tchildren: [suzanne],\n\t\t}),\n\t]\n\t// The players are fixed once the game has started.\n\tconst players = Array.from(game.players.values())\n\tcontext.add(\n\t\tnew TgdPainterClear(context, { color: [0, 0, 0, 1], depth: 1 }),\n\t\t(time, delta) => paintPlayers(context, players, scene, time, delta),\n\t)\n\tcontext.play()\n}\n\nfunction paintPlayers(\n\tcontext: TgdContext,\n\tplayers: Player[],\n\tscene: TgdPainter[],\n\ttime: number,\n\tdelta: number,\n) {\n\tplayers.forEach((player, slot) => {\n\t\tconst viewport = computeViewport(\n\t\t\tslot,\n\t\t\tplayers.length,\n\t\t\tcontext.width,\n\t\t\tcontext.height,\n\t\t)\n\t\t// Viewport, scissor and camera aspect ratio are restored afterward.\n\t\tcontext.viewportExec(() => {\n\t\t\t// Same point of view as the camera of the player's phone.\n\t\t\tcontext.camera.transfo.setOrientation(player.quat)\n\t\t\tcontext.camera.fitSpaceAtTarget(4, 4)\n\t\t\tfor (const painter of scene) painter.paint(time, delta)\n\t\t}, viewport)\n\t})\n}\n\n/**\n * 1 player: full screen.\n * 2 players: two columns (landscape) or two rows (portrait).\n * 3 or 4 players: four quadrants.\n * WebGL viewports start at the bottom left corner.\n */\nfunction computeViewport(\n\tslot: number,\n\tcount: number,\n\twidth: number,\n\theight: number,\n) {\n\tif (count === 1) return { x: 0, y: 0, width, height }\n\n\tconst w = Math.floor(width / 2)\n\tconst h = Math.floor(height / 2)\n\tif (count === 2) {\n\t\treturn width >= height\n\t\t\t? { x: slot * w, y: 0, width: w, height }\n\t\t\t: { x: 0, y: (1 - slot) * h, width, height: h }\n\t}\n\tconst col = slot % 2\n\tconst row = Math.floor(slot / 2)\n\treturn { x: col * w, y: (1 - row) * h, width: w, height: h }\n}\n";
function DemoContainer() {
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "half-left",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_server_demo__rspack_import_2["default"], {}, void 0, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/index.tsx",
                    lineNumber: 12,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/index.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_DemoCode__rspack_import_1["default"], {
                focus: FOCUS,
                full: FULL
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/index.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}


},
81896(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Demo)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _tolokoban_tgd__rspack_import_1 = __webpack_require__(47578);
/* import */ var _tolokoban_ui__rspack_import_2 = __webpack_require__(62430);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);
/* import */ var react__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_3);
/* import */ var _components_demo_Tgd__rspack_import_4 = __webpack_require__(43475);
/* import */ var _assets_mesh_suzanne_glass_glb__rspack_import_5 = __webpack_require__(48905);
/* import */ var _assets_cubemap_1024_warehouse_negX_webp__rspack_import_6 = __webpack_require__(56735);
/* import */ var _assets_cubemap_1024_warehouse_negY_webp__rspack_import_7 = __webpack_require__(12444);
/* import */ var _assets_cubemap_1024_warehouse_negZ_webp__rspack_import_8 = __webpack_require__(29305);
/* import */ var _assets_cubemap_1024_warehouse_posX_webp__rspack_import_9 = __webpack_require__(12599);
/* import */ var _assets_cubemap_1024_warehouse_posY_webp__rspack_import_10 = __webpack_require__(70740);
/* import */ var _assets_cubemap_1024_warehouse_posZ_webp__rspack_import_11 = __webpack_require__(68081);
/* import */ var _protocol__rspack_import_12 = __webpack_require__(69851);
/* import */ var _server_module_css__rspack_import_13 = __webpack_require__(21156);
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





// Suzanne with horns. Only the geometry of this file is used.









function Demo() {
    var _this = this;
    var refRoot = react__rspack_import_3_default().useRef(null);
    var _React_useState = _sliced_to_array(react__rspack_import_3_default().useState(null), 2), game = _React_useState[0], setGame = _React_useState[1];
    var _React_useState1 = _sliced_to_array(react__rspack_import_3_default().useState(""), 2), url = _React_useState1[0], setUrl = _React_useState1[1];
    var _React_useState2 = _sliced_to_array(react__rspack_import_3_default().useState([]), 2), players = _React_useState2[0], setPlayers = _React_useState2[1];
    var _React_useState3 = _sliced_to_array(react__rspack_import_3_default().useState(false), 2), started = _React_useState3[0], setStarted = _React_useState3[1];
    react__rspack_import_3_default().useEffect(function() {
        // #begin Creating the server
        var server = new _tolokoban_tgd__rspack_import_1.TgdComServer({
            messageTypeGuard: _protocol__rspack_import_12.isMessageToServer,
            // The phones join with a query: the answer tells them if their nickname is accepted.
            onQuery: function onQuery(param) {
                var clientId = param.clientId, message = param.message;
                return _async_to_generator(function() {
                    return _ts_generator(this, function(_state) {
                        return [
                            2,
                            {
                                message: handleQuery(game, clientId, message)
                            }
                        ];
                    });
                })();
            }
        });
        var game = {
            server: server,
            players: new Map(),
            started: false,
            refresh: function refresh() {
                return setPlayers(Array.from(game.players.values()));
            }
        };
        server.eventReady.addListener(function(param) {
            var id = param.id;
            return setUrl((0,_protocol__rspack_import_12.makePlayerUrl)(id));
        });
        server.eventMessage.addListener(function(param) {
            var clientId = param.clientId, message = param.message;
            return handleMessage(game, clientId, message);
        });
        server.eventConnect.addListener(function(param) {
            var clientId = param.clientId;
            return handleConnect(game, clientId);
        });
        server.eventDisconnect.addListener(function(param) {
            var clientId = param.clientId;
            return handleDisconnect(game, clientId);
        });
        server.eventError.addListener(function(error) {
            return console.warn(error.text, error);
        });
        // #end
        setGame(game);
        return function() {
            return server.delete();
        };
    }, []);
    var handleStart = function handleStart() {
        if (!game) return;
        startGame(game);
        setStarted(true);
    };
    var handleFullscreen = function handleFullscreen() {
        var _refRoot_current;
        return void ((_refRoot_current = refRoot.current) === null || _refRoot_current === void 0 ? void 0 : _refRoot_current.requestFullscreen());
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _server_module_css__rspack_import_13["default"].demo,
        ref: refRoot,
        children: [
            started && game ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_demo_Tgd__rspack_import_4["default"], {
                        fullscreen: true,
                        assets: {
                            glb: {
                                suzanne: _assets_mesh_suzanne_glass_glb__rspack_import_5
                            }
                        },
                        onReady: function onReady(context, assets) {
                            return initGame(context, assets, game);
                        }
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                        lineNumber: 101,
                        columnNumber: 6
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: _server_module_css__rspack_import_13["default"].overlay,
                        "data-count": players.length,
                        children: players.map(function(player) {
                            return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: _server_module_css__rspack_import_13["default"].nickname,
                                        children: player.nickname
                                    }, void 0, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                        lineNumber: 109,
                                        columnNumber: 9
                                    }, _this),
                                    !player.connected && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: _server_module_css__rspack_import_13["default"].left,
                                        children: "".concat(player.nickname, " has left")
                                    }, void 0, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                        lineNumber: 111,
                                        columnNumber: 10
                                    }, _this)
                                ]
                            }, player.clientId, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                lineNumber: 108,
                                columnNumber: 8
                            }, _this);
                        })
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                        lineNumber: 106,
                        columnNumber: 6
                    }, this)
                ]
            }, void 0, true) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: _server_module_css__rspack_import_13["default"].lobby,
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: _server_module_css__rspack_import_13["default"].qrcode,
                        children: url ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(QRCode, {
                                    url: url
                                }, void 0, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                    lineNumber: 124,
                                    columnNumber: 9
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                                    href: url,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    children: "Open the player page"
                                }, void 0, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                    lineNumber: 125,
                                    columnNumber: 9
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                            children: "Joining the signaling server..."
                        }, void 0, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                            lineNumber: 130,
                            columnNumber: 8
                        }, this)
                    }, void 0, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                        lineNumber: 121,
                        columnNumber: 6
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: _server_module_css__rspack_import_13["default"].players,
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h2", {
                                children: [
                                    "Players (",
                                    players.length,
                                    "/",
                                    _protocol__rspack_import_12.MAX_PLAYERS,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                lineNumber: 134,
                                columnNumber: 7
                            }, this),
                            players.length === 0 ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                children: "Scan the QR Code with your phone to join."
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                lineNumber: 138,
                                columnNumber: 8
                            }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("ul", {
                                children: players.map(function(player) {
                                    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("li", {
                                        children: player.nickname
                                    }, player.clientId, false, {
                                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                        lineNumber: 142,
                                        columnNumber: 10
                                    }, _this);
                                })
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                lineNumber: 140,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_tolokoban_ui__rspack_import_2.ViewButton, {
                                enabled: players.length > 0,
                                onClick: handleStart,
                                children: "Start"
                            }, void 0, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                                lineNumber: 146,
                                columnNumber: 7
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                        lineNumber: 133,
                        columnNumber: 6
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                lineNumber: 120,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                className: _server_module_css__rspack_import_13["default"].fullscreen,
                type: "button",
                onClick: handleFullscreen,
                children: "Fullscreen"
            }, void 0, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
                lineNumber: 152,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
        lineNumber: 98,
        columnNumber: 3
    }, this);
}
function QRCode(param) {
    var url = param.url;
    var refContainer = react__rspack_import_3_default().useRef(null);
    react__rspack_import_3_default().useEffect(function() {
        var _refContainer_current;
        (_refContainer_current = refContainer.current) === null || _refContainer_current === void 0 ? void 0 : _refContainer_current.replaceChildren((0,_tolokoban_tgd__rspack_import_1.tgdQRCodeCreate)(url, {
            size: 512,
            margin: 2
        }));
    }, [
        url
    ]);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: _server_module_css__rspack_import_13["default"].code,
        ref: refContainer
    }, void 0, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/_server/server.demo.tsx",
        lineNumber: 170,
        columnNumber: 9
    }, this);
}
// #begin handleMessage()
function handleMessage(game, clientId, message) {
    if (message.type !== "orientation") return;
    // The painter reads it at every frame.
    var player = game.players.get(clientId);
    if (player) player.quat = message.quat;
}
// #end
// #begin handleQuery()
/**
 * Answer the `join` query of a phone.
 * A refused phone stays connected and can try another nickname.
 */ function handleQuery(game, clientId, message) {
    var server = game.server, players = game.players;
    // Only `join` is sent as a query.
    if (message.type !== "join") {
        return {
            type: "join-answer",
            accepted: false,
            reason: "started"
        };
    }
    var nickname = message.nickname.trim().slice(0, 16) || "Anonymous";
    if (isNicknameTaken(players, clientId, nickname)) {
        return {
            type: "join-answer",
            accepted: false,
            reason: "taken"
        };
    }
    var player = players.get(clientId);
    if (player) {
        // A known player coming back (after a reconnection or a reload of the phone page).
        player.nickname = nickname;
        player.connected = true;
    } else if (game.started) {
        return {
            type: "join-answer",
            accepted: false,
            reason: "started"
        };
    } else if (players.size >= _protocol__rspack_import_12.MAX_PLAYERS) {
        return {
            type: "join-answer",
            accepted: false,
            reason: "full"
        };
    } else {
        players.set(clientId, {
            clientId: clientId,
            nickname: nickname,
            connected: true,
            quat: [
                0,
                0,
                0,
                1
            ]
        });
    }
    if (game.started) {
        // It can arrive before the answer: the phone handles both orders.
        void server.sendMessage({
            clientId: clientId,
            message: {
                type: "start"
            }
        });
    }
    game.refresh();
    return {
        type: "join-answer",
        accepted: true,
        nickname: nickname
    };
}
// #end
// #begin isNicknameTaken()
/** Nicknames are compared without case: "Alice" and "alice" are the same player. */ function isNicknameTaken(players, clientId, nickname) {
    var name = nickname.toLowerCase();
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = players.values()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var player = _step.value;
            if (player.clientId !== clientId && player.nickname.toLowerCase() === name) {
                return true;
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
    return false;
}
// #end
// #begin handleConnect()
function handleConnect(game, clientId) {
    // Before the nickname, a connected phone is not a player yet.
    var player = game.players.get(clientId);
    if (!player) return;
    player.connected = true;
    game.refresh();
}
// #end
// #begin handleDisconnect()
function handleDisconnect(game, clientId) {
    var player = game.players.get(clientId);
    if (!player) return;
    if (game.started) player.connected = false;
    else game.players.delete(clientId);
    game.refresh();
}
// #end
// #begin startGame()
function startGame(game) {
    var server = game.server, players = game.players;
    game.started = true;
    // Only the clients already known can (re)connect now.
    server.lock();
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        // Phones connected without a nickname will not play.
        for(var _iterator = server.listClients()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var clientId = _step.value;
            if (!players.has(clientId)) server.disconnect(clientId);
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
    void server.sendMessage({
        message: {
            type: "start"
        }
    });
    game.refresh();
}
// #end
// #begin initGame()
function initGame(context, assets, game) {
    var skybox = _tolokoban_tgd__rspack_import_1.TgdTextureCube.lazyLoad(context, {
        size: 1024,
        posX: _assets_cubemap_1024_warehouse_posX_webp__rspack_import_9,
        posY: _assets_cubemap_1024_warehouse_posY_webp__rspack_import_10,
        posZ: _assets_cubemap_1024_warehouse_posZ_webp__rspack_import_11,
        negX: _assets_cubemap_1024_warehouse_negX_webp__rspack_import_6,
        negY: _assets_cubemap_1024_warehouse_negY_webp__rspack_import_7,
        negZ: _assets_cubemap_1024_warehouse_negZ_webp__rspack_import_8
    });
    var suzanne = new _tolokoban_tgd__rspack_import_1.TgdPainterMesh(context, {
        geometry: new _tolokoban_tgd__rspack_import_1.TgdGeometryGltf({
            data: assets.glb.suzanne
        }),
        material: new _tolokoban_tgd__rspack_import_1.TgdMaterialMirror({
            skybox: skybox,
            roughness: 0.25,
            tint: "#dde"
        }),
        // The horns make the model taller: center it on the target of the camera.
        transfo: {
            position: [
                0,
                -0.3,
                0
            ]
        }
    });
    // Painted once per player, in their part of the screen.
    var scene = [
        new _tolokoban_tgd__rspack_import_1.TgdPainterSkybox(context, {
            camera: context.camera,
            texture: skybox
        }),
        new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
            depth: 1
        }),
        new _tolokoban_tgd__rspack_import_1.TgdPainterState(context, {
            depth: "less",
            cull: "back",
            children: [
                suzanne
            ]
        })
    ];
    // The players are fixed once the game has started.
    var players = Array.from(game.players.values());
    context.add(new _tolokoban_tgd__rspack_import_1.TgdPainterClear(context, {
        color: [
            0,
            0,
            0,
            1
        ],
        depth: 1
    }), function(time, delta) {
        return paintPlayers(context, players, scene, time, delta);
    });
    context.play();
}
// #end
// #begin paintPlayers()
function paintPlayers(context, players, scene, time, delta) {
    players.forEach(function(player, slot) {
        var viewport = computeViewport(slot, players.length, context.width, context.height);
        // Viewport, scissor and camera aspect ratio are restored afterward.
        context.viewportExec(function() {
            // Same point of view as the camera of the player's phone.
            context.camera.transfo.setOrientation(player.quat);
            context.camera.fitSpaceAtTarget(4, 4);
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = scene[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var painter = _step.value;
                    painter.paint(time, delta);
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
        }, viewport);
    });
}
// #end
// #begin computeViewport()
/**
 * 1 player: full screen.
 * 2 players: two columns (landscape) or two rows (portrait).
 * 3 or 4 players: four quadrants.
 * WebGL viewports start at the bottom left corner.
 */ function computeViewport(slot, count, width, height) {
    if (count === 1) return {
        x: 0,
        y: 0,
        width: width,
        height: height
    };
    var w = Math.floor(width / 2);
    var h = Math.floor(height / 2);
    if (count === 2) {
        return width >= height ? {
            x: slot * w,
            y: 0,
            width: w,
            height: height
        } : {
            x: 0,
            y: (1 - slot) * h,
            width: width,
            height: h
        };
    }
    var col = slot % 2;
    var row = Math.floor(slot / 2);
    return {
        x: col * w,
        y: (1 - row) * h,
        width: w,
        height: h
    };
} // #end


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
26113(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (MDXContent)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__(85446);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);
/* import */ var _server__rspack_import_1 = __webpack_require__(71364);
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
        p: "p",
        pre: "pre",
        span: "span",
        strong: "strong",
        ul: "ul"
    }, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components);
    return (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: [
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h1, {
                children: "Network"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 3,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_server__rspack_import_1["default"], {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Scan the QR Code with your phone (up to 4 players), choose a nickname, then click ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.strong, {
                        children: "Start"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 7,
                        columnNumber: 83
                    }, this),
                    ".\nEach player orbits the camera around a cube with their finger, and this page shows Suzanne from\nthe same point of view, each player in their own part of the screen. To try it with a single computer, open the player page in private windows or other\nbrowsers: all the tabs of the same browser share the same client id."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 7,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdComServer.html",
                        children: "TgdComServer"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 12,
                        columnNumber: 1
                    }, this),
                    " and ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                        href: "docs/classes/TgdComClient.html",
                        children: "TgdComClient"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 12,
                        columnNumber: 52
                    }, this),
                    "\nconnect the browsers with WebRTC. They only need a signaling server to find each other\n(",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "https://signal.tolokoban.org"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 14,
                        columnNumber: 2
                    }, this),
                    " by default). After that, the messages go directly from one\nbrowser to the other."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Server"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 17,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " server = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdComServer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "<",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "MessageToPlayer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "MessageToServer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ">({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "messageTypeGuard"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": isMessageToServer,\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "onQuery"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "async"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ({ clientId, message }) => ({ ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "message"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "answerJoin"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(clientId, message) }),\n})\nserver.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventReady"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "{ id }"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "showQRCode"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: [
                                "`",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-subst",
                                    children: "${baseUrl}"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                "#/player/",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-subst",
                                    children: "${id}"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                "`"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "))\nserver.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventConnect"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "{ clientId }"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "console"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "log"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"Hello\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ", clientId))\nserver.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventDisconnect"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "{ clientId, reason }"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-variable language_",
                            children: "console"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "log"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"Bye\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ", clientId, reason))\nserver.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventMessage"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "{ clientId, message }"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "handleMessage"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(clientId, message))\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                    lineNumber: 19,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 19,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.ul, {
                children: [
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            "The room id (",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "server.id"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                                lineNumber: 30,
                                columnNumber: 16
                            }, this),
                            ") is stored in the session storage: a reloaded server page gets its\nclients back."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 30,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "server.lock()"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                                lineNumber: 32,
                                columnNumber: 3
                            }, this),
                            " refuses any new client. The ones already known can still reconnect."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 32,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "server.disconnect(clientId)"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                                lineNumber: 33,
                                columnNumber: 3
                            }, this),
                            " kicks a client out. Here, the phones that have not joined when\nthe game starts."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 33,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.li, {
                        children: [
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "server.sendMessage({ message })"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                                lineNumber: 35,
                                columnNumber: 3
                            }, this),
                            " is a broadcast. Add a ",
                            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                                children: "clientId"
                            }, undefined, false, {
                                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                                lineNumber: 35,
                                columnNumber: 59
                            }, this),
                            " to talk to one client only."
                        ]
                    }, undefined, true, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 35,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 30,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Client"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 37,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " client = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "new"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "TgdComClient"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "<",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "MessageToServer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "MessageToPlayer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ">({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "id"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": roomIdFromTheUrl,\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "messageTypeGuard"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": isMessageToPlayer,\n})\nclient.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventStatus"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: [
                                "(",
                                (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                                    className: "hljs-params",
                                    children: "status"
                                }, undefined, false, {
                                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                                }, this),
                                ") =>"
                            ]
                        }, undefined, true, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "showStatus"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(status.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "step"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "))\nclient.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "eventConnect"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "addListener"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-function",
                            children: "() =>"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "join"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(nickname))\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                    lineNumber: 39,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 39,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The connection starts right after the constructor. If it fails (phone asleep, lost network...),\nthe client reconnects automatically and keeps its ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "clientId"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 49,
                        columnNumber: 51
                    }, this),
                    ". That's why the nickname is sent at\neach connection: messages are only reliable within one connection."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 48,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Queries"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 52,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: "A query is a message that waits for an answer. The phone joins with a query, and the server\nrefuses a nickname already used by another player, or a player that comes too late:"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 54,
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
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " answer = ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "await"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " client.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "query"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "({ ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "message"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"join\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ", nickname } })\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "if"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " (",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "isTgdComError"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(answer)) ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "showError"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(answer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "text"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ") ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-comment",
                            children: "// Timeout, not connected..."
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "else"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "if"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " (answer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "message"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "accepted"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ") ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "showCube"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "()\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "else"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "askForAnotherNickname"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "(answer.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "message"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ".",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-property",
                            children: "reason"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ")\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                    lineNumber: 57,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 57,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "The answer is given by the ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "onQuery"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 64,
                        columnNumber: 28
                    }, this),
                    " option of the server. A refused phone stays connected,\nso the player can try another nickname right away."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 64,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Squashed messages"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 67,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        "client.",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title function_",
                            children: "sendMessage"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "({\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "squash"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-number",
                            children: "1"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ",\n    ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "message"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"orientation\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ", ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "quat"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": [x, y, z, w] },\n})\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                    lineNumber: 69,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 69,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "With ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "squash"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 76,
                        columnNumber: 6
                    }, this),
                    ", a message is not reliable: if the previous message of the same queue has not been\nacknowledged yet, the new one replaces the one waiting to be sent. This is what you want for a\nposition or an orientation: only the last value matters."
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 76,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.h2, {
                children: "Messages"
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 80,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: [
                    "Every received message goes through ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "messageTypeGuard"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 82,
                        columnNumber: 37
                    }, this),
                    ", so describe the messages with ",
                    (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                        children: "type"
                    }, undefined, false, {
                        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                        lineNumber: 82,
                        columnNumber: 87
                    }, this),
                    "\naliases (not interfaces) and write a guard for each direction:"
                ]
            }, undefined, true, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 82,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.pre, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.code, {
                    className: "hljs language-ts",
                    children: [
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "MessageToServer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " =\n    | { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"join\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "; ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "nickname"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "string"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " }\n    | { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"orientation\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "; ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "quat"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "ArrayNumber4"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " }\n\n",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-keyword",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-title class_",
                            children: "MessageToPlayer"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " =\n    | { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"join-answer\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "; ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "accepted"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-literal",
                            children: "true"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "; ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "nickname"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-built_in",
                            children: "string"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " }\n    | { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"join-answer\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "; ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "accepted"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-literal",
                            children: "false"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        "; ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "reason"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"taken\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " | ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"full\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " | ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"started\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " }\n    | { ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-attr",
                            children: "type"
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        ": ",
                        (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.span, {
                            className: "hljs-string",
                            children: "\"start\""
                        }, undefined, false, {
                            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
                        }, this),
                        " }\n"
                    ]
                }, undefined, true, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                    lineNumber: 85,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 85,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.hr, {}, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 96,
                columnNumber: 1
            }, this),
            "\n",
            (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.p, {
                children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components.a, {
                    href: "#/",
                    children: "Back"
                }, undefined, false, {
                    fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                    lineNumber: 98,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
                lineNumber: 98,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent() {
    var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var _$_object_spread = _object_spread({}, (0,_mdx_js_react__rspack_import_2.useMDXComponents)(), props.components), MDXLayout = _$_object_spread.wrapper;
    return MDXLayout ? (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(MDXLayout, _object_spread_props(_object_spread({}, props), {
        children: (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_createMdxContent, _object_spread({}, props), undefined, false, {
            fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
        }, this)
    }), undefined, false, {
        fileName: "/home/tolokoban/Code/github/game/tgd2/doc/src/app/articles/network/page.mdx"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyL3NyY19hcHBfYXJ0aWNsZXNfbmV0d29ya19wYWdlX21keC1zcmNfY29tcG9uZW50c19kZW1vX0NvZGVWaWV3ZXJfQ29kZVZpZXdlcl9tb2R1bGVfY3NzLXNyY19jby02MmQ0NzguNjE0MTI1ZjVkNGVjNTY5Zi5qcyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvYXBwL2FydGljbGVzL25ldHdvcmsvX3NlcnZlci9zZXJ2ZXIubW9kdWxlLmNzcz9jYmE0Iiwid2VicGFjazovL3RvbG9rb2Jhbi50Z2QvLi9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLm1vZHVsZS5jc3M/Y2U0MiIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9hcHAvYXJ0aWNsZXMvbmV0d29yay9fcHJvdG9jb2wvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL25ldHdvcmsvX3NlcnZlci9pbmRleC50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL25ldHdvcmsvX3NlcnZlci9zZXJ2ZXIuZGVtby50c3giLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvY29tcG9uZW50cy9kZW1vL0RlbW9Db2RlL0RlbW9Db2RlLnRzeCIsIi9ob21lL3RvbG9rb2Jhbi9Db2RlL2dpdGh1Yi9nYW1lL3RnZDIvZG9jL3NyYy9jb21wb25lbnRzL2RlbW8vRGVtb0NvZGUvaW5kZXgudHMiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9zcmMvYXBwL2FydGljbGVzL25ldHdvcmsvcGFnZS5tZHgiLCIvaG9tZS90b2xva29iYW4vQ29kZS9naXRodWIvZ2FtZS90Z2QyL2RvYy9ub2RlX21vZHVsZXMvQG1keC1qcy9yZWFjdC9saWIvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IGNzcy1leHRyYWN0LXJzcGFjay1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImRlbW9cIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1fc2VydmVyLXNlcnZlci1tb2R1bGVfZGVtb195WkFtejNcIixcImxvYmJ5XCI6XCJzcmMtYXBwLWFydGljbGVzLW5ldHdvcmstX3NlcnZlci1zZXJ2ZXItbW9kdWxlX2xvYmJ5X1VrRGhKZFwiLFwicXJjb2RlXCI6XCJzcmMtYXBwLWFydGljbGVzLW5ldHdvcmstX3NlcnZlci1zZXJ2ZXItbW9kdWxlX3FyY29kZV9laGUza0xcIixcInBsYXllcnNcIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1fc2VydmVyLXNlcnZlci1tb2R1bGVfcGxheWVyc19rS2hLaWpcIixcImNvZGVcIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1fc2VydmVyLXNlcnZlci1tb2R1bGVfY29kZV9HZzNpU19cIixcIm92ZXJsYXlcIjpcInNyYy1hcHAtYXJ0aWNsZXMtbmV0d29yay1fc2VydmVyLXNlcnZlci1tb2R1bGVfb3ZlcmxheV9xWHZjbkNcIixcIm5pY2tuYW1lXCI6XCJzcmMtYXBwLWFydGljbGVzLW5ldHdvcmstX3NlcnZlci1zZXJ2ZXItbW9kdWxlX25pY2tuYW1lX0FOUVpkX1wiLFwibGVmdFwiOlwic3JjLWFwcC1hcnRpY2xlcy1uZXR3b3JrLV9zZXJ2ZXItc2VydmVyLW1vZHVsZV9sZWZ0X2p4ZGFPRFwiLFwiZnVsbHNjcmVlblwiOlwic3JjLWFwcC1hcnRpY2xlcy1uZXR3b3JrLV9zZXJ2ZXItc2VydmVyLW1vZHVsZV9mdWxsc2NyZWVuX19xTDBXRFwifTsiLCIvLyBleHRyYWN0ZWQgYnkgY3NzLWV4dHJhY3QtcnNwYWNrLXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiRGVtb0NvZGVcIjpcInNyYy1jb21wb25lbnRzLWRlbW8tRGVtb0NvZGUtRGVtb0NvZGUtbW9kdWxlX0RlbW9Db2RlX0QwMXlRdFwiLFwiYnV0dG9uc1wiOlwic3JjLWNvbXBvbmVudHMtZGVtby1EZW1vQ29kZS1EZW1vQ29kZS1tb2R1bGVfYnV0dG9uc19WdlcxVTlcIn07IiwiaW1wb3J0IHR5cGUgeyBBcnJheU51bWJlcjQgfSBmcm9tIFwiQHRvbG9rb2Jhbi90Z2RcIlxuXG4vKipcbiAqIE1lc3NhZ2VzIHNoYXJlZCBieSB0aGUgc2VydmVyIGRlbW8gYW5kIHRoZSBwbGF5ZXIgcGFnZS5cbiAqIFVzZSBgdHlwZWAgYWxpYXNlcywgbm90IGludGVyZmFjZXM6IHRoZXkgbXVzdCBiZSBhc3NpZ25hYmxlIHRvIGBUZ2RKc29uVmFsdWVgLlxuICovXG5cbmV4cG9ydCBjb25zdCBNQVhfUExBWUVSUyA9IDRcblxuLyoqXG4gKiBTZW50IGJ5IHRoZSBwaG9uZXMuXG4gKiAtIGBqb2luYDogYSAqKnF1ZXJ5KiosIHNlbnQgYXQgZWFjaCAocmUpY29ubmVjdGlvbiBvbmNlIHRoZSBwbGF5ZXIgaGFzIGNob3NlbiBhIG5pY2tuYW1lLlxuICogICBUaGUgc2VydmVyIGFuc3dlcnMgd2l0aCBhIGBqb2luLWFuc3dlcmAuXG4gKiAtIGBvcmllbnRhdGlvbmA6IHRoZSBxdWF0ZXJuaW9uIG9mIHRoZSBjYW1lcmEgb2YgdGhlIHBob25lLCBzZW50IHdpdGggYHNxdWFzaDogMWAuXG4gKi9cbmV4cG9ydCB0eXBlIE1lc3NhZ2VUb1NlcnZlciA9XG5cdHwgeyB0eXBlOiBcImpvaW5cIjsgbmlja25hbWU6IHN0cmluZyB9XG5cdHwgeyB0eXBlOiBcIm9yaWVudGF0aW9uXCI7IHF1YXQ6IEFycmF5TnVtYmVyNCB9XG5cbi8qKlxuICogV2h5IHRoZSBzZXJ2ZXIgcmVmdXNlcyBhIHBsYXllci5cbiAqIC0gYHRha2VuYDogYW5vdGhlciBwbGF5ZXIgYWxyZWFkeSB1c2VzIHRoaXMgbmlja25hbWUuXG4gKiAtIGBmdWxsYDogdGhlcmUgYXJlIGFscmVhZHkgYE1BWF9QTEFZRVJTYCBwbGF5ZXJzLlxuICogLSBgc3RhcnRlZGA6IHRoZSBnYW1lIGhhcyBhbHJlYWR5IHN0YXJ0ZWQuXG4gKi9cbmV4cG9ydCB0eXBlIEpvaW5SZWZ1c2FsID0gXCJ0YWtlblwiIHwgXCJmdWxsXCIgfCBcInN0YXJ0ZWRcIlxuXG4vKipcbiAqIFNlbnQgYnkgdGhlIHNlcnZlci5cbiAqIC0gYGpvaW4tYW5zd2VyYDogdGhlIGFuc3dlciB0byB0aGUgYGpvaW5gIHF1ZXJ5LiBgbmlja25hbWVgIGlzIHRoZSBhY2NlcHRlZCBvbmVcbiAqICAgKHRyaW1tZWQgYW5kIHNob3J0ZW5lZCBieSB0aGUgc2VydmVyKS5cbiAqIC0gYHN0YXJ0YDogdGhlIGdhbWUgc3RhcnRzLlxuICovXG5leHBvcnQgdHlwZSBNZXNzYWdlVG9QbGF5ZXIgPVxuXHR8IHsgdHlwZTogXCJqb2luLWFuc3dlclwiOyBhY2NlcHRlZDogdHJ1ZTsgbmlja25hbWU6IHN0cmluZyB9XG5cdHwgeyB0eXBlOiBcImpvaW4tYW5zd2VyXCI7IGFjY2VwdGVkOiBmYWxzZTsgcmVhc29uOiBKb2luUmVmdXNhbCB9XG5cdHwgeyB0eXBlOiBcInN0YXJ0XCIgfVxuXG5leHBvcnQgZnVuY3Rpb24gaXNNZXNzYWdlVG9TZXJ2ZXIoZGF0YTogdW5rbm93bik6IGRhdGEgaXMgTWVzc2FnZVRvU2VydmVyIHtcblx0aWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm4gZmFsc2VcblxuXHRjb25zdCB7IHR5cGUsIG5pY2tuYW1lLCBxdWF0IH0gPSBkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+XG5cdGlmICh0eXBlID09PSBcImpvaW5cIikgcmV0dXJuIHR5cGVvZiBuaWNrbmFtZSA9PT0gXCJzdHJpbmdcIlxuXHRpZiAodHlwZSA9PT0gXCJvcmllbnRhdGlvblwiKSB7XG5cdFx0cmV0dXJuIChcblx0XHRcdEFycmF5LmlzQXJyYXkocXVhdCkgJiZcblx0XHRcdHF1YXQubGVuZ3RoID09PSA0ICYmXG5cdFx0XHRxdWF0LmV2ZXJ5KCh2YWx1ZSkgPT4gdHlwZW9mIHZhbHVlID09PSBcIm51bWJlclwiKVxuXHRcdClcblx0fVxuXHRyZXR1cm4gZmFsc2Vcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzTWVzc2FnZVRvUGxheWVyKGRhdGE6IHVua25vd24pOiBkYXRhIGlzIE1lc3NhZ2VUb1BsYXllciB7XG5cdGlmICghZGF0YSB8fCB0eXBlb2YgZGF0YSAhPT0gXCJvYmplY3RcIikgcmV0dXJuIGZhbHNlXG5cblx0Y29uc3QgeyB0eXBlLCBhY2NlcHRlZCwgbmlja25hbWUsIHJlYXNvbiB9ID0gZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuXHRpZiAodHlwZSA9PT0gXCJzdGFydFwiKSByZXR1cm4gdHJ1ZVxuXHRpZiAodHlwZSAhPT0gXCJqb2luLWFuc3dlclwiKSByZXR1cm4gZmFsc2VcblxuXHRpZiAoYWNjZXB0ZWQgPT09IHRydWUpIHJldHVybiB0eXBlb2Ygbmlja25hbWUgPT09IFwic3RyaW5nXCJcblx0cmV0dXJuIChcblx0XHRhY2NlcHRlZCA9PT0gZmFsc2UgJiZcblx0XHQocmVhc29uID09PSBcInRha2VuXCIgfHwgcmVhc29uID09PSBcImZ1bGxcIiB8fCByZWFzb24gPT09IFwic3RhcnRlZFwiKVxuXHQpXG59XG5cbi8qKlxuICogVVJMIG9mIHRoZSBwYWdlIGEgcGxheWVyIG9wZW5zIG9uIHRoZWlyIHBob25lIChlbmNvZGVkIGluIHRoZSBRUiBDb2RlKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1ha2VQbGF5ZXJVcmwocm9vbUlkOiBzdHJpbmcpOiBzdHJpbmcge1xuXHRjb25zdCB7IG9yaWdpbiwgcGF0aG5hbWUgfSA9IHdpbmRvdy5sb2NhdGlvblxuXHRyZXR1cm4gYCR7b3JpZ2lufSR7cGF0aG5hbWV9Iy9hcnRpY2xlcy9uZXR3b3JrL3BsYXllci8ke3Jvb21JZH1gXG59XG4iLCIvKipcbiAqIFdhcm5pbmchIFRoaXMgY29kZSBoYXMgYmVlbiBnZW5lcmF0ZWQgYXV0b21hdGljYWxseS5cbiAqL1xuaW1wb3J0IERlbW9Db2RlIGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9EZW1vQ29kZVwiXG5pbXBvcnQgRGVtbyBmcm9tIFwiLi9zZXJ2ZXIuZGVtb1wiXG5cbmNvbnN0IEZPQ1VTID0ge1wiQ3JlYXRpbmcgdGhlIHNlcnZlclwiOlwiXFx0XFx0Y29uc3Qgc2VydmVyOiBTZXJ2ZXIgPSBuZXcgVGdkQ29tU2VydmVyKHtcXG5cXHRcXHRcXHRtZXNzYWdlVHlwZUd1YXJkOiBpc01lc3NhZ2VUb1NlcnZlcixcXG5cXHRcXHRcXHQvLyBUaGUgcGhvbmVzIGpvaW4gd2l0aCBhIHF1ZXJ5OiB0aGUgYW5zd2VyIHRlbGxzIHRoZW0gaWYgdGhlaXIgbmlja25hbWUgaXMgYWNjZXB0ZWQuXFxuXFx0XFx0XFx0b25RdWVyeTogYXN5bmMgKHsgY2xpZW50SWQsIG1lc3NhZ2UgfSkgPT4gKHtcXG5cXHRcXHRcXHRcXHRtZXNzYWdlOiBoYW5kbGVRdWVyeShnYW1lLCBjbGllbnRJZCwgbWVzc2FnZSksXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0fSlcXG5cXHRcXHRjb25zdCBnYW1lOiBHYW1lID0ge1xcblxcdFxcdFxcdHNlcnZlcixcXG5cXHRcXHRcXHRwbGF5ZXJzOiBuZXcgTWFwKCksXFxuXFx0XFx0XFx0c3RhcnRlZDogZmFsc2UsXFxuXFx0XFx0XFx0cmVmcmVzaDogKCkgPT4gc2V0UGxheWVycyhBcnJheS5mcm9tKGdhbWUucGxheWVycy52YWx1ZXMoKSkpLFxcblxcdFxcdH1cXG5cXHRcXHRzZXJ2ZXIuZXZlbnRSZWFkeS5hZGRMaXN0ZW5lcigoeyBpZCB9KSA9PiBzZXRVcmwobWFrZVBsYXllclVybChpZCkpKVxcblxcdFxcdHNlcnZlci5ldmVudE1lc3NhZ2UuYWRkTGlzdGVuZXIoKHsgY2xpZW50SWQsIG1lc3NhZ2UgfSkgPT5cXG5cXHRcXHRcXHRoYW5kbGVNZXNzYWdlKGdhbWUsIGNsaWVudElkLCBtZXNzYWdlKSxcXG5cXHRcXHQpXFxuXFx0XFx0c2VydmVyLmV2ZW50Q29ubmVjdC5hZGRMaXN0ZW5lcigoeyBjbGllbnRJZCB9KSA9PlxcblxcdFxcdFxcdGhhbmRsZUNvbm5lY3QoZ2FtZSwgY2xpZW50SWQpLFxcblxcdFxcdClcXG5cXHRcXHRzZXJ2ZXIuZXZlbnREaXNjb25uZWN0LmFkZExpc3RlbmVyKCh7IGNsaWVudElkIH0pID0+XFxuXFx0XFx0XFx0aGFuZGxlRGlzY29ubmVjdChnYW1lLCBjbGllbnRJZCksXFxuXFx0XFx0KVxcblxcdFxcdHNlcnZlci5ldmVudEVycm9yLmFkZExpc3RlbmVyKChlcnJvcikgPT4gY29uc29sZS53YXJuKGVycm9yLnRleHQsIGVycm9yKSlcIixcImhhbmRsZU1lc3NhZ2UoKVwiOlwiZnVuY3Rpb24gaGFuZGxlTWVzc2FnZShnYW1lOiBHYW1lLCBjbGllbnRJZDogc3RyaW5nLCBtZXNzYWdlOiBNZXNzYWdlVG9TZXJ2ZXIpIHtcXG5cXHRpZiAobWVzc2FnZS50eXBlICE9PSBcXFwib3JpZW50YXRpb25cXFwiKSByZXR1cm5cXG5cXG5cXHQvLyBUaGUgcGFpbnRlciByZWFkcyBpdCBhdCBldmVyeSBmcmFtZS5cXG5cXHRjb25zdCBwbGF5ZXIgPSBnYW1lLnBsYXllcnMuZ2V0KGNsaWVudElkKVxcblxcdGlmIChwbGF5ZXIpIHBsYXllci5xdWF0ID0gbWVzc2FnZS5xdWF0XFxufVwiLFwiaGFuZGxlUXVlcnkoKVwiOlwiLyoqXFxuICogQW5zd2VyIHRoZSBgam9pbmAgcXVlcnkgb2YgYSBwaG9uZS5cXG4gKiBBIHJlZnVzZWQgcGhvbmUgc3RheXMgY29ubmVjdGVkIGFuZCBjYW4gdHJ5IGFub3RoZXIgbmlja25hbWUuXFxuICovXFxuZnVuY3Rpb24gaGFuZGxlUXVlcnkoXFxuXFx0Z2FtZTogR2FtZSxcXG5cXHRjbGllbnRJZDogc3RyaW5nLFxcblxcdG1lc3NhZ2U6IE1lc3NhZ2VUb1NlcnZlcixcXG4pOiBNZXNzYWdlVG9QbGF5ZXIge1xcblxcdGNvbnN0IHsgc2VydmVyLCBwbGF5ZXJzIH0gPSBnYW1lXFxuXFx0Ly8gT25seSBgam9pbmAgaXMgc2VudCBhcyBhIHF1ZXJ5LlxcblxcdGlmIChtZXNzYWdlLnR5cGUgIT09IFxcXCJqb2luXFxcIikge1xcblxcdFxcdHJldHVybiB7IHR5cGU6IFxcXCJqb2luLWFuc3dlclxcXCIsIGFjY2VwdGVkOiBmYWxzZSwgcmVhc29uOiBcXFwic3RhcnRlZFxcXCIgfVxcblxcdH1cXG5cXG5cXHRjb25zdCBuaWNrbmFtZSA9IG1lc3NhZ2Uubmlja25hbWUudHJpbSgpLnNsaWNlKDAsIDE2KSB8fCBcXFwiQW5vbnltb3VzXFxcIlxcblxcdGlmIChpc05pY2tuYW1lVGFrZW4ocGxheWVycywgY2xpZW50SWQsIG5pY2tuYW1lKSkge1xcblxcdFxcdHJldHVybiB7IHR5cGU6IFxcXCJqb2luLWFuc3dlclxcXCIsIGFjY2VwdGVkOiBmYWxzZSwgcmVhc29uOiBcXFwidGFrZW5cXFwiIH1cXG5cXHR9XFxuXFxuXFx0Y29uc3QgcGxheWVyID0gcGxheWVycy5nZXQoY2xpZW50SWQpXFxuXFx0aWYgKHBsYXllcikge1xcblxcdFxcdC8vIEEga25vd24gcGxheWVyIGNvbWluZyBiYWNrIChhZnRlciBhIHJlY29ubmVjdGlvbiBvciBhIHJlbG9hZCBvZiB0aGUgcGhvbmUgcGFnZSkuXFxuXFx0XFx0cGxheWVyLm5pY2tuYW1lID0gbmlja25hbWVcXG5cXHRcXHRwbGF5ZXIuY29ubmVjdGVkID0gdHJ1ZVxcblxcdH0gZWxzZSBpZiAoZ2FtZS5zdGFydGVkKSB7XFxuXFx0XFx0cmV0dXJuIHsgdHlwZTogXFxcImpvaW4tYW5zd2VyXFxcIiwgYWNjZXB0ZWQ6IGZhbHNlLCByZWFzb246IFxcXCJzdGFydGVkXFxcIiB9XFxuXFx0fSBlbHNlIGlmIChwbGF5ZXJzLnNpemUgPj0gTUFYX1BMQVlFUlMpIHtcXG5cXHRcXHRyZXR1cm4geyB0eXBlOiBcXFwiam9pbi1hbnN3ZXJcXFwiLCBhY2NlcHRlZDogZmFsc2UsIHJlYXNvbjogXFxcImZ1bGxcXFwiIH1cXG5cXHR9IGVsc2Uge1xcblxcdFxcdHBsYXllcnMuc2V0KGNsaWVudElkLCB7XFxuXFx0XFx0XFx0Y2xpZW50SWQsXFxuXFx0XFx0XFx0bmlja25hbWUsXFxuXFx0XFx0XFx0Y29ubmVjdGVkOiB0cnVlLFxcblxcdFxcdFxcdHF1YXQ6IFswLCAwLCAwLCAxXSxcXG5cXHRcXHR9KVxcblxcdH1cXG5cXHRpZiAoZ2FtZS5zdGFydGVkKSB7XFxuXFx0XFx0Ly8gSXQgY2FuIGFycml2ZSBiZWZvcmUgdGhlIGFuc3dlcjogdGhlIHBob25lIGhhbmRsZXMgYm90aCBvcmRlcnMuXFxuXFx0XFx0dm9pZCBzZXJ2ZXIuc2VuZE1lc3NhZ2UoeyBjbGllbnRJZCwgbWVzc2FnZTogeyB0eXBlOiBcXFwic3RhcnRcXFwiIH0gfSlcXG5cXHR9XFxuXFx0Z2FtZS5yZWZyZXNoKClcXG5cXHRyZXR1cm4geyB0eXBlOiBcXFwiam9pbi1hbnN3ZXJcXFwiLCBhY2NlcHRlZDogdHJ1ZSwgbmlja25hbWUgfVxcbn1cIixcImlzTmlja25hbWVUYWtlbigpXCI6XCIvKiogTmlja25hbWVzIGFyZSBjb21wYXJlZCB3aXRob3V0IGNhc2U6IFxcXCJBbGljZVxcXCIgYW5kIFxcXCJhbGljZVxcXCIgYXJlIHRoZSBzYW1lIHBsYXllci4gKi9cXG5mdW5jdGlvbiBpc05pY2tuYW1lVGFrZW4oXFxuXFx0cGxheWVyczogTWFwPHN0cmluZywgUGxheWVyPixcXG5cXHRjbGllbnRJZDogc3RyaW5nLFxcblxcdG5pY2tuYW1lOiBzdHJpbmcsXFxuKTogYm9vbGVhbiB7XFxuXFx0Y29uc3QgbmFtZSA9IG5pY2tuYW1lLnRvTG93ZXJDYXNlKClcXG5cXHRmb3IgKGNvbnN0IHBsYXllciBvZiBwbGF5ZXJzLnZhbHVlcygpKSB7XFxuXFx0XFx0aWYgKHBsYXllci5jbGllbnRJZCAhPT0gY2xpZW50SWQgJiYgcGxheWVyLm5pY2tuYW1lLnRvTG93ZXJDYXNlKCkgPT09IG5hbWUpIHtcXG5cXHRcXHRcXHRyZXR1cm4gdHJ1ZVxcblxcdFxcdH1cXG5cXHR9XFxuXFx0cmV0dXJuIGZhbHNlXFxufVwiLFwiaGFuZGxlQ29ubmVjdCgpXCI6XCJmdW5jdGlvbiBoYW5kbGVDb25uZWN0KGdhbWU6IEdhbWUsIGNsaWVudElkOiBzdHJpbmcpIHtcXG5cXHQvLyBCZWZvcmUgdGhlIG5pY2tuYW1lLCBhIGNvbm5lY3RlZCBwaG9uZSBpcyBub3QgYSBwbGF5ZXIgeWV0LlxcblxcdGNvbnN0IHBsYXllciA9IGdhbWUucGxheWVycy5nZXQoY2xpZW50SWQpXFxuXFx0aWYgKCFwbGF5ZXIpIHJldHVyblxcblxcblxcdHBsYXllci5jb25uZWN0ZWQgPSB0cnVlXFxuXFx0Z2FtZS5yZWZyZXNoKClcXG59XCIsXCJoYW5kbGVEaXNjb25uZWN0KClcIjpcImZ1bmN0aW9uIGhhbmRsZURpc2Nvbm5lY3QoZ2FtZTogR2FtZSwgY2xpZW50SWQ6IHN0cmluZykge1xcblxcdGNvbnN0IHBsYXllciA9IGdhbWUucGxheWVycy5nZXQoY2xpZW50SWQpXFxuXFx0aWYgKCFwbGF5ZXIpIHJldHVyblxcblxcblxcdGlmIChnYW1lLnN0YXJ0ZWQpIHBsYXllci5jb25uZWN0ZWQgPSBmYWxzZVxcblxcdGVsc2UgZ2FtZS5wbGF5ZXJzLmRlbGV0ZShjbGllbnRJZClcXG5cXHRnYW1lLnJlZnJlc2goKVxcbn1cIixcInN0YXJ0R2FtZSgpXCI6XCJmdW5jdGlvbiBzdGFydEdhbWUoZ2FtZTogR2FtZSkge1xcblxcdGNvbnN0IHsgc2VydmVyLCBwbGF5ZXJzIH0gPSBnYW1lXFxuXFx0Z2FtZS5zdGFydGVkID0gdHJ1ZVxcblxcdC8vIE9ubHkgdGhlIGNsaWVudHMgYWxyZWFkeSBrbm93biBjYW4gKHJlKWNvbm5lY3Qgbm93LlxcblxcdHNlcnZlci5sb2NrKClcXG5cXHQvLyBQaG9uZXMgY29ubmVjdGVkIHdpdGhvdXQgYSBuaWNrbmFtZSB3aWxsIG5vdCBwbGF5LlxcblxcdGZvciAoY29uc3QgY2xpZW50SWQgb2Ygc2VydmVyLmxpc3RDbGllbnRzKCkpIHtcXG5cXHRcXHRpZiAoIXBsYXllcnMuaGFzKGNsaWVudElkKSkgc2VydmVyLmRpc2Nvbm5lY3QoY2xpZW50SWQpXFxuXFx0fVxcblxcdHZvaWQgc2VydmVyLnNlbmRNZXNzYWdlKHsgbWVzc2FnZTogeyB0eXBlOiBcXFwic3RhcnRcXFwiIH0gfSlcXG5cXHRnYW1lLnJlZnJlc2goKVxcbn1cIixcImluaXRHYW1lKClcIjpcImZ1bmN0aW9uIGluaXRHYW1lKGNvbnRleHQ6IFRnZENvbnRleHQsIGFzc2V0czogQXNzZXRzLCBnYW1lOiBHYW1lKSB7XFxuXFx0Y29uc3Qgc2t5Ym94ID0gVGdkVGV4dHVyZUN1YmUubGF6eUxvYWQoY29udGV4dCwge1xcblxcdFxcdHNpemU6IDEwMjQsXFxuXFx0XFx0cG9zWDogUG9zWCxcXG5cXHRcXHRwb3NZOiBQb3NZLFxcblxcdFxcdHBvc1o6IFBvc1osXFxuXFx0XFx0bmVnWDogTmVnWCxcXG5cXHRcXHRuZWdZOiBOZWdZLFxcblxcdFxcdG5lZ1o6IE5lZ1osXFxuXFx0fSlcXG5cXHRjb25zdCBzdXphbm5lID0gbmV3IFRnZFBhaW50ZXJNZXNoKGNvbnRleHQsIHtcXG5cXHRcXHRnZW9tZXRyeTogbmV3IFRnZEdlb21ldHJ5R2x0Zih7IGRhdGE6IGFzc2V0cy5nbGIuc3V6YW5uZSB9KSxcXG5cXHRcXHRtYXRlcmlhbDogbmV3IFRnZE1hdGVyaWFsTWlycm9yKHtcXG5cXHRcXHRcXHRza3lib3gsXFxuXFx0XFx0XFx0cm91Z2huZXNzOiAwLjI1LFxcblxcdFxcdFxcdHRpbnQ6IFxcXCIjZGRlXFxcIixcXG5cXHRcXHR9KSxcXG5cXHRcXHQvLyBUaGUgaG9ybnMgbWFrZSB0aGUgbW9kZWwgdGFsbGVyOiBjZW50ZXIgaXQgb24gdGhlIHRhcmdldCBvZiB0aGUgY2FtZXJhLlxcblxcdFxcdHRyYW5zZm86IHsgcG9zaXRpb246IFswLCAtMC4zLCAwXSB9LFxcblxcdH0pXFxuXFx0Ly8gUGFpbnRlZCBvbmNlIHBlciBwbGF5ZXIsIGluIHRoZWlyIHBhcnQgb2YgdGhlIHNjcmVlbi5cXG5cXHRjb25zdCBzY2VuZTogVGdkUGFpbnRlcltdID0gW1xcblxcdFxcdG5ldyBUZ2RQYWludGVyU2t5Ym94KGNvbnRleHQsIHsgY2FtZXJhOiBjb250ZXh0LmNhbWVyYSwgdGV4dHVyZTogc2t5Ym94IH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyQ2xlYXIoY29udGV4dCwgeyBkZXB0aDogMSB9KSxcXG5cXHRcXHRuZXcgVGdkUGFpbnRlclN0YXRlKGNvbnRleHQsIHtcXG5cXHRcXHRcXHRkZXB0aDogXFxcImxlc3NcXFwiLFxcblxcdFxcdFxcdGN1bGw6IFxcXCJiYWNrXFxcIixcXG5cXHRcXHRcXHRjaGlsZHJlbjogW3N1emFubmVdLFxcblxcdFxcdH0pLFxcblxcdF1cXG5cXHQvLyBUaGUgcGxheWVycyBhcmUgZml4ZWQgb25jZSB0aGUgZ2FtZSBoYXMgc3RhcnRlZC5cXG5cXHRjb25zdCBwbGF5ZXJzID0gQXJyYXkuZnJvbShnYW1lLnBsYXllcnMudmFsdWVzKCkpXFxuXFx0Y29udGV4dC5hZGQoXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMCwgMCwgMCwgMV0sIGRlcHRoOiAxIH0pLFxcblxcdFxcdCh0aW1lLCBkZWx0YSkgPT4gcGFpbnRQbGF5ZXJzKGNvbnRleHQsIHBsYXllcnMsIHNjZW5lLCB0aW1lLCBkZWx0YSksXFxuXFx0KVxcblxcdGNvbnRleHQucGxheSgpXFxufVwiLFwicGFpbnRQbGF5ZXJzKClcIjpcImZ1bmN0aW9uIHBhaW50UGxheWVycyhcXG5cXHRjb250ZXh0OiBUZ2RDb250ZXh0LFxcblxcdHBsYXllcnM6IFBsYXllcltdLFxcblxcdHNjZW5lOiBUZ2RQYWludGVyW10sXFxuXFx0dGltZTogbnVtYmVyLFxcblxcdGRlbHRhOiBudW1iZXIsXFxuKSB7XFxuXFx0cGxheWVycy5mb3JFYWNoKChwbGF5ZXIsIHNsb3QpID0+IHtcXG5cXHRcXHRjb25zdCB2aWV3cG9ydCA9IGNvbXB1dGVWaWV3cG9ydChcXG5cXHRcXHRcXHRzbG90LFxcblxcdFxcdFxcdHBsYXllcnMubGVuZ3RoLFxcblxcdFxcdFxcdGNvbnRleHQud2lkdGgsXFxuXFx0XFx0XFx0Y29udGV4dC5oZWlnaHQsXFxuXFx0XFx0KVxcblxcdFxcdC8vIFZpZXdwb3J0LCBzY2lzc29yIGFuZCBjYW1lcmEgYXNwZWN0IHJhdGlvIGFyZSByZXN0b3JlZCBhZnRlcndhcmQuXFxuXFx0XFx0Y29udGV4dC52aWV3cG9ydEV4ZWMoKCkgPT4ge1xcblxcdFxcdFxcdC8vIFNhbWUgcG9pbnQgb2YgdmlldyBhcyB0aGUgY2FtZXJhIG9mIHRoZSBwbGF5ZXIncyBwaG9uZS5cXG5cXHRcXHRcXHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldE9yaWVudGF0aW9uKHBsYXllci5xdWF0KVxcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLmZpdFNwYWNlQXRUYXJnZXQoNCwgNClcXG5cXHRcXHRcXHRmb3IgKGNvbnN0IHBhaW50ZXIgb2Ygc2NlbmUpIHBhaW50ZXIucGFpbnQodGltZSwgZGVsdGEpXFxuXFx0XFx0fSwgdmlld3BvcnQpXFxuXFx0fSlcXG59XCIsXCJjb21wdXRlVmlld3BvcnQoKVwiOlwiLyoqXFxuICogMSBwbGF5ZXI6IGZ1bGwgc2NyZWVuLlxcbiAqIDIgcGxheWVyczogdHdvIGNvbHVtbnMgKGxhbmRzY2FwZSkgb3IgdHdvIHJvd3MgKHBvcnRyYWl0KS5cXG4gKiAzIG9yIDQgcGxheWVyczogZm91ciBxdWFkcmFudHMuXFxuICogV2ViR0wgdmlld3BvcnRzIHN0YXJ0IGF0IHRoZSBib3R0b20gbGVmdCBjb3JuZXIuXFxuICovXFxuZnVuY3Rpb24gY29tcHV0ZVZpZXdwb3J0KFxcblxcdHNsb3Q6IG51bWJlcixcXG5cXHRjb3VudDogbnVtYmVyLFxcblxcdHdpZHRoOiBudW1iZXIsXFxuXFx0aGVpZ2h0OiBudW1iZXIsXFxuKSB7XFxuXFx0aWYgKGNvdW50ID09PSAxKSByZXR1cm4geyB4OiAwLCB5OiAwLCB3aWR0aCwgaGVpZ2h0IH1cXG5cXG5cXHRjb25zdCB3ID0gTWF0aC5mbG9vcih3aWR0aCAvIDIpXFxuXFx0Y29uc3QgaCA9IE1hdGguZmxvb3IoaGVpZ2h0IC8gMilcXG5cXHRpZiAoY291bnQgPT09IDIpIHtcXG5cXHRcXHRyZXR1cm4gd2lkdGggPj0gaGVpZ2h0XFxuXFx0XFx0XFx0PyB7IHg6IHNsb3QgKiB3LCB5OiAwLCB3aWR0aDogdywgaGVpZ2h0IH1cXG5cXHRcXHRcXHQ6IHsgeDogMCwgeTogKDEgLSBzbG90KSAqIGgsIHdpZHRoLCBoZWlnaHQ6IGggfVxcblxcdH1cXG5cXHRjb25zdCBjb2wgPSBzbG90ICUgMlxcblxcdGNvbnN0IHJvdyA9IE1hdGguZmxvb3Ioc2xvdCAvIDIpXFxuXFx0cmV0dXJuIHsgeDogY29sICogdywgeTogKDEgLSByb3cpICogaCwgd2lkdGg6IHcsIGhlaWdodDogaCB9XFxufVwifVxuY29uc3QgRlVMTCA9IFwiaW1wb3J0IHtcXG5cXHR0eXBlIEFycmF5TnVtYmVyNCxcXG5cXHRUZ2RDb21TZXJ2ZXIsXFxuXFx0dHlwZSBUZ2RDb250ZXh0LFxcblxcdFRnZEdlb21ldHJ5R2x0ZixcXG5cXHRUZ2RNYXRlcmlhbE1pcnJvcixcXG5cXHR0eXBlIFRnZFBhaW50ZXIsXFxuXFx0VGdkUGFpbnRlckNsZWFyLFxcblxcdFRnZFBhaW50ZXJNZXNoLFxcblxcdFRnZFBhaW50ZXJTa3lib3gsXFxuXFx0VGdkUGFpbnRlclN0YXRlLFxcblxcdFRnZFRleHR1cmVDdWJlLFxcblxcdHRnZFFSQ29kZUNyZWF0ZSxcXG59IGZyb20gXFxcIkB0b2xva29iYW4vdGdkXFxcIlxcbmltcG9ydCB7IFZpZXdCdXR0b24gfSBmcm9tIFxcXCJAdG9sb2tvYmFuL3VpXFxcIlxcbmltcG9ydCBSZWFjdCBmcm9tIFxcXCJyZWFjdFxcXCJcXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXFxcIkAvY29tcG9uZW50cy9kZW1vL1RnZFxcXCJcXG4vLyBTdXphbm5lIHdpdGggaG9ybnMuIE9ubHkgdGhlIGdlb21ldHJ5IG9mIHRoaXMgZmlsZSBpcyB1c2VkLlxcbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXFxcIkAvYXNzZXRzL21lc2gvc3V6YW5uZS1nbGFzcy5nbGJcXFwiXFxuaW1wb3J0IE5lZ1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdYLndlYnBcXFwiXFxuaW1wb3J0IE5lZ1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdZLndlYnBcXFwiXFxuaW1wb3J0IE5lZ1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdaLndlYnBcXFwiXFxuaW1wb3J0IFBvc1ggZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NYLndlYnBcXFwiXFxuaW1wb3J0IFBvc1kgZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NZLndlYnBcXFwiXFxuaW1wb3J0IFBvc1ogZnJvbSBcXFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NaLndlYnBcXFwiXFxuaW1wb3J0IHtcXG5cXHRpc01lc3NhZ2VUb1NlcnZlcixcXG5cXHRNQVhfUExBWUVSUyxcXG5cXHR0eXBlIE1lc3NhZ2VUb1BsYXllcixcXG5cXHR0eXBlIE1lc3NhZ2VUb1NlcnZlcixcXG5cXHRtYWtlUGxheWVyVXJsLFxcbn0gZnJvbSBcXFwiLi4vX3Byb3RvY29sXFxcIlxcbmltcG9ydCBTdHlsZXMgZnJvbSBcXFwiLi9zZXJ2ZXIubW9kdWxlLmNzc1xcXCJcXG5cXG50eXBlIFNlcnZlciA9IFRnZENvbVNlcnZlcjxNZXNzYWdlVG9QbGF5ZXIsIE1lc3NhZ2VUb1NlcnZlcj5cXG5cXG5pbnRlcmZhY2UgUGxheWVyIHtcXG5cXHRjbGllbnRJZDogc3RyaW5nXFxuXFx0bmlja25hbWU6IHN0cmluZ1xcblxcdGNvbm5lY3RlZDogYm9vbGVhblxcblxcdHF1YXQ6IEFycmF5TnVtYmVyNFxcbn1cXG5cXG5pbnRlcmZhY2UgR2FtZSB7XFxuXFx0c2VydmVyOiBTZXJ2ZXJcXG5cXHQvKiogUGxheWVycyB3aG8gaGF2ZSBzZW50IGEgbmlja25hbWUsIGluIG9yZGVyIG9mIGFycml2YWwuICovXFxuXFx0cGxheWVyczogTWFwPHN0cmluZywgUGxheWVyPlxcblxcdHN0YXJ0ZWQ6IGJvb2xlYW5cXG5cXHQvKiogQXNrIFJlYWN0IHRvIHJlbmRlciB0aGUgcGxheWVycyBhZ2Fpbi4gKi9cXG5cXHRyZWZyZXNoKCk6IHZvaWRcXG59XFxuXFxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtbygpIHtcXG5cXHRjb25zdCByZWZSb290ID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbClcXG5cXHRjb25zdCBbZ2FtZSwgc2V0R2FtZV0gPSBSZWFjdC51c2VTdGF0ZTxHYW1lIHwgbnVsbD4obnVsbClcXG5cXHRjb25zdCBbdXJsLCBzZXRVcmxdID0gUmVhY3QudXNlU3RhdGUoXFxcIlxcXCIpXFxuXFx0Y29uc3QgW3BsYXllcnMsIHNldFBsYXllcnNdID0gUmVhY3QudXNlU3RhdGU8UGxheWVyW10+KFtdKVxcblxcdGNvbnN0IFtzdGFydGVkLCBzZXRTdGFydGVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxcblxcdFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XFxuXFx0XFx0Y29uc3Qgc2VydmVyOiBTZXJ2ZXIgPSBuZXcgVGdkQ29tU2VydmVyKHtcXG5cXHRcXHRcXHRtZXNzYWdlVHlwZUd1YXJkOiBpc01lc3NhZ2VUb1NlcnZlcixcXG5cXHRcXHRcXHQvLyBUaGUgcGhvbmVzIGpvaW4gd2l0aCBhIHF1ZXJ5OiB0aGUgYW5zd2VyIHRlbGxzIHRoZW0gaWYgdGhlaXIgbmlja25hbWUgaXMgYWNjZXB0ZWQuXFxuXFx0XFx0XFx0b25RdWVyeTogYXN5bmMgKHsgY2xpZW50SWQsIG1lc3NhZ2UgfSkgPT4gKHtcXG5cXHRcXHRcXHRcXHRtZXNzYWdlOiBoYW5kbGVRdWVyeShnYW1lLCBjbGllbnRJZCwgbWVzc2FnZSksXFxuXFx0XFx0XFx0fSksXFxuXFx0XFx0fSlcXG5cXHRcXHRjb25zdCBnYW1lOiBHYW1lID0ge1xcblxcdFxcdFxcdHNlcnZlcixcXG5cXHRcXHRcXHRwbGF5ZXJzOiBuZXcgTWFwKCksXFxuXFx0XFx0XFx0c3RhcnRlZDogZmFsc2UsXFxuXFx0XFx0XFx0cmVmcmVzaDogKCkgPT4gc2V0UGxheWVycyhBcnJheS5mcm9tKGdhbWUucGxheWVycy52YWx1ZXMoKSkpLFxcblxcdFxcdH1cXG5cXHRcXHRzZXJ2ZXIuZXZlbnRSZWFkeS5hZGRMaXN0ZW5lcigoeyBpZCB9KSA9PiBzZXRVcmwobWFrZVBsYXllclVybChpZCkpKVxcblxcdFxcdHNlcnZlci5ldmVudE1lc3NhZ2UuYWRkTGlzdGVuZXIoKHsgY2xpZW50SWQsIG1lc3NhZ2UgfSkgPT5cXG5cXHRcXHRcXHRoYW5kbGVNZXNzYWdlKGdhbWUsIGNsaWVudElkLCBtZXNzYWdlKSxcXG5cXHRcXHQpXFxuXFx0XFx0c2VydmVyLmV2ZW50Q29ubmVjdC5hZGRMaXN0ZW5lcigoeyBjbGllbnRJZCB9KSA9PlxcblxcdFxcdFxcdGhhbmRsZUNvbm5lY3QoZ2FtZSwgY2xpZW50SWQpLFxcblxcdFxcdClcXG5cXHRcXHRzZXJ2ZXIuZXZlbnREaXNjb25uZWN0LmFkZExpc3RlbmVyKCh7IGNsaWVudElkIH0pID0+XFxuXFx0XFx0XFx0aGFuZGxlRGlzY29ubmVjdChnYW1lLCBjbGllbnRJZCksXFxuXFx0XFx0KVxcblxcdFxcdHNlcnZlci5ldmVudEVycm9yLmFkZExpc3RlbmVyKChlcnJvcikgPT4gY29uc29sZS53YXJuKGVycm9yLnRleHQsIGVycm9yKSlcXG5cXHRcXHRzZXRHYW1lKGdhbWUpXFxuXFx0XFx0cmV0dXJuICgpID0+IHNlcnZlci5kZWxldGUoKVxcblxcdH0sIFtdKVxcblxcdGNvbnN0IGhhbmRsZVN0YXJ0ID0gKCkgPT4ge1xcblxcdFxcdGlmICghZ2FtZSkgcmV0dXJuXFxuXFxuXFx0XFx0c3RhcnRHYW1lKGdhbWUpXFxuXFx0XFx0c2V0U3RhcnRlZCh0cnVlKVxcblxcdH1cXG5cXHRjb25zdCBoYW5kbGVGdWxsc2NyZWVuID0gKCkgPT4gdm9pZCByZWZSb290LmN1cnJlbnQ/LnJlcXVlc3RGdWxsc2NyZWVuKClcXG5cXG5cXHRyZXR1cm4gKFxcblxcdFxcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZXMuZGVtb30gcmVmPXtyZWZSb290fT5cXG5cXHRcXHRcXHR7c3RhcnRlZCAmJiBnYW1lID8gKFxcblxcdFxcdFxcdFxcdDw+XFxuXFx0XFx0XFx0XFx0XFx0PFZpZXdcXG5cXHRcXHRcXHRcXHRcXHRcXHRmdWxsc2NyZWVuXFxuXFx0XFx0XFx0XFx0XFx0XFx0YXNzZXRzPXt7IGdsYjogeyBzdXphbm5lOiBTdXphbm5lVVJMIH0gfX1cXG5cXHRcXHRcXHRcXHRcXHRcXHRvblJlYWR5PXsoY29udGV4dCwgYXNzZXRzKSA9PiBpbml0R2FtZShjb250ZXh0LCBhc3NldHMsIGdhbWUpfVxcblxcdFxcdFxcdFxcdFxcdC8+XFxuXFx0XFx0XFx0XFx0XFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5vdmVybGF5fSBkYXRhLWNvdW50PXtwbGF5ZXJzLmxlbmd0aH0+XFxuXFx0XFx0XFx0XFx0XFx0XFx0e3BsYXllcnMubWFwKChwbGF5ZXIpID0+IChcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHQ8ZGl2IGtleT17cGxheWVyLmNsaWVudElkfT5cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHQ8c3BhbiBjbGFzc05hbWU9e1N0eWxlcy5uaWNrbmFtZX0+e3BsYXllci5uaWNrbmFtZX08L3NwYW4+XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0eyFwbGF5ZXIuY29ubmVjdGVkICYmIChcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHQ8c3BhbiBjbGFzc05hbWU9e1N0eWxlcy5sZWZ0fT5cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHR7YCR7cGxheWVyLm5pY2tuYW1lfSBoYXMgbGVmdGB9XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0PC9zcGFuPlxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcdCl9XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0PC9kaXY+XFxuXFx0XFx0XFx0XFx0XFx0XFx0KSl9XFxuXFx0XFx0XFx0XFx0XFx0PC9kaXY+XFxuXFx0XFx0XFx0XFx0PC8+XFxuXFx0XFx0XFx0KSA6IChcXG5cXHRcXHRcXHRcXHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLmxvYmJ5fT5cXG5cXHRcXHRcXHRcXHRcXHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLnFyY29kZX0+XFxuXFx0XFx0XFx0XFx0XFx0XFx0e3VybCA/IChcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHQ8PlxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcdDxRUkNvZGUgdXJsPXt1cmx9IC8+XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0PGEgaHJlZj17dXJsfSB0YXJnZXQ9XFxcIl9ibGFua1xcXCIgcmVsPVxcXCJub3JlZmVycmVyXFxcIj5cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRPcGVuIHRoZSBwbGF5ZXIgcGFnZVxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdFxcdDwvYT5cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHQ8Lz5cXG5cXHRcXHRcXHRcXHRcXHRcXHQpIDogKFxcblxcdFxcdFxcdFxcdFxcdFxcdFxcdDxwPkpvaW5pbmcgdGhlIHNpZ25hbGluZyBzZXJ2ZXIuLi48L3A+XFxuXFx0XFx0XFx0XFx0XFx0XFx0KX1cXG5cXHRcXHRcXHRcXHRcXHQ8L2Rpdj5cXG5cXHRcXHRcXHRcXHRcXHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLnBsYXllcnN9PlxcblxcdFxcdFxcdFxcdFxcdFxcdDxoMj5cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRQbGF5ZXJzICh7cGxheWVycy5sZW5ndGh9L3tNQVhfUExBWUVSU30pXFxuXFx0XFx0XFx0XFx0XFx0XFx0PC9oMj5cXG5cXHRcXHRcXHRcXHRcXHRcXHR7cGxheWVycy5sZW5ndGggPT09IDAgPyAoXFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0PHA+U2NhbiB0aGUgUVIgQ29kZSB3aXRoIHlvdXIgcGhvbmUgdG8gam9pbi48L3A+XFxuXFx0XFx0XFx0XFx0XFx0XFx0KSA6IChcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHQ8dWw+XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0XFx0e3BsYXllcnMubWFwKChwbGF5ZXIpID0+IChcXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHQ8bGkga2V5PXtwbGF5ZXIuY2xpZW50SWR9PntwbGF5ZXIubmlja25hbWV9PC9saT5cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHRcXHQpKX1cXG5cXHRcXHRcXHRcXHRcXHRcXHRcXHQ8L3VsPlxcblxcdFxcdFxcdFxcdFxcdFxcdCl9XFxuXFx0XFx0XFx0XFx0XFx0XFx0PFZpZXdCdXR0b24gZW5hYmxlZD17cGxheWVycy5sZW5ndGggPiAwfSBvbkNsaWNrPXtoYW5kbGVTdGFydH0+XFxuXFx0XFx0XFx0XFx0XFx0XFx0XFx0U3RhcnRcXG5cXHRcXHRcXHRcXHRcXHRcXHQ8L1ZpZXdCdXR0b24+XFxuXFx0XFx0XFx0XFx0XFx0PC9kaXY+XFxuXFx0XFx0XFx0XFx0PC9kaXY+XFxuXFx0XFx0XFx0KX1cXG5cXHRcXHRcXHQ8YnV0dG9uXFxuXFx0XFx0XFx0XFx0Y2xhc3NOYW1lPXtTdHlsZXMuZnVsbHNjcmVlbn1cXG5cXHRcXHRcXHRcXHR0eXBlPVxcXCJidXR0b25cXFwiXFxuXFx0XFx0XFx0XFx0b25DbGljaz17aGFuZGxlRnVsbHNjcmVlbn1cXG5cXHRcXHRcXHQ+XFxuXFx0XFx0XFx0XFx0RnVsbHNjcmVlblxcblxcdFxcdFxcdDwvYnV0dG9uPlxcblxcdFxcdDwvZGl2PlxcblxcdClcXG59XFxuXFxuZnVuY3Rpb24gUVJDb2RlKHsgdXJsIH06IHsgdXJsOiBzdHJpbmcgfSkge1xcblxcdGNvbnN0IHJlZkNvbnRhaW5lciA9IFJlYWN0LnVzZVJlZjxIVE1MRGl2RWxlbWVudCB8IG51bGw+KG51bGwpXFxuXFx0UmVhY3QudXNlRWZmZWN0KCgpID0+IHtcXG5cXHRcXHRyZWZDb250YWluZXIuY3VycmVudD8ucmVwbGFjZUNoaWxkcmVuKFxcblxcdFxcdFxcdHRnZFFSQ29kZUNyZWF0ZSh1cmwsIHsgc2l6ZTogNTEyLCBtYXJnaW46IDIgfSksXFxuXFx0XFx0KVxcblxcdH0sIFt1cmxdKVxcblxcdHJldHVybiA8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLmNvZGV9IHJlZj17cmVmQ29udGFpbmVyfSAvPlxcbn1cXG5cXG5mdW5jdGlvbiBoYW5kbGVNZXNzYWdlKGdhbWU6IEdhbWUsIGNsaWVudElkOiBzdHJpbmcsIG1lc3NhZ2U6IE1lc3NhZ2VUb1NlcnZlcikge1xcblxcdGlmIChtZXNzYWdlLnR5cGUgIT09IFxcXCJvcmllbnRhdGlvblxcXCIpIHJldHVyblxcblxcblxcdC8vIFRoZSBwYWludGVyIHJlYWRzIGl0IGF0IGV2ZXJ5IGZyYW1lLlxcblxcdGNvbnN0IHBsYXllciA9IGdhbWUucGxheWVycy5nZXQoY2xpZW50SWQpXFxuXFx0aWYgKHBsYXllcikgcGxheWVyLnF1YXQgPSBtZXNzYWdlLnF1YXRcXG59XFxuXFxuLyoqXFxuICogQW5zd2VyIHRoZSBgam9pbmAgcXVlcnkgb2YgYSBwaG9uZS5cXG4gKiBBIHJlZnVzZWQgcGhvbmUgc3RheXMgY29ubmVjdGVkIGFuZCBjYW4gdHJ5IGFub3RoZXIgbmlja25hbWUuXFxuICovXFxuZnVuY3Rpb24gaGFuZGxlUXVlcnkoXFxuXFx0Z2FtZTogR2FtZSxcXG5cXHRjbGllbnRJZDogc3RyaW5nLFxcblxcdG1lc3NhZ2U6IE1lc3NhZ2VUb1NlcnZlcixcXG4pOiBNZXNzYWdlVG9QbGF5ZXIge1xcblxcdGNvbnN0IHsgc2VydmVyLCBwbGF5ZXJzIH0gPSBnYW1lXFxuXFx0Ly8gT25seSBgam9pbmAgaXMgc2VudCBhcyBhIHF1ZXJ5LlxcblxcdGlmIChtZXNzYWdlLnR5cGUgIT09IFxcXCJqb2luXFxcIikge1xcblxcdFxcdHJldHVybiB7IHR5cGU6IFxcXCJqb2luLWFuc3dlclxcXCIsIGFjY2VwdGVkOiBmYWxzZSwgcmVhc29uOiBcXFwic3RhcnRlZFxcXCIgfVxcblxcdH1cXG5cXG5cXHRjb25zdCBuaWNrbmFtZSA9IG1lc3NhZ2Uubmlja25hbWUudHJpbSgpLnNsaWNlKDAsIDE2KSB8fCBcXFwiQW5vbnltb3VzXFxcIlxcblxcdGlmIChpc05pY2tuYW1lVGFrZW4ocGxheWVycywgY2xpZW50SWQsIG5pY2tuYW1lKSkge1xcblxcdFxcdHJldHVybiB7IHR5cGU6IFxcXCJqb2luLWFuc3dlclxcXCIsIGFjY2VwdGVkOiBmYWxzZSwgcmVhc29uOiBcXFwidGFrZW5cXFwiIH1cXG5cXHR9XFxuXFxuXFx0Y29uc3QgcGxheWVyID0gcGxheWVycy5nZXQoY2xpZW50SWQpXFxuXFx0aWYgKHBsYXllcikge1xcblxcdFxcdC8vIEEga25vd24gcGxheWVyIGNvbWluZyBiYWNrIChhZnRlciBhIHJlY29ubmVjdGlvbiBvciBhIHJlbG9hZCBvZiB0aGUgcGhvbmUgcGFnZSkuXFxuXFx0XFx0cGxheWVyLm5pY2tuYW1lID0gbmlja25hbWVcXG5cXHRcXHRwbGF5ZXIuY29ubmVjdGVkID0gdHJ1ZVxcblxcdH0gZWxzZSBpZiAoZ2FtZS5zdGFydGVkKSB7XFxuXFx0XFx0cmV0dXJuIHsgdHlwZTogXFxcImpvaW4tYW5zd2VyXFxcIiwgYWNjZXB0ZWQ6IGZhbHNlLCByZWFzb246IFxcXCJzdGFydGVkXFxcIiB9XFxuXFx0fSBlbHNlIGlmIChwbGF5ZXJzLnNpemUgPj0gTUFYX1BMQVlFUlMpIHtcXG5cXHRcXHRyZXR1cm4geyB0eXBlOiBcXFwiam9pbi1hbnN3ZXJcXFwiLCBhY2NlcHRlZDogZmFsc2UsIHJlYXNvbjogXFxcImZ1bGxcXFwiIH1cXG5cXHR9IGVsc2Uge1xcblxcdFxcdHBsYXllcnMuc2V0KGNsaWVudElkLCB7XFxuXFx0XFx0XFx0Y2xpZW50SWQsXFxuXFx0XFx0XFx0bmlja25hbWUsXFxuXFx0XFx0XFx0Y29ubmVjdGVkOiB0cnVlLFxcblxcdFxcdFxcdHF1YXQ6IFswLCAwLCAwLCAxXSxcXG5cXHRcXHR9KVxcblxcdH1cXG5cXHRpZiAoZ2FtZS5zdGFydGVkKSB7XFxuXFx0XFx0Ly8gSXQgY2FuIGFycml2ZSBiZWZvcmUgdGhlIGFuc3dlcjogdGhlIHBob25lIGhhbmRsZXMgYm90aCBvcmRlcnMuXFxuXFx0XFx0dm9pZCBzZXJ2ZXIuc2VuZE1lc3NhZ2UoeyBjbGllbnRJZCwgbWVzc2FnZTogeyB0eXBlOiBcXFwic3RhcnRcXFwiIH0gfSlcXG5cXHR9XFxuXFx0Z2FtZS5yZWZyZXNoKClcXG5cXHRyZXR1cm4geyB0eXBlOiBcXFwiam9pbi1hbnN3ZXJcXFwiLCBhY2NlcHRlZDogdHJ1ZSwgbmlja25hbWUgfVxcbn1cXG5cXG4vKiogTmlja25hbWVzIGFyZSBjb21wYXJlZCB3aXRob3V0IGNhc2U6IFxcXCJBbGljZVxcXCIgYW5kIFxcXCJhbGljZVxcXCIgYXJlIHRoZSBzYW1lIHBsYXllci4gKi9cXG5mdW5jdGlvbiBpc05pY2tuYW1lVGFrZW4oXFxuXFx0cGxheWVyczogTWFwPHN0cmluZywgUGxheWVyPixcXG5cXHRjbGllbnRJZDogc3RyaW5nLFxcblxcdG5pY2tuYW1lOiBzdHJpbmcsXFxuKTogYm9vbGVhbiB7XFxuXFx0Y29uc3QgbmFtZSA9IG5pY2tuYW1lLnRvTG93ZXJDYXNlKClcXG5cXHRmb3IgKGNvbnN0IHBsYXllciBvZiBwbGF5ZXJzLnZhbHVlcygpKSB7XFxuXFx0XFx0aWYgKHBsYXllci5jbGllbnRJZCAhPT0gY2xpZW50SWQgJiYgcGxheWVyLm5pY2tuYW1lLnRvTG93ZXJDYXNlKCkgPT09IG5hbWUpIHtcXG5cXHRcXHRcXHRyZXR1cm4gdHJ1ZVxcblxcdFxcdH1cXG5cXHR9XFxuXFx0cmV0dXJuIGZhbHNlXFxufVxcblxcbmZ1bmN0aW9uIGhhbmRsZUNvbm5lY3QoZ2FtZTogR2FtZSwgY2xpZW50SWQ6IHN0cmluZykge1xcblxcdC8vIEJlZm9yZSB0aGUgbmlja25hbWUsIGEgY29ubmVjdGVkIHBob25lIGlzIG5vdCBhIHBsYXllciB5ZXQuXFxuXFx0Y29uc3QgcGxheWVyID0gZ2FtZS5wbGF5ZXJzLmdldChjbGllbnRJZClcXG5cXHRpZiAoIXBsYXllcikgcmV0dXJuXFxuXFxuXFx0cGxheWVyLmNvbm5lY3RlZCA9IHRydWVcXG5cXHRnYW1lLnJlZnJlc2goKVxcbn1cXG5cXG5mdW5jdGlvbiBoYW5kbGVEaXNjb25uZWN0KGdhbWU6IEdhbWUsIGNsaWVudElkOiBzdHJpbmcpIHtcXG5cXHRjb25zdCBwbGF5ZXIgPSBnYW1lLnBsYXllcnMuZ2V0KGNsaWVudElkKVxcblxcdGlmICghcGxheWVyKSByZXR1cm5cXG5cXG5cXHRpZiAoZ2FtZS5zdGFydGVkKSBwbGF5ZXIuY29ubmVjdGVkID0gZmFsc2VcXG5cXHRlbHNlIGdhbWUucGxheWVycy5kZWxldGUoY2xpZW50SWQpXFxuXFx0Z2FtZS5yZWZyZXNoKClcXG59XFxuXFxuZnVuY3Rpb24gc3RhcnRHYW1lKGdhbWU6IEdhbWUpIHtcXG5cXHRjb25zdCB7IHNlcnZlciwgcGxheWVycyB9ID0gZ2FtZVxcblxcdGdhbWUuc3RhcnRlZCA9IHRydWVcXG5cXHQvLyBPbmx5IHRoZSBjbGllbnRzIGFscmVhZHkga25vd24gY2FuIChyZSljb25uZWN0IG5vdy5cXG5cXHRzZXJ2ZXIubG9jaygpXFxuXFx0Ly8gUGhvbmVzIGNvbm5lY3RlZCB3aXRob3V0IGEgbmlja25hbWUgd2lsbCBub3QgcGxheS5cXG5cXHRmb3IgKGNvbnN0IGNsaWVudElkIG9mIHNlcnZlci5saXN0Q2xpZW50cygpKSB7XFxuXFx0XFx0aWYgKCFwbGF5ZXJzLmhhcyhjbGllbnRJZCkpIHNlcnZlci5kaXNjb25uZWN0KGNsaWVudElkKVxcblxcdH1cXG5cXHR2b2lkIHNlcnZlci5zZW5kTWVzc2FnZSh7IG1lc3NhZ2U6IHsgdHlwZTogXFxcInN0YXJ0XFxcIiB9IH0pXFxuXFx0Z2FtZS5yZWZyZXNoKClcXG59XFxuXFxuZnVuY3Rpb24gaW5pdEdhbWUoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIGdhbWU6IEdhbWUpIHtcXG5cXHRjb25zdCBza3lib3ggPSBUZ2RUZXh0dXJlQ3ViZS5sYXp5TG9hZChjb250ZXh0LCB7XFxuXFx0XFx0c2l6ZTogMTAyNCxcXG5cXHRcXHRwb3NYOiBQb3NYLFxcblxcdFxcdHBvc1k6IFBvc1ksXFxuXFx0XFx0cG9zWjogUG9zWixcXG5cXHRcXHRuZWdYOiBOZWdYLFxcblxcdFxcdG5lZ1k6IE5lZ1ksXFxuXFx0XFx0bmVnWjogTmVnWixcXG5cXHR9KVxcblxcdGNvbnN0IHN1emFubmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xcblxcdFxcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5zdXphbm5lIH0pLFxcblxcdFxcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxNaXJyb3Ioe1xcblxcdFxcdFxcdHNreWJveCxcXG5cXHRcXHRcXHRyb3VnaG5lc3M6IDAuMjUsXFxuXFx0XFx0XFx0dGludDogXFxcIiNkZGVcXFwiLFxcblxcdFxcdH0pLFxcblxcdFxcdC8vIFRoZSBob3JucyBtYWtlIHRoZSBtb2RlbCB0YWxsZXI6IGNlbnRlciBpdCBvbiB0aGUgdGFyZ2V0IG9mIHRoZSBjYW1lcmEuXFxuXFx0XFx0dHJhbnNmbzogeyBwb3NpdGlvbjogWzAsIC0wLjMsIDBdIH0sXFxuXFx0fSlcXG5cXHQvLyBQYWludGVkIG9uY2UgcGVyIHBsYXllciwgaW4gdGhlaXIgcGFydCBvZiB0aGUgc2NyZWVuLlxcblxcdGNvbnN0IHNjZW5lOiBUZ2RQYWludGVyW10gPSBbXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJTa3lib3goY29udGV4dCwgeyBjYW1lcmE6IGNvbnRleHQuY2FtZXJhLCB0ZXh0dXJlOiBza3lib3ggfSksXFxuXFx0XFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGRlcHRoOiAxIH0pLFxcblxcdFxcdG5ldyBUZ2RQYWludGVyU3RhdGUoY29udGV4dCwge1xcblxcdFxcdFxcdGRlcHRoOiBcXFwibGVzc1xcXCIsXFxuXFx0XFx0XFx0Y3VsbDogXFxcImJhY2tcXFwiLFxcblxcdFxcdFxcdGNoaWxkcmVuOiBbc3V6YW5uZV0sXFxuXFx0XFx0fSksXFxuXFx0XVxcblxcdC8vIFRoZSBwbGF5ZXJzIGFyZSBmaXhlZCBvbmNlIHRoZSBnYW1lIGhhcyBzdGFydGVkLlxcblxcdGNvbnN0IHBsYXllcnMgPSBBcnJheS5mcm9tKGdhbWUucGxheWVycy52YWx1ZXMoKSlcXG5cXHRjb250ZXh0LmFkZChcXG5cXHRcXHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgY29sb3I6IFswLCAwLCAwLCAxXSwgZGVwdGg6IDEgfSksXFxuXFx0XFx0KHRpbWUsIGRlbHRhKSA9PiBwYWludFBsYXllcnMoY29udGV4dCwgcGxheWVycywgc2NlbmUsIHRpbWUsIGRlbHRhKSxcXG5cXHQpXFxuXFx0Y29udGV4dC5wbGF5KClcXG59XFxuXFxuZnVuY3Rpb24gcGFpbnRQbGF5ZXJzKFxcblxcdGNvbnRleHQ6IFRnZENvbnRleHQsXFxuXFx0cGxheWVyczogUGxheWVyW10sXFxuXFx0c2NlbmU6IFRnZFBhaW50ZXJbXSxcXG5cXHR0aW1lOiBudW1iZXIsXFxuXFx0ZGVsdGE6IG51bWJlcixcXG4pIHtcXG5cXHRwbGF5ZXJzLmZvckVhY2goKHBsYXllciwgc2xvdCkgPT4ge1xcblxcdFxcdGNvbnN0IHZpZXdwb3J0ID0gY29tcHV0ZVZpZXdwb3J0KFxcblxcdFxcdFxcdHNsb3QsXFxuXFx0XFx0XFx0cGxheWVycy5sZW5ndGgsXFxuXFx0XFx0XFx0Y29udGV4dC53aWR0aCxcXG5cXHRcXHRcXHRjb250ZXh0LmhlaWdodCxcXG5cXHRcXHQpXFxuXFx0XFx0Ly8gVmlld3BvcnQsIHNjaXNzb3IgYW5kIGNhbWVyYSBhc3BlY3QgcmF0aW8gYXJlIHJlc3RvcmVkIGFmdGVyd2FyZC5cXG5cXHRcXHRjb250ZXh0LnZpZXdwb3J0RXhlYygoKSA9PiB7XFxuXFx0XFx0XFx0Ly8gU2FtZSBwb2ludCBvZiB2aWV3IGFzIHRoZSBjYW1lcmEgb2YgdGhlIHBsYXllcidzIHBob25lLlxcblxcdFxcdFxcdGNvbnRleHQuY2FtZXJhLnRyYW5zZm8uc2V0T3JpZW50YXRpb24ocGxheWVyLnF1YXQpXFxuXFx0XFx0XFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxcblxcdFxcdFxcdGZvciAoY29uc3QgcGFpbnRlciBvZiBzY2VuZSkgcGFpbnRlci5wYWludCh0aW1lLCBkZWx0YSlcXG5cXHRcXHR9LCB2aWV3cG9ydClcXG5cXHR9KVxcbn1cXG5cXG4vKipcXG4gKiAxIHBsYXllcjogZnVsbCBzY3JlZW4uXFxuICogMiBwbGF5ZXJzOiB0d28gY29sdW1ucyAobGFuZHNjYXBlKSBvciB0d28gcm93cyAocG9ydHJhaXQpLlxcbiAqIDMgb3IgNCBwbGF5ZXJzOiBmb3VyIHF1YWRyYW50cy5cXG4gKiBXZWJHTCB2aWV3cG9ydHMgc3RhcnQgYXQgdGhlIGJvdHRvbSBsZWZ0IGNvcm5lci5cXG4gKi9cXG5mdW5jdGlvbiBjb21wdXRlVmlld3BvcnQoXFxuXFx0c2xvdDogbnVtYmVyLFxcblxcdGNvdW50OiBudW1iZXIsXFxuXFx0d2lkdGg6IG51bWJlcixcXG5cXHRoZWlnaHQ6IG51bWJlcixcXG4pIHtcXG5cXHRpZiAoY291bnQgPT09IDEpIHJldHVybiB7IHg6IDAsIHk6IDAsIHdpZHRoLCBoZWlnaHQgfVxcblxcblxcdGNvbnN0IHcgPSBNYXRoLmZsb29yKHdpZHRoIC8gMilcXG5cXHRjb25zdCBoID0gTWF0aC5mbG9vcihoZWlnaHQgLyAyKVxcblxcdGlmIChjb3VudCA9PT0gMikge1xcblxcdFxcdHJldHVybiB3aWR0aCA+PSBoZWlnaHRcXG5cXHRcXHRcXHQ/IHsgeDogc2xvdCAqIHcsIHk6IDAsIHdpZHRoOiB3LCBoZWlnaHQgfVxcblxcdFxcdFxcdDogeyB4OiAwLCB5OiAoMSAtIHNsb3QpICogaCwgd2lkdGgsIGhlaWdodDogaCB9XFxuXFx0fVxcblxcdGNvbnN0IGNvbCA9IHNsb3QgJSAyXFxuXFx0Y29uc3Qgcm93ID0gTWF0aC5mbG9vcihzbG90IC8gMilcXG5cXHRyZXR1cm4geyB4OiBjb2wgKiB3LCB5OiAoMSAtIHJvdykgKiBoLCB3aWR0aDogdywgaGVpZ2h0OiBoIH1cXG59XFxuXCJcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRGVtb0NvbnRhaW5lcigpIHtcbiAgICByZXR1cm4gPD5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJoYWxmLWxlZnRcIj48RGVtbyAvPjwvZGl2PlxuICAgICAgICA8RGVtb0NvZGUgZm9jdXM9e0ZPQ1VTfSBmdWxsPXtGVUxMfSAvPlxuICAgIDwvPlxufSIsImltcG9ydCB7XG5cdHR5cGUgQXJyYXlOdW1iZXI0LFxuXHRUZ2RDb21TZXJ2ZXIsXG5cdHR5cGUgVGdkQ29udGV4dCxcblx0VGdkR2VvbWV0cnlHbHRmLFxuXHRUZ2RNYXRlcmlhbE1pcnJvcixcblx0dHlwZSBUZ2RQYWludGVyLFxuXHRUZ2RQYWludGVyQ2xlYXIsXG5cdFRnZFBhaW50ZXJNZXNoLFxuXHRUZ2RQYWludGVyU2t5Ym94LFxuXHRUZ2RQYWludGVyU3RhdGUsXG5cdFRnZFRleHR1cmVDdWJlLFxuXHR0Z2RRUkNvZGVDcmVhdGUsXG59IGZyb20gXCJAdG9sb2tvYmFuL3RnZFwiXG5pbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgVmlldywgeyB0eXBlIEFzc2V0cyB9IGZyb20gXCJAL2NvbXBvbmVudHMvZGVtby9UZ2RcIlxuLy8gU3V6YW5uZSB3aXRoIGhvcm5zLiBPbmx5IHRoZSBnZW9tZXRyeSBvZiB0aGlzIGZpbGUgaXMgdXNlZC5cbmltcG9ydCBTdXphbm5lVVJMIGZyb20gXCJAL2Fzc2V0cy9tZXNoL3N1emFubmUtZ2xhc3MuZ2xiXCJcbmltcG9ydCBOZWdYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL25lZ1gud2VicFwiXG5pbXBvcnQgTmVnWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9uZWdZLndlYnBcIlxuaW1wb3J0IE5lZ1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvbmVnWi53ZWJwXCJcbmltcG9ydCBQb3NYIGZyb20gXCJAL2Fzc2V0cy9jdWJlbWFwLzEwMjQvd2FyZWhvdXNlL3Bvc1gud2VicFwiXG5pbXBvcnQgUG9zWSBmcm9tIFwiQC9hc3NldHMvY3ViZW1hcC8xMDI0L3dhcmVob3VzZS9wb3NZLndlYnBcIlxuaW1wb3J0IFBvc1ogZnJvbSBcIkAvYXNzZXRzL2N1YmVtYXAvMTAyNC93YXJlaG91c2UvcG9zWi53ZWJwXCJcbmltcG9ydCB7XG5cdGlzTWVzc2FnZVRvU2VydmVyLFxuXHRNQVhfUExBWUVSUyxcblx0dHlwZSBNZXNzYWdlVG9QbGF5ZXIsXG5cdHR5cGUgTWVzc2FnZVRvU2VydmVyLFxuXHRtYWtlUGxheWVyVXJsLFxufSBmcm9tIFwiLi4vX3Byb3RvY29sXCJcbmltcG9ydCBTdHlsZXMgZnJvbSBcIi4vc2VydmVyLm1vZHVsZS5jc3NcIlxuXG50eXBlIFNlcnZlciA9IFRnZENvbVNlcnZlcjxNZXNzYWdlVG9QbGF5ZXIsIE1lc3NhZ2VUb1NlcnZlcj5cblxuaW50ZXJmYWNlIFBsYXllciB7XG5cdGNsaWVudElkOiBzdHJpbmdcblx0bmlja25hbWU6IHN0cmluZ1xuXHRjb25uZWN0ZWQ6IGJvb2xlYW5cblx0cXVhdDogQXJyYXlOdW1iZXI0XG59XG5cbmludGVyZmFjZSBHYW1lIHtcblx0c2VydmVyOiBTZXJ2ZXJcblx0LyoqIFBsYXllcnMgd2hvIGhhdmUgc2VudCBhIG5pY2tuYW1lLCBpbiBvcmRlciBvZiBhcnJpdmFsLiAqL1xuXHRwbGF5ZXJzOiBNYXA8c3RyaW5nLCBQbGF5ZXI+XG5cdHN0YXJ0ZWQ6IGJvb2xlYW5cblx0LyoqIEFzayBSZWFjdCB0byByZW5kZXIgdGhlIHBsYXllcnMgYWdhaW4uICovXG5cdHJlZnJlc2goKTogdm9pZFxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vKCkge1xuXHRjb25zdCByZWZSb290ID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbClcblx0Y29uc3QgW2dhbWUsIHNldEdhbWVdID0gUmVhY3QudXNlU3RhdGU8R2FtZSB8IG51bGw+KG51bGwpXG5cdGNvbnN0IFt1cmwsIHNldFVybF0gPSBSZWFjdC51c2VTdGF0ZShcIlwiKVxuXHRjb25zdCBbcGxheWVycywgc2V0UGxheWVyc10gPSBSZWFjdC51c2VTdGF0ZTxQbGF5ZXJbXT4oW10pXG5cdGNvbnN0IFtzdGFydGVkLCBzZXRTdGFydGVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuXHRcdC8vICNiZWdpbiBDcmVhdGluZyB0aGUgc2VydmVyXG5cdFx0Y29uc3Qgc2VydmVyOiBTZXJ2ZXIgPSBuZXcgVGdkQ29tU2VydmVyKHtcblx0XHRcdG1lc3NhZ2VUeXBlR3VhcmQ6IGlzTWVzc2FnZVRvU2VydmVyLFxuXHRcdFx0Ly8gVGhlIHBob25lcyBqb2luIHdpdGggYSBxdWVyeTogdGhlIGFuc3dlciB0ZWxscyB0aGVtIGlmIHRoZWlyIG5pY2tuYW1lIGlzIGFjY2VwdGVkLlxuXHRcdFx0b25RdWVyeTogYXN5bmMgKHsgY2xpZW50SWQsIG1lc3NhZ2UgfSkgPT4gKHtcblx0XHRcdFx0bWVzc2FnZTogaGFuZGxlUXVlcnkoZ2FtZSwgY2xpZW50SWQsIG1lc3NhZ2UpLFxuXHRcdFx0fSksXG5cdFx0fSlcblx0XHRjb25zdCBnYW1lOiBHYW1lID0ge1xuXHRcdFx0c2VydmVyLFxuXHRcdFx0cGxheWVyczogbmV3IE1hcCgpLFxuXHRcdFx0c3RhcnRlZDogZmFsc2UsXG5cdFx0XHRyZWZyZXNoOiAoKSA9PiBzZXRQbGF5ZXJzKEFycmF5LmZyb20oZ2FtZS5wbGF5ZXJzLnZhbHVlcygpKSksXG5cdFx0fVxuXHRcdHNlcnZlci5ldmVudFJlYWR5LmFkZExpc3RlbmVyKCh7IGlkIH0pID0+IHNldFVybChtYWtlUGxheWVyVXJsKGlkKSkpXG5cdFx0c2VydmVyLmV2ZW50TWVzc2FnZS5hZGRMaXN0ZW5lcigoeyBjbGllbnRJZCwgbWVzc2FnZSB9KSA9PlxuXHRcdFx0aGFuZGxlTWVzc2FnZShnYW1lLCBjbGllbnRJZCwgbWVzc2FnZSksXG5cdFx0KVxuXHRcdHNlcnZlci5ldmVudENvbm5lY3QuYWRkTGlzdGVuZXIoKHsgY2xpZW50SWQgfSkgPT5cblx0XHRcdGhhbmRsZUNvbm5lY3QoZ2FtZSwgY2xpZW50SWQpLFxuXHRcdClcblx0XHRzZXJ2ZXIuZXZlbnREaXNjb25uZWN0LmFkZExpc3RlbmVyKCh7IGNsaWVudElkIH0pID0+XG5cdFx0XHRoYW5kbGVEaXNjb25uZWN0KGdhbWUsIGNsaWVudElkKSxcblx0XHQpXG5cdFx0c2VydmVyLmV2ZW50RXJyb3IuYWRkTGlzdGVuZXIoKGVycm9yKSA9PiBjb25zb2xlLndhcm4oZXJyb3IudGV4dCwgZXJyb3IpKVxuXHRcdC8vICNlbmRcblx0XHRzZXRHYW1lKGdhbWUpXG5cdFx0cmV0dXJuICgpID0+IHNlcnZlci5kZWxldGUoKVxuXHR9LCBbXSlcblx0Y29uc3QgaGFuZGxlU3RhcnQgPSAoKSA9PiB7XG5cdFx0aWYgKCFnYW1lKSByZXR1cm5cblxuXHRcdHN0YXJ0R2FtZShnYW1lKVxuXHRcdHNldFN0YXJ0ZWQodHJ1ZSlcblx0fVxuXHRjb25zdCBoYW5kbGVGdWxsc2NyZWVuID0gKCkgPT4gdm9pZCByZWZSb290LmN1cnJlbnQ/LnJlcXVlc3RGdWxsc2NyZWVuKClcblxuXHRyZXR1cm4gKFxuXHRcdDxkaXYgY2xhc3NOYW1lPXtTdHlsZXMuZGVtb30gcmVmPXtyZWZSb290fT5cblx0XHRcdHtzdGFydGVkICYmIGdhbWUgPyAoXG5cdFx0XHRcdDw+XG5cdFx0XHRcdFx0PFZpZXdcblx0XHRcdFx0XHRcdGZ1bGxzY3JlZW5cblx0XHRcdFx0XHRcdGFzc2V0cz17eyBnbGI6IHsgc3V6YW5uZTogU3V6YW5uZVVSTCB9IH19XG5cdFx0XHRcdFx0XHRvblJlYWR5PXsoY29udGV4dCwgYXNzZXRzKSA9PiBpbml0R2FtZShjb250ZXh0LCBhc3NldHMsIGdhbWUpfVxuXHRcdFx0XHRcdC8+XG5cdFx0XHRcdFx0PGRpdiBjbGFzc05hbWU9e1N0eWxlcy5vdmVybGF5fSBkYXRhLWNvdW50PXtwbGF5ZXJzLmxlbmd0aH0+XG5cdFx0XHRcdFx0XHR7cGxheWVycy5tYXAoKHBsYXllcikgPT4gKFxuXHRcdFx0XHRcdFx0XHQ8ZGl2IGtleT17cGxheWVyLmNsaWVudElkfT5cblx0XHRcdFx0XHRcdFx0XHQ8c3BhbiBjbGFzc05hbWU9e1N0eWxlcy5uaWNrbmFtZX0+e3BsYXllci5uaWNrbmFtZX08L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0eyFwbGF5ZXIuY29ubmVjdGVkICYmIChcblx0XHRcdFx0XHRcdFx0XHRcdDxzcGFuIGNsYXNzTmFtZT17U3R5bGVzLmxlZnR9PlxuXHRcdFx0XHRcdFx0XHRcdFx0XHR7YCR7cGxheWVyLm5pY2tuYW1lfSBoYXMgbGVmdGB9XG5cdFx0XHRcdFx0XHRcdFx0XHQ8L3NwYW4+XG5cdFx0XHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0XHQpKX1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0PC8+XG5cdFx0XHQpIDogKFxuXHRcdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLmxvYmJ5fT5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLnFyY29kZX0+XG5cdFx0XHRcdFx0XHR7dXJsID8gKFxuXHRcdFx0XHRcdFx0XHQ8PlxuXHRcdFx0XHRcdFx0XHRcdDxRUkNvZGUgdXJsPXt1cmx9IC8+XG5cdFx0XHRcdFx0XHRcdFx0PGEgaHJlZj17dXJsfSB0YXJnZXQ9XCJfYmxhbmtcIiByZWw9XCJub3JlZmVycmVyXCI+XG5cdFx0XHRcdFx0XHRcdFx0XHRPcGVuIHRoZSBwbGF5ZXIgcGFnZVxuXHRcdFx0XHRcdFx0XHRcdDwvYT5cblx0XHRcdFx0XHRcdFx0PC8+XG5cdFx0XHRcdFx0XHQpIDogKFxuXHRcdFx0XHRcdFx0XHQ8cD5Kb2luaW5nIHRoZSBzaWduYWxpbmcgc2VydmVyLi4uPC9wPlxuXHRcdFx0XHRcdFx0KX1cblx0XHRcdFx0XHQ8L2Rpdj5cblx0XHRcdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGVzLnBsYXllcnN9PlxuXHRcdFx0XHRcdFx0PGgyPlxuXHRcdFx0XHRcdFx0XHRQbGF5ZXJzICh7cGxheWVycy5sZW5ndGh9L3tNQVhfUExBWUVSU30pXG5cdFx0XHRcdFx0XHQ8L2gyPlxuXHRcdFx0XHRcdFx0e3BsYXllcnMubGVuZ3RoID09PSAwID8gKFxuXHRcdFx0XHRcdFx0XHQ8cD5TY2FuIHRoZSBRUiBDb2RlIHdpdGggeW91ciBwaG9uZSB0byBqb2luLjwvcD5cblx0XHRcdFx0XHRcdCkgOiAoXG5cdFx0XHRcdFx0XHRcdDx1bD5cblx0XHRcdFx0XHRcdFx0XHR7cGxheWVycy5tYXAoKHBsYXllcikgPT4gKFxuXHRcdFx0XHRcdFx0XHRcdFx0PGxpIGtleT17cGxheWVyLmNsaWVudElkfT57cGxheWVyLm5pY2tuYW1lfTwvbGk+XG5cdFx0XHRcdFx0XHRcdFx0KSl9XG5cdFx0XHRcdFx0XHRcdDwvdWw+XG5cdFx0XHRcdFx0XHQpfVxuXHRcdFx0XHRcdFx0PFZpZXdCdXR0b24gZW5hYmxlZD17cGxheWVycy5sZW5ndGggPiAwfSBvbkNsaWNrPXtoYW5kbGVTdGFydH0+XG5cdFx0XHRcdFx0XHRcdFN0YXJ0XG5cdFx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdDwvZGl2PlxuXHRcdFx0KX1cblx0XHRcdDxidXR0b25cblx0XHRcdFx0Y2xhc3NOYW1lPXtTdHlsZXMuZnVsbHNjcmVlbn1cblx0XHRcdFx0dHlwZT1cImJ1dHRvblwiXG5cdFx0XHRcdG9uQ2xpY2s9e2hhbmRsZUZ1bGxzY3JlZW59XG5cdFx0XHQ+XG5cdFx0XHRcdEZ1bGxzY3JlZW5cblx0XHRcdDwvYnV0dG9uPlxuXHRcdDwvZGl2PlxuXHQpXG59XG5cbmZ1bmN0aW9uIFFSQ29kZSh7IHVybCB9OiB7IHVybDogc3RyaW5nIH0pIHtcblx0Y29uc3QgcmVmQ29udGFpbmVyID0gUmVhY3QudXNlUmVmPEhUTUxEaXZFbGVtZW50IHwgbnVsbD4obnVsbClcblx0UmVhY3QudXNlRWZmZWN0KCgpID0+IHtcblx0XHRyZWZDb250YWluZXIuY3VycmVudD8ucmVwbGFjZUNoaWxkcmVuKFxuXHRcdFx0dGdkUVJDb2RlQ3JlYXRlKHVybCwgeyBzaXplOiA1MTIsIG1hcmdpbjogMiB9KSxcblx0XHQpXG5cdH0sIFt1cmxdKVxuXHRyZXR1cm4gPGRpdiBjbGFzc05hbWU9e1N0eWxlcy5jb2RlfSByZWY9e3JlZkNvbnRhaW5lcn0gLz5cbn1cblxuLy8gI2JlZ2luIGhhbmRsZU1lc3NhZ2UoKVxuZnVuY3Rpb24gaGFuZGxlTWVzc2FnZShnYW1lOiBHYW1lLCBjbGllbnRJZDogc3RyaW5nLCBtZXNzYWdlOiBNZXNzYWdlVG9TZXJ2ZXIpIHtcblx0aWYgKG1lc3NhZ2UudHlwZSAhPT0gXCJvcmllbnRhdGlvblwiKSByZXR1cm5cblxuXHQvLyBUaGUgcGFpbnRlciByZWFkcyBpdCBhdCBldmVyeSBmcmFtZS5cblx0Y29uc3QgcGxheWVyID0gZ2FtZS5wbGF5ZXJzLmdldChjbGllbnRJZClcblx0aWYgKHBsYXllcikgcGxheWVyLnF1YXQgPSBtZXNzYWdlLnF1YXRcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGhhbmRsZVF1ZXJ5KClcbi8qKlxuICogQW5zd2VyIHRoZSBgam9pbmAgcXVlcnkgb2YgYSBwaG9uZS5cbiAqIEEgcmVmdXNlZCBwaG9uZSBzdGF5cyBjb25uZWN0ZWQgYW5kIGNhbiB0cnkgYW5vdGhlciBuaWNrbmFtZS5cbiAqL1xuZnVuY3Rpb24gaGFuZGxlUXVlcnkoXG5cdGdhbWU6IEdhbWUsXG5cdGNsaWVudElkOiBzdHJpbmcsXG5cdG1lc3NhZ2U6IE1lc3NhZ2VUb1NlcnZlcixcbik6IE1lc3NhZ2VUb1BsYXllciB7XG5cdGNvbnN0IHsgc2VydmVyLCBwbGF5ZXJzIH0gPSBnYW1lXG5cdC8vIE9ubHkgYGpvaW5gIGlzIHNlbnQgYXMgYSBxdWVyeS5cblx0aWYgKG1lc3NhZ2UudHlwZSAhPT0gXCJqb2luXCIpIHtcblx0XHRyZXR1cm4geyB0eXBlOiBcImpvaW4tYW5zd2VyXCIsIGFjY2VwdGVkOiBmYWxzZSwgcmVhc29uOiBcInN0YXJ0ZWRcIiB9XG5cdH1cblxuXHRjb25zdCBuaWNrbmFtZSA9IG1lc3NhZ2Uubmlja25hbWUudHJpbSgpLnNsaWNlKDAsIDE2KSB8fCBcIkFub255bW91c1wiXG5cdGlmIChpc05pY2tuYW1lVGFrZW4ocGxheWVycywgY2xpZW50SWQsIG5pY2tuYW1lKSkge1xuXHRcdHJldHVybiB7IHR5cGU6IFwiam9pbi1hbnN3ZXJcIiwgYWNjZXB0ZWQ6IGZhbHNlLCByZWFzb246IFwidGFrZW5cIiB9XG5cdH1cblxuXHRjb25zdCBwbGF5ZXIgPSBwbGF5ZXJzLmdldChjbGllbnRJZClcblx0aWYgKHBsYXllcikge1xuXHRcdC8vIEEga25vd24gcGxheWVyIGNvbWluZyBiYWNrIChhZnRlciBhIHJlY29ubmVjdGlvbiBvciBhIHJlbG9hZCBvZiB0aGUgcGhvbmUgcGFnZSkuXG5cdFx0cGxheWVyLm5pY2tuYW1lID0gbmlja25hbWVcblx0XHRwbGF5ZXIuY29ubmVjdGVkID0gdHJ1ZVxuXHR9IGVsc2UgaWYgKGdhbWUuc3RhcnRlZCkge1xuXHRcdHJldHVybiB7IHR5cGU6IFwiam9pbi1hbnN3ZXJcIiwgYWNjZXB0ZWQ6IGZhbHNlLCByZWFzb246IFwic3RhcnRlZFwiIH1cblx0fSBlbHNlIGlmIChwbGF5ZXJzLnNpemUgPj0gTUFYX1BMQVlFUlMpIHtcblx0XHRyZXR1cm4geyB0eXBlOiBcImpvaW4tYW5zd2VyXCIsIGFjY2VwdGVkOiBmYWxzZSwgcmVhc29uOiBcImZ1bGxcIiB9XG5cdH0gZWxzZSB7XG5cdFx0cGxheWVycy5zZXQoY2xpZW50SWQsIHtcblx0XHRcdGNsaWVudElkLFxuXHRcdFx0bmlja25hbWUsXG5cdFx0XHRjb25uZWN0ZWQ6IHRydWUsXG5cdFx0XHRxdWF0OiBbMCwgMCwgMCwgMV0sXG5cdFx0fSlcblx0fVxuXHRpZiAoZ2FtZS5zdGFydGVkKSB7XG5cdFx0Ly8gSXQgY2FuIGFycml2ZSBiZWZvcmUgdGhlIGFuc3dlcjogdGhlIHBob25lIGhhbmRsZXMgYm90aCBvcmRlcnMuXG5cdFx0dm9pZCBzZXJ2ZXIuc2VuZE1lc3NhZ2UoeyBjbGllbnRJZCwgbWVzc2FnZTogeyB0eXBlOiBcInN0YXJ0XCIgfSB9KVxuXHR9XG5cdGdhbWUucmVmcmVzaCgpXG5cdHJldHVybiB7IHR5cGU6IFwiam9pbi1hbnN3ZXJcIiwgYWNjZXB0ZWQ6IHRydWUsIG5pY2tuYW1lIH1cbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGlzTmlja25hbWVUYWtlbigpXG4vKiogTmlja25hbWVzIGFyZSBjb21wYXJlZCB3aXRob3V0IGNhc2U6IFwiQWxpY2VcIiBhbmQgXCJhbGljZVwiIGFyZSB0aGUgc2FtZSBwbGF5ZXIuICovXG5mdW5jdGlvbiBpc05pY2tuYW1lVGFrZW4oXG5cdHBsYXllcnM6IE1hcDxzdHJpbmcsIFBsYXllcj4sXG5cdGNsaWVudElkOiBzdHJpbmcsXG5cdG5pY2tuYW1lOiBzdHJpbmcsXG4pOiBib29sZWFuIHtcblx0Y29uc3QgbmFtZSA9IG5pY2tuYW1lLnRvTG93ZXJDYXNlKClcblx0Zm9yIChjb25zdCBwbGF5ZXIgb2YgcGxheWVycy52YWx1ZXMoKSkge1xuXHRcdGlmIChwbGF5ZXIuY2xpZW50SWQgIT09IGNsaWVudElkICYmIHBsYXllci5uaWNrbmFtZS50b0xvd2VyQ2FzZSgpID09PSBuYW1lKSB7XG5cdFx0XHRyZXR1cm4gdHJ1ZVxuXHRcdH1cblx0fVxuXHRyZXR1cm4gZmFsc2Vcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIGhhbmRsZUNvbm5lY3QoKVxuZnVuY3Rpb24gaGFuZGxlQ29ubmVjdChnYW1lOiBHYW1lLCBjbGllbnRJZDogc3RyaW5nKSB7XG5cdC8vIEJlZm9yZSB0aGUgbmlja25hbWUsIGEgY29ubmVjdGVkIHBob25lIGlzIG5vdCBhIHBsYXllciB5ZXQuXG5cdGNvbnN0IHBsYXllciA9IGdhbWUucGxheWVycy5nZXQoY2xpZW50SWQpXG5cdGlmICghcGxheWVyKSByZXR1cm5cblxuXHRwbGF5ZXIuY29ubmVjdGVkID0gdHJ1ZVxuXHRnYW1lLnJlZnJlc2goKVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gaGFuZGxlRGlzY29ubmVjdCgpXG5mdW5jdGlvbiBoYW5kbGVEaXNjb25uZWN0KGdhbWU6IEdhbWUsIGNsaWVudElkOiBzdHJpbmcpIHtcblx0Y29uc3QgcGxheWVyID0gZ2FtZS5wbGF5ZXJzLmdldChjbGllbnRJZClcblx0aWYgKCFwbGF5ZXIpIHJldHVyblxuXG5cdGlmIChnYW1lLnN0YXJ0ZWQpIHBsYXllci5jb25uZWN0ZWQgPSBmYWxzZVxuXHRlbHNlIGdhbWUucGxheWVycy5kZWxldGUoY2xpZW50SWQpXG5cdGdhbWUucmVmcmVzaCgpXG59XG4vLyAjZW5kXG5cbi8vICNiZWdpbiBzdGFydEdhbWUoKVxuZnVuY3Rpb24gc3RhcnRHYW1lKGdhbWU6IEdhbWUpIHtcblx0Y29uc3QgeyBzZXJ2ZXIsIHBsYXllcnMgfSA9IGdhbWVcblx0Z2FtZS5zdGFydGVkID0gdHJ1ZVxuXHQvLyBPbmx5IHRoZSBjbGllbnRzIGFscmVhZHkga25vd24gY2FuIChyZSljb25uZWN0IG5vdy5cblx0c2VydmVyLmxvY2soKVxuXHQvLyBQaG9uZXMgY29ubmVjdGVkIHdpdGhvdXQgYSBuaWNrbmFtZSB3aWxsIG5vdCBwbGF5LlxuXHRmb3IgKGNvbnN0IGNsaWVudElkIG9mIHNlcnZlci5saXN0Q2xpZW50cygpKSB7XG5cdFx0aWYgKCFwbGF5ZXJzLmhhcyhjbGllbnRJZCkpIHNlcnZlci5kaXNjb25uZWN0KGNsaWVudElkKVxuXHR9XG5cdHZvaWQgc2VydmVyLnNlbmRNZXNzYWdlKHsgbWVzc2FnZTogeyB0eXBlOiBcInN0YXJ0XCIgfSB9KVxuXHRnYW1lLnJlZnJlc2goKVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gaW5pdEdhbWUoKVxuZnVuY3Rpb24gaW5pdEdhbWUoY29udGV4dDogVGdkQ29udGV4dCwgYXNzZXRzOiBBc3NldHMsIGdhbWU6IEdhbWUpIHtcblx0Y29uc3Qgc2t5Ym94ID0gVGdkVGV4dHVyZUN1YmUubGF6eUxvYWQoY29udGV4dCwge1xuXHRcdHNpemU6IDEwMjQsXG5cdFx0cG9zWDogUG9zWCxcblx0XHRwb3NZOiBQb3NZLFxuXHRcdHBvc1o6IFBvc1osXG5cdFx0bmVnWDogTmVnWCxcblx0XHRuZWdZOiBOZWdZLFxuXHRcdG5lZ1o6IE5lZ1osXG5cdH0pXG5cdGNvbnN0IHN1emFubmUgPSBuZXcgVGdkUGFpbnRlck1lc2goY29udGV4dCwge1xuXHRcdGdlb21ldHJ5OiBuZXcgVGdkR2VvbWV0cnlHbHRmKHsgZGF0YTogYXNzZXRzLmdsYi5zdXphbm5lIH0pLFxuXHRcdG1hdGVyaWFsOiBuZXcgVGdkTWF0ZXJpYWxNaXJyb3Ioe1xuXHRcdFx0c2t5Ym94LFxuXHRcdFx0cm91Z2huZXNzOiAwLjI1LFxuXHRcdFx0dGludDogXCIjZGRlXCIsXG5cdFx0fSksXG5cdFx0Ly8gVGhlIGhvcm5zIG1ha2UgdGhlIG1vZGVsIHRhbGxlcjogY2VudGVyIGl0IG9uIHRoZSB0YXJnZXQgb2YgdGhlIGNhbWVyYS5cblx0XHR0cmFuc2ZvOiB7IHBvc2l0aW9uOiBbMCwgLTAuMywgMF0gfSxcblx0fSlcblx0Ly8gUGFpbnRlZCBvbmNlIHBlciBwbGF5ZXIsIGluIHRoZWlyIHBhcnQgb2YgdGhlIHNjcmVlbi5cblx0Y29uc3Qgc2NlbmU6IFRnZFBhaW50ZXJbXSA9IFtcblx0XHRuZXcgVGdkUGFpbnRlclNreWJveChjb250ZXh0LCB7IGNhbWVyYTogY29udGV4dC5jYW1lcmEsIHRleHR1cmU6IHNreWJveCB9KSxcblx0XHRuZXcgVGdkUGFpbnRlckNsZWFyKGNvbnRleHQsIHsgZGVwdGg6IDEgfSksXG5cdFx0bmV3IFRnZFBhaW50ZXJTdGF0ZShjb250ZXh0LCB7XG5cdFx0XHRkZXB0aDogXCJsZXNzXCIsXG5cdFx0XHRjdWxsOiBcImJhY2tcIixcblx0XHRcdGNoaWxkcmVuOiBbc3V6YW5uZV0sXG5cdFx0fSksXG5cdF1cblx0Ly8gVGhlIHBsYXllcnMgYXJlIGZpeGVkIG9uY2UgdGhlIGdhbWUgaGFzIHN0YXJ0ZWQuXG5cdGNvbnN0IHBsYXllcnMgPSBBcnJheS5mcm9tKGdhbWUucGxheWVycy52YWx1ZXMoKSlcblx0Y29udGV4dC5hZGQoXG5cdFx0bmV3IFRnZFBhaW50ZXJDbGVhcihjb250ZXh0LCB7IGNvbG9yOiBbMCwgMCwgMCwgMV0sIGRlcHRoOiAxIH0pLFxuXHRcdCh0aW1lLCBkZWx0YSkgPT4gcGFpbnRQbGF5ZXJzKGNvbnRleHQsIHBsYXllcnMsIHNjZW5lLCB0aW1lLCBkZWx0YSksXG5cdClcblx0Y29udGV4dC5wbGF5KClcbn1cbi8vICNlbmRcblxuLy8gI2JlZ2luIHBhaW50UGxheWVycygpXG5mdW5jdGlvbiBwYWludFBsYXllcnMoXG5cdGNvbnRleHQ6IFRnZENvbnRleHQsXG5cdHBsYXllcnM6IFBsYXllcltdLFxuXHRzY2VuZTogVGdkUGFpbnRlcltdLFxuXHR0aW1lOiBudW1iZXIsXG5cdGRlbHRhOiBudW1iZXIsXG4pIHtcblx0cGxheWVycy5mb3JFYWNoKChwbGF5ZXIsIHNsb3QpID0+IHtcblx0XHRjb25zdCB2aWV3cG9ydCA9IGNvbXB1dGVWaWV3cG9ydChcblx0XHRcdHNsb3QsXG5cdFx0XHRwbGF5ZXJzLmxlbmd0aCxcblx0XHRcdGNvbnRleHQud2lkdGgsXG5cdFx0XHRjb250ZXh0LmhlaWdodCxcblx0XHQpXG5cdFx0Ly8gVmlld3BvcnQsIHNjaXNzb3IgYW5kIGNhbWVyYSBhc3BlY3QgcmF0aW8gYXJlIHJlc3RvcmVkIGFmdGVyd2FyZC5cblx0XHRjb250ZXh0LnZpZXdwb3J0RXhlYygoKSA9PiB7XG5cdFx0XHQvLyBTYW1lIHBvaW50IG9mIHZpZXcgYXMgdGhlIGNhbWVyYSBvZiB0aGUgcGxheWVyJ3MgcGhvbmUuXG5cdFx0XHRjb250ZXh0LmNhbWVyYS50cmFuc2ZvLnNldE9yaWVudGF0aW9uKHBsYXllci5xdWF0KVxuXHRcdFx0Y29udGV4dC5jYW1lcmEuZml0U3BhY2VBdFRhcmdldCg0LCA0KVxuXHRcdFx0Zm9yIChjb25zdCBwYWludGVyIG9mIHNjZW5lKSBwYWludGVyLnBhaW50KHRpbWUsIGRlbHRhKVxuXHRcdH0sIHZpZXdwb3J0KVxuXHR9KVxufVxuLy8gI2VuZFxuXG4vLyAjYmVnaW4gY29tcHV0ZVZpZXdwb3J0KClcbi8qKlxuICogMSBwbGF5ZXI6IGZ1bGwgc2NyZWVuLlxuICogMiBwbGF5ZXJzOiB0d28gY29sdW1ucyAobGFuZHNjYXBlKSBvciB0d28gcm93cyAocG9ydHJhaXQpLlxuICogMyBvciA0IHBsYXllcnM6IGZvdXIgcXVhZHJhbnRzLlxuICogV2ViR0wgdmlld3BvcnRzIHN0YXJ0IGF0IHRoZSBib3R0b20gbGVmdCBjb3JuZXIuXG4gKi9cbmZ1bmN0aW9uIGNvbXB1dGVWaWV3cG9ydChcblx0c2xvdDogbnVtYmVyLFxuXHRjb3VudDogbnVtYmVyLFxuXHR3aWR0aDogbnVtYmVyLFxuXHRoZWlnaHQ6IG51bWJlcixcbikge1xuXHRpZiAoY291bnQgPT09IDEpIHJldHVybiB7IHg6IDAsIHk6IDAsIHdpZHRoLCBoZWlnaHQgfVxuXG5cdGNvbnN0IHcgPSBNYXRoLmZsb29yKHdpZHRoIC8gMilcblx0Y29uc3QgaCA9IE1hdGguZmxvb3IoaGVpZ2h0IC8gMilcblx0aWYgKGNvdW50ID09PSAyKSB7XG5cdFx0cmV0dXJuIHdpZHRoID49IGhlaWdodFxuXHRcdFx0PyB7IHg6IHNsb3QgKiB3LCB5OiAwLCB3aWR0aDogdywgaGVpZ2h0IH1cblx0XHRcdDogeyB4OiAwLCB5OiAoMSAtIHNsb3QpICogaCwgd2lkdGgsIGhlaWdodDogaCB9XG5cdH1cblx0Y29uc3QgY29sID0gc2xvdCAlIDJcblx0Y29uc3Qgcm93ID0gTWF0aC5mbG9vcihzbG90IC8gMilcblx0cmV0dXJuIHsgeDogY29sICogdywgeTogKDEgLSByb3cpICogaCwgd2lkdGg6IHcsIGhlaWdodDogaCB9XG59XG4vLyAjZW5kXG4iLCJpbXBvcnQgeyBWaWV3QnV0dG9uIH0gZnJvbSBcIkB0b2xva29iYW4vdWlcIlxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgQ29kZVZpZXdlciBmcm9tIFwiLi4vQ29kZVZpZXdlclwiXG5pbXBvcnQgU3R5bGUgZnJvbSBcIi4vRGVtb0NvZGUubW9kdWxlLmNzc1wiXG5cbi8qKlxuICogTXVzdCBtYXRjaCB0aGUgc21hbGwgc2NyZWVuIGJyZWFrcG9pbnQgb2YgYEFydGljbGVMYXlvdXQubW9kdWxlLmNzc2AuXG4gKi9cbmNvbnN0IFNNQUxMX1NDUkVFTiA9IFwiKHdpZHRoIDw9IDY0MHB4KVwiXG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVtb0NvZGVQcm9wcyB7XG5cdC8qKiBDb2RlIHJlZ2lvbnMgdG8gc2hvdyBieSBkZWZhdWx0LiAqL1xuXHRmb2N1czogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPlxuXHQvKiogVGhlIHdob2xlIGNvZGUgb2YgdGhlIGRlbW8uICovXG5cdGZ1bGw6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJpZ2h0IGhhbGYgb2YgYSBkZW1vOiB0aGUgY29kZSB2aWV3ZXIuXG4gKiBPbiBzbWFsbCBzY3JlZW5zLCB0aGUgY29kZSBpcyBjb2xsYXBzZWQgYnkgZGVmYXVsdCB0byBrZWVwIHRoZSBkZW1vXG4gKiB2aXNpYmxlIHdpdGhvdXQgc2Nyb2xsaW5nLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBEZW1vQ29kZSh7IGZvY3VzLCBmdWxsIH06IERlbW9Db2RlUHJvcHMpIHtcblx0Y29uc3Qgc21hbGwgPSB1c2VNZWRpYVF1ZXJ5KFNNQUxMX1NDUkVFTilcblx0Y29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSBSZWFjdC51c2VTdGF0ZSgoKSA9PiAhbWF0Y2hlcyhTTUFMTF9TQ1JFRU4pKVxuXHRjb25zdCBbc2hvd0Z1bGwsIHNldFNob3dGdWxsXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxuXHRjb25zdCB2aXNpYmxlID0gZXhwYW5kZWQgfHwgIXNtYWxsXG5cdHJldHVybiAoXG5cdFx0PGRpdiBjbGFzc05hbWU9e2BoYWxmLXJpZ2h0ICR7U3R5bGUuRGVtb0NvZGV9YH0+XG5cdFx0XHQ8ZGl2IGNsYXNzTmFtZT17U3R5bGUuYnV0dG9uc30+XG5cdFx0XHRcdHtzbWFsbCAmJiAoXG5cdFx0XHRcdFx0PFZpZXdCdXR0b24gdmFyaWFudD1cImVsZXZhdGVkXCIgb25DbGljaz17KCkgPT4gc2V0RXhwYW5kZWQoIWV4cGFuZGVkKX0+XG5cdFx0XHRcdFx0XHR7ZXhwYW5kZWQgPyBcIkhpZGUgY29kZVwiIDogXCJTaG93IGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHRcdHt2aXNpYmxlICYmIChcblx0XHRcdFx0XHQ8Vmlld0J1dHRvbiB2YXJpYW50PVwiZWxldmF0ZWRcIiBvbkNsaWNrPXsoKSA9PiBzZXRTaG93RnVsbCghc2hvd0Z1bGwpfT5cblx0XHRcdFx0XHRcdHtzaG93RnVsbCA/IFwiU2hvdyBjb2RlIGRldGFpbHNcIiA6IFwiU2hvdyBmdWxsIGNvZGVcIn1cblx0XHRcdFx0XHQ8L1ZpZXdCdXR0b24+XG5cdFx0XHRcdCl9XG5cdFx0XHQ8L2Rpdj5cblx0XHRcdHt2aXNpYmxlICYmIDxDb2RlVmlld2VyIGxhbmd1YWdlPVwidHN4XCIgdmFsdWU9e3Nob3dGdWxsID8gZnVsbCA6IGZvY3VzfSAvPn1cblx0XHQ8L2Rpdj5cblx0KVxufVxuXG5mdW5jdGlvbiBtYXRjaGVzKHF1ZXJ5OiBzdHJpbmcpOiBib29sZWFuIHtcblx0cmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiYgd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpLm1hdGNoZXNcbn1cblxuZnVuY3Rpb24gdXNlTWVkaWFRdWVyeShxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG5cdHJldHVybiBSZWFjdC51c2VTeW5jRXh0ZXJuYWxTdG9yZShcblx0XHQob25DaGFuZ2UpID0+IHtcblx0XHRcdGNvbnN0IG1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWEocXVlcnkpXG5cdFx0XHRtZWRpYS5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIG9uQ2hhbmdlKVxuXHRcdFx0cmV0dXJuICgpID0+IG1lZGlhLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgb25DaGFuZ2UpXG5cdFx0fSxcblx0XHQoKSA9PiBtYXRjaGVzKHF1ZXJ5KSxcblx0KVxufVxuIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCIuL0RlbW9Db2RlXCJcbiIsIiIsIi8qKlxuICogQGltcG9ydCB7TURYQ29tcG9uZW50c30gZnJvbSAnbWR4L3R5cGVzLmpzJ1xuICogQGltcG9ydCB7Q29tcG9uZW50LCBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZX0gZnJvbSAncmVhY3QnXG4gKi9cblxuLyoqXG4gKiBAY2FsbGJhY2sgTWVyZ2VDb21wb25lbnRzXG4gKiAgIEN1c3RvbSBtZXJnZSBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59IGN1cnJlbnRDb21wb25lbnRzXG4gKiAgIEN1cnJlbnQgY29tcG9uZW50cyBmcm9tIHRoZSBjb250ZXh0LlxuICogQHJldHVybnMge01EWENvbXBvbmVudHN9XG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cy5cbiAqXG4gKiBAdHlwZWRlZiBQcm9wc1xuICogICBDb25maWd1cmF0aW9uIGZvciBgTURYUHJvdmlkZXJgLlxuICogQHByb3BlcnR5IHtSZWFjdE5vZGUgfCBudWxsIHwgdW5kZWZpbmVkfSBbY2hpbGRyZW5dXG4gKiAgIENoaWxkcmVuIChvcHRpb25hbCkuXG4gKiBAcHJvcGVydHkge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+IHwgTWVyZ2VDb21wb25lbnRzIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2NvbXBvbmVudHNdXG4gKiAgIEFkZGl0aW9uYWwgY29tcG9uZW50cyB0byB1c2Ugb3IgYSBmdW5jdGlvbiB0aGF0IGNyZWF0ZXMgdGhlbSAob3B0aW9uYWwpLlxuICogQHByb3BlcnR5IHtib29sZWFuIHwgbnVsbCB8IHVuZGVmaW5lZH0gW2Rpc2FibGVQYXJlbnRDb250ZXh0PWZhbHNlXVxuICogICBUdXJuIG9mZiBvdXRlciBjb21wb25lbnQgY29udGV4dCAoZGVmYXVsdDogYGZhbHNlYCkuXG4gKi9cblxuaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuXG4vKiogQHR5cGUge1JlYWRvbmx5PE1EWENvbXBvbmVudHM+fSAqL1xuY29uc3QgZW1wdHlDb21wb25lbnRzID0ge31cblxuY29uc3QgTURYQ29udGV4dCA9IFJlYWN0LmNyZWF0ZUNvbnRleHQoZW1wdHlDb21wb25lbnRzKVxuXG4vKipcbiAqIEdldCBjdXJyZW50IGNvbXBvbmVudHMgZnJvbSB0aGUgTURYIENvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxNRFhDb21wb25lbnRzPiB8IE1lcmdlQ29tcG9uZW50cyB8IG51bGwgfCB1bmRlZmluZWR9IFtjb21wb25lbnRzXVxuICogICBBZGRpdGlvbmFsIGNvbXBvbmVudHMgdG8gdXNlIG9yIGEgZnVuY3Rpb24gdGhhdCBjcmVhdGVzIHRoZW0gKG9wdGlvbmFsKS5cbiAqIEByZXR1cm5zIHtNRFhDb21wb25lbnRzfVxuICogICBDdXJyZW50IGNvbXBvbmVudHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNRFhDb21wb25lbnRzKGNvbXBvbmVudHMpIHtcbiAgY29uc3QgY29udGV4dENvbXBvbmVudHMgPSBSZWFjdC51c2VDb250ZXh0KE1EWENvbnRleHQpXG5cbiAgLy8gTWVtb2l6ZSB0byBhdm9pZCB1bm5lY2Vzc2FyeSB0b3AtbGV2ZWwgY29udGV4dCBjaGFuZ2VzXG4gIHJldHVybiBSZWFjdC51c2VNZW1vKFxuICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgIC8vIEN1c3RvbSBtZXJnZSB2aWEgYSBmdW5jdGlvbiBwcm9wXG4gICAgICBpZiAodHlwZW9mIGNvbXBvbmVudHMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIGNvbXBvbmVudHMoY29udGV4dENvbXBvbmVudHMpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7Li4uY29udGV4dENvbXBvbmVudHMsIC4uLmNvbXBvbmVudHN9XG4gICAgfSxcbiAgICBbY29udGV4dENvbXBvbmVudHMsIGNvbXBvbmVudHNdXG4gIClcbn1cblxuLyoqXG4gKiBQcm92aWRlciBmb3IgTURYIGNvbnRleHQuXG4gKlxuICogQHBhcmFtIHtSZWFkb25seTxQcm9wcz59IHByb3BlcnRpZXNcbiAqICAgUHJvcGVydGllcy5cbiAqIEByZXR1cm5zIHtSZWFjdEVsZW1lbnR9XG4gKiAgIEVsZW1lbnQuXG4gKiBAc2F0aXNmaWVzIHtDb21wb25lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBNRFhQcm92aWRlcihwcm9wZXJ0aWVzKSB7XG4gIC8qKiBAdHlwZSB7UmVhZG9ubHk8TURYQ29tcG9uZW50cz59ICovXG4gIGxldCBhbGxDb21wb25lbnRzXG5cbiAgaWYgKHByb3BlcnRpZXMuZGlzYWJsZVBhcmVudENvbnRleHQpIHtcbiAgICBhbGxDb21wb25lbnRzID1cbiAgICAgIHR5cGVvZiBwcm9wZXJ0aWVzLmNvbXBvbmVudHMgPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBwcm9wZXJ0aWVzLmNvbXBvbmVudHMoZW1wdHlDb21wb25lbnRzKVxuICAgICAgICA6IHByb3BlcnRpZXMuY29tcG9uZW50cyB8fCBlbXB0eUNvbXBvbmVudHNcbiAgfSBlbHNlIHtcbiAgICBhbGxDb21wb25lbnRzID0gdXNlTURYQ29tcG9uZW50cyhwcm9wZXJ0aWVzLmNvbXBvbmVudHMpXG4gIH1cblxuICByZXR1cm4gUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICBNRFhDb250ZXh0LlByb3ZpZGVyLFxuICAgIHt2YWx1ZTogYWxsQ29tcG9uZW50c30sXG4gICAgcHJvcGVydGllcy5jaGlsZHJlblxuICApXG59XG4iXSwibmFtZXMiOlsiTUFYX1BMQVlFUlMiLCJpc01lc3NhZ2VUb1NlcnZlciIsImRhdGEiLCJfdHlwZV9vZiIsInR5cGUiLCJuaWNrbmFtZSIsInF1YXQiLCJBcnJheSIsInZhbHVlIiwiaXNNZXNzYWdlVG9QbGF5ZXIiLCJhY2NlcHRlZCIsInJlYXNvbiIsIm1ha2VQbGF5ZXJVcmwiLCJyb29tSWQiLCJfd2luZG93X2xvY2F0aW9uIiwib3JpZ2luIiwicGF0aG5hbWUiLCJEZW1vQ29kZSIsIkRlbW8iLCJGT0NVUyIsIkZVTEwiLCJEZW1vQ29udGFpbmVyIiwiVGdkQ29tU2VydmVyIiwiVGdkR2VvbWV0cnlHbHRmIiwiVGdkTWF0ZXJpYWxNaXJyb3IiLCJUZ2RQYWludGVyQ2xlYXIiLCJUZ2RQYWludGVyTWVzaCIsIlRnZFBhaW50ZXJTa3lib3giLCJUZ2RQYWludGVyU3RhdGUiLCJUZ2RUZXh0dXJlQ3ViZSIsInRnZFFSQ29kZUNyZWF0ZSIsIlZpZXdCdXR0b24iLCJSZWFjdCIsIlZpZXciLCJTdXphbm5lVVJMIiwiTmVnWCIsIk5lZ1kiLCJOZWdaIiwiUG9zWCIsIlBvc1kiLCJQb3NaIiwiU3R5bGVzIiwicmVmUm9vdCIsIl9SZWFjdF91c2VTdGF0ZSIsImdhbWUiLCJzZXRHYW1lIiwiX1JlYWN0X3VzZVN0YXRlMSIsInVybCIsInNldFVybCIsIl9SZWFjdF91c2VTdGF0ZTIiLCJwbGF5ZXJzIiwic2V0UGxheWVycyIsIl9SZWFjdF91c2VTdGF0ZTMiLCJzdGFydGVkIiwic2V0U3RhcnRlZCIsInNlcnZlciIsIm9uUXVlcnkiLCJjbGllbnRJZCIsIm1lc3NhZ2UiLCJoYW5kbGVRdWVyeSIsIk1hcCIsInJlZnJlc2giLCJpZCIsImhhbmRsZU1lc3NhZ2UiLCJoYW5kbGVDb25uZWN0IiwiaGFuZGxlRGlzY29ubmVjdCIsImVycm9yIiwiY29uc29sZSIsImhhbmRsZVN0YXJ0Iiwic3RhcnRHYW1lIiwiaGFuZGxlRnVsbHNjcmVlbiIsIl9yZWZSb290X2N1cnJlbnQiLCJvblJlYWR5IiwiY29udGV4dCIsImFzc2V0cyIsImluaXRHYW1lIiwicGxheWVyIiwiUVJDb2RlIiwicGFyYW0iLCJyZWZDb250YWluZXIiLCJfcmVmQ29udGFpbmVyX2N1cnJlbnQiLCJpc05pY2tuYW1lVGFrZW4iLCJuYW1lIiwiX2l0ZXJhdG9yRXJyb3IiLCJza3lib3giLCJzdXphbm5lIiwic2NlbmUiLCJ0aW1lIiwiZGVsdGEiLCJwYWludFBsYXllcnMiLCJzbG90Iiwidmlld3BvcnQiLCJjb21wdXRlVmlld3BvcnQiLCJwYWludGVyIiwiY291bnQiLCJ3aWR0aCIsImhlaWdodCIsInciLCJNYXRoIiwiaCIsImNvbCIsInJvdyIsIkNvZGVWaWV3ZXIiLCJTdHlsZSIsIlNNQUxMX1NDUkVFTiIsImZvY3VzIiwiZnVsbCIsInNtYWxsIiwidXNlTWVkaWFRdWVyeSIsIm1hdGNoZXMiLCJleHBhbmRlZCIsInNldEV4cGFuZGVkIiwic2hvd0Z1bGwiLCJzZXRTaG93RnVsbCIsInZpc2libGUiLCJvbkNsaWNrIiwicXVlcnkiLCJ3aW5kb3ciLCJvbkNoYW5nZSIsIm1lZGlhIiwiZGVmYXVsdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0Esc0RBQWUsQ0FBQywwb0JBQTBvQixFOzs7Ozs7OztBQ0QxcEI7QUFDQSxzREFBZSxDQUFDLGtKQUFrSixFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDQ2xLOzs7Q0FHQyxHQUVNLElBQU1BLGNBQWMsRUFBQztBQStCckIsU0FBU0Msa0JBQWtCQyxJQUFhO0lBQzlDLElBQUksQ0FBQ0EsUUFBUUMsQ0FBQUEsT0FBT0QscUNBQVBDLFNBQU9ELEtBQUcsTUFBTSxVQUFVLE9BQU87SUFFOUMsSUFBUUUsT0FBeUJGLEtBQXpCRSxNQUFNQyxXQUFtQkgsS0FBbkJHLFVBQVVDLE9BQVNKLEtBQVRJO0lBQ3hCLElBQUlGLFNBQVMsUUFBUSxPQUFPLE9BQU9DLGFBQWE7SUFDaEQsSUFBSUQsU0FBUyxlQUFlO1FBQzNCLE9BQ0NHLE1BQU0sT0FBTyxDQUFDRCxTQUNkQSxLQUFLLE1BQU0sS0FBSyxLQUNoQkEsS0FBSyxLQUFLLENBQUMsU0FBQ0U7bUJBQVUsT0FBT0EsVUFBVTs7SUFFekM7SUFDQSxPQUFPO0FBQ1I7QUFFTyxTQUFTQyxrQkFBa0JQLElBQWE7SUFDOUMsSUFBSSxDQUFDQSxRQUFRQyxDQUFBQSxPQUFPRCxxQ0FBUEMsU0FBT0QsS0FBRyxNQUFNLFVBQVUsT0FBTztJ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QXVCOzs7Ozs7NEJBQVU7eUJBQUE7Ozs7Ozs7Ozs7Ozs7OzswQkFFakU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O29CQVdIO29CQUFBO2tDQUNrRDs7Ozs7O29CQUFVO2lCQUFBOzs7Ozs7OzswQkFHekQ7Ozs7Ozs7OzBCQUVIOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7b0JBVUE7b0JBQUE7a0NBQTJCOzs7Ozs7b0JBQVM7aUJBQUE7Ozs7Ozs7OzBCQUdqQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O29CQVNIO29CQUFBO2tDQUFLOzs7Ozs7b0JBQVE7aUJBQUE7Ozs7Ozs7OzBCQUlWOzs7Ozs7Ozs7b0JBRUg7b0JBQUE7a0NBQW9DOzs7Ozs7b0JBQWtCO29CQUFBO2tDQUFnQzs7Ozs7O29CQUFNO2lCQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OEJBZ0IzRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDakdEO0FBQ0EsWUFBWSxlQUFlO0FBQzNCLFlBQVksb0NBQW9DO0FBQ2hEOztBQUVBO0FBQ0E7QUFDQTtBQUNBLFdBQVcseUJBQXlCO0FBQ3BDO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyw4QkFBOEI7QUFDNUM7QUFDQSxjQUFjLDhEQUE4RDtBQUM1RTtBQUNBLGNBQWMsNEJBQTRCO0FBQzFDO0FBQ0E7O0FBRXlCOztBQUV6QixXQUFXLHlCQUF5QjtBQUNwQzs7QUFFQSxtQkFBbUIsb0NBQW1COztBQUV0QztBQUNBO0FBQ0E7QUFDQSxXQUFXLDhEQUE4RDtBQUN6RTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ087QUFDUCw0QkFBNEIsaUNBQWdCOztBQUU1QztBQUNBLFNBQVMsOEJBQWE7QUFDdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxjQUFjO0FBQ2QsS0FBSztBQUNMO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxXQUFXLGlCQUFpQjtBQUM1QjtBQUNBLGFBQWE7QUFDYjtBQUNBLGVBQWU7QUFDZjtBQUNPO0FBQ1AsYUFBYSx5QkFBeUI7QUFDdEM7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBOztBQUVBLFNBQVMsb0NBQW1CO0FBQzVCO0FBQ0EsS0FBSyxxQkFBcUI7QUFDMUI7QUFDQTtBQUNBIn0=