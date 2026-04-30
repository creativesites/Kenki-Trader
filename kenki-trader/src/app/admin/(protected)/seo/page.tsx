import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  Search, CheckCircle2, AlertTriangle, XCircle, Edit3,
  Globe, FileText, ExternalLink, BarChart3, Map, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { StaticAIInsight } from "@/components/admin/AIInsightsPanel";
import { getSEOInsight } from "@/actions/admin/ai";
import { GenerateSEOButton } from "@/components/admin/GenerateSEOButton";
import { SiteSEOForm } from "@/components/admin/SiteSEOForm";
import { SitePagesSEOForm } from "@/components/admin/SitePagesSEOForm";
import { SitemapPanel } from "@/components/admin/SitemapPanel";
import { getSiteSettings } from "@/actions/admin/settings";

export const metadata: Metadata = {
  title: "SEO Management — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

export const revalidate = 600;

const TABS = [
  { id: "products", label: "Products", icon: BarChart3 },
  { id: "pages", label: "Site Pages", icon: FileText },
  { id: "settings", label: "SEO Settings", icon: Settings },
  { id: "sitemap", label: "Sitemap & Technical", icon: Map },
] as const;
type TabId = (typeof TABS)[number]["id"];

async function getProductSEOData() {
  const supabase = await createClient();

  const { data } = await (supabase.from("products") as any)
    .select("id, name, brand, model, slug, status, meta_title, meta_description, primary_image_url, year, operating_hours, condition, description")
    .order("status").order("brand");

  const products: any[] = data ?? [];
  const total = products.length;
  const withMeta = products.filter((p) => p.meta_title && p.meta_description).length;
  const withTitle = products.filter((p) => p.meta_title).length;
  const withDesc = products.filter((p) => p.meta_description).length;
  const withImage = products.filter((p) => p.primary_image_url).length;
  const avgTitleLen = withTitle > 0
    ? products.filter((p) => p.meta_title).reduce((s: number, p: any) => s + p.meta_title.length, 0) / withTitle
    : 0;
  const avgDescLen = withDesc > 0
    ? products.filter((p) => p.meta_description).reduce((s: number, p: any) => s + p.meta_description.length, 0) / withDesc
    : 0;
  const needsAttention = products.filter((p) => p.status === "available" && (!p.meta_title || !p.meta_description));
  const score = total > 0 ? Math.round((withMeta / total) * 100) : 0;

  const { data: lastProd } = await (supabase.from("products") as any)
    .select("updated_at").order("updated_at", { ascending: false }).limit(1).single();

  return { products, total, withMeta, withTitle, withDesc, withImage, avgTitleLen, avgDescLen, needsAttention, score, lastUpdated: lastProd?.updated_at ?? null };
}

async function AISEOSection({ data }: { data: Awaited<ReturnType<typeof getProductSEOData>> }) {
  let insight: { insight: string; recommendations: string[] } | null = null;
  let error: string | undefined;
  try {
    insight = await getSEOInsight({
      productsWithoutMeta: data.total - data.withMeta,
      totalProducts: data.total,
      avgTitleLength: Math.round(data.avgTitleLen),
      avgDescLength: Math.round(data.avgDescLen),
      productsNeedingAttention: data.needsAttention.map((p: any) => `${p.brand} ${p.model}`),
    });
  } catch (e) {
    error = e instanceof Error ? e.message : "AI unavailable";
  }
  return <StaticAIInsight insight={insight?.insight ?? null} recommendations={insight?.recommendations ?? []} error={error} />;
}

function SEOScore({ score }: { score: number }) {
  const color = score >= 80 ? "text-green-600" : score >= 50 ? "text-amber-500" : "text-red-500";
  const bg = score >= 80 ? "bg-green-50 border-green-200" : score >= 50 ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200";
  const ring = score >= 80 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const dash = 2 * Math.PI * 36;
  const filled = (score / 100) * dash;
  return (
    <div className={cn("rounded-[2.5rem] border p-8 flex items-center gap-8", bg)}>
      <div className="relative w-24 h-24 flex-shrink-0">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r="36" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <circle cx="40" cy="40" r="36" fill="none" stroke={ring} strokeWidth="8"
            strokeDasharray={`${filled} ${dash - filled}`} strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("text-2xl font-black", color)}>{score}</span>
        </div>
      </div>
      <div>
        <p className={cn("text-2xl font-black", color)}>
          {score >= 80 ? "Excellent SEO Coverage" : score >= 50 ? "Needs Improvement" : "Poor SEO Coverage"}
        </p>
        <p className="text-sm text-slate-600 mt-1">{score}% of products have both meta title and description.</p>
      </div>
    </div>
  );
}

function SEOStatusBadge({ hasTitle, hasDesc }: { hasTitle: boolean; hasDesc: boolean }) {
  if (hasTitle && hasDesc) return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-black uppercase tracking-wider">
      <CheckCircle2 className="w-3 h-3" /> Complete
    </span>
  );
  if (hasTitle || hasDesc) return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-black uppercase tracking-wider">
      <AlertTriangle className="w-3 h-3" /> Partial
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-black uppercase tracking-wider">
      <XCircle className="w-3 h-3" /> Missing
    </span>
  );
}

function TitleLengthBar({ length }: { length: number }) {
  const ideal = length >= 50 && length <= 60;
  const ok = length > 0 && length < 70;
  const color = ideal ? "bg-green-400" : ok ? "bg-amber-400" : "bg-red-400";
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full", color)} style={{ width: `${Math.min((length / 70) * 100, 100)}%` }} />
      </div>
      <span className="text-[10px] text-slate-400 tabular-nums">{length}</span>
    </div>
  );
}

interface SEOPageProps {
  searchParams: { tab?: string };
}

export default async function SEOPage({ searchParams }: SEOPageProps) {
  const activeTab = (searchParams?.tab ?? "products") as TabId;

  const [productData, seoConfig, pagesConfig] = await Promise.all([
    getProductSEOData(),
    getSiteSettings("seo_config"),
    getSiteSettings("page_seo"),
  ]);

  const baseUrl = seoConfig?.canonical_base || "https://kenkitrader.com";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
            <Search className="h-8 w-8 text-gold-500" />
            SEO Manager
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Full-site SEO: {productData.total} products · 8 static pages · sitemap · settings
          </p>
        </div>
        <Link
          href="/admin/inventory"
          className="flex items-center gap-2 bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-2xl transition-all shadow-lg"
        >
          <Edit3 className="w-3.5 h-3.5" /> Inventory
        </Link>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl overflow-x-auto">
        {TABS.map(({ id, label, icon: Icon }) => (
          <Link
            key={id}
            href={`/admin/seo?tab=${id}`}
            className={cn(
              "flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all",
              activeTab === id
                ? "bg-white text-navy-950 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            <Icon className="w-3.5 h-3.5" /> {label}
          </Link>
        ))}
      </div>

      {/* ─── PRODUCTS TAB ─── */}
      {activeTab === "products" && (
        <div className="space-y-8">
          <SEOScore score={productData.score} />

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Full Meta", value: productData.withMeta, total: productData.total, icon: CheckCircle2, color: "text-green-600" },
              { label: "Has Title", value: productData.withTitle, total: productData.total, icon: FileText, color: "text-blue-500" },
              { label: "Has Description", value: productData.withDesc, total: productData.total, icon: Globe, color: "text-purple-500" },
              { label: "Has Image", value: productData.withImage, total: productData.total, icon: BarChart3, color: "text-amber-500" },
            ].map(({ label, value, total, icon: Icon, color }) => (
              <div key={label} className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm">
                <Icon className={cn("w-5 h-5 mb-3", color)} />
                <p className="text-2xl font-black text-navy-950">{value}<span className="text-base text-slate-300 font-medium">/{total}</span></p>
                <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mt-1">{label}</p>
              </div>
            ))}
          </div>

          {/* AI Audit */}
          <Suspense fallback={<div className="h-40 rounded-[2.5rem] bg-navy-950/50 animate-pulse" />}>
            <AISEOSection data={productData} />
          </Suspense>

          {/* Needs attention */}
          {productData.needsAttention.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-[2.5rem] p-8">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-amber-700 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Active Listings Without SEO ({productData.needsAttention.length})
              </h2>
              <div className="space-y-2">
                {productData.needsAttention.slice(0, 10).map((p: any) => (
                  <div key={p.id} className="flex items-center justify-between bg-white/80 rounded-2xl px-5 py-3 gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-navy-950 truncate">{p.name}</p>
                      <p className="text-xs text-slate-400">{p.brand} {p.model}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <GenerateSEOButton product={p} />
                      <Link href={`/admin/inventory/${p.id}/edit`}
                        className="p-2 rounded-xl bg-navy-950 text-white hover:bg-amber-500 hover:text-navy-950 transition-all" title="Edit SEO">
                        <Edit3 className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full table */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">All Products — SEO Status</h2>
              <span className="text-xs text-slate-400">{productData.products.length} products</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50">
                    {["Product", "Status", "SEO Status", "Meta Description", "Title Length", "Actions"].map((h) => (
                      <th key={h} className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {productData.products.map((p: any) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5 max-w-[200px]">
                        <p className="text-sm font-bold text-navy-950 truncate">{p.brand} {p.model}</p>
                        <p className="text-xs text-slate-400 truncate">{p.slug}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={cn(
                          "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider",
                          p.status === "available" ? "bg-green-50 text-green-700" :
                          p.status === "sold" ? "bg-red-50 text-red-700" :
                          p.status === "reserved" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-500"
                        )}>{p.status}</span>
                      </td>
                      <td className="px-6 py-5">
                        <SEOStatusBadge hasTitle={!!p.meta_title} hasDesc={!!p.meta_description} />
                        {p.meta_title && (
                          <p className="text-[10px] text-slate-400 mt-1 truncate max-w-[160px]" title={p.meta_title}>{p.meta_title}</p>
                        )}
                      </td>
                      <td className="px-6 py-5">
                        {p.meta_description ? (
                          <p className="text-[10px] text-slate-500 truncate max-w-[180px]" title={p.meta_description}>{p.meta_description}</p>
                        ) : (
                          <span className="text-[10px] text-slate-300 italic">Not set</span>
                        )}
                      </td>
                      <td className="px-6 py-5"><TitleLengthBar length={p.meta_title?.length ?? 0} /></td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                          <GenerateSEOButton product={p} compact />
                          <Link href={`/admin/inventory/${p.id}/edit`}
                            className="p-2 rounded-xl bg-slate-100 text-navy-950 hover:bg-amber-500 hover:text-navy-950 transition-all" title="Edit">
                            <Edit3 className="w-3.5 h-3.5" />
                          </Link>
                          <Link href={`/inventory/${p.slug}`} target="_blank"
                            className="p-2 rounded-xl bg-slate-100 text-navy-950 hover:bg-navy-950 hover:text-white transition-all" title="View">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {productData.products.length === 0 && (
                <div className="py-20 text-center text-slate-400 font-medium">No products found.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── SITE PAGES TAB ─── */}
      {activeTab === "pages" && (
        <SitePagesSEOForm initialData={pagesConfig ?? {}} />
      )}

      {/* ─── SEO SETTINGS TAB ─── */}
      {activeTab === "settings" && (
        <SiteSEOForm initialData={seoConfig ?? {}} />
      )}

      {/* ─── SITEMAP TAB ─── */}
      {activeTab === "sitemap" && (
        <SitemapPanel
          productCount={productData.total}
          lastUpdated={productData.lastUpdated}
          baseUrl={baseUrl}
        />
      )}
    </div>
  );
}
