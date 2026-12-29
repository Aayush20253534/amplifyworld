"use client";

import { useRef, useState } from "react";
import { analyticsAllowed, saveAnalyticsPreference, adsMeasurementAllowed, saveAdsMeasurementPreference } from "@/lib/analytics-preferences";

export function CookiePreferences() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [adsAllowed, setAdsAllowed] = useState(false);
  const [error, setError] = useState(false);
  return <>
    <button ref={trigger} type="button" onClick={() => { setAllowed(analyticsAllowed()); setAdsAllowed(adsMeasurementAllowed()); setError(false); dialog.current?.showModal(); }}>Cookie Preferences</button>
    <dialog className="aw-cookie-dialog" ref={dialog} aria-labelledby="aw-cookie-title" onClose={() => trigger.current?.focus()}>
      <form onSubmit={event => {
        event.preventDefault();
        if (saveAnalyticsPreference(allowed) && saveAdsMeasurementPreference(adsAllowed)) dialog.current?.close();
        else setError(true);
      }}>
        <p className="aw-cookie-title" id="aw-cookie-title">Cookie Preferences</p>
        <p>Choose whether optional analytics and advertising measurement may run on this website. You can change this preference at any time.</p>
        <div className="aw-cookie-options">
          <label><input type="checkbox" checked={allowed} onChange={event => setAllowed(event.target.checked)} /><span>Optional analytics<small>Help us understand visits and interactions. Analytics run only when enabled and configured.</small></span></label>
          <label><input type="checkbox" checked={adsAllowed} onChange={event => setAdsAllowed(event.target.checked)} /><span>Optional advertising measurement<small>Allow Google Ads to measure successful inquiries. This is optional and does not enable personalised advertising.</small></span></label>
        </div>
        {error && <p role="alert">Your browser did not allow saving this preference.</p>}
        <div className="aw-cookie-actions"><button type="button" onClick={() => dialog.current?.close()}>Cancel</button><button type="submit">Save preferences</button></div>
      </form>
    </dialog>
  </>;
}
