"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

/**
 * Floating WhatsApp button — fixed bottom-right on all pages.
 * Client Component because it uses a dynamic message (could reference
 * product name via props in the future).
 *
 * Accessibility: icon-only buttons MUST have an aria-label so screen
 * readers announce the purpose. "Open WhatsApp chat" is descriptive
 * enough to be useful in a links list.
 */
export function WhatsAppButton({ productName }: { productName?: string }) {
  const message = productName
    ? `Hello Kenki Trader! I'm interested in the ${productName}. Can you provide more details?`
    : "Hello Kenki Trader! I'm interested in your machinery. Can you help?";

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp chat with Kenki Trader"
      className="fixed bottom-6 right-6 z-overlay bg-[#25D366] hover:bg-[#20BA5A] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
      data-analytics-event="lead_start_quote"
      data-analytics-section="floating_whatsapp"
      data-analytics-label={productName ? "product_whatsapp" : "global_whatsapp"}
      data-analytics-type="primary"
      data-analytics-destination="whatsapp"
    >
      <MessageCircle className="w-7 h-7" aria-hidden="true" />
    </a>
  );
}
