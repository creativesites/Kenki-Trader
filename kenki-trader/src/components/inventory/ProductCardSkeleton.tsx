import { Skeleton } from "@/components/ui/skeleton";

/**
 * Skeleton card — matches ProductCard dimensions exactly.
 *
 * WHY dimensions must match the real card:
 * If the skeleton is smaller/larger than the real card, the layout shifts
 * when data loads (CLS penalty). The skeleton is the "reserved space" that
 * prevents layout reflow.
 */
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-card overflow-hidden">
      {/* Image skeleton — same aspect ratio as the real card */}
      <Skeleton className="w-full aspect-[4/3]" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-20" /> {/* Brand badge */}
        <Skeleton className="h-5 w-3/4" /> {/* Product name */}
        <div className="flex gap-4">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-3 w-16" />
        </div>
        <div className="flex justify-between items-center pt-1">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
