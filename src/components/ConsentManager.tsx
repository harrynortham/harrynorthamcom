'use client'

import { useEffect, useState } from "react"
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google"

// Cookie consent for Google Analytics / Tag Manager.
// Nothing from Google loads until the visitor clicks Accept. The choice is remembered,
// and "Cookie settings" in the footer reopens this banner to change it.
// The banner appears on the visitor's first scroll, tap or key press rather than instantly,
// so it never counts as the page's "main content" in Google's speed (LCP) measurement.

const KEY = "hn-consent"
export const OPEN_CONSENT_EVENT = "hn-open-consent"
type Choice = "granted" | "denied"

function readChoice(): Choice | null {
    try {
        const v = window.localStorage.getItem(KEY)
        return v === "granted" || v === "denied" ? v : null
    } catch { return null }
}

// Remove Google Analytics cookies when someone withdraws consent.
function clearAnalyticsCookies() {
    const host = window.location.hostname
    const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`]
    document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n === "_ga" || n.startsWith("_ga_") || n === "_gid").forEach((name) => {
        domains.forEach((d) => {
            document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`
        })
    })
}

export default function ConsentManager({ gtmId, gaId }: { gtmId: string; gaId: string }) {
    const [choice, setChoice] = useState<Choice | null>(null)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const saved = readChoice()
        setChoice(saved)
        const reopen = () => setOpen(true)
        window.addEventListener(OPEN_CONSENT_EVENT, reopen)
        const firstEvents = ["scroll", "pointerdown", "keydown", "touchstart"] as const
        const onFirst = () => {
            setOpen(true)
            firstEvents.forEach((e) => window.removeEventListener(e, onFirst))
        }
        if (!saved) firstEvents.forEach((e) => window.addEventListener(e, onFirst, { passive: true, once: true }))
        return () => {
            window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
            firstEvents.forEach((e) => window.removeEventListener(e, onFirst))
        }
    }, [])

    const decide = (c: Choice) => {
        try { window.localStorage.setItem(KEY, c) } catch { /* ignore */ }
        const wasGranted = choice === "granted"
        setChoice(c)
        setOpen(false)
        if (c === "denied" && wasGranted) {
            clearAnalyticsCookies()
            window.location.reload() // unload the analytics scripts already on the page
        }
    }

    const btn: React.CSSProperties = { minHeight: 44, padding: "0 18px", borderRadius: 999, fontWeight: 700, fontSize: 15 }

    return (
        <>
            {choice === "granted" && (
                <>
                    <GoogleTagManager gtmId={gtmId} />
                    <GoogleAnalytics gaId={gaId} />
                </>
            )}
            {open && (
                <section
                    role="dialog"
                    aria-labelledby="consent-title"
                    aria-describedby="consent-text"
                    className="hn-consent"
                    style={{
                        position: "fixed", left: 16, right: 16, bottom: 16, zIndex: 60, maxWidth: 420,
                        background: "var(--rd-bg, #0D0B26)", color: "var(--rd-fg, #F3F1FF)",
                        border: "2px solid var(--rd-fg, #F3F1FF)", borderRadius: 24, padding: 24,
                        boxShadow: "8px 8px 0 var(--rd-fg, #F3F1FF)",
                        fontFamily: "var(--font-inter), system-ui, sans-serif",
                        display: "flex", flexDirection: "column", gap: 14,
                    }}
                >
                    <h2 id="consent-title" style={{ margin: 0, fontFamily: "var(--rd-display, var(--font-bricolage), system-ui)", fontWeight: 800, fontSize: 24, lineHeight: 1.1 }}>
                        Cookies? Just analytics.
                    </h2>
                    <p id="consent-text" style={{ margin: 0, fontSize: 15, lineHeight: 1.55 }}>
                        I use Google Analytics to see which pages get read. Nothing loads unless you say yes, and you can change your mind any time under &quot;Cookie settings&quot; at the bottom of the page.
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        <button type="button" onClick={() => decide("granted")} style={{ ...btn, background: "var(--rd-accent, #9D8CFF)", color: "var(--rd-on-accent, #0D0B26)" }}>Accept</button>
                        <button type="button" onClick={() => decide("denied")} style={{ ...btn, border: "2px solid var(--rd-fg, #F3F1FF)", color: "var(--rd-fg, #F3F1FF)" }}>No thanks</button>
                    </div>
                </section>
            )}
        </>
    )
}
