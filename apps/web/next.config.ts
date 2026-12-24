import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: { minimumCacheTTL: 86400 },
  async redirects() {
    return [
      { source: "/portfolio", destination: "/clients", permanent: true },
      { source: "/services/digital-marketing", destination: "/services", permanent: true },
      { source: "/services/performance-marketing", destination: "/services/paid-ads-lead-generation", permanent: true },
      { source: "/services/social-media-marketing", destination: "/services/social-media-video", permanent: true },
      { source: "/services/social-media-management", destination: "/services/social-media-video", permanent: true },
      { source: "/services/local-seo", destination: "/services/seo-local-search", permanent: true },
      { source: "/locations/prayagraj", destination: "/prayagraj", permanent: true },
      { source: "/case-studies", destination: "/work#case-studies", permanent: true }
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
      ]
    }, {
      source: "/admin/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
    }];
  }
};

export default nextConfig;
