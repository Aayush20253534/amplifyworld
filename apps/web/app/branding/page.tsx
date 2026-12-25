import { entityGraph } from "@/lib/entity-graph";
import { FramedImage } from "@/components/framed-image";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { clientWork } from "@/components/portfolio/client-work-data";
import { brandingGroups, brandingOfferings, brandingPath } from "@/lib/branding-solutions";
import { absolutePublicUrl } from "@/lib/site";
import { socialPreview } from "@/lib/search";
import "../services/services.css";
import "./branding.css";

const title = "Branding Agency & Brand Strategy Services";
const description = "Explore brand strategy, visual identity, rebranding, communication and original content production with AmplifyWorld’s branding team.";
const canonical = absolutePublicUrl("/branding");
export const metadata: Metadata = {
  title, description,
  ...(canonical ? { alternates: { canonical }, openGraph: socialPreview(title + " | AmplifyWorld", description, canonical) } : {})
};

const topics: [string, string][] = [
  ["Positioning", "strategy-positioning"], ["Naming", "brand-identity"], ["Logo & Identity", "brand-identity"], ["Brand Guidelines", "brand-identity"], ["Rebranding", "rebranding"], ["Packaging", "brand-communication"], ["Trademark / IPR", "brand-conformance"], ["Corporate Comms", "corporate-communications"], ["Public Relations", "public-relations"], ["Content", "content-development"], ["Photo & Video", "photo-video"], ["Space Branding", "brand-experience"]
];
const deliverables = [
  "A clear brand promise and audience definition",
  "A practical framework for consistent messaging",
  "Visual identity assets and direction for typography, colour and imagery",
  "Brand usage guidance for your team and production partners",
  "Editable files and templates as agreed in the project scope",
  "A rollout plan for the relevant physical and digital touchpoints"
];
const stages: [string, string, string, string][] = [
  ["01", "Immersion & audit", "Review the existing brand, category, competitors and business ambitions.", "Weeks 1–2"],
  ["02", "Strategy & positioning", "Agree the audience, promise, differentiation and core narrative.", "Weeks 3–4"],
  ["03", "Identity & system", "Explore creative routes and develop the selected visual and verbal direction.", "Weeks 5–8"],
  ["04", "Rollout", "Apply the agreed system to priority communication and customer touchpoints.", "Weeks 9–12"],
  ["05", "Guidelines & handover", "Document the system and deliver the approved assets and usage guidance.", "Week 12 onward"]
];
const problems = [
  { label: "Starting from zero", title: "Launching a new brand?", text: "Set a direction first, then build an identity that expresses it.", ids: ["strategy-positioning", "brand-identity", "brand-conformance"] },
  { label: "Ready for change", title: "Outgrown your current brand?", text: "Identify what should stay, what needs to evolve and how to introduce the changes.", ids: ["rebranding", "brand-communication", "brand-experience"] },
  { label: "Need visibility", title: "Not enough people know your story?", text: "Develop consistent messages, useful content and distinctive original creative.", ids: ["corporate-communications", "content-development", "photo-video"] }
];
const questions: [string, string][] = [
  ["Can we engage you for just one service?", "Yes. We can discuss an individual assignment or a combined branding programme and agree the relevant deliverables before work begins."],
  ["How long does a full brand build take?", "The schedule depends on the number of assets, stakeholders and review rounds. The roadmap above is illustrative; a project-specific timeline is agreed in the proposal."],
  ["Who owns the work?", "Ownership, source-file handover and any third-party licences are set out in the agreed contract. We discuss these details before the project starts."],
  ["Can you work alongside our existing agency or team?", "Yes. We can define the division of responsibilities, approvals and handover with your team at the start."],
  ["Do you offer digital execution as well?", "Yes. Explore our digital and performance services for websites, advertising, search, social media and automation."],
  ["What does a branding engagement cost?", "We quote according to the agreed scope, complexity and rollout requirements. Book a discovery conversation so we can understand your priorities."]
];
const featured = clientWork.filter(project => ["style-club", "mealoney", "barcode-varanasi", "la-vida"].includes(project.id));

export default function BrandingPage() {
  return <main className="services-page branding-page">
    <StructuredData data={entityGraph("/branding", title + " | AmplifyWorld", description,{faqs:questions})}/>
    <section className="services-hero" aria-labelledby="branding-title">
      <div className="content-shell branding-hero">
        <p className="eyebrow"><span className="services-dot" /> The Brand Practice</p>
        <h1 id="branding-title">Branding <span className="gradient-text">Solutions</span></h1>
        <p className="services-hero-description">Our branding services help you find your place in the market and build a clear look and voice. Choose one of ten services or bring them together in one plan.</p>
        <div className="services-actions">
          <Link href="/contact#consultation" className="services-button services-button-primary">Book a 30 min discovery call <span aria-hidden="true">→</span></Link>
          <Link href="/work#branding" className="services-button services-button-outline">See branding work</Link>
        </div>
        <nav className="branding-topics" aria-label="Explore branding topics">
          {topics.map(([label,id]) => <a key={label} href={"#" + id}>{label}</a>)}
        </nav>
      </div>
      <div className="content-shell services-stats" aria-label="Branding practice at a glance">
        {[["10","Branding solutions"],["03","Core disciplines"],["05","Delivery stages"],["01","Connected approach"]].map(([number,label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}
      </div>
    </section>
    <section className="content-shell services-section services-thinking">
      <div><p className="eyebrow">Why this matters</p><h2>A brand makes the choice <span className="gradient-text">easier to understand.</span></h2><p>When your site, ads and sales team tell different stories, buyers get confused. A clear brand helps them know what you offer and why it matters.</p><p>We start by clarifying the business and audience, then build a coherent identity, voice and practical assets that carry the same idea from one touchpoint to another.</p></div>
      <aside className="services-report"><p className="eyebrow">Your deliverables</p><h3>What you walk away with</h3><ul>{deliverables.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><p className="services-note">Final deliverables are agreed according to the selected engagement.</p></aside>
    </section>
    <section className="services-section services-catalogue" id="all-branding">
      <div className="content-shell">
        <div className="services-section-heading"><div><p className="eyebrow">The services</p><h2>Everything your <span className="gradient-text">brand needs.</span></h2></div><p>Explore the scope of each solution and choose the right starting point for your business.</p></div>
        {brandingGroups.map(group => <div className="services-group" key={group.title}>
          <div className="services-group-heading"><h3>{group.title}</h3><span>{String(group.items.length).padStart(2,"0")} SERVICES</span></div>
          <div className="services-offerings-grid" data-count={group.items.length}>
            {group.items.map(item => <article className="services-offer-card" id={item.id} key={item.id}>
              <div className="services-card-top"><span className="services-card-number">{String(brandingOfferings.findIndex(entry => entry.id === item.id) + 1).padStart(2,"0")}</span><Image src={"/design/icons/" + item.icon + ".svg"} width={28} height={28} alt="" /></div>
              <h4>{item.title}</h4><p>{item.description}</p><ul className="services-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              <Link href={brandingPath(item.id)} className="services-card-link" aria-label={"Explore " + item.title}>Explore <span aria-hidden="true">→</span></Link>
            </article>)}
          </div>
        </div>)}
      </div>
    </section>
    <section className="services-section services-process">
      <div className="content-shell"><div className="services-section-heading"><div><p className="eyebrow">How it runs</p><h2>Five stages, <span className="gradient-text">clear direction.</span></h2></div><p>Illustrative timeline for a full branding engagement, adapted to the agreed project scope.</p></div><ol className="services-process-grid">{stages.map(([number,name,text,timing]) => <li key={number} className="services-process-step"><span className="services-process-number">{number}</span><h3>{name}</h3><p>{text}</p><span className="services-timing">{timing}</span></li>)}</ol></div>
    </section>
    <section className="content-shell services-section">
      <div className="services-section-heading"><div><p className="eyebrow">Where to start</p><h2>Not sure which <span className="gradient-text">service you need?</span></h2></div><p>Start with the challenge that sounds most like your business.</p></div>
      <div className="services-problems">{problems.map(problem => <article className="services-problem" key={problem.label}><span className="services-kicker">{problem.label}</span><h3>{problem.title}</h3><p>{problem.text}</p><div>{problem.ids.map(id => <Link key={id} href={brandingPath(id)}>{brandingOfferings.find(item => item.id === id)?.title} <span aria-hidden="true">→</span></Link>)}</div></article>)}</div>
    </section>
    <section className="services-section services-proof">
      <div className="content-shell"><div className="services-section-heading"><div><p className="eyebrow">Proof</p><h2>Brands we help <span className="gradient-text">communicate.</span></h2></div><p>Examples of published creative and brand communication work, rather than claims of original identity design.</p></div>
        <div className="services-project-grid">{featured.map(project => <article className="services-project" key={project.id}><div className="services-project-image">{project.poster && <FramedImage src={project.poster} alt={project.posterAlt ?? project.name} title={project.name} quality={65} sizes="(max-width:640px) 90vw, (max-width:1000px) 45vw, 24vw" />}</div><div className="services-project-copy"><span className="services-kicker">{project.industry}</span><h3>{project.name}</h3><p>{project.summary}</p><Link href="/work#branding">View creative <span aria-hidden="true">→</span></Link></div></article>)}</div>
        <Link href="/work" className="services-button services-button-outline services-view-work">View all work <span aria-hidden="true">→</span></Link>
      </div>
    </section>
    <section className="content-shell services-section services-faq" id="branding-faq">
      <div><p className="eyebrow">Questions</p><h2>What clients <span className="gradient-text">want to know.</span></h2><p>Common questions before starting a branding project.</p></div>
      <div className="services-faq-list">{questions.map(([question,answer]) => <details className="services-faq-item" key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}{question.startsWith("Do you offer") && <> <Link href="/services">Digital &amp; Performance →</Link></>}</p></details>)}</div>
    </section>
    <section className="content-shell services-ending-wrap"><div className="services-ending"><p className="eyebrow">Let&apos;s build together</p><h2>Tell us what <span className="gradient-text">you&apos;re building.</span></h2><p>Let&apos;s discuss the scope, priorities and a realistic plan for your brand.</p><div className="services-ending-actions"><Link href="/contact#consultation" className="services-button services-button-primary">Book a consultation →</Link><Link href="/services" className="services-button services-button-outline">See digital solutions</Link></div><div className="services-ending-contact"><h3>Prefer to talk directly?</h3><WhatsAppCta label="WhatsApp us" intent="consultation" /></div></div></section>
  </main>;
}
