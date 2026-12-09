import { TgdEventPriority } from "@tgd/event"
import {
    TgdInputPointerEventMove,
    TgdInputPointerEventFinger,
    TgdInputPointerEventTap,
    TgdInputPointerEventZoom,
    TgdInputPointerEventTapMultiple,
    TgdInputPointerEventScale,
    TgdInputPointerEventRotate,
} from "@tgd/types"
import { TgdUtilCyclicBuffer } from "@tgd/utils"

const MOUSE_BUTTON_RIGHT = 2

interface TgdInputPointerGesture {
    /** Distance between the two fingers at the start of the gesture (in CSS pixels). */
    distance: number
    /** Angle of the vector from first to second finger, unwrapped to be continuous. */
    angle: number
    /** Last angle of the vector from first to second finger, between -PI and +PI. */
    rawAngle: number
    /** Angle of the vector from first to second finger at the start of the gesture. */
    startAngle: number
    /** Last dispatched scale. */
    scale: number
}

export class TgdInputPointer {
    readonly eventTap = new TgdEventPriority<Readonly<TgdInputPointerEventTap>>()
    readonly eventTapMultiple = new TgdEventPriority<Readonly<TgdInputPointerEventTapMultiple>>()
    readonly eventMoveStart = new TgdEventPriority<Readonly<TgdInputPointerEventMove>>()
    readonly eventMove = new TgdEventPriority<Readonly<TgdInputPointerEventMove>>()
    readonly eventHover = new TgdEventPriority<Readonly<TgdInputPointerEventMove>>()
    readonly eventMoveEnd = new TgdEventPriority<Readonly<TgdInputPointerEventMove>>()
    readonly eventZoom = new TgdEventPriority<Readonly<TgdInputPointerEventZoom>>()
    /**
     * Two fingers pinch on a touch screen, or Shift+drag vertically (see `shiftDragGesture`).
     * `scale` is relative to the start of the gesture.
     */
    readonly eventScale = new TgdEventPriority<Readonly<TgdInputPointerEventScale>>()
    /**
     * A scale gesture begins: a second finger touches the screen, or the pointer goes down with Shift.
     * `scale` is always 1. Use it to save the state of what you want to scale.
     */
    readonly eventScaleStart = new TgdEventPriority<Readonly<TgdInputPointerEventScale>>()
    /**
     * A scale gesture ends: less than two fingers remain, or the Shift+drag pointer goes up.
     * `scale` and `current` are the ones of the last `eventScale`.
     */
    readonly eventScaleEnd = new TgdEventPriority<Readonly<TgdInputPointerEventScale>>()
    /**
     * Two fingers rotation on a touch screen, or Shift+drag horizontally (see `shiftDragGesture`).
     * `angle` is in radians, counter-clockwise, relative to the start of the gesture.
     */
    readonly eventRotate = new TgdEventPriority<Readonly<TgdInputPointerEventRotate>>()
    /**
     * A rotate gesture begins: a second finger touches the screen, or the pointer goes down with Shift.
     * `angle` is always 0. Use it to save the state of what you want to rotate.
     */
    readonly eventRotateStart = new TgdEventPriority<Readonly<TgdInputPointerEventRotate>>()
    /**
     * A rotate gesture ends: less than two fingers remain, or the Shift+drag pointer goes up.
     * `angle` and `current` are the ones of the last `eventRotate`.
     */
    readonly eventRotateEnd = new TgdEventPriority<Readonly<TgdInputPointerEventRotate>>()
    /**
     * This is a tap only of the pointer touched for less that
     * `tapDelay` milliseconds.
     */
    public tapDelay = 300
    /**
     * If `true`, dragging with the Shift key held down emulates the two fingers gesture
     * for devices without touch screen: horizontal moves trigger `eventRotate`,
     * vertical moves trigger `eventScale`. The center of the gesture is where the
     * pointer went down.
     *
     * The Shift key is only checked when the pointer goes down.
     * Note that `eventMove` is still dispatched during the gesture.
     */
    public shiftDragGesture = true
    /**
     * Shift+drag gesture: horizontal distance for a full turn,
     * as a fraction of the canvas width (`1.0` means the full width).
     * Dragging to the right rotates counter-clockwise.
     */
    public shiftDragWidthPerTurn = 1
    /**
     * Shift+drag gesture: vertical distance to double the scale,
     * as a fraction of the canvas height (`1.0` means the full height).
     * Dragging up enlarges, dragging down shrinks.
     */
    public shiftDragHeightPerDoubling = 0.5

    private moves = new TgdUtilCyclicBuffer<TgdInputPointerEventFinger>(8)

    private controlKeys = {
        altKey: false,
        ctrlKey: false,
        metaKey: false,
        shiftKey: false,
    }
    private start: TgdInputPointerEventFinger = {
        x: 0,
        y: 0,
        t: 0,
        fingersCount: 1,
    }
    private current: TgdInputPointerEventFinger = {
        x: 0,
        y: 0,
        t: 0,
        fingersCount: 1,
    }
    private previous: TgdInputPointerEventFinger = {
        x: 0,
        y: 0,
        t: 0,
        fingersCount: 1,
    }
    /**
     * To manage multi taps.
     */
    private lastTap: TgdInputPointerEventFinger | null = null
    private tapsCount = 0
    /**
     * If not null, the pointer is touching.
     */
    private pointerEvent: PointerEvent | null = null
    /**
     * Client coordinates of every pointer currently touching the canvas,
     * in the order they went down.
     */
    private readonly activePointers = new Map<number, { clientX: number; clientY: number }>()
    /**
     * If not null, a two fingers gesture (pinch/rotate) is in progress.
     */
    private gesture: TgdInputPointerGesture | null = null
    /**
     * If not null, a Shift+drag gesture is in progress.
     * Holds the client coordinates of the point where the pointer went down.
     */
    private shiftGesture: { clientX: number; clientY: number } | null = null
    /**
     * Center (client coordinates), scale and angle of the last gesture event.
     * Used to dispatch the "End" events.
     */
    private gestureLast = { clientX: 0, clientY: 0, scale: 1, angle: 0 }

    constructor(private readonly canvas?: HTMLCanvasElement) {
        if (!canvas) return

        canvas.addEventListener("pointerdown", this.handlePointerDown, true)
        canvas.addEventListener("wheel", this.handleCanvasWheel)
        canvas.addEventListener("contextmenu", this.handleContextMenu)
        canvas.addEventListener("pointermove", this.handlePointerMove)
        canvas.addEventListener("pointerup", this.handlePointerUp)
        canvas.addEventListener("pointercancel", this.handlePointerUp)
    }

    get x() {
        return this.moves.newest?.x ?? 0
    }
    get y() {
        return this.moves.newest?.y ?? 0
    }

    get speedX() {
        const x1 = this.moves.newest?.x ?? 0
        const t1 = Date.now() * 1e-3
        const x0 = this.moves.oldest?.x ?? 0
        const t0 = this.moves.oldest?.t ?? 0
        return t0 < t1 ? (1e3 * (x1 - x0)) / (t1 - t0) : 0
    }
    get speedY() {
        const y1 = this.moves.newest?.y ?? 0
        const t1 = Date.now() * 1e-3
        const y0 = this.moves.oldest?.y ?? 0
        const t0 = this.moves.oldest?.t ?? 0
        return t0 < t1 ? (1e3 * (y1 - y0)) / (t1 - t0) : 0
    }

    isTouching(hitTest?: (event: Readonly<TgdInputPointerEventFinger>) => boolean) {
        if (!this.pointerEvent) return false

        if (!hitTest) return true

        return hitTest(this.current)
    }

    detach() {
        const { canvas } = this
        if (!canvas) return

        canvas.removeEventListener("pointerdown", this.handlePointerDown, true)
        canvas.removeEventListener("wheel", this.handleCanvasWheel)
        canvas.removeEventListener("contextmenu", this.handleContextMenu)
        canvas.removeEventListener("pointermove", this.handlePointerMove)
        canvas.removeEventListener("pointerup", this.handlePointerUp)
        canvas.removeEventListener("pointercancel", this.handlePointerUp)
    }

    private readonly handleContextMenu = (event: { preventDefault: () => void }) => {
        event.preventDefault()
    }

    private readonly handleCanvasWheel = (event: WheelEvent) => {
        const eventDelta = event.deltaX + event.deltaY + event.deltaZ
        const delta = eventDelta > 0 ? 1 : -1
        this.eventZoom.dispatch({
            ...resolvePointerButtons(event),
            current: this.getPoint(event),
            direction: delta,
            preventDefault: () => event.preventDefault(),
            ...this.controlKeys,
        })
    }

    private readonly handlePointerDown = (event: PointerEvent) => {
        this.activePointers.set(event.pointerId, {
            clientX: event.clientX,
            clientY: event.clientY,
        })
        if (!event.isPrimary) {
            this.canvas?.setPointerCapture(event.pointerId)
            if (this.shiftGesture) {
                // A two fingers gesture replaces the Shift+drag one.
                this.shiftGesture = null
                this.gestureEnd(event)
            }
            this.gestureStart(event)
            return
        }

        if (this.shiftGesture) this.gestureEnd(event)
        this.shiftGesture =
            this.shiftDragGesture && event.shiftKey && this.activePointers.size === 1
                ? { clientX: event.clientX, clientY: event.clientY }
                : null

        this.canvas?.setPointerCapture(event.pointerId)
        event.preventDefault()
        event.stopPropagation()
        this.pointerEvent = event
        const point = this.getPoint(event)
        this.start = this.current = this.previous = point
        this.eventMoveStart.dispatch({
            ...resolvePointerButtons(event),
            start: point,
            current: point,
            previous: point,
            ...this.controlKeys,
        })
        if (this.shiftGesture) {
            this.gestureDispatch(event, event.clientX, event.clientY, 1, 0, "start")
        }
    }

    private readonly handlePointerMove = (event: PointerEvent) => {
        if (this.activePointers.has(event.pointerId)) {
            this.activePointers.set(event.pointerId, {
                clientX: event.clientX,
                clientY: event.clientY,
            })
            this.gestureUpdate(event)
            this.shiftGestureUpdate(event)
        }
        const point = this.getPoint(event)
        this.moves.push(point)
        if (!event.isPrimary || !this.canvas) return

        this.previous = this.current
        this.current = point
        const output: TgdInputPointerEventMove = {
            ...resolvePointerButtons(event),
            start: this.start,
            current: this.current,
            previous: this.previous,
            ...this.controlKeys,
        }
        this.eventHover.dispatch(output)
        if (this.pointerEvent) {
            this.eventMove.dispatch(output)
        }
    }

    private readonly handlePointerUp = (event: PointerEvent) => {
        this.activePointers.delete(event.pointerId)
        if (this.activePointers.size === 0 && this.shiftGesture) {
            this.shiftGesture = null
            this.gestureEnd(event)
        }
        if (this.activePointers.size < 2) {
            if (this.gesture) {
                this.gesture = null
                this.gestureEnd(event)
            }
        } else {
            this.gestureStart(event)
        }
        if (!event.isPrimary || !this.pointerEvent) return

        event.preventDefault()
        this.current = this.getPoint(event)
        this.eventMoveEnd.dispatch({
            ...resolvePointerButtons(event),
            start: this.start,
            current: this.current,
            previous: this.previous,
            ...this.controlKeys,
        })
        this.pointerEvent = null
        // Tap event.
        const seconds = event.timeStamp * 1e-3
        if (seconds - this.start.t < this.tapDelay) {
            let tapEventEnabled = true
            if (this.isMultiTap(this.start)) {
                this.tapsCount++
                this.eventTapMultiple.dispatch({
                    ...resolvePointerButtons(event),
                    tapsCount: this.tapsCount,
                    ...this.current,
                    start: this.start,
                    ...this.controlKeys,
                    preventTap: () => {
                        tapEventEnabled = false
                    },
                })
            } else {
                this.tapsCount = 1
            }
            if (tapEventEnabled) {
                this.eventTap.dispatch({
                    ...resolvePointerButtons(event),
                    ...this.current,
                    start: this.start,
                    ...this.controlKeys,
                })
            }
            this.lastTap = structuredClone(this.start)
        }
    }

    /**
     * (Re)start a two fingers gesture with the two oldest active pointers.
     * If a gesture is already in progress (a third finger came or left),
     * the scale and the angle stay continuous, and no "Start" event is dispatched.
     */
    private gestureStart(event: PointerEvent) {
        const fingers = this.getTwoFingers()
        if (!fingers) return

        const [a, b] = fingers
        const angle = gestureAngle(a, b)
        const distance = Math.max(1, gestureDistance(a, b))
        const previous = this.gesture
        this.gesture = previous
            ? {
                  distance: distance / previous.scale,
                  angle,
                  rawAngle: angle,
                  startAngle: angle - (previous.angle - previous.startAngle),
                  scale: previous.scale,
              }
            : { distance, angle, rawAngle: angle, startAngle: angle, scale: 1 }
        if (!previous) {
            this.gestureDispatch(event, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, 1, 0, "start")
        }
    }

    private gestureEnd(event: PointerEvent) {
        const { clientX, clientY, scale, angle } = this.gestureLast
        this.gestureDispatch(event, clientX, clientY, scale, angle, "end")
    }

    private gestureUpdate(event: PointerEvent) {
        const { gesture } = this
        if (!gesture) return

        const fingers = this.getTwoFingers()
        if (!fingers) return

        const [a, b] = fingers
        // Unwrap the angle to keep it continuous when crossing ±PI.
        // We compare raw angles, so that the delta is always within one turn.
        const rawAngle = gestureAngle(a, b)
        let delta = rawAngle - gesture.rawAngle
        if (delta > Math.PI) delta -= 2 * Math.PI
        else if (delta < -Math.PI) delta += 2 * Math.PI
        gesture.rawAngle = rawAngle
        gesture.angle += delta
        gesture.scale = gestureDistance(a, b) / gesture.distance
        this.gestureDispatch(
            event,
            (a.clientX + b.clientX) / 2,
            (a.clientY + b.clientY) / 2,
            gesture.scale,
            gesture.angle - gesture.startAngle,
        )
    }

    private shiftGestureUpdate(event: PointerEvent) {
        const { shiftGesture } = this
        if (!shiftGesture || this.activePointers.size !== 1) return

        const { width, height } = this.getCanvasRect()
        // Fractions of the canvas size. Client Y axis points down.
        const dx = (event.clientX - shiftGesture.clientX) / width
        const dy = (shiftGesture.clientY - event.clientY) / height
        this.gestureDispatch(
            event,
            shiftGesture.clientX,
            shiftGesture.clientY,
            2 ** (dy / Math.max(1e-6, this.shiftDragHeightPerDoubling)),
            (2 * Math.PI * dx) / Math.max(1e-6, this.shiftDragWidthPerTurn),
        )
    }

    private gestureDispatch(
        event: PointerEvent,
        clientX: number,
        clientY: number,
        scale: number,
        angle: number,
        step: "start" | "move" | "end" = "move",
    ) {
        this.gestureLast = { clientX, clientY, scale, angle }
        const current = this.getPoint({
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
            buttons: event.buttons,
            clientX,
            clientY,
            timeStamp: event.timeStamp,
        })
        current.fingersCount = this.activePointers.size
        const common = {
            ...resolvePointerButtons(event),
            ...this.controlKeys,
            current,
        }
        switch (step) {
            case "start":
                this.eventScaleStart.dispatch({ ...common, scale })
                this.eventRotateStart.dispatch({ ...common, angle })
                break
            case "end":
                this.eventScaleEnd.dispatch({ ...common, scale })
                this.eventRotateEnd.dispatch({ ...common, angle })
                break
            default:
                this.eventScale.dispatch({ ...common, scale })
                this.eventRotate.dispatch({ ...common, angle })
        }
    }

    private getTwoFingers() {
        if (this.activePointers.size < 2) return null

        const [a, b] = this.activePointers.values()
        return [a, b] as const
    }

    private isMultiTap(tap: TgdInputPointerEventFinger) {
        const { lastTap } = this
        if (!lastTap) return false

        if (tap.t - lastTap.t > this.tapDelay) return false

        if (tap.fingersCount !== lastTap.fingersCount) return false

        return true
    }

    private getPoint(
        event: Pick<
            PointerEvent,
            "altKey" | "ctrlKey" | "metaKey" | "shiftKey" | "buttons" | "clientX" | "clientY" | "timeStamp"
        >,
    ): TgdInputPointerEventFinger {
        this.controlKeys = {
            altKey: event.altKey || event.buttons === MOUSE_BUTTON_RIGHT,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
        }
        const { left, top, width, height } = this.getCanvasRect()
        const x = 2 * ((event.clientX - left) / width - 0.5)
        const y = -2 * ((event.clientY - top) / height - 0.5)
        return { x, y, t: event.timeStamp * 1e-3, fingersCount: 1 }
    }

    private getCanvasRect(): { left: number; top: number; width: number; height: number } {
        const { canvas } = this
        if (!canvas) return { left: 0, top: 0, width: 1, height: 1 }

        const { left, top, width, height } = canvas.getBoundingClientRect()
        return { left, top, width: Math.max(1, width), height: Math.max(1, height) }
    }
}

export function resolvePointerButtons({ buttons }: { buttons: number }) {
    const b = (v: number) => Boolean(buttons & v)

    return {
        buttons,
        buttonLeft: b(1),
        buttonRight: b(2),
        buttonMiddle: b(4),
        buttonBack: b(8),
        buttonForward: b(16),
    }
}

function gestureDistance(a: { clientX: number; clientY: number }, b: { clientX: number; clientY: number }) {
    return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)
}

/**
 * Client Y axis points down, so we flip it to get counter-clockwise positive angles
 * (same orientation as the Y-up coordinates returned by `getPoint()`).
 */
function gestureAngle(a: { clientX: number; clientY: number }, b: { clientX: number; clientY: number }) {
    return Math.atan2(a.clientY - b.clientY, b.clientX - a.clientX)
}
