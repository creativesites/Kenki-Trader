"use client";

import { useState } from "react";
import { Save, Loader2, CheckCircle, Globe, Image as ImageIcon, Code, Lock, AlertCircle } from "lucide-react";
import { saveSiteSettings } from "@/actions/admin/settings";
import { cn } from "@/lib/utils";

interface SiteSEOFormProps {
  initialData: any;
}

export function SiteSEOForm({ initialData }: SiteSEOFormProps) {
  const [data, setData] = useState(initialData ?? {});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [schemaMissing, setSchemaMissing] = useState(false);

  function set(key: string, value: unknown) {
    setData((prev: any) => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    setLoading(true);
    setSuccess(false);
    setSchemaMissing(false);
    const result = await saveSiteSettings("seo_config", data);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else if (result.error === "SCHEMA_MISSING") {
      setSchemaMissing(true);
    }
    setLoading(false);
  }

  const inp = "w-full rounded-2xl border border-slate-100 bg-slate-50 px-5 py-3.5 text-sm font-medium text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all";
  const lbl = "text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2";

  return (
    <div className="space-y-8">
      {schemaMissing && (
        <div className="bg-red-50 border border-red-200 rounded-[2rem] p-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-red-900 mb-2">site_settings table not found — run this SQL in Supabase:</p>
              <pre className="text-xs font-mono bg-navy-950 text-gold-500 p-4 rounded-xl overflow-x-auto">{`CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);`}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Title & Description */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-6">
        <h3 className="text-lg font-black text-navy-950 flex items-center gap-3 border-b border-slate-100 pb-6">
          <Globe className="w-5 h-5 text-amber-500" /> Global Title & Description
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={lbl}>Site Name</label>
            <input type="text" value={data.site_name || ""} onChange={(e) => set("site_name", e.target.value)} placeholder="Kenki Trader" className={inp} />
          </div>
          <div>
            <label className={lbl}>Title Template</label>
            <input type="text" value={data.title_template || ""} onChange={(e) => set("title_template", e.target.value)} placeholder="%s | Kenki Trader" className={inp} />
            <p className="text-xs text-slate-400 mt-1">Use %s as the page title placeholder.</p>
          </div>
        </div>
        <div>
          <label className={lbl}>Default Meta Description (160 chars max)</label>
          <textarea rows={3} maxLength={160} value={data.default_description || ""} onChange={(e) => set("default_description", e.target.value)}
            placeholder="Buy used heavy machinery from Japan. Komatsu, Caterpillar, Hitachi — exported worldwide by Kenki Trader."
            className={inp + " resize-none"} />
          <div className="flex justify-between mt-1">
            <p className="text-xs text-slate-400">Fallback when page has no custom meta description.</p>
            <span className={cn("text-xs font-bold", (data.default_description?.length ?? 0) > 150 ? "text-amber-500" : "text-slate-400")}>
              {data.default_description?.length ?? 0}/160
            </span>
          </div>
        </div>
        <div>
          <label className={lbl}>Default Keywords (comma-separated)</label>
          <input type="text" value={data.default_keywords || ""} onChange={(e) => set("default_keywords", e.target.value)}
            placeholder="used excavator Japan, heavy machinery export, Komatsu Caterpillar, used forklift" className={inp} />
        </div>
      </div>

      {/* Open Graph */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-6">
        <h3 className="text-lg font-black text-navy-950 flex items-center gap-3 border-b border-slate-100 pb-6">
          <ImageIcon className="w-5 h-5 text-blue-500" /> Open Graph & Social Cards
        </h3>
        <div>
          <label className={lbl}>Default OG Image URL</label>
          <input type="url" value={data.og_image || ""} onChange={(e) => set("og_image", e.target.value)}
            placeholder="https://kenkitrader.com/images/og-default.jpg" className={inp + " font-mono"} />
          <p className="text-xs text-slate-400 mt-1">Recommended: 1200×630px. Used when no product image is available.</p>
        </div>
        {data.og_image && (
          <div className="relative h-32 w-64 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
            <img src={data.og_image} alt="OG preview" className="w-full h-full object-cover" />
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={lbl}>Twitter Card Type</label>
            <select value={data.twitter_card || "summary_large_image"} onChange={(e) => set("twitter_card", e.target.value)} className={inp}>
              <option value="summary_large_image">summary_large_image (recommended)</option>
              <option value="summary">summary</option>
            </select>
          </div>
          <div>
            <label className={lbl}>Twitter / X Handle</label>
            <input type="text" value={data.twitter_handle || ""} onChange={(e) => set("twitter_handle", e.target.value)} placeholder="@kenkitrader" className={inp + " font-mono"} />
          </div>
        </div>
      </div>

      {/* Verification codes */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-6">
        <h3 className="text-lg font-black text-navy-950 flex items-center gap-3 border-b border-slate-100 pb-6">
          <Code className="w-5 h-5 text-purple-500" /> Verification & Tracking IDs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { key: "google_verification", label: "Google Search Console", placeholder: "abc123..." },
            { key: "ga4_id", label: "Google Analytics GA4 ID", placeholder: "G-XXXXXXXXXX" },
            { key: "bing_verification", label: "Bing Webmaster", placeholder: "abc123..." },
            { key: "fb_pixel_id", label: "Facebook Pixel ID", placeholder: "123456789" },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className={lbl}>{label}</label>
              <input type="text" value={data[key] || ""} onChange={(e) => set(key, e.target.value)} placeholder={placeholder} className={inp + " font-mono"} />
            </div>
          ))}
        </div>
      </div>

      {/* Canonical & Indexing */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-6">
        <h3 className="text-lg font-black text-navy-950 flex items-center gap-3 border-b border-slate-100 pb-6">
          <Lock className="w-5 h-5 text-slate-500" /> Canonical URL & Indexing
        </h3>
        <div>
          <label className={lbl}>Canonical Base URL</label>
          <input type="url" value={data.canonical_base || ""} onChange={(e) => set("canonical_base", e.target.value)}
            placeholder="https://kenkitrader.com" className={inp + " font-mono"} />
          <p className="text-xs text-slate-400 mt-1">No trailing slash. Used to build canonical tags on all pages.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <label className="flex items-start gap-3 p-5 rounded-2xl border border-slate-100 bg-slate-50 cursor-pointer hover:border-amber-300 transition-colors">
            <input type="checkbox" checked={data.index_site ?? true} onChange={(e) => set("index_site", e.target.checked)} className="mt-0.5 accent-amber-500" />
            <div>
              <p className="text-sm font-bold text-navy-950">Allow search engine indexing</p>
              <p className="text-xs text-slate-400 mt-0.5">Uncheck during development</p>
            </div>
          </label>
          <label className="flex items-start gap-3 p-5 rounded-2xl border border-slate-100 bg-slate-50 cursor-pointer hover:border-amber-300 transition-colors">
            <input type="checkbox" checked={data.sitemap_enabled ?? true} onChange={(e) => set("sitemap_enabled", e.target.checked)} className="mt-0.5 accent-amber-500" />
            <div>
              <p className="text-sm font-bold text-navy-950">Enable XML sitemap</p>
              <p className="text-xs text-slate-400 mt-0.5">Served at /sitemap.xml</p>
            </div>
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={handleSave} disabled={loading}
          className={cn(
            "flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all",
            success ? "bg-green-500 text-white" : "bg-navy-950 text-white hover:bg-gold-500 hover:text-navy-950"
          )}>
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : success ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {loading ? "Saving…" : success ? "Saved" : "Save SEO Settings"}
        </button>
      </div>
    </div>
  );
}
