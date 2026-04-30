"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const ContactSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

export type ContactFormData = z.infer<typeof ContactSchema>;

export type ContactResult =
  | { success: true }
  | { success: false; error: string };

export async function submitContact(data: ContactFormData): Promise<ContactResult> {
  const parsed = ContactSchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: "Please check all required fields." };
  }

  const supabase = await createClient();

  // 1. Create/Update Lead in CRM
  await (supabase.from("leads") as any).upsert({
    email: parsed.data.email,
    name: parsed.data.full_name,
    phone: parsed.data.phone ?? null,
    status: "new",
    last_active: new Date().toISOString(),
  }, { onConflict: 'email' });

  // 2. Insert message
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("contact_messages") as any).insert({
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    subject: parsed.data.subject,
    message: parsed.data.message,
    read: false,
  });

  if (error) {
    console.error("submitContact DB error:", error.message);
    return { success: false, error: "Something went wrong. Please email us directly at csd@kenkitrader.com" };
  }

  return { success: true };
}
