"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";

interface MobileMenuProps {
  navLinks: typeof NAV_LINKS;
  whatsappUrl: string;
}

/**
 * Mobile navigation drawer using shadcn Sheet (built on Radix UI Dialog).
 *
 * Why Radix handles a11y for us:
 * - Focus trap: when the sheet opens, Tab stays within the sheet
 * - aria-modal="true": tells screen readers the rest of the page is inert
 * - Escape key: closes the sheet automatically
 * - Focus return: returns focus to the trigger button on close
 *
 * These are WCAG 2.1 requirements for modal dialogs (SC 2.1.2, 4.1.3).
 * A junior might implement a slide-in div with useState and miss all of this.
 */
export function MobileMenu({ navLinks, whatsappUrl }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          className="lg:hidden p-2 text-white hover:bg-white/10 rounded-md transition-colors"
          aria-label="Open navigation menu"
          aria-expanded={open}
        >
          {open ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[300px] bg-navy-950 border-l border-white/10 p-0"
      >
        <SheetHeader className="p-6 border-b border-white/10">
          <SheetTitle className="text-left py-2">
            <Image
              src="/images/logo.png"
              alt="Kenki Trader Logo"
              width={120}
              height={32}
              className="h-8 w-auto"
            />
          </SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="p-4">
          <ul className="space-y-1" role="list">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    data-analytics-event="navigation_click"
                    data-analytics-section="mobile_menu"
                    data-analytics-label={link.href}
                    data-analytics-type="navigation"
                    className={cn(
                      "block px-4 py-3 rounded-md text-sm font-bold transition-colors",
                      isActive
                        ? "bg-gold-500/20 text-gold-400"
                        : "text-navy-200 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10 mt-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3 rounded-md shadow-gold-glow transition-all"
            data-analytics-event="lead_start_quote"
            data-analytics-section="mobile_menu"
            data-analytics-label="whatsapp_quote"
            data-analytics-type="primary"
            data-analytics-destination="whatsapp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
