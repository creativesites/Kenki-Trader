export type AnalyticsValue = string | number | boolean | null;

export type AnalyticsPayload = Record<string, AnalyticsValue | undefined>;

interface TrackOptions {
  preferBeacon?: boolean;
}

interface BrowserWindow extends Window {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (command: "event", eventName: string, payload?: Record<string, unknown>) => void;
  plausible?: (eventName: string, options?: { props?: Record<string, unknown> }) => void;
}

const ANALYTICS_ENDPOINT = "/api/analytics";

function cleanPayload(payload: AnalyticsPayload): Record<string, AnalyticsValue> {
  const result: Record<string, AnalyticsValue> = {};

  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined) continue;

    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) continue;
      result[key] = trimmed.slice(0, 500);
      continue;
    }

    result[key] = value;
  }

  return result;
}

function postToInternalEndpoint(
  body: Record<string, unknown>,
  preferBeacon: boolean
) {
  if (typeof window === "undefined") return;

  if (preferBeacon && typeof navigator !== "undefined" && navigator.sendBeacon) {
    const blob = new Blob([JSON.stringify(body)], {
      type: "application/json",
    });
    navigator.sendBeacon(ANALYTICS_ENDPOINT, blob);
    return;
  }

  void fetch(ANALYTICS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {
    // Intentionally no-op: analytics should never break UX.
  });
}

export function trackEvent(
  eventName: string,
  payload: AnalyticsPayload = {},
  options: TrackOptions = {}
) {
  if (typeof window === "undefined") return;

  const data = cleanPayload(payload);
  const win = window as BrowserWindow;

  const envelope = {
    event: eventName,
    timestamp: new Date().toISOString(),
    path: window.location.pathname,
    query: window.location.search,
    payload: data,
  };

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      ...data,
      page_path: window.location.pathname,
    });
  }

  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, data);
  }

  if (typeof win.plausible === "function") {
    win.plausible(eventName, { props: data });
  }

  postToInternalEndpoint(envelope, options.preferBeacon ?? false);
}
