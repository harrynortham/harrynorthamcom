import Link from "next/link"
import Image from "next/image"
import { MONO_FONT } from "./styles"
import { formatDate, type Post } from "@/lib/blog"

export function PostMeta({ post }: { post: Post }) {
    return (
        <span style={{ fontFamily: MONO_FONT, fontSize: 13, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <span>{formatDate(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            {post.draft && <span style={{ background: "var(--rd-accent)", color: "var(--rd-on-accent)", padding: "0 8px", borderRadius: 6 }}>DRAFT</span>}
        </span>
    )
}

// A blog post card for grids (blog list, tag pages, related posts).
export default function PostCard({ post }: { post: Post }) {
    return (
        <Link href={`/blog/${post.slug}`} className="rd-lift rd-reveal" style={{ textDecoration: "none", border: "2px solid var(--rd-fg)", borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "8px 8px 0 var(--rd-fg)" }}>
            {post.image ? (
                <Image src={post.image} alt={post.imageAlt || ""} width={600} height={360} sizes="(max-width: 700px) 100vw, 420px" style={{ width: "100%", height: 200, objectFit: "cover", borderBottom: "2px solid var(--rd-fg)" }} />
            ) : (
                <div aria-hidden="true" style={{ height: 120, background: "var(--rd-accent)", color: "var(--rd-on-accent)", borderBottom: "2px solid var(--rd-fg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 64 }}>✦</div>
            )}
            <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <h3 style={{ margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 26, lineHeight: 1.1 }}>{post.title}</h3>
                {post.snippet && <p style={{ margin: 0, lineHeight: 1.6, flex: 1 }}>{post.snippet}</p>}
                <PostMeta post={post} />
            </div>
        </Link>
    )
}

export function PostGrid({ posts }: { posts: Post[] }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
    )
}

// Pill links to tag pages.
export function TagLinks({ tags, label }: { tags: { tag: string; slug: string; count?: number }[]; label?: string }) {
    if (!tags.length) return null
    return (
        <nav aria-label={label ?? "Tags"} style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            {tags.map((t) => (
                <Link key={t.slug} href={`/blog/tag/${t.slug}`} className="rd-pop" style={{ fontFamily: MONO_FONT, fontSize: 12, border: "2px solid var(--rd-fg)", borderRadius: 999, padding: "6px 12px", minHeight: 32, display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
                    {t.tag}{typeof t.count === "number" && <span style={{ marginLeft: 6, opacity: 0.75 }}>{t.count}</span>}
                </Link>
            ))}
        </nav>
    )
}
