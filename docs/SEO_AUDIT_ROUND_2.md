# Second crawler audit — 25 December 2026
Source: issues_overview_report_all(1).csv. 351 checks, 10 nonzero categories. No individual affected-URL export.

| Flag | Report count | Change |
|---|---:|---|
| Title >60 characters | 2 | Live crawl identified Delhi NCR (67) and Lucknow/Kanpur (61); shorten both metadata titles. |
| Title >561 px | 1 | Shorter title copy; exact crawler width must be retested. |
| Description >985 px | 1 | Shorten homepage description (154 chars before); exact flagged URL not provided. |
| Multiple H2 | 33 | Retain valid headings for distinct sections. |
| Images >100 kB | 2 | Live Earth optimized fallback 116881 bytes and 1920px globe texture 105788 bytes; lower Earth image quality to 30 and globe texture width to 1080. Original assets retained. Re-measure after build. |
| Missing alt text | 29 | Meaningful image descriptions for navigation thumbnails and Google Ads logo; empty alt for purely decorative images remains intentional. |
| Missing size attributes | 21 | FramedImage uses intrinsic sizes read from 19 original WebP headers, retaining absolute layout. Unknown assets retain safe fill fallback. |
| Missing image title | 30 | Add titles to relevant logos and navigation images, not decorative icons. |
| Difficult readability | 5 | Plain-language rewrites on Services, Branding, Work, Contact, app development and selected branding detail pages; exact flagged pages not available. |
| High external outlinks | 3 | About links direct visitors to internal portfolio studies; retain legitimate client evidence on Work/Clients. |

Do not treat multiple H2, empty alt on decorative images or missing image title as ranking defects. Do not remove valid external citations to artificially meet a crawler threshold. Verify production deployment, mobile layout, all image sizes, crawler pixel measurements, and exact page-specific readability with the same audit settings. No ranking claim is implied.
