"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { trackContact } from "@/lib/lead-events";
import { analyticsAllowed, analyticsPreferenceEvent, analyticsPreferenceKey } from "@/lib/analytics-preferences";

export function SiteAnalytics({ measurementId }: { measurementId: string }) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const sync = () => {
      const next = analyticsAllowed();
      // GA's supported opt-out flag stops collection even after the script has loaded.
      Object.assign(window, { ["ga-disable-" + measurementId]: !next });
      window.gtag?.("consent", "update", { analytics_storage: next ? "granted" : "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      setAllowed(next);
    };
    const storage = (event: StorageEvent) => { if (event.key === analyticsPreferenceKey || event.key === null) sync(); };
    sync();
    window.addEventListener(analyticsPreferenceEvent, sync);
    window.addEventListener("storage", storage);
    return () => { window.removeEventListener(analyticsPreferenceEvent, sync); window.removeEventListener("storage", storage); };
  }, [measurementId]);
  useEffect(() => {
    if (!allowed) return;
    function trackLink(event: MouseEvent) {
      if (!analyticsAllowed() || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const intent = link.dataset.contactIntent === "consultation" ? "consultation" : "general";
      if (link.protocol === "https:" && link.hostname === "wa.me") trackContact("whatsapp_click", intent);
      if (link.protocol === "tel:") trackContact("phone_click", intent);
    }
    document.addEventListener("click", trackLink, true);
    return () => document.removeEventListener("click", trackLink, true);
  }, [allowed]);

  if (!allowed) return null;
  return <>
    <Script id="aw-ga-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
      window.gtag('consent', 'default', {analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});
      window.gtag('js', new Date());
      window.gtag('config', '${measurementId}', {allow_google_signals: false, allow_ad_personalization_signals: false});
    `}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
  </>;
}
