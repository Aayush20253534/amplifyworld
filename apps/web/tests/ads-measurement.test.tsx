import assert from "node:assert/strict";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import { adsMeasurementAllowed, saveAdsMeasurementPreference, saveAnalyticsPreference } from "../lib/analytics-preferences";
import { ADS_WEBSITE_LEAD, trackAdsWebsiteLead, trackContact } from "../lib/lead-events";

test("Ads conversion requires separate explicit consent, the official domain, and sends only the conversion destination", () => {
  const win = new JSDOM("", { url: "https://www.amplifyworld.in/contact" }).window;
  const original = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", { value: win, configurable: true });
  const events: unknown[][] = [];
  Object.defineProperty(win, "gtag", { value: (...args: unknown[]) => events.push(args), configurable: true });
  try {
    assert.equal(adsMeasurementAllowed(), false);
    trackAdsWebsiteLead();
    assert.equal(events.length, 0);
    saveAnalyticsPreference(true);
    trackAdsWebsiteLead();
    assert.equal(events.length, 0);
    assert.equal(saveAdsMeasurementPreference(true), true);
    trackAdsWebsiteLead();
    assert.deepEqual(events, [["event", "conversion", { send_to: ADS_WEBSITE_LEAD }]]);
    saveAdsMeasurementPreference(false);
    trackAdsWebsiteLead();
    assert.equal(events.length, 1);
    saveAnalyticsPreference(false);
    trackContact("generate_lead", "general");
    assert.equal(events.length, 1);
  } finally {
    if (original) Object.defineProperty(globalThis, "window", original);
    else Reflect.deleteProperty(globalThis, "window");
    win.close();
  }
});

test("preview origins cannot send a production Ads lead conversion", () => {
  const win = new JSDOM("", { url: "https://preview.vercel.app/contact" }).window;
  const original = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", { value: win, configurable: true });
  let calls = 0;
  Object.defineProperty(win, "gtag", { value: () => { calls++; } });
  try {
    saveAdsMeasurementPreference(true);
    trackAdsWebsiteLead();
    assert.equal(calls, 0);
  } finally {
    if (original) Object.defineProperty(globalThis, "window", original);
    else Reflect.deleteProperty(globalThis, "window");
    win.close();
  }
});
