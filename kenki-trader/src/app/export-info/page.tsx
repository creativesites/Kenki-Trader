import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Ship, FileText, Globe, Package, ShieldCheck, CreditCard, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Export & Shipping Information — Global Machinery Logistics",
  description:
    "Standard trading terms, shipping Incoterms (FOB, CIF), and global logistics information for importing heavy machinery from Kenki Trader in Japan.",
  alternates: { canonical: "/export-info" },
};

const TERMS = [
  {
    title: "Reservation Policy",
    desc: "Unless otherwise stated, a construction machine or vehicle will only be reserved for seven (7) business days from the initial agreement.",
  },
  {
    title: "Deposit Requirement",
    desc: "A minimum 50% deposit is required to officially reserve any machine. Shipment planning begins immediately upon receipt of this deposit.",
  },
  {
    title: "Document Handling",
    desc: "All original documents are sent via premium courier (DHL or FedEx) as soon as full payment is received and confirmed.",
  },
  {
    title: "Payment Verification",
    desc: "A scanned copy of the Telegraphic Transfer (TT) is required immediately after payment to prevent delays in vessel booking.",
  },
];

const INCOTERMS = [
  {
    code: "FOB",
    name: "Free-On-Board",
    desc: "Includes the cost of the machine and all internal Japanese expenses until the point of loading onto the vessel at the Japanese port.",
    includes: ["Machine Cost", "Japanese Port Fees", "Customs Clearance (Japan)"],
    color: "gold",
  },
  {
    code: "CIF",
    name: "Cost, Insurance & Freight",
    desc: "A complete solution including machine cost, ocean freight, and insurance to your final destination port.",
    includes: ["FOB Costs", "Ocean Freight", "Marine Insurance (Optional)"],
    color: "navy",
  },
  {
    code: "C&F",
    name: "Cost & Freight",
    desc: "Includes the cost of the machine and ocean freight to the destination port, but excludes marine insurance.",
    includes: ["FOB Costs", "Ocean Freight"],
    color: "gold",
  },
];

export default function ExportInfoPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/global.avif"
            alt="Kenki Trader Export Logistics"
            fill
            priority
            className="object-cover object-center opacity-60 brightness-[0.5]"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" /> */}
        </div>
        
        <div className="container-padded relative z-10 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="mb-6 inline-block text-xs font-black uppercase tracking-[0.5em] text-gold-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
               Global Logistics Hub
            </span>
            <h1 className="mb-8 text-display-md font-extrabold text-white md:text-display-lg lg:text-display-xl tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Export Compliance & <span className="text-gradient-gold block mt-2">Shipping Protocol</span>
            </h1>
            <p className="text-lg text-navy-100 md:text-xl leading-relaxed max-w-2xl mx-auto opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Essential information on trading terms, shipping Incoterms, and secure international payment methods for global procurement.
            </p>
          </div>
        </div>
      </section>

      {/* Trading Terms */}
      <section className="py-24 relative overflow-hidden">
        <div className="container-padded">
          <div className="mb-16">
             <h2 className="text-3xl font-black text-navy-950 mb-4">Standard Trading Terms</h2>
             <div className="h-1.5 w-20 bg-gold-500 rounded-full" />
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
             {TERMS.map((term, index) => (
               <div key={term.title} className="group p-8 rounded-[2rem] border border-slate-100 bg-white shadow-sm transition-all hover:border-gold-200 hover:shadow-xl">
                 <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-gold-600 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all">
                    <span className="text-sm font-black">0{index + 1}</span>
                 </div>
                 <h3 className="mb-4 text-lg font-black text-navy-950">{term.title}</h3>
                 <p className="text-sm leading-relaxed text-slate-500 font-medium">
                   {term.desc}
                 </p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Shipping Incoterms */}
      <section className="py-24 bg-slate-50/50">
        <div className="container-padded">
          <div className="max-w-3xl mx-auto text-center mb-16">
             <h2 className="text-display-sm font-black text-navy-950 mb-6">Shipping Incoterms Explained</h2>
             <p className="text-lg text-slate-500 font-medium">
               We offer multiple shipping arrangements to suit your logistical preferences and local customs requirements.
             </p>
          </div>
          
          <div className="grid gap-12 lg:grid-cols-3">
             {INCOTERMS.map((term) => (
               <div key={term.code} className="relative group overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-10 shadow-sm transition-all hover:border-gold-200">
                 <div className="mb-8 flex items-baseline gap-4">
                   <span className={cn(
                     "text-4xl font-black italic",
                     term.color === "gold" ? "text-gold-500" : "text-navy-950"
                   )}>
                     {term.code}
                   </span>
                   <span className="text-xs font-black uppercase tracking-widest text-navy-400">
                     {term.name}
                   </span>
                 </div>
                 
                 <p className="mb-8 text-[15px] leading-relaxed text-slate-600 font-medium">
                   {term.desc}
                 </p>
                 
                 <div className="space-y-3 pt-6 border-t border-slate-50">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-4">Included Costs:</h4>
                   {term.includes.map(item => (
                     <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 className="h-4 w-4 text-gold-500" />
                        <span className="text-[13px] font-bold text-navy-900">{item}</span>
                     </div>
                   ))}
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Payment Information */}
      <section className="py-24 bg-navy-950 text-white">
        <div className="container-padded">
          <div className="max-w-5xl mx-auto rounded-[3rem] overflow-hidden bg-white/5 border border-white/10 p-12 md:p-20 relative">
             <div className="absolute top-0 right-0 p-12">
                <CreditCard className="h-24 w-24 text-white/5" />
             </div>
             
             <div className="relative z-10">
               <span className="mb-4 inline-block text-[10px] font-black uppercase tracking-[0.4em] text-gold-500">
                  Global Financial Protocol
               </span>
               <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-8">
                  TT.T: Telegraphic Transfer <span className="text-gradient-gold block">(Bank Wire)</span>
               </h2>
               
               <div className="grid gap-12 lg:grid-cols-2">
                 <div className="space-y-6">
                   <p className="text-lg text-navy-100 font-medium leading-relaxed">
                     Telegraphic Transfer (T/T) is the industry-standard method for international machinery procurement. It is the fastest, safest, and most effective mode of sending capital globally.
                   </p>
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex gap-4">
                        <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                           <Info className="h-4 w-4" />
                        </div>
                        <p className="text-sm text-navy-200">
                          Insurance is optional but highly recommended. Please notify your sales representative if you require marine insurance added to your CIF quote.
                        </p>
                      </div>
                   </div>
                 </div>
                 
                 <div className="bg-white p-10 rounded-[2rem] text-navy-950 shadow-2xl">
                    <h4 className="text-sm font-black uppercase tracking-widest text-navy-400 mb-6">Payment Advantage</h4>
                    <ul className="space-y-4">
                      {[
                        "Immediate reservation of machinery",
                        "Priority vessel booking queue",
                        "Real-time payment tracking",
                        "Lower bank fees for high-value orders",
                        "Accepted by all major Japanese institutions"
                      ].map(item => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-gold-500 mt-0.5" />
                          <span className="text-[15px] font-bold">{item}</span>
                        </li>
                      ))}
                    </ul>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Logistics CTA */}
      <section className="py-24 text-center">
         <div className="container-padded">
           <div className="max-w-3xl mx-auto space-y-10">
             <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-50 text-navy-950">
               <Ship className="h-8 w-8" />
             </div>
             <h2 className="text-4xl font-black text-navy-950 tracking-tight">Ready for Shipment?</h2>
             <p className="text-xl text-slate-500 font-medium">
               Contact our logistics desk today for a detailed CIF quote to your destination port.
             </p>
             <div className="flex flex-wrap justify-center gap-6 pt-4">
               <Link 
                 href="/inventory"
                 className="group inline-flex items-center gap-3 rounded-full bg-navy-950 px-12 py-6 text-sm font-black uppercase tracking-widest text-white shadow-xl transition-all hover:bg-gold-500 hover:text-navy-950 hover:scale-[1.05]"
               >
                 Go to Stock List
                 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
               </Link>
               <Link 
                 href="/contact"
                 className="inline-flex items-center gap-3 rounded-full border border-navy-200 px-12 py-6 text-sm font-black uppercase tracking-widest text-navy-950 hover:bg-slate-50 transition-all"
               >
                 Request Quote
               </Link>
             </div>
           </div>
         </div>
      </section>
    </div>
  );
}


