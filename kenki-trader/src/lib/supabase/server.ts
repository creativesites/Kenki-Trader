import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";

/**
 * Server-side Supabase client (Server Components, Server Actions, Route Handlers).
 *
 * WHY @supabase/ssr over the plain browser client here:
 * The browser client stores the session in localStorage — inaccessible on the
 * server. @supabase/ssr reads/writes the session from HTTP cookies instead,
 * so the same authenticated session is available in Server Components without
 * any client-side hydration required. This is critical for SSR auth.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // setAll is called from Server Components where cookies cannot be
            // mutated. The middleware will handle session refresh instead.
          }
        },
      },
    }
  );
}
