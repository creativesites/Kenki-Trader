"use client";

import { SlidersHorizontal } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FilterSidebar } from "./FilterSidebar";

interface FilterSheetProps {
  activeFilterCount: number;
}

/**
 * Mobile filter drawer — appears on sm/md screens.
 * Reuses FilterSidebar inside a Sheet (Radix Dialog) for consistent logic.
 *
 * The active filter count badge on the trigger button tells users
 * there are active filters without them having to open the drawer.
 * This is a UX pattern from major e-commerce sites.
 */
export function FilterSheet({ activeFilterCount }: FilterSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="relative inline-flex items-center gap-2 border border-gray-200 bg-white text-sm font-medium text-gray-700 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-500 text-navy-950 text-xs font-bold rounded-full flex items-center justify-center"
              aria-label={`${activeFilterCount} active filter${activeFilterCount !== 1 ? "s" : ""}`}
            >
              {activeFilterCount}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[300px] overflow-y-auto"
      >
        <SheetHeader className="mb-6">
          <SheetTitle>Filter Machinery</SheetTitle>
        </SheetHeader>
        <FilterSidebar />
      </SheetContent>
    </Sheet>
  );
}
