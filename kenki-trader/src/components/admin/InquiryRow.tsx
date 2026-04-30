"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Mail, Phone, Building, User, Activity, ArrowRight, MessageSquare } from "lucide-react";
import { updateInquiryStatus } from "@/actions/admin/inquiries";
import { cn } from "@/lib/utils";
import type { InquiryData } from "@/types/inquiry";

const STATUS_THEMES = {
  new: "bg-amber-100 text-amber-800 border-amber-200",
  contacted: "bg-blue-100 text-blue-800 border-blue-200",
  closed: "bg-slate-100 text-slate-600 border-slate-200",
};

const NEXT_STATUS: Record<string, "new" | "contacted" | "closed"> = {
  new: "contacted",
  contacted: "closed",
  closed: "new",
};

const STATUS_ACTION_LABEL: Record<string, string> = {
  new: "Promote to Contacted",
  contacted: "Close Lead",
  closed: "Reopen Lead",
};

interface InquiryRowProps {
  inquiry: InquiryData;
}

export function InquiryRow({ inquiry }: InquiryRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState(inquiry.status);
  const [loading, setLoading] = useState(false);

  async function handleStatusUpdate() {
    const next = NEXT_STATUS[status];
    const prev = status;
    setStatus(next); // optimistic
    setLoading(true);

    const result = await updateInquiryStatus(inquiry.id, next);

    if (!result.success) {
      setStatus(prev); // revert on error
    }
    setLoading(false);
  }

  return (
    <article className={cn(
      "bg-white rounded-[2rem] border transition-all duration-300",
      expanded ? "shadow-2xl border-gold-200" : "shadow-sm border-slate-100 hover:border-gold-300"
    )}>
      <div
        className="flex items-center gap-6 px-8 py-6 cursor-pointer"
        onClick={() => setExpanded((e) => !e)}
        role="button"
        aria-expanded={expanded}
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setExpanded((v) => !v)}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-navy-400">
           <User className="h-6 w-6" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
             <h3 className="font-black text-navy-950 text-base">{inquiry.full_name}</h3>
             {inquiry.status === 'new' && (
                <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
             )}
          </div>
          <div className="flex items-center gap-2 mt-1">
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {inquiry.product_name || "General Inquirer"}
             </span>
             {inquiry.company && (
               <span className="text-[10px] font-black text-gold-600 bg-gold-500/10 px-2 py-0.5 rounded-full">
                  {inquiry.company}
               </span>
             )}
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <span
            className={cn(
              "text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border",
              STATUS_THEMES[status as keyof typeof STATUS_THEMES]
            )}
          >
            {status}
          </span>
          <time className="text-[10px] font-black text-slate-400 uppercase tracking-widest hidden sm:block">
            {new Date(inquiry.created_at).toLocaleDateString()}
          </time>
          <div className={cn(
             "h-8 w-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-transform duration-300",
             expanded && "rotate-180 bg-navy-950 text-white"
          )}>
             <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>

      {expanded && (
        <div className="px-8 pb-8 pt-2 space-y-8 animate-in slide-in-from-top-2 duration-300">
          {/* Interaction Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <a href={`mailto:${inquiry.email}`} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-gold-300 hover:bg-white transition-all group">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-navy-400 group-hover:text-gold-600">
                   <Mail className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                   <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Email Address</p>
                   <p className="text-xs font-bold text-navy-950 truncate">{inquiry.email}</p>
                </div>
             </a>
             {inquiry.phone && (
               <a href={`tel:${inquiry.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-gold-300 hover:bg-white transition-all group">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-navy-400 group-hover:text-gold-600">
                     <Phone className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                     <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Phone / WhatsApp</p>
                     <p className="text-xs font-bold text-navy-950 truncate">{inquiry.phone}</p>
                  </div>
               </a>
             )}
             <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-navy-400">
                   <Activity className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                   <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Lead Intelligence</p>
                   <p className="text-xs font-bold text-navy-950">High Intent Potential</p>
                </div>
             </div>
          </div>

          {/* Communication Message */}
          <div className="space-y-3">
             <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-gold-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-navy-950">Primary Communication</span>
             </div>
             <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                   <MessageSquare className="h-32 w-32" />
                </div>
                <p className="text-sm text-navy-950 font-medium leading-relaxed whitespace-pre-wrap relative z-10">{inquiry.message}</p>
             </div>
          </div>

          {/* Action Hub */}
          <div className="flex items-center justify-between pt-4">
             <div className="flex items-center gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); handleStatusUpdate(); }}
                  disabled={loading}
                  className="bg-navy-950 hover:bg-gold-500 hover:text-navy-950 disabled:opacity-60 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center gap-3"
                >
                  {loading ? "Updating Lead..." : STATUS_ACTION_LABEL[status as keyof typeof STATUS_ACTION_LABEL]}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={`/admin/inquiries/${inquiry.id}`}
                  className="bg-gold-500 hover:bg-gold-400 text-navy-950 text-[10px] font-black uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  Intelligence Profile <ArrowRight className="h-3 w-3" />
                </a>
                <a
                  href={`mailto:${inquiry.email}?subject=Re: ${encodeURIComponent(
                    inquiry.product_name ? `${inquiry.product_name} Inquiry` : "Your Inquiry at Kenki Trader"
                  )}`}
                  className="bg-white border border-slate-200 hover:border-gold-500 text-navy-950 text-[10px] font-black uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  Compose Reply
                </a>
             </div>
             <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">Internal Reference ID: {inquiry.id.slice(0, 8)}</p>
          </div>
        </div>
      )}
    </article>
  );
}
