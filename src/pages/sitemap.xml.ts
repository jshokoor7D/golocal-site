// Generates /sitemap.xml at build time from the pages in src/pages, so new pages are
// listed automatically. URLs use the production origin (site in astro.config.mjs) and
// clean paths ("/privacy", not "/privacy.html").
import type { APIRoute } from 'astro';

const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));

export const GET: APIRoute = ({ site }) => {
  const paths = pageFiles
    // skip dynamic routes ([slug].astro) and private files (_draft.astro)
    .filter((f) => !f.includes('[') && !f.split('/').some((seg) => seg.startsWith('_')))
    .map((f) => f.replace(/^\./, '').replace(/\.astro$/, '').replace(/\/index$/, '/'))
    .map((p) => p || '/')
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
