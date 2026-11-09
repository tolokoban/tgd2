/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./painters.demo"

const FOCUS = {"Initializing WebGL":"\tconst clear = new TgdPainterClear(ctx, {\n\t\tcolor: [0.6, 0.6, 0.7, 1],\n\t\tdepth: 1,\n\t});\n\tconst cube = new TgdPainterMesh(ctx);\n\tconst logic = new TgdPainterLogic((_time, delay) => {\n\t\tcube.transfo.orbitAroundY(delay);\n\t\tcube.transfo.orbitAroundX(delay * 0.39409);\n\t});\n\tconst state = new TgdPainterState(ctx, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cube],\n\t});\n\tctx.add(clear, state, logic);\n\tctx.play();"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(ctx: TgdContext) {\n\tconst clear = new TgdPainterClear(ctx, {\n\t\tcolor: [0.6, 0.6, 0.7, 1],\n\t\tdepth: 1,\n\t});\n\tconst cube = new TgdPainterMesh(ctx);\n\tconst logic = new TgdPainterLogic((_time, delay) => {\n\t\tcube.transfo.orbitAroundY(delay);\n\t\tcube.transfo.orbitAroundX(delay * 0.39409);\n\t});\n\tconst state = new TgdPainterState(ctx, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cube],\n\t});\n\tctx.add(clear, state, logic);\n\tctx.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}