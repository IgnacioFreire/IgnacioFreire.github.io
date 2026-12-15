// @ts-check
import { defineConfig, envField } from 'astro/config';
import { loadEnv } from 'vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Nothing personal is written in the code: identity and links come from environment
// variables (.env locally, repository variables in CI). See README → Configuration.
const { SITE_URL, PUBLIC_GOATCOUNTER_ENDPOINT } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
// Origin the analytics script reports to (allowed in the CSP only when analytics is on).
const analytics = PUBLIC_GOATCOUNTER_ENDPOINT ? ` ${new URL(PUBLIC_GOATCOUNTER_ENDPOINT).origin}` : '';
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
  // Content Security Policy as a <meta> tag: Astro hashes its own scripts and styles; only the
  // GoatCounter script and its endpoint are allowed from outside. Style attributes stay allowed
  // because Shiki code blocks and the entrance stagger (--i) use them.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        `img-src 'self' data:${analytics}`,
        `connect-src 'self'${analytics}`,
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: {
        resources: ["'self'", ...(analytics ? ['https://gc.zgo.at'] : [])],
      },
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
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
    sitemap({ filter: (url) => !/\/wip\/?$/.test(new URL(url).pathname), i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } }),
  ],
});
