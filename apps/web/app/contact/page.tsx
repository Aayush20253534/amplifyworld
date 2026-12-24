import { socialPreview } from "@/lib/search";
import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { ContactInquiry } from "@/components/contact/contact-inquiry";
import { SectionReveal } from "@/components/home/section-reveal";
import { getOfficialWhatsAppHref, WhatsAppCta } from "@/components/whatsapp-cta";

const pageDescription = "Tell AmplifyWorld about your business, marketing goals or development project. Request a digital marketing consultation to explore a suitable strategy and next steps.";
const canonical = absolutePublicUrl("/contact");
export const metadata: Metadata = {
  title: { absolute: "Book a Digital Marketing Consultation | AmplifyWorld" }, description: pageDescription,
  ...(canonical ? { alternates: { canonical },
    openGraph: socialPreview("Book a Digital Marketing Consultation | AmplifyWorld", pageDescription, canonical),
    twitter: { title: "Book a Digital Marketing Consultation | AmplifyWorld", description: pageDescription } } : {})
};

const nextSteps = [
  { title: "We Review Your Inquiry", text: "We understand your business, requirements and goals." },
  { title: "We Connect With You", text: "We discuss your project and explore the right opportunities." },
  { title: "We Plan Your Growth Roadmap", text: "We shape a practical approach around your priorities." }
];

export default function ContactPage() {
  const inquiriesAvailable = process.env.NEXT_PUBLIC_INQUIRIES_ENABLED === "true" && Boolean(process.env.NEXT_PUBLIC_API_URL);
  const configuredPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim();
  const phone = configuredPhone && /^\+[1-9]\d{7,14}$/.test(configuredPhone) ? configuredPhone : null;
  const whatsappAvailable = Boolean(getOfficialWhatsAppHref(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER));

  return (
    <main className="contact-page">
      <StructuredData data={marketingWebPage("/contact", "Book a Digital Marketing Consultation | AmplifyWorld", pageDescription)} />
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="content-shell contact-hero-grid">
          <div className="contact-hero-copy">
            <p className="eyebrow">Let’s connect</p>
            <h1 id="contact-title">Book a Digital Marketing <span className="gradient-text">Consultation</span></h1>
            <p className="contact-intro">Request a digital marketing consultation with AmplifyWorld. Tell us your goals, project requirements, target location, budget and timeline. We can discuss marketing, websites and automation.</p>
            <div className="contact-actions">
              <WhatsAppCta label="Talk to Amplify World" />
              {phone && <a className="contact-secondary" href={`tel:${phone}`}>Call {phone}</a>}
              <a className="contact-secondary" href="#inquiry">{inquiriesAvailable ? "Send Your Inquiry" : "Prepare your inquiry"} <span aria-hidden="true">↓</span></a>
            </div>
            <p className="contact-availability">
              {inquiriesAvailable ? "Online inquiry submission requires a working, configured API." : "For a consultation, message us on WhatsApp with your business location and project."}
              {!whatsappAvailable && " WhatsApp will open once our verified business number is configured."}
            </p>
          </div>
          <div className="contact-art" aria-hidden="true">
            <Image src="/design/about/earth-beauty-1200.webp" alt="" width={1200} height={1200}
              className="contact-earth" priority sizes="(max-width: 639px) 82vw, 45vw" />
            <Image src="/design/scene/orbits.svg" alt="" width={800} height={600} className="contact-orbits" />
            <Image src="/design/scene/mountain-main-640.webp" alt="" width={640} height={480}
              className="contact-mountain" sizes="(max-width: 639px) 100vw, 50vw" />
            <Image src="/design/artwork/contact-envelope.svg" alt="" width={800} height={600}
              className="contact-envelope" />
            <p className="contact-art-caption">Your vision.<br />Our expertise.</p>
          </div>
        </div>
      </section>

      <div className="content-shell">
        <SectionReveal>
          <section className="contact-section" aria-labelledby="contact-choices-title">
            <div className="contact-section-heading" data-reveal>
              <div><p className="eyebrow">Start the conversation</p>
                <h2 id="contact-choices-title">Your Next Chapter<br /><span className="gradient-text">Starts Here.</span></h2></div>
              <p>Bring your ambitions. Let’s explore the possibilities together.</p>
            </div>
            <div className="contact-channels">
              <article className="contact-card contact-channel" data-reveal>
                <Image src="/design/icons/whatsapp.svg" alt="" width={32} height={32} className="contact-icon" />
                <div><h3>Talk on WhatsApp</h3>
                  <p>{whatsappAvailable ? "For a direct conversation about your goals." : "Our verified business WhatsApp number is not configured yet."}</p>
                  <WhatsAppCta label="Talk to Amplify World" className="contact-channel-cta" />
                </div>
              </article>
              <a className="contact-card contact-channel" href="#inquiry" data-reveal>
                <Image src="/design/icons/mail.svg" alt="" width={32} height={32} className="contact-icon" />
                <div><h3>Share Your Project</h3>
                  <p>Prepare your project details. {inquiriesAvailable ? "Send when the API confirms availability." : "Online submission is not open yet."}</p>
                  <span className="contact-text-link">View inquiry form <span aria-hidden="true">↓</span></span>
                </div>
              </a>
            </div>
          </section>
        </SectionReveal>

        <section className="contact-section contact-consultation" id="consultation" aria-labelledby="consultation-title">
          <div className="contact-card">
            <p className="eyebrow">Book a consultation</p>
            <h2 id="consultation-title">Let&apos;s discuss <span className="gradient-text">your growth.</span></h2>
            <p>Request a strategy conversation about your business, priorities and next steps. Our team can confirm an available time with you directly.</p>
            <div className="contact-actions">
              <WhatsAppCta label="Talk to Amplify World" intent="consultation" />
              <a className="contact-secondary" href="#inquiry">Share your requirements <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="contact-section contact-form-section" id="inquiry" aria-labelledby="inquiry-title">
          <div className="contact-grid">
            <ContactInquiry />
            <aside aria-labelledby="contact-next-title">
              <div className="contact-card contact-next">
                <p className="eyebrow">A simple process</p>
                <h2 id="contact-next-title">What Happens<br /><span className="gradient-text">Next?</span></h2>
                <p>Once inquiries open, this is how we plan to start the conversation.</p>
                <ol>{nextSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="contact-step-number" aria-hidden="true">0{index + 1}</span>
                    <div><h3>{step.title}</h3><p>{step.text}</p></div>
                  </li>
                ))}</ol>
              </div>
              <div className="contact-aside-note">
                <h3>Built around your business.</h3>
                <p>Strategic guidance. Connected expertise. A clear next step.</p>
                <p>Inquiry delivery requires the configured API. No email notification or response time is promised yet.</p>
              </div>
            </aside>
          </div>
        </section>

        <SectionReveal>
          <section className="contact-final-cta" aria-labelledby="contact-final-title" data-reveal>
            <h2 id="contact-final-title">Ready to <span className="gradient-text">Amplify</span> Your Business?</h2>
            <p>Let’s build a thoughtful path to growth through strategy, technology and marketing.</p>
            <div className="contact-actions">
              <WhatsAppCta label="Talk to Amplify World" />
              <Link className="contact-secondary" href="/work">Explore Our Work <span aria-hidden="true">↗</span></Link>
            </div>
            {!whatsappAvailable && <p className="contact-availability">WhatsApp is awaiting a verified business number.</p>}
          </section>
        </SectionReveal>
      </div>
    </main>
  );
}
