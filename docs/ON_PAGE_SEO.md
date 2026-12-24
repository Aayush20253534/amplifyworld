# On-page SEO implementation — December 2026
Source: AmplifyWorld_SEO_Keyword_Topics_OnPage_Plan.xlsx (179 keywords, 58 proposed page briefs; 115 phrases with supplied search-volume data). Intent-led implementation, not a guarantee of rankings or a live crawl.

| Primary intent / query | Canonical page |
| --- | --- |
| digital marketing agency | / |
| digital marketing services | /services |
| performance marketing agency; Google Ads / Meta Ads / PPC | /services/paid-ads-lead-generation |
| SEO services provider; technical and on-page SEO | /services/seo |
| local SEO agency | /services/seo-local-search |
| social media marketing agency; management services | /services/social-media-video |
| website development company | /services/website-development |
| mobile app development company | /services/app-development |
| CRM, AI and automation | /services/crm-ai-automation |
| agency portfolio; digital marketing case studies | /work (case studies section) |
| client roster | /clients |
| digital marketing consultation | /contact |
| pricing and packages | /pricing |
| startups, ecommerce, B2B, small and growing businesses | /industries/startups, /industries/ecommerce, /industries/b2b, /industries/businesses |
| Delhi NCR, Delhi, Noida, Greater Noida, Gurgaon | /locations/delhi-ncr (city-specific sections) |
| digital marketing agency Prayagraj / Allahabad | /prayagraj |
| branding services | /branding and 10 detail pages |

Existing canonical URLs are retained when they cover the same intent. Proposed overlapping URLs redirect where appropriate. Work and Clients are eligible for production indexing via the existing origin gate. Preview and admin remain noindex. Blog remains removed per prior direction. No fabricated offices, rankings, testimonials, package rates or results. Conditional specialist service, pricing and individual city pages should be published only after validating distinct scope, search intent and evidence. No keyword-density target, hidden SEO text or meta-keywords list.

## Verification
Run pnpm --filter @amplifyworld/web typecheck, test, build and test:browser. On production inspect robots.txt, sitemap.xml, canonical tags, rendered headings, JSON-LD, broken internal links, mobile layout and Core Web Vitals. Review Search Console indexing and queries after deployment. These runtime and ranking checks are not established by source edits alone.
