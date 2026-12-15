# Portfolio

- Keep Astro output static and preserve the narrow layout, keyboard focus, dark and light themes, and reduced motion.
- Keep personal settings in environment variables. Do not commit .env or replace the author's copy while editing components.
- Keep EN and ES interface keys aligned in src/i18n.ts. Pair translated articles by translationKey only when an actual translation exists.
- Run npm ci on clean checkouts, then npm run check, npm run build and npm test. The build includes scripts/social.mjs.
- Run npm run verify:release for publication. Placeholders skip deployment on main. Broken links, missing HTTPS configuration and failed tests must still fail CI.
- For UI changes test both languages and themes at narrow and desktop widths. Verify cancellation and return paths on /wip/, /es/wip/ and missing URLs.
- Remove the css-what override when the upstream dependencies resolve a patched version themselves. Revisit TypeScript 7 when @astrojs/check accepts it.
