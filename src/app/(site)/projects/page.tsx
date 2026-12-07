import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import DropTitle from "@/components/home/DropTitle"
import { wrap, h2Style, MONO_FONT } from "@/components/home/styles"
import { projects } from "@/lib/projects"

export const metadata = pageMetadata({
    title: "Projects",
    description: "Web apps, CMS tools and experiments Harry Northam is building with Claude.",
    path: "/projects",
})

const STATUS_STYLE: Record<string, React.CSSProperties> = {
    Live: { background: "var(--rd-accent)", color: "var(--rd-on-accent)" },
    Building: { border: "2px dashed var(--rd-fg)" },
    Idea: { border: "2px solid var(--rd-fg)" },
}

export default function Projects() {
    return (
        <>
            <header style={{ ...wrap, paddingTop: "clamp(32px, 6vw, 72px)", paddingBottom: 56, display: "flex", flexDirection: "column", gap: 24 }}>
                <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Things I&apos;m building</span>
                <DropTitle text="Projects" />
                <p style={{ margin: 0, fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.5, maxWidth: "42ch", fontWeight: 500 }}>
                    Web apps, CMS tools and experiments. I bring the idea and the testing; Claude does most of the typing.
                </p>
            </header>

            {projects.length === 0 ? (
                <section className="rd-reveal" style={{ ...wrap, paddingBottom: 100 }}>
                    <div style={{ border: "2px solid var(--rd-fg)", borderRadius: 28, padding: "clamp(28px, 5vw, 64px)", boxShadow: "10px 10px 0 var(--rd-fg)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40, alignItems: "center" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
                            <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Status: in the workshop<span className="rd-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></span>
                            <h2 style={{ ...h2Style, maxWidth: "14ch" }}>New projects are on the bench.</h2>
                            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, maxWidth: "44ch" }}>They&apos;ll show up here as they ship. Got something that should exist? Roll the idea machine or tell me about it.</p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                                <Link href="/#ideas" className="rd-pop" style={{ textDecoration: "none", minHeight: 52, display: "inline-flex", alignItems: "center", padding: "0 24px", borderRadius: 999, background: "var(--rd-accent)", color: "var(--rd-on-accent)", fontWeight: 700 }}>Roll an idea</Link>
                                <Link href="/#contact" className="rd-pop" style={{ textDecoration: "none", minHeight: 52, display: "inline-flex", alignItems: "center", padding: "0 24px", borderRadius: 999, border: "2px solid var(--rd-fg)", fontWeight: 700 }}>Pitch me a project</Link>
                            </div>
                        </div>
                        <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 240 }}>
                            <svg width="220" height="220" viewBox="0 0 100 100" style={{ animation: "rd-spin 10s linear infinite" }}>
                                <path d="M50 8 l6 12 13-4 1 13 13 3-5 12 10 9-11 7 4 13-13 1-3 13-12-5-9 10-7-11-13 4-1-13-13-3 5-12-10-9 11-7-4-13 13-1 3-13 12 5z" fill="var(--rd-accent)" stroke="var(--rd-fg)" strokeWidth="2.5" strokeLinejoin="round" />
                                <circle cx="50" cy="50" r="14" fill="var(--rd-bg)" stroke="var(--rd-fg)" strokeWidth="2.5" />
                            </svg>
                        </div>
                    </div>
                </section>
            ) : (
                <section style={{ ...wrap, paddingBottom: 100, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
                    {projects.map((p, i) => {
                        const inner = (
                            <>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                                    <span style={{ fontFamily: MONO_FONT, fontSize: 12, textTransform: "uppercase" }}>{p.tag}</span>
                                    <span style={{ ...STATUS_STYLE[p.status], fontFamily: MONO_FONT, fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999 }}>{p.status}</span>
                                </div>
                                <h2 style={{ margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 32, lineHeight: 1.05 }}>{p.name}</h2>
                                <p style={{ margin: 0, lineHeight: 1.6, flex: 1 }}>{p.description}</p>
                                {p.stack && p.stack.length > 0 && (
                                    <span style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                        {p.stack.map((s) => <span key={s} style={{ fontFamily: MONO_FONT, fontSize: 12, border: "2px solid var(--rd-fg)", borderRadius: 999, padding: "3px 10px" }}>{s}</span>)}
                                    </span>
                                )}
                                {p.url && <span style={{ fontWeight: 700 }}>Visit →</span>}
                            </>
                        )
                        const style: React.CSSProperties = { textDecoration: "none", border: "2px solid var(--rd-fg)", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 14, boxShadow: "8px 8px 0 var(--rd-fg)", minHeight: 260, animationDelay: `${i * 0.05}s` }
                        return p.url ? (
                            <a key={p.name} href={p.url} target="_blank" rel="noopener" className="rd-lift rd-reveal" style={style}>{inner}</a>
                        ) : (
                            <div key={p.name} className="rd-reveal" style={style}>{inner}</div>
                        )
                    })}
                </section>
            )}
        </>
    )
}
