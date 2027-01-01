"use client";

import { useEffect } from "react";
import { trackContact } from "@/lib/lead-events";
import { analyticsAllowed } from "@/lib/analytics-preferences";

export function SiteAnalytics() {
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
  return null;
}
