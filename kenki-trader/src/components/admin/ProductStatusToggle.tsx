"use client";

import { useState, useTransition } from "react";
import { updateProductStatus } from "@/actions/admin/products";
import { cn } from "@/lib/utils";

const STATUS_OPTIONS = ["available", "reserved", "sold", "hidden"] as const;
type ProductStatus = typeof STATUS_OPTIONS[number];

const STATUS_COLORS: Record<ProductStatus, string> = {
  available: "bg-green-100 text-green-800 border-green-200",
  reserved: "bg-blue-100 text-blue-800 border-blue-200",
  sold: "bg-gray-100 text-gray-600 border-gray-200",
  hidden: "bg-red-100 text-red-700 border-red-200",
};

interface ProductStatusToggleProps {
  productId: string;
  currentStatus: ProductStatus;
}

/**
 * Optimistic UI status selector.
 *
 * WHY useTransition:
 * The select change triggers a Server Action which causes a re-render.
 * useTransition marks this state update as non-urgent so React can keep the
 * UI responsive (no input blocking) while the server processes the request.
 * This is a React 18 concurrent feature interview talking point.
 */
export function ProductStatusToggle({ productId, currentStatus }: ProductStatusToggleProps) {
  const [status, setStatus] = useState<ProductStatus>(currentStatus);
  const [isPending, startTransition] = useTransition();

  function handleChange(newStatus: ProductStatus) {
    const prev = status;
    setStatus(newStatus); // optimistic update

    startTransition(async () => {
      const result = await updateProductStatus(productId, newStatus);
      if (!result.success) {
        setStatus(prev); // revert on error
      }
    });
  }

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value as ProductStatus)}
      disabled={isPending}
      aria-label="Change product status"
      className={cn(
        "text-xs font-semibold px-2.5 py-1 rounded-full border capitalize cursor-pointer",
        "focus:outline-none focus:ring-2 focus:ring-amber-500",
        "disabled:opacity-60 disabled:cursor-wait",
        "appearance-none pr-6",
        STATUS_COLORS[status]
      )}
    >
      {STATUS_OPTIONS.map((s) => (
        <option key={s} value={s} className="text-navy-950 bg-white">
          {s}
        </option>
      ))}
    </select>
  );
}
