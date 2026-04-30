"use client";

import { useQueryState, parseAsString } from "nuqs";
import { ArrowUpDown } from "lucide-react";
import type { SortOption } from "@/types/product";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest Listed" },
  { value: "year-desc", label: "Year: Newest" },
  { value: "year-asc", label: "Year: Oldest" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
];

export function SortSelect() {
  const [sort, setSort] = useQueryState(
    "sort",
    parseAsString.withDefault("newest")
  );

  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
      <label htmlFor="sort-select" className="sr-only">
        Sort results
      </label>
      <select
        id="sort-select"
        value={sort}
        onChange={(e) => setSort(e.target.value as SortOption)}
        className="text-sm border border-gray-200 rounded-md px-2 py-1.5 bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
