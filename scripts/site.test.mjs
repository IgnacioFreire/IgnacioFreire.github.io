import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const read = (p) => readFileSync('dist/' + p, 'utf8');
test('utility pages and drafts', () => {
  for (const path of ['404.html', 'wip/index.html', 'es/wip/index.html']) {
    assert.match(read(path), /content="noindex"/);
    assert.match(read(path), /data-timer/);
  }
  for (const path of ['sitemap-0.xml', 'rss.xml', 'es/rss.xml'])
    assert.doesNotMatch(read(path), /\/(template|plantilla|wip)\//);
});
test('internal links', () => {
  for (const file of readdirSync('dist', { recursive: true }).filter((p) => p.endsWith('.html'))) {
    for (const [, url] of read(file).matchAll(/href="(\/[^"]*)"/g)) {
      const path = decodeURIComponent(new URL(url, 'https://example.org').pathname);
      assert.ok(
        existsSync('dist' + path + (path.endsWith('/') ? 'index.html' : '')),
        file + ' -> ' + path,
      );
    }
  }
});
if (process.argv.includes('--release'))
  test('production identity and content', () => {
    for (const file of ['index.html', 'es/index.html']) {
      const html = read(file);
      assert.ok(html.includes('rel="canonical" href="https://'));
      assert.ok(
        !/<title>(Your Name)?<\/title>|href="#"|\[(Company|Role|Rol|Project|what you do|tema|topic|qué haces)/i.test(
          html,
        ),
        'Replace placeholders in ' + file,
      );
    }
  });
