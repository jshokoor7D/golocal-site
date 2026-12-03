# golocal.org

Marketing site for GoLocal. Built with [Astro](https://astro.build) as plain static HTML and deployed by Vercel on every push to `main`.

## Run it locally

Needs Node 24 (see `engines` in `package.json`).

```sh
npm install      # once
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build into dist/ (index.html, privacy.html, terms.html, sitemap.xml + public/ files)
npm run preview  # serve the built dist/ locally
```

`npm run dev` does not run the demo form's `/api/contact` function; that only runs on Vercel (preview and production).

## Where things live

| What | Where |
| --- | --- |
| Page `<head>` (title, description, canonical, Open Graph and Twitter tags, icons, fonts), page shell | `src/layouts/BaseLayout.astro` |
| Header, the same on every page (Product menu, section links, Get in touch, mobile menu and their script) | `src/components/SiteHeader.astro` + `src/styles/header.css` |
| Product pages and their sections (used by the Product menu, the footer, the homepage platform cards and the section anchors) | `src/data/product-nav.ts` |
| Footer, the same on every page | `src/components/SiteFooter.astro` + `src/styles/footer.css` |
| Demo request modal and its script (on every page, posts to `/api/contact`) | `src/components/DemoModal.astro` + `src/styles/demo-modal.css` |
| Pages | `src/pages/index.astro`, `board-workspace.astro`, `administration.astro`, `appointments.astro`, `about.astro`, `support.astro`, `faq.astro`, `privacy.astro`, `terms.astro` |
| Every FAQ on the site, written once (each page shows its group; `/faq` shows all of them as tabs) | `src/data/faq.ts` |
| About, Support and FAQ page shell and CSS | `src/components/page/PageLayout.astro` + `src/styles/pages.css` |
| Product page building blocks (hero, What's included, Why it matters, section rail, feature sections, How it works, FAQ, closing call to action) | `src/components/product/` + `src/styles/product.css` |
| Product page mocks | `src/components/mocks/` + `src/styles/mocks.css`; homepage mocks reused on product pages are in `src/components/home/` |
| Homepage "The platform" section (three cards linking to the product pages) | `src/components/home/PlatformSection.astro`; card base `.inc-*` in `src/styles/marketing.css`, `.plat-*` in `src/pages/index.astro` |
| Board workspace How it works copy (six tabs, Member and Liaison) | `src/data/workspace-tabs.ts` |
| Stroke icons for the menu, product pages and mocks | `src/data/icons.ts` + `src/components/Icon.astro` |
| Brand tokens (colors, shadows, widths), reset, base type, `.wrap` | `src/styles/shared.css` |
| Legal document body (narrower reading column) | `src/styles/legal.css` |
| CSS shared by the homepage and product pages (hero, buttons, section heads, FAQ, the reused homepage mocks) | `src/styles/marketing.css` |
| Homepage-only CSS | inline in `src/pages/index.astro` |
| Amber | only in hero mocks (the homepage hero, the New task icon in the workspace mock) and the logo |
| `/sitemap.xml` (generated from `src/pages` at build) | `src/pages/sitemap.xml.ts` |
| Images, icons, `og-image.png`, `robots.txt`, `email/` logo | `public/` (served at the same paths) |
| Demo form handler (Vercel function, emails via Resend, needs `RESEND_API_KEY`) | `api/contact.js` |
| Redirects and clean URLs | `vercel.json` |

Every page uses `BaseLayout` with a `title` and `description` (and optionally `image` for a page-specific share image). The layout adds the header, footer and demo modal, and puts their CSS inline in `<head>`. Page-specific CSS goes in the page's `<style is:inline slot="head">`. Section links in the header (and "Get in touch" in the footer) are `#how` on the homepage and `/#how` on other pages.

A new page in `src/pages/` is added to `/sitemap.xml` automatically.

## Share image

`public/og-image.png` (1200x630) is the default link preview for every page. Its source is `scripts/og-image.html`. After editing it, regenerate from the repo root:

```sh
npx -y playwright@1 install chromium   # once
npx -y playwright@1 screenshot --viewport-size "1200, 630" --wait-for-timeout 2000 "file://$PWD/scripts/og-image.html" public/og-image.png
```

On Windows (Git Bash), use `"file:///$(pwd -W)/scripts/og-image.html"` as the URL. Playwright runs through `npx`; it is not a project dependency.

On Vercel preview deployments `og:image` points at the preview's own URL; everywhere else it points at https://www.golocal.org. Previews are behind Vercel Authentication, so check how a shared link looks on production (for example with LinkedIn's Post Inspector).

`package.json` deliberately has no `"type": "module"`: `api/contact.js` is CommonJS and would break under it.
