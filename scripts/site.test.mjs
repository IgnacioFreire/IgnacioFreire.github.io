import test from 'node:test';
import assert from 'node:assert/strict';
import sax from 'sax';
import sharp from 'sharp';
import { elements, files, pages, read, translations, xml } from './output.mjs';
import { canonical, checkLink, pendingContent } from './verify.mjs';

const origin = new URL(canonical(pages.get('index.html')));
const paths = new Set(files);
const published = new Map(
  [...pages]
    .filter(([, nodes]) => canonical(nodes))
    .map(([file, nodes]) => [canonical(nodes), file]),
);
const list = (value) => [value ?? []].flat();

test('utility pages and draft examples', () => {
  for (const path of ['404.html', 'wip/index.html', 'es/wip/index.html']) {
    assert.ok(
      pages.get(path).some((n) => 'data-timer' in n.attrs),
      path,
    );
  }
  for (const path of ['reflections/template/index.html', 'es/reflexiones/plantilla/index.html'])
    assert.ok(!paths.has(path), path);
});

test('internal links, fragments and resources', () => {
  for (const [file, nodes] of pages) {
    const base = new URL('/' + file.replace(/index\.html$/, ''), origin);
    for (const { attrs } of nodes)
      for (const key of ['href', 'src', 'poster'])
        if (key in attrs) checkLink(attrs[key], base, paths, pages);
  }
});

test('relative, absolute and fragment regressions', () => {
  const base = new URL('/reflections/demo/', origin);
  for (const link of ['../missing/', new URL('/missing/', origin).href, '/#absent', '/absent.png'])
    assert.throws(() => checkLink(link, base, paths, pages), /Missing/);
  checkLink('../../?query=1#content', base, paths, pages);
});

test('release skips placeholders but never accepts missing HTTPS', () => {
  const fixture = (protocol, title) =>
    new Map(
      ['index.html', 'es/index.html'].map((path) => [
        path,
        elements(`<title>${title}</title><link href="${protocol}://example.org/" rel="canonical">`),
      ]),
    );
  assert.equal(pendingContent(fixture('https', 'Your Name')).length, 2);
  assert.throws(() => pendingContent(fixture('http', 'Your Name')), /HTTPS/);
  assert.deepEqual(pendingContent(fixture('https', 'Example')), []);
});

test('canonical URLs, reciprocal translations and social images', async () => {
  for (const [file, nodes] of pages) {
    if (/^(404\.html$|(?:es\/)?wip\/)/.test(file)) {
      assert.ok(
        nodes.some((n) => n.attrs.name === 'robots' && n.attrs.content === 'noindex'),
        file,
      );
      assert.equal(canonical(nodes), undefined);
      continue;
    }
    const url = new URL('/' + file.replace(/index\.html$/, ''), origin).href;
    assert.equal(canonical(nodes), url);
    const image = nodes.find((n) => n.attrs.property === 'og:image')?.attrs.content;
    assert.equal(image, new URL('share.png', url).href);
    const { width, height, format } = await sharp(
      'dist/' + file.replace(/index\.html$/, 'share.png'),
    ).metadata();
    assert.deepEqual([width, height, format], [1200, 630, 'png']);
    const links = translations(nodes);
    if (links.length) {
      assert.deepEqual(links.map((l) => l['@_hreflang']).sort(), ['en', 'es']);
      for (const link of links) {
        const target = pages.get(published.get(link['@_href']));
        assert.equal(target?.find((n) => n.tag === 'html')?.attrs.lang, link['@_hreflang']);
        assert.ok(
          translations(target).some((l) => l['@_href'] === url),
          url,
        );
      }
    }
  }
});

function documentXml(file) {
  const source = read(file);
  sax.parser(true, { xmlns: true }).write(source).close();
  return xml.parse(source);
}

test('sitemaps match published pages and HTML translations', () => {
  const urls = [];
  for (const entry of list(documentXml('sitemap-index.xml').sitemapindex.sitemap)) {
    const url = new URL(entry.loc);
    assert.equal(url.origin, origin.origin);
    for (const item of list(documentXml(url.pathname.slice(1)).urlset.url)) {
      urls.push(item.loc);
      assert.ok(published.has(item.loc), item.loc);
      assert.deepEqual(list(item['xhtml:link']), translations(pages.get(published.get(item.loc))));
    }
  }
  assert.deepEqual(urls.sort(), [...published.keys()].sort());
});

test('RSS contains only published articles in the feed language', () => {
  for (const [lang, file] of [
    ['es', 'es/rss.xml'],
    ['en', 'rss.xml'],
  ]) {
    const { channel } = documentXml(file).rss;
    assert.equal(channel.language, lang);
    const expected = [...published]
      .filter(([, path]) => {
        const nodes = pages.get(path);
        return (
          nodes.some((n) => n.tag === 'html' && n.attrs.lang === lang) &&
          nodes.some((n) => n.attrs.property === 'og:type' && n.attrs.content === 'article')
        );
      })
      .map(([url]) => url);
    assert.deepEqual(
      list(channel.item)
        .map((item) => item.link)
        .sort(),
      expected.sort(),
    );
  }
});
