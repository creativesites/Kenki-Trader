import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { InquiryRow } from "@/components/admin/InquiryRow";
import type { InquiryData } from "@/types/inquiry";
import { MessageSquare, Users, Filter, Search, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Lead CRM — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

async function getInquiries() {
  const supabase = await createClient();
  const { data } = await (supabase.from("inquiries") as any)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data ?? []) as InquiryData[];
}

const STATUS_TABS = ["all", "new", "contacted", "closed"] as const;

export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const inquiries = await getInquiries();
  const activeTab = (searchParams.status ?? "all") as string;

  const filtered =
    activeTab === "all"
      ? inquiries
      : inquiries.filter((i) => i.status === activeTab);

  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === "new").length,
    contacted: inquiries.filter((i) => i.status === "contacted").length,
    closed: inquiries.filter((i) => i.status === "closed").length,
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
             <MessageSquare className="h-8 w-8 text-gold-500" />
             Communication Center
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Manage global inquiries and customer relationships.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search leads..." 
                className="pl-11 pr-6 py-3.5 rounded-2xl border-slate-100 bg-white text-sm font-bold text-navy-950 focus:border-gold-500 focus:ring-0 transition-all w-64 shadow-sm"
              />
           </div>
        </div>
      </div>

      {/* CRM Filtering Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-[1.5rem] shadow-inner">
          {STATUS_TABS.map((tab) => (
            <a
              key={tab}
              href={tab === "all" ? "/admin/inquiries" : `/admin/inquiries?status=${tab}`}
              className={cn(
                "px-6 py-2.5 rounded-[1.25rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all",
                activeTab === tab
                  ? "bg-navy-950 text-white shadow-xl"
                  : "text-navy-400 hover:text-navy-950 hover:bg-white"
              )}
            >
              {tab}
              <span className={cn(
                "ml-3 px-2 py-0.5 rounded-full text-[9px] font-black",
                activeTab === tab ? "bg-white/10 text-white" : "bg-slate-200 text-slate-500"
              )}>
                {counts[tab]}
              </span>
            </a>
          ))}
        </div>
        
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
           <Activity className="h-3.5 w-3.5 text-gold-500" />
           Live Inquiry Response Priority: High
        </div>
      </div>

      {/* Leads List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 py-32 text-center shadow-sm">
           <div className="max-w-md mx-auto space-y-6">
              <Users className="h-16 w-16 text-slate-100 mx-auto" />
              <p className="text-navy-950 font-black text-xl">No {activeTab !== "all" ? activeTab : ""} Inquiries</p>
              <p className="text-slate-400 text-sm font-medium">Your CRM is clear. New leads will appear here automatically.</p>
           </div>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6" role="list">
          {filtered.map((inquiry) => (
            <li key={inquiry.id}>
              <InquiryRow inquiry={inquiry} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
