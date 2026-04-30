"use client";

import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";
import { CATEGORIES, BRANDS, CONDITIONS, MIN_YEAR, MAX_YEAR } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Desktop filter panel — persistent sidebar, always visible on lg+ screens.
 *
 * Accessibility:
 * - The sidebar is a <aside> (complementary landmark)
 * - Each filter group is a <fieldset> with <legend> (groups related controls)
 * - Individual checkboxes have associated <label> elements (never aria-label)
 * - The "Clear" button per section is descriptive ("Clear category")
 *
 * WHY fieldset + legend for filter groups:
 * When a screen reader lands on a checkbox, it announces:
 *   "Excavators, checkbox, unchecked — Category filter group"
 * The legend provides context for each control. Without it, a screen reader
 * user hearing "Excavators, checkbox" has no idea what it's filtering.
 */
export function FilterSidebar() {
  const [filters, setFilters] = useQueryStates({
    category: parseAsString.withDefault(""),
    brand: parseAsString.withDefault(""),
    condition: parseAsString.withDefault(""),
    minYear: parseAsInteger.withDefault(0),
    maxYear: parseAsInteger.withDefault(0),
  });

  function setFilter(key: string, value: string | number | null) {
    setFilters({ [key]: value, page: 1 } as Record<string, unknown>);
  }

  return (
    <aside
      className="w-64 flex-shrink-0 space-y-6"
      aria-label="Filter inventory"
    >
      {/* ── Category ── */}
      <fieldset>
        <div className="flex justify-between items-center mb-3">
          <legend className="text-sm font-semibold text-navy-900">
            Category
          </legend>
          {filters.category && (
            <button
              onClick={() => setFilter("category", null)}
              className="text-xs text-amber-600 hover:text-amber-700"
              aria-label="Clear category filter"
            >
              Clear
            </button>
          )}
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {CATEGORIES.map((cat) => (
            <label
              key={cat.slug}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                value={cat.slug}
                checked={filters.category === cat.slug}
                onChange={() =>
                  setFilter(
                    "category",
                    filters.category === cat.slug ? null : cat.slug
                  )
                }
                className="w-4 h-4 text-amber-500 border-gray-300 focus:ring-amber-500 cursor-pointer"
              />
              <span
                className={cn(
                  "text-sm transition-colors",
                  filters.category === cat.slug
                    ? "text-amber-700 font-medium"
                    : "text-gray-600 group-hover:text-gray-900"
                )}
              >
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <hr className="border-gray-100" />

      {/* ── Brand ── */}
      <fieldset>
        <div className="flex justify-between items-center mb-3">
          <legend className="text-sm font-semibold text-navy-900">
            Brand
          </legend>
          {filters.brand && (
            <button
              onClick={() => setFilter("brand", null)}
              className="text-xs text-amber-600 hover:text-amber-700"
              aria-label="Clear brand filter"
            >
              Clear
            </button>
          )}
        </div>
        <div className="space-y-2">
          {BRANDS.slice(0, 10).map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="brand"
                value={brand}
                checked={filters.brand === brand}
                onChange={() =>
                  setFilter("brand", filters.brand === brand ? null : brand)
                }
                className="w-4 h-4 text-amber-500 border-gray-300 focus:ring-amber-500 cursor-pointer"
              />
              <span
                className={cn(
                  "text-sm transition-colors",
                  filters.brand === brand
                    ? "text-amber-700 font-medium"
                    : "text-gray-600 group-hover:text-gray-900"
                )}
              >
                {brand}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <hr className="border-gray-100" />

      {/* ── Year Range ── */}
      <fieldset>
        <legend className="text-sm font-semibold text-navy-900 mb-3">
          Year Range
        </legend>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="min-year" className="text-xs text-gray-500 mb-1 block">
              From
            </label>
            <input
              id="min-year"
              type="number"
              min={MIN_YEAR}
              max={MAX_YEAR}
              placeholder={String(MIN_YEAR)}
              value={filters.minYear || ""}
              onChange={(e) =>
                setFilter("minYear", e.target.value ? parseInt(e.target.value) : null)
              }
              className="w-full border border-gray-200 rounded px-2 py-1.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          <div>
            <label htmlFor="max-year" className="text-xs text-gray-500 mb-1 block">
              To
            </label>
            <input
              id="max-year"
              type="number"
              min={MIN_YEAR}
              max={MAX_YEAR}
              placeholder={String(MAX_YEAR)}
              value={filters.maxYear || ""}
              onChange={(e) =>
                setFilter("maxYear", e.target.value ? parseInt(e.target.value) : null)
              }
              className="w-full border border-gray-200 rounded px-2 py-1.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </div>
      </fieldset>

      <hr className="border-gray-100" />

      {/* ── Condition ── */}
      <fieldset>
        <div className="flex justify-between items-center mb-3">
          <legend className="text-sm font-semibold text-navy-900">
            Condition
          </legend>
          {filters.condition && (
            <button
              onClick={() => setFilter("condition", null)}
              className="text-xs text-amber-600 hover:text-amber-700"
              aria-label="Clear condition filter"
            >
              Clear
            </button>
          )}
        </div>
        <div className="space-y-2">
          {CONDITIONS.map((cond) => (
            <label key={cond.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="condition"
                value={cond.value}
                checked={filters.condition === cond.value}
                onChange={() =>
                  setFilter(
                    "condition",
                    filters.condition === cond.value ? null : cond.value
                  )
                }
                className="w-4 h-4 text-amber-500 border-gray-300 focus:ring-amber-500 cursor-pointer"
              />
              <span
                className={cn(
                  "text-sm transition-colors",
                  filters.condition === cond.value
                    ? "text-amber-700 font-medium"
                    : "text-gray-600 group-hover:text-gray-900"
                )}
              >
                {cond.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}
