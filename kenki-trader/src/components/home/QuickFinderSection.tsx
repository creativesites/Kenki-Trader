"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Search, ArrowRight, Loader2, XCircle } from "lucide-react";
import { BRANDS, CATEGORIES, CONDITIONS } from "@/lib/constants";
import { ProductCard } from "@/components/inventory/ProductCard";
import { ProductGridSkeleton } from "@/components/inventory/ProductCardSkeleton";
import { createClient } from "@/lib/supabase/client";
import { ProductWithCategory } from "@/types/product";
import { cn } from "@/lib/utils";

interface Filters {
  category: string;
  brand: string;
  condition: string;
  minYear: string;
}

export function QuickFinderSection() {
  const [filters, setFilters] = useState<Filters>({
    category: "",
    brand: "",
    condition: "",
    minYear: "",
  });
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  const supabase = createClient();

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setHasSearched(true);
    
    try {
      let query = supabase
        .from("products")
        .select(`
          *,
          categories (
            id,
            name,
            slug
          )
        `, { count: "exact" })
        .eq("status", "available")
        .order("created_at", { ascending: false })
        .limit(8);

      if (filters.category) {
        // First get category ID from slug
        const { data: catData } = await supabase
          .from("categories")
          .select("id")
          .eq("slug", filters.category)
          .single();
        
        if (catData) {
          query = query.eq("category_id", catData.id);
        }
      }

      if (filters.brand) {
        query = query.eq("brand", filters.brand);
      }

      if (filters.condition) {
        query = query.eq("condition", filters.condition);
      }

      if (filters.minYear) {
        query = query.gte("year", parseInt(filters.minYear));
      }

      const { data, count, error } = await query;

      if (error) throw error;
      
      setProducts(data as any || []);
      setTotalCount(count || 0);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  }, [filters, supabase]);

  // Initial load or handle search button
  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    fetchProducts();
  };

  const updateFilter = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section className="section-padding bg-slate-50/50" aria-labelledby="quick-finder-heading">
      <div className="container-padded">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 id="quick-finder-heading" className="text-display-sm font-extrabold text-navy-950 md:text-display-md">
              <span className="text-gradient-gold">Smart Finder</span> Technology
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Filter Japan&apos;s verified inventory in real-time. Find the exact match for your project requirements.
            </p>
          </div>
          <Link
            href="/inventory"
            className="group inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-gold-600"
          >
            Go to Full Inventory
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="mb-12 rounded-2xl border border-navy-100 bg-white p-6 shadow-elegant-glow">
          <form onSubmit={handleSearch} className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="finder-category" className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-500">
                Category
              </label>
              <select
                id="finder-category"
                value={filters.category}
                onChange={(e) => updateFilter("category", e.target.value)}
                className="w-full rounded-lg border border-navy-50 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
              >
                <option value="">Any Category</option>
                {CATEGORIES.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="finder-brand" className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-500">
                Manufacturer
              </label>
              <select
                id="finder-brand"
                value={filters.brand}
                onChange={(e) => updateFilter("brand", e.target.value)}
                className="w-full rounded-lg border border-navy-50 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
              >
                <option value="">Any Brand</option>
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="finder-condition" className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-500">
                Condition
              </label>
              <select
                id="finder-condition"
                value={filters.condition}
                onChange={(e) => updateFilter("condition", e.target.value)}
                className="w-full rounded-lg border border-navy-50 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
              >
                <option value="">Any Condition</option>
                {CONDITIONS.map((condition) => (
                  <option key={condition.value} value={condition.value}>
                    {condition.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="finder-min-year" className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-500">
                Production Year (Min)
              </label>
              <input
                id="finder-min-year"
                type="number"
                min={1990}
                max={new Date().getFullYear()}
                placeholder="e.g. 2012"
                value={filters.minYear}
                onChange={(e) => updateFilter("minYear", e.target.value)}
                className="w-full rounded-lg border border-navy-50 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-900 placeholder:text-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={isLoading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-6 py-3.5 text-sm font-bold text-white shadow-card transition-all hover:bg-gold-500 hover:text-navy-950 disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
                )}
                Find Machines
              </button>
            </div>
          </form>
        </div>

        {/* Results Area - Only visibility when a search has been initiated */}
        {hasSearched && (
          <div className={cn("transition-all duration-500 mt-12 animate-in fade-in slide-in-from-top-4")}>
            {isLoading ? (
              <ProductGridSkeleton count={4} />
            ) : products.length > 0 ? (
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-bold text-navy-500">
                    <span className="text-navy-950 font-black">{totalCount}</span> {totalCount === 1 ? 'machine' : 'machines'} found matching your selection
                  </span>
                  {totalCount > 8 && (
                     <Link href="/inventory" className="text-xs font-bold text-gold-600 hover:underline">
                      View all results <ArrowRight className="h-3 w-3 inline ml-1" />
                    </Link>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-16 text-center shadow-sm border border-navy-50">
                <XCircle className="mb-4 h-12 w-12 text-rose-500" />
                <h3 className="mb-2 text-xl font-bold text-navy-950">No Matches Found</h3>
                <p className="mb-8 max-w-md text-navy-500">
                  We couldn&apos;t find any equipment matching those specific filters. Try broadening your search or request a custom sourcing quote.
                </p>
                <Link
                  href="/contact"
                  className="rounded-lg bg-gold-500 px-8 py-3 text-sm font-bold text-navy-950 shadow-gold-glow transition-all hover:scale-105"
                >
                  Request Custom Sourcing
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
