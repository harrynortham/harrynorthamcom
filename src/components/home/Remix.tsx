'use client'

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react"
import HomeContactForm from "./HomeContactForm"
import DropTitle from "./DropTitle"
import { useTheme, MONO } from "./theme"
import { wrap, h2Style } from "./styles"

const PARTS = [
    { label: "Build", list: ["A CMS dashboard", "A tiny web app", "A Chrome extension", "A Slack bot", "A page builder", "An internal tool"] },
    { label: "For", list: ["tired content editors", "a five-a-side football team", "the whole of Gibraltar", "people who hate spreadsheets", "my mum", "a CMS team on a Friday"] },
    { label: "That", list: ["writes its own changelog", "turns briefs into pages", "roasts broken links", "ships before lunch", "only works when it rains", "explains itself in haiku"] },
]
const WORDS = ["web apps", "CMS tools", "dashboards", "experiments", "side projects"]
const TAPE_1 = ["Web operations", "CMS team lead", "Web apps", "Built with Claude", "Gibraltar", "iGaming"]
const TAPE_2 = ["idea → prompt → ship →", "less typing, more deciding →", "test it, polish it →"]
const FACTS: [string, string][] = [
    ["Based", "Gibraltar"],
    ["Day job", "Head of Web Operations, DigitalBeat"],
    ["Leads", "The CMS team"],
    ["Builds", "Web apps, with Claude"],
    ["Industry", "iGaming"],
]

function pick(list: string[], not: string) {
    let v = not
    while (v === not) v = list[Math.floor(Math.random() * list.length)]
    return v
}

// Homepage content. Navigation, footer and the theme switcher live in SiteShell.
export default function Remix() {
    const { t } = useTheme()
    const [mouse, setMouse] = useState({ x: 900, y: 260 })
    const [values, setValues] = useState(["A CMS dashboard", "tired content editors", "writes its own changelog"])
    const [moving, setMoving] = useState([false, false, false])
    const [rolls, setRolls] = useState(1)
    const [wi, setWi] = useState(0)
    const spinTimer = useRef<ReturnType<typeof setInterval> | null>(null)

    useEffect(() => {
        const id = setInterval(() => setWi((v) => v + 1), 2200)
        return () => {
            clearInterval(id)
            if (spinTimer.current) clearInterval(spinTimer.current)
        }
    }, [])

    const roll = () => {
        if (moving.some(Boolean)) return
        const finals = PARTS.map((p, i) => pick(p.list, values[i]))
        const stops = [700, 1050, 1400]
        const t0 = Date.now()
        setRolls((r) => r + 1)
        setMoving([true, true, true])
        if (spinTimer.current) clearInterval(spinTimer.current)
        spinTimer.current = setInterval(() => {
            const el = Date.now() - t0
            const m = stops.map((s) => el < s)
            setMoving(m)
            setValues((prev) => PARTS.map((p, i) => (m[i] ? pick(p.list, prev[i]) : finals[i])))
            if (!m.some(Boolean) && spinTimer.current) clearInterval(spinTimer.current)
        }, 70)
    }

    const onMove = (e: MouseEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect()
        const x = Math.round(e.clientX - r.left), y = Math.round(e.clientY - r.top)
        if (Math.abs(x - mouse.x) + Math.abs(y - mouse.y) > 12) setMouse({ x, y })
    }

    const spinning = moving.some(Boolean)
    const highlight: CSSProperties = { background: t.accent, color: t.onAccent, padding: "0 10px", borderRadius: 8 }

    return (
        <>
            <header id="top" onMouseMove={onMove} style={{ position: "relative" }}>
                <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: 420, height: 420, margin: "-210px 0 0 -210px", borderRadius: "50%", background: t.accent, opacity: 0.22, filter: "blur(60px)", transform: `translate(${mouse.x}px, ${mouse.y}px)`, transition: "transform .5s cubic-bezier(.2,.8,.2,1)", pointerEvents: "none" }} />
                <svg aria-hidden="true" width="90" height="90" viewBox="0 0 100 100" style={{ position: "absolute", right: "8%", top: "8%", animation: "rd-float 6s ease-in-out infinite" }}><path d="M50 5 L61 39 L95 50 L61 61 L50 95 L39 61 L5 50 L39 39 Z" fill={t.accent} /></svg>
                <svg aria-hidden="true" width="70" height="70" viewBox="0 0 100 100" style={{ position: "absolute", right: "30%", bottom: "6%", animation: "rd-float 8s ease-in-out -2s infinite" }}><circle cx="50" cy="50" r="40" fill="none" stroke={t.fg} strokeWidth="8" strokeDasharray="14 12" /></svg>
                <svg aria-hidden="true" width="120" height="50" viewBox="0 0 120 50" style={{ position: "absolute", left: "46%", top: "14%", animation: "rd-float 7s ease-in-out -4s infinite" }}><path d="M5 25 Q 20 5 35 25 T 65 25 T 95 25 T 115 25" fill="none" stroke={t.fg} strokeWidth="6" strokeLinecap="round" /></svg>

                <div style={{ ...wrap, paddingTop: "clamp(40px, 7vw, 90px)", paddingBottom: 64, display: "flex", flexDirection: "column", gap: 28, position: "relative", zIndex: 2 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>
                        <span style={{ fontFamily: MONO, fontSize: 14 }}>Hi, I&apos;m</span>
                        <svg aria-hidden="true" width="150" height="150" viewBox="0 0 160 160" style={{ flex: "none", animation: "rd-spin 14s linear infinite" }}>
                            <defs><path id="rd-badge-ring" d="M 80,80 m -58,0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0" /></defs>
                            <circle cx="80" cy="80" r="76" fill={t.accent} />
                            <text fontFamily="Space Mono, monospace" fontSize="13" fontWeight="700" fill={t.onAccent}><textPath href="#rd-badge-ring" textLength="362" lengthAdjust="spacing">BUILT WITH CLAUDE ✦ BUILT WITH CLAUDE ✦</textPath></text>
                        </svg>
                    </div>
                    <DropTitle text="Harry Northam" style={{ margin: "-60px 0 0", fontSize: "clamp(64px, 13vw, 190px)" }} />
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-end", justifyContent: "space-between" }}>
                        <p style={{ margin: 0, fontSize: "clamp(19px, 2vw, 26px)", lineHeight: 1.5, maxWidth: "36ch", fontWeight: 500 }}>
                            I run a CMS team in Gibraltar and build{" "}
                            <span style={{ display: "inline-block", perspective: 400, minWidth: "7ch" }}>
                                <span key={wi} className="rd-flip" style={highlight}>{WORDS[wi % WORDS.length]}</span>
                            </span>{" "}
                            with Claude. This page is one of them.
                        </p>
                        <a href="#ideas" className="rd-pop" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 26px", borderRadius: 999, background: t.fg, color: t.bg, fontWeight: 600, fontSize: 17 }}>
                            Roll an idea
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{ animation: "rd-float 2s ease-in-out infinite" }}><path d="M12 5v14M5 12l7 7 7-7" /></svg>
                        </a>
                    </div>
                </div>
            </header>

            <div aria-hidden="true" style={{ position: "relative", height: 170, margin: "10px 0 20px" }}>
                <div style={{ position: "absolute", left: "-5%", width: "110%", top: 30, transform: "rotate(-2.5deg)", borderTop: `2px solid ${t.fg}`, borderBottom: `2px solid ${t.fg}`, padding: "16px 0", overflow: "hidden", background: t.accent, color: t.onAccent, zIndex: 2 }}>
                    <div className="rd-track" style={{ fontFamily: t.display, fontWeight: 800, fontSize: 32, whiteSpace: "nowrap" }}>
                        {[...TAPE_1, ...TAPE_1].map((w, i) => <span key={i}>{w} ✦</span>)}
                    </div>
                </div>
                <div style={{ position: "absolute", left: "-5%", width: "110%", top: 70, transform: "rotate(2deg)", borderTop: `2px solid ${t.fg}`, borderBottom: `2px solid ${t.fg}`, padding: "14px 0", overflow: "hidden", background: t.fg, color: t.bg, zIndex: 1 }}>
                    <div className="rd-track rd-rev" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, whiteSpace: "nowrap", textTransform: "uppercase" }}>
                        {[...TAPE_2, ...TAPE_2, ...TAPE_2, ...TAPE_2].map((w, i) => <span key={i}>{w}</span>)}
                    </div>
                </div>
            </div>

            <section id="ideas" className="rd-reveal" style={{ ...wrap, paddingTop: 90, paddingBottom: 40, display: "flex", flexDirection: "column", gap: 28 }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
                    <h2 style={h2Style}>The idea machine</h2>
                    <span style={{ fontFamily: MONO, fontSize: 14 }}>Ideas rolled: {rolls}</span>
                </div>
                <div style={{ border: `2px solid ${t.fg}`, borderRadius: 28, padding: "clamp(24px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: 28, boxShadow: `10px 10px 0 ${t.fg}` }}>
                    <div aria-live="polite" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
                        {PARTS.map((p, i) => (
                            <div key={p.label} style={{ display: "flex", flexDirection: "column", gap: 10, border: `2px solid ${t.fg}`, borderRadius: 18, padding: 20, overflow: "hidden", minHeight: 130 }}>
                                <span style={{ fontFamily: MONO, fontSize: 12, textTransform: "uppercase" }}>{p.label}</span>
                                <span style={{ fontFamily: t.display, fontWeight: 800, fontSize: "clamp(24px, 2.6vw, 32px)", lineHeight: 1.1, transform: moving[i] ? "translateY(-10px)" : "translateY(0)", opacity: moving[i] ? 0.55 : 1, filter: moving[i] ? "blur(1.5px)" : "none", transition: "transform .45s cubic-bezier(.3,1.6,.5,1), opacity .2s ease" }}>
                                    {values[i]}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                        <button type="button" className="rd-pop" onClick={roll} style={{ minHeight: 56, padding: "0 28px", borderRadius: 999, border: "none", background: t.accent, color: t.onAccent, fontWeight: 700, fontSize: 17, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10 }}>
                            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: spinning ? "rd-shake .25s linear infinite" : "none" }}>
                                <rect x="3" y="3" width="18" height="18" rx="4" /><circle cx="8.5" cy="8.5" r="1.2" /><circle cx="15.5" cy="15.5" r="1.2" /><circle cx="12" cy="12" r="1.2" />
                            </svg>
                            {spinning ? "Rolling…" : "Roll again"}
                        </button>
                        <a href="#contact" style={{ fontSize: 16, fontWeight: 600 }}>Like this one? Let&apos;s build it →</a>
                    </div>
                </div>
            </section>

            <section className="rd-reveal" style={{ ...wrap, paddingTop: 80, paddingBottom: 80, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <h2 style={h2Style}>The short version</h2>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65 }}>I&apos;m Harry Northam, Head of Web Operations at DigitalBeat in Gibraltar. My roots are in web development for the iGaming industry, and today I run the CMS team that keeps a fleet of sites fast, accurate and always shipping.</p>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65 }}>I still build for the web, only now I bring the ideas, the taste and the testing, and Claude does most of the typing. Turns out that&apos;s a lot more fun.</p>
                </div>
                <dl style={{ margin: 0, display: "flex", flexDirection: "column", borderTop: `2px solid ${t.fg}` }}>
                    {FACTS.map(([k, v]) => (
                        <div key={k} className="rd-row" style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "18px 0", borderBottom: `2px solid ${t.fg}` }}>
                            <dt style={{ fontFamily: MONO, fontSize: 14 }}>{k}</dt>
                            <dd style={{ margin: 0, fontWeight: 600, textAlign: "right" }}>{v}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section id="contact" className="rd-reveal" style={{ ...wrap, paddingTop: 80, paddingBottom: 80, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "start" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <h2 style={h2Style}>Say hello</h2>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, maxWidth: "40ch" }}>Got a web problem worth solving, an idea from the machine above, or just want to talk CMS? Drop me a message and I&apos;ll get back to you.</p>
                </div>
                <HomeContactForm />
            </section>
        </>
    )
}
