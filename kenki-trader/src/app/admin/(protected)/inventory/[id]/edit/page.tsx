import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/ProductForm";
import type { CategoryRow } from "@/types/product";

export const metadata: Metadata = {
  title: "Edit Machine — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

async function getProductAndCategories(id: string) {
  const supabase = await createClient();

  const [productRes, catRes] = await Promise.all([
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (supabase.from("products") as any).select("*").eq("id", id).single(),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (supabase.from("categories") as any).select("*").order("sort_order", { ascending: true }),
  ]);

  return {
    product: productRes.data as Record<string, unknown> | null,
    categories: (catRes.data ?? []) as CategoryRow[],
  };
}

interface EditProductPageProps {
  params: { id: string };
}

function specsToFormFields(specs: unknown): {
  spec_size: string;
  spec_serial_number: string;
  spec_engine: string;
  spec_max_output: string;
  spec_extra: string;
} {
  const PROMOTED = new Set(["size", "serial_number", "engine", "max_output"]);

  if (!specs || typeof specs !== "object") {
    return { spec_size: "", spec_serial_number: "", spec_engine: "", spec_max_output: "", spec_extra: "" };
  }

  const s = specs as Record<string, string>;
  const extraLines: string[] = [];

  for (const [k, v] of Object.entries(s)) {
    if (!PROMOTED.has(k)) {
      const label = k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      extraLines.push(`${label}: ${v}`);
    }
  }

  return {
    spec_size: s.size ?? "",
    spec_serial_number: s.serial_number ?? "",
    spec_engine: s.engine ?? "",
    spec_max_output: s.max_output ?? "",
    spec_extra: extraLines.join("\n"),
  };
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { product, categories } = await getProductAndCategories(params.id);

  if (!product) notFound();

  const specFields = specsToFormFields(product.specs);

  // image_urls: DB stores string[] → join to newline string for textarea
  const imageUrlsStr = Array.isArray(product.image_urls)
    ? (product.image_urls as string[]).join("\n")
    : "";

  // features: DB stores string[] → join to newline string for textarea
  const featuresStr = Array.isArray(product.features)
    ? (product.features as string[]).join("\n")
    : "";

  const defaultValues = {
    // Core
    name: String(product.name ?? ""),
    brand: String(product.brand ?? ""),
    model: String(product.model ?? ""),
    category_id: String(product.category_id ?? ""),
    stock_number: product.stock_number ? String(product.stock_number) : "",
    // Specs
    year: product.year ? String(product.year) : "",
    operating_hours: product.operating_hours ? String(product.operating_hours) : "",
    condition: (product.condition as "new" | "used" | "excellent" | "good" | "fair" | "as_is") ?? "used",
    status: (product.status as "available" | "reserved" | "sold" | "hidden") ?? "available",
    port_of_loading: product.port_of_loading ? String(product.port_of_loading) : "",
    // Machine-specific specs
    ...specFields,
    // Pricing
    price: product.price ? String(product.price) : "",
    price_on_request: Boolean(product.price_on_request),
    currency: String(product.currency ?? "USD"),
    // Content
    short_description: product.short_description ? String(product.short_description) : "",
    description: product.description ? String(product.description) : "",
    features: featuresStr,
    // Media
    primary_image_url: product.primary_image_url ? String(product.primary_image_url) : "",
    image_urls: imageUrlsStr,
    // SEO
    meta_title: product.meta_title ? String(product.meta_title) : "",
    meta_description: product.meta_description ? String(product.meta_description) : "",
    // Publishing
    is_featured: Boolean(product.is_featured),
    sort_order: product.sort_order != null ? String(product.sort_order) : "",
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1 text-sm text-gray-500" role="list">
          <li><Link href="/admin" className="hover:text-navy-950 transition-colors">Dashboard</Link></li>
          <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
          <li><Link href="/admin/inventory" className="hover:text-navy-950 transition-colors">Inventory</Link></li>
          <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
          <li className="text-navy-950 font-medium truncate max-w-[200px]">
            {String(product.name)}
          </li>
        </ol>
      </nav>

      <div>
        <h1 className="text-2xl font-bold text-navy-950">Edit Machine</h1>
        <p className="text-gray-500 text-sm mt-1 truncate">{String(product.brand)} {String(product.model)}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 lg:p-8 max-w-3xl">
        <ProductForm
          categories={categories}
          defaultValues={defaultValues}
          productId={params.id}
        />
      </div>
    </div>
  );
}
