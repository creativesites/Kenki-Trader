"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { createProduct, updateProduct } from "@/actions/admin/products";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { cn } from "@/lib/utils";
import type { CategoryRow } from "@/types/product";

const schema = z.object({
  // Core
  name: z.string().min(2, "Name required"),
  brand: z.string().min(1, "Brand required"),
  model: z.string().min(1, "Model required"),
  category_id: z.string().min(1, "Select a category"),
  stock_number: z.string().optional(),
  // Specs
  year: z.string().optional(),
  operating_hours: z.string().optional(),
  condition: z.enum(["new", "used", "excellent", "good", "fair", "as_is"]).default("used"),
  status: z.enum(["available", "reserved", "sold", "hidden"]).default("available"),
  port_of_loading: z.string().optional(),
  // Machine-specific specs (stored in JSONB)
  spec_size: z.string().optional(),
  spec_serial_number: z.string().optional(),
  spec_engine: z.string().optional(),
  spec_max_output: z.string().optional(),
  spec_extra: z.string().optional(), // freeform JSON or key:value lines
  // Pricing
  price: z.string().optional(),
  price_on_request: z.boolean().default(true),
  currency: z.string().default("USD"),
  // Content
  short_description: z.string().optional(),
  description: z.string().optional(),
  features: z.string().optional(), // newline-separated list
  // Media
  primary_image_url: z.string().optional(),
  image_urls: z.string().optional(), // newline-separated URLs
  // SEO
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  // Publishing
  is_featured: z.boolean().default(false),
  sort_order: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface ProductFormProps {
  categories: CategoryRow[];
  defaultValues?: Partial<FormValues>;
  productId?: string;
}

const TABS = ["General", "Specs", "Pricing", "Content", "Media", "SEO"] as const;
type Tab = (typeof TABS)[number];

const input = (err?: boolean) =>
  cn(
    "w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors",
    err ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
  );

const label = "block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
      <AlertCircle className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 pb-3 border-b border-slate-100">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function ProductForm({ categories, defaultValues, productId }: ProductFormProps) {
  const [serverError, setServerError] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("General");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      currency: "USD",
      condition: "used",
      status: "available",
      price_on_request: true,
      is_featured: false,
      ...defaultValues,
    },
  });

  const priceOnRequest = watch("price_on_request");

  async function onSubmit(data: FormValues) {
    setServerError("");
    const fn = productId ? updateProduct.bind(null, productId) : createProduct;
    const result = await (fn as (d: FormValues) => Promise<{ success: boolean; error?: string }>)(data);
    if (!result.success) {
      setServerError(result.error ?? "An unexpected error occurred.");
    }
  }

  // Track which tabs have validation errors
  const tabErrors: Partial<Record<Tab, boolean>> = {
    General: !!(errors.name || errors.brand || errors.model || errors.category_id),
    Specs: !!(errors.condition || errors.status),
    Pricing: false,
    Content: false,
    Media: false,
    SEO: false,
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-0">
      {serverError && (
        <div role="alert" className="mb-6 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
          {serverError}
        </div>
      )}

      {/* Tab bar */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-8 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
              activeTab === tab
                ? "bg-white text-navy-950 shadow-sm"
                : "text-slate-500 hover:text-slate-700",
              tabErrors[tab] && "text-red-600"
            )}
          >
            {tab}
            {tabErrors[tab] && <span className="ml-1 text-red-500">•</span>}
          </button>
        ))}
      </div>

      {/* ─── GENERAL ─────────────────────────────────── */}
      {activeTab === "General" && (
        <div className="space-y-6">
          <Section title="Identity">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="pf-name" className={label}>
                  Machine Name <span aria-hidden="true" className="text-red-500 normal-case">*</span>
                </label>
                <input id="pf-name" type="text" className={input(!!errors.name)} {...register("name")} placeholder="e.g. KOMATSU PC75UU-2" />
                <FieldError message={errors.name?.message} />
              </div>
              <div>
                <label htmlFor="pf-brand" className={label}>
                  Brand <span aria-hidden="true" className="text-red-500 normal-case">*</span>
                </label>
                <input id="pf-brand" type="text" className={input(!!errors.brand)} {...register("brand")} placeholder="e.g. KOMATSU" />
                <FieldError message={errors.brand?.message} />
              </div>
              <div>
                <label htmlFor="pf-model" className={label}>
                  Model <span aria-hidden="true" className="text-red-500 normal-case">*</span>
                </label>
                <input id="pf-model" type="text" className={input(!!errors.model)} {...register("model")} placeholder="e.g. PC75UU-2" />
                <FieldError message={errors.model?.message} />
              </div>
              <div>
                <label htmlFor="pf-stock" className={label}>Stock Number</label>
                <input id="pf-stock" type="text" className={input()} {...register("stock_number")} placeholder="e.g. 332" />
              </div>
              <div>
                <label htmlFor="pf-category" className={label}>
                  Category <span aria-hidden="true" className="text-red-500 normal-case">*</span>
                </label>
                <select id="pf-category" className={input(!!errors.category_id)} {...register("category_id")}>
                  <option value="">Select category…</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <FieldError message={errors.category_id?.message} />
              </div>
            </div>
          </Section>

          <Section title="Status">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="pf-condition" className={label}>
                  Condition <span aria-hidden="true" className="text-red-500 normal-case">*</span>
                </label>
                <select id="pf-condition" className={input(!!errors.condition)} {...register("condition")}>
                  <option value="new">New</option>
                  <option value="used">Used</option>
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                  <option value="as_is">As-Is</option>
                </select>
                <FieldError message={errors.condition?.message} />
              </div>
              <div>
                <label htmlFor="pf-status" className={label}>Listing Status</label>
                <select id="pf-status" className={input()} {...register("status")}>
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                  <option value="hidden">Hidden</option>
                </select>
              </div>
              <div>
                <label htmlFor="pf-sort" className={label}>Sort Order</label>
                <input id="pf-sort" type="number" min="0" className={input()} {...register("sort_order")} placeholder="10" />
              </div>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <input
                id="pf-featured"
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 accent-amber-500"
                {...register("is_featured")}
              />
              <label htmlFor="pf-featured" className="text-sm font-semibold text-slate-700">
                Feature on homepage (shows in &quot;Hot Deals&quot; slider)
              </label>
            </div>
          </Section>
        </div>
      )}

      {/* ─── SPECS ───────────────────────────────────── */}
      {activeTab === "Specs" && (
        <div className="space-y-6">
          <Section title="Core Specs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="pf-year" className={label}>Year / Model Year</label>
                <input id="pf-year" type="number" min="1970" max="2030" className={input()} {...register("year")} placeholder="2015" />
              </div>
              <div>
                <label htmlFor="pf-hours" className={label}>Operating Hours</label>
                <input id="pf-hours" type="number" min="0" className={input()} {...register("operating_hours")} placeholder="2500" />
              </div>
              <div>
                <label htmlFor="pf-port" className={label}>Port of Loading</label>
                <input id="pf-port" type="text" className={input()} {...register("port_of_loading")} placeholder="Nagoya" />
              </div>
            </div>
          </Section>

          <Section title="Machine Specs">
            <p className="text-xs text-slate-500 -mt-2">Stored in the specs panel on the product detail page.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pf-serial" className={label}>Serial / Chassis No.</label>
                <input id="pf-serial" type="text" className={input()} {...register("spec_serial_number")} placeholder="e.g. PC75UU1234" />
              </div>
              <div>
                <label htmlFor="pf-size" className={label}>Size / Weight Class</label>
                <input id="pf-size" type="text" className={input()} {...register("spec_size")} placeholder="e.g. 11 ton - 20 ton" />
              </div>
              <div>
                <label htmlFor="pf-engine" className={label}>Engine</label>
                <input id="pf-engine" type="text" className={input()} {...register("spec_engine")} placeholder="e.g. Komatsu 4D95L" />
              </div>
              <div>
                <label htmlFor="pf-output" className={label}>Max Output / Capacity</label>
                <input id="pf-output" type="text" className={input()} {...register("spec_max_output")} placeholder="e.g. 400 ton/hr" />
              </div>
            </div>
            <div>
              <label htmlFor="pf-specextra" className={label}>Extra Specs (one per line: Key: Value)</label>
              <textarea
                id="pf-specextra"
                rows={4}
                className={input() + " resize-none font-mono text-xs"}
                {...register("spec_extra")}
                placeholder={"Bucket Capacity: 0.45m³\nTrack Type: Rubber\nBucket Width: 600mm"}
              />
              <p className="text-[11px] text-slate-400 mt-1">Format: Label: Value (one per line)</p>
            </div>
          </Section>
        </div>
      )}

      {/* ─── PRICING ─────────────────────────────────── */}
      {activeTab === "Pricing" && (
        <div className="space-y-6">
          <Section title="Pricing">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
              <input
                id="pf-por"
                type="checkbox"
                className="w-4 h-4 rounded border-amber-300 accent-amber-500"
                {...register("price_on_request")}
              />
              <label htmlFor="pf-por" className="text-sm font-semibold text-amber-900">
                Price on Request — hide price from public listing
              </label>
            </div>

            {!priceOnRequest && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pf-price" className={label}>Listed Price</label>
                  <input id="pf-price" type="number" min="0" step="100" className={input()} {...register("price")} placeholder="25000" />
                </div>
                <div>
                  <label htmlFor="pf-currency" className={label}>Currency</label>
                  <select id="pf-currency" className={input()} {...register("currency")}>
                    <option value="USD">USD — US Dollar</option>
                    <option value="JPY">JPY — Japanese Yen</option>
                    <option value="EUR">EUR — Euro</option>
                    <option value="GBP">GBP — British Pound</option>
                    <option value="AUD">AUD — Australian Dollar</option>
                  </select>
                </div>
              </div>
            )}
          </Section>
        </div>
      )}

      {/* ─── CONTENT ─────────────────────────────────── */}
      {activeTab === "Content" && (
        <div className="space-y-6">
          <Section title="Descriptions">
            <div>
              <label htmlFor="pf-short" className={label}>Short Description</label>
              <input id="pf-short" type="text" className={input()} {...register("short_description")} placeholder="One-line summary shown on listing cards" />
            </div>
            <div>
              <label htmlFor="pf-desc" className={label}>Full Description</label>
              <textarea id="pf-desc" rows={6} className={input() + " resize-none"} {...register("description")} placeholder="Detailed machine description, specifications narrative, history…" />
            </div>
          </Section>

          <Section title="Features List">
            <div>
              <label htmlFor="pf-features" className={label}>Key Features (one per line)</label>
              <textarea
                id="pf-features"
                rows={5}
                className={input() + " resize-none"}
                {...register("features")}
                placeholder={"Ultra short tail swing design\nKomatsu 4D95L engine\nRubber track pads\nIdeal for tight urban sites"}
              />
              <p className="text-[11px] text-slate-400 mt-1">Each line becomes a bullet point on the product page.</p>
            </div>
          </Section>
        </div>
      )}

      {/* ─── MEDIA ───────────────────────────────────── */}
      {activeTab === "Media" && (
        <div className="space-y-6">
          <Section title="Product Images">
            <p className="text-xs text-slate-500 -mt-2">
              Upload directly or paste URLs. Drag cards to reorder. Star an image to set it as the primary listing photo.
            </p>
            <ImageUpload
              urls={
                watch("image_urls")
                  ? watch("image_urls")!.split("\n").filter(Boolean)
                  : []
              }
              primaryUrl={watch("primary_image_url") ?? ""}
              onUrlsChange={(urls) => {
                setValue("image_urls", urls.join("\n"), { shouldDirty: true });
              }}
              onPrimaryChange={(url) => {
                setValue("primary_image_url", url, { shouldDirty: true });
              }}
            />
          </Section>
        </div>
      )}

      {/* ─── SEO ─────────────────────────────────────── */}
      {activeTab === "SEO" && (
        <div className="space-y-6">
          <Section title="Search Engine Optimisation">
            <p className="text-xs text-slate-500 -mt-2">
              Leave blank to auto-generate from machine data. Custom values override the default template.
            </p>
            <div>
              <label htmlFor="pf-meta-title" className={label}>SEO Title</label>
              <input
                id="pf-meta-title"
                type="text"
                maxLength={70}
                className={input()}
                {...register("meta_title")}
                placeholder="e.g. KOMATSU PC75UU-2 Excavator (2012) — Kenki Trader"
              />
              <p className="text-[11px] text-slate-400 mt-1">Recommended: 50–70 characters</p>
            </div>
            <div>
              <label htmlFor="pf-meta-desc" className={label}>SEO Meta Description</label>
              <textarea
                id="pf-meta-desc"
                rows={3}
                maxLength={160}
                className={input() + " resize-none"}
                {...register("meta_description")}
                placeholder="Used KOMATSU PC75UU-2 compact excavator, 2012, 2645 hrs. Available for export from Japan."
              />
              <p className="text-[11px] text-slate-400 mt-1">Recommended: 140–160 characters</p>
            </div>
          </Section>

          <Section title="Open Graph Preview">
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
              <div className="h-32 bg-slate-200 flex items-center justify-center relative">
                {watch("primary_image_url") ? (
                  <Image src={watch("primary_image_url")!} alt="" fill className="object-cover opacity-60" unoptimized />
                ) : (
                  <span className="text-slate-400 text-sm">No image selected</span>
                )}
              </div>
              <div className="p-4 space-y-1">
                <p className="text-[11px] text-slate-400 uppercase tracking-widest">kenkitrader.com</p>
                <p className="text-sm font-bold text-slate-900 line-clamp-2">
                  {watch("meta_title") || watch("name") || "Machine Name"}
                </p>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {watch("meta_description") || watch("short_description") || watch("description") || "Description preview…"}
                </p>
              </div>
            </div>
          </Section>
        </div>
      )}

      {/* ─── Sticky footer ───────────────────────────── */}
      <div className="flex items-center justify-between gap-4 mt-10 pt-6 border-t border-slate-100 sticky bottom-0 bg-white pb-2">
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-navy-950 hover:bg-gold-500 hover:text-navy-950 disabled:opacity-60 text-white font-black text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-navy-950/20"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            )}
            {productId ? "Save Changes" : "Create Listing"}
          </button>
          <a
            href="/admin/inventory"
            className="border border-slate-200 hover:border-slate-300 text-slate-600 font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors"
          >
            Cancel
          </a>
        </div>
        <span className="text-[11px] text-slate-400 hidden sm:block">
          {productId ? "Editing existing listing" : "Creating new listing"}
        </span>
      </div>
    </form>
  );
}
