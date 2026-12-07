import SiteShell from "@/components/home/SiteShell"
import { fontVariables } from "../fonts"

// Shared look for the homepage, blog and projects: Remix navigation, theme switcher and footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={fontVariables} style={{ flex: 1, width: "100%" }}>
            <SiteShell>{children}</SiteShell>
        </div>
    )
}
