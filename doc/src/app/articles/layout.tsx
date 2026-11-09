import type React from "react"
import ArticleLayout from "@/components/ArticleLayout"

export default function Layout({ children }: { children: React.ReactNode }) {
	return <ArticleLayout>{children}</ArticleLayout>
}
