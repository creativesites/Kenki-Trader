import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  Brain, Flame, Snowflake, TrendingUp, MessageSquare,
  Package, ArrowRight, Target, Zap, Eye, BarChart3, Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { StaticAIInsight } from "@/components/admin/AIInsightsPanel";
import { getSiteIntelligenceInsight } from "@/actions/admin/ai";

export const metadata: Metadata = {
  title: "Site Intelligence — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

export const revalidate = 180; // 3-min cache for real-time feel

async function getIntelligenceData() {
  const supabase = await createClient();
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const [eventsRes, inquiriesRes, productsRes, recentRes] = await Promise.all([
    // All site events
    (supabase.from("site_intelligence") as any)
      .select("path, product_slug, fingerprint_id, session_id, event_name, created_at, country")
      .gte("created_at", thirtyDaysAgo)
      .limit(5000),

    // Inquiries
    (supabase.from("inquiries") as any)
      .select("id, product_id, created_at, name")
      .gte("created_at", thirtyDaysAgo),

    // All available products
    (supabase.from("products") as any)
      .select("id, name, brand, model, slug, status, is_featured, price, price_on_request")
      .eq("status", "available"),

    // Real-time: last 24h
    (supabase.from("site_intelligence") as any)
      .select("path, product_slug, event_name, country, created_at")
      .gte("created_at", oneDayAgo)
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  const events: any[] = eventsRes.data ?? [];
  const inquiries: any[] = inquiriesRes.data ?? [];
  const products: any[] = productsRes.data ?? [];
  const recentEvents: any[] = recentRes.data ?? [];

  const totalSessions = new Set(events.map((e) => e.session_id).filter(Boolean)).size;
  const productPageViews = events.filter((e) => e.product_slug).length;
  const uniqueVisitors = new Set(events.map((e) => e.fingerprint_id).filter(Boolean)).size;

  // Product performance map
  const productViewMap: Record<string, { views: number; last_viewed: string }> = {};
  events.forEach((e) => {
    if (e.product_slug) {
      if (!productViewMap[e.product_slug]) {
        productViewMap[e.product_slug] = { views: 0, last_viewed: e.created_at };
      }
      productViewMap[e.product_slug].views++;
      if (e.created_at > productViewMap[e.product_slug].last_viewed) {
        productViewMap[e.product_slug].last_viewed = e.created_at;
      }
    }
  });

  // 7d views
  const recent7dEvents = events.filter((e) => e.created_at >= sevenDaysAgo);
  const productView7dMap: Record<string, number> = {};
  recent7dEvents.forEach((e) => {
    if (e.product_slug) productView7dMap[e.product_slug] = (productView7dMap[e.product_slug] || 0) + 1;
  });

  // Hot products (most viewed 7d)
  const hotProducts = Object.entries(productView7dMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([slug, views]) => {
      const product = products.find((p) => p.slug === slug);
      return { slug, views, product };
    });

  // Cold products (available but no views in 7d)
  const coldProducts = products
    .filter((p) => !productView7dMap[p.slug])
    .slice(0, 5);

  // Inquiry map by product
  const inquiryByProduct: Record<string, number> = {};
  inquiries.forEach((inq) => {
    if (inq.product_id) inquiryByProduct[inq.product_id] = (inquiryByProduct[inq.product_id] || 0) + 1;
  });

  // Conversion rate (product views → inquiries)
  const conversionRate = productPageViews > 0 ? inquiries.length / productPageViews : 0;

  // Hourly activity (last 24h)
  const hourlyMap: Record<string, number> = {};
  recentEvents.forEach((e) => {
    const hour = e.created_at?.split(":")[0] ?? "";
    if (hour) hourlyMap[hour] = (hourlyMap[hour] || 0) + 1;
  });

  // Top products all-time with inquiry data
  const topPerformers = Object.entries(productViewMap)
    .sort((a, b) => b[1].views - a[1].views)
    .slice(0, 10)
    .map(([slug, data]) => {
      const product = products.find((p) => p.slug === slug);
      const inqCount = product ? (inquiryByProduct[product.id] ?? 0) : 0;
      return { slug, views: data.views, last_viewed: data.last_viewed, product, inqCount };
    });

  return {
    totalSessions,
    productPageViews,
    uniqueVisitors,
    conversionRate,
    hotProducts,
    coldProducts,
    topPerformers,
    inquiriesTotal: inquiries.length,
    inquiries7d: inquiries.filter((i) => i.created_at >= sevenDaysAgo).length,
    recentEvents,
    products,
  };
}

async function AIIntelligenceSection({ data }: { data: Awaited<ReturnType<typeof getIntelligenceData>> }) {
  let insight: { insight: string; recommendations: string[] } | null = null;
  let error: string | undefined;

  try {
    insight = await getSiteIntelligenceInsight({
      totalSessions: data.totalSessions,
      productPageViews: data.productPageViews,
      inquiryCount: data.inquiriesTotal,
      conversionRate: data.conversionRate,
      hotProducts: data.hotProducts.map((h) => h.product ? `${h.product.brand} ${h.product.model}` : h.slug),
      coldProducts: data.coldProducts.map((p) => `${p.brand} ${p.model}`),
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

export default async function IntelligencePage() {
  const data = await getIntelligenceData();

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
            <Brain className="h-8 w-8 text-gold-500" />
            Site Intelligence
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Real-time product performance, conversion intelligence, and AI sales insights.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-navy-950 text-white px-5 py-3 rounded-2xl shadow-lg">
            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Live</span>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Sessions (30d)",
            value: data.totalSessions.toLocaleString(),
            icon: BarChart3,
            sub: `${data.uniqueVisitors} unique visitors`,
          },
          {
            label: "Product Views (30d)",
            value: data.productPageViews.toLocaleString(),
            icon: Eye,
          },
          {
            label: "Inquiries (30d)",
            value: data.inquiriesTotal,
            icon: MessageSquare,
            sub: `${data.inquiries7d} this week`,
            highlight: data.inquiries7d > 0,
          },
          {
            label: "View → Inquiry Rate",
            value: `${(data.conversionRate * 100).toFixed(2)}%`,
            icon: Target,
            sub: data.conversionRate > 0.01 ? "Good conversion" : "Needs improvement",
          },
        ].map(({ label, value, icon: Icon, sub, highlight }) => (
          <div key={label} className={cn(
            "rounded-[2rem] border p-8 shadow-sm",
            highlight ? "bg-amber-50 border-amber-200" : "bg-white border-slate-100"
          )}>
            <Icon className={cn("w-5 h-5 mb-3", highlight ? "text-amber-500" : "text-slate-400")} />
            <p className="text-3xl font-black text-navy-950 tabular-nums">{value}</p>
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mt-1">{label}</p>
            {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
          </div>
        ))}
      </div>

      {/* AI Insight */}
      <Suspense fallback={<div className="h-40 rounded-[2.5rem] bg-navy-950/50 animate-pulse" />}>
        <AIIntelligenceSection data={data} />
      </Suspense>

      {/* Hot / Cold products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Hot products */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <Flame className="w-4 h-4 text-red-400" /> Hot Products (7 days)
          </h2>
          {data.hotProducts.length > 0 ? (
            <div className="space-y-3">
              {data.hotProducts.map(({ slug, views, product }, idx) => (
                <div key={slug} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                  <span className="w-7 h-7 rounded-xl bg-red-50 text-red-400 flex items-center justify-center text-xs font-black flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-navy-950 truncate">
                      {product ? `${product.brand} ${product.model}` : slug}
                    </p>
                    <p className="text-xs text-slate-400">{views} views this week</p>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {product && (
                      <Link href={`/inventory/${slug}`} target="_blank" className="text-slate-400 hover:text-navy-950 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-red-400">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span className="text-xs font-black">{views}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 italic">No product views in the last 7 days.</p>
          )}
        </div>

        {/* Cold products */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <Snowflake className="w-4 h-4 text-blue-400" /> Cold Products (no 7d views)
          </h2>
          {data.coldProducts.length > 0 ? (
            <div className="space-y-3">
              {data.coldProducts.map((product: any) => (
                <div key={product.id} className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/50 border border-blue-100 group">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-navy-950 truncate">{product.brand} {product.model}</p>
                    <p className="text-xs text-slate-400">{product.slug}</p>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link
                      href={`/admin/inventory/${product.id}/edit`}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all text-[10px] font-bold"
                    >
                      Boost
                    </Link>
                  </div>
                  <Snowflake className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-green-600 font-semibold">All active products are getting views. 🎉</p>
          )}
        </div>
      </div>

      {/* Top performers table */}
      {data.topPerformers.length > 0 && (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
          <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" /> Top Performing Products (30d)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  {["Rank", "Product", "Views (30d)", "Inquiries", "Conv. Rate", "Last Viewed", "Actions"].map((h) => (
                    <th key={h} className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.topPerformers.map(({ slug, views, last_viewed, product, inqCount }, idx) => {
                  const conv = views > 0 ? ((inqCount / views) * 100).toFixed(1) : "0";
                  return (
                    <tr key={slug} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <span className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black",
                          idx === 0 ? "bg-amber-500 text-white" :
                          idx === 1 ? "bg-slate-200 text-slate-700" :
                          idx === 2 ? "bg-amber-100 text-amber-700" :
                          "bg-slate-50 text-slate-400"
                        )}>
                          {idx + 1}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-navy-950">
                          {product ? `${product.brand} ${product.model}` : slug}
                        </p>
                        <p className="text-xs text-slate-400 font-mono">{slug}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-lg font-black text-navy-950 tabular-nums">{views}</span>
                      </td>
                      <td className="px-6 py-5">
                        <span className={cn(
                          "text-lg font-black tabular-nums",
                          inqCount > 0 ? "text-green-600" : "text-slate-400"
                        )}>
                          {inqCount}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className={cn(
                          "text-sm font-bold",
                          parseFloat(conv) > 1 ? "text-green-600" : "text-slate-500"
                        )}>
                          {conv}%
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-xs text-slate-500">
                          {new Date(last_viewed).toLocaleDateString([], { month: "short", day: "numeric" })}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                          {product && (
                            <>
                              <Link href={`/inventory/${slug}`} target="_blank" className="p-2 rounded-xl bg-slate-100 text-navy-950 hover:bg-navy-950 hover:text-white transition-all">
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                              <Link href={`/admin/inventory/${product.id}/edit`} className="p-2 rounded-xl bg-slate-100 text-navy-950 hover:bg-amber-500 hover:text-navy-950 transition-all">
                                <Package className="w-3.5 h-3.5" />
                              </Link>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Real-time feed (last 24h) */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
            <Clock className="w-4 h-4" /> Activity Feed (24h)
          </h2>
          <span className="text-xs text-slate-400">{data.recentEvents.length} events</span>
        </div>
        <div className="divide-y divide-slate-50">
          {data.recentEvents.slice(0, 20).map((e: any, i: number) => (
            <div key={i} className="flex items-center gap-4 px-8 py-4 hover:bg-slate-50/50 transition-colors">
              <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-black text-navy-950 uppercase tracking-wider">
                    {e.event_name?.replace(/_/g, " ")}
                  </span>
                  {e.product_slug && (
                    <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-lg">
                      {e.product_slug.split("-").slice(0, 2).join(" ").toUpperCase()}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5 truncate">{e.path || "/"}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs font-bold text-navy-950">{e.country || "—"}</p>
                <p className="text-[10px] text-slate-400">
                  {new Date(e.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
          {data.recentEvents.length === 0 && (
            <div className="py-16 text-center text-slate-400 font-medium">No activity in the last 24 hours.</div>
          )}
        </div>
      </div>
    </div>
  );
}
