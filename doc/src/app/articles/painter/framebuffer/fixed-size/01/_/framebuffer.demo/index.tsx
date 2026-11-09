/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./framebuffer.demo"

const FOCUS = {"Detail #1":"class CubePainter extends TgdPainterGroup {\n\tconstructor(context: TgdContext, texture: TgdTexture2D, rotationSpeed = 1) {\n\t\tconst clear = new TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.2, 0.1, 1],\n\t\t\tdepth: 1,\n\t\t});\n\t\tconst cube = new TgdPainterMesh(context, {\n\t\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\t\tcolor: texture,\n\t\t\t\tlight: new TgdLight({\n\t\t\t\t\tdirection: [-2, 1, -5],\n\t\t\t\t}),\n\t\t\t}),\n\t\t});\n\t\tconst state = new TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tchildren: [\n\t\t\t\tcube,\n\t\t\t\t(time) => {\n\t\t\t\t\tcube.transfo.setEulerRotation(\n\t\t\t\t\t\ttime * rotationSpeed * 71.54,\n\t\t\t\t\t\ttime * rotationSpeed * 47.51,\n\t\t\t\t\t\t0,\n\t\t\t\t\t);\n\t\t\t\t},\n\t\t\t],\n\t\t});\n\t\tsuper([clear, state]);\n\t}\n}"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdLight,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterGroup,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport ImageURL from \"@/assets/image/uv-grid-2x2.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.texture);\n\tconst cube = new CubePainter(context, texture);\n\tcontext.camera.fitSpaceAtTarget(2, 2);\n\tcontext.add(cube);\n\tcontext.play();\n}\n\nclass CubePainter extends TgdPainterGroup {\n\tconstructor(context: TgdContext, texture: TgdTexture2D, rotationSpeed = 1) {\n\t\tconst clear = new TgdPainterClear(context, {\n\t\t\tcolor: [0.3, 0.2, 0.1, 1],\n\t\t\tdepth: 1,\n\t\t});\n\t\tconst cube = new TgdPainterMesh(context, {\n\t\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\t\tcolor: texture,\n\t\t\t\tlight: new TgdLight({\n\t\t\t\t\tdirection: [-2, 1, -5],\n\t\t\t\t}),\n\t\t\t}),\n\t\t});\n\t\tconst state = new TgdPainterState(context, {\n\t\t\tdepth: \"less\",\n\t\t\tchildren: [\n\t\t\t\tcube,\n\t\t\t\t(time) => {\n\t\t\t\t\tcube.transfo.setEulerRotation(\n\t\t\t\t\t\ttime * rotationSpeed * 71.54,\n\t\t\t\t\t\ttime * rotationSpeed * 47.51,\n\t\t\t\t\t\t0,\n\t\t\t\t\t);\n\t\t\t\t},\n\t\t\t],\n\t\t});\n\t\tsuper([clear, state]);\n\t}\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tgizmo={false}\n\t\t\tcontroller={{\n\t\t\t\tinertiaOrbit: 1000,\n\t\t\t}}\n\t\t\tassets={{\n\t\t\t\timage: { texture: ImageURL },\n\t\t\t}}\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}