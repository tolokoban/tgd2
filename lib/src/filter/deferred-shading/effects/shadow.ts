/**
 * Shadow mapping in screen space.
 *
 * Classic shadow mapping needs the world position of each fragment, which a filter doesn't have.
 * It is rebuilt from the depth texture instead (see `viewPosition()`): the window depth and the
 * UV give a point in normalized device coordinates, and the inverse projection matrix brings
 * it back to camera space.
 *
 * This position `P` is then expressed in the space of the shadow camera
 * (camera space -> world space -> light space) and projected with its projection matrix.
 * This gives the UV where to read the shadow map, and the distance of `P` to the light.
 * If the shadow map holds a smaller distance (plus a bias to avoid shadow acne), something
 * stands between the light and `P`: the pixel is in the shadow.
 *
 * The comparison and the shadow color are the same as {@link TgdMaterialShadow}
 * (see `tgdShadowFragmentCode()`), so a deferred and a forward rendering give the same shadows.
 * Since the position is computed per pixel, there is no `accuracy` option.
 *
 * When the normals are available, two things fight the "shadow acne":
 * - The bias grows with the slope of the surface seen from the light: a face almost parallel
 *   to the light covers a big range of distances within a single texel of the shadow map.
 *   The extra bias is `slopeBias * texelSize * tan(angle)`, where `texelSize` is the size of a texel
 *   in world space at the distance of `P`, and `angle` is between the normal and the light direction.
 * - A surface turned away from the light cannot be lit, so it is always in the shadow.
 *   This matters when {@link TgdPainterShadow} renders the back faces: these faces would
 *   otherwise be compared with themselves.
 */
import type { TgdCamera } from "@tgd/camera"
import type { TgdColor } from "@tgd/color"
import type { TgdMaterialShadowOptions } from "@tgd/material"
import { tgdShadowFragmentCode } from "@tgd/material/shadow-code"
import { TgdMat4 } from "@tgd/math"
import type { TgdProgram } from "@tgd/program"
import type { DeferredShadingEffect } from "./types"

export interface ShadowParameters {
    shadowBias: number
    shadowSlopeBias: number
    shadowColor: TgdColor
}

/**
 * Needs `vec3 P` (position in camera space), `vec4 normal` (encoded as `N * 0.5 + 0.5`)
 * if `hasNormals` is `true`, and modifies `FragColor`.
 */
export function shadowEffect(
    shadow: Omit<TgdMaterialShadowOptions, "material" | "accuracy">,
    hasNormals: boolean,
): DeferredShadingEffect {
    return {
        textures: { uniShadowTexture: shadow.texture },
        uniforms: {
            uniShadowModelViewMatrix: "mat4",
            uniShadowProjectionMatrix: "mat4",
            uniShadowColor: "vec4",
            uniShadowBias: "float",
            uniShadowSlopeBias: "float",
        },
        functions: {
            applyShadow: [
                "// `P` and `N` are in camera space.",
                "vec4 applyShadow(vec4 color, vec3 P, vec3 N) {",
                [
                    "vec4 shadowPosition = uniShadowModelViewMatrix * vec4(P, 1.0);",
                    "// The light looks toward -Z.",
                    "float shadowDistance = -shadowPosition.z;",
                    "vec4 shadowScreen = uniShadowProjectionMatrix * shadowPosition;",
                    "vec2 uv = 0.5 * (vec2(1.0) + shadowScreen.xy / shadowScreen.w);",
                    "float shadowBias = uniShadowBias;",
                    ...(hasNormals
                        ? [
                              "// Cosine of the angle between the normal and the direction toward the light (+Z in light space).",
                              "float cosLight = (mat3(uniShadowModelViewMatrix) * N).z;",
                              "if (cosLight <= 0.0) {",
                              [
                                  "// Turned away from the light: farther than anything in the shadow map.",
                                  "shadowDistance = 1e30;",
                              ],
                              "} else {",
                              [
                                  "// Size of a texel in world space, at the distance of P.",
                                  "// uniShadowProjectionMatrix[3][3] is 1.0 for an orthographic camera, 0.0 for a perspective one.",
                                  "float texelSize = 2.0 / (uniShadowProjectionMatrix[0][0] * float(textureSize(uniShadowTexture, 0).x));",
                                  "if (uniShadowProjectionMatrix[3][3] < 0.5) texelSize *= shadowDistance;",
                                  "// The tangent is clamped, because it is infinite when the face is parallel to the light.",
                                  "float tanLight = min(sqrt(1.0 - cosLight * cosLight) / cosLight, 10.0);",
                                  "shadowBias += uniShadowSlopeBias * texelSize * tanLight;",
                              ],
                              "}",
                          ]
                        : []),
                    tgdShadowFragmentCode(
                        {
                            uniTexture: "uniShadowTexture",
                            uniColor: "uniShadowColor",
                            uniBias: "shadowBias",
                            varDistance: "shadowDistance",
                            screenSize: "vec2(textureSize(uniTexture, 0))",
                        },
                        shadow.inverted ?? false,
                        shadow.shader,
                    ),
                ],
                "}",
            ],
        },
        code: ["FragColor = applyShadow(FragColor, P, normalize(normal.xyz * 2.0 - 1.0));"],
    }
}

const matrixShadow = new TgdMat4()

export function shadowSetUniforms(
    program: TgdProgram,
    parameters: ShadowParameters,
    shadowCamera: TgdCamera,
    matrixViewInverse: TgdMat4,
) {
    // Camera space -> world space -> light space.
    matrixShadow.from(shadowCamera.matrixModelView).multiply(matrixViewInverse)
    program.uniformMatrix4fv("uniShadowModelViewMatrix", matrixShadow)
    program.uniformMatrix4fv("uniShadowProjectionMatrix", shadowCamera.matrixProjection)
    const { R, G, B, A } = parameters.shadowColor
    program.uniform4f("uniShadowColor", R, G, B, A)
    program.uniform1f("uniShadowBias", parameters.shadowBias)
    program.uniform1f("uniShadowSlopeBias", parameters.shadowSlopeBias)
}
