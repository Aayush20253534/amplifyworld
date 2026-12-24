import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { brandingOfferings, brandingPath } from "@/lib/branding-solutions";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import { breadcrumbs, serviceArea, socialPreview } from "@/lib/search";
import "../../services/services.css";
import "../branding.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return brandingOfferings.map(item => ({ slug: item.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = brandingOfferings.find(entry => entry.id === slug);
  if (!item) notFound();
  const canonical = absolutePublicUrl(brandingPath(item.id));
  return { title: item.title, description: item.description, ...(canonical ? { alternates: { canonical }, openGraph: socialPreview(item.title + " | AmplifyWorld", item.description, canonical), twitter: { title: item.title + " | AmplifyWorld", description: item.description } } : {}) };
}
export default async function BrandingDetail({ params }: Props) {
  const { slug } = await params;
  const item = brandingOfferings.find(entry => entry.id === slug);
  if (!item) notFound();
  const url = absolutePublicUrl(brandingPath(item.id));
  const root = absolutePublicUrl("/");
  return <main className="services-page branding-page">
    <StructuredData data={url && root ? {"@context":"https://schema.org","@type":"Service","@id":url+"#service",url,name:item.title,description:item.description,serviceType:item.title,provider:{"@id":root+"#organization"},areaServed:serviceArea}:null} />
    <StructuredData data={marketingWebPage(brandingPath(item.id), item.title + " | AmplifyWorld", item.description)} />
    <StructuredData data={breadcrumbs([{name:"Home",path:"/"},{name:"Branding",path:"/branding"},{name:item.title,path:brandingPath(item.id)}])}/>
    <section className="services-hero"><div className="content-shell branding-hero">
      <Link className="branding-back" href="/branding#all-branding">← All branding solutions</Link>
      <p className="eyebrow">The Brand Practice</p><h1>{item.title}</h1><p className="services-hero-description">{item.description}</p>
      <ul className="services-tags branding-detail-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="services-actions"><Link href="/contact#consultation" className="services-button services-button-primary">Book a discovery call →</Link><Link href="/work#branding" className="services-button services-button-outline">See branding work</Link></div>
    </div></section>
    <section className="content-shell services-section services-thinking">
      <div><p className="eyebrow">Scope &amp; approach</p><h2>Build the right <span className="gradient-text">foundation.</span></h2><p>{item.description}</p><p>We begin with a discovery discussion, agree the priorities and deliverables, and plan reviews with your team. Pricing, timelines and any specialist requirements are confirmed before the engagement starts.</p></div>
      <aside className="services-report"><p className="eyebrow">Potential deliverables</p><h3>What the scope may include</h3><ul>{item.deliverables.map(text => <li key={text}><span aria-hidden="true">✓</span>{text}</li>)}</ul></aside>
    </section>
    <section className="services-section services-catalogue"><div className="content-shell"><div className="services-section-heading"><div><p className="eyebrow">Explore more</p><h2>Related branding <span className="gradient-text">solutions.</span></h2></div><Link href="/branding" className="services-button services-button-outline">All branding solutions →</Link></div><div className="services-offerings-grid" data-count="3">{brandingOfferings.filter(entry => entry.id !== item.id).slice(0,3).map(entry => <article className="services-offer-card" key={entry.id}><div className="services-card-top"><Image src={"/design/icons/" + entry.icon + ".svg"} width={28} height={28} alt="" /></div><h4>{entry.title}</h4><p>{entry.description}</p><Link className="services-card-link" href={brandingPath(entry.id)}>Explore →</Link></article>)}</div></div></section>
    <section className="content-shell services-section"><div className="services-ending"><h2>Let&apos;s discuss your brand.</h2><p>Share your requirements to get an appropriate proposal.</p><div className="services-ending-actions"><Link href="/contact#consultation" className="services-button services-button-primary">Book a consultation →</Link><WhatsAppCta label="WhatsApp us" intent="consultation" /></div></div></section>
  </main>;
}
