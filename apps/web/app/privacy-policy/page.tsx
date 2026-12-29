import type { Metadata } from "next";
import { absolutePublicUrl } from "@/lib/site";

const canonical = absolutePublicUrl("/privacy-policy");
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AmplifyWorld collects, uses and protects information from website visitors and business inquiries.",
  ...(canonical ? { alternates: { canonical } } : {})
};

const sections = [
  ["Information we collect", "When you contact us or submit a website or advertising lead form, we may receive your name, email, phone number, company name, business location, budget, service interests and other details you choose to provide. Website visits may also generate technical information such as IP address, browser type and page interactions."],
  ["How we use information", "We use inquiry information to respond to requests, arrange consultations, understand business needs, prepare proposals, provide requested services, maintain security and meet applicable legal obligations. We may contact you by phone, email or WhatsApp in connection with your inquiry. You may ask us to stop marketing communications."],
  ["Google Ads and Meta Ads lead forms", "If you submit an AmplifyWorld lead form through Google Ads or Meta platforms, the platform processes your submission under its own privacy terms and makes the submitted details available to us. We use these details to follow up on your request and assess relevant services. Advertising platforms may separately process information for measurement and advertising according to their own policies and your platform settings."],
  ["Cookies and analytics", "Our website may use essential browser storage for functionality and preferences. Optional Google Analytics runs only when configured and enabled through the website's Cookie Preferences control. Optional Google Ads conversion measurement uses separate consent in Cookie Preferences to measure successful inquiries; personalised advertising is disabled and form contact fields are not sent to Google Ads by this feature. You may withdraw either preference at any time. Advertising platforms may use their own cookies or similar technologies; you can manage those through your browser and platform settings."],
  ["Sharing and service providers", "Information may be shared as needed with personnel and service providers supporting hosting, communications, analytics, advertising, inquiry management and service delivery, or where disclosure is required by law. Third-party services may process data in other jurisdictions under their own terms."],
  ["Retention and security", "We aim to retain personal information only as needed for the purposes described above, including ongoing business relationships and applicable legal requirements. We take reasonable steps to protect information, but no internet transmission or storage system can be guaranteed completely secure."],
  ["Your choices and rights", "Subject to applicable law, you may request access, correction or deletion of your personal information, withdraw consent where processing relies on it, or ask us to stop marketing communications. Contact us using the email below. We may need to verify your identity before acting on a request."],
  ["External links and updates", "Our website may link to third-party services, including Google, Meta and WhatsApp. Their privacy practices are governed by their own policies. We may update this notice as our services or applicable requirements change; the current version will be published on this page."]
] as const;

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="content-shell" style={{ maxWidth: 960, paddingTop: "clamp(48px, 8vw, 100px)", paddingBottom: 80 }}>
      <p className="eyebrow">Legal · Privacy</p>
      <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1.15 }}>Privacy <span className="gradient-text">Policy</span></h1>
      <p style={{ marginTop: 16, lineHeight: 1.8 }}>Effective date: 28 December 2026. This notice describes how AmplifyWorld handles personal information when you visit our website, contact us or submit an inquiry through our advertising campaigns.</p>
      {sections.map(([heading, body]) => <section key={heading} style={{ marginTop: 32 }}><h2 style={{ fontSize: "1.35rem", marginBottom: 10 }}>{heading}</h2><p style={{ lineHeight: 1.8 }}>{body}</p></section>)}
      <section style={{ marginTop: 32 }}><h2 style={{ fontSize: "1.35rem", marginBottom: 10 }}>Contact us</h2><p style={{ lineHeight: 1.8 }}>For privacy questions or requests, contact AmplifyWorld at <a style={{ textDecoration: "underline" }} href="mailto:contactus@amplifyworld.in">contactus@amplifyworld.in</a>.</p></section>
    </main>
  );
}
