import { entityGraph } from "@/lib/entity-graph";
import { absolutePublicUrl } from "@/lib/site";
import { socialPreview } from "@/lib/search";
import { StructuredData } from "@/components/structured-data";
import type { Metadata } from "next";
import { WorkShowcase } from "@/components/portfolio/work-showcase";
import "./work.css";

const title="Digital Marketing & Development Portfolio";
const description="Explore AmplifyWorld’s marketing and development portfolio, including published websites, social media creative and project case studies.";
const canonical=absolutePublicUrl("/work");
export const metadata: Metadata = {title,description,...(canonical ? { alternates: { canonical }, openGraph: socialPreview(title+" | AmplifyWorld",description,canonical), twitter:{title:title+" | AmplifyWorld",description} } : {})};

export default function WorkPage() {
  return <><StructuredData data={entityGraph("/work",title,description)}/><WorkShowcase /></>;
}
