# Arcvjs’s blog

Use Node.js 24. Run `npm ci`, then `npm run build` and `npm run dev`.
Search uses the last build’s Pagefind index. Rebuild to refresh it.

Write Markdown or MDX in `src/content/blog/`. For example, `linux/notes.md`
becomes `/blog/linux/notes/`. Only `title` and `date` are required.

```yaml
---
title: Linux notes
date: 2026-12-18
description: Notes from my home lab.
tags: [linux]
draft: true
---
```

`npm run dev` includes drafts in the local index and article navigation.
The packet demo is a local-only draft. Remove `draft: true` from your own
posts when they’re ready for the production build, RSS, sitemap, and search index.

Three or more `##` headings add a table of contents. Use Markdown footnotes
and `$...$` math, or add `<aside>` in MDX for a margin note. Fenced blocks
support filenames and highlights (`js title="example.js" {2}`) and Mermaid
diagrams (`mermaid`). See `src/content/blog/packet-queues.mdx` for examples.

The original posts live in `src/content/archived/`. They use the same article
layout at `/archived/` but stay separate from new writing and its RSS feed.
`public/` contains static assets, historical feeds, and redirects. Keep its
root-relative assets in place.

Run `npm run build` to type-check and generate `dist/`, then `npm run preview`
to serve that build. Commit source and `package-lock.json`, not `dist/`.
Set **Settings → Pages → Source** to **GitHub Actions** before the first
push to `main`. The workflow publishes `dist/` to `arcvjs.my.id`.