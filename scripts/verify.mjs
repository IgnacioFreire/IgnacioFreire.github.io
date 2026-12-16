import assert from 'node:assert/strict';

export const canonical = (nodes) => nodes.find((n) => n.attrs.rel === 'canonical')?.attrs.href;

export function checkLink(value, base, files, pages) {
  const url = new URL(value, base);
  if (url.origin !== base.origin) return;
  const path = decodeURIComponent(url.pathname.slice(1));
  const file = path.endsWith('/') || !path ? path + 'index.html' : path;
  const target = files.has(file) ? file : file + '/index.html';
  const context = base.pathname + ' -> ' + value;
  assert.ok(files.has(target), 'Missing internal target: ' + context);
  if (!url.hash || !pages.has(target)) return;
  const id = decodeURIComponent(url.hash.slice(1).split(':~:')[0]);
  if (!id || id.toLowerCase() === 'top') return;
  assert.ok(
    pages
      .get(target)
      .some(({ tag, attrs }) => attrs.id === id || (tag === 'a' && attrs.name === id)),
    'Missing fragment: ' + context,
  );
}

export function pendingContent(pages) {
  return ['index.html', 'es/index.html'].filter((file) => {
    const nodes = pages.get(file);
    const url = canonical(nodes);
    assert.ok(url && new URL(url).protocol === 'https:', 'Missing HTTPS canonical: ' + file);
    const title = nodes.find((n) => n.tag === 'title')?.text?.trim();
    return (
      !title ||
      title === 'Your Name' ||
      nodes.some(
        ({ attrs, text }) =>
          attrs.href === '#' ||
          /\[(Company|Role|Rol|Project|what you do|tema|topic|qué haces|what it is|qué es|what you build|qué construyes)/i.test(
            text,
          ),
      )
    );
  });
}
