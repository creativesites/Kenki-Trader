"use client";

import { usePathname } from "next/navigation";

/**
 * Renders children only on non-admin routes.
 * Used to hide Footer, WhatsApp button, etc. on the /admin/* subtree.
 */
export function AdminPageGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}
