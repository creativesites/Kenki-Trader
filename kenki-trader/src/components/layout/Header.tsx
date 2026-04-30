import Link from "next/link";
import Image from "next/image";
import { Phone, Globe } from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/lib/constants";
import { ScrollAwareHeader } from "./ScrollAwareHeader";
import { MobileMenu } from "./MobileMenu";
import { buildWhatsAppUrl } from "@/lib/utils";

import { MegaMenu } from "./MegaMenu";

/**
 * Outer Header shell — Server Component.
 *
 * WHY this is a Server Component with a Client Component child:
 * The nav links and logo are static HTML that never changes. Making the
 * entire header a Client Component would ship unnecessary JavaScript for
 * content that doesn't need interactivity. Only ScrollAwareHeader (the
 * scroll-behavior wrapper) and MobileMenu need "use client".
 *
 * This pattern is called "pushing client boundaries down" — a key senior
 * Next.js App Router skill interviewers look for.
 */
export function Header() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Kenki Trader, I'm interested in your machinery."
  );

  return (
    <ScrollAwareHeader>
      {/* Premium Top Bar */}
      <div className="hidden border-b border-navy-50 bg-slate-50/50 py-2 lg:block">
        <div className="container-padded flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-navy-500">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold-500 animate-pulse" />
              Japan&apos;s #1 Machinery Exporter
            </div>
            <div className="flex items-center gap-2 border-l border-navy-100 pl-6">
              <Phone className="h-3 w-3 text-gold-600" />
              {COMPANY.phone}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-gold-600 transition-colors">Emergency Support</Link>
            <div className="flex items-center gap-2 border-l border-navy-100 pl-6">
              <Globe className="h-3 w-3 text-navy-400" />
              Global / English
            </div>
          </div>
        </div>
      </div>

      <div className="container-padded">
        <div className="flex h-16 items-center justify-between md:h-16">
          {/* Brand Identity */}
          <Link
            href="/"
            className="group flex flex-shrink-0 items-center gap-2 py-1"
            aria-label="Kenki Trader — Home"
          >
            <Image
              src="/images/logo.png"
              alt="Kenki Trader Logo"
              width={160}
              height={44}
              priority
              className="h-11 w-auto transition-all duration-300 group-hover:scale-105 md:h-[40px]"
            />
          </Link>

          {/* Architecture: Desktop navigation */}
          <div className="hidden lg:block ml-12">
            <MegaMenu />
          </div>

          {/* Action Layer */}
          <div className="hidden items-center gap-6 lg:flex">
            {/* <Link 
              href="/login" 
              className="text-sm font-bold text-navy-600 hover:text-gold-600 transition-colors"
            >
              Sign In
            </Link> */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-navy-950 px-8 py-3.5 text-xs font-black uppercase tracking-widest text-white shadow-card transition-all hover:bg-gold-500 hover:text-navy-950 hover:scale-[1.05]"
            >
              Get Fast Quote
            </a>
          </div>

          {/* Mobile Gateway */}
          <MobileMenu navLinks={NAV_LINKS} whatsappUrl={whatsappUrl} />
        </div>
      </div>
    </ScrollAwareHeader>
  );
}

