"use client";

import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useQueryState, parseAsString } from "nuqs";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";

/**
 * Debounced search input synced to the URL (?q=komatsu).
 *
 * Flow:
 * 1. User types → local state updates immediately (controlled input, feels responsive)
 * 2. 350ms after last keystroke → debouncedValue updates
 * 3. debouncedValue change → URL ?q= updates via nuqs
 * 4. URL change → Server Component re-fetches from DB with new query
 *
 * WHY local state + debounce instead of directly updating the URL:
 * Updating the URL on every keystroke would trigger a server re-fetch on
 * every character. The URL update is the "expensive" action; local state
 * is free. The debounce delays the expensive action.
 *
 * Input type="search":
 * - Renders with a native clear (×) button in WebKit browsers
 * - Adds semantics: screen readers announce it as a search field
 * - aria-label identifies what is being searched
 */
export function SearchBar({ className }: { className?: string }) {
  const [urlQuery, setUrlQuery] = useQueryState(
    "q",
    parseAsString.withDefault("")
  );
  const [localValue, setLocalValue] = useState(urlQuery);
  const debouncedValue = useDebounce(localValue, 350);

  // Sync debounced value → URL (triggers server re-fetch)
  useEffect(() => {
    setUrlQuery(debouncedValue || null); // null removes the ?q= param entirely
  }, [debouncedValue, setUrlQuery]);

  // Keep local state in sync if URL changes externally (e.g., "Clear All")
  useEffect(() => {
    setLocalValue(urlQuery);
  }, [urlQuery]);

  function handleClear() {
    setLocalValue("");
    setUrlQuery(null);
  }

  return (
    <div className={cn("relative", className)}>
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="search"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder="Search machinery..."
        aria-label="Search machinery inventory"
        className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors placeholder:text-gray-400"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
