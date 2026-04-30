import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CtaBanner() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Kenki Trader! We need help sourcing machinery not currently listed in stock."
  );

  return (
    <section
      className="bg-cta-gradient section-padding relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 bg-hero-mesh opacity-30" aria-hidden="true" />
      
      {/* Decorative gold rings */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 border-2 border-gold-500/20 rounded-full pointer-events-none animate-pulse-glow"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-60 h-60 border border-gold-500/10 rounded-full pointer-events-none animate-pulse-glow"
        style={{ animationDelay: '1s' }}
        aria-hidden="true"
      />

      <div className="container-padded relative z-10 text-center animate-fade-in-up">
        <h2
          id="cta-heading"
          className="text-display-sm md:text-display-md text-white font-extrabold mb-4"
        >
          Need a Machine <span className="text-gradient-gold">Not Listed</span> in Inventory?
        </h2>
        <p className="text-lg text-navy-200 mb-10 max-w-2xl mx-auto">
          Share your project requirement and we will source matching heavy equipment
          from Japan based on your timeline and budget expectations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/inventory"
            className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-bold px-8 py-4 rounded-md transition-all hover:scale-[1.02] shadow-elegant-glow hover:shadow-gold-glow"
            data-analytics-event="cta_click"
            data-analytics-section="final_banner"
            data-analytics-label="start_from_inventory"
            data-analytics-type="primary"
          >
            Start from Inventory
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-8 py-4 rounded-md transition-all hover:bg-white/10 hover:scale-[1.02]"
            data-analytics-event="lead_start_quote"
            data-analytics-section="final_banner"
            data-analytics-label="chat_for_custom_sourcing"
            data-analytics-type="secondary"
            data-analytics-destination="whatsapp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Chat for Custom Sourcing
          </a>
        </div>
      </div>
    </section>
  );
}
