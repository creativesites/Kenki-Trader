"use client";

import { X } from "lucide-react";
import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";
import { CATEGORIES, CONDITIONS } from "@/lib/constants";

interface FilterPill {
  key: string;
  label: string;
  onRemove: () => void;
}

/**
 * Renders removable pill badges for each active filter.
 *
 * Accessibility note: each remove button has an aria-label describing
 * exactly what it removes — "Remove Excavators filter" — not just "×".
 * This is critical for screen readers; they announce all buttons in the
 * page's links/buttons list, and "×" repeated 5 times is meaningless.
 */
export function ActiveFilters() {
  const [filters, setFilters] = useQueryStates({
    category: parseAsString.withDefault(""),
    brand: parseAsString.withDefault(""),
    condition: parseAsString.withDefault(""),
    q: parseAsString.withDefault(""),
    minYear: parseAsInteger.withDefault(0),
    maxYear: parseAsInteger.withDefault(0),
  });

  const pills: FilterPill[] = [];

  if (filters.q) {
    pills.push({
      key: "q",
      label: `Search: "${filters.q}"`,
      onRemove: () => setFilters({ q: null, page: 1 } as Record<string, unknown>),
    });
  }
  if (filters.category) {
    const cat = CATEGORIES.find((c) => c.slug === filters.category);
    pills.push({
      key: "category",
      label: cat?.name ?? filters.category,
      onRemove: () => setFilters({ category: null, page: 1 } as Record<string, unknown>),
    });
  }
  if (filters.brand) {
    pills.push({
      key: "brand",
      label: filters.brand,
      onRemove: () => setFilters({ brand: null, page: 1 } as Record<string, unknown>),
    });
  }
  if (filters.condition) {
    const cond = CONDITIONS.find((c) => c.value === filters.condition);
    pills.push({
      key: "condition",
      label: cond?.label ?? filters.condition,
      onRemove: () => setFilters({ condition: null, page: 1 } as Record<string, unknown>),
    });
  }
  if (filters.minYear) {
    pills.push({
      key: "minYear",
      label: `From ${filters.minYear}`,
      onRemove: () => setFilters({ minYear: null, page: 1 } as Record<string, unknown>),
    });
  }
  if (filters.maxYear) {
    pills.push({
      key: "maxYear",
      label: `To ${filters.maxYear}`,
      onRemove: () => setFilters({ maxYear: null, page: 1 } as Record<string, unknown>),
    });
  }

  if (pills.length === 0) return null;

  return (
    <div
      className="flex flex-wrap gap-2 items-center"
      role="group"
      aria-label="Active filters"
    >
      {pills.map((pill) => (
        <span
          key={pill.key}
          className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full"
        >
          {pill.label}
          <button
            onClick={pill.onRemove}
            aria-label={`Remove ${pill.label} filter`}
            className="text-amber-600 hover:text-amber-800 transition-colors -mr-0.5"
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </span>
      ))}

      {pills.length > 1 && (
        <button
          onClick={() =>
            setFilters({
              category: null,
              brand: null,
              condition: null,
              q: null,
              minYear: null,
              maxYear: null,
            } as Record<string, unknown>)
          }
          className="text-xs text-gray-500 hover:text-gray-700 underline transition-colors"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
