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
      // Allow crawlers to see the admin noindex directive; protect data via authorization.
      disallow: ["/api/"]
    },
    sitemap: absolutePublicUrl("/sitemap.xml") ?? undefined
  };
}
