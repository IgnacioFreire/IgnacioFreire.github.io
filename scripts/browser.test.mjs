import { chromium } from 'playwright';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { files } from './output.mjs';
import { routes, ui } from '../src/i18n.ts';

const origin = 'https://portfolio.test';
let browser;
before(async () => {
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
});

for (const width of [360, 1280])
  for (const lang of ['en', 'es']) {
    test(lang + ' at ' + width + 'px: keyboard, theme, notices and return paths', async (t) => {
      const page = await browser.newPage({
        viewport: { width, height: 800 },
        reducedMotion: 'reduce',
      });
      t.after(() => page.close());
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      // Serve only the build, including the shared 404, without sending analytics.
      await page.route('**/*', (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== origin) return route.abort();
        const file = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
        return files.includes(file)
          ? route.fulfill({ path: 'dist/' + file })
          : route.fulfill({ status: 404, path: 'dist/404.html' });
      });
      await page.clock.install();
      const home = origin + routes.home[lang];
      const toggle = page.locator('[data-theme-toggle]');
      const check = async (theme) => {
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
        assert.equal(
          await toggle.getAttribute('aria-label'),
          theme === 'dark' ? ui[lang].themeToLight : ui[lang].themeToDark,
        );
        assert.equal(await page.locator('.skip').innerText(), ui[lang].skip);
        assert.equal(await page.locator('.controls').getAttribute('aria-label'), ui[lang].settings);
        assert.equal(
          await page.locator('link[type="application/rss+xml"]').getAttribute('href'),
          routes.rss[lang],
        );
        assert.ok(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          page.url(),
        );
        assert.equal(
          await page
            .locator('.in')
            .first()
            .evaluate((el) => getComputedStyle(el).animationName),
          'none',
        );
      };
      await page.goto(home);
      await page.keyboard.press('Tab');
      assert.ok(await page.locator('.skip:focus-visible').count());
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash, '#content');
      for (const theme of ['dark', 'light']) {
        if (theme === 'light') {
          await toggle.focus();
          await page.keyboard.press('Enter');
          await page.reload();
        }
        await check(theme);
        assert.equal(await page.locator('.row:has(.when svg) span.lk').count(), 0);
        for (const path of [routes.wip[lang], routes.home[lang] + 'missing/child/']) {
          const url = origin + path;
          const response = await page.goto(url);
          assert.equal(response.status(), path === routes.wip[lang] ? 200 : 404);
          await check(theme);
          const panel = page.locator('[data-locale="' + lang + '"]');
          const cancel = panel.locator('button');
          await cancel.focus();
          await page.keyboard.press('Enter');
          await page.clock.runFor(11000);
          assert.equal(page.url(), url);
          assert.equal(await panel.locator('[data-timer]').innerText(), ui[lang].stopped);
          assert.ok(await panel.locator('a:focus').count());
          await page.keyboard.press('Enter');
          await page.waitForURL(home);
          await page.goto(url);
          await page.clock.runFor(9000);
          assert.equal(page.url(), url);
          await page.clock.runFor(1000);
          await page.waitForURL(home);
        }
      }
      assert.deepEqual(errors, []);
    });
  }
