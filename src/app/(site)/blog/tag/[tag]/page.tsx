import Link from "next/link"
import { notFound } from "next/navigation"
import DropTitle from "@/components/home/DropTitle"
import { PostGrid, TagLinks } from "@/components/home/PostCard"
import { wrap, MONO_FONT } from "@/components/home/styles"
import { getAllTags, getPostsByTag } from "@/lib/blog"
import { pageMetadata } from "@/lib/seo"

type PageProps = { params: Promise<{ tag: string }> }

export const dynamicParams = false

export function generateStaticParams() {
    return getAllTags().map((t) => ({ tag: t.slug }))
}

export async function generateMetadata({ params }: PageProps) {
    const slug = (await params).tag
    const tag = getAllTags().find((t) => t.slug === slug)
    if (!tag) return { title: "Tag not found" }
    return pageMetadata({
        title: `${tag.tag} posts`,
        description: `Posts by Harry Northam about ${tag.tag.toLowerCase()}.`,
        path: `/blog/tag/${tag.slug}`,
    })
}

export default async function TagPage({ params }: PageProps) {
    const slug = (await params).tag
    const all = getAllTags()
    const tag = all.find((t) => t.slug === slug)
    if (!tag) notFound()
    const posts = getPostsByTag(slug)

    return (
        <>
            <header style={{ ...wrap, paddingTop: "clamp(32px, 6vw, 72px)", paddingBottom: 56, display: "flex", flexDirection: "column", gap: 24 }}>
                <Link href="/blog" style={{ fontFamily: MONO_FONT, fontSize: 14, alignSelf: "flex-start" }}>← All posts</Link>
                <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Tagged · {posts.length} {posts.length === 1 ? "post" : "posts"}</span>
                <DropTitle text={tag.tag} style={{ fontSize: "clamp(56px, 10vw, 140px)" }} />
                <TagLinks tags={all.filter((t) => t.slug !== slug)} label="Other tags" />
            </header>
            <section style={{ ...wrap, paddingBottom: 100 }}>
                <PostGrid posts={posts} />
            </section>
        </>
    )
}
