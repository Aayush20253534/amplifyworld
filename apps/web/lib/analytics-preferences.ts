export const analyticsPreferenceKey = "amplifyworld-analytics-preference";
export const analyticsPreferenceEvent = "amplifyworld:analytics-preference";

export function analyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try { return window.localStorage.getItem(analyticsPreferenceKey) === "allowed"; }
  catch { return false; }
}

export function saveAnalyticsPreference(allowed: boolean): boolean {
  try {
    window.localStorage.setItem(analyticsPreferenceKey, allowed ? "allowed" : "denied");
    window.dispatchEvent(new Event(analyticsPreferenceEvent));
    return true;
  } catch { return false; }
}
