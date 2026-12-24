# Technical SEO implementation — 25 December 2026

## Findings and implementation
- Vercel production deployment b5146d4 failed because JSX apostrophes in the branding overview and detail routes triggered react/no-unescaped-entities. The source now escapes the reported text without disabling lint or type checking.
- Production canonical origin is fixed to https://www.amplifyworld.in/; development and preview remain nonindexable, with the existing explicit indexing opt-out preserved.
- XML sitemap is generated from the public route registry and deduplicated. Only canonical pages are listed; no invented last-modified dates or priority hints.
- A human-readable HTML sitemap at /sitemap provides ordinary crawlable links to every public page. Footer links to it.
- robots.txt allows public pages and rendering resources. Admin HTML has noindex in its metadata and HTTP header; API routes remain excluded. Authentication is still essential for private data.
- Unknown branding slugs are explicitly rejected, matching the service and industry route strategy.
- Branding detail pages include Service structured data using the same organization ID and service area as the homepage.
- Existing case studies link directly to relevant service pages.
- Responsive image optimization cache lifetime increased to one day. Heavy 3D globe rendering remains deferred and is skipped on slow or data-saving connections. Scroll reveals no longer hide content before it enters the viewport.
- Regression tests check the public route directory with JavaScript disabled, one H1 per public route, metadata, image alt attributes, invalid dynamic paths and admin noindex.

## Production acceptance
Run existing pnpm build/typecheck/tests and browser suite; confirm Vercel reports READY for this commit. Verify anonymous HTTPS GET for homepage, /robots.txt and /sitemap.xml; ensure each listed route returns 200 with its own canonical URL and no noindex directive. Check apex and HTTP redirects, 404 responses, internal links/fragment targets, structured data and Search Console indexing. The production sitemap should be submitted in Search Console and Bing Webmaster Tools. Test representative homepage, service and work pages with PageSpeed Insights on mobile and desktop, using field data when available (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile). No performance scores, live crawl status or indexing results are claimed without actual measurement.

References: https://developers.google.com/search/docs/fundamentals/get-started ; https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
