"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getOfficialWhatsAppHref, WhatsAppCta } from "./whatsapp-cta";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Digital & Performance" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
] as const;

const solutionGroups = [
  { title: "Performance", items: [
    { title: "Performance Marketing", description: "Turn ad investment into measurable outcomes.", id: "performance" },
    { title: "Performance Content", description: "Creative built to drive customer action.", id: "creative" },
    { title: "Marketing Automation", description: "Connect your CRM, leads and follow-ups.", id: "agentic-ai" }
  ]},
  { title: "Organic & Social", items: [
    { title: "Social Media Marketing", description: "Build a brand people want to follow.", id: "social" },
    { title: "Search Engine Optimisation (SEO)", description: "Be discoverable across search and AI answers.", id: "seo-geo" },
    { title: "Content Marketing", description: "Earn attention with useful brand stories.", id: "content" },
    { title: "Influencer Marketing", description: "Explore creator-led brand storytelling.", id: "influencer" }
  ]},
  { title: "Channels & Build", items: [
    { title: "Website & Mobile App Development", description: "Digital experiences designed around users.", id: "website" },
    { title: "Video Marketing", description: "From on-location shoots to powerful edits.", id: "video" },
    { title: "Email Marketing", description: "Build purposeful customer journeys.", id: "email" },
    { title: "WhatsApp Marketing", description: "Engage customers through opt-in messaging.", id: "whatsapp" }
  ]}
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const solutionsButtonRef = useRef<HTMLButtonElement>(null);
  const solutionsPanelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  function closeNavigation() {
    setMenuOpen(false);
    setSolutionsOpen(false);
  }

  useEffect(() => {
    setMenuOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !solutionsOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (solutionsOpen) {
          setSolutionsOpen(false);
          solutionsButtonRef.current?.focus();
        } else {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    const closeOnOutside = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
    };
  }, [menuOpen, solutionsOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="nav-shell">
        <Link href="/" className="site-brand" aria-label="AmplifyWorld homepage" onClick={closeNavigation}>
          <Image
            className="brand-image"
            src="/design/brand/logo-compact.webp"
            alt=""
            width={1200}
            height={253}
            sizes="(max-width: 639px) 160px, (max-width: 1099px) 190px, 222px"
            priority
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
        >
          {links.map((item) => {
            const current = !item.href.includes("#") && pathname === item.href;
            if (item.href === "/services") {
              const active = current || pathname.startsWith("/services/");
              return (
                <div
                  key={item.href}
                  className="nav-solutions"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1100px)").matches) setSolutionsOpen(true);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1100px)").matches &&
                      !solutionsPanelRef.current?.contains(document.activeElement)) setSolutionsOpen(false);
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setSolutionsOpen(false);
                  }}
                >
                  <div className="nav-solutions-control">
                    <Link href={item.href} className="nav-solutions-label" aria-current={active ? "page" : undefined} onClick={closeNavigation}>
                      {item.label}
                    </Link>
                    <button
                      ref={solutionsButtonRef}
                      type="button"
                      className="nav-solutions-trigger"
                      aria-label="Digital & Performance menu"
                      aria-expanded={solutionsOpen}
                      aria-controls="digital-performance-menu"
                      onClick={() => setSolutionsOpen(open => !open)}
                    >
                      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                        <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <div className="nav-solutions-panel" id="digital-performance-menu" ref={solutionsPanelRef} hidden={!solutionsOpen}>
                    <div className="nav-solutions-inner">
                      <div className="nav-solutions-grid">
                        {solutionGroups.map(group => (
                          <section className="nav-solutions-column" key={group.title} aria-label={group.title}>
                            <h2>{group.title}</h2>
                            <ul>{group.items.map(solution => (
                              <li key={solution.title}>
                                <Link href={"/services#" + solution.id} onClick={closeNavigation} className="nav-solution-link">
                                  <span className="nav-solution-title">{solution.title}</span>
                                  <span className="nav-solution-description">{solution.description}</span>
                                </Link>
                              </li>
                            ))}</ul>
                          </section>
                        ))}
                        <div className="nav-solutions-featured">
                          <Link href="/about" className="nav-solutions-feature" onClick={closeNavigation}>
                            <Image src="/design/artwork/editorial-strategy-640.webp" alt="" fill sizes="(max-width: 639px) 80vw, (max-width: 1099px) 40vw, 25vw" />
                            <span className="nav-feature-copy"><span className="nav-feature-kicker">The agency</span><strong>Who We Are?</strong></span>
                          </Link>
                          <Link href="/portfolio" className="nav-solutions-feature" onClick={closeNavigation}>
                            <Image src="/portfolio/style-club.webp" alt="" fill sizes="(max-width: 639px) 80vw, (max-width: 1099px) 40vw, 25vw" />
                            <span className="nav-feature-copy"><span className="nav-feature-kicker">Portfolio</span><strong>Sample Work</strong></span>
                          </Link>
                        </div>
                      </div>
                      <div className="nav-solutions-bottom">
                        <Link href="/services" className="nav-solutions-all" onClick={closeNavigation}>All digital &amp; performance solutions <span aria-hidden="true">→</span></Link>
                        <div className="nav-solutions-cta">
                          <span className="nav-solutions-pitch"><span className="nav-solutions-dot" aria-hidden="true" />Ready to <strong>Amplify Your Growth?</strong></span>
                          <Link href="/contact" className="nav-solutions-contact" onClick={closeNavigation}>Contact Us <span aria-hidden="true">→</span></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={closeNavigation}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mobile-contact">
            <WhatsAppCta label="Let's Grow" />
            {!getOfficialWhatsAppHref(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) && (
              <p className="contact-pending">WhatsApp contact is currently unavailable.</p>
            )}
          </div>
        </nav>

        <div className="desktop-contact">
          <WhatsAppCta label="Let's Grow" variant="small" />
        </div>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setMenuOpen(open => !open);
            setSolutionsOpen(false);
          }}
        >
          <Image
            src={menuOpen ? "/design/icons/close.svg" : "/design/icons/menu.svg"}
            alt=""
            aria-hidden="true"
            width={23}
            height={23}
          />
        </button>
      </div>
    </header>
  );
}
