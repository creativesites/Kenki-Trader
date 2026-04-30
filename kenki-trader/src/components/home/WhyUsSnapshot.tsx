import { Shield, Globe, Clock, Award } from "lucide-react";
import { COMPANY } from "@/lib/constants";

const STATS = [
  {
    icon: Clock,
    value: `${COMPANY.yearsExperience}+`,
    label: "Years Experience",
    description: "Sourcing machinery from Japan since 2013",
  },
  {
    icon: Globe,
    value: `${COMPANY.exportCountries}+`,
    label: "Export Countries",
    description: "Trusted by clients across 5 continents",
  },
  {
    icon: Award,
    value: `${COMPANY.totalMachinesSold}+`,
    label: "Machines Delivered",
    description: "Successfully shipped worldwide",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Verified Stock",
    description: "Every machine inspected before listing",
  },
];

/**
 * Why Us Snapshot — Server Component.
 * Dark navy background creates contrast between sections on the homepage.
 * The AnimatedCounter client component would be added here in Phase 7
 * for the count-up animation on scroll.
 */
export function WhyUsSnapshot() {
  return (
    <section
      className="bg-navy-950 section-padding"
      aria-labelledby="why-us-heading"
    >
      <div className="container-padded">
        <div className="text-center mb-12">
          <h2
            id="why-us-heading"
            className="text-display-sm md:text-display-md text-white mb-4"
          >
            Why Choose Kenki Trader?
          </h2>
          <p className="text-lg text-navy-300 max-w-2xl mx-auto">
            We&apos;ve helped clients source machinery for major road, bridge,
            and construction projects worldwide.
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(({ icon: Icon, value, label, description }) => (
            <div
              key={label}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-amber-400" aria-hidden="true" />
              </div>
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block text-display-md text-amber-400 font-bold mb-1">
                  {value}
                </span>
                <span className="block text-white font-semibold text-sm mb-2">
                  {label}
                </span>
                <span className="block text-navy-400 text-xs leading-relaxed">
                  {description}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
