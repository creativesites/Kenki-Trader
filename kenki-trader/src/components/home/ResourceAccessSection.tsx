import { FileText, DraftingCompass, Shield, Ship } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

const RESOURCE_CARDS = [
  {
    icon: FileText,
    title: "Spec Sheets and Machine Details",
    description: "Request technical data to compare models for tender and project decisions.",
    message: "Hello Kenki Trader. Please share spec sheets and machine details for shortlisted units.",
  },
  {
    icon: DraftingCompass,
    title: "CAD and Dimensional Support",
    description: "Ask for available dimensional references and technical documentation support.",
    message: "Hello Kenki Trader. We need CAD or dimensional references for equipment planning.",
  },
  {
    icon: Shield,
    title: "Compliance and Inspection Support",
    description: "Request available compliance-related and inspection documentation during inquiry.",
    message: "Hello Kenki Trader. Please advise on available compliance and inspection documents.",
  },
  {
    icon: Ship,
    title: "Export and Shipping Guidance",
    description: "Get logistics clarification on export workflow, lead times, and shipment planning.",
    message: "Hello Kenki Trader. We need export and shipping guidance for our machinery order.",
  },
] as const;

export function ResourceAccessSection() {
  return (
    <section className="section-padding bg-gray-50" aria-labelledby="resource-access-heading">
      <div className="container-padded">
        <div className="mb-10 text-center">
          <h2 id="resource-access-heading" className="text-display-sm text-navy-950 md:text-display-md">
            Technical Resource Access for Buyers
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-gray-600">
            Keep technical content easy to access. Request documents directly from each path and move procurement forward faster.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {RESOURCE_CARDS.map((card) => {
            const Icon = card.icon;
            const href = buildWhatsAppUrl(card.message);

            return (
              <article key={card.title} className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl text-navy-950">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{card.description}</p>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:border-amber-300 hover:text-amber-700"
                  data-analytics-event="cta_click"
                  data-analytics-section="resource_access"
                  data-analytics-label={card.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}
                  data-analytics-type="secondary"
                  data-analytics-destination="whatsapp"
                >
                  Request via WhatsApp
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
