import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * Unauthenticated Supabase client for build-time static generation.
 * Used ONLY in generateStaticParams where cookies() is not available.
 * Safe for public read-only queries (products with status='available').
 */
export function createStaticClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
