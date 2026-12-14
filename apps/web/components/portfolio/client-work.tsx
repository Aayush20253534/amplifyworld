"use client";

import Image from "next/image";
import { useState } from "react";
import { clientWork, workFilters, type ClientWork, type WorkFilter } from "./client-work-data";
import styles from "./client-work.module.css";

function WorkCard({ project, playing, onPlay, featured }: { project: ClientWork; playing: boolean; onPlay: () => void; featured: boolean }) {
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const poster = !imageError ? project.poster : undefined;

  return (
    <article className={featured ? `${styles.card} ${styles.featured}` : styles.card} aria-labelledby={`client-work-${project.id}`}>
      {poster || project.video ? (
        <div className={`${styles.media} ${project.video ? styles.reelMedia : ""}`}>
          {playing && project.video && !videoError ? (
            <video autoPlay muted controls playsInline preload="metadata" src={project.video.src} aria-label={project.video.title}
              onError={() => setVideoError(true)} />
          ) : (
            <>
              {poster && <Image src={poster} fill unoptimized={poster.startsWith("https://")} sizes="(max-width: 660px) 92vw, (max-width: 1000px) 44vw, 500px" alt={project.posterAlt ?? `${project.name} website preview`} onError={() => setImageError(true)} />}
              {project.video && !videoError && <button type="button" className={styles.play} onClick={onPlay} aria-label={`Play ${project.name} video preview`}>▶</button>}
            </>
          )}
        </div>
      ) : <div className={styles.monogram} aria-hidden="true">{project.name.split(" ").slice(0, 2).map(word => word[0]).join("")}</div>}
      <div className={styles.info}>
        <p className={styles.industry}>{project.industry}</p>
        <h3 id={`client-work-${project.id}`}>{project.name}</h3>
        <p>{project.summary}</p>
        {project.services.length > 0 && <ul className={styles.tags} aria-label="Services">{project.services.map(service => <li key={service}>{service}</li>)}</ul>}
        {project.results && project.results.length > 0 && (
          <dl className={styles.results}>{project.results.map(result => (
            <div key={result.label}><dt>{result.label}</dt><dd><strong>{result.value}</strong><small>{result.period} · {result.source}</small></dd></div>
          ))}</dl>
        )}
        {videoError && <p role="status">This preview could not load. Open the original video below.</p>}
        {(project.website || project.instagram || project.video) && <div className={styles.links}>
          {project.video && <a href={project.video.link} target="_blank" rel="noopener noreferrer">Watch full reel ↗</a>}
          {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer">Visit website ↗</a>}
          {project.instagram && <a href={project.instagram} target="_blank" rel="noopener noreferrer">View Instagram ↗</a>}
        </div>}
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
      <p className="eyebrow">Selected work</p>
      <h2 id="client-work-title">The brands <span className="gradient-text">we work with.</span></h2>
      <div className={styles.filters} role="group" aria-label="Filter featured client work">
        {workFilters.map(filter => <button key={filter} type="button" aria-pressed={active === filter} onClick={() => { setActive(filter); setPlaying(null); }}>{filter}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{projects.length} featured clients</p>
      <div className={styles.grid}>{projects.map((project, index) => <WorkCard key={project.id} project={project} featured={active === "All work" && index === 0} playing={playing === project.id} onPlay={() => setPlaying(project.id)} />)}</div>
    </section>
  );
}
