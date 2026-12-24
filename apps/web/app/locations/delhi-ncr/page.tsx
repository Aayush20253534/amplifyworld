import { SeoLandingPage, landingMetadata } from "@/components/seo-landing-page";
import { getSeoLanding } from "@/lib/seo-landing-pages";
const page=getSeoLanding("/locations/delhi-ncr")!;
export const metadata=landingMetadata(page);
export default function DelhiNcrPage(){return <SeoLandingPage page={page}/>;}
