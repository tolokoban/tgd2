/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./_material.demo"

const FOCUS = {"Initializing WebGL":"\tconst texture1 = new TgdTexture2D(context).loadBitmap(assets.image.image1);\n\tconst texture2 = new TgdTexture2D(context).loadBitmap(assets.image.image2);\n\tconst textures = [texture1, texture2];\n\tconst material = new TgdMaterialFlatTexture({\n\t\ttexture: texture1,\n\t});\n\tconst mesh = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterialFlat,\n\tTgdMaterialFlatTexture,\n\tTgdPainterClear,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\tTgdTexture2D,\n\ttgdCalcRandom3,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport SuzaneURL from \"@/assets/mesh/suzanne.glb\";\nimport Image1URL from \"@/assets/image/suzanne-baked.webp\";\nimport Image2URL from \"@/assets/image/uv-grid.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst texture1 = new TgdTexture2D(context).loadBitmap(assets.image.image1);\n\tconst texture2 = new TgdTexture2D(context).loadBitmap(assets.image.image2);\n\tconst textures = [texture1, texture2];\n\tconst material = new TgdMaterialFlatTexture({\n\t\ttexture: texture1,\n\t});\n\tconst mesh = new TgdPainterMeshGltf(context, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});\n\tcontext.add(\n\t\tnew TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.3, 0.3, 1],\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterState(context, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [mesh],\n\t\t}),\n\t);\n\tcontext.paint();\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 2000,\n\t});\n\treturn ({ texture }: { texture: number }) => {\n\t\tmaterial.texture = textures[texture];\n\t\tcontext.paint();\n\t};\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\tglb: {\n\t\t\t\t\tsuzane: SuzaneURL,\n\t\t\t\t},\n\t\t\t\timage: {\n\t\t\t\t\timage1: Image1URL,\n\t\t\t\t\timage2: Image2URL,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tsettings={{\n\t\t\t\ttexture: {\n\t\t\t\t\tlabel: \"texture\",\n\t\t\t\t\tvalue: 0,\n\t\t\t\t\tstep: [\"Baked\", \"UV Grid\"],\n\t\t\t\t},\n\t\t\t}}\n\t\t\tgizmo\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}