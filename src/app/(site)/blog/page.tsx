import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import Image from "next/image"
import DropTitle from "@/components/home/DropTitle"
import { wrap, h2Style, MONO_FONT } from "@/components/home/styles"
import { formatDate, getAllPosts, type Post } from "@/lib/blog"

export const metadata = pageMetadata({
    title: "Blog",
    description: "Notes from Harry Northam on web operations, running a CMS team, and building web apps with Claude.",
    path: "/blog",
})

function Meta({ post }: { post: Post }) {
    return (
        <span style={{ fontFamily: MONO_FONT, fontSize: 13, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <span>{formatDate(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            {post.draft && <span style={{ background: "var(--rd-accent)", color: "var(--rd-on-accent)", padding: "0 8px", borderRadius: 6 }}>DRAFT</span>}
        </span>
    )
}

function Tags({ tags }: { tags: string[] }) {
    if (!tags.length) return null
    return (
        <span style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {tags.map((t) => <span key={t} style={{ fontFamily: MONO_FONT, fontSize: 12, border: "2px solid var(--rd-fg)", borderRadius: 999, padding: "4px 10px" }}>{t}</span>)}
        </span>
    )
}

// Built once at deploy time from the Markdown files in /content/blog.
export default function Blog() {
    const all = getAllPosts()
    const [featured, ...rest] = all

    return (
        <>
            <header style={{ ...wrap, paddingTop: "clamp(32px, 6vw, 72px)", paddingBottom: 56, display: "flex", flexDirection: "column", gap: 24 }}>
                <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Notes from the web</span>
                <DropTitle text="The blog" />
                <p style={{ margin: 0, fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.5, maxWidth: "40ch", fontWeight: 500 }}>
                    Web ops, running a CMS team, and what I learn building web apps with Claude.
                </p>
            </header>

            {all.length === 0 ? (
                <section className="rd-reveal" style={{ ...wrap, paddingBottom: 100 }}>
                    <div style={{ border: "2px solid var(--rd-fg)", borderRadius: 28, padding: "clamp(28px, 5vw, 64px)", boxShadow: "10px 10px 0 var(--rd-fg)", display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start", position: "relative", overflow: "hidden" }}>
                        <svg aria-hidden="true" width="120" height="120" viewBox="0 0 100 100" style={{ position: "absolute", right: 32, top: 24, animation: "rd-float 6s ease-in-out infinite" }}>
                            <path d="M50 5 L61 39 L95 50 L61 61 L50 95 L39 61 L5 50 L39 39 Z" fill="var(--rd-accent)" />
                        </svg>
                        <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Post #1 is being written<span className="rd-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></span>
                        <h2 style={{ ...h2Style, maxWidth: "14ch" }}>Fresh blog, first post on the way.</h2>
                        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, maxWidth: "48ch" }}>Nothing here yet. In the meantime, roll an idea on the homepage or tell me what you&apos;d like me to write about.</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                            <Link href="/#ideas" className="rd-pop" style={{ textDecoration: "none", minHeight: 52, display: "inline-flex", alignItems: "center", padding: "0 24px", borderRadius: 999, background: "var(--rd-accent)", color: "var(--rd-on-accent)", fontWeight: 700 }}>Roll an idea</Link>
                            <Link href="/#contact" className="rd-pop" style={{ textDecoration: "none", minHeight: 52, display: "inline-flex", alignItems: "center", padding: "0 24px", borderRadius: 999, border: "2px solid var(--rd-fg)", fontWeight: 700 }}>Suggest a topic</Link>
                        </div>
                    </div>
                </section>
            ) : (
                <section style={{ ...wrap, paddingBottom: 80, display: "flex", flexDirection: "column", gap: 32 }}>
                    {featured && (
                        <Link href={`/blog/${featured.slug}`} className="rd-lift rd-reveal" style={{ textDecoration: "none", border: "2px solid var(--rd-fg)", borderRadius: 28, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", boxShadow: "10px 10px 0 var(--rd-fg)" }}>
                            {featured.image ? (
                                <Image src={featured.image} alt={featured.imageAlt || ""} width={800} height={560} unoptimized style={{ width: "100%", height: "100%", minHeight: 280, objectFit: "cover", borderRight: "2px solid var(--rd-fg)" }} />
                            ) : (
                                <div aria-hidden="true" style={{ minHeight: 280, background: "var(--rd-accent)", color: "var(--rd-on-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: "clamp(80px, 12vw, 160px)", lineHeight: 1 }}>✦</div>
                            )}
                            <div style={{ padding: "clamp(24px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
                                <span style={{ fontFamily: MONO_FONT, fontSize: 12, textTransform: "uppercase" }}>Latest</span>
                                <h2 style={{ ...h2Style, fontSize: "clamp(32px, 4vw, 52px)" }}>{featured.title}</h2>
                                {featured.snippet && <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6 }}>{featured.snippet}</p>}
                                <Meta post={featured} />
                                <Tags tags={featured.tags} />
                            </div>
                        </Link>
                    )}

                    {rest.length > 0 && (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
                            {rest.map((post) => (
                                <Link key={post.slug} href={`/blog/${post.slug}`} className="rd-lift rd-reveal" style={{ textDecoration: "none", border: "2px solid var(--rd-fg)", borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "8px 8px 0 var(--rd-fg)" }}>
                                    {post.image ? (
                                        <Image src={post.image} alt={post.imageAlt || ""} width={600} height={360} unoptimized style={{ width: "100%", height: 200, objectFit: "cover", borderBottom: "2px solid var(--rd-fg)" }} />
                                    ) : (
                                        <div aria-hidden="true" style={{ height: 120, background: "var(--rd-accent)", color: "var(--rd-on-accent)", borderBottom: "2px solid var(--rd-fg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 64 }}>✦</div>
                                    )}
                                    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                                        <h3 style={{ margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 26, lineHeight: 1.1 }}>{post.title}</h3>
                                        {post.snippet && <p style={{ margin: 0, lineHeight: 1.6, flex: 1 }}>{post.snippet}</p>}
                                        <Meta post={post} />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                </section>
            )}
        </>
    )
}
