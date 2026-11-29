import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { absolutePublicUrl, marketingWebPage } from "@/lib/site";
import { serviceArea, socialPreview } from "@/lib/search";
import { getOfficialWhatsAppHref } from "@/components/whatsapp-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HomeSections } from "@/components/home/home-sections";

const title = "AmplifyWorld | Marketing, Websites & Business Automation";
const description = "Meet AmplifyWorld, the Prayagraj team behind local search, paid campaigns, social content, websites and CRM workflows for business owners.";
const url = absolutePublicUrl("/");
export const metadata: Metadata = {
  title: { absolute: title }, description,
  ...(url === "https://www.amplifyworld.in/" ? {
    verification: { other: { "msvalidate.01": "CEBCA949DDA5ADD8F70A04931EC05CE9" } }
  } : {}),
  ...(url ? { alternates: { canonical: url }, openGraph: socialPreview(title, description, url),
    twitter: { title, description } } : {})
};
const webGraph: Record<string, unknown> | null = url ? {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": ["Organization", "LocalBusiness"], "@id": url + "#organization",
      name: "AmplifyWorld", url, description, areaServed: serviceArea,
      sameAs: ["https://www.instagram.com/amplifyworld.official"],
      contactPoint: { "@type": "ContactPoint", contactType: "sales",
        url: getOfficialWhatsAppHref(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.split("?")[0] },
      logo: new URL("/design/brand/logo-compact.webp", url).href },
    { "@type": "WebSite", "@id": url + "#website", name: "AmplifyWorld", url,
      publisher: { "@id": url + "#organization" }, inLanguage: "en" },
    { ...marketingWebPage("/", title, description), about: { "@id": url + "#organization" } }
  ]
} : null;
export default function Home() {
  return (
    <main className="home-page">
      <StructuredData data={webGraph} />
      <HomeHero />
      <HomeSections />
    </main>
  );
}
