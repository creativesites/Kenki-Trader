"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function saveSiteSettings(key: string, value: any) {
  const supabase = await createClient();

  // 1. Verify Schema Visibility
  const { error: schemaError } = await (supabase.from("site_settings").select("key").limit(1) as any);
  
  if (schemaError && schemaError.message.includes('relation "site_settings" does not exist')) {
    console.error("CRITICAL: 'site_settings' table is missing in Supabase.");
    return { success: false, error: "SCHEMA_MISSING" };
  }

  // 2. Perform Upsert
  const { error } = await (supabase.from("site_settings") as any).upsert({
    key,
    value,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'key' });

  if (error) {
    console.error("saveSiteSettings Upsert Error:", error);
    // RLS violation — table exists but policies block writes from this session
    if (error.code === "42501") {
      return { success: false, error: "RLS_BLOCKED" };
    }
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/settings");
  revalidatePath("/api/chat"); // Also revalidate chat which uses these settings
  return { success: true };
}

export async function getSiteSettings(key: string) {
  const supabase = await createClient();
  const { data } = await (supabase.from("site_settings") as any)
    .select("value")
    .eq("key", key)
    .single();
  
  return data?.value || null;
}
