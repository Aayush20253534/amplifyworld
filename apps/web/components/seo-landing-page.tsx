import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import { breadcrumbs, socialPreview } from "@/lib/search";
import type { SeoLanding } from "@/lib/seo-landing-pages";
import "@/app/services/guides.css";
export function landingMetadata(page:SeoLanding):Metadata{
 const canonical=absolutePublicUrl(page.path);
 return {title:page.title,description:page.description,...(canonical?{alternates:{canonical},openGraph:socialPreview(page.title+" | AmplifyWorld",page.description,canonical),twitter:{title:page.title+" | AmplifyWorld",description:page.description}}:{})};
}
export function SeoLandingPage({page}:{page:SeoLanding}){
 return <main className="content-shell guide-page seo-landing-page">
  <StructuredData data={marketingWebPage(page.path,page.title,page.description)}/>
  <StructuredData data={breadcrumbs([{name:"Home",path:"/"},{name:page.title,path:page.path}])}/>
  <nav className="guide-trail" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
  <header><p className="eyebrow">AmplifyWorld | Strategy · Technology · Marketing</p><h1>{page.h1}</h1><p className="guide-intro">{page.intro}</p><div className="guide-actions"><Link href="/contact#consultation" className="seo-cta">{page.cta} →</Link><Link href="/work">Explore our work</Link></div></header>
  {page.sections.map(([title,body])=><section className="guide-example" key={title}><h2>{title}</h2><p>{body}</p></section>)}
  <section><h2>Related solutions: {page.title}</h2><div className="guide-grid">{page.links.map(([title,href])=><article className="guide-card" key={href}><h3><Link href={href}>{title} →</Link></h3></article>)}</div></section>
  <section><h2>Questions about {page.title.toLowerCase()}</h2>{page.faqs.map(([q,a])=><details className="guide-question" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
  <section><h2>Plan your next step</h2><p>Tell us your business goals, current setup and target audience. We can discuss a realistic project scope and the next steps.</p><div className="guide-actions"><Link href="/contact#consultation" className="seo-cta">{page.cta} →</Link><WhatsAppCta label="Talk to Amplify World" intent="consultation"/></div></section>
 </main>;
}
