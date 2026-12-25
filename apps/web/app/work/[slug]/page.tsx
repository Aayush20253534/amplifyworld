import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/business-evidence";
import { entityGraph } from "@/lib/entity-graph";
import { StructuredData } from "@/components/structured-data";
import { absolutePublicUrl } from "@/lib/site";
import { socialPreview } from "@/lib/search";
import "../../services/guides.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return caseStudies.map(g=>({slug:g.slug}));}
async function studyFor({params}:Props){const {slug}=await params;return caseStudies.find(g=>g.slug===slug)??notFound();}
export async function generateMetadata(props:Props):Promise<Metadata>{
 const study=await studyFor(props);const url=absolutePublicUrl("/work/"+study.slug);
 return {title:study.title,description:study.description,...(url?{alternates:{canonical:url},openGraph:{...socialPreview(study.title+" | AmplifyWorld",study.description,url),images:[{url:new URL(study.image,url).href,alt:study.imageAlt}]}}:{})};
}
export default async function CaseStudy(props:Props){
 const study=await studyFor(props);const path="/work/"+study.slug;
 return <main className="content-shell guide-page">
  <StructuredData data={entityGraph(path,study.title,study.description)}/>
  <nav className="guide-trail" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/work">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{study.name}</span></nav>
  <article>
   <header><p className="eyebrow">{study.industry}</p><h1>{study.title}</h1><p className="guide-intro">{study.summary}</p><p>Project study by <Link href="/about">AmplifyWorld</Link></p></header>
   <section className="guide-example"><Image src={study.image} alt={study.imageAlt} title={study.name} width={study.width} height={study.height} quality={65} sizes="(max-width: 640px) 90vw, 800px" style={{maxWidth:"100%",width:"auto",height:"auto",maxHeight:650,borderRadius:12}}/><p><a href={study.website} target="_blank" rel="noopener noreferrer">Visit the published {study.name} website ↗</a></p></section>
   <section><h2>Project objective</h2><p>{study.objective}</p></section>
   <section><h2>Scope and approach</h2><p>{study.scope}</p><div className="guide-grid">{study.approach.map((point,i)=><div className="guide-card" key={point}><h3>Project detail {i+1}</h3><p>{point}</p></div>)}</div></section>
   <section><h2>How this type of work can be measured</h2><p>{study.measurement}</p><p>Verified performance figures have not been published for this case study.</p></section>
   <section><h2>Explore related services</h2><div className="guide-actions"><Link href={study.servicePath}>{study.serviceName}</Link><Link href="/work">All published work</Link><Link href="/clients">Client showcase</Link><Link href="/contact#consultation">Request a consultation</Link></div></section>
  </article>
 </main>;
}
