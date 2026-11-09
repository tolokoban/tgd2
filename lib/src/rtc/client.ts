import { TgdEvent } from "@tgd/event"

import { decodeSdp, encodeSdp, waitForIceGathering } from "./signaling"

/**
 * Above this amount of bytes waiting to be sent, `send()` waits for the buffer to drain.
 */
const MAX_BUFFERED_AMOUNT = 1024 * 1024

/**
 * Peer that joins a WebRTC connection initiated by a `TgdRealTimeCommunicationServer`,
 * on a local network, without any signaling server.
 *
 * 1. Create it with the `offer` of the server (read from a QR code for instance).
 * 2. Send `answer` back to the server, which passes it to its `setAnswer()`.
 * 3. `eventConnected` is dispatched when the data channel is open,
 *    then you can use `send()` and listen to `eventMessage`.
 */
export class TgdRealTimeCommunicationClient {
    public readonly eventConnected = new TgdEvent<TgdRealTimeCommunicationClient>()
    public readonly eventMessage = new TgdEvent<ArrayBuffer>()
    /**
     * Compressed SDP answer (about 100 bytes), to be sent back to the server.
     * It is a promise because the ICE candidates must be gathered first.
     */
    public readonly answer: Promise<ArrayBuffer>

    private readonly connection: RTCPeerConnection
    private channel: RTCDataChannel | null = null

    /**
     * @param offer Compressed SDP offer coming from `TgdRealTimeCommunicationServer.offer`.
     */
    constructor(offer: ArrayBuffer) {
        // No STUN/TURN server: only the host candidates (local network) are needed.
        this.connection = new RTCPeerConnection({ iceServers: [] })
        this.connection.addEventListener("datachannel", this.handleDataChannel)
        this.answer = this.createAnswer(offer)
    }

    get connected(): boolean {
        return this.channel?.readyState === "open"
    }

    /**
     * Send a message to the connected peer.
     * If too many bytes are waiting to be sent, wait for the buffer to drain first.
     */
    async send(message: ArrayBuffer) {
        const { channel } = this
        if (channel?.readyState !== "open") {
            throw new Error("Cannot send a message: the peer is not connected!")
        }
        if (channel.bufferedAmount > MAX_BUFFERED_AMOUNT) {
            await new Promise((resolve) => channel.addEventListener("bufferedamountlow", resolve, { once: true }))
        }
        channel.send(message)
    }

    /**
     * Close the connection.
     */
    delete() {
        const { channel, connection } = this
        connection.removeEventListener("datachannel", this.handleDataChannel)
        if (channel) {
            channel.removeEventListener("open", this.handleOpen)
            channel.removeEventListener("message", this.handleMessage)
            channel.close()
            this.channel = null
        }
        connection.close()
    }

    private async createAnswer(offer: ArrayBuffer): Promise<ArrayBuffer> {
        const { connection } = this
        await connection.setRemoteDescription({
            type: "offer",
            sdp: decodeSdp(offer),
        })
        await connection.setLocalDescription(await connection.createAnswer())
        await waitForIceGathering(connection)
        const sdp = connection.localDescription?.sdp
        if (!sdp) throw new Error("Unable to create the WebRTC answer!")

        return encodeSdp(sdp)
    }

    private readonly handleDataChannel = ({ channel }: RTCDataChannelEvent) => {
        channel.binaryType = "arraybuffer"
        channel.bufferedAmountLowThreshold = MAX_BUFFERED_AMOUNT / 2
        channel.addEventListener("open", this.handleOpen)
        channel.addEventListener("message", this.handleMessage)
        this.channel = channel
        // The channel can already be open when we receive it.
        if (channel.readyState === "open") this.handleOpen()
    }

    private readonly handleOpen = () => {
        this.eventConnected.dispatch(this)
    }

    private readonly handleMessage = (event: MessageEvent) => {
        const { data } = event
        if (data instanceof ArrayBuffer) this.eventMessage.dispatch(data)
    }
}
