/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./play.demo"

const FOCUS = {"Initializing WebGL":"\tctx.play();\n\tctx.inputs.pointer.eventTap.addListener(() => {\n\t\tif (ctx.playing) ctx.pause();\n\t\telse ctx.play();\n\t});"}
const FULL = "import {\n\ttgdCalcDegToRad,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(ctx: TgdContext) {\n\tconst clear = new TgdPainterClear(ctx, {\n\t\tcolor: [0.6, 0.6, 0.7, 1],\n\t\tdepth: 1,\n\t});\n\tconst cube = new TgdPainterMesh(ctx);\n\tconst logic = new TgdPainterLogic((time, delay) => {\n\t\tcube.transfo.orbitAroundY(delay);\n\t\tcube.transfo.orbitAroundX(delay * 0.39409);\n\t\tcube.transfo.setPosition(Math.sin(time) * 2, 0, Math.cos(time) * 3);\n\t});\n\tconst state = new TgdPainterState(ctx, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [cube],\n\t});\n\tctx.add(clear, state, logic);\n\tctx.play();\n\tctx.inputs.pointer.eventTap.addListener(() => {\n\t\tif (ctx.playing) ctx.pause();\n\t\telse ctx.play();\n\t});\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}