import type { Metadata } from "next"
import SiteShell from "@/components/home/SiteShell"
import NotFoundContent from "@/components/home/NotFoundContent"
import { siteFontVariables } from "./fonts"

export const metadata: Metadata = { title: "Page not found" }

// Shown for any address that doesn't exist. It sits outside the (site) layout, so it brings its own shell.
export default function NotFound() {
    return (
        <div className={siteFontVariables} style={{ flex: 1, width: "100%" }}>
            <SiteShell>
                <NotFoundContent />
            </SiteShell>
        </div>
    )
}
