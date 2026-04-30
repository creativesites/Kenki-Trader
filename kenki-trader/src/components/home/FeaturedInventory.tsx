import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/database/products";
import { ProductCard } from "@/components/inventory/ProductCard";

/**
 * Featured Inventory — Async Server Component.
 *
 * This component fetches data directly (no API route, no useEffect, no SWR).
 * In Next.js App Router, async Server Components run on the server and their
 * data is available by the time the HTML reaches the client.
 *
 * In page.tsx, this is wrapped in <Suspense> with ProductGridSkeleton as the
 * fallback. This is Streaming SSR:
 * 1. Next.js sends the HTML shell (above-fold content) immediately
 * 2. As FeaturedInventory resolves, Next.js streams the HTML chunk
 * 3. The skeleton in the browser is replaced — no full page reload
 *
 * WHY this is better than the pages router approach (getServerSideProps):
 * - Each data-fetching component controls its own loading state
 * - The page shell (hero, category grid) loads instantly even if products are slow
 * - Concurrent data fetching: multiple Suspense boundaries resolve in parallel
 */
export async function FeaturedInventory() {
  const result = await getFeaturedProducts(6);

  if (result.error || !result.data || result.data.length === 0) {
    return null;
  }

  const { data: products } = result;

  return (
    <section
      className="section-padding bg-slate-50 relative overflow-hidden"
      aria-labelledby="featured-heading"
    >
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-gradient opacity-[0.02] pointer-events-none rounded-bl-full" aria-hidden="true" />
      
      <div className="container-padded relative z-10">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h2
              id="featured-heading"
              className="text-display-sm md:text-display-md text-navy-950 font-extrabold"
            >
              Featured <span className="text-gradient-gold">Used Machinery</span> from Japan
            </h2>
            <p className="text-navy-600 mt-3 text-lg max-w-2xl">
              Recently highlighted machines with detailed specifications and export availability
            </p>
          </div>
          <Link
            href="/inventory"
            className="group flex items-center gap-2 text-gold-600 hover:text-gold-700 font-bold text-sm transition-colors animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
            data-analytics-event="cta_click"
            data-analytics-section="featured_inventory"
            data-analytics-label="view_all_stock"
            data-analytics-type="text"
          >
            View all stock
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 3} // first 3 cards are above fold — preload their images
            />
          ))}
        </div>
      </div>
    </section>
  );
}
