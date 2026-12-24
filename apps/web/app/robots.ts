import type { MetadataRoute } from "next";
import { absolutePublicUrl, siteOrigin } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  if (!origin) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Public marketing pages are discoverable; exclude private and API paths.
      disallow: ["/admin", "/api"]
    },
    sitemap: absolutePublicUrl("/sitemap.xml") ?? undefined,
    host: origin.origin
  };
}
