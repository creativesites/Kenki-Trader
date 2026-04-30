"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface QuoteFormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  machineNeed: string;
}

const INITIAL_STATE: QuoteFormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  machineNeed: "",
};

export function QuickQuoteSection() {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  function updateField(key: keyof QuoteFormState, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "Hello Kenki Trader, we need a quotation.",
      `Name: ${form.fullName}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.machineNeed ? `Requirement: ${form.machineNeed}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    trackEvent("lead_submit_quote_form", {
      section: "homepage_quote",
      label: "quick_quote_whatsapp",
      type: "form_submit",
      has_requirement_note: Boolean(form.machineNeed),
    });

    setSubmitted(true);
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="section-padding bg-slate-50" aria-labelledby="quick-quote-heading">
      <div className="container-padded">
        <div className="mx-auto max-w-5xl rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in-up">
          <div className="mb-7">
            <h2 id="quick-quote-heading" className="text-display-sm text-navy-950 md:text-display-md font-extrabold">
              Request a <span className="text-gradient-gold">Quote</span> in Minutes
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              Keep required fields minimal for faster lead capture. Share your core details and our team can follow up quickly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="quote-full-name" className="mb-1.5 block text-sm font-semibold text-navy-900">
                Full Name
              </label>
              <input
                id="quote-full-name"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="quote-company" className="mb-1.5 block text-sm font-semibold text-navy-900">
                Company
              </label>
              <input
                id="quote-company"
                name="company"
                type="text"
                required
                autoComplete="organization"
                value={form.company}
                onChange={(e) => updateField("company", e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="quote-email" className="mb-1.5 block text-sm font-semibold text-navy-900">
                Work Email
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="quote-phone" className="mb-1.5 block text-sm font-semibold text-navy-900">
                Phone / WhatsApp Number
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="quote-machine-need" className="mb-1.5 block text-sm font-semibold text-navy-900">
                Equipment Requirement (Optional)
              </label>
              <textarea
                id="quote-machine-need"
                name="machineNeed"
                rows={4}
                placeholder="Example: Komatsu PC120 class excavator, 2018+, under 6,000 hours"
                value={form.machineNeed}
                onChange={(e) => updateField("machineNeed", e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition-all hover:scale-[1.02] shadow-gold-glow"
              >
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                Send Quote Request on WhatsApp
              </button>

              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Quote Request - Kenki Trader")}`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-gray-200 px-6 py-3 text-sm font-semibold text-navy-700 transition-colors hover:border-gold-400 hover:text-gold-700"
                data-analytics-event="cta_click"
                data-analytics-section="homepage_quote"
                data-analytics-label="email_quote_request"
                data-analytics-type="secondary"
                data-analytics-destination="email"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Prefer Email Instead
              </a>
            </div>
          </form>

          <p className="mt-4 text-xs text-gray-500" aria-live="polite">
            {submitted
              ? "Quote request opened in WhatsApp. Our team will respond with the next steps."
              : "By submitting, you allow Kenki Trader to contact you about your machinery request."}
          </p>
        </div>
      </div>
    </section>
  );
}
