import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import { breadcrumbs, socialPreview } from "@/lib/search";
import { serviceGuides } from "@/lib/service-guides";
import "../services/guides.css";

const title = "Digital Marketing Agency in Prayagraj";
const description = "AmplifyWorld helps Prayagraj (Allahabad) businesses attract enquiries through SEO, social media, advertising, websites and CRM. Compare services and discuss your project.";
const url = absolutePublicUrl("/prayagraj");
const inquiriesOpen = process.env.NEXT_PUBLIC_INQUIRIES_ENABLED === "true" && Boolean(process.env.NEXT_PUBLIC_API_URL);
export const metadata: Metadata = {
  title, description, ...(url && { alternates: { canonical: url }, openGraph: socialPreview(title, description, url) })
};

const industries = [
  ["Restaurants and cafés", "A diner checking a venue on a phone should be able to read the menu, see current opening times and reserve a table. For a birthday or group booking, show capacity and a separate enquiry route. Track confirmed bookings with the front desk."],
  ["Hotels and event venues", "A room enquiry, a banquet viewing and a restaurant reservation reach different teams. Create a distinct route for each and record the stay date or event date when the guest contacts you."],
  ["Retail stores", "A reel showing new stock should identify the outlet, the size range and where to check availability. Use store-specific links for promotions and record how many enquiries lead to a visit or order."],
  ["Clinics", "Publish the verified services, appointment channel and opening schedule. Separate questions about availability from confirmed appointments and keep patient details out of marketing analytics."],
  ["Real estate businesses", "Pair a project page with its actual location, approved details and a site-visit contact. Measure qualified buyers and attended visits separately from brochure downloads."]
];

export default function PrayagrajPage() {
  return <main className="content-shell guide-page">
    <StructuredData data={marketingWebPage("/prayagraj", title, description)} />
    <StructuredData data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Prayagraj", path: "/prayagraj" }])} />
    <nav aria-label="Breadcrumb" className="guide-trail"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Prayagraj</span></nav>
    <header>
      <h1>Digital Marketing Agency in <span className="gradient-text">Prayagraj</span></h1>
      <p className="guide-intro">AmplifyWorld works with businesses in Prayagraj, also known as Allahabad, on local search, advertising, social media, websites and enquiry management. We start with the action you want to generate: a table booking, shop visit, appointment or sales enquiry.</p>
      <div className="guide-actions"><WhatsAppCta label="Talk to Amplify World" intent="consultation" /><Link href={inquiriesOpen ? "/contact?intent=consultation#inquiry" : "/contact"}>{inquiriesOpen ? "Discuss a consultation" : "Contact options"}</Link></div>
    </header>
    <section><h2>Choose a service for your business</h2>
      <div className="guide-grid">{serviceGuides.map(guide => <article key={guide.slug} className="guide-card">
        <h3><Link href={"/services/" + guide.slug}>{guide.name}</Link></h3><p>{guide.description}</p>
      </article>)}</div>
    </section>
    <section><h2>What changes by industry</h2>
      <div className="guide-grid">{industries.map(([name, text]) => <article key={name} className="guide-card"><h3>{name}</h3><p>{text}</p></article>)}</div>
    </section>
    <p>See how a fashion store and a hotel handle different customer journeys in our <Link href="/services/website-development#published-work">published website projects</Link>.</p>
    <section><h2>Planning a local campaign</h2>
      <details className="guide-question"><summary>Do I need a website, a Maps profile or ads first?</summary><p>Start with the point at which customers get stuck. If they cannot find the shop or confirm opening times, fix the profile first. If they reach the site and cannot book, fix that journey first. An advertising test makes sense once the enquiry destination works and someone can respond.</p></details>
      <details className="guide-question"><summary>What should my quote cover?</summary><p>Ask for deliverables, shoot dates, the approval process, who owns the accounts and how enquiries will be measured. Separate the agency fee, media spend and recurring software or hosting costs so you can compare proposals on the same scope.</p></details>
      <details className="guide-question"><summary>How do we decide whether the work is paying off?</summary><p>Agree on the service area and what counts as a qualified enquiry. Your sales team can mark whether each enquiry led to a quotation, booking or sale. Compare those outcomes by source, alongside search visibility.</p></details>
    </section>
    <p className="seo-inline-links"><Link href="/services">Explore all AmplifyWorld services</Link> · <Link href="/pricing">Pricing and packages</Link> · <Link href="/locations/delhi-ncr">Delhi NCR service coverage</Link></p>
  </main>;
}
