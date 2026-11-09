import {
	type ArrayNumber3,
	type ArrayNumber4,
	tgdCalcClamp,
	tgdCalcIndexToRGB,
	tgdCalcPixelToIndex,
	type TgdContext,
	TgdContextOffscreen,
	TgdGeometryPlane,
	type TgdInputPointerEventScale,
	TgdMaterialFlat,
	TgdPainterClear,
	TgdPainterMesh,
	TgdPainterState,
	TgdQuat,
} from "@tolokoban/tgd"
import View from "@/components/demo/Tgd"

const COLORS: ArrayNumber4[] = [
	[0.9, 0.2, 0.2, 1],
	[0.2, 0.8, 0.3, 1],
	[0.2, 0.5, 1, 1],
	[1, 0.8, 0.1, 1],
]

const POSITIONS: ArrayNumber3[] = [
	[-1, +1, 0],
	[+1, +1, 0],
	[-1, -1, 0],
	[+1, -1, 0],
]

interface Square {
	/** The visible mesh and its twin in the picking context. */
	meshes: TgdPainterMesh[]
	angle: number
	scale: number
}

interface Selection {
	squares: Square[]
	/** The square under the pointer when the gesture started. */
	square: Square | null
	/** Angle and scale of the square when the gesture started. */
	startAngle: number
	startScale: number
}

function init(context: TgdContext) {
	// #begin Squares and picking
	const geometry = new TgdGeometryPlane({ sizeX: 1.2, sizeY: 1.2 })
	// The same squares are painted offscreen with their index as color.
	const offscreen = new TgdContextOffscreen(context)
	const squares: Square[] = POSITIONS.map((position, index) => ({
		meshes: [
			new TgdPainterMesh(context, {
				geometry,
				material: new TgdMaterialFlat({ color: COLORS[index] }),
				transfo: { position },
			}),
			new TgdPainterMesh(offscreen, {
				geometry,
				material: new TgdMaterialFlat({
					color: [...tgdCalcIndexToRGB(index + 1), 1],
				}),
				transfo: { position },
			}),
		],
		angle: 0,
		scale: 1,
	}))
	offscreen.add(
		new TgdPainterClear(offscreen, { color: [0, 0, 0, 1] }),
		new TgdPainterState(offscreen, {
			cull: "off",
			children: squares.map((square) => square.meshes[1]),
		}),
	)
	context.add(
		new TgdPainterClear(context, { color: [0.1, 0.1, 0.15, 1] }),
		new TgdPainterState(context, {
			cull: "off",
			children: squares.map((square) => square.meshes[0]),
		}),
		offscreen.paint,
	)
	context.camera.fitSpaceAtTarget(4.4, 4.4)
	context.paint()
	// #end

	// #begin Gestures
	const selection: Selection = {
		squares,
		square: null,
		startAngle: 0,
		startScale: 1,
	}
	const { pointer } = context.inputs
	// Both "Start" events are dispatched before any eventRotate/eventScale,
	// so we can pick the square and save its state in one of them.
	pointer.eventScaleStart.addListener((event) => select(selection, offscreen, event))
	pointer.eventScaleEnd.addListener(() => {
		selection.square = null
	})
	pointer.eventRotate.addListener((event) => {
		rotate(selection, event.angle)
		context.paint()
	})
	pointer.eventScale.addListener((event) => {
		scale(selection, event.scale)
		context.paint()
	})
	// #end
}

export default function Demo() {
	return <View onReady={init} />
}

// #begin select()
/**
 * Read the index of the square under the center of the gesture
 * in the offscreen picture.
 */
function select(selection: Selection, offscreen: TgdContextOffscreen, event: TgdInputPointerEventScale) {
	const { x, y } = event.current
	const index = tgdCalcPixelToIndex(offscreen.readPixel(x, y))
	const square = selection.squares[index - 1] ?? null
	selection.square = square
	if (!square) return

	selection.startAngle = square.angle
	selection.startScale = square.scale
}
// #end

// #begin rotate()
function rotate(selection: Selection, angle: number) {
	const { square } = selection
	if (!square) return

	square.angle = selection.startAngle + angle
	const orientation = TgdQuat.rotateAroundZ(square.angle)
	for (const mesh of square.meshes) mesh.transfo.setOrientation(orientation)
}
// #end

// #begin scale()
function scale(selection: Selection, scale: number) {
	const { square } = selection
	if (!square) return

	square.scale = tgdCalcClamp(selection.startScale * scale, 0.2, 3)
	for (const mesh of square.meshes) mesh.transfo.setScale(square.scale, square.scale, square.scale)
}
// #end
