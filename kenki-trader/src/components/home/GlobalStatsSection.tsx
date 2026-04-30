"use client";

import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { COMPANY } from "@/lib/constants";
import { Globe2, HardHat, ShieldCheck, Truck } from "lucide-react";

interface StatItemProps {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ElementType;
  delay?: number;
}

function StatItem({ label, value, suffix = "", icon: Icon, delay = 0 }: StatItemProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000; // 2 seconds
      const increment = Math.ceil(end / (duration / 16)); // approx 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center p-6 border-r border-navy-100 last:border-0 md:border-r-0 md:border-b last:md:border-0 lg:border-b-0 lg:border-r lg:last:border-0"
      style={{
        animationDelay: `${delay}s`,
        animationFillMode: "both",
      }}
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600">
        <Icon className="h-6 w-6" />
      </div>
      <div className="text-3xl lg:text-4xl font-extrabold text-navy-950 mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-sm font-semibold uppercase tracking-wider text-navy-400">
        {label}
      </div>
    </div>
  );
}

export function GlobalStatsSection() {
  return (
    <section className="bg-white border-y border-navy-50 py-12 lg:py-16">
      <div className="container-padded">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatItem
            label="Years Experience"
            value={COMPANY.yearsExperience}
            suffix="+"
            icon={ShieldCheck}
            delay={0.1}
          />
          <StatItem
            label="Export Countries"
            value={COMPANY.exportCountries}
            suffix="+"
            icon={Globe2}
            delay={0.2}
          />
          <StatItem
            label="Machines Delivered"
            value={COMPANY.totalMachinesSold}
            suffix="+"
            icon={Truck}
            delay={0.3}
          />
          <StatItem
            label="Verified Listings"
            value={100} // Placeholder for stock
            suffix="+"
            icon={HardHat}
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}
