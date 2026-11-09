/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./framebuffer.demo"

const FOCUS = {"Detail #1":"\tcontext.camera.transfo.distance = 5;\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t});\n\tconst mesh = new TgdPainterMesh(context);\n\tconst meshPainter = new TgdPainterState(context, {\n\t\tdepth: \"less\",\n\t\tchildren: [clear, mesh],\n\t});\n\tcontext.add(\n\t\tmeshPainter,\n\t\tnew TgdPainterLogic((time, delta) => {\n\t\t\tmesh.transfo.orbitAroundX(delta * Math.sin(time));\n\t\t\tmesh.transfo.orbitAroundZ(delta * 1.341);\n\t\t}),\n\t);\n\tcontext.play();"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(context: TgdContext) {\n\tcontext.camera.transfo.distance = 5;\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t});\n\tconst mesh = new TgdPainterMesh(context);\n\tconst meshPainter = new TgdPainterState(context, {\n\t\tdepth: \"less\",\n\t\tchildren: [clear, mesh],\n\t});\n\tcontext.add(\n\t\tmeshPainter,\n\t\tnew TgdPainterLogic((time, delta) => {\n\t\t\tmesh.transfo.orbitAroundX(delta * Math.sin(time));\n\t\t\tmesh.transfo.orbitAroundZ(delta * 1.341);\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}