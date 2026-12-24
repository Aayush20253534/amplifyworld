import { brandingOfferings, brandingPath } from "./branding-solutions";
import { serviceGuides } from "./service-guides";
import { clientWork } from "../components/portfolio/client-work-data";
import { portfolioProjects } from "../components/portfolio/portfolio-data";

export type ChatMessage = { role: "user" | "assistant"; content: string };
export type ChatLink = { label: string; href: string };
export type ChatAnswer = { text: string; links: ChatLink[]; mode: "knowledge" | "ai" };
type Topic = { keys: string[]; text: string; links: ChatLink[] };

const link = (label: string, href: string): ChatLink => ({label, href});
const consultation = link("Book a consultation", "/contact#consultation");
const services = link("Digital & Performance", "/services");
const topics: Topic[] = [
  { keys:["price","pricing","cost","budget","charges","package","kitna","fees","quotation","quote","paisa","खर्च","कीमत"], text:"Pricing depends on your business, scope, deliverables and ad budget. Agency fees, advertising spend, hosting and third-party software are scoped separately. We don't publish a universal fixed tariff. Tell me your business type, target location, monthly budget and main goal, so I can suggest a suitable starting approach. Our team can prepare a specific quote.",links:[consultation] },
  { keys:["contact","whatsapp","phone","call","book","consultation","meeting","talk","number","sampark","संपर्क"],text:"You can request a consultation with AmplifyWorld through our contact page. Tell us about your business, target customers and what you want to achieve. Our team will confirm availability and next steps. Please do not share passwords, payment details or private account information here.",links:[consultation,link("Contact us","/contact")] },
  { keys:["seo","aeo","geo","google business profile","gbp","maps","ranking","organic","search engine","local search","search console"],text:"SEO improves discoverability in search engines through technical improvements, helpful content and relevant links. Local SEO focuses on real business information and Google Business Profile. AEO structures useful answers to common questions; GEO focuses on discoverability in generative AI answers. We review the website, search visibility and enquiry paths, then prioritize fixes and measure outcomes. No ranking or AI citation is guaranteed.",links:[link("SEO & local search","/services/seo-local-search"),link("Explore search work","/work#search")] },
  { keys:["meta ads","google ads","performance","ppc","facebook ads","instagram ads","roas","cpa","cpl","lead generation","paid ads","advertising","campaign","sales ads"],text:"Performance marketing connects paid campaigns with measurable outcomes such as qualified leads, purchases or revenue. Meta Ads can introduce an offer to relevant audiences; Google Ads can reach people actively searching. We plan offers, creative, tracking, landing pages and reporting, then refine using data. ROAS = attributed revenue divided by ad spend; CPL = ad spend divided by leads. Results depend on the offer, budget, market and sales follow-up.",links:[link("Performance marketing","/services#performance"),link("Campaign services","/services/paid-ads-lead-generation"),consultation] },
  { keys:["social media","smm","instagram","reels","facebook","content calendar","posting","followers","influencer","engagement"],text:"Social media management combines content planning, design, shooting, editing, publishing and audience engagement. We build a calendar around your brand, audience and business objectives. Creator collaborations and ad amplification can be scoped separately. Reach and follower growth are not guaranteed; meaningful engagement and enquiries matter more than vanity metrics.",links:[link("Social media marketing","/services#social"),link("Social work","/work#social")] },
  { keys:["website","web design","web development","app development","landing page","ecommerce","e-commerce","hosting","domain","software","ui ux"],text:"We build responsive websites and discuss custom software or app requirements around the business goal. Website scope can include design, content structure, enquiry or booking journeys, integrations and technical SEO. Domain, hosting, maintenance, e-commerce and advanced features are agreed separately. We can also review your existing website before a redesign.",links:[link("Website development","/services/website-development"),link("Website projects","/work#websites"),consultation] },
  { keys:["crm","automation","chatbot","ai agent","ai assistant","whatsapp automation","workflow","automate","follow up","lead management"],text:"CRM and automation help capture enquiries, assign follow-ups, organize customer records and reduce repetitive work. AI assistants can answer common questions and route complex enquiries to people. WhatsApp automation needs appropriate opt-in, official integrations and human handoff. We first map the workflow, then scope integrations, data handling and implementation.",links:[link("Marketing automation","/services#agentic-ai"),link("WhatsApp marketing","/services#whatsapp"),consultation] },
  { keys:["video","shoot","photography","editing","film","creative","production","photoshoot"],text:"Our creative services cover planning, location or product shoots, short-form reels, editing and campaign creative. The brief determines shoot location, equipment, deliverables, revision rounds and usage formats. We can create assets for social media, websites or advertising.",links:[link("Photo & video shoots","/branding/photo-video"),link("Watch our creative work","/work#performance-content")] },
  { keys:["brand","branding","logo","identity","rebrand","positioning","packaging","trademark","ipr","public relations","corporate communication"],text:"Branding defines what your business stands for and how customers recognise it. We discuss strategy, positioning, visual identity, communication, design, rebranding and content production. IPR legal advice and filings require a qualified professional; PR and specialist execution are scoped separately.",links:[link("Branding solutions","/branding"),link("Brand communication work","/work#branding"),consultation] },
  { keys:["email marketing","newsletter","email campaign"],text:"Email marketing uses permission-based customer journeys, useful updates and relevant follow-ups. We discuss segmentation, content, automation and unsubscribe handling. Purchased lists and unsolicited bulk messaging are not recommended.",links:[link("Email marketing","/services#email")] },
  { keys:["client","portfolio","sample work","case study","past work","projects","experience"],text:"Our website showcases real published projects, including Style Club, Mealoney Perfumes, Rouché Café, La Vida, Barcode Varanasi, CASA Hotel and others. Explore the Work page for websites, social creative and documented project approaches, and Clients for the roster. We don't invent sales or revenue results.",links:[link("Sample work","/work"),link("Our clients","/clients")] },
  { keys:["about","founder","team","location","where","prayagraj","agency","who are you","amplifyworld"],text:"AmplifyWorld is an integrated business-growth agency based in Prayagraj, Uttar Pradesh. Our work brings marketing strategy, creative production, websites and automation together. Explore the agency's process, team and published work on our website.",links:[link("About AmplifyWorld","/about"),link("Our leadership","/about#leadership"),consultation] },
  { keys:["service","offer","what do you do","kya karte","digital marketing","marketing","business growth"],text:"AmplifyWorld offers performance marketing, SEO/AEO/GEO, social media, creative production, websites and software, CRM/AI automation, WhatsApp and email marketing, plus branding strategy and design. Start with your business goal: more qualified leads, online sales, local discovery, stronger brand recognition or smoother customer follow-up. Tell me which matters most.",links:[services,link("Branding solutions","/branding"),consultation] }
];

export function knowledgeAnswer(question: string): ChatAnswer {
  const q = question.toLowerCase().normalize("NFKC");
  if (/^(hi|hey|hello|namaste|hii|hola|नमस्ते)[!. ]*$/i.test(q.trim())) return {text:"Hi! I'm Amply, your growth companion from AmplifyWorld. Ask me about marketing, branding, ads, websites, automation, our work or how to get started.",links:[services,consultation],mode:"knowledge"};
  const exact = brandingOfferings.find(item => q.includes(item.menuTitle.toLowerCase()) || q.includes(item.title.toLowerCase()));
  if (exact) return {text:exact.description+" Potential deliverables: "+exact.deliverables.join("; ")+".",links:[link(exact.title,brandingPath(exact.id)),consultation],mode:"knowledge"};
  const ranked = topics.map(topic=>({topic,score:topic.keys.reduce((n,key)=>n+(q.includes(key)?(key.includes(" ")?3:1):0),0)})).sort((a,b)=>b.score-a.score);
  if (ranked[0]?.score) {
    const top = ranked[0].topic;
    return {text:top.text,links:top.links,mode:"knowledge"};
  }
  return {text:"I don't have a reliable answer to that specific question in the website knowledge base. I can help with digital marketing, branding, SEO, paid ads, website development, CRM and automation. Try asking about one of those topics, or contact our team for a more specific answer.",links:[services,consultation],mode:"knowledge"};
}

export function assistantContext() {
  return [
    "AmplifyWorld: integrated business growth agency based in Prayagraj, Uttar Pradesh, India. Official website https://www.amplifyworld.in.",
    ...topics.map(t=>t.text+" Relevant pages: "+t.links.map(l=>l.label+" "+l.href).join(", ")),
    ...serviceGuides.map(g=>JSON.stringify({name:g.name,url:"/services/"+g.slug,description:g.description,work:g.work,faqs:g.faqs})),
    ...brandingOfferings.map(item=>JSON.stringify({title:item.title,url:brandingPath(item.id),description:item.description,deliverables:item.deliverables})),
    ...clientWork.map(p=>JSON.stringify({name:p.name,industry:p.industry,summary:p.summary,services:p.services})),
    ...portfolioProjects.map(p=>JSON.stringify({title:p.title,category:p.category,summary:p.summary,services:p.services})),
    "No approved public price list, guarantees, current certification details, private client metrics, or scheduling availability is supplied. Never invent these. Consultation requests: /contact#consultation."
  ].join("\n");
}
