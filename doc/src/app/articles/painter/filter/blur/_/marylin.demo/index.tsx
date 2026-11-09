/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./marylin.demo"

const FOCUS = {"Detail #1":"\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.image);\n\tconst size = 16;\n\tconst horizontalBlurFilter = new TgdFilterBlur({\n\t\tsize,\n\t\tdirection: 0,\n\t});\n\tconst verticalBlurFilter = new TgdFilterBlur({\n\t\tsize,\n\t\tdirection: 90,\n\t});\n\tconst filter = new TgdPainterFilter(context, {\n\t\ttexture,\n\t\tfilters: [horizontalBlurFilter, verticalBlurFilter],\n\t});\n\tcontext.add(filter);\n\tcontext.paint();\n\treturn ({ strength }: { strength: number }) => {\n\t\thorizontalBlurFilter.strength = strength;\n\t\tverticalBlurFilter.strength = strength;\n\t\tcontext.paint();\n\t};"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdFilterBlur,\n\tTgdPainterFilter,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport BackgroundURL from \"../../../marylin.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.image);\n\tconst size = 16;\n\tconst horizontalBlurFilter = new TgdFilterBlur({\n\t\tsize,\n\t\tdirection: 0,\n\t});\n\tconst verticalBlurFilter = new TgdFilterBlur({\n\t\tsize,\n\t\tdirection: 90,\n\t});\n\tconst filter = new TgdPainterFilter(context, {\n\t\ttexture,\n\t\tfilters: [horizontalBlurFilter, verticalBlurFilter],\n\t});\n\tcontext.add(filter);\n\tcontext.paint();\n\treturn ({ strength }: { strength: number }) => {\n\t\thorizontalBlurFilter.strength = strength;\n\t\tverticalBlurFilter.strength = strength;\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\twidth=\"512px\"\n\t\t\theight=\"512px\"\n\t\t\tsettings={{\n\t\t\t\tstrength: {\n\t\t\t\t\tlabel: \"strength\",\n\t\t\t\t\tmin: 0,\n\t\t\t\t\tmax: 2,\n\t\t\t\t\tvalue: 1,\n\t\t\t\t\tstep: 0.1,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\timage: BackgroundURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}