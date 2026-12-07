'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, type CSSProperties } from "react"
import { OPEN_CONSENT_EVENT } from "@/components/ConsentManager"
import { socialLinks } from "@/lib/social"
import { MONO, THEMES, ThemeProvider, useTheme, type ThemeKey } from "./theme"
import { wrap } from "./styles"
import "./remix.css"

const NAV = [
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
]

function Shell({ children }: { children: React.ReactNode }) {
    const { t, themeKey, pickTheme, wipe } = useTheme()
    const pathname = usePathname()

    // Theme colours as CSS variables, so server-rendered pages (blog, projects) can use them too.
    const vars = {
        "--rd-bg": t.bg, "--rd-fg": t.fg, "--rd-accent": t.accent, "--rd-on-accent": t.onAccent,
        "--rd-display": t.display, "--rd-body": t.body,
    } as CSSProperties

    // Share the theme with the whole page (the cookie banner sits outside this wrapper).
    useEffect(() => {
        const root = document.documentElement.style
        Object.entries(vars as Record<string, string>).forEach(([k, v]) => root.setProperty(k, v))
        root.setProperty("background", t.bg)
    }, [t]) // eslint-disable-line react-hooks/exhaustive-deps

    const pill: CSSProperties = { textDecoration: "none", minHeight: 48, display: "inline-flex", alignItems: "center", padding: "0 22px", borderRadius: 999, border: `2px solid ${t.fg}`, fontWeight: 600 }

    return (
        <div className="rd-c" style={{ ...vars, position: "relative", minHeight: "100dvh", display: "flex", flexDirection: "column", background: t.bg, color: t.fg, fontFamily: t.body, overflow: "hidden" }}>
            {wipe && (
                <div aria-hidden="true" style={{ position: "fixed", top: -3000, right: -3000, width: 6000, height: 6000, borderRadius: "50%", background: wipe, zIndex: 50, pointerEvents: "none", animation: "rd-wipe .9s cubic-bezier(.6,0,.3,1) forwards" }} />
            )}

            <div style={{ ...wrap, width: "100%", boxSizing: "border-box", position: "relative", zIndex: 3 }}>
                <nav style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "24px 0" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 22, alignItems: "center", fontFamily: MONO, fontSize: 14 }}>
                        <Link href="/" style={{ textDecoration: "none", fontWeight: 700, fontSize: 16 }}>HN/</Link>
                        {NAV.map((n) => {
                            const active = pathname?.startsWith(n.href)
                            return (
                                <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} style={{ textDecoration: active ? "underline" : "none", textDecorationThickness: 2, textUnderlineOffset: 6 }}>{n.label}</Link>
                            )
                        })}
                        <Link href="/contact" aria-current={pathname?.startsWith("/contact") ? "page" : undefined} style={{ textDecoration: pathname?.startsWith("/contact") ? "underline" : "none", textDecorationThickness: 2, textUnderlineOffset: 6 }}>Contact</Link>
                    </div>
                    <div role="group" aria-label="Pick a theme" style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                        <span style={{ fontFamily: MONO, fontSize: 13, marginRight: 4 }}>remix this site →</span>
                        {(Object.keys(THEMES) as ThemeKey[]).map((k) => (
                            <button key={k} type="button" className="rd-pop" aria-pressed={themeKey === k} onClick={() => pickTheme(k)} style={{ minHeight: 44, padding: "0 16px", borderRadius: 999, border: `2px solid ${t.fg}`, background: themeKey === k ? t.fg : "transparent", color: themeKey === k ? t.bg : t.fg, fontFamily: MONO, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                                {THEMES[k].label}
                            </button>
                        ))}
                    </div>
                </nav>
            </div>

            <main style={{ flex: 1 }}>{children}</main>

            <footer className="rd-reveal" style={{ ...wrap, width: "100%", boxSizing: "border-box", paddingTop: 40, paddingBottom: 56, display: "flex", flexDirection: "column", gap: 24 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {socialLinks.map((s) => (
                        <a key={s.name} href={s.url} target="_blank" rel="noopener" className="rd-pop" style={pill}>{s.name}</a>
                    ))}
                    <Link href="/contact" className="rd-pop" style={{ ...pill, background: t.fg, color: t.bg }}>Get in touch</Link>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", fontFamily: MONO, fontSize: 13 }}>
                    <span>© {new Date().getFullYear()} Harry Northam · this site was built with Claude · theme: {t.label}</span>
                    <a href="/feed.xml" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>RSS</a>
                    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} style={{ textDecoration: "underline", textUnderlineOffset: 4, minHeight: 32 }}>Cookie settings</button>
                </div>
            </footer>
        </div>
    )
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <Shell>{children}</Shell>
        </ThemeProvider>
    )
}
