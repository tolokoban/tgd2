/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./_material.demo"

const FOCUS = {"Initializing WebGL":"\tconst material = new TgdMaterialHull({\n\t\tcolor: [1, 1, 1, 1],\n\t});\n\tconst mesh = new TgdPainterMeshGltf(ctx, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});"}
const FULL = "import {\n\ttgdCalcClamp,\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdMaterialDiffuse,\n\tTgdMaterialHull,\n\tTgdMaterialToon,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMeshGltf,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\nimport SuzaneURL from \"@/assets/mesh/suzanne.glb\";\n\nfunction init(ctx: TgdContext, assets: Assets) {\n\tconst material2 = new TgdMaterialToon({\n\t\tcolor: [1, 0.667, 0, 1],\n\t\tspecularSharpness: 1,\n\t});\n\tconst mesh2 = new TgdPainterMeshGltf(ctx, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial: material2,\n\t});\n\tconst material = new TgdMaterialHull({\n\t\tcolor: [1, 1, 1, 1],\n\t});\n\tconst mesh = new TgdPainterMeshGltf(ctx, {\n\t\tasset: assets.glb.suzane,\n\t\tmaterial,\n\t});\n\tctx.add(\n\t\tnew TgdPainterClear(ctx, {\n\t\t\tcolor: [0.2, 0.3, 0.4, 1],\n\t\t\tdepth: 1,\n\t\t}),\n\t\tnew TgdPainterState(ctx, {\n\t\t\tdepth: webglPresetDepth.less,\n\t\t\tchildren: [mesh2, mesh],\n\t\t}),\n\t\tnew TgdPainterLogic((time) => {\n\t\t\tmaterial.zShift = tgdCalcClamp(\n\t\t\t\t(1 + Math.sin(time * 0.5)) * 0.05,\n\t\t\t\t0,\n\t\t\t\t0.25,\n\t\t\t);\n\t\t}),\n\t);\n\tctx.play();\n\tnew TgdControllerCameraOrbit(ctx, {\n\t\tinertiaOrbit: 10000,\n\t});\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\tglb: {\n\t\t\t\t\tsuzane: SuzaneURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t\tgizmo\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}