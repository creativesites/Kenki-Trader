"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

function parseAnalyticsDataset(el: HTMLElement) {
  return {
    section: el.dataset.analyticsSection,
    label: el.dataset.analyticsLabel,
    destination: el.dataset.analyticsDestination,
    value: el.dataset.analyticsValue,
    type: el.dataset.analyticsType,
  };
}

function getHref(el: HTMLElement): string | undefined {
  if (el instanceof HTMLAnchorElement) {
    return el.href;
  }

  const ancestorLink = el.closest("a");
  return ancestorLink?.href;
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousRoute = useRef<string>("");

  useEffect(() => {
    const query = searchParams.toString();
    const route = query ? `${pathname}?${query}` : pathname;

    if (previousRoute.current === route) return;

    trackEvent("page_view", {
      section: "navigation",
      label: route,
      previous_path: previousRoute.current || null,
    });

    previousRoute.current = route;
  }, [pathname, searchParams]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const trackedElement = target.closest<HTMLElement>("[data-analytics-event]");
      if (!trackedElement) return;

      const eventName = trackedElement.dataset.analyticsEvent;
      if (!eventName) return;

      const href = getHref(trackedElement);
      const payload = parseAnalyticsDataset(trackedElement);

      trackEvent(eventName, {
        ...payload,
        destination: payload.destination ?? href,
      });
    }

    function onSubmit(event: SubmitEvent) {
      const form = event.target as HTMLFormElement | null;
      if (!form || !(form instanceof HTMLFormElement)) return;

      const eventName = form.dataset.analyticsEvent;
      if (!eventName) return;

      const payload = parseAnalyticsDataset(form);
      trackEvent(eventName, payload, { preferBeacon: true });
    }

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
