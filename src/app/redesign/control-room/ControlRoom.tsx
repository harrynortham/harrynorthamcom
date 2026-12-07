'use client'

import Link from "next/link"
import { useState, type CSSProperties } from "react"
import { socialLinks } from "../data"

type Card = { id: number; title: string; meta: string; stage: number }

const START: Card[] = [
    { id: 1, title: "Rewrite my bio", meta: "Personal · overdue", stage: 0 },
    { id: 2, title: "Weekend promo pages", meta: "CMS · lots of sites", stage: 0 },
    { id: 3, title: "New internal web app", meta: "Built with Claude", stage: 1 },
    { id: 4, title: "Fix that one broken link", meta: "There is always one", stage: 1 },
    { id: 5, title: "Homepage refresh", meta: "Design · approved", stage: 2 },
]
const STAGES = ["Draft", "Review", "Live"]
const STAGE_COLORS = ["#475569", "#B45309", "#0F7B4D"]

const C = { bg: "#EDEFF3", ink: "#0F172A", body: "#334155", muted: "#475569", line: "#D5D9E2", blue: "#2747F5", green: "#0F7B4D" }
const display = "var(--font-space-grotesk), sans-serif"
const mono = "var(--font-plex-mono), monospace"

const copy = {
    now: {
        kicker: "Senior Web Operations Manager @ DigitalBeat · Gibraltar",
        headline: "I run the web. Claude helps me build it.",
        bio: "I lead the CMS team at DigitalBeat, keeping our sites fast, accurate and always shipping. Outside the day job I build web apps and tools, pairing with Claude: I bring the ideas, the taste and the testing, and Claude does most of the typing.",
        tags: ["Web operations", "CMS team lead", "Web apps", "Built with Claude"],
    },
    then: {
        kicker: "Web Developer · iGaming · Gibraltar",
        headline: "Hello, I’m Harry. I write code for the web.",
        bio: "A web developer in Gibraltar with high-level front-end experience in the iGaming industry, crafting digital journeys that captivate users. (Flip back to Now to see what changed.)",
        tags: ["HTML", "CSS", "JavaScript", "iGaming"],
    },
}

const step: CSSProperties = { background: "#FFFFFF", border: `1px solid ${C.line}`, borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", gap: 12 }
const btn: CSSProperties = { minHeight: 44, padding: "0 18px", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }

export default function ControlRoom() {
    const [mode, setMode] = useState<"then" | "now">("now")
    const [cards, setCards] = useState<Card[]>(START)
    const c = copy[mode]
    const live = cards.filter((x) => x.stage === 2).length

    const move = (id: number) => setCards((cs) => cs.map((x) => (x.id === id ? { ...x, stage: Math.min(2, x.stage + 1) } : x)))

    return (
        <div className="rd-b" style={{ minHeight: "100dvh", background: C.bg, color: C.ink, fontFamily: "var(--font-inter), sans-serif", padding: "0 clamp(20px, 4vw, 56px)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <nav style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "28px 0" }}>
                    <Link href="/redesign/control-room" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", fontFamily: display, fontWeight: 700, fontSize: 18 }}>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: C.ink, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>HN</span>Harry Northam
                    </Link>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 26, fontSize: 15, alignItems: "center" }}>
                        <a href="#pipeline" style={{ textDecoration: "none" }}>Pipeline</a>
                        <a href="#how" style={{ textDecoration: "none" }}>How I work</a>
                        <Link href="/blog" style={{ textDecoration: "none" }}>Blog</Link>
                        <Link href="/contact" style={{ textDecoration: "none", background: C.ink, color: "#FFFFFF", padding: "12px 18px", borderRadius: 10 }}>Contact</Link>
                    </div>
                </nav>

                <header style={{ padding: "clamp(40px, 7vw, 96px) 0 64px", display: "flex", flexDirection: "column", gap: 28 }}>
                    <div role="group" aria-label="Career mode" style={{ display: "inline-flex", alignSelf: "flex-start", background: "#FFFFFF", borderRadius: 999, padding: 5, border: `1px solid ${C.line}` }}>
                        {(["then", "now"] as const).map((k) => (
                            <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} style={{ minHeight: 44, padding: "0 22px", border: "none", borderRadius: 999, fontSize: 14, fontWeight: 600, cursor: "pointer", background: mode === k ? C.ink : "transparent", color: mode === k ? "#FFFFFF" : C.body }}>
                                {k === "then" ? "Then" : "Now"}
                            </button>
                        ))}
                    </div>
                    <div style={{ fontFamily: mono, fontSize: 14, color: C.muted }}>{c.kicker}</div>
                    <h1 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: "clamp(44px, 7vw, 92px)", lineHeight: 1, letterSpacing: "-0.03em", maxWidth: "15ch" }}>{c.headline}</h1>
                    <p style={{ margin: 0, fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: 1.6, color: C.body, maxWidth: "60ch" }}>{c.bio}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                        {c.tags.map((t) => <span key={t} style={{ fontFamily: mono, fontSize: 13, padding: "8px 14px", borderRadius: 8, background: "#FFFFFF", border: `1px solid ${C.line}` }}>{t}</span>)}
                    </div>
                </header>

                <section id="pipeline" style={{ background: "#FFFFFF", borderRadius: 24, padding: "clamp(20px, 3vw, 36px)", border: `1px solid ${C.line}`, display: "flex", flexDirection: "column", gap: 24 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(26px, 3vw, 36px)" }}>Today&apos;s pipeline</h2>
                            <p style={{ margin: 0, color: C.muted, fontSize: 15 }}>What a day running a CMS team looks like. Go on, move some cards.</p>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                            <span style={{ fontFamily: mono, fontSize: 13, color: C.green, background: "#E3F5EC", padding: "10px 14px", borderRadius: 8 }}>{live} live</span>
                            <button type="button" onClick={() => setCards((cs) => cs.map((x) => ({ ...x, stage: 2 })))} style={{ ...btn, border: "none", background: C.blue, color: "#FFFFFF" }}>Ship everything</button>
                            <button type="button" onClick={() => setCards(START)} style={{ ...btn, border: `1px solid ${C.line}`, background: "#FFFFFF", color: C.ink }}>Reset</button>
                        </div>
                    </div>
                    {live === cards.length && (
                        <div role="status" style={{ background: C.ink, color: "#FFFFFF", borderRadius: 12, padding: "16px 20px", fontWeight: 500 }}>
                            Everything&apos;s live. That&apos;s the job: make shipping feel boring, in the best way.
                        </div>
                    )}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
                        {STAGES.map((name, i) => {
                            const list = cards.filter((x) => x.stage === i)
                            return (
                                <div key={name} style={{ background: "#F5F6F9", borderRadius: 16, padding: 16, display: "flex", flexDirection: "column", gap: 12, minHeight: 300 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 4px 8px" }}>
                                        <span style={{ fontFamily: mono, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: STAGE_COLORS[i] }}>{name}</span>
                                        <span style={{ fontSize: 13, color: C.muted }}>{list.length}</span>
                                    </div>
                                    {list.map((card) => (
                                        <div key={card.id} className="rd-tile" style={{ background: "#FFFFFF", border: "1px solid #E2E6EE", borderRadius: 12, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                                            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                                <span style={{ fontWeight: 600, fontSize: 15 }}>{card.title}</span>
                                                <span style={{ fontSize: 13, color: C.muted }}>{card.meta}</span>
                                            </div>
                                            {card.stage < 2 ? (
                                                <button type="button" className="rd-adv" onClick={() => move(card.id)} aria-label={`Move ${card.title} to ${STAGES[card.stage + 1]}`} style={{ flex: "none", width: 44, height: 44, borderRadius: 10, border: `1px solid ${C.line}`, background: "#FFFFFF", color: C.blue, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                                </button>
                                            ) : (
                                                <svg role="img" aria-label="Live" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section id="how" style={{ padding: "110px 0 60px", display: "flex", flexDirection: "column", gap: 32 }}>
                    <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.02em" }}>How I build now</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
                        <div style={step}>
                            <span style={{ fontFamily: mono, fontSize: 13, color: C.blue }}>01 · Idea</span>
                            <h3 style={{ margin: 0, fontFamily: display, fontSize: 24 }}>Spot the problem</h3>
                            <p style={{ margin: 0, color: C.muted, lineHeight: 1.6 }}>Most good apps start as a team complaint. I listen for those.</p>
                        </div>
                        <div style={step}>
                            <span style={{ fontFamily: mono, fontSize: 13, color: C.blue }}>02 · Pair</span>
                            <h3 style={{ margin: 0, fontFamily: display, fontSize: 24 }}>Build with Claude</h3>
                            <p style={{ margin: 0, color: C.muted, lineHeight: 1.6 }}>Claude drafts the code at speed. I steer, question and cut what we don&apos;t need.</p>
                        </div>
                        <div style={step}>
                            <span style={{ fontFamily: mono, fontSize: 13, color: C.blue }}>03 · Ship</span>
                            <h3 style={{ margin: 0, fontFamily: display, fontSize: 24 }}>Test, polish, release</h3>
                            <p style={{ margin: 0, color: C.muted, lineHeight: 1.6 }}>Years in web ops taught me the last 10% is the part people notice.</p>
                        </div>
                    </div>
                </section>

                <footer id="contact" style={{ padding: "48px 0", borderTop: `1px solid ${C.line}`, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, alignItems: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <span style={{ fontFamily: display, fontSize: 28, fontWeight: 700 }}>Let&apos;s ship something.</span>
                        <Link href="/contact" style={{ fontSize: 17, color: C.blue }}>Send me a message →</Link>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, fontSize: 14 }}>
                        {socialLinks.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>)}
                    </div>
                    <div style={{ width: "100%", fontSize: 13, color: C.muted }}>© {new Date().getFullYear()} Harry Northam · Gibraltar</div>
                </footer>
            </div>
        </div>
    )
}
