# ignaciofreire.github.io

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
