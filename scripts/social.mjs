import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import sharp from 'sharp';

const alternates = new Map();
for (const path of readdirSync('dist', { recursive: true })) {
  if (!path.endsWith('.html')) continue;
  const file = join('dist', path);
  const html = readFileSync(file, 'utf8');
  const json = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s);
  if (!json) continue;
  const page = JSON.parse(json[1]);
  const links = [...html.matchAll(/<link rel="alternate" hreflang="(en|es)" href="([^"]+)"/g)];
  if (links.length)
    alternates.set(
      page.url,
      links
        .map(
          ([, lang, url]) =>
            '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + url + '"/>',
        )
        .join(''),
    );

  const label = async (value, size, color) => {
    const safe = value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return sharp({
      text: {
        text: '<span foreground="' + color + '">' + safe + '</span>',
        font: 'sans bold ' + size,
        width: 1040,
        rgba: true,
        wrap: 'word-char',
      },
    })
      .resize({ width: 1040, height: 320, fit: 'inside', withoutEnlargement: true })
      .png()
      .toBuffer();
  };
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#111110' } })
    .composite([
      { input: await label(page.author.name || 'Portfolio', 30, '#f5d06b'), left: 80, top: 72 },
      {
        input: await label(
          page.headline ||
            (page.name === page.author.name
              ? page.description.split(' \u2014 ').at(-1)
              : page.name),
          64,
          '#ededeb',
        ),
        left: 80,
        top: 200,
      },
      { input: await label(new URL(page.url).hostname, 24, '#aaaaff'), left: 80, top: 540 },
    ])
    .png()
    .toFile(join(dirname(file), 'share.png'));
}

// Pair translated slugs using the same links as the HTML.
const sitemap = 'dist/sitemap-0.xml';
writeFileSync(
  sitemap,
  readFileSync(sitemap, 'utf8').replace(
    /<loc>(.*?)<\/loc>(?:<xhtml:link[^>]*\/>)*/g,
    (original, url) =>
      alternates.has(url) ? '<loc>' + url + '</loc>' + alternates.get(url) : original,
  ),
);
