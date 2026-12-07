---
title: A CMS manager walks into a blog with no CMS
date: 2026-12-07T09:00:00Z
snippet: I manage a CMS team for a living. My own blog is now a folder of Markdown files. Here's why that isn't as strange as it sounds.
tags: [CMS, Markdown, Next.js]
image: /blog/why-this-blog-runs-on-markdown/cover.jpg
imageAlt: 'An orange vintage typewriter on a wooden desk beside a cup of coffee, a notebook and a phone'
imageCredit: 'Pereanu Sebastian'
imageCreditUrl: https://unsplash.com/photos/qFH7-yKoxik
draft: true
---

Yes, I see the irony. I lead a CMS team, and when I rebuilt this site, I took the CMS out of my blog.

## The right tool for the size of the job

A CMS earns its keep when lots of people publish lots of content across lots of sites, with workflows, permissions and previews. That's my day job, and there it's essential.

My personal blog is one person writing the occasional post. For that, a hosted CMS is mostly overhead: another account, API keys, a content model to maintain, and a build that depends on a service being up.

## What I have now

Every post is a Markdown file in my site's repo. The file name is the address, and a few lines at the top hold the title, date, summary and cover image:

```yaml
---
title: A CMS manager walks into a blog with no CMS
date: 2026-12-07
tags: [CMS, Markdown]
draft: true
---
```

That's it. Write, commit, push, and the site rebuilds with the new post.

## What I like about it

- **It's just text.** I can write anywhere, and the posts will outlive any platform.
- **It's versioned.** Every edit is in git history, the same way code is.
- **Drafts are simple.** `draft: true` keeps a post off the live site but visible when I run it locally.
- **Nothing to log in to.** No dashboard, no API keys, no surprise bills.

## When I'd go back

If other people started writing here, or I needed scheduled publishing and approvals, I'd reach for a proper CMS again without hesitating. Knowing when you *don't* need one is part of the job too.
