export const workFilters = ["All work", "Video & Social", "Websites", "SEO & GEO"] as const;
export type WorkFilter = (typeof workFilters)[number];

export type ClientWork = {
  id: string;
  name: string;
  industry: string;
  summary: string;
  services: readonly string[];
  filters: readonly Exclude<WorkFilter, "All work">[];
  poster?: string;
  posterAlt?: string;
  website?: string;
  instagram?: string;
  video?: { title: string; src: string; link: string };
  results?: readonly { label: string; value: string; period: string; source: string }[];
};

export const clientWork: readonly ClientWork[] = [
  {
    id: "style-club", name: "Style Club", industry: "Fashion retail · Prayagraj",
    summary: "Fashion creatives and a storefront that brings collections together in one place.",
    services: ["Social creative", "Website"], filters: ["Video & Social", "Websites"],
    poster: "/portfolio/style-club.webp", website: "https://www.styleclub.fashion/",
    instagram: "https://www.instagram.com/style_club_prayagraj/"
  },
  {
    id: "mealoney", name: "Mealoney Perfumes", industry: "Fragrance",
    summary: "Social media management for a fragrance brand.",
    services: ["Social media management"], filters: ["Video & Social"],
    poster: "https://mealoney.com/wp-content/themes/mealoney-v2/assets/img/bottles/velora-720.webp",
    posterAlt: "Mealoney Velora perfume bottle", website: "https://mealoney.com/",
    instagram: "https://www.instagram.com/the.mealoney/"
  },
  {
    id: "rouche-cafe", name: "Rouché Café", industry: "Café · Prayagraj",
    summary: "A café website and local search work to help people find the café and plan a visit.",
    services: ["Website", "Local SEO"], filters: ["Websites", "SEO & GEO"],
    poster: "https://www.rouchecafe.com/images/cafe/exterior.webp",
    posterAlt: "Rouché Café exterior in Prayagraj", website: "https://www.rouchecafe.com/", instagram: "https://www.instagram.com/therouchecafe/"
  },
  {
    id: "la-vida", name: "La Vida", industry: "Rooftop restaurant · Prayagraj",
    summary: "Social creative built around the food and rooftop setting at CASA.",
    services: ["Social creative"], filters: ["Video & Social"],
    instagram: "https://www.instagram.com/lavida_restro/"
  },
  {
    id: "barcode-varanasi", name: "Barcode Varanasi", industry: "Bar & restaurant · Varanasi",
    summary: "Venue-led social creative and a website with a clear path to table reservations.",
    services: ["Social creative", "Website"], filters: ["Video & Social", "Websites"],
    poster: "/portfolio/bar-code.webp", website: "https://www.thebarcode.in/",
    video: { title: "Barcode Varanasi venue preview", src: "https://www.thebarcode.in/assets/hero/finale-loop.mp4", link: "https://www.thebarcode.in/assets/hero/finale-loop.mp4" }
  },
  {
    id: "casa-hotel", name: "CASA Hotel", industry: "Hospitality · Prayagraj",
    summary: "A hotel website that puts the property and the path to booking up front.",
    services: ["Website", "Visual storytelling"], filters: ["Websites"],
    poster: "/portfolio/casa-de-grande.webp", website: "https://www.thecasahotel.in/"
  },
  {
    id: "fish-pond-aquarium", name: "Fish Pond Aquarium", industry: "Aquarium retail",
    summary: "Client work for a local aquarium business.",
    services: [], filters: []
  },
  {
    id: "ab-hunger-station", name: "AB Hunger Station", industry: "Restaurant · Prayagraj",
    summary: "Client work for a local restaurant.",
    services: [], filters: []
  }
];
