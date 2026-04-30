"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const SESSION_KEY = "kt_session";

function getOrCreateSession(): string {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

async function getFingerprint(): Promise<string> {
  try {
    const FingerprintJS = (await import("@fingerprintjs/fingerprintjs")).default;
    const fp = await FingerprintJS.load();
    const result = await fp.get();
    return result.visitorId;
  } catch {
    return "unknown";
  }
}

async function getGeoData(): Promise<{ country?: string; city?: string; region?: string; ip?: string }> {
  try {
    const res = await fetch("https://ipapi.co/json/", { cache: "no-store" });
    if (!res.ok) return {};
    const d = await res.json();
    return { country: d.country_name, city: d.city, region: d.region, ip: d.ip };
  } catch {
    return {};
  }
}

export function VisitorTracker() {
  const pathname = usePathname();
  const fingerprintRef = useRef<string | null>(null);
  const geoRef = useRef<{ country?: string; city?: string; region?: string; ip?: string } | null>(null);
  const supabase = createClient();

  // Initialise fingerprint + geo once on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [fp, geo] = await Promise.all([getFingerprint(), getGeoData()]);
      if (!mounted) return;
      fingerprintRef.current = fp;
      geoRef.current = geo;
    })();
    return () => { mounted = false; };
  }, []);

  // Track page view on every route change
  useEffect(() => {
    // Skip admin pages
    if (pathname.startsWith("/admin")) return;

    let cancelled = false;

    async function track() {
      // Wait for fingerprint if not ready (max 3s)
      let attempts = 0;
      while (!fingerprintRef.current && attempts < 30) {
        await new Promise((r) => setTimeout(r, 100));
        attempts++;
      }
      if (cancelled) return;

      const sessionId = getOrCreateSession();
      const productSlugMatch = pathname.match(/^\/inventory\/([^/]+)/);

      await (supabase.from("site_intelligence") as any).insert({
        fingerprint_id: fingerprintRef.current ?? "unknown",
        session_id: sessionId,
        event_name: "page_view",
        path: pathname,
        product_slug: productSlugMatch?.[1] ?? null,
        referrer: document.referrer || null,
        country: geoRef.current?.country ?? null,
        city: geoRef.current?.city ?? null,
        region: geoRef.current?.region ?? null,
        ip: geoRef.current?.ip ?? null,
        user_agent: navigator.userAgent,
      });
    }

    track();
    return () => { cancelled = true; };
  }, [pathname, supabase]);

  return null;
}
