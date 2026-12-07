import type { Metadata } from "next"
import { fontVariables } from "../fonts"
import "./redesign.css"

// Preview pages: kept out of search results.
export const metadata: Metadata = {
    title: "Redesign preview",
    robots: { index: false, follow: false },
}

export default function RedesignLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={`rd ${fontVariables}`} style={{ flex: 1, width: "100%" }}>
            {children}
        </div>
    )
}
