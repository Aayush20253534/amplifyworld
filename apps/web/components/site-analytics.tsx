"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { ADS_CONVERSION_ID, trackContact } from "@/lib/lead-events";
import { analyticsAllowed, adsMeasurementAllowed, analyticsPreferenceEvent, analyticsPreferenceKey, adsMeasurementPreferenceKey } from "@/lib/analytics-preferences";

export function SiteAnalytics({ measurementId }: { measurementId?: string }) {
  const [scriptId, setScriptId] = useState<string>();
  const initialized = useRef(false);
  const configured = useRef(new Set<string>());
  useEffect(() => {
    if (window.location.hostname !== "www.amplifyworld.in") return;
    const sync = () => {
      const analytics = Boolean(measurementId && analyticsAllowed());
      const ads = adsMeasurementAllowed();
      if (measurementId) Object.assign(window, { ["ga-disable-" + measurementId]: !analytics });
      if (!initialized.current && !analytics && !ads) return;
      window.dataLayer = window.dataLayer || [];
      // Preserve Google's documented gtag command queue Arguments format.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = window.gtag || function(){window.dataLayer!.push(arguments);};
      const consent = { analytics_storage: analytics ? "granted" : "denied", ad_storage: ads ? "granted" : "denied", ad_user_data: ads ? "granted" : "denied", ad_personalization: "denied" };
      if (!initialized.current) {
        window.gtag("consent", "default", consent);
        window.gtag("js", new Date());
        initialized.current = true;
      } else {
        window.gtag("consent", "update", consent);
      }
      if (analytics && measurementId && !configured.current.has(measurementId)) {
        window.gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
        configured.current.add(measurementId);
      }
      if (ads && !configured.current.has(ADS_CONVERSION_ID)) {
        window.gtag("config", ADS_CONVERSION_ID, { allow_ad_personalization_signals: false });
        configured.current.add(ADS_CONVERSION_ID);
      }
      if (analytics || ads) setScriptId(previous => previous ?? (analytics ? measurementId : ADS_CONVERSION_ID));
    };
    const storage = (event: StorageEvent) => {
      if ([analyticsPreferenceKey, adsMeasurementPreferenceKey, null].includes(event.key)) sync();
    };
    sync();
    window.addEventListener(analyticsPreferenceEvent, sync);
    window.addEventListener("storage", storage);
    return () => { window.removeEventListener(analyticsPreferenceEvent, sync); window.removeEventListener("storage", storage); };
  }, [measurementId]);

  useEffect(() => {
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
  }, []);
  return scriptId ? <Script id="aw-google-tag" src={`https://www.googletagmanager.com/gtag/js?id=${scriptId}`} strategy="afterInteractive" /> : null;
}
