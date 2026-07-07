"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function AnalyticsEvents() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-track-event]") : null;

      if (!target) {
        return;
      }

      const eventName = target.dataset.trackEvent;
      if (!eventName) {
        return;
      }

      let payload: Record<string, string | number | boolean | null> = {};
      if (target.dataset.trackPayload) {
        try {
          payload = JSON.parse(target.dataset.trackPayload);
        } catch {
          payload = {};
        }
      }

      trackEvent(eventName, payload);
    }

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
