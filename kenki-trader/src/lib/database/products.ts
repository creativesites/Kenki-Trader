import { createClient } from "@/lib/supabase/server";
import type {
  FilterState,
  ProductWithCategory,
  QueryResult,
} from "@/types/product";
import { PRODUCTS_PER_PAGE } from "@/lib/constants";

/**
 * Fetch products from the DB with optional filters, sorting, and pagination.
 *
 * WHY server-side filtering (not client-side):
 * - Search engine bots see the filtered results (SEO crawlability)
 * - We only transfer the data the user needs (not all 21+ products)
 * - The URL is the source of truth — filters arrive via searchParams
 */
export async function getProducts(
  filters: FilterState = {}
): Promise<QueryResult<{ products: ProductWithCategory[]; totalCount: number }>> {
  const supabase = await createClient();
  const page = filters.page ?? 1;
  const limit = filters.limit ?? PRODUCTS_PER_PAGE;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("products")
    .select("*, categories(*)", { count: "exact" })
    .eq("status", "available");

  // Full-text search
  if (filters.q) {
    query = query.textSearch("name", filters.q, { type: "websearch" });
  }

  // Category filter (join via slug)
  if (filters.category) {
    query = query.eq("categories.slug", filters.category);
  }

  // Brand filter
  if (filters.brand) {
    query = query.ilike("brand", `%${filters.brand}%`);
  }

  // Year range
  if (filters.minYear) {
    query = query.gte("year", filters.minYear);
  }
  if (filters.maxYear) {
    query = query.lte("year", filters.maxYear);
  }

  // Condition
  if (filters.condition) {
    query = query.eq("condition", filters.condition);
  }

  // Price range (only for products with a listed price)
  if (filters.minPrice) {
    query = query.gte("price", filters.minPrice);
  }
  if (filters.maxPrice) {
    query = query.lte("price", filters.maxPrice);
  }

  // Sorting
  switch (filters.sort) {
    case "price-asc":
      query = query.order("price", { ascending: true, nullsFirst: false });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false, nullsFirst: false });
      break;
    case "year-desc":
      query = query.order("year", { ascending: false });
      break;
    case "year-asc":
      query = query.order("year", { ascending: true });
      break;
    case "oldest":
      query = query.order("created_at", { ascending: true });
      break;
    case "newest":
    default:
      query = query.order("is_featured", { ascending: false })
                   .order("created_at", { ascending: false });
      break;
  }

  // Pagination
  query = query.range(offset, offset + limit - 1);

  const { data, error, count } = await query;

  if (error) {
    console.error("getProducts error:", error.message);
    return { data: null, error: new Error(error.message) };
  }

  return {
    data: {
      products: (data ?? []) as ProductWithCategory[],
      totalCount: count ?? 0,
    },
    error: null,
  };
}

/** Fetch a single product by its URL slug. Used in /inventory/[slug]. */
export async function getProductBySlug(
  slug: string
): Promise<QueryResult<ProductWithCategory>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("slug", slug)
    .eq("status", "available")
    .single();

  if (error) return { data: null, error: new Error(error.message) };
  return { data: data as ProductWithCategory, error: null };
}

/** Fetch featured products for the homepage. */
export async function getFeaturedProducts(
  limit: number = 6
): Promise<QueryResult<ProductWithCategory[]>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("status", "available")
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(limit);

  if (error) return { data: null, error: new Error(error.message) };

  // Fallback: if no featured products, return latest
  if (!data || data.length === 0) {
    const { data: latest, error: latestError } = await supabase
      .from("products")
      .select("*, categories(*)")
      .eq("status", "available")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (latestError) return { data: null, error: new Error(latestError.message) };
    return { data: (latest ?? []) as ProductWithCategory[], error: null };
  }

  return { data: data as ProductWithCategory[], error: null };
}

/** Fetch all product slugs — used by generateStaticParams to pre-render product pages. */
export async function getAllProductSlugs(): Promise<string[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("products")
    .select("slug")
    .eq("status", "available");

  return (data ?? []).map((row) => (row as { slug: string }).slug);
}

/** Fetch products in the same category — for the "Related Products" section. */
export async function getRelatedProducts(
  categoryId: string,
  excludeSlug: string,
  limit: number = 4
): Promise<QueryResult<ProductWithCategory[]>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("category_id", categoryId)
    .eq("status", "available")
    .neq("slug", excludeSlug)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) return { data: null, error: new Error(error.message) };
  return { data: (data ?? []) as ProductWithCategory[], error: null };
}
