import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { portfolioProjects } from "@/components/portfolio/portfolio-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { breadcrumbs, serviceArea, socialPreview } from "@/lib/search";
import { serviceGuides } from "@/lib/service-guides";
import { absolutePublicUrl } from "@/lib/site";
import "../guides.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return serviceGuides.map(({ slug }) => ({ slug }));
}

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return serviceGuides.find(guide => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, seoTitle, slug, description } = await getGuide(props);
  const url = absolutePublicUrl("/services/" + slug);
  return { title: seoTitle ?? title, description, ...(url && { alternates: { canonical: url }, openGraph: socialPreview((seoTitle ?? title) + " | AmplifyWorld", description, url), twitter: { title: (seoTitle ?? title) + " | AmplifyWorld", description } }) };
}

export default async function ServicePage(props: Props) {
  const guide = await getGuide(props);
  const inquiriesOpen = process.env.NEXT_PUBLIC_INQUIRIES_ENABLED === "true" && Boolean(process.env.NEXT_PUBLIC_API_URL);
  const path = "/services/" + guide.slug;
  const url = absolutePublicUrl(path);
  const root = absolutePublicUrl("/");
  const trail = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: guide.name, path }];
  return <main className="content-shell guide-page">
    <StructuredData data={breadcrumbs(trail)} />
    <StructuredData data={url && root ? {
      "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
      url, name: guide.name, description: guide.description, serviceType: guide.name,
      provider: { "@id": root + "#organization" }, areaServed: serviceArea
    } : null} />
    <nav className="guide-trail" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/services">Services</Link>
      <span aria-hidden="true">/</span><span aria-current="page">{guide.name}</span>
    </nav>
    <header>
      <h1>{guide.title}</h1>
      <p className="guide-intro">{guide.introduction}</p>
    </header>
    <section aria-labelledby="deliverables">
      <h2 id="deliverables">What our {guide.name.toLowerCase()} work includes</h2>
      <div className="guide-grid">{guide.work.map(([heading, text]) => <article className="guide-card" key={heading}>
        <h3>{heading}</h3><p>{text}</p>
      </article>)}</div>
    </section>
    <section className="guide-example"><h2>{guide.example[0]}</h2><p>{guide.example[1]}</p></section>
    {guide.slug === "website-development" && <section aria-labelledby="published-work">
      <h2 id="published-work">Two websites from our published client work</h2>
      <div className="guide-grid">{portfolioProjects.filter(project => project.id === "style-club" || project.id === "casa-de-grande").map(project =>
        <article className="guide-card" key={project.id}>
          <h3>{project.title}</h3><p>{project.objective}</p>
          <a href={project.websiteUrl}>Visit {project.title}</a>
        </article>
      )}</div>
      <p><Link href="/clients#client-work">View the project details in our client showcase</Link></p>
    </section>}
    {guide.slug === "seo" && <section aria-labelledby="seo-evidence">
      <h2 id="seo-evidence">SEO work and what we measure</h2>
      <div className="guide-grid">
        <article className="guide-card"><h3>Rouché Café — local search</h3><p>Our published work includes the café website and local search support in Prayagraj. The objective was to help people find the café and plan a visit. Review the project rather than assuming a particular ranking or traffic increase.</p><Link href="/work#search">Explore our published search work</Link></article>
        <article className="guide-card"><h3>First audit and keyword map</h3><p>Find crawl errors, missing service pages and search topics that overlap. Agree which pages should target each query. Set a starting point using Search Console and fix the issues that affect discovery.</p></article>
        <article className="guide-card"><h3>Ongoing search reporting</h3><p>Track non-brand clicks, impressions, relevant queries and landing pages. Check which enquiries turn into qualified leads. Use the data to decide the next content and technical priorities.</p></article>
        <article className="guide-card"><h3>SEO fees and account ownership</h3><p>Ask for a scope that states what work is included, who approves the content and what gets reported. Keep ownership of your site and Search Console. Costs depend on your site and the work needed.</p><Link href="/pricing">Explore SEO pricing factors</Link></article>
      </div>
    </section>}
    {guide.slug === "paid-ads-lead-generation" && <section aria-labelledby="paid-plan">
      <h2 id="paid-plan">How we plan and evaluate paid campaigns</h2>
      <div className="guide-grid">
        <article className="guide-card"><h3>Google Ads and Meta Ads</h3><p>Use search ads when buyers are already looking for a product or service. Use social ads to show an offer to a new audience. Agree the campaign goal and how a sale or lead will be tracked before launch.</p></article>
        <article className="guide-card"><h3>Creative and landing pages</h3><p>Test a few distinct messages, link each to a useful page and check the experience on a phone. Our published creative work illustrates the visual formats we can discuss for a campaign; it is not a claim of paid campaign results.</p><Link href="/work#performance-content">View published creative work</Link></article>
        <article className="guide-card"><h3>Cost per lead and return on ad spend</h3><p>Compare the cost of good leads, orders and sales with the campaign goal. For online stores, check profit after product, delivery and advertising costs. Revenue attributed to ads is not the same as profit.</p></article>
        <article className="guide-card"><h3>Transparent budgets</h3><p>Agree media spend, agency fees, creative work and reporting in writing. Retain ownership of your ad accounts. Scale a campaign only when the data and business capacity support it.</p><Link href="/pricing">Explore campaign pricing factors</Link></article>
      </div>
      <p><Link href="/work#performance">See our performance marketing portfolio and the current availability of published results.</Link></p>
    </section>}
    {(guide.slug === "seo" || guide.slug === "paid-ads-lead-generation") && <section aria-labelledby="initial-markets">
      <h2 id="initial-markets">Our initial service markets in India</h2>
      <p>Our established project experience is in Prayagraj. We are expanding to Delhi, Noida, Gurugram, Lucknow and Kanpur. Contact us to confirm scope and availability for your business.</p>
      <div className="guide-actions"><Link href="/locations/delhi-ncr">Delhi NCR</Link><Link href="/locations/uttar-pradesh">Lucknow and Kanpur</Link><Link href="/prayagraj">Prayagraj</Link><Link href="/contact#consultation">Discuss your project</Link></div>
    </section>}
    <section aria-labelledby="questions"><h2 id="questions">Questions about {guide.name.toLowerCase()}</h2>
      {guide.faqs.map(([question, answer]) => <details className="guide-question" key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
    </section>
    <section><h2>Discuss your {guide.name.toLowerCase()} project</h2>
      <p>Share your business location, current setup and the customer action you want to improve.</p>
      <div className="guide-actions"><WhatsAppCta label="Talk to Amplify World" intent="consultation" /><Link href={inquiriesOpen ? "/contact#consultation" : "/contact"}>{inquiriesOpen ? "Consultation enquiry" : "Contact options"}</Link></div>
    </section>
    <section><h2>Services that complement {guide.name.toLowerCase()}</h2><div className="guide-grid">{serviceGuides.filter(item=>item.slug!==guide.slug).map(item=><article className="guide-card" key={item.slug}><h3><Link href={"/services/"+item.slug}>{item.name}</Link></h3><p>{item.description}</p></article>)}</div><p><Link href="/industries/startups">Startups</Link> · <Link href="/industries/ecommerce">Ecommerce brands</Link> · <Link href="/industries/b2b">B2B businesses</Link> · <Link href="/pricing">Pricing and packages</Link></p><p><Link href="/prayagraj">Digital marketing for Prayagraj businesses</Link> · <Link href="/locations/delhi-ncr">Digital marketing for Delhi NCR</Link> · <Link href="/locations/uttar-pradesh">Digital marketing for Lucknow and Kanpur</Link></p></section>
  </main>;
}
