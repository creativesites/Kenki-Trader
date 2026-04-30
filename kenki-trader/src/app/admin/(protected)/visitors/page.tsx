import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  Users, Globe, MapPin, Clock, Monitor, Smartphone,
  Hash, Activity, ArrowUpRight, TrendingUp, Eye, Route,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { StaticAIInsight } from "@/components/admin/AIInsightsPanel";
import { getVisitorInsight } from "@/actions/admin/ai";

export const metadata: Metadata = {
  title: "Visitor Intelligence — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

export const revalidate = 300;

async function getVisitorData() {
  const supabase = await createClient();
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const { data: raw } = await (supabase.from("site_intelligence") as any)
    .select("fingerprint_id, session_id, path, country, city, region, user_agent, created_at, product_slug, referrer")
    .gte("created_at", thirtyDaysAgo)
    .order("created_at", { ascending: false })
    .limit(3000);

  const events: any[] = raw ?? [];

  // Build visitor profiles keyed by fingerprint
  const visitors: Record<string, {
    fingerprint_id: string;
    sessions: Set<string>;
    pages: string[];
    countries: Set<string>;
    cities: Set<string>;
    first_seen: string;
    last_seen: string;
    user_agents: string[];
    products: Set<string>;
    referrers: Set<string>;
  }> = {};

  for (const e of events) {
    const fp = e.fingerprint_id || "unknown";
    if (!visitors[fp]) {
      visitors[fp] = {
        fingerprint_id: fp,
        sessions: new Set(),
        pages: [],
        countries: new Set(),
        cities: new Set(),
        first_seen: e.created_at,
        last_seen: e.created_at,
        user_agents: [],
        products: new Set(),
        referrers: new Set(),
      };
    }
    const v = visitors[fp];
    if (e.session_id) v.sessions.add(e.session_id);
    v.pages.push(e.path || "/");
    if (e.country) v.countries.add(e.country);
    if (e.city) v.cities.add(e.city);
    if (e.user_agent && !v.user_agents.includes(e.user_agent)) v.user_agents.push(e.user_agent);
    if (e.product_slug) v.products.add(e.product_slug);
    if (e.referrer) v.referrers.add(e.referrer);
    if (e.created_at < v.first_seen) v.first_seen = e.created_at;
    if (e.created_at > v.last_seen) v.last_seen = e.created_at;
  }

  const visitorList = Object.values(visitors).sort(
    (a, b) => b.last_seen.localeCompare(a.last_seen)
  );

  // Country aggregation
  const countryMap: Record<string, number> = {};
  events.forEach((e) => { if (e.country) countryMap[e.country] = (countryMap[e.country] || 0) + 1; });
  const topCountries = Object.entries(countryMap).sort((a, b) => b[1] - a[1]).slice(0, 8);

  // Landing pages
  const landingMap: Record<string, number> = {};
  const bySession: Record<string, string[]> = {};
  events.forEach((e) => {
    const sid = e.session_id;
    if (sid) {
      if (!bySession[sid]) bySession[sid] = [];
      bySession[sid].push(e.path || "/");
    }
  });
  Object.values(bySession).forEach((pages) => {
    const landing = pages[pages.length - 1]; // earliest is last (desc order)
    landingMap[landing] = (landingMap[landing] || 0) + 1;
  });
  const topLandingPages = Object.entries(landingMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const uniqueVisitors = visitorList.length;
  const totalSessions = new Set(events.map((e) => e.session_id).filter(Boolean)).size;
  const avgSessionPages = totalSessions > 0
    ? Object.values(bySession).reduce((s, p) => s + p.length, 0) / totalSessions
    : 0;
  const returning = visitorList.filter((v) => v.sessions.size > 1).length;
  const returningRate = uniqueVisitors > 0 ? returning / uniqueVisitors : 0;

  return {
    visitorList: visitorList.slice(0, 50),
    topCountries,
    topLandingPages,
    uniqueVisitors,
    totalSessions,
    avgSessionPages,
    returningRate,
    returning,
    totalEvents: events.length,
  };
}

function detectDevice(ua: string): "mobile" | "tablet" | "desktop" {
  if (!ua) return "desktop";
  const lower = ua.toLowerCase();
  if (lower.includes("mobile")) return "mobile";
  if (lower.includes("tablet") || lower.includes("ipad")) return "tablet";
  return "desktop";
}

async function AIVisitorSection({ data }: { data: Awaited<ReturnType<typeof getVisitorData>> }) {
  let insight: { insight: string; recommendations: string[] } | null = null;
  let error: string | undefined;

  try {
    insight = await getVisitorInsight({
      uniqueVisitors: data.uniqueVisitors,
      avgSessionPages: data.avgSessionPages,
      topCountries: data.topCountries.slice(0, 5),
      returningRate: data.returningRate,
      topLandingPages: data.topLandingPages.slice(0, 3),
    });
  } catch (e) {
    error = e instanceof Error ? e.message : "AI unavailable";
  }

  return (
    <StaticAIInsight
      insight={insight?.insight ?? null}
      recommendations={insight?.recommendations ?? []}
      error={error}
    />
  );
}

export default async function VisitorsPage() {
  const data = await getVisitorData();

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
            <Users className="h-8 w-8 text-gold-500" />
            Visitor Intelligence
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            {data.uniqueVisitors} unique visitors · {data.totalSessions} sessions · last 30 days
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
          <div className="flex items-center gap-2 bg-white border border-slate-100 px-5 py-3 rounded-2xl shadow-sm">
            <Eye className="w-3.5 h-3.5 text-navy-950" />
            {data.totalEvents.toLocaleString()} events
          </div>
          <div className="flex items-center gap-2 bg-white border border-slate-100 px-5 py-3 rounded-2xl shadow-sm">
            <Route className="w-3.5 h-3.5 text-navy-950" />
            {data.avgSessionPages.toFixed(1)} pg/session
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Unique Visitors", value: data.uniqueVisitors, icon: Users, sub: "by device fingerprint" },
          { label: "Total Sessions", value: data.totalSessions, icon: Activity },
          { label: "Returning Visitors", value: data.returning, icon: TrendingUp, sub: `${(data.returningRate * 100).toFixed(0)}% return rate` },
          { label: "Countries", value: data.topCountries.length, icon: Globe },
        ].map(({ label, value, icon: Icon, sub }) => (
          <div key={label} className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm">
            <Icon className="w-5 h-5 text-slate-400 mb-3" />
            <p className="text-3xl font-black text-navy-950 tabular-nums">{value.toLocaleString()}</p>
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mt-1">{label}</p>
            {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
          </div>
        ))}
      </div>

      {/* AI Insights */}
      <Suspense fallback={<div className="h-40 rounded-[2.5rem] bg-navy-950/50 animate-pulse" />}>
        <AIVisitorSection data={data} />
      </Suspense>

      {/* Countries + Landing pages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Top Countries
          </h2>
          <div className="space-y-4">
            {data.topCountries.map(([country, count], idx) => {
              const pct = data.topCountries[0][1] > 0
                ? (count / data.topCountries[0][1]) * 100
                : 0;
              return (
                <div key={country} className="flex items-center gap-4">
                  <span className="w-5 text-xs font-black text-slate-300 tabular-nums">{idx + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-navy-950">{country}</span>
                      <span className="text-xs font-black text-slate-400 tabular-nums">{count}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-navy-950 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
            {data.topCountries.length === 0 && (
              <p className="text-sm text-slate-400 italic">No geo data yet. Ensure VisitorTracker is running.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <ArrowUpRight className="w-4 h-4" /> Top Entry Pages
          </h2>
          <div className="space-y-3">
            {data.topLandingPages.map(([path, count]) => (
              <div key={path} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-amber-50 transition-colors">
                <span className="text-sm font-bold text-navy-950 font-mono truncate max-w-[60%]">{path}</span>
                <span className="text-sm font-black text-slate-400 tabular-nums">{count} entries</span>
              </div>
            ))}
            {data.topLandingPages.length === 0 && (
              <p className="text-sm text-slate-400 italic">No session data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Visitor table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
            <Hash className="w-4 h-4" /> Visitor Profiles (top 50)
          </h2>
          <span className="text-xs text-slate-400">{data.uniqueVisitors} total unique visitors</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                {["Fingerprint", "Device", "Sessions", "Pages", "Location", "Products Viewed", "Last Seen"].map((h) => (
                  <th key={h} className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.visitorList.map((v) => {
                const device = detectDevice(v.user_agents[0] ?? "");
                const country = Array.from(v.countries)[0] ?? "—";
                const city = Array.from(v.cities)[0] ?? "";
                const isNew = v.sessions.size === 1;
                return (
                  <tr key={v.fingerprint_id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-2 h-2 rounded-full flex-shrink-0",
                          isNew ? "bg-blue-400" : "bg-green-400"
                        )} title={isNew ? "New visitor" : "Returning"} />
                        <code className="text-xs text-slate-500 font-mono">{v.fingerprint_id.slice(0, 12)}…</code>
                      </div>
                      <p className="text-[10px] text-slate-300 mt-0.5">{isNew ? "New" : "Returning"}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1.5">
                        {device === "mobile"
                          ? <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                          : <Monitor className="w-3.5 h-3.5 text-slate-400" />}
                        <span className="text-xs text-slate-500 capitalize">{device}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-black text-navy-950 tabular-nums">{v.sessions.size}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-bold text-navy-950 tabular-nums">{v.pages.length}</span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-navy-950">{country}</p>
                      {city && <p className="text-xs text-slate-400">{city}</p>}
                    </td>
                    <td className="px-6 py-5">
                      {v.products.size > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {Array.from(v.products).slice(0, 2).map((slug) => (
                            <span key={slug} className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-lg truncate max-w-[100px]">
                              {slug.split("-").slice(0, 2).join(" ").toUpperCase()}
                            </span>
                          ))}
                          {v.products.size > 2 && (
                            <span className="text-xs text-slate-400">+{v.products.size - 2}</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-xs">
                        <p className="font-bold text-navy-950">
                          {new Date(v.last_seen).toLocaleDateString([], { month: "short", day: "numeric" })}
                        </p>
                        <p className="text-slate-400">
                          {new Date(v.last_seen).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {data.visitorList.length === 0 && (
            <div className="py-20 text-center">
              <Users className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-400 font-medium">No visitor data yet.</p>
              <p className="text-slate-400 text-sm">VisitorTracker will populate this once users browse the site.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
