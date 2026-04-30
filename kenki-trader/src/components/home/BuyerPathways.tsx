import Link from "next/link";
import { Building2, HardHat, BriefcaseBusiness, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

const BUYER_PATHS = [
  {
    icon: BriefcaseBusiness,
    title: "Procurement Managers",
    description:
      "Shortlist in-stock equipment quickly, compare options, and request formal quotations for tenders.",
    href: "/inventory?sort=newest",
    cta: "View Latest Stock",
    queryMessage:
      "Hello Kenki Trader. We need a formal quotation package for upcoming infrastructure procurement.",
  },
  {
    icon: HardHat,
    title: "Site Engineers",
    description:
      "Review year, hours, and machine details to evaluate technical fit before procurement approval.",
    href: "/inventory?category=excavators",
    cta: "Browse Technical Listings",
    queryMessage:
      "Hello Kenki Trader. Please help us review technical options for site engineering requirements.",
  },
  {
    icon: Building2,
    title: "Dealers and Resellers",
    description:
      "Source multiple units from Japan with faster response and reliable export process coordination.",
    href: "/inventory?sort=year-desc",
    cta: "Explore High-Demand Units",
    queryMessage:
      "Hello Kenki Trader. We need bulk sourcing support for resale inventory.",
  },
] as const;

export function BuyerPathways() {
  return (
    <section className="section-padding bg-slate-50 relative overflow-hidden" aria-labelledby="buyer-paths-heading">
      <div className="container-padded relative z-10">
        <div className="mb-12 text-center animate-fade-in-up">
          <h2 id="buyer-paths-heading" className="text-display-sm text-navy-950 md:text-display-md font-extrabold">
            Start by Your Buying Role
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-600">
            Structured journeys reduce friction for complex B2B equipment decisions.
            Pick your role and move directly to the right action.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {BUYER_PATHS.map((path) => {
            const Icon = path.icon;
            const whatsappUrl = buildWhatsAppUrl(path.queryMessage);

            return (
              <article key={path.title} className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-bold text-navy-950">{path.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{path.description}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={path.href}
                    className="inline-flex items-center gap-2 rounded-md bg-navy-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-gold-500"
                    data-analytics-event="cta_click"
                    data-analytics-section="buyer_paths"
                    data-analytics-label={path.title.toLowerCase().replace(/\s+/g, "_")}
                    data-analytics-type="primary"
                  >
                    {path.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:border-gold-400 hover:text-gold-600"
                    data-analytics-event="cta_click"
                    data-analytics-section="buyer_paths"
                    data-analytics-label={`${path.title.toLowerCase().replace(/\s+/g, "_")}_whatsapp`}
                    data-analytics-type="secondary"
                    data-analytics-destination="whatsapp"
                  >
                    Ask for Sourcing Help
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
