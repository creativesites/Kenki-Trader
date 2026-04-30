import Link from "next/link";
import {
  Shovel,
  Truck,
  Zap,
  Package,
  Route,
  ArrowUp,
  Layers,
  Navigation,
  Car,
  Wrench,
  Hammer,
  Factory,
  Wind,
  Construction,
  LucideIcon,
} from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

// Map icon name strings (stored in constants) to actual Lucide components
const ICON_MAP: Record<string, LucideIcon> = {
  Shovel,
  Truck,
  Zap,
  Package,
  Route,
  ArrowUp,
  Layers,
  Navigation,
  Car,
  Wrench,
  Hammer,
  Factory,
  Wind,
  Construction,
};

/**
 * Category Grid — Server Component.
 *
 * 4-col desktop → 3-col tablet → 2-col mobile.
 * Hover effect: scale up + amber border — achieved entirely with Tailwind
 * transition utilities (no JavaScript, no CSS-in-JS).
 *
 * Links use ?category=slug query param which the inventory SSR page reads
 * via searchParams to pre-filter results server-side.
 */
export function CategoryGrid() {
  return (
    <section className="section-padding bg-white" aria-labelledby="categories-heading">
      <div className="container-padded">
        <div className="text-center mb-12">
          <h2
            id="categories-heading"
            className="text-display-sm md:text-display-md text-navy-950 mb-4"
          >
            Browse by Category
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            16+ equipment categories sourced from top Japanese manufacturers
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] ?? Wrench;
            return (
              <Link
                key={cat.slug}
                href={`/inventory?category=${cat.slug}`}
                className="group flex flex-col items-center gap-3 p-5 rounded-xl border border-gray-100 bg-white hover:border-amber-400 hover:shadow-card-hover transition-all duration-200"
                aria-label={`Browse ${cat.name}`}
              >
                <div className="w-12 h-12 rounded-lg bg-navy-950/5 group-hover:bg-amber-500/10 flex items-center justify-center transition-colors duration-200">
                  <Icon
                    className="w-6 h-6 text-navy-600 group-hover:text-amber-500 transition-colors duration-200"
                    aria-hidden="true"
                  />
                </div>
                <span className="text-sm font-medium text-navy-800 group-hover:text-navy-950 text-center leading-tight transition-colors duration-200">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
