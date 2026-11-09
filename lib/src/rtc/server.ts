import { TgdEvent } from "@tgd/event"

import { decodeSdp, encodeSdp, waitForIceGathering } from "./signaling"

/**
 * Above this amount of bytes waiting to be sent, `send()` waits for the buffer to drain.
 */
const MAX_BUFFERED_AMOUNT = 1024 * 1024

export interface TgdRealTimeCommunicationServerOptions {
    /**
     * Options of the data channel.
     * Use `{ ordered: false, maxRetransmits: 0 }` for UDP-like messages
     * (fast, but they can be lost or arrive out of order).
     *
     * Default to reliable and ordered messages.
     */
    channel: RTCDataChannelInit
}

/**
 * Peer that initiates a WebRTC connection on a local network, without any signaling server.
 *
 * 1. Send `offer` to the other peer (in a QR code for instance).
 * 2. The other peer sends back its answer: pass it to `setAnswer()`.
 * 3. `eventConnected` is dispatched when the data channel is open,
 *    then you can use `send()` and listen to `eventMessage`.
 */
export class TgdRealTimeCommunicationServer {
    public readonly eventConnected = new TgdEvent<TgdRealTimeCommunicationServer>()
    public readonly eventMessage = new TgdEvent<ArrayBuffer>()
    /**
     * Compressed SDP offer (about 100 bytes), to be sent to the other peer.
     * It is a promise because the ICE candidates must be gathered first.
     */
    public readonly offer: Promise<ArrayBuffer>

    private readonly connection: RTCPeerConnection
    private readonly channel: RTCDataChannel

    constructor(options: Partial<TgdRealTimeCommunicationServerOptions> = {}) {
        // No STUN/TURN server: only the host candidates (local network) are needed.
        this.connection = new RTCPeerConnection({ iceServers: [] })
        const channel = this.connection.createDataChannel("tgd", options.channel)
        channel.binaryType = "arraybuffer"
        channel.bufferedAmountLowThreshold = MAX_BUFFERED_AMOUNT / 2
        channel.addEventListener("open", this.handleOpen)
        channel.addEventListener("message", this.handleMessage)
        this.channel = channel
        this.offer = this.createOffer()
    }

    get connected(): boolean {
        return this.channel.readyState === "open"
    }

    /**
     * @param answer Compressed SDP answer coming from the other peer.
     */
    async setAnswer(answer: ArrayBuffer) {
        // Make sure the local description has been set.
        await this.offer
        await this.connection.setRemoteDescription({
            type: "answer",
            sdp: decodeSdp(answer),
        })
    }

    /**
     * Send a message to the connected peer.
     * If too many bytes are waiting to be sent, wait for the buffer to drain first.
     */
    async send(message: ArrayBuffer) {
        const { channel } = this
        if (channel.readyState !== "open") {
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
        const { channel } = this
        channel.removeEventListener("open", this.handleOpen)
        channel.removeEventListener("message", this.handleMessage)
        channel.close()
        this.connection.close()
    }

    private async createOffer(): Promise<ArrayBuffer> {
        const { connection } = this
        await connection.setLocalDescription(await connection.createOffer())
        await waitForIceGathering(connection)
        const sdp = connection.localDescription?.sdp
        if (!sdp) throw new Error("Unable to create the WebRTC offer!")

        return encodeSdp(sdp)
    }

    private readonly handleOpen = () => {
        this.eventConnected.dispatch(this)
    }

    private readonly handleMessage = (event: MessageEvent) => {
        const { data } = event
        if (data instanceof ArrayBuffer) this.eventMessage.dispatch(data)
    }
}
