/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./marylin.demo"

const FOCUS = {"Detail #1":"\tconst texture = new TgdTexture2D(context).loadBitmap(\n\t\ttgdLoadImage(BackgroundURL),\n\t);\n\tconst filter = new TgdFilter({\n\t\tuniforms: {\n\t\t\tuniTime: \"float\",\n\t\t\tuniAspectRatio: \"float\",\n\t\t\tuniAspectRatioInverse: \"float\",\n\t\t},\n\t\tsetUniforms({ program, time }) {\n\t\t\tprogram.uniform1f(\"uniTime\", time);\n\t\t\tprogram.uniform1f(\"uniAspectRatio\", context.aspectRatio);\n\t\t\tprogram.uniform1f(\"uniAspectRatioInverse\", context.aspectRatioInverse);\n\t\t},\n\t\textraFunctions: {\n\t\t\t...tgdCodeFunction_uv2polar(),\n\t\t\t...tgdCodeFunction_polar2uv(),\n\t\t},\n\t\tfragmentShaderCode: [\n\t\t\t\"vec2 polar = uv2polar(varUV);\",\n\t\t\t\"float strength = sin(uniTime);\",\n\t\t\t\"polar.y += strength * polar.x;\",\n\t\t\t\"vec2 uv = polar2uv(polar);\",\n\t\t\t\"FragColor = texture(uniTexture, uv);\",\n\t\t],\n\t});\n\tcontext.add(\n\t\tnew TgdPainterFilter(context, {\n\t\t\ttexture,\n\t\t\tfilters: [filter],\n\t\t}),\n\t);\n\tcontext.play();"}
const FULL = "import {\n\ttgdCodeFunction_polar2uv,\n\ttgdCodeFunction_uv2polar,\n\ttype TgdContext,\n\tTgdFilter,\n\ttgdLoadImage,\n\tTgdPainterFilter,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nimport BackgroundURL from \"../../../marylin.webp\";\n\nfunction init(context: TgdContext) {\n\tconst texture = new TgdTexture2D(context).loadBitmap(\n\t\ttgdLoadImage(BackgroundURL),\n\t);\n\tconst filter = new TgdFilter({\n\t\tuniforms: {\n\t\t\tuniTime: \"float\",\n\t\t\tuniAspectRatio: \"float\",\n\t\t\tuniAspectRatioInverse: \"float\",\n\t\t},\n\t\tsetUniforms({ program, time }) {\n\t\t\tprogram.uniform1f(\"uniTime\", time);\n\t\t\tprogram.uniform1f(\"uniAspectRatio\", context.aspectRatio);\n\t\t\tprogram.uniform1f(\"uniAspectRatioInverse\", context.aspectRatioInverse);\n\t\t},\n\t\textraFunctions: {\n\t\t\t...tgdCodeFunction_uv2polar(),\n\t\t\t...tgdCodeFunction_polar2uv(),\n\t\t},\n\t\tfragmentShaderCode: [\n\t\t\t\"vec2 polar = uv2polar(varUV);\",\n\t\t\t\"float strength = sin(uniTime);\",\n\t\t\t\"polar.y += strength * polar.x;\",\n\t\t\t\"vec2 uv = polar2uv(polar);\",\n\t\t\t\"FragColor = texture(uniTexture, uv);\",\n\t\t],\n\t});\n\tcontext.add(\n\t\tnew TgdPainterFilter(context, {\n\t\t\ttexture,\n\t\t\tfilters: [filter],\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} width=\"512px\" height=\"512px\" />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}