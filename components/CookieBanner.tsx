"use client";

import { useSyncExternalStore } from "react";

const COOKIE_KEY = "hero_lab_cookie_consent";
const COOKIE_CONSENT_EVENT = "hero-lab-cookie-consent";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(COOKIE_CONSENT_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(COOKIE_CONSENT_EVENT, callback);
  };
}

function getCookieConsentSnapshot() {
  return localStorage.getItem(COOKIE_KEY) === "accepted";
}

function getServerCookieConsentSnapshot() {
  return true;
}

export function CookieBanner() {
  const accepted = useSyncExternalStore(
    subscribe,
    getCookieConsentSnapshot,
    getServerCookieConsentSnapshot
  );

  function acceptCookies() {
    localStorage.setItem(COOKIE_KEY, "accepted");
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  }

  if (accepted) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[80] max-w-md rounded-3xl border border-[#eeeaf7] bg-white/88 p-4 text-[#1d122d] shadow-[0_24px_70px_rgba(29,18,45,0.12)] backdrop-blur-xl sm:left-6 sm:right-auto">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6">Мы используем cookies 🍪 для корректной работы сайта.</p>
        <button
          type="button"
          onClick={acceptCookies}
          className="rounded-full bg-[#1d122d] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#7a62b7]"
        >
          Хорошо
        </button>
      </div>
    </div>
  );
}
