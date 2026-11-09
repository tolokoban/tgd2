/**
 * Warning! This code has been generated automatically.
 */
import DemoCode from "@/components/demo/DemoCode"
import Demo from "./framebuffer.demo"

const FOCUS = {"Detail #1":"\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});"}
const FULL = "import {\n\ttype TgdContext,\n\tTgdFilterChromaticAberration,\n\tTgdFilterHueRotation,\n\tTgdMaterialDiffuse,\n\tTgdPainterClear,\n\tTgdPainterFilter,\n\tTgdPainterFramebuffer,\n\tTgdPainterLogic,\n\tTgdPainterMesh,\n\tTgdPainterState,\n\tTgdTexture2D,\n\twebglPresetDepth,\n} from \"@tolokoban/tgd\";\nimport View, { type Assets } from \"@/components/demo/Tgd\";\n\nimport TextureURL from \"@/assets/image/whale-1024.webp\";\n\nfunction init(context: TgdContext, assets: Assets) {\n\tcontext.camera.transfo.distance = 6;\n\tconst clear = new TgdPainterClear(context, {\n\t\tcolor: [0, 0, 0, 1],\n\t\tdepth: 1,\n\t});\n\tconst texture = new TgdTexture2D(context).loadBitmap(assets.image.texture);\n\tconst mesh = new TgdPainterMesh(context, {\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: texture,\n\t\t}),\n\t});\n\tmesh.transfo.setPosition(-0.5, 0, 0);\n\tconst mesh2 = new TgdPainterMesh(context, {\n\t\tmaterial: new TgdMaterialDiffuse({\n\t\t\tcolor: texture,\n\t\t}),\n\t});\n\tmesh2.transfo.setPosition(0.5, 0, 0);\n\tconst meshPainter = new TgdPainterState(context, {\n\t\tdepth: webglPresetDepth.less,\n\t\tchildren: [clear, mesh, mesh2],\n\t});\n\tconst fb = new TgdPainterFramebuffer(context, {\n\t\tchildren: [meshPainter],\n\t\tdepthBuffer: true,\n\t\ttextureColor0: new TgdTexture2D(context),\n\t});\n\tconst chromaticAberrationFilter = new TgdFilterChromaticAberration({\n\t\tstrength: 10,\n\t});\n\tconst hueRotationFilter = new TgdFilterHueRotation();\n\tconst filters = new TgdPainterFilter(context, {\n\t\tfilters: [hueRotationFilter, chromaticAberrationFilter],\n\t\ttexture: fb.textureColor0,\n\t});\n\tcontext.add(\n\t\tfb,\n\t\tfilters,\n\t\tnew TgdPainterLogic((time, delay) => {\n\t\t\tmesh.transfo.orbitAroundX(delay * Math.sin(time * 0.5));\n\t\t\tmesh.transfo.orbitAroundZ(delay * 0.341);\n\t\t\tmesh2.transfo.orbitAroundX(delay * Math.sin(time * 0.714));\n\t\t\tmesh2.transfo.orbitAroundZ(-delay * 0.471);\n\t\t\tchromaticAberrationFilter.strength = Math.sin(time) * 10;\n\t\t\thueRotationFilter.hueShiftInRadians += delay;\n\t\t}),\n\t);\n\tcontext.play();\n}\n\nexport default function Demo() {\n\treturn (\n\t\t<View\n\t\t\tonReady={init}\n\t\t\tassets={{\n\t\t\t\timage: {\n\t\t\t\t\ttexture: TextureURL,\n\t\t\t\t},\n\t\t\t}}\n\t\t/>\n\t);\n}\n"

export default function DemoContainer() {
    return <>
        <div className="half-left"><Demo /></div>
        <DemoCode focus={FOCUS} full={FULL} />
    </>
}