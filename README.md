# golocal.org

Marketing site for GoLocal. Built with [Astro](https://astro.build) as plain static HTML and deployed by Vercel on every push to `main`.

## Run it locally

Needs Node 24 (see `engines` in `package.json`).

```sh
npm install      # once
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build into dist/ (index.html, privacy.html, terms.html + public/ files)
npm run preview  # serve the built dist/ locally
```

`npm run dev` does not run the demo form's `/api/contact` function; that only runs on Vercel (preview and production).

## Where things live

| What | Where |
| --- | --- |
| Page `<head>` (title, description, icons, fonts), page shell | `src/layouts/BaseLayout.astro` |
| Header (homepage and legal-page variants, mobile menu script) | `src/components/SiteHeader.astro` |
| Footer (homepage and legal-page variants) | `src/components/SiteFooter.astro` |
| Demo request modal and its script (posts to `/api/contact`) | `src/components/DemoModal.astro` |
| Pages | `src/pages/index.astro`, `src/pages/privacy.astro`, `src/pages/terms.astro` |
| CSS shared by every page (brand tokens, reset) | `src/styles/shared.css` |
| CSS for the header, footer and modal | `src/styles/header-*.css`, `src/styles/footer-*.css`, `src/styles/demo-modal.css` |
| CSS for the legal pages | `src/styles/legal.css` |
| Homepage CSS | inline in `src/pages/index.astro` |
| Images, icons, `robots.txt`, `sitemap.xml`, `email/` logo | `public/` (served at the same paths) |
| Demo form handler (Vercel function, emails via Resend, needs `RESEND_API_KEY`) | `api/contact.js` |
| Redirects and clean URLs | `vercel.json` |

A page picks its header and footer with `variant="home"` or `variant="legal"` on `BaseLayout`, and adds the demo modal with `demoModal`. The layout puts each piece's CSS inline in `<head>`, and only the pieces that page uses. The header, footer and modal CSS files belong to their components: edit them together.

`package.json` deliberately has no `"type": "module"`: `api/contact.js` is CommonJS and would break under it.
