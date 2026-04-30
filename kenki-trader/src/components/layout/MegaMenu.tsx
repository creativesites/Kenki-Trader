"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { CATEGORIES, BRANDS } from "@/lib/constants";
import {
  ArrowRight,
  Ship,
  ShieldCheck,
  Users,
  Info,
  HelpCircle,
  Star,
  Globe2,
  Award,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, string> = {
  "excavators": "/icons/category-icons/excavators.jpeg",
  "wheel-loaders": "/icons/category-icons/wheels_loaders.jpeg",
  "bulldozers-graders": "/icons/category-icons/bulldozers_graders.jpeg",
  "trucks": "/icons/category-icons/trucks.jpeg",
  "attachments-parts": "/icons/category-icons/attachments.jpeg",
  "generators": "/icons/category-icons/generator.jpeg",
  "forklifts": "/icons/category-icons/fork-lift.jpeg",
  "road-machinery": "/icons/category-icons/road_machinery_1.jpeg",
  "cranes": "/icons/category-icons/cranes.jpeg",
};

const COMPANY_STATS = [
  { value: "10+", label: "Years" },
  { value: "150+", label: "Countries" },
  { value: "500+", label: "Exports" },
];

const COMPANY_LINKS = [
  {
    href: "/about",
    icon: Info,
    label: "About Us",
    description: "Japan-based operational history and mission.",
    accent: "from-blue-500/10 to-indigo-500/10",
    iconColor: "text-blue-600",
  },
  {
    href: "/why-choose-us",
    icon: ShieldCheck,
    label: "Why Choose Us",
    description: "Trust, quality, and signature speed to port.",
    accent: "from-gold-500/10 to-yellow-500/10",
    iconColor: "text-gold-600",
  },
  {
    href: "/export-info",
    icon: Ship,
    label: "Export Info",
    description: "Logistics, shipping terms, and global tracking.",
    accent: "from-cyan-500/10 to-teal-500/10",
    iconColor: "text-cyan-600",
  },
  {
    href: "/faq",
    icon: HelpCircle,
    label: "Common FAQ",
    description: "Quick answers on payments and reservations.",
    accent: "from-purple-500/10 to-violet-500/10",
    iconColor: "text-purple-600",
  },
];

export function MegaMenu() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;
  const isActiveGroup = (paths: string[]) => paths.some((p) => pathname?.startsWith(p));

  const linkStyles = (href: string) => cn(
    "relative px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-200 block",
    isActive(href) ? "text-gold-500" : "text-navy-950 hover:text-gold-500"
  );

  const triggerStyles = (activePaths: string[]) => cn(
    "relative bg-transparent h-auto px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-200",
    // Gold underline slides in on hover / open
    "after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[2px] after:rounded-full after:bg-gold-500",
    "after:scale-x-0 after:transition-transform after:duration-300 after:origin-left",
    "hover:after:scale-x-100 data-[state=open]:after:scale-x-100",
    // Label color: gold only if active route, navy otherwise (no hover color change)
    isActiveGroup(activePaths) ? "text-gold-500 after:scale-x-100" : "text-navy-950"
  );

  return (
    <NavigationMenu className="z-[50]">
      <NavigationMenuList className="gap-1">

        {/* Home */}
        <NavigationMenuItem>
          <Link href="/" legacyBehavior passHref>
            <NavigationMenuLink className={linkStyles("/")}>
              <span className="relative">
                Home
                {isActive("/") && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gold-500" />
                )}
              </span>
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        {/* ── Inventory Mega Menu ─────────────────────────────── */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerStyles(["/inventory"])}>
            Inventory
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            {/* Full-width content — viewport wrapper provides max-w-[1280px] centering */}
            <div className="grid w-full grid-cols-12 overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_80px_-12px_rgba(10,22,40,0.22),0_0_0_1px_rgba(10,22,40,0.06)]">

              {/* Left: Category Grid */}
              <div className="col-span-8 p-8 xl:p-10 bg-white">
                <div className="mb-6 flex items-end justify-between">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.25em] text-gold-500 mb-1">
                      Live Japan Inventory
                    </p>
                    <h3 className="text-xl font-black uppercase tracking-tight text-navy-950 leading-none">
                      Machinery Catalog
                    </h3>
                  </div>
                  <Link
                    href="/inventory"
                    className="group flex items-center gap-2.5 rounded-2xl bg-navy-950 px-5 py-2.5 text-[10px] font-black uppercase tracking-widest text-white transition-all duration-300 hover:bg-gold-500 hover:text-navy-950"
                  >
                    View All Stock
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-x-4 gap-y-1">
                  {CATEGORIES.slice(0, 9).map((category) => (
                    <Link
                      key={category.slug}
                      href={`/inventory?category=${category.slug}`}
                      className="group flex items-center gap-3 rounded-2xl p-3 transition-all duration-200 hover:bg-gold-50 border border-transparent hover:border-gold-100"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 shadow-sm transition-all duration-300 group-hover:border-gold-200">
                        <Image
                          src={CATEGORY_ICONS[category.slug] || "/images/machinery-placeholder.jpg"}
                          alt={category.name}
                          fill
                          sizes="48px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gold-500/0 transition-all duration-300 group-hover:bg-gold-500/10" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="block text-[11px] font-black uppercase tracking-tighter text-navy-900 group-hover:text-gold-600 transition-colors leading-tight truncate">
                          {category.name}
                        </span>
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                          View machines
                        </span>
                      </div>
                      <ArrowRight className="h-3 w-3 text-slate-300 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-gold-500 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right: Brands + Trust Badge */}
              <div className="col-span-4 border-l border-slate-100 bg-slate-50/60 p-8 xl:p-10 flex flex-col">
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-navy-400 mb-5">
                  Top Manufacturers
                </p>

                <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 flex-1">
                  {BRANDS.slice(0, 10).map((brand) => (
                    <Link
                      key={brand}
                      href={`/inventory?brand=${brand}`}
                      className="group flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] font-black uppercase tracking-wider text-navy-700 transition-all duration-200 hover:bg-gold-500 hover:text-navy-950"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors group-hover:bg-navy-950 shrink-0" />
                      {brand}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-4 shadow-sm transition-all duration-300 hover:border-gold-200">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-navy-950 leading-none mb-0.5">Japan Certified</p>
                        <p className="text-[9px] font-bold uppercase tracking-tight text-slate-400">Full Inspection Guarantees</p>
                      </div>
                    </div>
                    <ShieldCheck className="absolute -right-2 -bottom-2 h-14 w-14 text-gold-500/5 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* ── Company Mega Menu ───────────────────────────────── */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerStyles(["/about", "/why-choose-us", "/export-info", "/faq"])}>
            Company
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div className="grid w-full grid-cols-12 overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_80px_-12px_rgba(10,22,40,0.22),0_0_0_1px_rgba(10,22,40,0.06)]">

              {/* Left: Dark Hero Panel */}
              <div className="col-span-3 relative overflow-hidden bg-navy-950">
                <div className="absolute inset-0">
                  <Image src="/images/excavator-2-1024x1024.jpg" alt="" fill className="object-cover opacity-15" />
                  <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-transparent to-navy-950/80" />
                </div>
                <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-gold-500 via-gold-400 to-transparent" />

                <div className="relative z-10 flex h-full flex-col p-8">
                  <div className="flex-1">
                    <div className="mb-5 h-12 w-12 flex items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
                      <Globe2 className="h-6 w-6" />
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gold-400 mb-2">Since 2014</p>
                    <h3 className="text-xl font-black uppercase leading-[1.1] text-white mb-3">
                      The Kenki<br />Advantage
                    </h3>
                    <p className="text-[11px] font-bold text-navy-300 uppercase tracking-wide leading-relaxed">
                      Global export leader with a decade of Japan-based excellence.
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="grid grid-cols-3 gap-1">
                      {COMPANY_STATS.map(({ value, label }) => (
                        <div key={label} className="text-center">
                          <p className="text-base font-black text-gold-400 leading-none">{value}</p>
                          <p className="text-[8px] font-black uppercase tracking-widest text-navy-400 mt-1">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link href="/about" className="group mt-5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gold-400 hover:text-gold-300 transition-colors">
                    <span>Our Story</span>
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right: Page Links Grid */}
              <div className="col-span-9 p-8 xl:p-10 bg-white">
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-navy-400 mb-6">
                  Explore Kenki Trader
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {COMPANY_LINKS.map(({ href, icon: Icon, label, description, accent, iconColor }) => (
                    <Link
                      key={href}
                      href={href}
                      className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-300 hover:border-transparent hover:shadow-[0_8px_32px_rgba(10,22,40,0.1)] hover:-translate-y-0.5"
                    >
                      <div className={cn(
                        "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                        accent
                      )} />
                      <div className="relative z-10">
                        <div className="mb-4 flex items-center justify-between">
                          <div className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 transition-all duration-300 group-hover:bg-white group-hover:shadow-sm",
                            iconColor
                          )}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-300 -translate-x-1 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-navy-950" />
                        </div>
                        <p className="text-[12px] font-black uppercase tracking-wider text-navy-950 mb-1.5">{label}</p>
                        <p className="text-[11px] text-slate-400 font-medium leading-snug">{description}</p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
                    Trusted by 500+ Buyers
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <Award className="h-3 w-3 text-slate-400" />
                    ISO Certified Inspections
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <Users className="h-3 w-3 text-slate-400" />
                    Multilingual Support
                  </div>
                </div>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Regular Links */}
        <NavigationMenuItem>
          <Link href="/how-to-buy" legacyBehavior passHref>
            <NavigationMenuLink className={linkStyles("/how-to-buy")}>
              <span className="relative">
                How to Buy
                {isActive("/how-to-buy") && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gold-500" />
                )}
              </span>
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href="/contact" legacyBehavior passHref>
            <NavigationMenuLink className={linkStyles("/contact")}>
              <span className="relative">
                Contact
                {isActive("/contact") && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gold-500" />
                )}
              </span>
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  );
}
