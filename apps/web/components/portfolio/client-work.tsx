"use client";

import { FramedImage } from "@/components/framed-image";

import { useEffect, useRef, useState } from "react";
import { clientWork, workFilters, type ClientWork, type WorkFilter } from "./client-work-data";
import styles from "./client-work.module.css";

function InstagramIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.7" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WorkCard({ project, index, playing, onPlay }: { project: ClientWork; index: number; playing: boolean; onPlay: () => void }) {
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const poster = !imageError ? project.poster : undefined;
  const instagram = project.instagram ?? project.video?.link;
  const showVideo = playing && project.video && !videoError;
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    card.dataset.entry = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      card.dataset.entry = "shown";
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(card);
    return () => {
      observer.disconnect();
      delete card.dataset.entry;
    };
  }, []);

  return (
    <article ref={cardRef} className={styles.card} aria-labelledby={`client-work-${project.id}`}>
      <div className={`${styles.media} ${showVideo ? styles.playing : ""}`}>
        {showVideo && project.video ? (
          <video key={project.video.src} autoPlay muted controls playsInline preload="metadata" src={project.video.src}
            aria-label={project.video.title} onError={() => setVideoError(true)} />
        ) : (
          <>
            {poster ? (
              <FramedImage src={poster} sizes="(max-width: 520px) 36vw, 176px"
                alt={project.posterAlt ?? `${project.name} project cover`} title={project.name} quality={65} onError={() => setImageError(true)} />
            ) : <span className={styles.fallback} aria-hidden="true">{project.name.split(" ").slice(0, 2).map(word => word[0]).join("")}</span>}
            <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {project.video && !videoError && (
              <button type="button" className={styles.play} onClick={onPlay} aria-label={`Play preview: ${project.name}`}>
                <span aria-hidden="true">▶</span> Play preview
              </button>
            )}
          </>
        )}
      </div>
      <div className={styles.info}>
        <p className={styles.industry}>{project.industry}</p>
        <h3 id={`client-work-${project.id}`}>{project.name}</h3>
        <p className={styles.summary}>{project.summary}</p>
        {project.services.length > 0 && <ul className={styles.tags} aria-label="Services">{project.services.map(service => <li key={service}>{service}</li>)}</ul>}
        {project.results && project.results.length > 0 && (
          <dl className={styles.results}>{project.results.map(result => (
            <div key={result.label}><dt>{result.label}</dt><dd><strong>{result.value}</strong><small>{result.period} · {result.source}</small></dd></div>
          ))}</dl>
        )}
        {videoError && <p role="status">This preview could not load. You can watch the original on Instagram.</p>}
        <div className={styles.links}>
          {instagram && <a className={styles.instagram} href={instagram} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} ${project.instagram ? "Instagram profile" : "Instagram reel"}`}><InstagramIcon /> {project.instagram ? "Instagram" : "Instagram reel"} <span aria-hidden="true">↗</span></a>}
          {project.video && project.video.link !== instagram && <a href={project.video.link} target="_blank" rel="noopener noreferrer">Watch full reel <span aria-hidden="true">↗</span></a>}
          {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  );
}

export function ClientWorkGallery() {
  const [active, setActive] = useState<WorkFilter>("All work");
  const [playing, setPlaying] = useState<string | null>(null);
  const projects = clientWork.filter(project => active === "All work" || project.filters.includes(active));
  return (
    <section id="client-work" className={`content-shell ${styles.section}`} aria-labelledby="client-work-title">
      <div className={styles.sectionHead}>
        <div><p className="eyebrow">Our clients</p><h2 id="client-work-title">Client stories<span>.</span></h2></div>
        <p>Explore the creative, meet the brands, and watch the original reels on Instagram.</p>
      </div>
      <div className={styles.filterbar}>
        <div className={styles.filters} role="group" aria-label="Filter featured client work">
          {workFilters.map(filter => <button key={filter} type="button" aria-pressed={active === filter} onClick={() => { setActive(filter); setPlaying(null); }}>{filter}</button>)}
        </div>
        <p className={styles.count} aria-live="polite">{String(projects.length).padStart(2, "0")} {projects.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className={styles.grid}>{projects.map(project => <WorkCard key={project.id} project={project} index={clientWork.indexOf(project)} playing={playing === project.id} onPlay={() => setPlaying(project.id)} />)}</div>
    </section>
  );
}
