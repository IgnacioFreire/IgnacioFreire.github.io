import { relative } from 'node:path';
import { parse } from 'parse5';
import { readFileSync, readdirSync } from 'node:fs';
import { XMLParser } from 'fast-xml-parser';

export const read = (path) => readFileSync('dist/' + path, 'utf8');
export const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative('dist', entry.parentPath + '/' + entry.name).replaceAll('\\', '/'));

export function elements(html) {
  const result = [];
  function visit(node) {
    if (node.tagName) {
      const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
      result.push({ tag: node.tagName, attrs, text: node.childNodes[0]?.value });
    }
    node.childNodes?.forEach(visit);
  }
  visit(parse(html));
  return result;
}

export const pages = new Map(
  files.filter((path) => path.endsWith('.html')).map((path) => [path, elements(read(path))]),
);
export const xmlOptions = { ignoreAttributes: false, parseTagValue: false };
export const xml = new XMLParser(xmlOptions);
export const translations = (nodes) =>
  nodes
    .filter(({ tag, attrs }) => tag === 'link' && attrs.rel === 'alternate' && attrs.hreflang)
    .map(({ attrs }) => ({
      '@_rel': 'alternate',
      '@_hreflang': attrs.hreflang,
      '@_href': attrs.href,
    }));
