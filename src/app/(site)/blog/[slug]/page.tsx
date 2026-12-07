import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { wrap, MONO_FONT } from "@/components/home/styles"
import { formatDate, getAllPosts, getPost, getRelatedPosts, renderMarkdown, tagSlug } from "@/lib/blog"
import { PostGrid, TagLinks } from "@/components/home/PostCard"
import SharePost from "@/components/home/SharePost"
import { blogPostingSchema, pageMetadata, SITE_URL } from "@/lib/seo"
import JsonLd from "@/components/JsonLd"

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const post = getPost((await params).slug)
    if (!post) return { title: "Post not found" }
    return pageMetadata({
        title: post.title,
        description: post.description,
        path: `/blog/${post.slug}`,
        image: post.image ? { url: post.image, alt: post.imageAlt || post.title } : undefined,
        article: { publishedTime: post.date, tags: post.tags },
    })
}

export default async function BlogPost({ params }: PageProps) {
    const post = getPost((await params).slug)
    if (!post) notFound()

    const related = getRelatedPosts(post, 3)

    return (
        <article>
            <JsonLd data={blogPostingSchema(post)} />
            <div className="rd-progress" aria-hidden="true" />
            <header style={{ ...wrap, maxWidth: 960, paddingTop: "clamp(24px, 5vw, 56px)", paddingBottom: 40, display: "flex", flexDirection: "column", gap: 24 }}>
                <Link href="/blog" style={{ fontFamily: MONO_FONT, fontSize: 14, alignSelf: "flex-start" }}>← All posts</Link>
                <h1 className="rd-rise-in" style={{ margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 0.95, letterSpacing: "-0.03em" }}>{post.title}</h1>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", fontFamily: MONO_FONT, fontSize: 14 }}>
                    <span>{formatDate(post.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingMinutes} min read</span>
                    {post.draft && <span style={{ background: "var(--rd-accent)", color: "var(--rd-on-accent)", padding: "0 8px", borderRadius: 6 }}>DRAFT</span>}
                </div>
                <TagLinks tags={post.tags.map((t) => ({ tag: t, slug: tagSlug(t) }))} label="Post tags" />
            </header>

            {post.image && (
                <div style={{ ...wrap, maxWidth: 1100, paddingBottom: 48 }}>
                    <Image src={post.image} alt={post.imageAlt || ""} width={1100} height={620} sizes="(max-width: 1100px) 100vw, 1100px" priority style={{ width: "100%", height: "auto", maxHeight: 560, objectFit: "cover", border: "2px solid var(--rd-fg)", borderRadius: 28, boxShadow: "10px 10px 0 var(--rd-fg)" }} />
                    {post.imageCredit && (
                        <p style={{ margin: "20px 0 0", fontFamily: MONO_FONT, fontSize: 12 }}>
                            Photo: {post.imageCreditUrl ? <a href={post.imageCreditUrl} target="_blank" rel="noopener">{post.imageCredit}</a> : post.imageCredit}
                        </p>
                    )}
                </div>
            )}

            <div style={{ ...wrap, maxWidth: 760, paddingBottom: 80, display: "flex", flexDirection: "column", gap: 56 }}>
                <div className="rd-prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
                <SharePost url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />
            </div>

            {related.length > 0 && (
                <section aria-labelledby="keep-reading" style={{ ...wrap, paddingBottom: 100, display: "flex", flexDirection: "column", gap: 28 }}>
                    <h2 id="keep-reading" style={{ margin: 0, fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "-0.03em", lineHeight: 1 }}>Keep reading</h2>
                    <PostGrid posts={related} />
                </section>
            )}
        </article>
    )
}
