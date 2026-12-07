import type { Metadata } from "next"
import { previewFontVariables } from "../fonts"
import "./redesign.css"

// Preview pages: kept out of search results.
export const metadata: Metadata = {
    title: "Redesign preview",
    robots: { index: false, follow: false },
}

export default function RedesignLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={`rd ${previewFontVariables}`} style={{ flex: 1, width: "100%" }}>
            {children}
        </div>
    )
}
