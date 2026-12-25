"use client";

import { FramedImage } from "@/components/framed-image";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clientWork, type ClientWork } from "./client-work-data";
import { portfolioProjects } from "./portfolio-data";

const tabs = [
  ["websites", "Websites & Apps"], ["social", "Social"], ["performance", "Performance Marketing"],
  ["performance-content", "Performance Content"], ["search", "SEO / AEO / GEO"],
  ["branding", "Branding"], ["case-studies", "Case Studies"], ["unreleased", "Yet To See The Light"]
] as const;
const social = clientWork.filter(project => project.filters.includes("Video & Social"));
const search = clientWork.filter(project => project.filters.includes("SEO & GEO"));
const measured = clientWork.filter(project => project.results && project.results.length > 0);
const websiteExtras = clientWork.filter(project => project.filters.includes("Websites") && project.website &&
  !portfolioProjects.some(site => site.websiteUrl.replace(/\/$/, "") === project.website?.replace(/\/$/, "")));
const websiteCases = portfolioProjects;
const brandExamples = clientWork.filter(project => ["style-club", "mealoney", "barcode-varanasi", "la-vida"].includes(project.id));

function SectionIntro({ label, title, description, href, action }: { label: string; title: string; description: string; href?: string; action?: string }) {
  return <div className="work-section-intro"><div><p className="work-kicker">{label}</p><h2>{title}</h2><p>{description}</p></div>{href && action && <Link href={href} className="work-action">{action}<span aria-hidden="true">→</span></Link>}</div>;
}

function Cover({ src, alt, sizes = "(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 33vw" }: { src: string; alt: string; sizes?: string }) {
  return <div className="work-cover"><FramedImage src={src} alt={alt} title={alt} quality={65} sizes={sizes} /></div>;
}

function Tags({ tags }: { tags: readonly string[] }) {
  return <ul className="work-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

function Reel({ project, playing, onPlay }: { project: ClientWork; playing: boolean; onPlay: () => void }) {
  const [failed, setFailed] = useState(false);
  return <article className="work-reel" id={"reel-" + project.id}>
    <div className="work-reel-media">
      {playing && project.video && !failed ?
        <video controls autoPlay muted playsInline preload="metadata" src={project.video.src} aria-label={project.video.title} onError={() => setFailed(true)} /> :
        <>
          {project.poster && <FramedImage src={project.poster} alt={project.posterAlt ?? project.name} title={project.name} quality={65} sizes="(max-width: 640px) 44vw, (max-width: 1000px) 28vw, 18vw" />}
          {project.video && !failed && <button type="button" className="work-play" aria-label={"Play preview: " + project.name} onClick={onPlay}>▶</button>}
        </>}
    </div>
    <div className="work-reel-copy"><h3>{project.name}</h3><p>{project.industry}</p>
      {failed && <p role="status">Preview unavailable. Watch the original reel below.</p>}
      {project.video && <a href={project.video.link} target="_blank" rel="noopener noreferrer">Watch on Instagram ↗</a>}
    </div>
  </article>;
}

export function WorkShowcase() {
  const [active, setActive] = useState<string>("websites");
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => {
    const update = () => {
      const offset = (document.querySelector(".site-header")?.getBoundingClientRect().height ?? 88) +
        (document.querySelector(".work-section-nav")?.getBoundingClientRect().height ?? 60) + 32;
      let next: string = tabs[0][0];
      for (const [id] of tabs) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) next = id;
      }
      setActive(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return <main className="work-page">
    <header className="work-hero">
      <div className="content-shell">
        <p className="eyebrow">Selected work · AmplifyWorld</p>
        <h1>Digital Marketing &amp; Development <span className="gradient-text">Portfolio</span></h1>
        <p className="work-lead">See the websites, social posts, videos and search work we have published. Each project study explains the goal and the work. We share results only when we have records to support them.</p>
        <div className="work-stats">
          {[[String(clientWork.length).padStart(2, "0"), "Featured clients"], [String(portfolioProjects.length + websiteExtras.length).padStart(2, "0"), "Website projects"], [String(social.length).padStart(2, "0"), "Creative showcases"], ["08", "Work categories"]].map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}
        </div>
      </div>
    </header>
    <nav className="work-section-nav" aria-label="Work categories">
      <div className="content-shell work-nav-inner">{tabs.map(([id, label]) => <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setActive(id)}>{label}</a>)}</div>
    </nav>

    <section id="websites" className="content-shell work-section">
      <SectionIntro label="Websites & Apps" title="Digital experiences designed to deliver." description="From retail storefronts to hospitality and education, explore published websites and the decisions behind them." href="/services/website-development" action="Explore Website Services" />
      <div className="work-websites">
        {portfolioProjects.map(site => <article className="work-website" id={"website-" + site.id} key={site.id}>
          <Cover src={site.image} alt={site.imageAlt} />
          <div className="work-card-copy"><p className="work-kicker">{site.category}</p><h3>{site.title}</h3><p>{site.summary}</p><div className="work-links"><a href={site.websiteUrl} target="_blank" rel="noopener noreferrer">View website ↗</a><a href={"#study-" + site.id}>View project study →</a></div></div>
        </article>)}
        {websiteExtras.map(site => <article className="work-website" key={site.id}>
          {site.poster && <Cover src={site.poster} alt={site.posterAlt ?? site.name} />}
          <div className="work-card-copy"><p className="work-kicker">{site.industry}</p><h3>{site.name}</h3><p>{site.summary}</p><a href={site.website} target="_blank" rel="noopener noreferrer">View website ↗</a></div>
        </article>)}
      </div>
      <article className="work-spotlight">
        <Cover src="/portfolio/casa-de-grande.webp" alt="CASA Hotel website" sizes="(max-width: 760px) 90vw, 48vw" />
        <div><p className="work-kicker">Featured project · Hospitality</p><h3>A digital welcome for CASA Hotel.</h3><p>A site that shows the hotel and helps guests find the booking link.</p><Tags tags={["Website", "Visual storytelling", "Hospitality"]} /><a href="#study-casa-de-grande" className="work-action">Read the project study →</a></div>
      </article>
    </section>

    <section id="social" className="work-band"><div className="content-shell work-section">
      <SectionIntro label="Social Media Marketing" title="Brands with a recognizable presence." description="Explore published content and the original social channels for businesses we have worked with." href="/services/social-media-video" action="Explore Social Media Services" />
      <div className="work-social-grid">{social.map(project => <article className="work-social" key={project.id}>{project.poster && <Cover src={project.poster} alt={project.posterAlt ?? project.name} sizes="(max-width: 640px) 45vw, 24vw" />}<div className="work-card-copy"><h3>{project.name}</h3><p>{project.industry}</p>{(project.instagram || project.video) && <a href={project.instagram ?? project.video?.link} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}</div></article>)}</div>
    </div></section>

    <section id="performance" className="content-shell work-section">
      <SectionIntro label="Performance Marketing" title="Campaigns with measurable objectives." description="We plan ads and creative around a clear goal. We track leads and sales when the data is available." href="/services/paid-ads-lead-generation" action="Explore Performance Services" />
      {measured.length ? <div className="work-metric-grid">{measured.map(project => <article className="work-metric" key={project.id}><h3>{project.name}</h3>{project.results?.map(result => <div key={result.label}><strong>{result.value}</strong><p>{result.label}</p><small>{result.period} · {result.source}</small></div>)}</article>)}</div> :
        <div className="work-empty"><p className="work-kicker">Results & reporting</p><h3>Verified campaign results are not published here yet.</h3><p>Speak with us about measurement, attribution and the reporting approach for your business.</p><Link href="/contact#consultation" className="work-action">Discuss a campaign →</Link></div>}
    </section>

    <section id="performance-content" className="work-band"><div className="content-shell work-section">
      <SectionIntro label="Performance Content" title="Creative that makes people pay attention." description="A collection of published short-form creative and video production. Play a preview or open the original reel." href="/services#creative" action="Explore Performance Content Services" />
      <div className="work-reel-grid">{social.filter(project => project.video).map(project => <Reel key={project.id} project={project} playing={playing === project.id} onPlay={() => setPlaying(project.id)} />)}</div>
    </div></section>

    <section id="search" className="content-shell work-section">
      <SectionIntro label="SEO · AEO · GEO" title="Build a stronger foundation for discovery." description="Help people find a business in search and get the facts they need." href="/services/seo" action="Explore SEO Services" />
      <div className="work-metric-grid">{search.map(project => <article className="work-metric" key={project.id}><p className="work-kicker">{project.industry}</p><h3>{project.name}</h3><p>{project.summary}</p><Tags tags={project.services} />{project.website && <a href={project.website} target="_blank" rel="noopener noreferrer">Visit website ↗</a>}<small>Traffic and ranking figures are not published.</small></article>)}</div>
    </section>

    <section id="branding" className="work-band"><div className="content-shell work-section">
      <SectionIntro label="Branding & Identity" title="A consistent look across touchpoints." description="See real brand posts and creative work. These examples show published content. They do not claim that we designed the original logos." href="/branding" action="Explore Branding & Content" />
      <div className="work-brand-grid">{brandExamples.map(project => <article className="work-social" key={project.id}>{project.poster && <Cover src={project.poster} alt={project.posterAlt ?? project.name} sizes="(max-width: 640px) 45vw, 24vw" />}<div className="work-card-copy"><p className="work-kicker">Brand communication</p><h3>{project.name}</h3><p>{project.summary}</p><Tags tags={project.services} />{project.video && <a href={"#reel-" + project.id}>View {project.name} creative ↗</a>}</div></article>)}</div>
    </div></section>

    <section id="case-studies" className="content-shell work-section">
      <SectionIntro label="Case Studies · Project deep dives" title="Digital Marketing Case Studies" description="Explore project briefs and implementation choices. These studies cover documented website work rather than unsupported conversion or revenue claims." />
      <div className="work-study-grid">{websiteCases.map(site => <article className="work-study" id={"study-" + site.id} key={site.id}><Cover src={site.image} alt={site.imageAlt} /><div className="work-card-copy"><p className="work-kicker">{site.category}</p><h3>{site.title}</h3><p>{site.summary}</p><details><summary>Read project study <span aria-hidden="true">+</span></summary><h4>Objective</h4><p>{site.objective}</p><h4>Approach</h4><ul>{site.approach.map(item => <li key={item}>{item}</li>)}</ul><Tags tags={site.services} /><a href={"#website-" + site.id}>Find the {site.title} website link ↑</a></details></div></article>)}</div>
      <div className="work-links"><Link href="/work/style-club" className="work-action">Read Style Club website case study →</Link><Link href="/work/rouche-cafe" className="work-action">Read Rouché Café local SEO case study →</Link></div><Link href="/clients#client-work" className="work-action work-all">Explore all client projects →</Link>
    </section>

    <section id="unreleased" className="work-band"><div className="content-shell work-section">
      <SectionIntro label="Yet To See The Light · Unreleased" title="More work is waiting for its moment." description="New creative and concepts will appear here when cleared for public release." />
      <div className="work-empty work-unreleased"><p className="work-kicker">Coming soon</p><h3>No unreleased projects have been approved for display.</h3><p>Explore our published work in the meantime.</p><a href="#websites" className="work-action">Back to published work ↑</a></div>
    </div></section>
    <section className="content-shell work-final"><p className="eyebrow">Your next project</p><h2>Let&apos;s create <span className="gradient-text">something meaningful.</span></h2><p>Tell us what you want to achieve. We can discuss the right strategy and execution for your business.</p><Link className="work-action work-primary" href="/contact#consultation">Book a Consultation →</Link></section>
  </main>;
}
