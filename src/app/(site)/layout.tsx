import SiteShell from "@/components/home/SiteShell"
import JsonLd from "@/components/JsonLd"
import { siteGraph } from "@/lib/seo"
import { siteFontVariables } from "../fonts"

// Shared look for the homepage, blog, projects and contact: Remix navigation, theme switcher and footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={siteFontVariables} style={{ flex: 1, width: "100%" }}>
            <JsonLd data={siteGraph} />
            <SiteShell>{children}</SiteShell>
        </div>
    )
}
