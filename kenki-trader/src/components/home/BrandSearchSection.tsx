"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const BRANDS_WITH_ICONS = [
  { name: "Caterpillar", slug: "caterpillar", icon: "/icons/makers/cat.jpeg" },
  { name: "Hitachi", slug: "hitachi", icon: "/icons/makers/hitachi.jpeg" },
  { name: "Komatsu", slug: "komatsu", icon: "/icons/makers/komaisu.jpeg" }, // Note the filename typo provided
  { name: "Kobelco", slug: "kobelco", icon: "/icons/makers/kobelco.jpeg" },
  { name: "Kubota", slug: "kubota", icon: "/icons/makers/kubota.jpeg" },
  { name: "Yanmar", slug: "yanmar", icon: "/icons/makers/yanmar.jpeg" },
  { name: "Tadano", slug: "tadano", icon: "/icons/makers/tadano.jpeg" },
  { name: "TCM", slug: "tcm", icon: "/icons/makers/tcm.jpeg" },
  { name: "Furukawa", slug: "furukawa", icon: "/icons/makers/furukawa.jpeg" },
  { name: "Isuzu", slug: "isuzu", icon: "/icons/makers/isuzu.jpeg" },
];

export function BrandSearchSection() {
  return (
    <section className="py-12 lg:py-20 bg-white" aria-labelledby="brand-search-heading">
      <div className="container-padded">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-left">
            <h2 id="brand-search-heading" className="text-display-sm font-extrabold text-navy-950 md:text-display-md">
              Search by <span className="text-gradient-gold">Global Brands</span>
            </h2>
            <p className="mt-3 text-lg text-navy-600">
              Direct access to Japan&apos;s most reliable machinery manufacturers.
            </p>
          </div>
          <Link
            href="/inventory"
            className="group inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-gold-600"
          >
            All Brands
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5">
          {BRANDS_WITH_ICONS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/inventory?brand=${brand.name}`}
              className="group flex flex-col items-center justify-center rounded-2xl border border-navy-50 bg-slate-50 p-6 transition-all hover:border-gold-400 hover:bg-white hover:shadow-elegant-glow"
            >
              <div className="relative mb-4 h-16 w-full overflow-hidden grayscale transition-all group-hover:grayscale-0">
                <Image
                  src={brand.icon}
                  alt={`${brand.name} logo`}
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              </div>
              <span className="text-sm font-bold text-navy-900 group-hover:text-gold-600">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
