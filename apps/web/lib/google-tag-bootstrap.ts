import { ADS_CONVERSION_ID } from "./lead-events";
import { analyticsPreferenceKey, adsMeasurementPreferenceKey, analyticsPreferenceEvent } from "./analytics-preferences";

/**
 * Install once in the root document head so consent and the Google command
 * queue are ready before hydration, including returning visitors. Basic
 * consent mode: no third-party script or measurement request until opted in.
 */
export function googleTagBootstrap(measurementId?: string): string {
  const analyticsId = measurementId && /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : "";
  const options = JSON.stringify({ analyticsId, adsId: ADS_CONVERSION_ID,
    analyticsKey: analyticsPreferenceKey, adsKey: adsMeasurementPreferenceKey, event: analyticsPreferenceEvent });
  return `(function(o){
    if(window.location.hostname !== "www.amplifyworld.in" || window.__awGoogleTagInstalled) return;
    window.__awGoogleTagInstalled = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    var gtag = window.gtag;
    gtag("consent", "default", {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    gtag("set", "ads_data_redaction", true);
    var started = false, configured = {};
    function allowed(key) {
      try { return window.localStorage.getItem(key) === "allowed"; }
      catch (_) { return false; }
    }
    function sync() {
      var analytics = !!o.analyticsId && allowed(o.analyticsKey);
      var ads = allowed(o.adsKey);
      if(o.analyticsId) window["ga-disable-"+o.analyticsId] = !analytics;
      if(!started && !analytics && !ads) return;
      gtag("consent", "update", {analytics_storage:analytics?"granted":"denied",ad_storage:ads?"granted":"denied",ad_user_data:ads?"granted":"denied",ad_personalization:"denied"});
      if(!started) { gtag("js", new Date()); started = true; }
      if(analytics && !configured[o.analyticsId]) {
        gtag("config", o.analyticsId, {allow_google_signals:false,allow_ad_personalization_signals:false});
        configured[o.analyticsId] = true;
      }
      if(ads && !configured[o.adsId]) {
        gtag("config", o.adsId, {allow_ad_personalization_signals:false});
        configured[o.adsId] = true;
      }
      if((analytics || ads) && !document.getElementById("aw-google-tag")) {
        var script = document.createElement("script");
        script.id = "aw-google-tag";
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ads ? o.adsId : o.analyticsId);
        document.head.appendChild(script);
      }
    }
    window.addEventListener(o.event, sync);
    window.addEventListener("storage", function(e){
      if(e.key === o.analyticsKey || e.key === o.adsKey || e.key === null) sync();
    });
    sync();
  })(${options});`;
}
