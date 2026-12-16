# Portfolio

Personal site — work, projects and writing. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Develop

Requires Node.js ≥ 22.23.4.

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type-check
```

## Where things live

| What | Where |
| --- | --- |
| Profile settings | `.env` and `src/data/site.ts` |
| Work history and current role | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Upcoming reflections | `src/data/reflections.ts` |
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
translationKey: my-post   # optional, only for actual translations
draft: false
---

Text in Markdown. Components work too:

import Peek from '../../../components/Peek.astro';

I work at a <Peek drawing="hotel">hotel</Peek> company.
```

For a planned reflection, set `reflectionId` to the corresponding ID in `src/data/reflections.ts`.
This replaces its preview in the same language even if the title changes. Each ID and translation key must be unique within its language.
Code highlighting uses Prism at build time.

English pages live at `/`, Spanish at `/es/`. Pushing to `main` runs the publication checks (`.github/workflows/deploy.yml`).

## Configuration

The biography and project descriptions live in the source. Profile settings are read at build time from
environment variables: a local `.env` (copy `.env.example`) and, in CI, repository variables with the
same names (Settings → Secrets and variables → Actions → Variables):

| Variable | Used for |
|---|---|
| `SITE_URL` | Canonical URLs, sitemap, RSS, robots.txt. Use the HTTPS origin in production |
| `SITE_NAME` | Header, page titles, descriptions |
| `GH_USERNAME` | GitHub icon and project links |
| `LINKEDIN_URL`, `SUBSTACK_URL`, `CONTACT_EMAIL` | Link icons (hidden when empty) |
| `GOATCOUNTER_ENDPOINT` | Analytics (`PUBLIC_GOATCOUNTER_ENDPOINT` locally) |

## Analytics

Cookieless analytics with [GoatCounter](https://www.goatcounter.com). The build reads
`PUBLIC_GOATCOUNTER_ENDPOINT`, which CI takes from the `GOATCOUNTER_ENDPOINT` repository variable
(Settings → Secrets and variables → Actions → Variables). If it is unset, no script is added.

- Visits that come from an AI assistant (ChatGPT, Perplexity, Claude, Gemini…) are also counted as an
  event `ai/<name>`, so they appear as their own group. The list of assistants is in `src/data/ai-sources.ts`.
- To stop counting your own visits, open the site once with `#toggle-goatcounter` at the end of the URL
  (repeat to turn it back on).
- Copy `.env.example` to `.env` for local development. Leave the endpoint empty to omit analytics.

## Verification and utility pages

After installing dependencies, run the following checks from the repository root.

```bash
npm run check
npm run build
npm test
npx playwright install chromium --only-shell
npm run test:browser
npm run verify:release
```

The build also creates the social images and updates sitemap translations. Rebuild after changing source files or settings.
`npm test` checks the generated site and builds isolated example posts without your local settings.
Browser tests use local files in Chromium at 360 and 1280 pixels. External requests are blocked.
`verify:release` repeats the static and content tests and requires HTTPS and complete homepages.

On main, both test suites run before the publication gate. Placeholders skip deployment and keep the previous site live. Invalid HTTPS configuration and failed tests fail the workflow.

Use `draft: true` for unpublished posts. Keep the two examples as drafts.
Projects without a configured destination use `/wip/` or `/es/wip/`. The shared 404 detects Spanish paths.
Both notices offer a cancellable ten-second redirect and a direct home link.
