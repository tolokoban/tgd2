/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./_material.demo"

const FOCUS = {"Initializing WebGL":"\tconst material = new TgdMaterialNormalMap();\n\tconst mesh = new TgdPainterMeshGltf(ctx, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterialNormalMap,\n\tTgdPainterClear,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport SuzaneURL from \"@/assets/mesh/suzanne.glb\";\n\nfunction init(ctx: TgdContext, assets: Assets) {\n\tconst material = new TgdMaterialNormalMap();\n\tconst mesh = new TgdPainterMeshGltf(ctx, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, {\n\t\t\tcolor: [0.5, 0.5, 1, 1],\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterState(ctx, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [mesh],\n\t\t}),\n\t);\n\tctx.paint();\n\tnew TgdControllerCameraOrbit(ctx, {\n\t\tinertiaOrbit: 2000,\n\t});\n\tctx.camera.transfo.distance = 5;\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\tglb: {\n\t\t\t\t\tsuzane: SuzaneURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tgizmo\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}