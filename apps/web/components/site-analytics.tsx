"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackContact } from "@/lib/lead-events";

export function SiteAnalytics({ measurementId }: { measurementId: string }) {
  useEffect(() => {
    function trackLink(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const intent = link.dataset.contactIntent === "consultation" ? "consultation" : "general";
      if (link.protocol === "https:" && link.hostname === "wa.me") trackContact("whatsapp_click", intent);
      if (link.protocol === "tel:") trackContact("phone_click", intent);
    }
    document.addEventListener("click", trackLink, true);
    return () => document.removeEventListener("click", trackLink, true);
  }, []);

  // One Google tag owns page views. GA4 enhanced measurement handles browser history.
  return <>
    <Script id="aw-ga-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
      window.gtag('js', new Date());
      window.gtag('config', '${measurementId}', {allow_google_signals: false, allow_ad_personalization_signals: false});
    `}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
  </>;
}
