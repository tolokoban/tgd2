/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./logic.demo"

const FOCUS = {"Detail #1":"\tconst clear = new TgdPainterClear(ctx, { color: [0, 0, 0, 1] });\n\tconst logic = new TgdPainterLogic((time) => {\n\t\tconst a = Math.abs(Math.sin(time));\n\t\tclear.red = a;\n\t\tclear.green = a * 0.677;\n\t});\n\tctx.add(clear, logic);\n\tctx.play();"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(ctx: TgdContext) {\n\tconst clear = new TgdPainterClear(ctx, { color: [0, 0, 0, 1] });\n\tconst logic = new TgdPainterLogic((time) => {\n\t\tconst a = Math.abs(Math.sin(time));\n\t\tclear.red = a;\n\t\tclear.green = a * 0.677;\n\t});\n\tctx.add(clear, logic);\n\tctx.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}