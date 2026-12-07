import Link from "next/link"
import DropTitle from "./DropTitle"
import { wrap, h2Style, MONO_FONT } from "./styles"
import { getAllPosts } from "@/lib/blog"

const btn = { textDecoration: "none", minHeight: 52, display: "inline-flex", alignItems: "center", padding: "0 24px", borderRadius: 999, fontWeight: 700 } as const

// Shared body of the 404 page.
export default function NotFoundContent() {
    const posts = getAllPosts().slice(0, 3)
    return (
        <>
            <header style={{ ...wrap, paddingTop: "clamp(32px, 6vw, 72px)", paddingBottom: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                    <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Error 404 · page not found</span>
                    <DropTitle text="Lost?" />
                    <p style={{ margin: 0, fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.5, maxWidth: "36ch", fontWeight: 500 }}>
                        This page rolled off the idea machine and never came back. It might have moved, or it never existed.
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                        <Link href="/" className="rd-pop" style={{ ...btn, background: "var(--rd-accent)", color: "var(--rd-on-accent)" }}>Take me home</Link>
                        <Link href="/blog" className="rd-pop" style={{ ...btn, border: "2px solid var(--rd-fg)" }}>Read the blog</Link>
                        <Link href="/contact" className="rd-pop" style={{ ...btn, border: "2px solid var(--rd-fg)" }}>Report a broken link</Link>
                    </div>
                </div>
                <div aria-hidden="true" style={{ display: "flex", justifyContent: "center" }}>
                    <svg width="260" height="260" viewBox="0 0 200 200" style={{ animation: "rd-spin 12s linear infinite", display: "block" }}>
                        <circle cx="100" cy="100" r="84" fill="none" stroke="var(--rd-fg)" strokeWidth="8" strokeDasharray="22 16" />
                        <text x="100" y="128" textAnchor="middle" fontFamily="var(--rd-display)" fontWeight="800" fontSize="96" fill="var(--rd-accent)">?</text>
                    </svg>
                </div>
            </header>

            {posts.length > 0 && (
                <section className="rd-reveal" style={{ ...wrap, paddingBottom: 100, display: "flex", flexDirection: "column", gap: 20 }}>
                    <h2 style={{ ...h2Style, fontSize: "clamp(28px, 3.5vw, 40px)" }}>Or try something recent</h2>
                    <ul style={{ display: "flex", flexDirection: "column", borderTop: "2px solid var(--rd-fg)" }}>
                        {posts.map((p) => (
                            <li key={p.slug} style={{ borderBottom: "2px solid var(--rd-fg)" }}>
                                <Link href={`/blog/${p.slug}`} className="rd-row" style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "18px 0", fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 22 }}>
                                    {p.title}<span aria-hidden="true">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </>
    )
}
