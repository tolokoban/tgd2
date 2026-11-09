import { ViewButton } from "@tolokoban/ui"
import React from "react"
import CodeViewer from "../CodeViewer"
import Style from "./DemoCode.module.css"

/**
 * Must match the small screen breakpoint of `ArticleLayout.module.css`.
 */
const SMALL_SCREEN = "(width <= 640px)"

export interface DemoCodeProps {
	/** Code regions to show by default. */
	focus: string | Record<string, string>
	/** The whole code of the demo. */
	full: string
}

/**
 * Right half of a demo: the code viewer.
 * On small screens, the code is collapsed by default to keep the demo
 * visible without scrolling.
 */
export default function DemoCode({ focus, full }: DemoCodeProps) {
	const small = useMediaQuery(SMALL_SCREEN)
	const [expanded, setExpanded] = React.useState(() => !matches(SMALL_SCREEN))
	const [showFull, setShowFull] = React.useState(false)
	const visible = expanded || !small
	return (
		<div className={`half-right ${Style.DemoCode}`}>
			<div className={Style.buttons}>
				{small && (
					<ViewButton variant="elevated" onClick={() => setExpanded(!expanded)}>
						{expanded ? "Hide code" : "Show code"}
					</ViewButton>
				)}
				{visible && (
					<ViewButton variant="elevated" onClick={() => setShowFull(!showFull)}>
						{showFull ? "Show code details" : "Show full code"}
					</ViewButton>
				)}
			</div>
			{visible && <CodeViewer language="tsx" value={showFull ? full : focus} />}
		</div>
	)
}

function matches(query: string): boolean {
	return typeof window !== "undefined" && window.matchMedia(query).matches
}

function useMediaQuery(query: string): boolean {
	return React.useSyncExternalStore(
		(onChange) => {
			const media = window.matchMedia(query)
			media.addEventListener("change", onChange)
			return () => media.removeEventListener("change", onChange)
		},
		() => matches(query),
	)
}
