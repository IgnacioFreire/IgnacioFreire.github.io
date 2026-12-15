# Portfolio

Personal site — work, projects and writing. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Develop

Requires Node.js ≥ 22.23.4.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type-check
```

## Where things live

| What | Where |
| --- | --- |
| Name, links, work history, projects | `src/data/site.ts` |
| Intro paragraph | `src/components/Intro.astro` |
| Interface strings (EN / ES) | `src/i18n.ts` |
| Posts | `src/content/writing/<en\|es>/<slug>.mdx` |
| Design tokens, colours, motion | `src/styles/global.css` |
| Hover drawings behind words | `src/components/Peek.astro` |

## Writing a post

Create `src/content/writing/en/my-post.mdx`:

```mdx
---
title: My post
subtitle: One line about it
date: 2026-12-14
lang: en
translationKey: my-post   # same key in the Spanish version links both
draft: false
---

Text in Markdown. Components work too:

import Peek from '../../../components/Peek.astro';

I work at a <Peek drawing="hotel">hotel</Peek> company.
```

English pages live at `/`, Spanish at `/es/`. Pushing to `main` deploys automatically (`.github/workflows/deploy.yml`).

## Configuration

Nothing personal is written in the code. Your name, site URL and links are read at build time from
environment variables: a local `.env` (copy `.env.example`) and, in CI, repository variables with the
same names (Settings → Secrets and variables → Actions → Variables):

| Variable | Used for |
|---|---|
| `SITE_URL` | Canonical URLs, sitemap, RSS, robots.txt |
| `SITE_NAME` | Header, page titles, descriptions |
| `GH_USERNAME` | GitHub icon and project links |
| `LINKEDIN_URL`, `SUBSTACK_URL`, `CONTACT_EMAIL` | Link icons (hidden when empty) |
| `GOATCOUNTER_ENDPOINT` | Analytics (`PUBLIC_GOATCOUNTER_ENDPOINT` locally) |

## Analytics

Cookieless analytics with [GoatCounter](https://www.goatcounter.com). Nothing is hardcoded: the build reads
`PUBLIC_GOATCOUNTER_ENDPOINT`, which CI takes from the `GOATCOUNTER_ENDPOINT` repository variable
(Settings → Secrets and variables → Actions → Variables). If it is unset, no script is added.

- Visits that come from an AI assistant (ChatGPT, Perplexity, Claude, Gemini…) are also counted as an
  event `ai/<name>`, so they appear as their own group. The list of assistants is in `src/data/ai-sources.ts`.
- To stop counting your own visits, open the site once with `#toggle-goatcounter` at the end of the URL
  (repeat to turn it back on).
- Local development is never counted. To test, copy `.env.example` to `.env`.

## Verification and utility pages

Run npm run build followed by npm test. Use npm run verify:release for a strict preflight. On main, placeholders skip publication and keep the previous site live. Invalid HTTPS configuration and test failures still fail the workflow.
Use draft: true for unpublished posts. Keep the two example files as drafts.
Link unfinished projects to /wip/ or /es/wip/. The shared 404 detects /es/ paths.
Both notices offer a cancellable ten-second redirect and a direct home link.
