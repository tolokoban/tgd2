import { type TgdQRCodeGeometry, tgdQRCodeCreate, tgdQRCodeExtract, tgdQRCodeFind, tgdQRCodeRead } from "@tolokoban/tgd"
import React from "react"
import InputFile from "@/components/InputFile"

export default function Demo() {
    const [result, setResult] = React.useState("")
    const refPhoto = React.useRef<HTMLDivElement | null>(null)
    const refExtracted = React.useRef<HTMLDivElement | null>(null)
    const analyze = React.useCallback((photo: HTMLCanvasElement) => {
        const photoContainer = refPhoto.current
        const extractedContainer = refExtracted.current
        if (!photoContainer || !extractedContainer) return

        const { extracted, text } = findAndRead(photo)
        photo.style.width = "100%"
        photoContainer.replaceChildren(photo)
        extractedContainer.replaceChildren(...(extracted ? [extracted] : []))
        setResult(text ?? "No QR Code has been found.")
    }, [])
    React.useEffect(() => analyze(makeSamplePhoto()), [analyze])
    const handleLoad = ({ data, type }: { data: ArrayBuffer | string; type: string }) => {
        const img = new Image()
        img.onload = () => analyze(imageToCanvas(img))
        img.src = URL.createObjectURL(new Blob([data], { type }))
    }
    return (
        <div>
            <InputFile accept="image/*" onLoad={handleLoad}>
                Load your own photo
            </InputFile>
            <div style={{ display: "flex", gap: "1em", alignItems: "flex-start" }}>
                <div ref={refPhoto} style={{ flex: "2 1 0" }} />
                <div ref={refExtracted} style={{ flex: "1 1 0" }} />
            </div>
            <p>
                Result: <b>{result}</b>
            </p>
        </div>
    )
}

// #begin findAndRead()
function findAndRead(photo: HTMLCanvasElement) {
    const geometry = tgdQRCodeFind(photo)
    if (!geometry) return { extracted: null, text: null }

    const extracted = tgdQRCodeExtract(photo, geometry)
    // Draw the outline after the extraction, so it does not alter the QR Code.
    drawGeometry(photo, geometry)
    return { extracted, text: tgdQRCodeRead(extracted) }
}
// #end

// #begin drawGeometry()
function drawGeometry(canvas: HTMLCanvasElement, geometry: TgdQRCodeGeometry) {
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const { x0, y0, x1, y1, x2, y2, x3, y3 } = geometry
    ctx.strokeStyle = "#f0f"
    ctx.lineWidth = Math.max(3, canvas.width / 100)
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.lineTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.lineTo(x3, y3)
    ctx.closePath()
    ctx.stroke()
}
// #end

// #begin makeSamplePhoto()
/**
 * A fake photo: a rotated QR Code on a gradient.
 */
function makeSamplePhoto(): HTMLCanvasElement {
    const canvas = document.createElement("canvas")
    canvas.width = 640
    canvas.height = 480
    const ctx = canvas.getContext("2d")
    if (!ctx) return canvas

    const gradient = ctx.createLinearGradient(0, 0, 640, 480)
    gradient.addColorStop(0, "#555")
    gradient.addColorStop(1, "#ccc")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 640, 480)
    const qrcode = tgdQRCodeCreate("Found me!", { size: 220, margin: 2 })
    ctx.save()
    ctx.translate(320, 240)
    ctx.rotate(0.5)
    ctx.transform(1, 0.15, -0.1, 0.9, 0, 0)
    ctx.drawImage(qrcode, -110, -110)
    ctx.restore()
    return canvas
}
// #end

// #begin imageToCanvas()
/**
 * Photos from phones are big: 1024 pixels are enough to find a QR Code.
 */
function imageToCanvas(img: HTMLImageElement): HTMLCanvasElement {
    const scale = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(img.naturalWidth * scale)
    canvas.height = Math.round(img.naturalHeight * scale)
    canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height)
    URL.revokeObjectURL(img.src)
    return canvas
}
// #end
