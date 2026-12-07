import Link from "next/link"

const options = [
    { href: "/redesign/ask-harry", label: "A · Ask Harry", text: "Dark, prompt-driven. Visitors ask questions and the answers type themselves out." },
    { href: "/redesign/control-room", label: "B · Control Room", text: "Clean and light. A Then / Now switch and a live CMS pipeline to play with." },
    { href: "/", label: "C · Remix (now the homepage)", text: "Loud and animated. Theme switcher, dropping letters and a slot-machine idea generator." },
]

export default function RedesignIndex() {
    return (
        <main style={{ minHeight: "100dvh", background: "#111214", color: "#F2F2F0", fontFamily: "var(--font-inter), sans-serif", padding: "clamp(40px, 8vw, 96px) clamp(20px, 4vw, 56px)" }}>
            <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 13, color: "#A3A3A0" }}>harrynortham.com · redesign preview</span>
                <h1 style={{ margin: 0, fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1, letterSpacing: "-0.03em" }}>Three directions</h1>
                <div style={{ display: "grid", gap: 16 }}>
                    {options.map((o) => (
                        <Link key={o.href} href={o.href} className="rd-card" style={{ textDecoration: "none", border: "1px solid #2C2D31", borderRadius: 20, padding: 28, background: "#17181B", display: "flex", flexDirection: "column", gap: 8 }}>
                            <span style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 26, fontWeight: 700 }}>{o.label}</span>
                            <span style={{ color: "#A3A3A0", lineHeight: 1.55 }}>{o.text}</span>
                        </Link>
                    ))}
                </div>
                <Link href="/" style={{ color: "#A3A3A0", fontSize: 14 }}>← Back to the current site</Link>
            </div>
        </main>
    )
}
