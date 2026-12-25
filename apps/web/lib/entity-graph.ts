import { absolutePublicUrl, marketingRoutes } from "./site";
import { serviceArea } from "./search";
import { serviceGuides } from "./service-guides";
import { brandingOfferings, brandingPath } from "./branding-solutions";
import { seoLandings } from "./seo-landing-pages";
import { founders, buyerFaqs, caseStudies } from "./business-evidence";
import { clientWork } from "@/components/portfolio/client-work-data";
import { portfolioProjects } from "@/components/portfolio/portfolio-data";
import { getOfficialWhatsAppHref } from "@/components/whatsapp-cta";
type Node = Record<string, unknown>;
type QuestionPair = readonly [string,string] | readonly string[];
type Options = {faqs?: readonly QuestionPair[]};
const ref = (id:string) => ({"@id":id});
const catalogServices = [
 ...serviceGuides.map(g=>({path:"/services/"+g.slug,name:g.title,description:g.description,type:g.name})),
 ...brandingOfferings.map(g=>({path:brandingPath(g.id),name:g.title,description:g.description,type:g.title}))
];
const locationNames:Record<string,string[]> = {"/locations/delhi-ncr":["Delhi","Noida","Gurugram"],"/locations/uttar-pradesh":["Lucknow","Kanpur"],"/prayagraj":["Prayagraj"]};
function approvedUrl(value:string|undefined) {
 try { const u=new URL(value??"");return u.protocol==="https:"&&!u.username&&!u.password?u.href:undefined; } catch {return undefined;}
}
export function entityGraph(path:string,title:string,description:string,options:Options={}):Node|null {
 const root=absolutePublicUrl("/"); const url=absolutePublicUrl(path);
 if(!root||!url||!marketingRoutes.includes(path))return null;
 const id=(p:string,suffix:string)=>new URL(p,root).href+"#"+suffix;
 const org=root+"#organization",website=root+"#website",page=url+"#webpage";
 const nodes:Node[]=[];
 const service=(g:typeof catalogServices[number],area=serviceArea):Node=>({"@type":"Service","@id":id(g.path,"service"),name:g.name,description:g.description,serviceType:g.type,url:new URL(g.path,root).href,provider:ref(org),areaServed:area,mainEntityOfPage:ref(id(g.path,"webpage"))});
 const cat=(p:string,name:string,entries:typeof catalogServices):Node=>({"@type":"OfferCatalog","@id":id(p,"catalog"),name,itemListElement:entries.map(g=>({"@type":"Offer",itemOffered:ref(id(g.path,"service"))}))});
 const phone=process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim();
 const email=process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
 const whatsapp=getOfficialWhatsAppHref(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.split("?")[0];
 const contact:Node={"@type":"ContactPoint","@id":root+"#sales",contactType:"sales",url:whatsapp??new URL("/contact",root).href,...(phone&&/^\+[1-9]\d{7,14}$/.test(phone)?{telephone:phone}:{}),...(email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?{email}:{})};
 const orgNode:Node={"@type":"Organization","@id":org,name:"AmplifyWorld",url:root,description:"Digital marketing and technology agency for startups, ecommerce brands and growing businesses, with project experience in Prayagraj and expansion into Delhi, Noida, Gurugram, Lucknow and Kanpur.",areaServed:serviceArea,logo:ref(root+"#logo"),contactPoint:ref(root+"#sales"),sameAs:["https://www.instagram.com/amplifyworld.official",approvedUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),approvedUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL)].filter(Boolean),hasOfferCatalog:ref(root+"#catalog"),founder:founders.map((_,i)=>ref(root+"#founder-"+(i+1)))};
 nodes.push(orgNode,contact,{"@type":"ImageObject","@id":root+"#logo",url:new URL("/design/brand/favicon.png",root).href,contentUrl:new URL("/design/brand/favicon.png",root).href,width:144,height:144},{"@type":"WebSite","@id":website,name:"AmplifyWorld",url:root,publisher:ref(org),inLanguage:"en-IN"});
 // Names are shared with the visible About page. No unverified bios or profile links.
 if(path==="/"||path==="/about") founders.forEach((name,i)=>nodes.push({"@type":"Person","@id":root+"#founder-"+(i+1),name,jobTitle:"Co-founder",worksFor:ref(org),url:new URL("/about#leadership",root).href}));
 let type="WebPage";const extra:Node={};
 if(path==="/about"){type="AboutPage";extra.mainEntity=ref(org);}
 if(path==="/contact"){type="ContactPage";extra.mainEntity=ref(root+"#sales");}
 if(path==="/"){extra.mainEntity=ref(org);nodes.push(cat("/","AmplifyWorld services",catalogServices),...catalogServices.map(g=>service(g)));}
 if(path==="/services"||path==="/branding"){
  type="CollectionPage";const entries=catalogServices.filter(g=>g.path.startsWith(path+"/"));
  nodes.push(cat(path,title,entries),...entries.map(g=>service(g)));extra.mainEntity=ref(id(path,"catalog"));
 }
 const guide=catalogServices.find(g=>g.path===path);
 if(guide){nodes.push(service(guide));extra.mainEntity=ref(id(path,"service"));}
 const landing=seoLandings.find(g=>g.path===path);
 const area=locationNames[path];
 if(area||path.startsWith("/industries/")){
  const segment=area?serviceArea.filter(a=>area.includes(a.name)):serviceArea;
  const entry={path,name:title,description,type:"Digital marketing services"};
  const entity=service(entry,segment);
  if(!area&&landing)entity.audience={"@type":"BusinessAudience",audienceType:landing.h1};
  nodes.push(entity);extra.mainEntity=ref(id(path,"service"));
 }
 if(path==="/pricing")extra.about=[ref(org),ref(root+"#catalog")];
 if(path==="/work"||path==="/clients"){
  type="CollectionPage";
  const items:Node[]=path==="/work"?portfolioProjects.map(g=>({"@type":"CreativeWork","@id":id("/work","study-"+g.id),name:g.title,description:g.summary,url:new URL("/work#study-"+g.id,root).href,image:new URL(g.image,root).href,creator:ref(org)})):clientWork.map(g=>({"@type":"CreativeWork","@id":id("/clients","client-work-"+g.id),name:g.name,description:g.summary,url:new URL("/clients#client-work-"+g.id,root).href,...(g.poster?{image:new URL(g.poster,root).href}:{}),creator:ref(org)}));
  // The portfolio also contains linked case studies. Video dates are not documented.
  nodes.push(...items,{"@type":"ItemList","@id":id(path,"list"),name:title,itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,item:ref(String(item["@id"]))}))});
  extra.mainEntity=ref(id(path,"list"));
 }
 if(path==="/sitemap"){
  type="CollectionPage";nodes.push({"@type":"ItemList","@id":id(path,"list"),name:"Website directory",itemListElement:[...new Set(marketingRoutes)].filter(p=>p!==path).map((p,i)=>({"@type":"ListItem",position:i+1,url:new URL(p,root).href}))});extra.mainEntity=ref(id(path,"list"));
 }
 const study=caseStudies.find(g=>path==="/work/"+g.slug);
 if(study){const article=id(path,"article");nodes.push({"@type":"Article","@id":article,headline:study.title,description:study.description,author:ref(org),publisher:ref(org),mainEntityOfPage:ref(page),url,image:new URL(study.image,root).href,about:ref(id(study.servicePath,"service"))});extra.mainEntity=ref(article);}
 const questions=path==="/faq"?buyerFaqs:options.faqs??[];
 if(questions.length){
  const qNodes=questions.filter(q=>q.length===2&&q[0]&&q[1]).map((q,i)=>({"@type":"Question","@id":id(path,"question-"+(i+1)),name:q[0],acceptedAnswer:{"@type":"Answer",text:q[1]}}));
  nodes.push(...qNodes);
  if(path==="/faq"){type="FAQPage";extra.mainEntity=qNodes.map(q=>ref(q["@id"]));}
  else extra.hasPart=qNodes.map(q=>ref(q["@id"]));
 }
 if(path!=="/"){
  const crumb=id(path,"breadcrumb");
  const parent=path.startsWith("/services/")?{name:"Services",path:"/services"}:path.startsWith("/branding/")?{name:"Branding",path:"/branding"}:path.startsWith("/work/")?{name:"Work",path:"/work"}:null;
  const trail=[{name:"Home",path:"/"},...(parent?[parent]:[]),{name:title,path}];
  nodes.push({"@type":"BreadcrumbList","@id":crumb,itemListElement:trail.map((t,i)=>({"@type":"ListItem",position:i+1,name:t.name,item:new URL(t.path,root).href}))});extra.breadcrumb=ref(crumb);
 }
 nodes.push({"@type":type,"@id":page,url,name:title,description,isPartOf:ref(website),publisher:ref(org),inLanguage:"en-IN",about:ref(org),...extra});
 return {"@context":"https://schema.org","@graph":nodes};
}
