import type { Metadata } from "next";
import { getProducts } from "@/lib/database/products";
import { ProductCard } from "@/components/inventory/ProductCard";
import { FilterSidebar } from "@/components/inventory/FilterSidebar";
import { FilterSheet } from "@/components/inventory/FilterSheet";
import { SearchBar } from "@/components/inventory/SearchBar";
import { SortSelect } from "@/components/inventory/SortSelect";
import { ActiveFilters } from "@/components/inventory/ActiveFilters";
import { Pagination } from "@/components/inventory/Pagination";
import { PRODUCTS_PER_PAGE, COMPANY } from "@/lib/constants";
import type { FilterState, SortOption } from "@/types/product";
import { Package } from "lucide-react";

export const metadata: Metadata = {
  title: "All Machinery Stock",
  description: `Browse ${COMPANY.name}'s full inventory of new and used construction machinery. Excavators, bulldozers, cranes, generators and more — available for worldwide export from Japan.`,
};

interface SearchParams {
  category?: string;
  brand?: string;
  minYear?: string;
  maxYear?: string;
  condition?: string;
  q?: string;
  sort?: string;
  page?: string;
}

/**
 * Inventory listing page — Server Component using SSR.
 *
 * WHY SSR here (not SSG):
 * Filters arrive via URL searchParams (?category=excavators&brand=komatsu).
 * Each unique filter combination produces a different response. We can't
 * pre-generate all combinations at build time (exponential). SSR means
 * each request gets a fresh server-rendered result.
 *
 * WHY NOT client-side filtering:
 * 1. SEO: Google crawls /inventory?category=excavators and needs to see
 *    the filtered results in the HTML — client-side filtering hides this
 * 2. Performance: server sends only the ~12 products for this page/filter,
 *    not all 21+ products for client-side JS to filter through
 *
 * The searchParams prop is injected by Next.js — it contains whatever
 * query params are in the current URL. This is how SSR reads filter state.
 *
 * Client components (FilterSidebar, SearchBar, etc.) update the URL.
 * The URL change triggers a new SSR request. Server reads new searchParams.
 * New HTML streams back. Circle closes.
 */
export default async function InventoryPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  // Parse searchParams into a typed FilterState
  const filterState: FilterState = {
    category: searchParams.category,
    brand: searchParams.brand,
    minYear: searchParams.minYear ? parseInt(searchParams.minYear) : undefined,
    maxYear: searchParams.maxYear ? parseInt(searchParams.maxYear) : undefined,
    condition: searchParams.condition,
    q: searchParams.q,
    sort: (searchParams.sort as SortOption) ?? "newest",
    page: searchParams.page ? parseInt(searchParams.page) : 1,
  };

  // Count active filters for the mobile badge — must match useFilters logic
  const activeFilterCount = [
    searchParams.category,
    searchParams.brand,
    searchParams.condition,
    searchParams.q,
    searchParams.minYear,
    searchParams.maxYear,
  ].filter(Boolean).length;

  // Fetch filtered, sorted, paginated results server-side
  const result = await getProducts(filterState);
  const products = result.data?.products ?? [];
  const totalCount = result.data?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);
  const currentPage = filterState.page ?? 1;

  const hasActiveFilters = activeFilterCount > 0 || !!searchParams.q;

  return (
    <div className="bg-gray-50 min-h-screen">
        {/* Page header */}
        <div className="bg-navy-950 pt-24 pb-10">
          <div className="container-padded">
            <h1 className="text-display-md text-white mb-2">All Machinery Stock</h1>
            <p className="text-navy-300">
              {totalCount > 0
                ? `${totalCount} machine${totalCount !== 1 ? "s" : ""} available for worldwide export`
                : "Browse our inventory of construction equipment from Japan"}
            </p>
          </div>
        </div>

        <div className="container-padded py-8">
          {/* Top bar: search + sort + mobile filter trigger */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <SearchBar className="flex-1 min-w-[200px] max-w-sm" />
            <div className="flex items-center gap-3 ml-auto">
              <SortSelect />
              {/* Mobile filter button — hidden on lg+ (sidebar takes over) */}
              <div className="lg:hidden">
                <FilterSheet activeFilterCount={activeFilterCount} />
              </div>
            </div>
          </div>

          {/* Active filter pills */}
          {hasActiveFilters && (
            <div className="mb-6">
              <ActiveFilters />
            </div>
          )}

          {/* Main layout: sidebar + grid */}
          <div className="flex gap-8">
            {/* Desktop filter sidebar — hidden on mobile */}
            <div className="hidden lg:block">
              <FilterSidebar />
            </div>

            {/* Product grid */}
            <div className="flex-1 min-w-0">
              {result.error ? (
                <ErrorState />
              ) : products.length === 0 ? (
                <EmptyState hasFilters={hasActiveFilters} />
              ) : (
                <>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    role="list"
                    aria-label={`${totalCount} machinery results`}
                  >
                    {products.map((product, index) => (
                      <div key={product.id} role="listitem">
                        <ProductCard
                          product={product}
                          priority={index < 3}
                        />
                      </div>
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalCount={totalCount}
                    perPage={PRODUCTS_PER_PAGE}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
  );
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <Package className="w-12 h-12 text-gray-300 mb-4" aria-hidden="true" />
      <h2 className="text-lg font-semibold text-gray-700 mb-2">
        {hasFilters ? "No machines match your filters" : "No machines in stock"}
      </h2>
      <p className="text-gray-500 text-sm max-w-sm">
        {hasFilters
          ? "Try removing some filters or searching with different keywords."
          : "Check back soon or contact us to source a specific machine."}
      </p>
    </div>
  );
}

function ErrorState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-gray-500">
        Unable to load inventory. Please try again.
      </p>
    </div>
  );
}
