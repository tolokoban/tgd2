/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./background2.demo"

const FOCUS = {"Detail #1":"\tconst texture = new TgdTexture2D(ctx);\n\ttexture.loadBitmap(assets.image.background);\n\tconst filter = new TgdFilterHueRotation({ hueShiftInDegrees: 180 });\n\t// texture.applyFilter(filter)\n\tconst background = new TgdPainterBackground(ctx, { texture });\n\tconst logic = new TgdPainterLogic((time, delta) => {\n\t\tbackground.x = Math.cos(time * 0.251);\n\t\tbackground.y = Math.cos(time * 0.745);\n\t\tbackground.zoom = Math.sin(time * 0.1) * 3;\n\t});\n\tctx.add(background, logic);\n\tctx.play();"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdFilterHueRotation,\n\ttgdLoadImage,\n\tTgdPainterBackground,\n\tTgdPainterLogic,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport BackgroundURL from \"./locomotive.webp\";\n\nfunction init(ctx: TgdContext, assets: Assets) {\n\tconst texture = new TgdTexture2D(ctx);\n\ttexture.loadBitmap(assets.image.background);\n\tconst filter = new TgdFilterHueRotation({ hueShiftInDegrees: 180 });\n\t// texture.applyFilter(filter)\n\tconst background = new TgdPainterBackground(ctx, { texture });\n\tconst logic = new TgdPainterLogic((time, delta) => {\n\t\tbackground.x = Math.cos(time * 0.251);\n\t\tbackground.y = Math.cos(time * 0.745);\n\t\tbackground.zoom = Math.sin(time * 0.1) * 3;\n\t});\n\tctx.add(background, logic);\n\tctx.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\tbackground: BackgroundURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}