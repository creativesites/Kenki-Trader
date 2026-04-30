import { createClient } from "@/lib/supabase/server";
import type { CategoryRow, QueryResult } from "@/types/product";

export interface CategoryWithCount extends CategoryRow {
  product_count: number;
}

/** Fetch all categories ordered by sort_order. Product counts come from a separate query. */
export async function getCategories(): Promise<QueryResult<CategoryWithCount[]>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) return { data: null, error: new Error(error.message) };
  if (!data) return { data: [], error: null };

  // Return categories — product counts will be added as we build out the full schema
  const categoriesWithCount = (data as CategoryRow[]).map((cat) => ({
    ...cat,
    product_count: 0,
  }));

  return { data: categoriesWithCount, error: null };
}

/** Fetch a single category by slug. */
export async function getCategoryBySlug(
  slug: string
): Promise<QueryResult<CategoryRow>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return { data: null, error: new Error(error.message) };
  return { data: data as CategoryRow, error: null };
}
