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
            Digital Marketing Agency in India <span className="gradient-text">Built for Business Growth.</span>
          </h1>
          <p className="cinematic-hero-subheading">
            One Connected World of Growth.
          </p>
          <p className="cinematic-hero-description">
            AmplifyWorld helps startups, ecommerce brands and growing businesses reach more buyers. Our digital marketing services include SEO, performance marketing, social media, websites and AI automation. With project experience in <Link href="/prayagraj">Prayagraj</Link>, we are expanding to <Link href="/locations/delhi-ncr">Delhi, Noida and Gurugram</Link>, and <Link href="/locations/uttar-pradesh">Lucknow and Kanpur</Link>.
          </p>
          <div className="cinematic-hero-actions">
            <WhatsAppCta label="Book Free Consultation Call" intent="consultation" />
            <Link href="/work" className="hero-secondary-action">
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
