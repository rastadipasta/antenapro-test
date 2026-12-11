"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";

const subscribeConsent = (callback: () => void) => {
  window.addEventListener("consentUpdated", callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener("consentUpdated", callback); window.removeEventListener("storage", callback); };
};
const getConsentSnapshot = () => localStorage.getItem("antenapro-cookie-consent") === null;

export function CookieSettings() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event("openCookieSettings"))}>Postavke kolačića</button>;
}

export default function CookieBanner() {
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    const open = () => setEditing(true);
    window.addEventListener("openCookieSettings", open);
    return () => window.removeEventListener("openCookieSettings", open);
  }, []);
  const show = useSyncExternalStore(subscribeConsent, getConsentSnapshot, () => false);

  const acceptAll = () => {
    localStorage.setItem("antenapro-cookie-consent", "all");
    setEditing(false);
    window.dispatchEvent(new Event("consentUpdated"));
  };

  const acceptNecessary = () => {
    localStorage.setItem("antenapro-cookie-consent", "necessary");
    setEditing(false);
    window.dispatchEvent(new Event("consentUpdated"));
  };

  if (!show && !editing) return null;

  return (
    <div className="cookie-banner-overlay">
      <div className="cookie-banner">
        <div className="cookie-text">
          <h3>Postavke kolačića</h3>
          <p>
            Ovdje možete odabrati dopuštate li mjerenje posjećenosti stranice. 
            Vaš izbor pamtimo, a Google reCAPTCHA štiti obrazac od neželjenih poruka. 
            Opcijom „Prihvati sve” dopuštate i analitičke kolačiće.{" "}
            <Link href="/pravila-o-kolacicima" className="cookie-link">Više o kolačićima</Link>.
          </p>
        </div>
        <div className="cookie-actions">
          <button onClick={acceptNecessary} className="btn-cookie btn-cookie-secondary">Samo nužni</button>
          <button onClick={acceptAll} className="btn-cookie btn-cookie-primary">Prihvati sve</button>
        </div>
      </div>
    </div>
  );
}
