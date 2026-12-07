'use client'

import { useState } from "react"
import HomeContactForm from "./HomeContactForm"
import { socialLinks } from "@/lib/social"

const TOPICS = [
    { label: "A CMS headache", text: "Hi Harry, I've got a CMS problem I could use a second pair of eyes on: " },
    { label: "Web ops", text: "Hi Harry, I'd like to talk about how we run our websites day to day: " },
    { label: "An app that should exist", text: "Hi Harry, I've got an idea for a web app that really should exist: " },
    { label: "Something I read on the blog", text: "Hi Harry, I read one of your blog posts and wanted to say: " },
    { label: "Just saying hi", text: "Hi Harry, no big reason, just wanted to say hello! " },
]

// Contact page body: topic chips that start the message, the form, and other ways to reach me.
export default function ContactExperience() {
    const [prefill, setPrefill] = useState<{ text: string; key: number } | undefined>()
    const [active, setActive] = useState<string | null>(null)

    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "start" }}>
            <div className="rd-reveal" style={{ border: "2px solid var(--rd-fg)", borderRadius: 28, padding: "clamp(24px, 4vw, 44px)", boxShadow: "10px 10px 0 var(--rd-fg)", display: "flex", flexDirection: "column", gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <span style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 13, textTransform: "uppercase" }}>What&apos;s it about?</span>
                    <div role="group" aria-label="Pick a topic to start your message" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        {TOPICS.map((t) => (
                            <button
                                key={t.label}
                                type="button"
                                className="rd-pop"
                                aria-pressed={active === t.label}
                                onClick={() => { setActive(t.label); setPrefill({ text: t.text, key: Date.now() }) }}
                                style={{ minHeight: 44, padding: "0 16px", borderRadius: 999, border: "2px solid var(--rd-fg)", background: active === t.label ? "var(--rd-fg)" : "transparent", color: active === t.label ? "var(--rd-bg)" : "var(--rd-fg)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>
                <HomeContactForm prefill={prefill} idPrefix="cp" />
            </div>

            <aside className="rd-reveal" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                <div style={{ position: "relative", display: "flex", justifyContent: "center", padding: "12px 0" }} aria-hidden="true">
                    <svg width="220" height="220" viewBox="0 0 200 200" style={{ animation: "rd-spin 16s linear infinite" }}>
                        <defs><path id="rd-contact-ring" d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0" /></defs>
                        <circle cx="100" cy="100" r="96" fill="var(--rd-accent)" />
                        <text fontFamily="Space Mono, monospace" fontSize="15" fontWeight="700" fill="var(--rd-on-accent)"><textPath href="#rd-contact-ring" textLength="458" lengthAdjust="spacing">OPEN FOR GOOD WEB PROBLEMS ✦</textPath></text>
                    </svg>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--rd-on-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "rd-float 4s ease-in-out infinite" }}>
                        <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
                    </svg>
                </div>
                <dl style={{ margin: 0, display: "flex", flexDirection: "column", borderTop: "2px solid var(--rd-fg)" }}>
                    <div className="rd-row" style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "18px 0", borderBottom: "2px solid var(--rd-fg)" }}>
                        <dt style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 14 }}>Based</dt>
                        <dd style={{ margin: 0, fontWeight: 600 }}>Gibraltar</dd>
                    </div>
                    <div className="rd-row" style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "18px 0", borderBottom: "2px solid var(--rd-fg)" }}>
                        <dt style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 14 }}>Good for</dt>
                        <dd style={{ margin: 0, fontWeight: 600, textAlign: "right" }}>CMS, web ops, web apps</dd>
                    </div>
                </dl>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <span style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 13, textTransform: "uppercase" }}>Or find me on</span>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", borderTop: "2px solid var(--rd-fg)" }}>
                        {socialLinks.map((s) => (
                            <li key={s.name} style={{ borderBottom: "2px solid var(--rd-fg)" }}>
                                <a href={s.url} target="_blank" rel="noopener" className="rd-row" style={{ textDecoration: "none", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 22 }}>
                                    {s.name}<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
        </div>
    )
}
