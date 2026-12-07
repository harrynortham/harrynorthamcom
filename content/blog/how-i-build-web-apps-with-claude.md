---
title: How I build web apps with Claude
date: 2026-12-07T10:00:00Z
snippet: Idea, pair, ship. The simple loop I use to go from "this should exist" to something live.
tags: [Claude, Web apps, Process]
image: /blog/how-i-build-web-apps-with-claude/cover.jpg
imageAlt: 'A hand sketching website wireframes in a spiral notebook'
imageCredit: 'Kit (formerly ConvertKit)'
imageCreditUrl: https://unsplash.com/photos/8DTIQ_Klxho
draft: true
---

People ask how I actually work with Claude. It's less magic and more routine than you might expect. Here's the loop.

## 1. Start with a real problem

Most good apps start as a complaint. A process that takes too many clicks. A spreadsheet that's become a database. A task someone on the team dreads every week.

Before I write a single prompt, I try to say the problem in one sentence. If I can't, I'm not ready to build.

## 2. Write the brief like you'd brief a person

The quality of what comes back depends on the quality of what goes in. I describe:

- **Who it's for** and what they're trying to get done.
- **What "done" looks like:** the screens, the data, the one thing it must do well.
- **The constraints:** the stack it lives in, what it must not break, what it should look like.

Then I let Claude draft the first version.

## 3. Steer, don't just accept

This is the part that takes judgement. I read what comes back, run it, click through it, and push back:

> That works, but it's doing too much. Cut the settings page and make the main action obvious.

Short, specific feedback beats long rewrites. Often the best change is removing something.

## 4. Test it like it's going live

Because it is. I check the boring things: does it work on a phone, does the form validate, what happens with no data, does it break anything else? Years in web operations have taught me that the last 10% is the part people notice.

## 5. Ship it, then keep it

Shipping isn't the end. I keep the code in a normal repo, review every change before it's pushed, and treat it like anything else my team would run.

## The short version

Claude does most of the typing. I do the deciding, the testing and the "should we even build this?" That split is the whole trick.
