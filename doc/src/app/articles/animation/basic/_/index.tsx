/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./basic.demo"

const FOCUS = {"Detail #1":"\tconst clear = new TgdPainterClear(ctx, { color: [0.5, 0.5, 0.5, 1] });\n\tctx.add(clear);\n\tctx.paint();\n\tctx.inputs.pointer.eventTap.addListener(() => {\n\t\tconst { red, green, blue } = clear;\n\t\tconst R = Math.random();\n\t\tconst G = Math.random();\n\t\tconst B = Math.random();\n\t\tctx.animSchedule({\n\t\t\tduration: 1,\n\t\t\taction(t) {\n\t\t\t\tclear.red = tgdCalcMix(red, R, t);\n\t\t\t\tclear.green = tgdCalcMix(green, G, t);\n\t\t\t\tclear.blue = tgdCalcMix(blue, B, t);\n\t\t\t},\n\t\t});\n\t});"}
const FULL = "import {\n\ttgdCalcMix,\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdVec4,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(ctx: TgdContext) {\n\tconst clear = new TgdPainterClear(ctx, { color: [0.5, 0.5, 0.5, 1] });\n\tctx.add(clear);\n\tctx.paint();\n\tctx.inputs.pointer.eventTap.addListener(() => {\n\t\tconst { red, green, blue } = clear;\n\t\tconst R = Math.random();\n\t\tconst G = Math.random();\n\t\tconst B = Math.random();\n\t\tctx.animSchedule({\n\t\t\tduration: 1,\n\t\t\taction(t) {\n\t\t\t\tclear.red = tgdCalcMix(red, R, t);\n\t\t\t\tclear.green = tgdCalcMix(green, G, t);\n\t\t\t\tclear.blue = tgdCalcMix(blue, B, t);\n\t\t\t},\n\t\t});\n\t});\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}