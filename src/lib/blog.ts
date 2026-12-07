import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { marked } from "marked"

// Blog posts are Markdown files in /content/blog. The file name is the URL slug:
//   content/blog/my-first-post.md  ->  /blog/my-first-post
//
// Front matter (between the --- lines at the top of each file):
//   title:        Post title (required)
//   date:         2026-12-07 (required, used for sorting)
//   snippet:      One or two lines shown on the blog list
//   description:  Meta description for search results (falls back to snippet)
//   image:        Optional cover image, e.g. /blog/my-first-post/cover.jpg (put the file in /public)
//   imageAlt:     Alt text for the cover image
//   imageCredit:  Photographer's name, shown under the cover (e.g. for Unsplash photos)
//   imageCreditUrl: Link to the photographer or photo page
//   tags:         [Web ops, CMS]
//   draft:        true hides the post on the live site (it still shows when running npm run dev)

const POSTS_DIR = path.join(process.cwd(), "content", "blog")

export type Post = {
    slug: string
    title: string
    date: string
    snippet: string
    description: string
    image?: string
    imageAlt?: string
    imageCredit?: string
    imageCreditUrl?: string
    tags: string[]
    draft: boolean
    readingMinutes: number
    content: string
}

function readPost(file: string): Post {
    const slug = file.replace(/\.mdx?$/, "")
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8")
    const { data, content } = matter(raw)
    const words = content.trim().split(/\s+/).filter(Boolean).length
    const date = data.date instanceof Date ? data.date.toISOString() : String(data.date ?? "")
    const snippet = String(data.snippet ?? "")
    return {
        slug,
        title: String(data.title ?? slug),
        date,
        snippet,
        description: String(data.description ?? snippet),
        image: data.image ? String(data.image) : undefined,
        imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
        imageCredit: data.imageCredit ? String(data.imageCredit) : undefined,
        imageCreditUrl: data.imageCreditUrl ? String(data.imageCreditUrl) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: data.draft === true,
        readingMinutes: Math.max(1, Math.round(words / 220)),
        content,
    }
}

const showDrafts = process.env.NODE_ENV === "development"

export function getAllPosts(): Post[] {
    if (!fs.existsSync(POSTS_DIR)) return []
    return fs
        .readdirSync(POSTS_DIR)
        .filter((f) => /\.mdx?$/.test(f) && f.toLowerCase() !== "readme.md")
        .map(readPost)
        .filter((p) => showDrafts || !p.draft)
        .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): Post | null {
    return getAllPosts().find((p) => p.slug === slug) ?? null
}

export function tagSlug(tag: string) {
    return tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

// Every tag with how many posts use it, most used first.
export function getAllTags(): { tag: string; slug: string; count: number }[] {
    const map = new Map<string, { tag: string; slug: string; count: number }>()
    for (const p of getAllPosts()) {
        for (const tag of p.tags) {
            const slug = tagSlug(tag)
            const entry = map.get(slug) ?? { tag, slug, count: 0 }
            entry.count++
            map.set(slug, entry)
        }
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export function getPostsByTag(slug: string): Post[] {
    return getAllPosts().filter((p) => p.tags.some((t) => tagSlug(t) === slug))
}

// Posts that share the most tags with this one (newest first as a tie-break).
export function getRelatedPosts(post: Post, limit = 3): Post[] {
    const tags = new Set(post.tags.map(tagSlug))
    return getAllPosts()
        .filter((p) => p.slug !== post.slug)
        .map((p, i) => ({ p, score: p.tags.filter((t) => tags.has(tagSlug(t))).length, i }))
        .sort((a, b) => b.score - a.score || a.i - b.i)
        .slice(0, limit)
        .map((x) => x.p)
}

export function renderMarkdown(md: string): string {
    return marked.parse(md, { async: false, gfm: true })
}

export function formatDate(iso: string) {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return ""
    return d.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })
}
