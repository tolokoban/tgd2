/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./framebuffer.demo"

const FOCUS = {"Detail #1":"\tconst filter = new TgdFilterChromaticAberration({\n\t\tstrength: 10,\n\t});\n\tconst filters = new TgdPainterFilter(context, {\n\t\tfilters: [filter],\n\t\ttexture,\n\t});\n\tcontext.add(\n\t\tmeshPainter,\n\t\tfilters,\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tfilter.strength = Math.sin(time) * 10;\n\t\t}),\n\t);"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdFilterChromaticAberration,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterFilter,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport TextureURL from \"@/assets/image/whale-1024.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.transfo.distance = 5;\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.texture);\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: texture,\n\t\t}),\n\t});\n\tconst meshPainter = new TgdPainterState(context, {\n\t\tdepth: \"less\",\n\t\tchildren: [clear, mesh],\n\t});\n\tconst filter = new TgdFilterChromaticAberration({\n\t\tstrength: 10,\n\t});\n\tconst filters = new TgdPainterFilter(context, {\n\t\tfilters: [filter],\n\t\ttexture,\n\t});\n\tcontext.add(\n\t\tmeshPainter,\n\t\tfilters,\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tfilter.strength = Math.sin(time) * 10;\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\ttexture: TextureURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}