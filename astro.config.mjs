// @ts-check
import { defineConfig, envField } from 'astro/config';
import { loadEnv } from 'vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Nothing personal is written in the code: identity and links come from environment
// variables (.env locally, repository variables in CI). See README → Configuration.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const optional = envField.string({ context: 'server', access: 'public', optional: true });

export default defineConfig({
  site: SITE_URL || 'http://localhost:4321',
  env: {
    schema: {
      SITE_NAME: optional,
      GH_USERNAME: optional,
      LINKEDIN_URL: envField.string({ context: 'server', access: 'public', optional: true, url: true }),
      SUBSTACK_URL: envField.string({ context: 'server', access: 'public', optional: true, url: true }),
      CONTACT_EMAIL: optional,
    },
  },
  compressHTML: true,
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  integrations: [
    mdx(),
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } }),
  ],
});
