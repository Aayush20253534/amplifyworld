import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { entityGraph } from "@/lib/entity-graph";
import { buyerFaqs } from "@/lib/business-evidence";
import { absolutePublicUrl } from "@/lib/site";
import { socialPreview } from "@/lib/search";
import "../services/guides.css";
const title="Digital Marketing Agency FAQs";
const description="Answers about AmplifyWorld’s services, cities, project fees, SEO, performance marketing and how to request a free consultation.";
const url=absolutePublicUrl("/faq");
export const metadata:Metadata={title,description,...(url?{alternates:{canonical:url},openGraph:socialPreview(title+" | AmplifyWorld",description,url)}:{})};
export default function FAQ(){
 return <main className="content-shell guide-page">
  <StructuredData data={entityGraph("/faq",title,description)}/>
  <nav className="guide-trail" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">FAQs</span></nav>
  <header><h1>Digital Marketing Agency FAQs</h1><p className="guide-intro">{description}</p></header>
  {buyerFaqs.map(([q,a],i)=><section className="guide-example" id={"question-"+(i+1)} key={q}><h2>{q}</h2><p>{a}</p></section>)}
  <section><h2>Explore the details</h2><div className="guide-actions"><Link href="/services/seo">SEO services</Link><Link href="/services/paid-ads-lead-generation">Performance marketing</Link><Link href="/work">Client projects</Link><Link href="/pricing">Pricing factors</Link><Link href="/contact#consultation">Book a free consultation call</Link></div></section>
 </main>;
}
