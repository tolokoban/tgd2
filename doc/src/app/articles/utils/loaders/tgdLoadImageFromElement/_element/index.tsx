/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./element.demo"

const FOCUS = {"Loading element into texture":"\tconst loadImage = () => {\n\t\tconst elem = document.body.querySelector(\"details > div > pre\");\n\t\tif (!elem || elem.scrollWidth < 1) {\n\t\t\tsetTimeout(loadImage, 500);\n\t\t\treturn;\n\t\t}\n\t\tconsole.log(elem.innerHTML);\n\t\ttgdLoadCanvasFromElement(elem).then((img) => {\n\t\t\tdocument.body.appendChild(img);\n\t\t\ttexture.loadBitmap(img);\n\t\t});\n\t};\n\tloadImage();"}
const FULL = "import {\n\tTgdCameraPerspective,\n\ttype TgdContext,\n\tTgdGeometryBox,\n\ttgdLoadCanvasFromElement,\n\tTgdMaterialDiffuse,\n\tTgdMaterialNormals,\n\tTgdPainterClear,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View from \"@/components/demo/Tgd\";\n\nfunction init(context: TgdContext) {\n\tcontext.camera = new TgdCameraPerspective({\n\t\ttransfo: {\n\t\t\tdistance: 1.2,\n\t\t\tposition: [0, 0, 0],\n\t\t},\n\t\tfar: 100,\n\t\tnear: 0.1,\n\t\tfovy: Math.PI / 4,\n\t});\n\tconst state = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.lessOrEqual,\n\t\tchildren: [\n\t\t\tnew TgdPainterClear(context, {\n\t\t\t\tcolor: [0.3, 0.2, 0.1, 1],\n\t\t\t\tdepth: 1,\n\t\t\t}),\n\t\t\tnew TgdPainterLogic((time, delta) => {\n\t\t\t\tmesh.transfo.orbitAroundX(delta * 0.573);\n\t\t\t\tmesh.transfo.orbitAroundY(delta * 0.741);\n\t\t\t}),\n\t\t],\n\t});\n\tcontext.add(state);\n\tconst texture = new TgdTexture2D(context);\n\tconst geometry = new TgdGeometryBox();\n\tconst material = new TgdMaterialDiffuse({\n\t\tcolor: texture,\n\t});\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tgeometry,\n\t\tmaterial,\n\t});\n\tstate.add(mesh);\n\tcontext.play();\n\n\tconst loadImage = () => {\n\t\tconst elem = document.body.querySelector(\"details > div > pre\");\n\t\tif (!elem || elem.scrollWidth < 1) {\n\t\t\tsetTimeout(loadImage, 500);\n\t\t\treturn;\n\t\t}\n\t\tconsole.log(elem.innerHTML);\n\t\ttgdLoadCanvasFromElement(elem).then((img) => {\n\t\t\tdocument.body.appendChild(img);\n\t\t\ttexture.loadBitmap(img);\n\t\t});\n\t};\n\tloadImage();\n}\n\nexport default function Demo() {\n\treturn <View onReady={init} />;\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}