import { ProductGridSkeleton } from "@/components/inventory/ProductCardSkeleton";

/**
 * Loading UI for the /inventory route.
 * Next.js App Router automatically shows this while the Server Component
 * is fetching data during navigation (e.g. clicking "All Stock" link).
 *
 * This is different from the <Suspense> skeleton on the homepage:
 * - loading.tsx: shown during initial page navigation (route-level)
 * - <Suspense> fallback: shown while a specific async component resolves
 *
 * Both use the same skeleton components to maintain visual consistency.
 */
export default function InventoryLoading() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Mimic the header skeleton */}
      <div className="bg-navy-950 pt-24 pb-10">
        <div className="container-padded">
          <div className="h-10 bg-navy-800 rounded w-64 mb-2 animate-pulse" />
          <div className="h-5 bg-navy-800 rounded w-96 animate-pulse" />
        </div>
      </div>

      <div className="container-padded py-8">
        {/* Top bar skeleton */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 bg-gray-200 rounded-lg w-72 animate-pulse" />
          <div className="h-10 bg-gray-200 rounded-lg w-36 animate-pulse ml-auto" />
        </div>

        <div className="flex gap-8">
          {/* Sidebar skeleton */}
          <div className="hidden lg:block w-64 space-y-4">
            <div className="h-5 bg-gray-200 rounded w-24 animate-pulse" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 bg-gray-200 rounded animate-pulse" />
            ))}
          </div>

          {/* Grid skeleton */}
          <div className="flex-1">
            <ProductGridSkeleton count={9} />
          </div>
        </div>
      </div>
    </div>
  );
}
