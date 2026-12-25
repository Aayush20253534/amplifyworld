import { entityGraph } from "@/lib/entity-graph";
import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { absolutePublicUrl, marketingRoutes } from "@/lib/site";
import { socialPreview } from "@/lib/search";
import { serviceGuides } from "@/lib/service-guides";
import { brandingOfferings, brandingPath } from "@/lib/branding-solutions";
import { seoLandings } from "@/lib/seo-landing-pages";
import "../services/guides.css";

const title="Website Sitemap";
const description="Find AmplifyWorld's digital marketing, branding, development, industry, pricing and contact pages in one accessible website directory.";
const canonical=absolutePublicUrl("/sitemap");
export const metadata:Metadata={title,description,...(canonical?{alternates:{canonical},openGraph:socialPreview(title+" | AmplifyWorld",description,canonical)}:{})};
const labels:Record<string,string>={"/":"Home","/about":"About AmplifyWorld","/services":"Digital Marketing Services","/branding":"Branding Solutions","/work":"Work and Case Studies","/clients":"Our Clients","/pricing":"Pricing and Packages","/contact":"Book a Digital Marketing Consultation","/prayagraj":"Prayagraj Services","/sitemap":"Website Sitemap","/faq":"Agency FAQ","/work/style-club":"Style Club website case study","/work/rouche-cafe":"Rouché Café local SEO case study",...Object.fromEntries(serviceGuides.map(g=>["/services/"+g.slug,g.name])),...Object.fromEntries(brandingOfferings.map(g=>[brandingPath(g.id),g.title])),...Object.fromEntries(seoLandings.map(g=>[g.path,g.title]))};
const groups=[
 {title:"Company and client work",matches:(p:string)=>!p.startsWith("/services/")&&!p.startsWith("/branding/")&&!p.startsWith("/industries/")&&!p.startsWith("/locations/")&&p!=="/prayagraj"},
 {title:"Digital marketing and technology",matches:(p:string)=>p.startsWith("/services/")},
 {title:"Branding services",matches:(p:string)=>p.startsWith("/branding/")},
 {title:"Industries and locations",matches:(p:string)=>p.startsWith("/industries/")||p.startsWith("/locations/")||p==="/prayagraj"}
];
export default function SitemapPage(){
 return <main className="content-shell guide-page">
  <StructuredData data={entityGraph("/sitemap",title,description)}/>
  
  <nav className="guide-trail" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Sitemap</span></nav>
  <header><h1>Website Sitemap</h1><p className="guide-intro">{description}</p><p>Start with our service catalogues if you are deciding what your business needs. Choose an industry page for a plan built around your type of customer. Visit Work and Clients to see examples of published websites and creative projects, or visit Pricing to learn how we scope an engagement.</p></header>
  <p>Each service page describes the work, likely deliverables and common questions. Our location pages explain where we serve businesses. To discuss a particular project, use the consultation page and tell us your goals, target audience and current setup.</p>
  {groups.map(group=><section key={group.title}><h2>{group.title}</h2><ul className="guide-grid">{[...new Set(marketingRoutes)].filter(p=>p!=="/sitemap"&&group.matches(p)).map(p=><li className="guide-card" key={p}><Link href={p}>{labels[p]??p}</Link></li>)}</ul></section>)}
 </main>;
}
