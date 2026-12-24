import { notFound } from "next/navigation";
import { SeoLandingPage, landingMetadata } from "@/components/seo-landing-page";
import { getSeoLanding, industryLandings } from "@/lib/seo-landing-pages";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return industryLandings.map(p=>({slug:p.path.split("/").pop()!}));}
async function resolve({params}:Props){return getSeoLanding("/industries/"+(await params).slug)??notFound();}
export async function generateMetadata(props:Props){return landingMetadata(await resolve(props));}
export default async function IndustryPage(props:Props){return <SeoLandingPage page={await resolve(props)}/>;}
