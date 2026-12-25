import Image from "next/image";
import Link from "next/link";
import { getOfficialWhatsAppHref } from "./whatsapp-cta";
import { clientWork } from "./portfolio/client-work-data";
import { CookiePreferences } from "./cookie-preferences";
import "./site-footer.css";

function approvedUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

const explore = [
  { title: "Branding", href: "/branding" },
  { title: "Digital & Performance", href: "/services" },
  { title: "Sample Work", href: "/work" },
  { title: "Our Clients", href: "/clients" },
  { title: "Pricing & Packages", href: "/pricing" },
  { title: "Agency FAQs", href: "/faq" }
];
const company = [
  { title: "Industries We Serve", href: "/about#industries" },
  { title: "Who We Are", href: "/about#who-we-are" },
  { title: "Our Leadership", href: "/about#leadership" },
  { title: "How We Work", href: "/about#how-we-work" },
  { title: "Delhi NCR Services", href: "/locations/delhi-ncr" },
  { title: "Lucknow & Kanpur Services", href: "/locations/uttar-pradesh" }
];

function SocialIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    {name === "LinkedIn" && <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.5 6v9h3V9h-3ZM8 5.3a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM11 9v9h3v-4.8c0-2.4 3-2.6 3 0V18h3v-5.6c0-4.5-4.7-4.3-6-2V9h-3Z" fillRule="evenodd" />}
    {name === "Instagram" && <><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.4" cy="6.9" r="1.15" /></>}
    {name === "Facebook" && <path d="M12 2a10 10 0 0 0-1.6 19.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.8 3.7-3.8 1 0 2 .2 2.3.2v2.6h-1.5c-1.2 0-1.4.6-1.4 1.4V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2Z" />}
    {name === "YouTube" && <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2 12c0 1.7.1 3.3.4 4.8a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12c0-1.7-.1-3.3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />}
  </svg>;
}

export function SiteFooter() {
  const whatsapp = getOfficialWhatsAppHref(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
  const whatsappNumber = whatsapp ? new URL(whatsapp).pathname.replace("/", "") : null;
  const whatsappLabel = whatsappNumber?.startsWith("91") && whatsappNumber.length === 12
    ? "+91 " + whatsappNumber.slice(2) : whatsappNumber ? "+" + whatsappNumber : null;
  const phone = process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim();
  const email = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
  const publicPhone = phone && /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
  const publicEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
  // Only show formal partner credentials after the owner supplies the official
  // badges and current public partner profiles. Never derive partner status
  // from using the advertising products.
  const googlePartnerProfile = approvedUrl(process.env.NEXT_PUBLIC_GOOGLE_PARTNER_PROFILE);
  const metaPartnerProfile = approvedUrl(process.env.NEXT_PUBLIC_META_PARTNER_PROFILE);
  const googlePartnerBadge = process.env.NEXT_PUBLIC_GOOGLE_PARTNER_BADGE;
  const metaPartnerBadge = process.env.NEXT_PUBLIC_META_PARTNER_BADGE;
  const isLocalBadge = (value: string | undefined) => !!value && /^\/design\/partners\/[a-zA-Z0-9._-]+\.(?:svg|png|webp)$/.test(value);
  const recognisedPartners = Boolean(googlePartnerProfile && metaPartnerProfile && isLocalBadge(googlePartnerBadge) && isLocalBadge(metaPartnerBadge));
  const privacy = approvedUrl(process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL);
  const terms = approvedUrl(process.env.NEXT_PUBLIC_TERMS_URL);
  const socials = [
    { name: "LinkedIn", href: approvedUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { name: "Instagram", href: "https://www.instagram.com/amplifyworld.official" },
    { name: "Facebook", href: "https://www.facebook.com/share/p/1Ba7V3X2Gx/" },
    { name: "YouTube", href: approvedUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL) }
  ];
  return (
    <footer className="site-footer aw-footer">
      <section className="aw-footer-proof" aria-label="AmplifyWorld at a glance">
        <div className="content-shell aw-footer-proof-inner">
          <div className="aw-proof-item">
            <p className="aw-proof-label">Our Approach</p>
            <div className="aw-proof-detail">
              <span className="aw-proof-symbol"><Image src="/design/icons/growth.svg" alt="" width={26} height={26} /></span>
              <div><strong>Integrated Business Growth</strong><span>Strategy · Creative · Technology</span></div>
            </div>
          </div>
          <div className="aw-proof-item">
            <p className="aw-proof-label">Recognised Partner</p>
            <div className="aw-platforms aw-platform-logos">
              {recognisedPartners && googlePartnerProfile && metaPartnerProfile && googlePartnerBadge && metaPartnerBadge ? <>
                <a className="aw-platform-badge" href={googlePartnerProfile} target="_blank" rel="noopener noreferrer"><Image src={googlePartnerBadge} alt="Google Partner" width={140} height={60} unoptimized /></a>
                <a className="aw-platform-badge" href={metaPartnerProfile} target="_blank" rel="noopener noreferrer"><Image src={metaPartnerBadge} alt="Meta Business Partner" width={118} height={60} unoptimized /></a>
              </> : <>
                <Link className="aw-platform-google" href="/services#performance" aria-label="Google Ads services">
                  <Image src="/design/brand/platform-googleads.svg" alt="Google Ads" title="Google Ads" width={32} height={32} />
                  <span><span className="aw-platform-google-name">Google</span><strong>Ads</strong></span>
                </Link>
                <Link className="aw-platform-meta" href="/services#performance" aria-label="Meta Ads services">
                  <span className="aw-platform-meta-brand"><Image src="/design/brand/platform-meta.svg" alt="" width={27} height={27} /><strong>Meta</strong></span>
                  <span className="aw-platform-meta-caption">Ads</span>
                </Link>
              </>}
            </div>
          </div>
          <div className="aw-proof-item">
            <p className="aw-proof-label">Featured Client Work</p>
            <div className="aw-proof-detail">
              <span className="aw-proof-symbol"><Image src="/design/icons/partnership.svg" alt="" width={26} height={26} /></span>
              <div><strong>{clientWork.length} Featured Client Showcases</strong><Link href="/work">Explore our published projects <span aria-hidden="true">→</span></Link></div>
            </div>
          </div>
        </div>
      </section>
      <div className="content-shell">
        <div className="aw-footer-grid">
          <div className="aw-footer-brand">
            <Link href="/" className="aw-footer-logo" aria-label="AmplifyWorld homepage">
              <Image src="/design/brand/logo-emblem.webp" alt="AmplifyWorld emblem" title="AmplifyWorld" width={60} height={60} sizes="60px" />
              <span className="sr-only">AmplifyWorld homepage</span>
            </Link>
            <p>An integrated marketing, creative and technology agency. We bring together strategy, digital experiences and execution to help ambitious businesses grow.</p>
            <p className="aw-follow-label">Follow Us</p>
            <nav className="aw-footer-social" aria-label="Social media">
              {socials.map(social => social.href ?
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name + " (opens in a new tab)"} title={social.name}><SocialIcon name={social.name} /><span className="sr-only">{social.name}</span></a> :
                <span key={social.name} className="aw-social-unavailable" aria-label={social.name + " profile not published"} title={social.name + " profile not published"} role="img"><SocialIcon name={social.name} /></span>)}
            </nav>
          </div>
          <nav className="aw-footer-column" aria-label="Explore">
            <p className="aw-footer-heading">Explore</p>
            {explore.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}
          </nav>
          <nav className="aw-footer-column" aria-label="Company">
            <p className="aw-footer-heading">Company</p>
            {company.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}
          </nav>
          <div className="aw-footer-column aw-footer-contact">
            <p className="aw-footer-heading">Contact</p>
            {publicPhone && <a href={"tel:" + publicPhone}>{publicPhone}</a>}
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-contact-intent="general">{whatsappLabel} <span className="aw-contact-note">(WhatsApp)</span></a>}
            {publicEmail && <a href={"mailto:" + publicEmail}>{publicEmail}</a>}
            <p className="aw-contact-note">Service markets: Delhi NCR, Lucknow, Kanpur and Prayagraj, India.</p>
            <Link href="/contact#consultation">Book a Consultation <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="aw-footer-bottom">
          <nav aria-label="Legal and help" className="aw-footer-legal">
            <Link href="/services#services-faq-title">FAQs</Link>
            <Link href="/sitemap">Sitemap</Link>
            {privacy ? <a href={privacy}>Privacy Policy</a> : <span title="Approved privacy policy not yet published">Privacy Policy</span>}
            <CookiePreferences />
            {terms ? <a href={terms}>Terms &amp; Conditions</a> : <span title="Approved terms not yet published">Terms &amp; Conditions</span>}
          </nav>
          <small>© {new Date().getFullYear()} AmplifyWorld. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
