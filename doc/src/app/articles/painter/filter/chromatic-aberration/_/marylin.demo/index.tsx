/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./marylin.demo"

const FOCUS = {"Detail #1":"\tconst texture = new TgdTexture2D(context).loadBitmap(\n\t\ttgdLoadImage(BackgroundURL),\n\t);\n\tconst filter = new TgdFilterChromaticAberration({\n\t\tstrength: 1,\n\t});\n\n\tconst filters = new TgdPainterFilter(context, {\n\t\ttexture,\n\t\tfilters: [filter],\n\t});\n\tcontext.add(\n\t\tfilters,\n\t\tnew TgdPainterLogic(\n\t\t\t(time) => (filter.strength = 5 * Math.abs(Math.sin(time))),\n\t\t),\n\t);\n\tcontext.play();"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdFilterBlur,\n\tTgdFilterChromaticAberration,\n\ttgdLoadImage,\n\tTgdPainterFilter,\n\tTgdPainterLogic,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nimport BackgroundURL from \"./tgd.webp\";\n\nfunction init(context: TgdContext) {\n\tconst texture = new TgdTexture2D(context).loadBitmap(\n\t\ttgdLoadImage(BackgroundURL),\n\t);\n\tconst filter = new TgdFilterChromaticAberration({\n\t\tstrength: 1,\n\t});\n\n\tconst filters = new TgdPainterFilter(context, {\n\t\ttexture,\n\t\tfilters: [filter],\n\t});\n\tcontext.add(\n\t\tfilters,\n\t\tnew TgdPainterLogic(\n\t\t\t(time) => (filter.strength = 5 * Math.abs(Math.sin(time))),\n\t\t),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} width=\"512px\" height=\"512px\" />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}