import Link from "next/link";
import { ShieldCheck, FileSearch, BadgeCheck, Ship, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/constants";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Verified Stock Listings",
    description: "Machine details are reviewed before publishing so buyers can screen options with confidence.",
  },
  {
    icon: FileSearch,
    title: "Technical Documentation Support",
    description: "Spec sheets, machine details, and additional documentation support are available during inquiry.",
  },
  {
    icon: BadgeCheck,
    title: "Procurement-Ready Communication",
    description: "Clear quote communication for procurement teams, project engineers, and machinery resellers.",
  },
  {
    icon: Ship,
    title: "Export Logistics Experience",
    description: "Structured export coordination from Japan for international delivery requirements.",
  },
] as const;

export function TrustComplianceSection() {
  return (
    <section className="section-padding bg-navy-950" aria-labelledby="trust-compliance-heading">
      <div className="container-padded">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <h2 id="trust-compliance-heading" className="text-display-sm text-white md:text-display-md">
              Trust, Documentation, and Export Reliability
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-200">
              For heavy equipment procurement, credibility and technical clarity drive conversions.
              Kenki Trader combines sourcing experience with structured communication and documentation support.
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <dt className="text-xs uppercase tracking-wide text-navy-300">Experience</dt>
                <dd className="mt-1 text-2xl font-bold text-amber-400">{COMPANY.yearsExperience}+ yrs</dd>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <dt className="text-xs uppercase tracking-wide text-navy-300">Countries Served</dt>
                <dd className="mt-1 text-2xl font-bold text-amber-400">{COMPANY.exportCountries}+</dd>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <dt className="text-xs uppercase tracking-wide text-navy-300">Machines Delivered</dt>
                <dd className="mt-1 text-2xl font-bold text-amber-400">{COMPANY.totalMachinesSold}+</dd>
              </div>
            </dl>

            <Link
              href="/inventory"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
              data-analytics-event="cta_click"
              data-analytics-section="trust_compliance"
              data-analytics-label="explore_inventory_after_trust"
              data-analytics-type="text"
            >
              Explore available machines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-200">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
