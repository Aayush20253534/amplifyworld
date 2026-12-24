import type { Metadata } from "next";
import { WorkShowcase } from "@/components/portfolio/work-showcase";
import "./work.css";

export const metadata: Metadata = {
  title: "Work | Selected Projects",
  description: "Explore AmplifyWorld's published websites, social media, creative production, local search work and project studies.",
  robots: { index: false, follow: true }
};

export default function WorkPage() {
  return <WorkShowcase />;
}
