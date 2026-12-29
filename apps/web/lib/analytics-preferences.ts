export const analyticsPreferenceKey = "amplifyworld-analytics-preference";
export const adsMeasurementPreferenceKey = "amplifyworld-ads-measurement-preference";
export const analyticsPreferenceEvent = "amplifyworld:analytics-preference";

export function analyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try { return window.localStorage.getItem(analyticsPreferenceKey) === "allowed"; }
  catch { return false; }
}

export function saveAnalyticsPreference(allowed: boolean): boolean {
  try {
    window.localStorage.setItem(analyticsPreferenceKey, allowed ? "allowed" : "denied");
    window.dispatchEvent(new window.Event(analyticsPreferenceEvent));
    return true;
  } catch { return false; }
}

export function adsMeasurementAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try { return window.localStorage.getItem(adsMeasurementPreferenceKey) === "allowed"; }
  catch { return false; }
}

export function saveAdsMeasurementPreference(allowed: boolean): boolean {
  try {
    window.localStorage.setItem(adsMeasurementPreferenceKey, allowed ? "allowed" : "denied");
    window.dispatchEvent(new window.Event(analyticsPreferenceEvent));
    return true;
  } catch { return false; }
}
