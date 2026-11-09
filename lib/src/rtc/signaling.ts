/**
 * Compact binary encoding of the SDP needed to open a WebRTC data channel on a local network.
 *
 * Only the ICE credentials, the DTLS fingerprint (SHA-256) and the UDP host candidates are kept.
 * Everything else is rebuilt with fixed values by `decodeSdp()`.
 * The result is small enough (about 100 bytes) to fit in a QR code.
 */

const VERSION = 1
const SETUP = ["actpass", "active", "passive"]
const ADDRESS_MDNS = 0
const ADDRESS_IPV4 = 4
const ADDRESS_IPV6 = 6
const ADDRESS_STRING = 255
const ICE_GATHERING_TIMEOUT = 3000

export function encodeSdp(sdp: string): ArrayBuffer {
    let ufrag = ""
    let pwd = ""
    let fingerprint = ""
    let setup = "actpass"
    const candidates: Array<{ address: string; port: number; priority: number }> = []
    for (const line of sdp.split(/\r?\n/)) {
        if (line.startsWith("a=ice-ufrag:")) ufrag = line.slice("a=ice-ufrag:".length)
        else if (line.startsWith("a=ice-pwd:")) pwd = line.slice("a=ice-pwd:".length)
        else if (line.startsWith("a=setup:")) setup = line.slice("a=setup:".length)
        else if (line.startsWith("a=fingerprint:")) {
            const [algo, value] = line.slice("a=fingerprint:".length).split(" ")
            if (algo.toLowerCase() !== "sha-256") {
                throw new Error(`Unsupported fingerprint algorithm: ${algo}`)
            }
            fingerprint = value
        } else if (line.startsWith("a=candidate:")) {
            // a=candidate:<foundation> <component> <protocol> <priority> <address> <port> typ <type> ...
            const [, component, protocol, priority, address, port, , type] = line.split(" ")
            if (component !== "1" || protocol.toLowerCase() !== "udp" || type !== "host") continue
            candidates.push({ address, port: Number(port), priority: Number(priority) })
        }
    }
    if (!ufrag || !pwd || !fingerprint) throw new Error("Invalid SDP: missing ICE credentials or fingerprint!")

    const bytes: number[] = [VERSION, Math.max(0, SETUP.indexOf(setup))]
    pushString(bytes, ufrag)
    pushString(bytes, pwd)
    for (const hex of fingerprint.split(":")) bytes.push(Number.parseInt(hex, 16))
    bytes.push(candidates.length)
    for (const { address, port, priority } of candidates) {
        pushAddress(bytes, address)
        bytes.push((port >> 8) & 0xff, port & 0xff)
        bytes.push((priority >>> 24) & 0xff, (priority >> 16) & 0xff, (priority >> 8) & 0xff, priority & 0xff)
    }
    return new Uint8Array(bytes).buffer
}

export function decodeSdp(data: ArrayBuffer): string {
    const bytes = new Uint8Array(data)
    let cursor = 0
    const next = () => {
        if (cursor >= bytes.length) throw new Error("Invalid compressed SDP: unexpected end of data!")
        return bytes[cursor++]
    }
    const nextString = () => {
        const length = next()
        let text = ""
        for (let i = 0; i < length; i++) text += String.fromCharCode(next())
        return text
    }
    const version = next()
    if (version !== VERSION) throw new Error(`Unsupported compressed SDP version: ${version}`)

    const setup = SETUP[next()] ?? "actpass"
    const ufrag = nextString()
    const pwd = nextString()
    const fingerprint: string[] = []
    for (let i = 0; i < 32; i++) fingerprint.push(next().toString(16).toUpperCase().padStart(2, "0"))
    const lines = [
        "v=0",
        `o=- ${Math.floor(Math.random() * 1e15)} 2 IN IP4 127.0.0.1`,
        "s=-",
        "t=0 0",
        "a=group:BUNDLE 0",
        "a=msid-semantic: WMS",
        "m=application 9 UDP/DTLS/SCTP webrtc-datachannel",
        "c=IN IP4 0.0.0.0",
        `a=ice-ufrag:${ufrag}`,
        `a=ice-pwd:${pwd}`,
        `a=fingerprint:sha-256 ${fingerprint.join(":")}`,
        `a=setup:${setup}`,
        "a=mid:0",
        "a=sctp-port:5000",
        "a=max-message-size:262144",
    ]
    const count = next()
    for (let i = 0; i < count; i++) {
        const kind = next()
        let address: string
        if (kind === ADDRESS_IPV4) {
            address = [next(), next(), next(), next()].join(".")
        } else if (kind === ADDRESS_IPV6 || kind === ADDRESS_MDNS) {
            const hex: string[] = []
            for (let k = 0; k < 16; k++) hex.push(next().toString(16).padStart(2, "0"))
            const text = hex.join("")
            address =
                kind === ADDRESS_MDNS
                    ? `${text.slice(0, 8)}-${text.slice(8, 12)}-${text.slice(12, 16)}-${text.slice(16, 20)}-${text.slice(20)}.local`
                    : (text.match(/..../g) ?? []).join(":")
        } else if (kind === ADDRESS_STRING) {
            address = nextString()
        } else {
            throw new Error(`Invalid compressed SDP: unknown address kind ${kind}!`)
        }
        const port = (next() << 8) | next()
        const priority = ((next() << 24) | (next() << 16) | (next() << 8) | next()) >>> 0
        lines.push(`a=candidate:${i + 1} 1 udp ${priority} ${address} ${port} typ host`)
    }
    lines.push("a=end-of-candidates")
    return `${lines.join("\r\n")}\r\n`
}

/**
 * Resolves when all the ICE candidates have been gathered,
 * so the local description is complete and can be sent in one go.
 */
export function waitForIceGathering(connection: RTCPeerConnection): Promise<void> {
    return new Promise((resolve) => {
        if (connection.iceGatheringState === "complete") {
            resolve()
            return
        }
        const timeout = globalThis.setTimeout(done, ICE_GATHERING_TIMEOUT)
        function done() {
            globalThis.clearTimeout(timeout)
            connection.removeEventListener("icegatheringstatechange", check)
            resolve()
        }
        function check() {
            if (connection.iceGatheringState === "complete") done()
        }
        connection.addEventListener("icegatheringstatechange", check)
    })
}

function pushString(bytes: number[], text: string) {
    if (text.length > 255) throw new Error(`String too long to be encoded: "${text}"`)
    bytes.push(text.length)
    for (let i = 0; i < text.length; i++) bytes.push(text.charCodeAt(i) & 0xff)
}

function pushAddress(bytes: number[], address: string) {
    const mdns = /^([\da-f]{8})-([\da-f]{4})-([\da-f]{4})-([\da-f]{4})-([\da-f]{12})\.local$/i.exec(address)
    if (mdns) {
        bytes.push(ADDRESS_MDNS)
        pushHex(bytes, mdns.slice(1).join(""))
        return
    }
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(address)) {
        bytes.push(ADDRESS_IPV4, ...address.split(".").map(Number))
        return
    }
    const ipv6 = expandIpv6(address)
    if (ipv6) {
        bytes.push(ADDRESS_IPV6)
        pushHex(bytes, ipv6)
        return
    }
    bytes.push(ADDRESS_STRING)
    pushString(bytes, address)
}

function pushHex(bytes: number[], hex: string) {
    for (let i = 0; i < hex.length; i += 2) bytes.push(Number.parseInt(hex.slice(i, i + 2), 16))
}

/**
 * @returns The 32 hexadecimal digits of the address, or `null` if it is not a valid IPv6.
 */
function expandIpv6(address: string): string | null {
    if (!/^[\da-f:]+$/i.test(address)) return null

    const halves = address.split("::")
    if (halves.length > 2) return null

    const head = halves[0] ? halves[0].split(":") : []
    const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : []
    const missing = 8 - head.length - tail.length
    if (halves.length === 1 ? missing !== 0 : missing < 1) return null

    const groups = [...head, ...new Array<string>(missing).fill("0"), ...tail]
    if (groups.some((group) => group.length === 0 || group.length > 4)) return null

    return groups.map((group) => group.padStart(4, "0")).join("")
}
