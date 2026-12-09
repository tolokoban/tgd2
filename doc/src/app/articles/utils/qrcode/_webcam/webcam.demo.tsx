import { type TgdQRCodeGeometry, tgdQRCodeWebcam } from "@tolokoban/tgd"
import { IconCamera, IconClose, ViewButton } from "@tolokoban/ui"
import React from "react"

export default function Demo() {
    const [scanning, setScanning] = React.useState(false)
    const [result, setResult] = React.useState("")
    const refVideo = React.useRef<HTMLVideoElement | null>(null)
    const refOverlay = React.useRef<HTMLCanvasElement | null>(null)
    const refAbort = React.useRef<AbortController | null>(null)
    // Stop the webcam if the user leaves the page.
    React.useEffect(() => () => refAbort.current?.abort(), [])
    const start = () => {
        const video = refVideo.current
        const overlay = refOverlay.current
        if (!video || !overlay) return

        const abort = new AbortController()
        refAbort.current = abort
        setScanning(true)
        setResult("")
        scan(video, overlay, abort.signal)
            .then((text) => setResult(text ?? "Cancelled."))
            .catch((ex) => setResult(`Error: ${ex instanceof Error ? ex.message : ex}`))
            .finally(() => setScanning(false))
    }
    return (
        <div>
            {scanning ? (
                <ViewButton icon={IconClose} onClick={() => refAbort.current?.abort()}>
                    Stop
                </ViewButton>
            ) : (
                <ViewButton icon={IconCamera} onClick={start}>
                    Scan a QR Code with the webcam
                </ViewButton>
            )}
            <div
                style={{
                    position: "relative",
                    maxWidth: "480px",
                    display: scanning ? "block" : "none",
                }}>
                <video ref={refVideo} style={{ width: "100%", display: "block" }} />
                <canvas ref={refOverlay} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
            </div>
            {result && (
                <p>
                    Result: <b>{result}</b>
                </p>
            )}
        </div>
    )
}

// #begin scan()
function scan(video: HTMLVideoElement, overlay: HTMLCanvasElement, signal: AbortSignal) {
    return tgdQRCodeWebcam({
        signal,
        video,
        onFrame: (geometry) => drawOverlay(overlay, video, geometry),
    })
}
// #end

// #begin drawOverlay()
function drawOverlay(overlay: HTMLCanvasElement, video: HTMLVideoElement, geometry: TgdQRCodeGeometry | null) {
    // The geometry is in the pixels of the video stream.
    overlay.width = video.videoWidth
    overlay.height = video.videoHeight
    const ctx = overlay.getContext("2d")
    if (!ctx || !geometry) return

    const { x0, y0, x1, y1, x2, y2, x3, y3 } = geometry
    ctx.strokeStyle = "#0f0"
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.lineTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.lineTo(x3, y3)
    ctx.closePath()
    ctx.stroke()
}
// #end
