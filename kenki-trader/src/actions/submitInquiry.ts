"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const InquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  product_id: z.string().optional(),
  product_name: z.string().optional(),
});

export type InquiryFormData = z.infer<typeof InquirySchema>;

export type InquiryResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

export async function submitInquiry(data: InquiryFormData): Promise<InquiryResult> {
  const parsed = InquirySchema.safeParse(data);

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (value) fieldErrors[key] = value;
    }
    return { success: false, error: "Please fix the errors below.", fieldErrors };
  }

  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("inquiries") as any).insert({
    full_name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    company: parsed.data.company ?? null,
    message: parsed.data.message,
    product_id: parsed.data.product_id ?? null,
    product_name: parsed.data.product_name ?? null,
    status: "new",
    responded_at: null,
  });

  if (error) {
    console.error("submitInquiry DB error:", error.message);
    return { success: false, error: "Something went wrong. Please try again or contact us directly." };
  }

  revalidatePath("/admin/inquiries");
  return { success: true };
}
