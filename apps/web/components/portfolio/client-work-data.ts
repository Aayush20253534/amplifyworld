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
    website: "https://www.styleclub.fashion/",
    instagram: "https://www.instagram.com/style_club_prayagraj/",
    poster: "/portfolio/reels/style.webp",
    posterAlt: "Still from the Style Club fashion reel",
    video: { title: "Style Club fashion reel", src: "/portfolio/reels/style.mp4", link: "https://www.instagram.com/style_club_prayagraj/reel/DgxvpmgispI/" }
  },
  {
    id: "mealoney", name: "Mealoney Perfumes", industry: "Fragrance",
    summary: "Social media management for a fragrance brand.",
    services: ["Social media management"], filters: ["Video & Social"],
    website: "https://mealoney.com/",
    instagram: "https://www.instagram.com/the.mealoney/",
    poster: "/portfolio/reels/mealoney.webp",
    posterAlt: "Still from the Mealoney Perfumes fragrance reel",
    video: { title: "Mealoney Perfumes fragrance reel", src: "/portfolio/reels/mealoney.mp4", link: "https://www.instagram.com/the.mealoney/reel/DgsS0Y-TNx1/" }
  },
  {
    id: "rouche-cafe", name: "Rouché Café", industry: "Café · Prayagraj",
    summary: "A café website and local search work to help people find the café and plan a visit.",
    services: ["Website", "Local SEO"], filters: ["Video & Social", "Websites", "SEO & GEO"],
    website: "https://www.rouchecafe.com/", instagram: "https://www.instagram.com/therouchecafe/",
    poster: "/portfolio/reels/rouche.webp",
    posterAlt: "Still from the Rouché Café coffee-date reel",
    video: { title: "Rouché Café coffee-date reel", src: "/portfolio/reels/rouche.mp4", link: "https://www.instagram.com/therouchecafe/reel/DgjpoxBAf-X/" }
  },
  {
    id: "la-vida", name: "La Vida", industry: "Rooftop restaurant · Prayagraj",
    summary: "Social creative built around the food and rooftop setting at CASA.",
    services: ["Social creative"], filters: ["Video & Social"],
    instagram: "https://www.instagram.com/lavida_restro/",
    poster: "/portfolio/reels/lavida.webp",
    posterAlt: "Still from the La Vida event and rooftop reel",
    video: { title: "La Vida event and rooftop reel", src: "/portfolio/reels/lavida.mp4", link: "https://www.instagram.com/lavida_restro/reel/DgwwyowOW_s/" }
  },
  {
    id: "barcode-varanasi", name: "Barcode Varanasi", industry: "Bar & restaurant · Varanasi",
    summary: "Venue-led social creative and a website with a clear path to table reservations.",
    services: ["Social creative", "Website"], filters: ["Video & Social", "Websites"],
    website: "https://www.thebarcode.in/",
    instagram: "https://www.instagram.com/barcodevaranasi/",
    poster: "/portfolio/reels/barcode.webp",
    posterAlt: "Still from the Barcode Varanasi rooftop dining reel",
    video: { title: "Barcode Varanasi rooftop dining reel", src: "/portfolio/reels/barcode.mp4", link: "https://www.instagram.com/barcodevaranasi/reel/Dgpf4avyyOV/" }
  },
  {
    id: "casa-hotel", name: "CASA Hotel", industry: "Hospitality · Prayagraj",
    summary: "A hotel website that puts the property and the path to booking up front.",
    services: ["Website", "Visual storytelling"], filters: ["Video & Social", "Websites"],
    website: "https://www.thecasahotel.in/",
    poster: "/portfolio/reels/casa.webp",
    posterAlt: "Still from the CASA Hotel property tour reel",
    video: { title: "CASA Hotel property tour reel", src: "/portfolio/reels/casa.mp4", link: "https://www.instagram.com/lavida_restro/reel/DgnxaRCOAP0/" }
  },
  {
    id: "fish-pond-aquarium", name: "Fish Pond Aquarium", industry: "Aquarium retail",
    summary: "A store walkthrough showcasing aquarium supplies, displays and fish care.",
    services: ["Social creative"], filters: ["Video & Social"],
    instagram: "https://www.instagram.com/fishpondaquarium/",
    poster: "/portfolio/reels/fish.webp",
    posterAlt: "Still from the Fish Pond Aquarium store reel",
    video: { title: "Fish Pond Aquarium store reel", src: "/portfolio/reels/fish.mp4", link: "https://www.instagram.com/fishpondaquarium/reel/Dgxxi3MzpP8/" }
  },
  {
    id: "ab-hunger-station", name: "AB Hunger Station", industry: "Restaurant · Prayagraj",
    summary: "A venue reel showcasing the restaurant and its celebration spaces.",
    services: ["Social creative"], filters: ["Video & Social"],
    instagram: "https://www.instagram.com/ab_hunger_station/",
    poster: "/portfolio/reels/hunger.webp",
    posterAlt: "Still from the AB Hunger Station venue reel",
    video: { title: "AB Hunger Station venue reel", src: "/portfolio/reels/hunger.mp4", link: "https://www.instagram.com/ab_hunger_station/reel/Dg4nI1WNL3P/" }
  },
  {
    id: "vriddhi-interior", name: "Vriddhi Interior Designer", industry: "Interior design · Prayagraj",
    summary: "A scroll-led website for the studio’s residential and commercial interiors, including Bakers Gallery.",
    services: ["Website"], filters: ["Video & Social", "Websites"],
    website: "https://vriddhi-interior-design.vercel.app/",
    instagram: "https://www.instagram.com/vriddhi_interior/",
    poster: "/portfolio/vriddhi-interior.webp",
    posterAlt: "Warm living room with circular ceiling lighting, from Vriddhi’s residence showcase",
    video: { title: "Vriddhi residential interiors preview", src: "/portfolio/reels/vriddhi.mp4", link: "https://www.instagram.com/p/DgAx-oITwuM/" }
  }
];
