export type ContactIntent = "consultation" | "general";
type EventName = "whatsapp_click" | "phone_click" | "generate_lead";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackContact(event: EventName, intent: ContactIntent) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, { contact_intent: intent, lead_source_page: window.location.pathname });
}
