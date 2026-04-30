"use client";

import { useMemo, useTransition } from "react";
import {
  parseAsString,
  parseAsInteger,
  useQueryStates,
} from "nuqs";
import type { FilterState, SortOption } from "@/types/product";
import { MIN_YEAR, MAX_YEAR } from "@/lib/constants";

/**
 * URL-synced filter state hook using nuqs.
 *
 * WHY URL state over React state for filters:
 * 1. Shareable: ?category=excavators&brand=komatsu works as a link
 * 2. SSR: the Server Component reads these same searchParams on the server
 *    so filtered results are pre-rendered (SEO-crawlable)
 * 3. Survives refresh: user doesn't lose filters on F5
 * 4. Browser history: back button restores previous filter state
 * 5. No prop drilling: any component can read the URL
 *
 * useTransition:
 * Filter updates that cause a server re-fetch are "transitions" — they're
 * non-urgent. useTransition tells React to keep the UI responsive while
 * the transition is pending. The page doesn't freeze while the new results
 * load; instead, the old results stay visible with a subtle loading indicator.
 */
export function useFilters() {
  const [isPending, startTransition] = useTransition();

  const [filters, setFilters] = useQueryStates(
    {
      category: parseAsString.withDefault(""),
      brand: parseAsString.withDefault(""),
      minYear: parseAsInteger.withDefault(0),
      maxYear: parseAsInteger.withDefault(0),
      condition: parseAsString.withDefault(""),
      q: parseAsString.withDefault(""),
      sort: parseAsString.withDefault("newest"),
      page: parseAsInteger.withDefault(1),
    },
    {
      // shallow: only updates URL, doesn't trigger a full navigation
      // history: "push" adds to browser history (back button works)
      history: "push",
      // startTransition wraps the URL update so React can deprioritize it
      startTransition,
    }
  );

  /** Count how many filters are actively applied (for the mobile filter badge). */
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.minYear && filters.minYear !== MIN_YEAR) count++;
    if (filters.maxYear && filters.maxYear !== MAX_YEAR) count++;
    if (filters.condition) count++;
    if (filters.q) count++;
    return count;
  }, [filters]);

  /** Set a single filter key and reset page to 1. */
  function setFilter<K extends keyof typeof filters>(
    key: K,
    value: (typeof filters)[K]
  ) {
    setFilters({ [key]: value, page: 1 });
  }

  /** Remove a single filter (reset to default). */
  function clearFilter(key: keyof typeof filters) {
    setFilters({ [key]: null, page: 1 });
  }

  /** Clear all filters at once. */
  function clearAllFilters() {
    setFilters({
      category: null,
      brand: null,
      minYear: null,
      maxYear: null,
      condition: null,
      q: null,
      sort: null,
      page: 1,
    });
  }

  /** Build a FilterState object compatible with the DB query functions. */
  const filterState: FilterState = useMemo(
    () => ({
      category: filters.category || undefined,
      brand: filters.brand || undefined,
      minYear: filters.minYear || undefined,
      maxYear: filters.maxYear || undefined,
      condition: filters.condition || undefined,
      q: filters.q || undefined,
      sort: (filters.sort as SortOption) || "newest",
      page: filters.page || 1,
    }),
    [filters]
  );

  return {
    filters,
    filterState,
    setFilter,
    clearFilter,
    clearAllFilters,
    activeFilterCount,
    isPending,
  };
}
