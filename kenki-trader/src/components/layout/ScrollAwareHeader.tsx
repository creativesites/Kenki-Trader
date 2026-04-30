"use client";

import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function ScrollAwareHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isScrolled } = useScrollPosition(50);
  const pathname = usePathname();

  // Do not show site header in admin pages
  const isAdminPage = pathname?.startsWith("/admin") || pathname?.startsWith("/dashboard");
  if (isAdminPage) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-header transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-xl border-b border-navy-50"
          : "bg-white/90 backdrop-blur-md"
      )}
    >
      {children}
    </header>
  );
}
