import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  BarChart3, MousePointer2, Globe, Clock, TrendingUp,
  TrendingDown, Eye, Users, MapPin, ArrowRight, Package,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { StaticAIInsight } from "@/components/admin/AIInsightsPanel";
import { getAnalyticsInsight } from "@/actions/admin/ai";

export const metadata: Metadata = {
  title: "Site Analytics — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

export const revalidate = 300; // 5-min cache

async function getAnalyticsData() {
  const supabase = await createClient();

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const [allRes, recentRes, countriesRes, productsRes] = await Promise.all([
    // All events (30d)
    (supabase.from("site_intelligence") as any)
      .select("path, event_name, country, city, created_at, fingerprint_id, product_slug", { count: "exact" })
      .gte("created_at", thirtyDaysAgo)
      .order("created_at", { ascending: false })
      .limit(2000),

    // Last 7 days
    (supabase.from("site_intelligence") as any)
      .select("id", { count: "exact", head: true })
      .gte("created_at", sevenDaysAgo),

    // Countries
    (supabase.from("site_intelligence") as any)
      .select("country")
      .gte("created_at", thirtyDaysAgo)
      .not("country", "is", null),

    // Product views
    (supabase.from("site_intelligence") as any)
      .select("product_slug")
      .gte("created_at", thirtyDaysAgo)
      .not("product_slug", "is", null),
  ]);

  const events: any[] = allRes.data ?? [];
  const total30d = allRes.count ?? 0;
  const total7d = recentRes.count ?? 0;

  // Page aggregation
  const pageMap: Record<string, number> = {};
  events.forEach((e) => { pageMap[e.path || "/"] = (pageMap[e.path || "/"] || 0) + 1; });
  const topPages = Object.entries(pageMap).sort((a, b) => b[1] - a[1]).slice(0, 10);

  // Event type aggregation
  const eventMap: Record<string, number> = {};
  events.forEach((e) => { eventMap[e.event_name] = (eventMap[e.event_name] || 0) + 1; });
  const topEvents = Object.entries(eventMap).sort((a, b) => b[1] - a[1]);

  // Countries
  const countryMap: Record<string, number> = {};
  (countriesRes.data ?? []).forEach((r: any) => {
    if (r.country) countryMap[r.country] = (countryMap[r.country] || 0) + 1;
  });
  const topCountries = Object.entries(countryMap).sort((a, b) => b[1] - a[1]).slice(0, 8);

  // Products
  const productMap: Record<string, number> = {};
  (productsRes.data ?? []).forEach((r: any) => {
    if (r.product_slug) productMap[r.product_slug] = (productMap[r.product_slug] || 0) + 1;
  });
  const topProducts = Object.entries(productMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

  // Unique visitors (by fingerprint)
  const uniqueFingerprints = new Set(events.map((e) => e.fingerprint_id).filter(Boolean)).size;

  // Daily breakdown (last 14 days)
  const dailyMap: Record<string, number> = {};
  events.forEach((e) => {
    const day = e.created_at?.split("T")[0] ?? "";
    if (day) dailyMap[day] = (dailyMap[day] || 0) + 1;
  });
  const dailyData = Object.entries(dailyMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-14);

  return {
    total30d,
    total7d,
    uniqueFingerprints,
    topPages,
    topEvents,
    topCountries,
    topProducts,
    dailyData,
    recentEvents: events.slice(0, 30),
  };
}

async function AIAnalyticsSection({
  data,
}: {
  data: Awaited<ReturnType<typeof getAnalyticsData>>;
}) {
  let insight: { insight: string; recommendations: string[] } | null = null;
  let error: string | undefined;

  try {
    insight = await getAnalyticsInsight({
      totalViews: data.total30d,
      topPages: data.topPages.slice(0, 5),
      topCountries: data.topCountries.slice(0, 5),
      topProducts: data.topProducts.slice(0, 5),
      period: "last 30 days",
    });
  } catch (e) {
    error = e instanceof Error ? e.message : "AI insights unavailable";
  }

  return (
    <StaticAIInsight
      insight={insight?.insight ?? null}
      recommendations={insight?.recommendations ?? []}
      error={error}
    />
  );
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ElementType;
  trend?: "up" | "down" | "neutral";
}) {
  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm flex items-start gap-5">
      <div className="w-12 h-12 rounded-2xl bg-navy-50 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-navy-950" />
      </div>
      <div className="min-w-0">
        <p className="text-3xl font-black text-navy-950 tabular-nums">{value}</p>
        <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mt-1">{label}</p>
        {sub && (
          <p className={cn(
            "text-xs font-bold mt-1 flex items-center gap-1",
            trend === "up" ? "text-green-600" : trend === "down" ? "text-red-500" : "text-slate-400"
          )}>
            {trend === "up" && <TrendingUp className="w-3 h-3" />}
            {trend === "down" && <TrendingDown className="w-3 h-3" />}
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

function MiniBar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="flex items-center gap-4 group">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-semibold text-navy-950 truncate">{label}</span>
          <span className="text-xs font-black text-slate-400 ml-2 tabular-nums">{value}</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-navy-950 rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default async function AnalyticsPage() {
  const data = await getAnalyticsData();
  const maxPage = data.topPages[0]?.[1] ?? 1;
  const maxCountry = data.topCountries[0]?.[1] ?? 1;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
            <BarChart3 className="h-8 w-8 text-gold-500" />
            Site Analytics
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">30-day behavioral data — refreshes every 5 minutes.</p>
        </div>
        <div className="flex items-center gap-3 bg-navy-950 text-white px-6 py-3 rounded-2xl shadow-lg">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-[0.2em]">Live Tracking</span>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Page Views (30d)" value={data.total30d.toLocaleString()} icon={Eye} sub={`${data.total7d} last 7 days`} trend="neutral" />
        <StatCard label="Unique Visitors" value={data.uniqueFingerprints.toLocaleString()} icon={Users} />
        <StatCard label="Countries Reached" value={data.topCountries.length} icon={MapPin} />
        <StatCard label="Product Views" value={data.topProducts.reduce((s, [, c]) => s + c, 0)} icon={Package} />
      </div>

      {/* AI Insights */}
      <Suspense fallback={
        <div className="h-40 rounded-[2.5rem] bg-navy-950/50 animate-pulse" />
      }>
        <AIAnalyticsSection data={data} />
      </Suspense>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Daily Activity mini-chart */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Daily Activity (14d)
          </h2>
          {data.dailyData.length > 0 ? (
            <div className="flex items-end gap-1 h-24">
              {(() => {
                const maxVal = Math.max(...data.dailyData.map(([, v]) => v), 1);
                return data.dailyData.map(([day, count]) => (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="relative w-full">
                      <div
                        className="w-full bg-navy-950 rounded-t-md hover:bg-amber-500 transition-colors"
                        style={{ height: `${Math.max((count / maxVal) * 80, 4)}px` }}
                        title={`${day}: ${count} views`}
                      />
                    </div>
                    <span className="text-[9px] text-slate-300 rotate-45 origin-left hidden xl:block">
                      {day.slice(5)}
                    </span>
                  </div>
                ));
              })()}
            </div>
          ) : (
            <p className="text-sm text-slate-400 italic">No data in this period.</p>
          )}
        </div>

        {/* Event type breakdown */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <MousePointer2 className="w-4 h-4" /> Event Breakdown
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {data.topEvents.map(([name, count]) => (
              <div key={name} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-300 transition-colors">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 truncate">
                  {name.replace(/_/g, " ")}
                </p>
                <p className="text-2xl font-black text-navy-950 tabular-nums">{count.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top pages + countries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <Globe className="w-4 h-4" /> Top Pages
          </h2>
          <div className="space-y-4">
            {data.topPages.slice(0, 8).map(([path, count]) => (
              <MiniBar key={path} label={path || "/"} value={count} max={maxPage} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Visitor Countries
          </h2>
          <div className="space-y-4">
            {data.topCountries.map(([country, count]) => (
              <MiniBar key={country} label={country} value={count} max={maxCountry} />
            ))}
            {data.topCountries.length === 0 && (
              <p className="text-sm text-slate-400 italic">No geo data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Top products */}
      {data.topProducts.length > 0 && (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <Package className="w-4 h-4" /> Most Viewed Products (30d)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {data.topProducts.map(([slug, count], idx) => (
              <a
                key={slug}
                href={`/inventory/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-400 hover:bg-amber-50 transition-all"
              >
                <p className="text-xs font-black text-slate-300 mb-2">#{idx + 1}</p>
                <p className="text-sm font-bold text-navy-950 truncate mb-1">{slug.replace(/-\d+$/, "").replace(/-/g, " ").toUpperCase()}</p>
                <p className="text-2xl font-black text-navy-950 tabular-nums">{count}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">views</p>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-amber-500 transition-colors mt-2" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Recent event log */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center gap-3">
          <Clock className="w-5 h-5 text-slate-400" />
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Recent Events</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                {["Time", "Event", "Path", "Country", "City"].map((h) => (
                  <th key={h} className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.recentEvents.map((e: any, i: number) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-xs text-slate-400 whitespace-nowrap">
                    {new Date(e.created_at).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-navy-50 text-navy-600 text-[10px] font-black uppercase tracking-wider">
                      {e.event_name?.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-500 max-w-[200px] truncate">{e.path || "/"}</td>
                  <td className="px-6 py-4 text-xs text-slate-500">{e.country || "—"}</td>
                  <td className="px-6 py-4 text-xs text-slate-400">{e.city || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.recentEvents.length === 0 && (
            <div className="py-16 text-center text-slate-400 text-sm font-medium">
              No events recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
