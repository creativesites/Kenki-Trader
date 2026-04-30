import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Globe2,
  FileCheck2,
  CheckCircle2,
} from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

/**
 * Hero Section — Server Component (no JavaScript needed).
 *
 * Design decisions:
 * - Full viewport height with bg-hero-gradient (CSS gradient, no image dependency)
 * - The heading uses a mix of white and amber to highlight the key word
 * - Two CTAs: primary (amber/action) and secondary (ghost/WhatsApp)
 * - Trust signals strip below the fold
 *
 * Performance note: The background is a CSS gradient — zero image request.
 * When a hero image is added, it must use priority={true} so Next.js adds
 * a <link rel="preload"> in <head> to avoid it being the LCP bottleneck.
 */
export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Kenki Trader! We need a fast quotation for heavy machinery from Japan."
  );

  return (
    <section
      className="relative overflow-hidden bg-hero-gradient pt-28 pb-16 md:pt-32 md:pb-24"
      aria-label="Hero section"
    >
      {/* Premium Mesh Background */}
      <div
        className="absolute inset-0 opacity-50 bg-hero-mesh"
        aria-hidden="true"
      />

      {/* Accent glow */}
      <div
        className="absolute top-20 right-8 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none gpu-layer"
        aria-hidden="true"
      />

      <div className="container-padded relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <ShieldCheck className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span className="text-sm font-medium text-white">
                Verified Japanese stock and export-ready documentation
              </span>
            </div>

            <h1 className="mb-6 text-display-md leading-tight text-white md:text-display-xl lg:text-display-2xl animate-reveal" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
              High-Performance <span className="text-gradient-gold">Heavy Machinery from Japan</span> for Infrastructure Projects Worldwide
            </h1>

            <p className="mb-10 max-w-3xl text-lg leading-relaxed text-navy-200 md:text-xl animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
              {COMPANY.name} helps procurement teams source used excavators,
              wheel loaders, bulldozers, cranes, generators, and specialized
              equipment with fast quote turnaround and reliable export logistics.
            </p>

            <div className="mb-10 flex flex-col gap-4 sm:flex-row animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
              <Link
                href="/inventory"
                className="group relative inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-4 text-base font-bold text-navy-950 shadow-gold-glow transition-all hover:scale-[1.02] hover:shadow-elegant-glow"
                data-analytics-event="cta_click"
                data-analytics-section="hero"
                data-analytics-label="browse_verified_inventory"
                data-analytics-type="primary"
                data-analytics-destination="/inventory"
              >
                Browse Verified Inventory
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:scale-[1.02]"
                data-analytics-event="cta_click"
                data-analytics-section="hero"
                data-analytics-label="whatsapp_fast_quote"
                data-analytics-type="secondary"
                data-analytics-destination="whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Get Fast Quote on WhatsApp
              </a>
            </div>

            <ul
              className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
              aria-label="Key value points for procurement teams"
            >
              {[
                { icon: Globe2, text: "Export support across Africa, Asia, and the Middle East" },
                { icon: FileCheck2, text: "Specs, inspection details, and sourcing guidance" },
                { icon: CheckCircle2, text: "10+ years serving contractors and dealers" },
              ].map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-navy-100 transition-colors hover:bg-white/10 hover:border-white/20"
                >
                  <Icon className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="glass-panel p-6 md:p-8 animate-float"
            style={{ animationDelay: '0.3s' }}
            aria-label="Procurement snapshot"
          >
            <h2 className="mb-3 text-display-xs text-white">Procurement Snapshot</h2>
            <p className="mb-6 text-sm leading-relaxed text-navy-200">
              Find machines by category, brand, and year, then request a quotation
              directly with your project requirements.
            </p>

            <dl className="space-y-4">
              <div className="group flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10">
                <dt className="text-sm text-navy-200">Experience</dt>
                <dd className="text-lg font-bold text-gradient-gold">{COMPANY.yearsExperience}+ Years</dd>
              </div>
              <div className="group flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10">
                <dt className="text-sm text-navy-200">Export Markets</dt>
                <dd className="text-lg font-bold text-gradient-gold">{COMPANY.exportCountries}+ Countries</dd>
              </div>
              <div className="group flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10">
                <dt className="text-sm text-navy-200">Machines Delivered</dt>
                <dd className="text-lg font-bold text-gradient-gold">{COMPANY.totalMachinesSold}+</dd>
              </div>
            </dl>

            <p className="mt-6 text-xs text-navy-300">
              Need CAD files, spec sheets, or compliance references for a tender?
              Request them when you submit your quote inquiry.
            </p>
          </aside>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden="true">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/30 pt-2">
          <div className="h-2 w-1 rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
