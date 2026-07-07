"use client";

type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: "event", eventName: string, payload?: Record<string, unknown>) => void;
    ym?: (counterId: number, action: "reachGoal", goal: string, payload?: Record<string, unknown>) => void;
  }
}

function cleanPayload(payload: AnalyticsPayload) {
  return Object.fromEntries(Object.entries(payload).filter(([, value]) => value !== undefined));
}

export function trackEvent(eventName: string, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const eventPayload = cleanPayload(payload);

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    ...eventPayload
  });

  window.gtag?.("event", eventName, eventPayload);

  const yandexCounterId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (yandexCounterId && window.ym) {
    window.ym(Number(yandexCounterId), "reachGoal", eventName, eventPayload);
  }

  window.dispatchEvent(
    new CustomEvent("heroLab:event", {
      detail: {
        event: eventName,
        ...eventPayload
      }
    })
  );
}
