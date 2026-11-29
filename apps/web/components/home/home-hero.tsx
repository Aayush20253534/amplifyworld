import Link from "next/link";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { HeroScene } from "./hero-scene";

export function HomeHero() {
  return (
    <section className="cinematic-hero" aria-labelledby="home-hero-heading">
      <div className="content-shell cinematic-hero-grid">
        <div className="cinematic-hero-copy">
          <p className="eyebrow">Strategy | Technology | Marketing</p>
          <h1 id="home-hero-heading">
            We Amplify <span className="gradient-text">Your Business Growth.</span>
          </h1>
          <p className="cinematic-hero-subheading">
            One Connected World of Growth.
          </p>
          <p className="cinematic-hero-description">
            AmplifyWorld helps businesses in <Link href="/prayagraj">Prayagraj (Allahabad)</Link> turn local searches,
            campaigns and websites into customer enquiries. Our team handles creative production, search and the systems that support your sales follow-up.
          </p>
          <div className="cinematic-hero-actions">
            <WhatsAppCta label="Talk to Amplify World" />
            <Link href="/portfolio" className="hero-secondary-action">
              Explore Our Work <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="cinematic-hero-caption">
            Digital marketing · Web experiences · Business growth
          </p>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}
