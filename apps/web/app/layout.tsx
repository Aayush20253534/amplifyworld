import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingChat } from "@/components/floating-chat";
import { PageTransition } from "@/components/page-transition";
import { siteOrigin } from "@/lib/site";
import { SiteAnalytics } from "@/components/site-analytics";
import { googleTagBootstrap } from "@/lib/google-tag-bootstrap";
import "./globals.css";

const jakarta = localFont({
  src: "../public/design/fonts/PlusJakartaSans-Variable.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap"
});

const origin = siteOrigin();
const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim();
export const metadata: Metadata = {
  title: { default: "Digital Marketing Agency in India | AmplifyWorld", template: "%s | AmplifyWorld" },
  description: "AmplifyWorld helps startups, ecommerce brands and businesses grow with SEO, paid media, branding, websites and AI automation.",
  metadataBase: origin ?? undefined,
  icons: {
    icon: [{ url: "/design/brand/favicon.png", type: "image/png", sizes: "144x144" }],
    shortcut: "/design/brand/favicon.png",
    apple: [{ url: "/design/brand/favicon.png", sizes: "144x144", type: "image/png" }]
  },
  robots: { index: Boolean(origin), follow: Boolean(origin) },
  ...(origin ? {
    openGraph: {
      siteName: "AmplifyWorld", locale: "en_IN", type: "website" as const,
      images: [{ url: new URL("/design/about/earth-beauty-1200.webp", origin).href,
        alt: "AmplifyWorld original Earth and violet brand illustration" }]
    },
    twitter: { card: "summary_large_image" as const }
  } : {})
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>{origin && <script id="aw-google-tag-bootstrap" dangerouslySetInnerHTML={{ __html: googleTagBootstrap(measurementId) }} />}</head>
      <body className={jakarta.variable}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
        <FloatingChat />
        {origin && <SiteAnalytics />}
      </body>
    </html>
  );
}
