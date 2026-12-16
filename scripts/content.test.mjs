import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { elements, translations } from './output.mjs';
import { yearsSince } from '../src/data/experience.ts';

test('experience changes on the calendar anniversary', () => {
  const start = new Date('2023-05-01');
  assert.equal(yearsSince(start, new Date('2026-04-30T23:59:59Z')), 2);
  assert.equal(yearsSince(start, new Date('2026-05-01')), 3);
});

test('isolated build: optional settings, drafts, translations and valid wip slug', () => {
  const parent = resolve('.astro');
  const cwd = mkdtempSync(join(parent, 'content-test-'));
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  for (const key of [
    'SITE_NAME',
    'SITE_URL',
    'GH_USERNAME',
    'CONTACT_EMAIL',
    'LINKEDIN_URL',
    'SUBSTACK_URL',
    'PUBLIC_GOATCOUNTER_ENDPOINT',
  ])
    delete env[key];
  const run = (...args) => execFileSync(process.execPath, args, { cwd, env, encoding: 'utf8' });
  const html = (path) => elements(readFileSync(join(cwd, 'dist', path, 'index.html'), 'utf8'));
  try {
    for (const file of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json'])
      cpSync(file, join(cwd, file), { recursive: true });
    cpSync('.env.example', join(cwd, '.env'));
    for (const [lang, slug, fields] of [
      ['en', 'wip', 'translationKey: demo\nreflectionId: geo'],
      ['es', 'ejemplo', 'translationKey: demo'],
      ['en', 'single', 'translationKey: single'],
      ['es', 'hidden', 'translationKey: single\ndraft: true'],
    ]) {
      writeFileSync(
        join(cwd, 'src/content/writing', lang, slug + '.md'),
        `---\ntitle: ${slug}\nsubtitle: Example\ndate: 2026-01-01\nlang: ${lang}\n${fields}\n---\n[Home](../../)\n`,
      );
    }
    run(resolve('node_modules/astro/bin/astro.mjs'), 'build');
    run(resolve('scripts/social.mjs'));
    const en = translations(html('reflections/wip'));
    assert.ok(en.some((link) => link['@_href'].endsWith('/es/reflexiones/ejemplo/')));
    assert.deepEqual(translations(html('reflections/single')), []);
    assert.ok(!existsSync(join(cwd, 'dist/es/reflexiones/hidden/index.html')));
    assert.ok(
      !html('').some(
        (n) =>
          n.attrs.href === 'https://substack.com/' ||
          n.attrs['data-mail'] ||
          n.attrs['data-goatcounter'],
      ),
    );
    assert.ok(!html('').some((n) => n.text?.startsWith('GEO,')));
    assert.ok(html('es').some((n) => n.text?.startsWith('GEO,')));
    run(resolve('scripts/site.test.mjs'));
  } finally {
    if (dirname(cwd) === parent) rmSync(cwd, { recursive: true, force: true });
  }
});
