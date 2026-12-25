# SEO audit remediation
Source: issues_overview_report_all.csv. 351 checks; 16 categories with nonzero URL counts. The overview does not identify affected URLs.

| Category | Affected URLs | Treatment |
|---|---:|---|
| URL parameters | 1 | Use clean consultation fragments in internal links; preserve legacy campaign support. |
| Meta description over 155 chars | 7 | Rewrite summaries and all ten branding detail descriptions. |
| Meta description over 985 pixels | 8 | Shorter natural copy; measure in a new crawl. |
| Non-sequential H1 | 32 | Remove H2s from global navigation and footer labels. |
| Duplicate H2 | 32 | Remove repeated global heading labels; contextualize service, branding and audience headings. |
| Multiple H2 | 32 | Valid semantic sections retained. |
| Images over 100 kB | 2 | Lower responsive photographic image quality; exact flagged assets unknown. Verify served sizes. |
| Missing alt text | 37 | Add descriptive alt text to logos and informative project imagery; decorative alt="" remains intentionally empty. |
| Missing size attributes | 19 | Preserve Next fill and ratio-based containers, not fabricated intrinsic dimensions; verify CLS. |
| Missing image title | 47 | Titles added to substantive imagery; not required for SEO or decorative images. |
| Canonicalised | 1 | Remove internal parameterized consultation URLs; retain correct canonical consolidation. |
| Missing X-Frame-Options | 33 | DENY on app responses. |
| Missing CSP | 59 | Enforced policy; inline scripts and styles remain allowed for static hydration. |
| Low content | 1 | Useful sitemap guidance and unique branding service content. Exact flagged page unknown. |
| Difficult readability | 15 | Simplified selected page descriptions and added plain-language service guidance. Exact pages unknown. |
| Internal outlinks with no anchor text | 33 | Real text in shared logo and icon-only service links. |
| High external outlinks | 3 | Consolidate repeated website links on Work; retain legitimate client evidence. |

After successful build run browser regression, recrawl with the same configuration, check CSP console violations including opted-in analytics and admin login, and inspect per-URL exports for residual flags. Do not force one H2 per page or stuff decorative alt text to satisfy a crawler.
