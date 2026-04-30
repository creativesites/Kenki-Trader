import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { User, Activity, MapPin, Globe, Clock, ArrowLeft, Mail, Phone, MessageSquare, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Lead Intelligence Profile — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

async function getLeadDetail(id: string) {
  const supabase = await createClient();
  
  // 1. Fetch the inquiry
  const { data: inquiry } = await (supabase.from("inquiries") as any)
    .select("*")
    .eq("id", id)
    .single();
    
  if (!inquiry) return null;

  // 2. Try to find matched lead and intelligence events
  const { data: lead } = await (supabase.from("leads") as any)
    .select("*")
    .eq("email", inquiry.email)
    .single();

  const { data: events } = await (supabase.from("site_intelligence") as any)
    .select("*")
    .eq("lead_id", lead?.id || "not-found")
    .order("created_at", { ascending: false });

  return {
    inquiry,
    lead,
    events: events || []
  };
}

export default async function LeadDetailPage({ params }: { params: { id: string } }) {
  const data = await getLeadDetail(params.id);
  
  if (!data) notFound();
  
  const { inquiry, lead, events } = data;

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <Link href="/admin/inquiries" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-navy-950 transition-colors">
           <ArrowLeft className="h-4 w-4" /> Back to CRM
        </Link>
        <div className="bg-navy-950 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
           Lead ID: {inquiry.id.slice(0, 8)}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
         {/* Left Side: Identity */}
         <div className="xl:col-span-4 space-y-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm text-center">
               <div className="h-24 w-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-navy-400">
                  <User className="h-12 w-12" />
               </div>
               <h1 className="text-2xl font-black text-navy-950">{inquiry.full_name}</h1>
               <p className="text-gold-600 font-black text-[10px] uppercase tracking-[0.2em] mt-2">{inquiry.company || 'Private Buyer'}</p>
               
               <div className="mt-8 space-y-2">
                  <a href={`mailto:${inquiry.email}`} className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-slate-50 font-bold text-sm text-navy-950 hover:bg-gold-500 transition-all">
                     <Mail className="h-4 w-4" /> {inquiry.email}
                  </a>
                  {inquiry.phone && (
                     <a href={`tel:${inquiry.phone}`} className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-slate-50 font-bold text-sm text-navy-950 hover:bg-gold-500 transition-all">
                        <Phone className="h-4 w-4" /> {inquiry.phone}
                     </a>
                  )}
               </div>
            </div>

            <div className="bg-navy-950 rounded-[2.5rem] p-10 text-white space-y-6">
               <h2 className="text-xs font-black uppercase tracking-widest text-navy-400">Contextual Meta</h2>
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] uppercase font-black tracking-widest text-navy-500">Origin</span>
                     <span className="text-xs font-bold flex items-center gap-2"><Globe className="h-3 w-3" /> {inquiry.country || 'International'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] uppercase font-black tracking-widest text-navy-500">First Contact</span>
                     <span className="text-xs font-bold">{new Date(inquiry.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] uppercase font-black tracking-widest text-navy-500">Lead Status</span>
                     <span className="bg-gold-500 text-navy-950 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest">{inquiry.status}</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Right Side: intelligence */}
         <div className="xl:col-span-8 space-y-10">
            {/* Primary Inquiry */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-10 opacity-[0.02]">
                  <MessageSquare className="h-40 w-40" />
               </div>
               <h2 className="text-xl font-black text-navy-950 mb-6 flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-gold-500" />
                  Primary Request
               </h2>
               <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 italic text-navy-950/80 font-medium leading-relaxed">
                  "{inquiry.message}"
               </div>
            </div>

            {/* intelligence Feed */}
            <div className="space-y-6">
               <div className="flex items-center justify-between">
                  <h2 className="text-xl font-black text-navy-950 flex items-center gap-3">
                     <Activity className="h-5 w-5 text-gold-500" />
                     Behavioral Intelligence log
                  </h2>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{events.length} Events Logged</span>
               </div>
               
               <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
                  {events.length === 0 ? (
                     <div className="py-20 text-center space-y-4">
                        <TrendingUp className="h-10 w-10 text-slate-100 mx-auto" />
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No behavioral data for this session yet</p>
                     </div>
                  ) : (
                     <div className="divide-y divide-slate-50">
                        {events.map((event) => (
                           <div key={event.id} className="p-8 hover:bg-slate-50/50 transition-colors flex items-start gap-8">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-navy-400">
                                 <Activity className="h-5 w-5" />
                              </div>
                              <div className="flex-1 space-y-1">
                                 <div className="flex items-center justify-between">
                                    <span className="text-sm font-black text-navy-950 capitalize">{event.event_name.replace(/_/g, ' ')}</span>
                                    <time className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(event.created_at).toLocaleTimeString()}</time>
                                 </div>
                                 <p className="text-xs font-medium text-slate-500">{event.path || '/'}</p>
                                 {event.payload && (
                                    <div className="mt-3 p-4 rounded-xl bg-slate-50/50 border border-slate-100 text-[10px] text-slate-400 font-mono">
                                       {JSON.stringify(event.payload, null, 2)}
                                    </div>
                                 )}
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
