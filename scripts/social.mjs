import { writeFileSync } from 'node:fs';
import XMLBuilder from 'fast-xml-builder';
import { pages, translations, xml, xmlOptions, read, files } from './output.mjs';
import { join, dirname } from 'node:path';
import sharp from 'sharp';

const alternates = new Map();
for (const [path, nodes] of pages) {
  const file = join('dist', path);
  const json = nodes.find(
    ({ tag, attrs }) => tag === 'script' && attrs.type === 'application/ld+json',
  );
  if (!json) continue;
  const page = JSON.parse(json.text);
  alternates.set(page.url, translations(nodes));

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

// HTML only declares real translations, including articles with different slugs.
const builder = new XMLBuilder({ ...xmlOptions, suppressEmptyNode: true });
for (const path of files.filter((path) => /^sitemap-\d+\.xml$/.test(path))) {
  const sitemap = xml.parse(read(path));
  sitemap.urlset['@_xmlns:xhtml'] = 'http://www.w3.org/1999/xhtml';
  for (const entry of [sitemap.urlset.url].flat()) {
    const links = alternates.get(entry.loc);
    if (links?.length) entry['xhtml:link'] = links;
  }
  writeFileSync(join('dist', path), builder.build(sitemap));
}
