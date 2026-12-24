import { SeoLandingPage, landingMetadata } from "@/components/seo-landing-page";
import { getSeoLanding } from "@/lib/seo-landing-pages";
const page=getSeoLanding("/pricing")!;
export const metadata=landingMetadata(page);
export default function PricingPage(){return <SeoLandingPage page={page}/>;}
