import { type TgdQRCodeErrorCorrection, tgdQRCodeCreate, tgdQRCodeRead } from "@tolokoban/tgd"
import { ViewInputText, ViewOptions } from "@tolokoban/ui"
import React from "react"

export default function Demo() {
    const [text, setText] = React.useState("https://tolokoban.github.io/tgd2")
    const [errorCorrection, setErrorCorrection] = React.useState<TgdQRCodeErrorCorrection>("M")
    const [decoded, setDecoded] = React.useState<string | null>(null)
    const [error, setError] = React.useState("")
    const refContainer = React.useRef<HTMLDivElement | null>(null)
    React.useEffect(() => {
        const container = refContainer.current
        if (!container) return

        try {
            const canvas = createAndCheck(text, errorCorrection, setDecoded)
            container.replaceChildren(canvas)
            setError("")
        } catch (ex) {
            container.replaceChildren()
            setError(ex instanceof Error ? ex.message : `${ex}`)
        }
    }, [text, errorCorrection])
    return (
        <div>
            <ViewInputText label="Text to encode" value={text} onChange={setText} />
            <ViewOptions
                label="Error correction"
                value={errorCorrection}
                onChange={(value) => setErrorCorrection(value as TgdQRCodeErrorCorrection)}>
                <div key="L">L (7%)</div>
                <div key="M">M (15%)</div>
                <div key="Q">Q (25%)</div>
                <div key="H">H (30%)</div>
            </ViewOptions>
            <div ref={refContainer} />
            {error ? (
                <p style={{ color: "#f77" }}>{error}</p>
            ) : (
                <p>
                    <code>tgdQRCodeRead()</code> reads back: <b>{decoded ?? "(nothing)"}</b>
                </p>
            )}
        </div>
    )
}

// #begin createAndCheck()
function createAndCheck(
    text: string,
    errorCorrection: TgdQRCodeErrorCorrection,
    setDecoded: (text: string | null) => void,
): HTMLCanvasElement {
    const canvas = tgdQRCodeCreate(text, {
        size: 256,
        errorCorrection,
        margin: 2,
    })
    // Decode the image we just created, to check the round trip.
    setDecoded(tgdQRCodeRead(canvas))
    return canvas
}
// #end
