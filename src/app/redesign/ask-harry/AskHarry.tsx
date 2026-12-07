'use client'

import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { socialLinks } from "../data"

type Key = "do" | "built" | "claude" | "hire" | "none"

const answers: Record<Key, { q: string; a: string }> = {
    do: { q: "What do you actually do?", a: "I'm Senior Web Operations Manager at DigitalBeat in Gibraltar. I lead the CMS team that keeps our sites fast, accurate and shipping on time, and I still build for the web every single week." },
    built: { q: "What have you built lately?", a: "Web apps, internal tools and content workflows. I sketch the idea, Claude and I pair on the build, and I spend my time on the bits that need a human: product calls, polish and testing." },
    claude: { q: "Why build with Claude?", a: "Because the job changed. I used to measure my day in lines of code; now I measure it in things shipped. Claude does the typing. I do the taste, the testing and the 'should we even build this?'" },
    hire: { q: "Can we work together?", a: "Always up for a good web problem: CMS headaches, web ops, or an app that really should exist. The contact page is the quickest way to reach me." },
    none: { q: "", a: "Good question. This little box hasn't been trained on that one yet. Try one of the prompts below, or drop me a message." },
}
const chipKeys: Key[] = ["do", "built", "claude", "hire"]

function match(text: string): Key {
    const t = text.toLowerCase()
    if (/claude|\bai\b|why/.test(t)) return "claude"
    if (/built|build|project|work|portfolio|app/.test(t)) return "built"
    if (/hire|contact|email|together|freelance|help/.test(t)) return "hire"
    if (/\bdo\b|job|role|cms|who|about|manager/.test(t)) return "do"
    return "none"
}

const C = { bg: "#111214", panel: "#17181B", line: "#2C2D31", line2: "#3A3B3F", fg: "#F2F2F0", soft: "#C9C9C5", muted: "#A3A3A0", dim: "#8C8C88", accent: "#FF7A3D" }
const mono = "var(--font-jetbrains), monospace"
const display = "var(--font-space-grotesk), sans-serif"

const card: CSSProperties = { textDecoration: "none", border: `1px solid ${C.line}`, borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", gap: 12, background: C.panel, minHeight: 200 }

export default function AskHarry() {
    const [key, setKey] = useState<Key>("do")
    const [question, setQuestion] = useState("> " + answers.do.q)
    const [full, setFull] = useState(answers.do.a)
    const [n, setN] = useState(0)
    const [draft, setDraft] = useState("")
    const timer = useRef<ReturnType<typeof setInterval> | null>(null)

    useEffect(() => {
        if (timer.current) clearInterval(timer.current)
        timer.current = setInterval(() => {
            setN((v) => {
                if (v >= full.length) {
                    if (timer.current) clearInterval(timer.current)
                    return v
                }
                return v + 2
            })
        }, 18)
        return () => { if (timer.current) clearInterval(timer.current) }
    }, [full, question])

    const ask = (k: Key, typed?: string) => {
        setKey(k)
        setQuestion("> " + (typed || answers[k].q))
        setFull(answers[k].a)
        setN(0)
        setDraft("")
    }
    const submit = () => { if (draft.trim()) ask(match(draft), draft.trim()) }

    const navLink: CSSProperties = { textDecoration: "none" }

    return (
        <div className="rd-a" style={{ minHeight: "100dvh", background: C.bg, color: C.fg, fontFamily: "var(--font-inter), sans-serif", padding: "0 clamp(20px, 4vw, 56px)" }}>
            <div style={{ maxWidth: 1180, margin: "0 auto" }}>
                <nav style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "center", padding: "28px 0" }}>
                    <Link href="/redesign/ask-harry" style={{ ...navLink, fontFamily: mono, fontWeight: 600, fontSize: 16 }}>harry<span style={{ color: C.accent }}>.</span>northam</Link>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", fontSize: 15 }}>
                        <a href="#explore" style={navLink}>Explore</a>
                        <a href="#then-now" style={navLink}>About</a>
                        <Link href="/blog" style={navLink}>Blog</Link>
                        <Link href="/contact" style={{ ...navLink, padding: "10px 18px", border: `1px solid ${C.line2}`, borderRadius: 999 }}>Say hello</Link>
                    </div>
                </nav>

                <header style={{ padding: "clamp(48px, 8vw, 110px) 0 40px", display: "flex", flexDirection: "column", gap: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: mono, fontSize: 13, color: C.muted }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#3DDC84" }} />
                        Gibraltar · Senior Web Operations Manager @ DigitalBeat
                    </div>
                    <h1 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: "clamp(44px, 7vw, 96px)", lineHeight: 0.98, letterSpacing: "-0.03em", maxWidth: "14ch" }}>
                        I used to write the code. <span style={{ color: C.accent }}>Now I direct it.</span>
                    </h1>
                    <p style={{ margin: 0, fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: 1.55, color: C.soft, maxWidth: "60ch" }}>
                        I&apos;m Harry. I run the CMS team at DigitalBeat, keeping our sites fast, accurate and shipping. I still build for the web every week, but these days my pair programmer is Claude. Don&apos;t take my word for it. Ask.
                    </p>
                </header>

                <section aria-label="Ask Harry" style={{ border: `1px solid ${C.line}`, borderRadius: 20, background: C.panel, padding: "clamp(20px, 3vw, 32px)", display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                        <label htmlFor="rd-ask" style={{ fontFamily: mono, fontSize: 14, color: C.accent }}>&gt;_</label>
                        <input
                            id="rd-ask"
                            className="rd-ask"
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter") submit() }}
                            placeholder="Ask me anything… e.g. what do you actually do?"
                            style={{ flex: "1 1 280px", minWidth: 0, background: "transparent", border: "none", color: C.fg, fontSize: 18, padding: "12px 0" }}
                        />
                        <button type="button" onClick={submit} style={{ minHeight: 48, padding: "0 22px", borderRadius: 12, border: "none", background: C.accent, color: C.bg, fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Ask</button>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        {chipKeys.map((k) => (
                            <button
                                key={k}
                                type="button"
                                className="rd-chip"
                                aria-pressed={key === k}
                                onClick={() => ask(k)}
                                style={{ minHeight: 44, padding: "0 16px", borderRadius: 999, border: `1px solid ${key === k ? C.accent : C.line2}`, background: key === k ? "#2A1A12" : "transparent", color: C.fg, fontSize: 14, cursor: "pointer" }}
                            >
                                {answers[k].q}
                            </button>
                        ))}
                    </div>
                    <div aria-live="polite" style={{ borderTop: `1px solid ${C.line}`, paddingTop: 20, minHeight: 120, display: "flex", flexDirection: "column", gap: 10 }}>
                        <div style={{ fontFamily: mono, fontSize: 13, color: C.dim }}>{question}</div>
                        <p style={{ margin: 0, fontSize: "clamp(18px, 1.8vw, 22px)", lineHeight: 1.5, maxWidth: "70ch" }}>
                            {full.slice(0, n)}<span className="rd-caret" />
                        </p>
                    </div>
                </section>

                <section id="then-now" style={{ padding: "110px 0 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
                    <div style={{ padding: 32, borderRadius: 20, border: `1px dashed ${C.line2}`, display: "flex", flexDirection: "column", gap: 14 }}>
                        <div style={{ fontFamily: mono, fontSize: 13, color: C.dim }}>{"// then"}</div>
                        <h2 style={{ margin: 0, fontFamily: display, fontSize: 32, color: C.dim, textDecoration: "line-through", textDecorationColor: C.accent }}>Web Developer</h2>
                        <p style={{ margin: 0, color: C.muted, lineHeight: 1.6 }}>Building for the web in the iGaming industry, one hand-written line at a time.</p>
                    </div>
                    <div style={{ padding: 32, borderRadius: 20, background: C.fg, color: C.bg, display: "flex", flexDirection: "column", gap: 14 }}>
                        <div style={{ fontFamily: mono, fontSize: 13, color: "#B3410E" }}>{"// now"}</div>
                        <h2 style={{ margin: 0, fontFamily: display, fontSize: 32 }}>Web Ops Manager &amp; builder</h2>
                        <p style={{ margin: 0, color: C.line2, lineHeight: 1.6 }}>I lead a CMS team by day and ship web apps with Claude the rest of the time. I bring the ideas, the taste and the testing. Claude does most of the typing.</p>
                    </div>
                </section>

                <section id="explore" style={{ padding: "70px 0", display: "flex", flexDirection: "column", gap: 28 }}>
                    <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.02em" }}>Have a look around</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
                        <Link href="/blog" className="rd-card" style={card}>
                            <span style={{ fontFamily: mono, fontSize: 12, color: C.accent }}>BLOG</span>
                            <h3 style={{ margin: 0, fontFamily: display, fontSize: 24 }}>Notes from the web</h3>
                            <p style={{ margin: 0, color: C.muted, lineHeight: 1.55 }}>What I&apos;m learning about web ops, CMS and building with AI.</p>
                        </Link>
                        <Link href="/contact" className="rd-card" style={card}>
                            <span style={{ fontFamily: mono, fontSize: 12, color: C.accent }}>CONTACT</span>
                            <h3 style={{ margin: 0, fontFamily: display, fontSize: 24 }}>Say hello</h3>
                            <p style={{ margin: 0, color: C.muted, lineHeight: 1.55 }}>Got a web problem worth solving? Drop me a message.</p>
                        </Link>
                        <Link href="/projects" className="rd-card" style={card}>
                            <span style={{ fontFamily: mono, fontSize: 12, color: C.accent }}>PROJECTS</span>
                            <h3 style={{ margin: 0, fontFamily: display, fontSize: 24 }}>Things I&apos;m building</h3>
                            <p style={{ margin: 0, color: C.muted, lineHeight: 1.55 }}>Web apps and experiments, built with Claude and reviewed by a human.</p>
                        </Link>
                    </div>
                </section>

                <footer id="contact" style={{ padding: "60px 0 48px", borderTop: `1px solid ${C.line}`, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, alignItems: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <span style={{ fontFamily: display, fontSize: 28, fontWeight: 700 }}>Got a web problem worth solving?</span>
                        <Link href="/contact" style={{ fontSize: 17, color: C.accent }}>Send me a message →</Link>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, fontSize: 14 }}>
                        {socialLinks.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>)}
                    </div>
                    <div style={{ width: "100%", fontSize: 13, color: C.dim }}>© {new Date().getFullYear()} Harry Northam · Gibraltar</div>
                </footer>
            </div>
        </div>
    )
}
