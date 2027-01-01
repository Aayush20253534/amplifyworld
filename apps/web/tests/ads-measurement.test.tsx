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

import { googleTagBootstrap } from "../lib/google-tag-bootstrap";
import { analyticsPreferenceKey, adsMeasurementPreferenceKey, analyticsPreferenceEvent } from "../lib/analytics-preferences";
import { ADS_CONVERSION_ID } from "../lib/lead-events";
function tagFixture(url = "https://www.amplifyworld.in/contact", measurementId?: string, adsOptIn = false) {
  const win = new JSDOM("<!doctype html><head></head><body></body>", { url, runScripts: "outside-only" }).window;
  if (adsOptIn) win.localStorage.setItem(adsMeasurementPreferenceKey, "allowed");
  const install = () => win.eval(googleTagBootstrap(measurementId));
  install();
  const commands = () => Array.from(win.dataLayer || [], item => Array.from(item as ArrayLike<unknown>));
  const change = (key: string, value: string) => {
    win.localStorage.setItem(key, value);
    win.dispatchEvent(new win.Event(analyticsPreferenceEvent));
  };
  return { win, install, commands, change, tag: () => win.document.querySelector<HTMLScriptElement>("#aw-google-tag") };
}
test("head bootstrap queues denied defaults but sends no Google script until opt-in", () => {
  const f = tagFixture(undefined, "G-TEST123");
  try {
    assert.equal(f.tag(), null);
    assert.equal(f.commands().filter(c => c[0] === "config").length, 0);
    assert.equal((f.commands()[0][2] as Record<string, string>).ad_storage, "denied");
    f.change(analyticsPreferenceKey, "allowed");
    assert.match(f.tag()!.src, /id=G-TEST123$/);
    assert.deepEqual(f.commands().filter(c => c[0] === "config").map(c => c[1]), ["G-TEST123"]);
    f.change(adsMeasurementPreferenceKey, "allowed");
    assert.deepEqual(f.commands().filter(c => c[0] === "config").map(c => c[1]), ["G-TEST123", ADS_CONVERSION_ID]);
    f.install();
    assert.equal(f.win.document.querySelectorAll("#aw-google-tag").length, 1);
    assert.equal(f.commands().filter(c => c[0] === "config").length, 2);
    f.change(adsMeasurementPreferenceKey, "denied");
    const latest = f.commands().filter(c => c[0] === "consent").at(-1);
    assert.deepEqual(JSON.parse(JSON.stringify(latest?.[2])), {analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  } finally { f.win.close(); }
});
test("returning opted-in visitors initialize the exact Ads base tag in the head, once", () => {
  const f = tagFixture(undefined, undefined, true);
  try {
    assert.equal(f.tag()?.parentElement, f.win.document.head);
    assert.equal(f.tag()?.src, "https://www.googletagmanager.com/gtag/js?id=" + ADS_CONVERSION_ID);
    assert.deepEqual(f.commands().filter(c => c[0] === "config").map(c => c[1]), [ADS_CONVERSION_ID]);
    assert.equal(f.commands().filter(c => c[0] === "event").length, 0);
    f.install();
    assert.equal(f.commands().filter(c => c[0] === "config").length, 1);
  } finally { f.win.close(); }
});
test("head bootstrap never loads the tag on preview hosts even with opt-in", () => {
  const f = tagFixture("https://preview.vercel.app/contact", undefined, true);
  try {
    assert.equal(f.tag(), null);
    assert.equal(f.commands().length, 0);
  } finally { f.win.close(); }
});
