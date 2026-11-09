import type React from "react"
import Style from "./ArticleLayout.module.css"

/**
 * Grid layout shared by the articles and the tricks pages.
 * Children can use the classes `half-left`, `half-right`,
 * `margin-left`, `margin-right` and `full-width`.
 */
export default function ArticleLayout({ children }: { children: React.ReactNode }) {
	return <div className={Style.Layout}>{children}</div>
}
