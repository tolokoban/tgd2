/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./background.demo"

const FOCUS = {"Detail #1":"\tconst texture = new TgdTexture2D(ctx);\n\ttgdLoadImage(BackgroundURL).then((bmp) => {\n\t\tif (bmp) {\n\t\t\ttexture.loadBitmap(bmp);\n\t\t\tctx.paint();\n\t\t}\n\t});\n\tconst background = new TgdPainterBackground(ctx, { texture, mode });\n\tctx.add(background);\n\tctx.paint();"}
const FULL = "import {\n\ttype TgdContext,\n\ttgdLoadImage,\n\tTgdPainterBackground,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nimport BackgroundURL from \"./helmet.webp\";\n\nfunction init(ctx: TgdContext, mode: \"cover\" | \"contain\") {\n\tconst texture = new TgdTexture2D(ctx);\n\ttgdLoadImage(BackgroundURL).then((bmp) => {\n\t\tif (bmp) {\n\t\t\ttexture.loadBitmap(bmp);\n\t\t\tctx.paint();\n\t\t}\n\t});\n\tconst background = new TgdPainterBackground(ctx, { texture, mode });\n\tctx.add(background);\n\tctx.paint();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<div>\n\t\t\t<View onReady={(ctx: TgdContext) => init(ctx, \"cover\")} />\n\t\t\t<View onReady={(ctx: TgdContext) => init(ctx, \"contain\")} />\n\t\t</div>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}