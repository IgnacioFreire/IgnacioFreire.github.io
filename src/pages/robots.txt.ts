import type { APIRoute } from 'astro';

// One rule for every agent and crawler (AgentReady AR-FIND-01 / AR-FIND-03).
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
