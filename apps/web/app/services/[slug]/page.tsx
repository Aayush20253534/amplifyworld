import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { portfolioProjects } from "@/components/portfolio/portfolio-data";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { breadcrumbs, serviceArea, socialPreview } from "@/lib/search";
import { serviceGuides } from "@/lib/service-guides";
import { absolutePublicUrl } from "@/lib/site";
import "../guides.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return serviceGuides.map(({ slug }) => ({ slug }));
}

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return serviceGuides.find(guide => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, seoTitle, slug, description } = await getGuide(props);
  const url = absolutePublicUrl("/services/" + slug);
  return { title: seoTitle ?? title, description, ...(url && { alternates: { canonical: url }, openGraph: socialPreview((seoTitle ?? title) + " | AmplifyWorld", description, url), twitter: { title: (seoTitle ?? title) + " | AmplifyWorld", description } }) };
}

export default async function ServicePage(props: Props) {
  const guide = await getGuide(props);
  const inquiriesOpen = process.env.NEXT_PUBLIC_INQUIRIES_ENABLED === "true" && Boolean(process.env.NEXT_PUBLIC_API_URL);
  const path = "/services/" + guide.slug;
  const url = absolutePublicUrl(path);
  const root = absolutePublicUrl("/");
  const trail = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: guide.name, path }];
  return <main className="content-shell guide-page">
    <StructuredData data={breadcrumbs(trail)} />
    <StructuredData data={url && root ? {
      "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
      url, name: guide.name, description: guide.description, serviceType: guide.name,
      provider: { "@id": root + "#organization" }, areaServed: serviceArea
    } : null} />
    <nav className="guide-trail" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/services">Services</Link>
      <span aria-hidden="true">/</span><span aria-current="page">{guide.name}</span>
    </nav>
    <header>
      <h1>{guide.title}</h1>
      <p className="guide-intro">{guide.introduction}</p>
    </header>
    <section aria-labelledby="deliverables">
      <h2 id="deliverables">What our {guide.name.toLowerCase()} work includes</h2>
      <div className="guide-grid">{guide.work.map(([heading, text]) => <article className="guide-card" key={heading}>
        <h3>{heading}</h3><p>{text}</p>
      </article>)}</div>
    </section>
    <section className="guide-example"><h2>{guide.example[0]}</h2><p>{guide.example[1]}</p></section>
    {guide.slug === "website-development" && <section aria-labelledby="published-work">
      <h2 id="published-work">Two websites from our published client work</h2>
      <div className="guide-grid">{portfolioProjects.filter(project => project.id === "style-club" || project.id === "casa-de-grande").map(project =>
        <article className="guide-card" key={project.id}>
          <h3>{project.title}</h3><p>{project.objective}</p>
          <a href={project.websiteUrl}>Visit {project.title}</a>
        </article>
      )}</div>
      <p><Link href="/clients#client-work">View the project details in our client showcase</Link></p>
    </section>}
    <section aria-labelledby="questions"><h2 id="questions">Questions about {guide.name.toLowerCase()}</h2>
      {guide.faqs.map(([question, answer]) => <details className="guide-question" key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
    </section>
    <section><h2>Discuss your {guide.name.toLowerCase()} project</h2>
      <p>Share your business location, current setup and the customer action you want to improve.</p>
      <div className="guide-actions"><WhatsAppCta label="Talk to Amplify World" intent="consultation" /><Link href={inquiriesOpen ? "/contact#consultation" : "/contact"}>{inquiriesOpen ? "Consultation enquiry" : "Contact options"}</Link></div>
    </section>
    <section><h2>Services that complement {guide.name.toLowerCase()}</h2><div className="guide-grid">{serviceGuides.filter(item=>item.slug!==guide.slug).map(item=><article className="guide-card" key={item.slug}><h3><Link href={"/services/"+item.slug}>{item.name}</Link></h3><p>{item.description}</p></article>)}</div><p><Link href="/industries/startups">Startups</Link> · <Link href="/industries/ecommerce">Ecommerce brands</Link> · <Link href="/industries/b2b">B2B businesses</Link> · <Link href="/pricing">Pricing and packages</Link></p><p><Link href="/prayagraj">Digital marketing for Prayagraj businesses</Link> · <Link href="/locations/delhi-ncr">Digital marketing for Delhi NCR</Link> · <Link href="/locations/uttar-pradesh">Digital marketing for Lucknow and Kanpur</Link></p></section>
  </main>;
}
