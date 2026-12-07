import type { Metadata } from "next"
import { socialLinks } from "@/lib/social"
import type { Post } from "@/lib/blog"

// One place for everything search engines and social previews read.

export const SITE_URL = "https://www.harrynortham.com"
export const NAME = "Harry Northam"
export const JOB_TITLE = "Head of Web Operations"
export const EMPLOYER = { name: "DigitalBeat", url: "https://digibeat.com/" }
export const HOME_TITLE = `${NAME} | ${JOB_TITLE} in Gibraltar`
export const HOME_DESCRIPTION = `${NAME} is ${JOB_TITLE} at ${EMPLOYER.name} in Gibraltar. He runs a CMS team and builds web apps with Claude.`
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: `${NAME}, ${JOB_TITLE} in Gibraltar` }
export const X_HANDLE = "@harrynortham"
// Lets feed readers and browsers discover the blog RSS feed from any page.
export const RSS_ALTERNATE = { "application/rss+xml": [{ url: "/feed.xml", title: `${NAME}: Blog` }] }

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

type PageMetaInput = {
    title: string            // page title; the layout adds " | Harry Northam"
    description: string
    path: string             // e.g. "/blog"
    image?: { url: string; width?: number; height?: number; alt?: string }
    article?: { publishedTime: string; tags: string[] }
    absoluteTitle?: boolean  // true for the homepage, whose title already has the name
}

// Full metadata for a page: canonical URL, Open Graph and X/Twitter cards.
export function pageMetadata({ title, description, path, image, article, absoluteTitle }: PageMetaInput): Metadata {
    const fullTitle = absoluteTitle ? title : `${title} | ${NAME}`
    const img = image ?? OG_IMAGE
    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: path, types: RSS_ALTERNATE },
        openGraph: {
            type: article ? "article" : "website",
            url: path,
            siteName: NAME,
            locale: "en_GB",
            title: fullTitle,
            description,
            images: [img],
            ...(article ? { publishedTime: article.publishedTime, authors: [SITE_URL], tags: article.tags } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [img.url],
            creator: X_HANDLE,
            site: X_HANDLE,
        },
    }
}

// ---------- Structured data (schema.org JSON-LD) ----------

export const personSchema = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: NAME,
    givenName: "Harry",
    familyName: "Northam",
    url: SITE_URL,
    image: `${SITE_URL}/avatar.webp`,
    jobTitle: JOB_TITLE,
    worksFor: { "@type": "Organization", name: EMPLOYER.name, url: EMPLOYER.url },
    homeLocation: { "@type": "Place", name: "Gibraltar" },
    knowsAbout: ["Web operations", "Content management systems", "Web development", "Web applications", "AI-assisted development", "iGaming"],
    sameAs: socialLinks.map((s) => s.url),
}

export const websiteSchema = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: NAME,
    inLanguage: "en-GB",
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
}

// Sitewide: who the site is about.
export const siteGraph = { "@context": "https://schema.org", "@graph": [personSchema, websiteSchema] }

// Homepage: a profile page whose main subject is Harry.
export const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: HOME_TITLE,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    inLanguage: "en-GB",
}

export function blogPostingSchema(post: Post) {
    const url = `${SITE_URL}/blog/${post.slug}`
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        image: `${SITE_URL}${post.image ?? OG_IMAGE.url}`,
        keywords: post.tags.join(", "),
        inLanguage: "en-GB",
        author: { "@id": PERSON_ID, "@type": "Person", name: NAME, url: SITE_URL },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
    }
}
