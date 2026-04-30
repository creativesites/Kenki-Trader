"use client";

import { useState } from "react";
import { RefreshCw, ExternalLink, CheckCircle2, Loader2, Map, FileText, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface SitemapPanelProps {
  productCount: number;
  lastUpdated: string | null;
  baseUrl: string;
}

export function SitemapPanel({ productCount, lastUpdated, baseUrl }: SitemapPanelProps) {
  const [revalidating, setRevalidating] = useState(false);
  const [revalidated, setRevalidated] = useState(false);
  const [error, setError] = useState("");

  async function handleRevalidate() {
    setRevalidating(true);
    setError("");
    try {
      const res = await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "products" }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setRevalidated(true);
      setTimeout(() => setRevalidated(false), 4000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Revalidation failed");
    } finally {
      setRevalidating(false);
    }
  }

  const staticPages = [
    "/",
    "/inventory",
    "/how-to-buy",
    "/why-choose-us",
    "/faq",
    "/export-info",
    "/about",
    "/contact",
  ];

  const totalUrls = staticPages.length + productCount;

  return (
    <div className="space-y-8">
      {/* Sitemap status card */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm">
        <div className="flex items-start justify-between gap-6 mb-8 border-b border-slate-100 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-navy-50 flex items-center justify-center">
              <Map className="w-5 h-5 text-navy-950" />
            </div>
            <div>
              <h3 className="text-lg font-black text-navy-950">XML Sitemap</h3>
              <a
                href={`${baseUrl}/sitemap.xml`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-amber-600 hover:text-amber-700 flex items-center gap-1 mt-0.5"
              >
                {baseUrl}/sitemap.xml <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRevalidate}
            disabled={revalidating}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-lg",
              revalidated ? "bg-green-500 text-white" : "bg-navy-950 text-white hover:bg-amber-500 hover:text-navy-950"
            )}
          >
            {revalidating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : revalidated ? <CheckCircle2 className="w-3.5 h-3.5" /> : <RefreshCw className="w-3.5 h-3.5" />}
            {revalidating ? "Revalidating…" : revalidated ? "Cache Cleared" : "Revalidate Cache"}
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-6">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total URLs", value: totalUrls },
            { label: "Static Pages", value: staticPages.length },
            { label: "Product Pages", value: productCount },
            { label: "Last Updated", value: lastUpdated ? new Date(lastUpdated).toLocaleDateString() : "—" },
          ].map(({ label, value }) => (
            <div key={label} className="bg-slate-50 rounded-2xl p-5 text-center">
              <p className="text-2xl font-black text-navy-950">{value}</p>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* URL list preview */}
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Static Pages in Sitemap</p>
          {staticPages.map((page) => (
            <div key={page} className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <span className="text-sm font-mono text-navy-950">{baseUrl}{page}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-green-600 font-black uppercase">indexed</span>
                <a href={page} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-navy-950 transition-colors">
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
          {productCount > 0 && (
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-amber-50 border border-amber-100">
              <span className="text-sm font-bold text-navy-950">+ {productCount} product pages at /inventory/[slug]</span>
              <span className="text-[10px] text-amber-600 font-black uppercase">dynamic</span>
            </div>
          )}
        </div>
      </div>

      {/* Robots.txt */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm">
        <h3 className="text-lg font-black text-navy-950 flex items-center gap-3 mb-6">
          <FileText className="w-5 h-5 text-slate-400" /> robots.txt
        </h3>
        <div className="bg-navy-950 rounded-2xl p-6">
          <pre className="text-xs font-mono text-navy-200 leading-relaxed">{`User-agent: *
Allow: /

# Block admin area
Disallow: /admin/
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml`}</pre>
        </div>
        <p className="text-xs text-slate-400 mt-3">
          robots.txt is auto-generated by Next.js from{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded text-navy-950">src/app/robots.ts</code>.
          Edit that file to change crawl rules.
        </p>
        <a
          href="/robots.txt"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 text-xs font-bold text-amber-600 hover:text-amber-700"
        >
          View live robots.txt <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Google Search Console */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-900 rounded-[2.5rem] p-10 space-y-6">
        <h3 className="text-lg font-black text-white">Submit to Search Engines</h3>
        <p className="text-navy-300 text-sm">
          After updating your sitemap, submit it to search engines to accelerate indexing.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              name: "Google Search Console",
              url: "https://search.google.com/search-console",
              hint: "Sitemaps → Add sitemap URL",
            },
            {
              name: "Bing Webmaster Tools",
              url: "https://www.bing.com/webmasters",
              hint: "Sitemaps → Submit sitemap",
            },
            {
              name: "Yandex Webmaster",
              url: "https://webmaster.yandex.com",
              hint: "Indexing → Sitemap files",
            },
          ].map(({ name, url, hint }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <p className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">{name}</p>
              <p className="text-xs text-navy-400 mt-1">{hint}</p>
              <ExternalLink className="w-3.5 h-3.5 text-navy-500 group-hover:text-amber-400 mt-3 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
