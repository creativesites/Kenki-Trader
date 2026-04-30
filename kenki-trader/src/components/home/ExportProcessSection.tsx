import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    title: "Shortlist Machines",
    description:
      "Filter inventory by category, brand, and specs to identify equipment aligned with project needs.",
  },
  {
    title: "Review Technical Details",
    description:
      "Confirm year, operating hours, condition, and required documentation before procurement approval.",
  },
  {
    title: "Request Quote",
    description:
      "Submit essentials (name, company, email, phone) for faster quotation turnaround.",
  },
  {
    title: "Coordinate Export",
    description:
      "Finalize logistics and shipment steps for international delivery from Japan.",
  },
] as const;

export function ExportProcessSection() {
  return (
    <section className="section-padding bg-white" aria-labelledby="export-process-heading">
      <div className="container-padded">
        <div className="mb-10 text-center">
          <h2 id="export-process-heading" className="text-display-sm text-navy-950 md:text-display-md">
            From Inquiry to Export in 4 Steps
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-600">
            A clear buying process improves response speed and removes friction in complex machinery procurement.
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-gray-200 p-5">
              <p className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950 text-sm font-bold text-white">
                {index + 1}
              </p>
              <h3 className="text-lg text-navy-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 text-center">
          <Link
            href="/inventory"
            className="inline-flex items-center gap-2 rounded-md bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            data-analytics-event="cta_click"
            data-analytics-section="export_process"
            data-analytics-label="start_shortlisting"
            data-analytics-type="primary"
          >
            Start Shortlisting
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
