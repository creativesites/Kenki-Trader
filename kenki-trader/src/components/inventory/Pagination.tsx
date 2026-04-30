"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQueryState, parseAsInteger } from "nuqs";
import { cn } from "@/lib/utils";

interface PaginationProps {
  totalPages: number;
  totalCount: number;
  currentPage: number;
  perPage: number;
}

/**
 * URL-synced pagination.
 * Updates ?page= in the URL → triggers SSR re-fetch with new page offset.
 *
 * Accessibility:
 * - <nav aria-label="Pagination"> is a landmark so screen readers can find it
 * - aria-current="page" on the active page button
 * - aria-label="Go to page N" on each numbered button
 * - Disabled prev/next have aria-disabled and pointer-events-none
 */
export function Pagination({
  totalPages,
  totalCount,
  currentPage,
  perPage,
}: PaginationProps) {
  const [, setPage] = useQueryState("page", parseAsInteger.withDefault(1));

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * perPage + 1;
  const endItem = Math.min(currentPage * perPage, totalCount);

  // Build page number array with ellipsis
  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, "...", totalPages];
    if (currentPage >= totalPages - 3)
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  return (
    <nav aria-label="Pagination" className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10">
      <p className="text-sm text-gray-500">
        Showing <span className="font-medium text-gray-900">{startItem}–{endItem}</span> of{" "}
        <span className="font-medium text-gray-900">{totalCount}</span> machines
      </p>

      <div className="flex items-center gap-1">
        {/* Previous */}
        <button
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          aria-disabled={currentPage === 1}
          className={cn(
            "p-2 rounded-md border transition-colors",
            currentPage === 1
              ? "border-gray-100 text-gray-300 cursor-not-allowed"
              : "border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Page numbers */}
        {getPageNumbers().map((page, idx) =>
          page === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-gray-400 text-sm">
              …
            </span>
          ) : (
            <button
              key={page}
              onClick={() => setPage(Number(page))}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              className={cn(
                "w-9 h-9 rounded-md border text-sm font-medium transition-colors",
                currentPage === page
                  ? "bg-navy-950 border-navy-950 text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              )}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          aria-disabled={currentPage === totalPages}
          className={cn(
            "p-2 rounded-md border transition-colors",
            currentPage === totalPages
              ? "border-gray-100 text-gray-300 cursor-not-allowed"
              : "border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
