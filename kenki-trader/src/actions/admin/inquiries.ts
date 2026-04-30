"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function requireAuth() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return supabase;
}

export async function updateInquiryStatus(
  id: string,
  status: "new" | "contacted" | "closed"
): Promise<{ success: boolean; error?: string }> {
  const supabase = await requireAuth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("inquiries") as any)
    .update({
      status,
      ...(status === "contacted" ? { responded_at: new Date().toISOString() } : {}),
    })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
  return { success: true };
}
