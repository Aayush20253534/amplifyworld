import { entityGraph } from "@/lib/entity-graph";
import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { absolutePublicUrl } from "@/lib/site";
import { socialPreview } from "@/lib/search";
import { HomeHero } from "@/components/home/home-hero";
import { HomeSections } from "@/components/home/home-sections";

const title = "Digital Marketing Agency in India | AmplifyWorld";
const description = "Digital marketing agency in India for startups and businesses. Explore SEO, performance marketing, branding and web development.";
const url = absolutePublicUrl("/");
export const metadata: Metadata = {
  title: { absolute: title }, description,
  ...(url === "https://www.amplifyworld.in/" ? {
    verification: { other: { "msvalidate.01": "CEBCA949DDA5ADD8F70A04931EC05CE9" } }
  } : {}),
  ...(url ? { alternates: { canonical: url }, openGraph: socialPreview(title, description, url),
    twitter: { title, description } } : {})
};
export default function Home() {
  return (
    <main className="home-page">
      <StructuredData data={entityGraph("/",title,description)} />
      <HomeHero />
      <HomeSections />
      <section className="content-shell home-section" aria-labelledby="choose-agency">
        <div className="home-section-header"><div><p className="eyebrow">Choose your growth partner</p><h2 id="choose-agency">How to choose the best digital marketing agency in India</h2></div><p className="home-section-intro">Look for a team that can explain its work, show real projects and measure the results that matter to you.</p></div>
        <div className="audience-grid">
          <article className="audience-card"><h3>Digital strategy</h3><p>Ask how each channel fits your goals and budget. Choose a team that can explain what it will do and how you will review the work.</p><Link className="audience-action" href="/services">Digital marketing services →</Link></article>
          <article className="audience-card"><h3>Performance marketing company</h3><p>Check how the team tracks leads and sales. Ask who owns your ad account and how the budget is split between ads and fees.</p><Link className="audience-action" href="/services/paid-ads-lead-generation">Performance marketing services →</Link></article>
          <article className="audience-card"><h3>SEO company</h3><p>Ask for a site audit, a keyword plan and clear reports on search traffic. No SEO company can promise a number-one Google rank.</p><Link className="audience-action" href="/services/seo">SEO services →</Link></article>
          <article className="audience-card"><h3>Real work and clear scope</h3><p>Review our published client projects, including Style Club’s storefront and Rouché Café’s local search work. Ask for the scope, deliverables and evidence that matter to your business.</p><Link className="audience-action" href="/work">Explore our work →</Link></article>
        </div>
      </section>
      <section className="content-shell home-section" aria-labelledby="growth-plan">
        <div className="home-section-header"><div><p className="eyebrow">From strategy to delivery</p><h2 id="growth-plan">A practical growth plan for Indian businesses</h2></div><p className="home-section-intro">Choose a focused service or connect marketing, creative and technology in one plan.</p></div>
        <div className="audience-grid">
          <article className="audience-card"><h3>Start with an audit</h3><p>Review your offer, existing site, search traffic and sales process. Agree which problems to fix before you spend more.</p><Link className="audience-action" href="/services/seo">Explore SEO audits →</Link></article>
          <article className="audience-card"><h3>Test demand</h3><p>Use clear landing pages and focused ads. Track real enquiries and sales rather than treating every click as a lead.</p><Link className="audience-action" href="/services/paid-ads-lead-generation">Explore paid ads →</Link></article>
          <article className="audience-card"><h3>Build a better experience</h3><p>Make the website easy to use on a phone. Give customers a clear path to buy, book or request a quote.</p><Link className="audience-action" href="/services/website-development">Explore web development →</Link></article>
          <article className="audience-card"><h3>Agree the scope</h3><p>Set a budget, define the work and decide how to report progress. We currently focus on Delhi, Noida, Gurugram, Lucknow, Kanpur and Prayagraj.</p><Link className="audience-action" href="/pricing">Explore pricing and scope →</Link></article>
        </div>
      </section>
      <section className="content-shell home-section" aria-labelledby="buyer-resources"><div className="home-section-header"><div><p className="eyebrow">Explore before you decide</p><h2 id="buyer-resources">Answers and real project examples</h2></div></div><div className="audience-grid"><article className="audience-card"><h3>Agency buyer FAQs</h3><p>Get clear answers about our services, locations, proposals and consultation process.</p><Link className="audience-action" href="/faq">Read common questions →</Link></article><article className="audience-card"><h3>Style Club storefront</h3><p>See the scope and design decisions behind a published fashion website.</p><Link className="audience-action" href="/work/style-club">Read the website case study →</Link></article><article className="audience-card"><h3>Rouché Café local SEO</h3><p>Explore our published café website and local search work in Prayagraj.</p><Link className="audience-action" href="/work/rouche-cafe">Read the local SEO case study →</Link></article></div></section>
    </main>
  );
}
