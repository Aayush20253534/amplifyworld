import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import { serviceArea, socialPreview } from "@/lib/search";
import { getOfficialWhatsAppHref } from "@/components/whatsapp-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HomeSections } from "@/components/home/home-sections";

const title = "Digital Marketing Agency in Delhi NCR | AmplifyWorld";
const description = "AmplifyWorld is a Delhi NCR digital marketing agency for startups and businesses. Explore SEO, performance marketing, social media and web development.";
const url = absolutePublicUrl("/");
export const metadata: Metadata = {
  title: { absolute: title }, description,
  ...(url === "https://www.amplifyworld.in/" ? {
    verification: { other: { "msvalidate.01": "CEBCA949DDA5ADD8F70A04931EC05CE9" } }
  } : {}),
  ...(url ? { alternates: { canonical: url }, openGraph: socialPreview(title, description, url),
    twitter: { title, description } } : {})
};
const webGraph: Record<string, unknown> | null = url ? {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": url + "#organization",
      name: "AmplifyWorld", url, description, location: { "@type": "Place", name: "Delhi NCR, India" }, areaServed: serviceArea,
      sameAs: ["https://www.instagram.com/amplifyworld.official"],
      contactPoint: { "@type": "ContactPoint", contactType: "sales",
        url: getOfficialWhatsAppHref(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.split("?")[0] },
      logo: { "@type": "ImageObject", url: new URL("/design/brand/favicon.png", url).href, width: 144, height: 144 } },
    { "@type": "WebSite", "@id": url + "#website", name: "AmplifyWorld", url,
      publisher: { "@id": url + "#organization" }, inLanguage: "en" },
    { ...marketingWebPage("/", title, description), about: { "@id": url + "#organization" } }
  ]
} : null;
export default function Home() {
  return (
    <main className="home-page">
      <StructuredData data={webGraph} />
      <HomeHero />
      <HomeSections />
      <section className="content-shell home-section" aria-labelledby="choose-agency">
        <div className="home-section-header"><div><p className="eyebrow">Choose your growth partner</p><h2 id="choose-agency">How to choose the best digital marketing agency for your business</h2></div><p className="home-section-intro">Look for a team that can explain its work, show real projects and measure the results that matter to you.</p></div>
        <div className="audience-grid">
          <article className="audience-card"><h3>Digital strategy</h3><p>Ask how each channel fits your goals and budget. Choose a team that can explain what it will do and how you will review the work.</p><Link className="audience-action" href="/services">Digital marketing services →</Link></article>
          <article className="audience-card"><h3>Performance marketing company</h3><p>Check how the team tracks leads and sales. Ask who owns your ad account and how the budget is split between ads and fees.</p><Link className="audience-action" href="/services/paid-ads-lead-generation">Performance marketing services →</Link></article>
          <article className="audience-card"><h3>SEO company</h3><p>Ask for a site audit, a keyword plan and clear reports on search traffic. No SEO company can promise a number-one Google rank.</p><Link className="audience-action" href="/services/seo">SEO services →</Link></article>
          <article className="audience-card"><h3>Real work and clear scope</h3><p>Review published websites and creative work. Ask what the agency did and which results can be backed up by data.</p><Link className="audience-action" href="/work">Explore our work →</Link></article>
        </div>
      </section>
    </main>
  );
}
