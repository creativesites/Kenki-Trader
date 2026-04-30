"use server";

import { z } from "zod";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireAuth() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return supabase;
}

const ProductSchema = z.object({
  // Core identity
  name: z.string().min(2, "Name required"),
  brand: z.string().min(1, "Brand required"),
  model: z.string().min(1, "Model required"),
  category_id: z.string().min(1, "Category required"),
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
  spec_extra: z.string().optional(),
  // Pricing
  price: z.string().optional(),
  price_on_request: z.boolean().default(true),
  currency: z.string().default("USD"),
  // Content
  short_description: z.string().optional(),
  description: z.string().optional(),
  features: z.string().optional(),
  // Media
  primary_image_url: z.string().optional(),
  image_urls: z.string().optional(),
  // SEO
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  // Publishing
  is_featured: z.boolean().default(false),
  sort_order: z.string().optional(),
});

export type ProductFormData = z.infer<typeof ProductSchema>;

export type AdminProductResult =
  | { success: true }
  | { success: false; error: string };

function parseLines(text?: string): string[] {
  if (!text) return [];
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function buildSpecs(data: ProductFormData): Record<string, string> {
  const specs: Record<string, string> = {};

  if (data.spec_size) specs.size = data.spec_size;
  if (data.spec_serial_number) specs.serial_number = data.spec_serial_number;
  if (data.spec_engine) specs.engine = data.spec_engine;
  if (data.spec_max_output) specs.max_output = data.spec_max_output;

  // Parse freeform "Key: Value" lines
  if (data.spec_extra) {
    for (const line of parseLines(data.spec_extra)) {
      const colonIdx = line.indexOf(":");
      if (colonIdx > 0) {
        const k = line.slice(0, colonIdx).trim().toLowerCase().replace(/\s+/g, "_");
        const v = line.slice(colonIdx + 1).trim();
        if (k && v) specs[k] = v;
      }
    }
  }

  return specs;
}

function cleanProduct(data: ProductFormData, preserveSlug = false) {
  const specs = buildSpecs(data);
  const imageUrls = parseLines(data.image_urls);
  const features = parseLines(data.features);

  const base = {
    name: data.name,
    brand: data.brand,
    model: data.model,
    category_id: data.category_id,
    stock_number: data.stock_number || null,
    year: data.year ? Number(data.year) : null,
    operating_hours: data.operating_hours ? Number(data.operating_hours) : null,
    price: data.price ? Number(data.price) : null,
    price_on_request: data.price_on_request,
    currency: data.currency,
    condition: data.condition,
    status: data.status,
    description: data.description || null,
    short_description: data.short_description || null,
    primary_image_url: data.primary_image_url || null,
    image_urls: imageUrls.length > 0 ? imageUrls : null,
    port_of_loading: data.port_of_loading || null,
    features: features.length > 0 ? features : null,
    specs: Object.keys(specs).length > 0 ? specs : null,
    meta_title: data.meta_title || null,
    meta_description: data.meta_description || null,
    is_featured: data.is_featured,
    sort_order: data.sort_order ? Number(data.sort_order) : null,
  };

  if (preserveSlug) return base;

  return {
    ...base,
    slug: `${data.brand}-${data.model}-${Date.now()}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  };
}

export async function createProduct(data: ProductFormData): Promise<AdminProductResult> {
  const supabase = await requireAuth();

  const parsed = ProductSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: "Invalid product data." };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("products") as any).insert(cleanProduct(parsed.data));

  if (error) {
    console.error("createProduct error:", error.message);
    return { success: false, error: "Failed to create product." };
  }

  revalidatePath("/admin/inventory");
  revalidateTag("products");
  redirect("/admin/inventory");
}

export async function updateProduct(id: string, data: ProductFormData): Promise<AdminProductResult> {
  const supabase = await requireAuth();

  const parsed = ProductSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: "Invalid product data." };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("products") as any)
    .update({ ...cleanProduct(parsed.data, true), updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    console.error("updateProduct error:", error.message);
    return { success: false, error: "Failed to update product." };
  }

  revalidatePath("/admin/inventory");
  revalidateTag("products");
  redirect("/admin/inventory");
}

export async function updateProductStatus(
  id: string,
  status: "available" | "reserved" | "sold" | "hidden"
): Promise<AdminProductResult> {
  const supabase = await requireAuth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("products") as any)
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/inventory");
  revalidateTag("products");
  return { success: true };
}

export async function deleteProduct(id: string): Promise<AdminProductResult> {
  const supabase = await requireAuth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("products") as any).delete().eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/inventory");
  revalidateTag("products");
  return { success: true };
}

export async function updateProductSEO(
  id: string,
  seo: { meta_title: string; meta_description: string }
): Promise<AdminProductResult> {
  const supabase = await requireAuth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("products") as any)
    .update({ ...seo, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/inventory");
  revalidatePath("/admin/seo");
  revalidateTag("products");
  return { success: true };
}
