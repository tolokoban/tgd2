import { decodeGrid } from "./decoder"
import { detectQRCodeGeometries } from "./detector"
import { binarize, readImageData, sampleGrid } from "./image"
import type { TgdQRCodeGeometry } from "./types"

export interface TgdQRCodeWebcamOptions {
    /**
     * Abort this signal to stop the webcam. The promise then resolves to `null`.
     */
    signal: AbortSignal
    /**
     * If defined, the stream of the webcam is displayed in this element,
     * so the user can see what is being scanned.
     * Its `srcObject` is reset to `null` when the scan is over.
     */
    video: HTMLVideoElement
    /**
     * Which camera to use, on devices that have several.
     * `"environment"` is the camera at the back of a phone, `"user"` the one facing the user.
     *
     * Default to **"environment"**.
     */
    facingMode: "environment" | "user"
    /**
     * Seconds to wait between two scans. Increase it to spare the CPU of slow devices.
     *
     * Default to **0.1**.
     */
    interval: number
    /**
     * Called after each scan, with the position of the QR Code in the video
     * (in pixels of the video stream: `video.videoWidth` × `video.videoHeight`),
     * or `null` if no QR Code has been found.
     * Useful to draw a frame around the detected QR Code.
     */
    onFrame(geometry: TgdQRCodeGeometry | null): void
}

/**
 * Biggest side, in pixels, of the frames we analyze: bigger is slower, and rarely more accurate.
 */
const MAX_FRAME_SIZE = 800

/**
 * Open the webcam and look for a QR Code in the stream.
 *
 * @example
 * ```ts
 * const abort = new AbortController()
 * cancelButton.onclick = () => abort.abort()
 * const text = await tgdQRCodeWebcam({ signal: abort.signal, video: myVideoElement })
 * if (text !== null) console.log("QR Code:", text)
 * ```
 * @returns A promise that resolves to the decoded text as soon as a QR Code is
 * read (and the webcam is stopped), or to `null` if `options.signal` has been aborted.
 * @throws If the webcam cannot be opened (no camera, permission denied...).
 */
export async function tgdQRCodeWebcam(options: Partial<TgdQRCodeWebcamOptions> = {}): Promise<string | null> {
    const { signal, facingMode = "environment", interval = 0.1, onFrame } = options
    if (signal?.aborted) return null

    if (!globalThis.navigator?.mediaDevices?.getUserMedia) {
        throw new Error("[tgdQRCodeWebcam] This browser cannot access the webcam!")
    }

    const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facingMode } },
        audio: false,
    })
    const video = options.video ?? document.createElement("video")
    let frameRequest = 0
    let timeout: ReturnType<typeof setTimeout> | undefined
    let handleAbort: (() => void) | null = null
    try {
        // Aborted while the user was answering the permission dialog.
        if (signal?.aborted) return null

        video.muted = true
        video.playsInline = true
        video.srcObject = stream
        await video.play()
        return await new Promise<string | null>((resolve) => {
            handleAbort = () => resolve(null)
            signal?.addEventListener("abort", handleAbort)
            if (signal?.aborted) {
                resolve(null)
                return
            }

            const scan = () => {
                if (signal?.aborted) return

                const text = scanFrame(video, onFrame)
                if (text !== null) {
                    resolve(text)
                    return
                }

                timeout = setTimeout(() => {
                    frameRequest = requestNextFrame(video, scan)
                }, interval * 1000)
            }
            frameRequest = requestNextFrame(video, scan)
        })
    } finally {
        clearTimeout(timeout)
        cancelNextFrame(video, frameRequest)
        if (handleAbort) signal?.removeEventListener("abort", handleAbort)
        for (const track of stream.getTracks()) track.stop()
        if (video.srcObject === stream) video.srcObject = null
    }
}

function scanFrame(video: HTMLVideoElement, onFrame: ((geometry: TgdQRCodeGeometry | null) => void) | undefined) {
    if (video.videoWidth < 1 || video.videoHeight < 1) return null

    const { imageData, scale } = readImageData(video, MAX_FRAME_SIZE)
    const image = binarize(imageData)
    const geometries = detectQRCodeGeometries(image)
    onFrame?.(geometries.length > 0 ? scaleGeometry(geometries[0], 1 / scale) : null)
    for (const geometry of geometries) {
        const text = decodeGrid(sampleGrid(image, geometry))
        if (text !== null) return text
    }
    return null
}

function scaleGeometry(geometry: TgdQRCodeGeometry, factor: number): TgdQRCodeGeometry {
    return {
        x0: geometry.x0 * factor,
        y0: geometry.y0 * factor,
        x1: geometry.x1 * factor,
        y1: geometry.y1 * factor,
        x2: geometry.x2 * factor,
        y2: geometry.y2 * factor,
        x3: geometry.x3 * factor,
        y3: geometry.y3 * factor,
        modules: geometry.modules,
    }
}

/**
 * Wait for a new frame of the video if the browser can tell us (`requestVideoFrameCallback`),
 * or for the next animation frame otherwise.
 */
function requestNextFrame(video: HTMLVideoElement, callback: () => void): number {
    if (typeof video.requestVideoFrameCallback === "function") return video.requestVideoFrameCallback(callback)

    return globalThis.requestAnimationFrame(callback)
}

function cancelNextFrame(video: HTMLVideoElement, id: number) {
    if (typeof video.cancelVideoFrameCallback === "function") video.cancelVideoFrameCallback(id)
    else globalThis.cancelAnimationFrame(id)
}
