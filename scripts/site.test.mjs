import test from 'node:test';
import assert from 'node:assert/strict';
import { appendFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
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
if (process.argv.includes('--release') || process.argv.includes('--gate')) {
  const pending = ['index.html', 'es/index.html'].filter((file) => {
    const html = read(file);
    assert.ok(html.includes('rel="canonical" href="https://'), 'Missing HTTPS canonical: ' + file);
    return /<title>(Your Name)?<\/title>|href="#"|\[(Company|Role|Rol|Project|what you do|tema|topic|qu\u00e9 haces|what it is|qu\u00e9 es|what you build|qu\u00e9 construyes)/i.test(html);
  });
  if (process.argv.includes('--gate')) {
    if (pending.length) console.log('::notice::Deployment skipped. Placeholder content in ' + pending.join(', '));
    appendFileSync(process.env.GITHUB_OUTPUT, 'ready=' + !pending.length + '\n');
  } else assert.deepEqual(pending, [], 'Replace placeholders before release');
}
