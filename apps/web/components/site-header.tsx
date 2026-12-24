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

type MegaMenu = "about" | "services";
type MenuGroup = { title: string; items: readonly { title: string; description: string; href: string }[] };
type Feature = { title: string; kicker: string; href: string; image: string };

const solutionGroups = [
  { title: "Performance", items: [
    { title: "Performance Marketing", description: "Turn ad investment into measurable outcomes.", href: "/services#performance" },
    { title: "Performance Content", description: "Creative built to drive customer action.", href: "/services#creative" },
    { title: "Marketing Automation", description: "Connect your CRM, leads and follow-ups.", href: "/services#agentic-ai" }
  ]},
  { title: "Organic & Social", items: [
    { title: "Social Media Marketing", description: "Build a brand people want to follow.", href: "/services#social" },
    { title: "Search Engine Optimisation (SEO)", description: "Be discoverable across search and AI answers.", href: "/services#seo-geo" },
    { title: "Content Marketing", description: "Earn attention with useful brand stories.", href: "/services#content" },
    { title: "Influencer Marketing", description: "Explore creator-led brand storytelling.", href: "/services#influencer" }
  ]},
  { title: "Channels & Build", items: [
    { title: "Website & Mobile App Development", description: "Digital experiences designed around users.", href: "/services#website" },
    { title: "Video Marketing", description: "From on-location shoots to powerful edits.", href: "/services#video" },
    { title: "Email Marketing", description: "Build purposeful customer journeys.", href: "/services#email" },
    { title: "WhatsApp Marketing", description: "Engage customers through opt-in messaging.", href: "/services#whatsapp" }
  ]}
] as const;

const aboutGroups = [
  { title: "The Agency", items: [
    { title: "Who We Are", description: "Discover the story behind AmplifyWorld.", href: "/about#who-we-are" },
    { title: "Our Leadership", description: "Meet the people building our agency.", href: "/about#leadership" },
    { title: "How We Work", description: "From discovery to delivery and beyond.", href: "/about#how-we-work" },
    { title: "What We Do", description: "Marketing, technology and creative expertise.", href: "/services" }
  ]},
  { title: "The Proof", items: [
    { title: "Our Clients", description: "Explore the brands we have worked with.", href: "/about#our-clients" },
    { title: "Sample Work", description: "Explore our published projects.", href: "/portfolio#client-work" },
    { title: "Industries We Serve", description: "Experience across diverse business sectors.", href: "/about#industries" }
  ]},
  { title: "Talk to Us", items: [
    { title: "Contact Us", description: "Tell us what you are building.", href: "/contact" },
    { title: "Book a Consultation", description: "Request a focused strategy conversation.", href: "/contact#consultation" }
  ]}
] as const;

const menus: Record<MegaMenu, { id: string; groups: readonly MenuGroup[]; features: readonly Feature[]; allLabel: string; allHref: string }> = {
  about: {
    id: "about-mega-menu", groups: aboutGroups,
    features: [
      { title: "Industries We Serve", kicker: "Across sectors", href: "/about#industries", image: "/portfolio/reels/mealoney.webp" },
      { title: "Our Clients", kicker: "The roster", href: "/about#our-clients", image: "/design/artwork/editorial-strategy-640.webp" }
    ],
    allLabel: "More about AmplifyWorld", allHref: "/about"
  },
  services: {
    id: "digital-performance-menu", groups: solutionGroups,
    features: [
      { title: "Who We Are?", kicker: "The agency", href: "/about", image: "/design/artwork/editorial-strategy-640.webp" },
      { title: "Sample Work", kicker: "Portfolio", href: "/portfolio", image: "/portfolio/style-club.webp" }
    ],
    allLabel: "All digital & performance solutions", allHref: "/services"
  }
};

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenu | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  function closeNavigation() {
    setMenuOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    setMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !openMenu) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (openMenu) {
          setOpenMenu(null);
          (openMenu === "about" ? aboutButtonRef : servicesButtonRef).current?.focus();
        } else {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    const closeOnOutside = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
    };
  }, [menuOpen, openMenu]);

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
            if (item.href === "/about" || item.href === "/services") {
              const menu: MegaMenu = item.href === "/about" ? "about" : "services";
              const config = menus[menu];
              const expanded = openMenu === menu;
              const active = current || pathname.startsWith(item.href + "/");
              const triggerRef = menu === "about" ? aboutButtonRef : servicesButtonRef;
              const closeMenu = () => setOpenMenu(value => value === menu ? null : value);
              return (
                <div
                  key={item.href}
                  className="nav-solutions"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1100px)").matches) setOpenMenu(menu);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1100px)").matches &&
                      !event.currentTarget.querySelector(".nav-solutions-panel")?.contains(document.activeElement)) closeMenu();
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
                  }}
                >
                  <div className="nav-solutions-control">
                    <Link href={item.href} className="nav-solutions-label" aria-current={active ? "page" : undefined} onClick={closeNavigation}>
                      {item.label}
                    </Link>
                    <button
                      ref={triggerRef}
                      type="button"
                      className="nav-solutions-trigger"
                      aria-label={item.label + " menu"}
                      aria-expanded={expanded}
                      aria-controls={config.id}
                      onClick={() => setOpenMenu(value => value === menu ? null : menu)}
                    >
                      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                        <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <div className="nav-solutions-panel" id={config.id} hidden={!expanded}>
                    <div className="nav-solutions-inner">
                      <div className="nav-solutions-grid">
                        {config.groups.map(group => (
                          <section className="nav-solutions-column" key={group.title} aria-label={group.title}>
                            <h2>{group.title}</h2>
                            <ul>{group.items.map(solution => (
                              <li key={solution.title}>
                                <Link href={solution.href} onClick={closeNavigation} className="nav-solution-link">
                                  <span className="nav-solution-title">{solution.title}</span>
                                  <span className="nav-solution-description">{solution.description}</span>
                                </Link>
                              </li>
                            ))}</ul>
                          </section>
                        ))}
                        <div className="nav-solutions-featured">
                          {config.features.map(feature => (
                            <Link key={feature.title} href={feature.href} className="nav-solutions-feature" onClick={closeNavigation}>
                              <Image src={feature.image} alt="" fill sizes="(max-width: 639px) 80vw, (max-width: 1099px) 40vw, 25vw" />
                              <span className="nav-feature-copy"><span className="nav-feature-kicker">{feature.kicker}</span><strong>{feature.title}</strong></span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="nav-solutions-bottom">
                        <Link href={config.allHref} className="nav-solutions-all" onClick={closeNavigation}>{config.allLabel} <span aria-hidden="true">→</span></Link>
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
            setOpenMenu(null);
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
