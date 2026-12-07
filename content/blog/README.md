# Blog posts

Each `.md` file in this folder is a blog post. The file name becomes the address:
`my-first-post.md` → `/blog/my-first-post`. This README is ignored.

## Front matter

Copy this block to the top of a new file and fill it in:

```yaml
---
title: My first post
date: 2026-12-07
snippet: One or two lines shown on the blog list.
description: Optional. What search engines show. Falls back to the snippet.
tags: [Web ops, CMS]
image: /blog/my-first-post/cover.jpg   # put the file in public/blog/my-first-post/
imageAlt: Describe the photo for screen readers
imageCredit: Photographer Name           # e.g. for Unsplash photos
imageCreditUrl: https://unsplash.com/@username
draft: true                              # remove (or set false) to publish
---
```

Drafts only show when you run `npm run dev`. They never appear on the live site.

Write the post underneath in Markdown: headings (`##`), **bold**, _italics_,
[links](https://example.com), lists, `> quotes`, code blocks and images all work.
