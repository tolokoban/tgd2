/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./main.demo"

const FOCUS = {"Detail #1":"function init(context: TgdContext) {\n\tconst clear = new TgdPainterClear(context, { color: [0.1, 0.1, 0.1, 1] });\n\tconst material = new TgdMaterialFaceOrientation();\n\tconst geometries = [\n\t\tnew TgdGeometrySphereIco({\n\t\t\tcenter: [+0.5, 0, 0],\n\t\t}),\n\t\tnew TgdGeometryBox({\n\t\t\tcenter: [-0.51, 1, 0],\n\t\t}),\n\t\tnew TgdGeometrySphereIco({\n\t\t\tcenter: [-0.5, 0, 0],\n\t\t}),\n\t\tnew TgdGeometryBox({\n\t\t\tcenter: [+0.51, 1, 0],\n\t\t}),\n\t];\n\tconst geometry = TgdGeometry.join(geometries);\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry,\n\t\tmaterial,\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tchildren: [mesh],\n\t\t\tdepth: webglPresetDepth.less,\n\t\t}),\n\t);\n\tcontext.paint();\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tinertiaPanning: 1000,\n\t\tinertiaZoom: 1000,\n\t});\n}"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdControllerCameraOrbit,\n\tTgdGeometry,\n\tTgdGeometryBox,\n\tTgdGeometrySphereIco,\n\tTgdMaterialFaceOrientation,\n\tTgdPainterClear,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\n\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(context: TgdContext) {\n\tconst clear = new TgdPainterClear(context, { color: [0.1, 0.1, 0.1, 1] });\n\tconst material = new TgdMaterialFaceOrientation();\n\tconst geometries = [\n\t\tnew TgdGeometrySphereIco({\n\t\t\tcenter: [+0.5, 0, 0],\n\t\t}),\n\t\tnew TgdGeometryBox({\n\t\t\tcenter: [-0.51, 1, 0],\n\t\t}),\n\t\tnew TgdGeometrySphereIco({\n\t\t\tcenter: [-0.5, 0, 0],\n\t\t}),\n\t\tnew TgdGeometryBox({\n\t\t\tcenter: [+0.51, 1, 0],\n\t\t}),\n\t];\n\tconst geometry = TgdGeometry.join(geometries);\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry,\n\t\tmaterial,\n\t});\n\tcontext.add(\n\t\tclear,\n\t\tnew TgdPainterState(context, {\n\t\t\tchildren: [mesh],\n\t\t\tdepth: webglPresetDepth.less,\n\t\t}),\n\t);\n\tcontext.paint();\n\tnew TgdControllerCameraOrbit(context, {\n\t\tinertiaOrbit: 1000,\n\t\tinertiaPanning: 1000,\n\t\tinertiaZoom: 1000,\n\t});\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} gizmo />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}