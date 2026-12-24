import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { portfolioProjects } from "@/components/portfolio/portfolio-data";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import { servicePath } from "@/lib/service-guides";
import { socialPreview } from "@/lib/search";
import "./services.css";

const title = "Digital Marketing Services for Businesses";
const description = "Explore integrated SEO, paid media and social media marketing services tailored to your business objectives. Discuss a custom growth plan with AmplifyWorld.";
const canonical = absolutePublicUrl("/services");
export const metadata: Metadata = {
  title, description,
  ...(canonical ? {
    alternates: { canonical },
    openGraph: socialPreview(title + " | AmplifyWorld", description, canonical),
    twitter: { title: title + " | AmplifyWorld", description }
  } : {})
};

type Offering = { id: string; title: string; icon: string; description: string; tags: string[]; href: string };
const groups: { title: string; items: Offering[] }[] = [
  { title: "Performance", items: [
    { id: "performance", title: "Performance Marketing", icon: "performance", description: "Reach buyers through carefully planned paid campaigns, with conversion tracking, creative experiments and budget decisions based on qualified outcomes.", tags: ["Meta Ads", "Google Ads", "Lead generation", "Campaign strategy"], href: servicePath("performance") },
    { id: "creative", title: "Performance Content", icon: "strategy", description: "Develop advertisements that communicate the offer quickly, then test different messages, formats and calls to action.", tags: ["Ad design", "Video ads", "Creative testing", "Landing pages"], href: servicePath("social") },
    { id: "agentic-ai", title: "Marketing Automation", icon: "agent", description: "Connect lead capture, customer records and team workflows so opportunities are easier to track and follow up.", tags: ["CRM", "AI assistants", "Workflow automation", "Lead management"], href: servicePath("agentic-ai") }
  ]},
  { title: "Organic & Social", items: [
    { id: "social", title: "Social Media Marketing", icon: "social", description: "Build a consistent brand presence through content planning, visual production, publishing and meaningful audience engagement.", tags: ["Social strategy", "Calendars", "Reels", "Community"], href: servicePath("social") },
    { id: "seo-geo", title: "SEO, AEO & GEO", icon: "search", description: "Make your business easier to discover across search results and AI-powered answers through a stronger technical and editorial foundation.", tags: ["Technical SEO", "On-page SEO", "Local SEO", "AEO", "GEO", "Google Business Profile"], href: servicePath("seo-geo") },
    { id: "content", title: "Content Marketing", icon: "strategy", description: "Translate business expertise into useful, recognizable stories that support discovery, trust and customer decisions.", tags: ["Copywriting", "Editorial planning", "Brand messaging", "Content design"], href: servicePath("social") },
    { id: "influencer", title: "Influencer & Community", icon: "social", description: "Explore creator partnerships and community-led content with a brief, relevant audience and clear campaign objectives.", tags: ["Creator strategy", "Campaign briefs", "Community", "Reporting"], href: "/contact" }
  ]},
  { title: "Channels & Build", items: [
    { id: "website", title: "Website & App Development", icon: "website", description: "Create responsive, conversion-conscious websites and practical software experiences aligned with the way your business operates.", tags: ["UI / UX", "Web development", "E-commerce", "Custom software"], href: servicePath("website") },
    { id: "video", title: "Video Marketing & Production", icon: "social", description: "Produce purpose-built visual content, from on-location shoots to edited short-form videos and advertising creatives.", tags: ["Video shoots", "Editing", "Brand films", "Short-form video"], href: servicePath("social") },
    { id: "email", title: "Email Marketing", icon: "mail", description: "Explore permission-based email journeys that keep customers informed and support follow-ups at relevant stages.", tags: ["Email planning", "Segmentation", "Follow-ups", "Journey design"], href: "/contact" },
    { id: "whatsapp", title: "WhatsApp Marketing", icon: "whatsapp", description: "Plan opt-in customer communication, automated replies and human handoffs around your enquiry and support workflow.", tags: ["Official API planning", "Chat journeys", "Opt-in messaging", "CRM integration"], href: servicePath("agentic-ai") }
  ]}
];
const offerings = groups.flatMap(group => group.items);
const measures = [
  "Spend, meaningful enquiries and qualified leads by campaign",
  "Cost per lead or acquisition where tracking is available",
  "Revenue and return on advertising spend where attributable",
  "Search visibility, organic visits and relevant AI discovery",
  "Landing-page engagement and conversion improvements",
  "Priorities, experiments and recommendations for the next review"
];
const stages = [
  ["01", "Audit & baseline", "Review the business objectives, current channels, customer journey and available measurement.", "Weeks 1–2"],
  ["02", "Plan & forecast", "Define priorities, the channel mix, expected deliverables and a realistic budget.", "Weeks 2–3"],
  ["03", "Build", "Set up the agreed tracking, assets, landing pages, systems and campaign structure.", "Weeks 3–5"],
  ["04", "Launch & optimise", "Release the work, monitor outcomes and improve campaigns and experiences in response to evidence.", "Weeks 5–12"],
  ["05", "Report & reforecast", "Discuss progress, identify opportunities and revise the plan as the business grows.", "Ongoing"]
];
const problems = [
  { label: "No pipeline", title: "Not enough qualified enquiries?", text: "Clarify the offer and connect customer acquisition with the right destination and creative.", ids: ["performance", "creative", "website"] },
  { label: "Leaking", title: "Visitors aren't becoming customers?", text: "Identify friction across landing pages, messaging and follow-up before investing in more traffic.", ids: ["website", "creative", "agentic-ai"] },
  { label: "Invisible", title: "Hard to find your business online?", text: "Strengthen your organic presence and develop helpful content that buyers can discover.", ids: ["seo-geo", "content", "social"] }
];
const questions = [
  ["Can we begin with a single service?", "Yes. Choose a project such as a website, a campaign or an audit, or discuss a broader engagement. Scope and duration are agreed before work begins."],
  ["Is advertising spend included in the service fee?", "Media budgets and agency fees are scoped separately. We discuss platform costs, creative requirements and management before launch."],
  ["Who controls our accounts and business data?", "Account access, ownership and handover responsibilities are agreed at the start. We recommend keeping core business accounts under your organization's control."],
  ["Can you collaborate with our internal marketing team?", "Yes. We can define responsibilities around creative, technology, campaign operations or reporting according to your existing team's needs."],
  ["When should we expect progress?", "Timelines depend on the channel, starting point, budget and available data. We agree milestones and review early signals rather than promise a fixed result."],
  ["How do we get a proposal?", "Share your objectives, current digital presence and budget expectations. We will discuss the appropriate scope and next steps."]
];
const featured = portfolioProjects.filter(project => ["style-club", "bar-code", "casa-de-grande", "ignited-brains"].includes(project.id));

export default function ServicesPage() {
  return (
    <main className="services-page">
      <StructuredData data={marketingWebPage("/services", "Our Services | AmplifyWorld", description)} />
      <section className="services-hero" aria-labelledby="services-page-title">
        <div className="content-shell services-hero-grid">
          <div className="services-hero-copy">
            <p className="eyebrow"><span className="services-dot" /> The Growth Practice</p>
            <h1 id="services-page-title">Digital Marketing <span className="gradient-text">Services for Growing Businesses</span></h1>
            <p className="services-hero-description">Our digital marketing services connect SEO, paid media, social media and creative with websites and automation. Together, we define business objectives, plan delivery and track meaningful outcomes.</p>
            <div className="services-actions">
              <Link className="services-button services-button-primary" href="/contact?intent=consultation">Book a 30 min strategy call <span aria-hidden="true">→</span></Link>
              <Link className="services-button services-button-outline" href="/work">See growth work</Link>
            </div>
          </div>
          <nav className="services-hero-index" aria-label="Explore services">
            <div className="services-index-heading"><span>EXPLORE OUR EXPERTISE</span><span>01 — 11</span></div>
            {offerings.map((item, index) => <a key={item.id} href={"#" + item.id}><span className="services-index-number">{String(index + 1).padStart(2, "0")}</span><span>{item.title}</span><span aria-hidden="true">↘</span></a>)}
          </nav>
        </div>
        <div className="content-shell services-stats" aria-label="Our approach">
          {[["11", "Connected solutions"], ["03", "Areas of expertise"], ["05", "Stages of delivery"], ["01", "Integrated growth partner"]].map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="content-shell services-section services-thinking" aria-labelledby="services-thinking-title">
        <div>
          <p className="eyebrow">Our approach</p>
          <h2 id="services-thinking-title">Start with the numbers. <span className="gradient-text">Then choose the channels.</span></h2>
          <p>Effective growth starts with understanding what a customer is worth, how they make a decision and what it takes to earn their trust. Those insights shape the work we recommend.</p>
          <p>We align creative, media and technology with the outcomes that matter to your business, reviewing progress and adjusting the plan as new information becomes available.</p>
        </div>
        <aside className="services-report">
          <p className="eyebrow">Measurement that matters</p>
          <h3>Monthly performance reporting</h3>
          <ul>{measures.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
          <p className="services-note">Reporting is tailored to the agreed scope and available tracking data.</p>
        </aside>
      </section>

      <section className="services-section services-catalogue" id="all-services" aria-labelledby="services-offerings-title">
        <div className="content-shell">
          <div className="services-section-heading"><div><p className="eyebrow">The services</p><h2 id="services-offerings-title">A complete <span className="gradient-text">growth engine.</span></h2></div><p>Work with us on an individual solution or connect multiple capabilities into one coordinated strategy.</p></div>
          {groups.map((group, groupIndex) => <div className="services-group" key={group.title}>
            <div className="services-group-heading"><h3>{group.title}</h3><span>{String(group.items.length).padStart(2, "0")} SERVICES</span></div>
            <div className="services-offerings-grid" data-count={group.items.length}>
              {group.items.map((item, index) => <article className="services-offer-card" id={item.id} key={item.id}>
                {item.id === "seo-geo" && <span id="local" className="services-anchor-alias" aria-hidden="true" />}
                <div className="services-card-top"><span className="services-card-number">{String(groups.slice(0, groupIndex).reduce((total, g) => total + g.items.length, 0) + index + 1).padStart(2, "0")}</span><Image src={"/design/icons/" + item.icon + ".svg"} width={28} height={28} alt="" /></div>
                <h4>{item.title}</h4><p>{item.description}</p>
                <ul className="services-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                {item.id === "website" && <Link href="/services/app-development" className="seo-inline-links">Mobile app development →</Link>}
                <Link href={item.href} className="services-card-link" aria-label={"Explore " + item.title}>Explore <span aria-hidden="true">→</span></Link>
              </article>)}
            </div>
          </div>)}
        </div>
      </section>

      <section className="services-section services-process" aria-labelledby="services-process-title">
        <div className="content-shell">
          <div className="services-section-heading"><div><p className="eyebrow">How it runs</p><h2 id="services-process-title">90 days to <span className="gradient-text">a connected growth plan.</span></h2></div><p>An illustrative roadmap for the first 90 days of a broader engagement. Individual projects follow their own agreed timeline.</p></div>
          <ol className="services-process-grid">{stages.map(([number, name, text, timing]) => <li className="services-process-step" key={number}><span className="services-process-number">{number}</span><h3>{name}</h3><p>{text}</p><span className="services-timing">{timing}</span></li>)}</ol>
        </div>
      </section>

      <section className="content-shell services-section" aria-labelledby="services-problems-title">
        <div className="services-section-heading"><div><p className="eyebrow">Where to start</p><h2 id="services-problems-title">Start with the problem, <span className="gradient-text">not the platform.</span></h2></div><p>Choose a business challenge to discover a useful combination of solutions.</p></div>
        <div className="services-problems">{problems.map(problem => <article className="services-problem" key={problem.label}><span className="services-kicker">{problem.label}</span><h3>{problem.title}</h3><p>{problem.text}</p><div>{problem.ids.map(id => <a key={id} href={"#" + id}>{offerings.find(item => item.id === id)?.title} <span aria-hidden="true">↗</span></a>)}</div></article>)}</div>
      </section>

      <section className="services-section services-proof" aria-labelledby="services-proof-title">
        <div className="content-shell">
          <div className="services-section-heading"><div><p className="eyebrow">Proof</p><h2 id="services-proof-title">Growth work, <span className="gradient-text">built for real businesses.</span></h2></div><p>Explore examples from our published client work across retail, hospitality and education.</p></div>
          <div className="services-project-grid">{featured.map(project => <article className="services-project" key={project.id}><div className="services-project-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 24vw" /></div><div className="services-project-copy"><span className="services-kicker">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><Link href="/clients#client-work">View client work <span aria-hidden="true">↗</span></Link></div></article>)}</div>
          <Link href="/clients" className="services-button services-button-outline services-view-work">View all work <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="content-shell services-section"><div className="services-section-heading"><div><p className="eyebrow">Plan your engagement</p><h2>Marketing for your <span className="gradient-text">business model.</span></h2></div><p>Explore sector-specific strategies and pricing factors.</p></div><div className="seo-related-grid">{([["Startup marketing","/industries/startups"],["Ecommerce digital marketing","/industries/ecommerce"],["B2B lead generation","/industries/b2b"],["Growing businesses","/industries/businesses"],["Delhi NCR services","/locations/delhi-ncr"],["Pricing and packages","/pricing"]] as [string,string][]).map(([label,href])=><Link className="seo-related-link" href={href} key={href}>{label} →</Link>)}</div></section>
      <section className="content-shell services-section services-faq" aria-labelledby="services-faq-title">
        <div><p className="eyebrow">Questions</p><h2 id="services-faq-title">What clients <span className="gradient-text">want to know first.</span></h2><p>Useful details for planning your next engagement.</p></div>
        <div className="services-faq-list">{questions.map(([question, answer]) => <details className="services-faq-item" key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="content-shell services-ending-wrap">
        <div className="services-ending" aria-labelledby="services-ending-title">
          <p className="eyebrow">Let&apos;s build together</p><h2 id="services-ending-title">Tell us the target. <span className="gradient-text">We’ll plan the way forward.</span></h2>
          <p>Tell us what your business is working towards. We&apos;ll discuss the scope, priorities and next steps for a growth plan that fits.</p>
          <div className="services-ending-actions"><Link href="/contact?intent=consultation" className="services-button services-button-primary">Book a strategy call <span aria-hidden="true">→</span></Link><Link href="/branding" className="services-button services-button-outline">See branding &amp; content</Link></div>
          <div className="services-ending-contact"><h3>Prefer a conversation?</h3><WhatsAppCta label="WhatsApp us" intent="consultation" /></div>
        </div>
      </section>
    </main>
  );
}
