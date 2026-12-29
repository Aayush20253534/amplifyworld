import { analyticsAllowed, adsMeasurementAllowed } from "./analytics-preferences";
export type ContactIntent = "consultation" | "general";
type EventName = "whatsapp_click" | "phone_click" | "generate_lead";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackContact(event: EventName, intent: ContactIntent) {
  if (typeof window === "undefined" || !window.gtag || !analyticsAllowed()) return;
  try { window.gtag("event", event, { contact_intent: intent, lead_source_page: window.location.pathname }); }
  catch { /* Measurement must never prevent inquiry confirmation. */ }
}

// Public Google Ads conversion identifiers from the account's Website lead tag.
export const ADS_CONVERSION_ID = "AW-18526402905";
export const ADS_WEBSITE_LEAD = "AW-18526402905/PRCJCPS68NYdENnyiYJF";

export function trackAdsWebsiteLead() {
  if (typeof window === "undefined" || !window.gtag || !adsMeasurementAllowed()) return;
  if (window.location.hostname !== "www.amplifyworld.in") return;
  // This event has no contact fields, email addresses, names or phone numbers.
  try { window.gtag("event", "conversion", { send_to: ADS_WEBSITE_LEAD }); }
  catch { /* Measurement must never prevent inquiry confirmation. */ }
}
