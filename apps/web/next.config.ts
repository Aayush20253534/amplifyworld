import type { NextConfig } from "next";

// Baseline enforced CSP, compatible with static App Router hydration.
const apiOrigins = [process.env.NEXT_PUBLIC_API_URL, process.env.NEXT_PUBLIC_ADMIN_OIDC_TOKEN_URL].flatMap(value => {
  try { const u = new URL(value ?? ""); return u.protocol === "https:" && !u.username && !u.password ? [u.origin] : []; } catch { return []; }
});
const development = process.env.NODE_ENV === "development";
const policy = [
  "default-src 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'none'",
  "frame-src 'none'", "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com" + (development ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:", "media-src 'self' blob:", "worker-src 'self' blob:",
  "connect-src 'self' https://formsubmit.co https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com " + apiOrigins.join(" ") + (development ? " ws: http://localhost:* http://127.0.0.1:*" : "")
].join("; ");
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: { minimumCacheTTL: 86400, qualities: [30, 45, 65, 75] },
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
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: policy },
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
