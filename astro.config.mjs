// @ts-check
import { defineConfig } from 'astro/config';

// Static build that reproduces the original hand-written files:
// - build.format 'file' outputs index.html, privacy.html, terms.html at the root
//   (Vercel's cleanUrls then serves /privacy and /terms without .html).
// - inlineStylesheets 'always' keeps CSS inline in <head>, as it was before.
// - compressHTML false and cssMinify false keep the output markup and CSS as written.
export default defineConfig({
  // Production origin: used for canonical URLs, og:url and the sitemap.
  site: 'https://www.golocal.org',
  output: 'static',
  compressHTML: false,
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  devToolbar: { enabled: false },
  vite: {
    build: { cssMinify: false },
  },
});
