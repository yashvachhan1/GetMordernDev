# GetModernDev website (Next.js)

The GetModernDev marketing site: 17 pages and 10 Insights articles, built with the Next.js App Router.
Every page is statically generated, so it can be served from any host.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

If Windows blocks Next.js's native compiler ("An Application Control policy has blocked this file"),
use the WebAssembly versions of the same commands: `npm run dev:wasm`, `npm run build:wasm`, `npm run start:wasm`.

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` to the real domain, for example `https://getmoderndev.com`.
  It is used for canonical URLs, the sitemap, robots.txt, Open Graph and structured data.
  The default is set in `src/lib/site.ts`.
- Fill in `CONTACT` in `src/lib/site.ts`: company phone, AI demo line, email and the Delaware street address.
  The footer, the "Call our AI" buttons, `/llms.txt` and the Organization schema read them from there.
  Until the demo line is set, "Call our AI" opens `/ai-demos/`.
- Replace the design's placeholders that still appear on the pages: `[Demo Phone Number]`, `[Email]`,
  `[starting price]`, `[Author name, role]`, `[every six months]`, the Sources links in each article (`#` now) and the demo links.
- Keep Success Stories out of the menu until two real, client-approved stories are on the page
  (content plan rule). It is in the header's Work menu and the footer now.
- The contact form, newsletter boxes and Insights email box only show a success message.
  Connect them to an email or CRM service before launch.

## Where things are

| Path | What it is |
| --- | --- |
| `src/app/**/page.tsx` | Routes. Each sets its metadata and structured data, then renders the page content. |
| `src/app/insights/[slug]/page.tsx` | All Insights articles (statically generated from `src/lib/posts.ts`). To add one: put its entry in `posts.ts`, its markup in `src/content/insights/<slug>.tsx`, its CSS in `src/styles/pages/<slug>.css`, and add it to `CONTENT` here. The Insights cards, sitemap and `/llms.txt` pick it up from `posts.ts`. |
| `src/lib/pages.ts`, `src/lib/posts.ts` | URLs, title tags, meta descriptions, breadcrumbs and schema types for every page and article. Each article's card text, reading time and "Last updated" date (`updated`) are in `posts.ts`. |
| `src/lib/seo.tsx` | Metadata helpers and JSON-LD (Organization, ProfessionalService, Service, FAQPage, BreadcrumbList, CollectionPage, Blog, BlogPosting, HowTo, ContactPage, AboutPage). |
| `src/lib/faq-extract.ts` | Builds FAQPage data from each page's "Quick answers" markup (and HowTo steps from a step-by-step article's numbered lists), so the schema always matches the page. |
| `src/app/not-found.tsx` | The 404 page for any address the site does not have (markup in `src/content/not-found.tsx`, styles in `src/styles/pages/not-found.css`). Next.js sends it with a 404 status and `noindex`. |
| `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/` | `/sitemap.xml`, `/robots.txt` (search and AI crawlers allowed by name) and `/llms.txt`. |
| `next.config.ts` | `trailingSlash: true` (URLs end in `/`, as in the content plan) and permanent redirects from the first build's addresses. |
| `src/content/` | Page markup, converted from the design. |
| `src/components/site/` | Shared header and footer, `PageStyles` (inlines a page's own CSS), `SmoothScroll` (eased mouse-wheel scrolling with Lenis; touch scrolling stays native, and it is off for visitors who ask for reduced motion) and `SiteLoader` (the logo loader on a full page load, at least `MIN_MS`; styles in `src/styles/loader.css`, images in `public/assets/loader/`). |
| `src/styles/pages/` | Each page's own CSS. `src/app/globals.css` holds the fonts and the styles all pages share. |
| `src/effects/` | Each page's interactions (scroll reveals, sliders, FAQ accordion, demo animations). |
| `public/assets`, `public/fonts` | Images and self-hosted Inter and Outfit fonts. |

## Regenerating from a new design export

`src/content`, `src/effects`, `src/styles/pages`, `src/components/site/SiteHeader.tsx` and `SiteFooter.tsx`
are generated from the Claude Design export by `../_build/convert.mjs`.
Hand edits there are lost if you regenerate, so after the first launch treat them as normal source files
and edit them directly.

Already hand-edited since the conversion: `SiteHeader.tsx` and `SiteFooter.tsx` (menu and footer from the content plan),
every internal link in `src/content` (moved to the content plan's URLs, with trailing slashes), and the breadcrumbs
on the three AI pages. Regenerating would undo these, and `gen-routes.mjs` would recreate the old route folders.

```bash
# from the GetMordernDev folder, after unzipping new exports into _extracted/
python -I _build/build.py _extracted site
cd getmoderndev-next && node ../_build/convert.mjs ../site . && node ../_build/gen-routes.mjs
```
