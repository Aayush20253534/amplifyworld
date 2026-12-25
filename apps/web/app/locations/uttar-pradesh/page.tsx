import { SeoLandingPage, landingMetadata } from "@/components/seo-landing-page";
import { getSeoLanding } from "@/lib/seo-landing-pages";
const page=getSeoLanding("/locations/uttar-pradesh")!;
export const metadata=landingMetadata(page);
export default function UttarPradeshPage(){return <SeoLandingPage page={page}/>;}
