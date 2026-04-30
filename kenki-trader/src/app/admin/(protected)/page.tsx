import type { Metadata } from "next";
import Link from "next/link";
import { Package, MessageSquare, TrendingUp, Clock, Users, Activity, MousePointer2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CRM Dashboard — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

async function getDashboardData() {
  const supabase = await createClient();

  const [availableRes, leadsRes, intelligenceRes, recentIntelligence] = await Promise.all([
    (supabase.from("products") as any).select("id", { count: "exact", head: true }).eq("status", "available"),
    (supabase.from("leads") as any).select("id", { count: "exact", head: true }),
    (supabase.from("site_intelligence") as any).select("id", { count: "exact", head: true }),
    (supabase.from("site_intelligence") as any)
      .select("*, leads(email, name)")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  return {
    availableCount: availableRes.count ?? 0,
    leadsCount: leadsRes.count ?? 0,
    interactionsCount: intelligenceRes.count ?? 0,
    recentEvents: (recentIntelligence.data ?? []) as any[],
  };
}

export default async function AdminDashboardPage() {
  const { availableCount, leadsCount, interactionsCount, recentEvents } =
    await getDashboardData();

  const stats = [
    {
      label: "Live Inventory",
      value: availableCount,
      icon: Package,
      href: "/admin/inventory",
      color: "text-navy-950",
      bg: "bg-navy-50",
    },
    {
      label: "Active Leads",
      value: leadsCount,
      icon: Users,
      href: "/admin/inquiries",
      color: "text-blue-700",
      bg: "bg-blue-50",
    },
    {
      label: "Site Interactions",
      value: interactionsCount,
      icon: Activity,
      href: "/admin/inquiries",
      color: "text-amber-700",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-navy-950">Site Intelligence Center</h1>
        <p className="text-gray-500 text-sm mt-1">Real-time behavioral insights and lead tracking.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group bg-white rounded-3xl border border-slate-100 p-8 hover:border-gold-300 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{stat.label}</p>
                <div className={cn("p-2.5 rounded-xl transition-transform group-hover:scale-110", stat.bg)}>
                  <Icon className={cn("w-5 h-5", stat.color)} aria-hidden="true" />
                </div>
              </div>
              <p className="text-4xl font-black text-navy-950 tracking-tighter">{stat.value}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Live Event Stream */}
        <div className="lg:col-span-8 space-y-4">
           <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-navy-950 flex items-center gap-3">
                 <MousePointer2 className="h-5 w-5 text-gold-500" />
                 Live Intelligence Stream
              </h2>
              <span className="flex items-center gap-1.5 text-[10px] font-black text-green-600 uppercase tracking-widest">
                 <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                 Active Log
              </span>
           </div>
           
           <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
             {recentEvents.length === 0 ? (
               <div className="py-20 text-center space-y-4">
                  <Activity className="h-12 w-12 text-slate-100 mx-auto" />
                  <p className="text-slate-400 font-medium">Monitoring site traffic...</p>
               </div>
             ) : (
               <div className="divide-y divide-slate-50">
                  {recentEvents.map((event) => (
                    <div key={event.id} className="p-6 flex items-center gap-6 hover:bg-slate-50 transition-colors">
                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-navy-400">
                          <Activity className="h-5 w-5" />
                       </div>
                       <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                             <span className="text-sm font-black text-navy-950 capitalize">{event.event_name.replace(/_/g, ' ')}</span>
                             {event.leads && <span className="text-[10px] font-black bg-gold-500/10 text-gold-600 px-2 py-0.5 rounded-full">Lead: {event.leads.name || event.leads.email}</span>}
                          </div>
                          <p className="text-xs text-slate-500 truncate font-medium">{event.path || 'Root'}</p>
                       </div>
                       <time className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                          {new Date(event.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </time>
                    </div>
                  ))}
               </div>
             )}
           </div>
        </div>

        {/* Quick Tools */}
        <div className="lg:col-span-4 space-y-6">
           <h2 className="text-lg font-black text-navy-950">Revenue Pipeline</h2>
           <div className="p-8 rounded-[2.5rem] bg-navy-950 text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                 <TrendingUp className="h-16 w-16 text-white/5" />
              </div>
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-300 mb-2">Inventory Depth</p>
                <div className="text-3xl font-black">{availableCount} Units</div>
                <div className="h-1 w-full bg-white/10 rounded-full mt-4 overflow-hidden">
                   <div className="h-full bg-gold-500 w-[65%]" />
                </div>
              </div>
           </div>
           
           <div className="grid gap-4">
              <Link href="/admin/inventory/new" className="flex items-center justify-between p-6 rounded-2xl bg-white border border-slate-100 hover:border-gold-300 transition-all font-black text-sm text-navy-950">
                 Add New Machine <Package className="h-4 w-4 text-gold-500" />
              </Link>
              <Link href="/admin/inquiries" className="flex items-center justify-between p-6 rounded-2xl bg-white border border-slate-100 hover:border-gold-300 transition-all font-black text-sm text-navy-950">
                 Manage Leads <Users className="h-4 w-4 text-gold-500" />
              </Link>
              <Link href="/inventory" target="_blank" className="flex items-center justify-between p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-all font-black text-xs text-navy-600">
                 Live Website <TrendingUp className="h-3 w-3" />
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
