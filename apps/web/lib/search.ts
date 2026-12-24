import { absolutePublicUrl } from "./site";

export const serviceArea = [{ "@type": "Place", name: "Delhi NCR" }, {
  "@type": "City", name: "Prayagraj", alternateName: "Allahabad",
  containedInPlace: { "@type": "State", name: "Uttar Pradesh", containedInPlace: { "@type": "Country", name: "India" } }
}, { "@type": "Country", name: "India" }];

export function socialPreview(title: string, description: string, url: string) {
  return {
    title, description, url, siteName: "AmplifyWorld", locale: "en_IN", type: "website" as const,
    images: [{ url: new URL("/design/about/earth-beauty-1200.webp", url).href, alt: "AmplifyWorld violet Earth illustration" }]
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  if (!absolutePublicUrl("/")) return null;
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: absolutePublicUrl(path)
    }))
  };
}
