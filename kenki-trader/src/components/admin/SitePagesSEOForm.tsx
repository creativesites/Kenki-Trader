"use client";

import { useState } from "react";
import { Save, Loader2, CheckCircle, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { saveSiteSettings } from "@/actions/admin/settings";
import { cn } from "@/lib/utils";

const STATIC_PAGES = [
  { path: "/", label: "Homepage", description: "Main landing page with hero, categories, featured inventory" },
  { path: "/inventory", label: "All Inventory", description: "Full machinery catalog with filters and search" },
  { path: "/how-to-buy", label: "How to Buy", description: "Step-by-step buying guide for international customers" },
  { path: "/why-choose-us", label: "Why Choose Us", description: "Company value propositions and credentials" },
  { path: "/faq", label: "FAQ", description: "Frequently asked questions about exporting machinery" },
  { path: "/export-info", label: "Export Info", description: "Shipping regions, documentation, and logistics" },
  { path: "/about", label: "About Us", description: "Company story, team, and history" },
  { path: "/contact", label: "Contact", description: "Contact form and company location details" },
];

interface PageSEO {
  title: string;
  description: string;
  og_image?: string;
  keywords?: string;
  no_index?: boolean;
}

interface SitePagesSEOFormProps {
  initialData: Record<string, PageSEO>;
}

export function SitePagesSEOForm({ initialData }: SitePagesSEOFormProps) {
  const [pages, setPages] = useState<Record<string, PageSEO>>(initialData ?? {});
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<string | null>(STATIC_PAGES[0].path);

  function updatePage(path: string, key: keyof PageSEO, value: string | boolean) {
    setPages((prev) => ({
      ...prev,
      [path]: { ...prev[path], [key]: value },
    }));
  }

  async function savePage(path: string) {
    setSaving(path);
    const pageData = pages[path] ?? {};
    await saveSiteSettings(`page_seo_${path.replace(/\//g, "_") || "home"}`, pageData);
    setSaved((prev) => new Set(Array.from(prev).concat(path)));
    setTimeout(() => setSaved((prev) => { const n = new Set(Array.from(prev)); n.delete(path); return n; }), 3000);
    setSaving(null);
  }

  const inp = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all";
  const lbl = "text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1.5";

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500 mb-6">
        Override SEO metadata for each static page. These values are stored in the database and can be fetched at build time.
        <span className="text-amber-600 font-semibold"> Note: Pages must read from site_settings to use these overrides.</span>
      </p>

      {STATIC_PAGES.map(({ path, label, description }) => {
        const isOpen = expanded === path;
        const pageData = pages[path] ?? {};
        const hasData = pageData.title || pageData.description;
        const isSaving = saving === path;
        const isSaved = saved.has(path);

        return (
          <div key={path} className={cn(
            "rounded-[2rem] border transition-all overflow-hidden",
            isOpen ? "border-amber-300 shadow-md" : "border-slate-100 bg-white hover:border-slate-200"
          )}>
            {/* Header */}
            <button
              type="button"
              onClick={() => setExpanded(isOpen ? null : path)}
              className="w-full flex items-center justify-between px-8 py-5 text-left"
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-2 h-2 rounded-full flex-shrink-0",
                  hasData ? "bg-green-400" : "bg-slate-300"
                )} />
                <div>
                  <p className="text-sm font-black text-navy-950">{label}</p>
                  <p className="text-xs text-slate-400 font-mono">{path}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {hasData && (
                  <span className="text-[10px] font-black uppercase tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    Configured
                  </span>
                )}
                <a
                  href={path}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-navy-950 hover:bg-slate-100 transition-all"
                  title="View page"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </div>
            </button>

            {/* Expanded content */}
            {isOpen && (
              <div className="px-8 pb-8 space-y-5 border-t border-slate-100 pt-6">
                <p className="text-xs text-slate-400">{description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className={lbl}>SEO Title (50–60 chars)</label>
                    <input
                      type="text"
                      maxLength={70}
                      value={pageData.title || ""}
                      onChange={(e) => updatePage(path, "title", e.target.value)}
                      placeholder={`${label} — Kenki Trader`}
                      className={inp}
                    />
                    <div className="flex justify-between mt-1">
                      <p className="text-xs text-slate-400">Leave blank to use page default.</p>
                      <span className={cn("text-xs font-bold", (pageData.title?.length ?? 0) > 60 ? "text-red-500" : "text-slate-400")}>
                        {pageData.title?.length ?? 0}/70
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className={lbl}>Meta Description (140–160 chars)</label>
                    <textarea
                      rows={3}
                      maxLength={160}
                      value={pageData.description || ""}
                      onChange={(e) => updatePage(path, "description", e.target.value)}
                      placeholder="Page-specific description for search engine results..."
                      className={inp + " resize-none"}
                    />
                    <div className="flex justify-between mt-1">
                      <p className="text-xs text-slate-400">Overrides global default description.</p>
                      <span className={cn("text-xs font-bold", (pageData.description?.length ?? 0) > 150 ? "text-amber-500" : "text-slate-400")}>
                        {pageData.description?.length ?? 0}/160
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className={lbl}>OG Image URL (optional)</label>
                    <input
                      type="url"
                      value={pageData.og_image || ""}
                      onChange={(e) => updatePage(path, "og_image", e.target.value)}
                      placeholder="https://kenkitrader.com/images/..."
                      className={inp + " font-mono"}
                    />
                  </div>

                  <div>
                    <label className={lbl}>Page Keywords (optional)</label>
                    <input
                      type="text"
                      value={pageData.keywords || ""}
                      onChange={(e) => updatePage(path, "keywords", e.target.value)}
                      placeholder="used excavator, heavy machinery Japan..."
                      className={inp}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pageData.no_index ?? false}
                      onChange={(e) => updatePage(path, "no_index", e.target.checked)}
                      className="accent-red-500"
                    />
                    <span className="text-xs font-bold text-slate-600">
                      No-index this page (hide from search engines)
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => savePage(path)}
                    disabled={!!isSaving}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all",
                      isSaved ? "bg-green-500 text-white" : "bg-navy-950 text-white hover:bg-amber-500 hover:text-navy-950"
                    )}
                  >
                    {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : isSaved ? <CheckCircle className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                    {isSaving ? "Saving…" : isSaved ? "Saved" : "Save Page"}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
