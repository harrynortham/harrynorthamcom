import type { CSSProperties } from "react"

// Shared layout styles for the new site. Theme colours come from CSS variables set by SiteShell.
export const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto", paddingLeft: "clamp(20px, 4vw, 56px)", paddingRight: "clamp(20px, 4vw, 56px)" }
export const MONO_FONT = "var(--font-space-mono), monospace"
export const h1Style: CSSProperties = { margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: "clamp(64px, 12vw, 170px)", lineHeight: 0.85, letterSpacing: "-0.04em", cursor: "default" }
export const h2Style: CSSProperties = { margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", letterSpacing: "-0.03em", lineHeight: 1 }
