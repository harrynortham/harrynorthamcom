'use client'

import { useEffect, useState, type CSSProperties } from "react"

const pill: CSSProperties = { textDecoration: "none", minHeight: 44, display: "inline-flex", alignItems: "center", gap: 8, padding: "0 18px", borderRadius: 999, border: "2px solid var(--rd-fg)", fontWeight: 700, fontSize: 15 }

// Share buttons at the end of a blog post.
export default function SharePost({ url, title }: { url: string; title: string }) {
    const [copied, setCopied] = useState(false)
    const [canShare, setCanShare] = useState(false)
    useEffect(() => { setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function") }, [])

    const u = encodeURIComponent(url)
    const t = encodeURIComponent(title)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { /* clipboard blocked */ }
    }

    return (
        <section aria-label="Share this post" style={{ display: "flex", flexDirection: "column", gap: 14, borderTop: "2px dashed var(--rd-fg)", paddingTop: 28 }}>
            <span style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 13, textTransform: "uppercase" }}>Enjoyed it? Pass it on</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <button type="button" onClick={copy} className="rd-pop" style={{ ...pill, background: "var(--rd-accent)", color: "var(--rd-on-accent)", border: "2px solid var(--rd-accent)" }} aria-live="polite">
                    {copied ? "Link copied ✓" : "Copy link"}
                </button>
                <a className="rd-pop" style={pill} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener">LinkedIn</a>
                <a className="rd-pop" style={pill} href={`https://x.com/intent/post?url=${u}&text=${t}`} target="_blank" rel="noopener">X</a>
                <a className="rd-pop" style={pill} href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener">WhatsApp</a>
                <a className="rd-pop" style={pill} href={`mailto:?subject=${t}&body=${u}`}>Email</a>
                {canShare && (
                    <button type="button" className="rd-pop" style={pill} onClick={() => navigator.share({ title, url }).catch(() => {})}>More…</button>
                )}
            </div>
        </section>
    )
}
