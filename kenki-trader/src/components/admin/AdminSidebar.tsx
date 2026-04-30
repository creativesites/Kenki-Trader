"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Menu,
  X,
  LogOut,
  ChevronRight,
  BarChart3,
  Settings,
  Users,
  Search,
  Brain,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/actions/admin/auth";

const NAV_GROUPS = [
  {
    label: "Core",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
      { href: "/admin/inventory", label: "Inventory", icon: Package, exact: false },
      { href: "/admin/inquiries", label: "Leads & CRM", icon: MessageSquare, exact: false },
    ],
  },
  {
    label: "Analytics",
    items: [
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3, exact: false },
      { href: "/admin/visitors", label: "Visitors", icon: Users, exact: false },
      { href: "/admin/intelligence", label: "Intelligence", icon: Brain, exact: false },
    ],
  },
  {
    label: "Growth",
    items: [
      { href: "/admin/seo", label: "SEO Manager", icon: Search, exact: false },
      { href: "/admin/settings", label: "Settings", icon: Settings, exact: false },
    ],
  },
];

interface AdminSidebarProps {
  userEmail: string;
}

export function AdminSidebar({ userEmail }: AdminSidebarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navContent = (
    <>
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <Link href="/" className="group block" aria-label="Go to public site">
          <Image
            src="/images/logo.png"
            alt="Kenki Trader Logo"
            width={140}
            height={38}
            className="h-10 w-auto brightness-0 invert opacity-90 transition-all group-hover:opacity-100"
          />
        </Link>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mt-3">Corporate Admin</p>
      </div>

      {/* Nav links */}
      <nav aria-label="Admin navigation" className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 mb-1.5 text-[9px] font-black uppercase tracking-[0.25em] text-navy-500">
                {group.label}
              </p>
              <ul className="space-y-0.5" role="list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.exact
                    ? pathname === item.href
                    : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-amber-500 text-navy-950"
                            : "text-navy-200 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                        {item.label}
                        {isActive && (
                          <ChevronRight className="w-3 h-3 ml-auto" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {/* User + sign out */}
      <div className="px-3 py-4 border-t border-white/10">
        <p className="text-navy-400 text-xs px-3 mb-2 truncate" title={userEmail}>
          {userEmail}
        </p>
        <form action={signOut}>
          <button
            type="submit"
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-navy-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign Out
          </button>
        </form>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-navy-950 border-b border-white/10 flex items-center justify-between px-4 h-14">
        <Link href="/" className="block">
          <Image
            src="/images/logo.png"
            alt="Kenki Trader Logo"
            width={120}
            height={32}
            className="h-8 w-auto brightness-0 invert"
          />
        </Link>
        <button
          onClick={() => setOpen((o) => !o)}
          className="p-2 text-white rounded-md hover:bg-white/10 transition-colors"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden fixed top-14 bottom-0 left-0 z-40 w-64 bg-navy-950 flex flex-col transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {navContent}
      </div>

      {/* Desktop sidebar (fixed) */}
      <aside className="hidden lg:flex flex-col fixed top-0 left-0 bottom-0 w-64 bg-navy-950 z-30">
        {navContent}
      </aside>

      {/* Mobile top-bar spacer */}
      <div className="lg:hidden h-14 flex-shrink-0" aria-hidden="true" />
    </>
  );
}
