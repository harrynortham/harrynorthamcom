import fs from "node:fs"
import path from "node:path"
import { getAllPosts, renderMarkdown } from "@/lib/blog"
import { NAME, SITE_URL } from "@/lib/seo"

// RSS feed of the blog at /feed.xml, built at deploy time.
export const dynamic = "force-static"

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`

export function GET() {
    const posts = getAllPosts().filter((p) => !p.draft)
    const items = posts.map((p) => {
        const url = `${SITE_URL}/blog/${p.slug}`
        let enclosure = ""
        if (p.image?.startsWith("/")) {
            const file = path.join(process.cwd(), "public", p.image)
            if (fs.existsSync(file)) enclosure = `<enclosure url="${esc(SITE_URL + p.image)}" length="${fs.statSync(file).size}" type="image/jpeg" />`
        }
        return `
    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <dc:creator>${esc(NAME)}</dc:creator>
      <description>${esc(p.snippet || p.description)}</description>
      ${p.tags.map((t) => `<category>${esc(t)}</category>`).join("")}
      ${enclosure}
      <content:encoded>${cdata(renderMarkdown(p.content))}</content:encoded>
    </item>`
    }).join("")

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(NAME)}: Blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Notes from Harry Northam on web operations, running a CMS team, and building web apps with Claude.</description>
    <language>en-GB</language>
    <lastBuildDate>${new Date(posts[0]?.date ?? Date.now()).toUTCString()}</lastBuildDate>
    <image><url>${SITE_URL}/icon-512x512.png</url><title>${esc(NAME)}: Blog</title><link>${SITE_URL}/blog</link></image>${items}
  </channel>
</rss>`

    return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
