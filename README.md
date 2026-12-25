# cityoftraitors.com

Source code, static assets, and markdown chronicles for [cityoftraitors.com](https://cityoftraitors.com) — a Magic: The Gathering blog focused on old-frame formats, Premodern, Legacy deck lists, and tournament reports.

## Repository Structure

```text
.
├── .github/workflows/main.yml      # CI/CD: checks, tests, builds, and deploys to Azure Blob Storage ($web)
├── STYLE_GUIDE.md                  # Visual, typographic, and editorial style guide
└── cityoftraitors.com/             # SvelteKit application
    ├── svelte.config.js            # Static adapter + mdsvex + hash CSP configuration
    ├── static/                     # Hero artwork, Goudy Medieval font, post images, theme-init.js, robots.txt, security.txt
    ├── tests/site.test.mjs         # CI-only automated unit & contract tests
    └── src/
        ├── app.css                 # Design tokens and global base styles
        ├── app.html                # HTML shell, font preload, and llms.txt discovery link
        ├── lib/
        │   ├── assets/favicon.svg  # Site favicon
        │   ├── authors.js          # Author bio registry
        │   ├── constants.js        # Shared suite & Discord URLs
        │   ├── components/         # CommunityTools, DiscordInviteModal, ImageLightbox, ThemeToggle
        │   ├── posts/*.md          # Markdown blog posts (mdsvex)
        │   ├── stores/theme.js     # Cross-subdomain theme store (cot_theme cookie)
        │   ├── styles/legal.css    # Shared legal page styles
        │   └── utils/
        │       ├── format.js       # Timezone-safe date formatting & reading-time helpers
        │       └── posts.js        # Shared markdown post loader & sorter
        └── routes/
            ├── +layout.svelte      # Persistent header, suite footer colophon, and Discord modal
            ├── +page.svelte        # Hero showcase, Chronicles feed, and CommunityTools
            ├── +error.svelte       # Custom error / 404 page
            ├── about/+page.svelte  # About page and CommunityTools
            ├── privacy/+page.svelte# Suite-wide Privacy Policy
            ├── terms/+page.svelte  # Suite-wide Terms of Service
            ├── api/posts/+server.js# Prerendered JSON index of posts
            ├── rss.xml/+server.js  # Prerendered RSS 2.0 feed
            ├── sitemap.xml/+server.js # Prerendered XML sitemap
            ├── llms.txt/+server.js # Prerendered LLM summary index
            └── blog/[slug]/        # Individual chronicle view with CSSOM reading progress bar & lightbox
```

## Local Development

All commands run inside `cityoftraitors.com/` (Node 22+):

```sh
cd cityoftraitors.com
npm ci
npm run dev
```

### Verification & Build

```sh
npm run check   # Runs svelte-kit sync && svelte-check
npm run test    # Runs CI-only automated tests (requires GITHUB_ACTIONS=true)
npm run build   # Builds static output into cityoftraitors.com/build
npm run preview # Previews the production build locally
```

> **Note:** Unit and contract tests (`cityoftraitors.com/tests/site.test.mjs`) enforce `GITHUB_ACTIONS === 'true'` in `scripts/run-tests.mjs` and execute exclusively in GitHub Actions CI.

## Authoring a New Chronicle

1. Add a markdown file under `cityoftraitors.com/src/lib/posts/<slug>.md` with frontmatter:

```yaml
---
title: Your Post Title
date: 'YYYY-MM-DD'
description: A concise one-sentence summary for cards and meta tags.
author: Cameron Wisniewski
tags:
  - Premodern
  - Tournament Report
---
```

2. Place any post images in `cityoftraitors.com/static/assets/posts/<slug>/` and reference them as `/assets/posts/<slug>/image.webp`.
3. If adding a new author, register their `name` and `bio` in `cityoftraitors.com/src/lib/authors.js`.

## Deployment

Pushes to `main` trigger `.github/workflows/main.yml`, which runs `npm ci`, `npm run check`, `npm run test`, and `npm run build` in `cityoftraitors.com/`, then uploads `./cityoftraitors.com/build` to the `$web` container in Azure Blob Storage with explicit `Content-Type` headers, tailored `Cache-Control` TTLs, and orphan pruning for non-`_app/immutable/*` blobs.

## Style Guide

See [STYLE_GUIDE.md](./STYLE_GUIDE.md) for the full design system, color tokens, typography hierarchy, and component conventions.
