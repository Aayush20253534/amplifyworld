import { absolutePublicUrl } from "./site";

export const serviceArea = [
  { "@type": "City", name: "Noida", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
  { "@type": "City", name: "Gurugram", alternateName: "Gurgaon", containedInPlace: { "@type": "State", name: "Haryana" } },
  { "@type": "City", name: "Delhi" },
  { "@type": "City", name: "Lucknow", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
  { "@type": "City", name: "Kanpur", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
  { "@type": "City", name: "Prayagraj", alternateName: "Allahabad", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } }
];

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
