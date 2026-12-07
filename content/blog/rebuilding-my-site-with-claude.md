---
title: I rebuilt this site with Claude in a morning
date: 2026-12-07T12:00:00Z
snippet: Three design directions, a theme switcher, a slot-machine idea generator and a brand-new blog. Here's how the redesign came together.
tags: [Claude, Redesign, Next.js]
image: /blog/rebuilding-my-site-with-claude/cover.jpg
imageAlt: 'Looking up through a spiral of glowing purple neon triangles'
imageCredit: 'Sandro Katalina'
imageCreditUrl: https://unsplash.com/photos/k1bO_VTiZSs
draft: true
---

My old homepage said I was a web developer. It had a greeting, a line about "crafting digital journeys", and a button to a blog with nothing much in it. It wasn't wrong, exactly. It just wasn't me any more.

So I rebuilt it. Not by opening an editor and starting on the CSS, but by describing what I wanted to Claude and steering from there.

## Starting with a brief, not a blank file

I asked for two things: a new bio that reflects what I actually do now, and a new design that's fun, interactive and shows off what's possible on the web today.

Instead of one design, I got three directions on a review board, each one clickable:

- **Ask Harry:** a dark, prompt-style page where visitors ask questions and the answers type themselves out.
- **Control Room:** a clean layout with a Then / Now switch and a little CMS pipeline you can push cards through.
- **Remix:** loud, animated and a bit silly, with a theme switcher that repaints the whole site.

I picked Remix. Then I asked for more animation, and it got more animation.

## The bits I like most

The theme switcher is the one people play with first. Pick Night, Sunny, Mint or Terminal and a circle of colour sweeps across the screen before the page repaints. It even remembers your choice as you move between pages.

The idea machine is my favourite. It spins like a slot machine and lands on a random web app idea: what to build, who it's for, and the twist. Some of them are genuinely good. Some of them only work when it rains.

## Then the real work

A pretty homepage is the easy part. The useful part was everything around it:

- Turning the design into real Next.js pages in my existing repo.
- Keeping my contact form and analytics working.
- Removing pages I didn't need any more.
- Swapping the old CMS-driven blog for plain Markdown files.
- New icons and favicons to match.

At every step I reviewed what changed before pushing. That's the bit I think matters: Claude did most of the typing, but I made the calls.

## What's next

More posts, and some real projects on the [projects page](/projects). If you want to see how something on this site was built, [ask me](/contact).
