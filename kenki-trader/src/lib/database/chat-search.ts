import { createClient } from "@/lib/supabase/server";

export async function searchInventoryForChat(query: string) {
  const supabase = await createClient();
  
  // Search for brands, names, or categories that match the query
  const { data, error } = await supabase
    .from("products")
    .select("name, brand, year, price, condition, slug, status")
    .eq("status", "available")
    .or(`name.ilike.%${query}%,brand.ilike.%${query}%`)
    .limit(5);

  if (error) {
    console.error("searchInventoryForChat error:", error);
    return [];
  }

  return data || [];
}
