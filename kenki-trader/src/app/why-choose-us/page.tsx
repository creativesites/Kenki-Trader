import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Clock, Award, Handshake, ArrowRight, CheckCircle2, Globe2, BarChart3 } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";

export const metadata: Metadata = {
  title: "Why Kenki Trader — 10+ Years of Machinery Export Excellence",
  description:
    "With over 2500 machinery and 6000 vehicles exported worldwide, Kenki Trader is Japan's most reliable partner for used construction equipment and logistics.",
  alternates: { canonical: "/why-choose-us" },
};

const STATS = [
  { value: 2500, suffix: "+", label: "Machinery Exported", sublabel: "Crawler & Wheel" },
  { value: 6000, suffix: "+", label: "Vehicles Shipped", sublabel: "Commercial & Private" },
  { value: 10, suffix: "+", label: "Years Experience", sublabel: "Market dominance" },
  { value: 50, suffix: "+", label: "Countries Served", sublabel: "Global port reach" },
];

const ADVANTAGES = [
  {
    icon: Award,
    title: "Unrivaled Experience",
    description:
      "To date, we have exported over 2500 construction machinery units and over 6000 vehicles worldwide. Our team possesses vast knowledge of Japanese machinery engineering and international export logistics.",
    color: "gold",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "To continuously cultivate our relationship with our clients, we ensure that our inspection team personally verifies every unit. We specifically look for mechanical malfunctions and wear to ensure your project stays on schedule.",
    color: "navy",
  },
  {
    icon: Clock,
    title: "Time-Bound Delivery",
    description:
      "Time is of the essence in construction. We deliver machinery on time through speedy, 24/7 communication with our global shipping agents and clients. We manage the clock so you can manage the project.",
    color: "gold",
  },
  {
    icon: Handshake,
    title: "Absolute Trust",
    description:
      "We have built deep-rooted trust with suppliers and clients locally in Japan and internationally. We prioritize client satisfaction above all else, ensuring a zero-risk sourcing environment.",
    color: "navy",
  },
];

export default function WhyChooseUsPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/global.avif"
            alt="Kenki Trader Export Operations"
            fill
            priority
            className="object-cover object-center opacity-60 brightness-[0.6]"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-navy-950/20 via-transparent to-white" /> */}
        </div>
        
        <div className="container-padded relative z-10 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="mb-6 inline-block text-xs font-black uppercase tracking-[0.5em] text-gold-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
               Market Leadership
            </span>
            <h1 className="mb-8 text-display-md font-extrabold text-white md:text-display-lg lg:text-display-xl tracking-tight leading-[1.2] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              The Standard of <span className="text-gradient-gold block mt-2">Industrial Reliability</span>
            </h1>
            <p className="text-lg text-navy-50 md:text-xl leading-relaxed max-w-2xl mx-auto opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000 font-medium">
              We aren&apos;t just traders. We are your logistics, inspection, and procurement team based on the ground in Japan.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container-padded">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600 mb-4 transition-transform group-hover:scale-110">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-4xl md:text-5xl font-black text-navy-950 tracking-tighter"
                  />
                  <dt className="text-[11px] font-black uppercase tracking-[0.2em] text-navy-400 mt-2">{stat.label}</dt>
                  <dd className="text-xs font-bold text-slate-400 mt-1">{stat.sublabel}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="py-24 bg-slate-50/50">
        <div className="container-padded">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-2">
               {ADVANTAGES.map((adv, index) => {
                 const Icon = adv.icon;
                 return (
                   <div 
                    key={adv.title}
                    className="relative group overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-10 md:p-14 shadow-sm transition-all hover:border-gold-200 hover:shadow-xl"
                   >
                     <div className="absolute top-0 right-0 p-10">
                        <span className="text-display-sm font-black italic opacity-5 text-navy-900 group-hover:text-gold-500 transition-colors">
                          0{index + 1}
                        </span>
                     </div>
                     
                     <div className="relative z-10">
                        <div className={cn(
                          "mb-10 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-all group-hover:scale-110 group-hover:rotate-3",
                          adv.color === "gold" ? "bg-gold-500 text-navy-950" : "bg-navy-950 text-white"
                        )}>
                          <Icon className="h-8 w-8" />
                        </div>
                        
                        <h2 className="mb-6 text-2xl md:text-3xl font-black tracking-tight text-navy-950">
                          {adv.title}
                        </h2>
                        
                        <p className="text-lg leading-relaxed text-slate-600 font-medium">
                          {adv.description}
                        </p>
                     </div>
                   </div>
                 );
               })}
            </div>
          </div>
        </div>
      </section>

      {/* Inspection Standards */}
      <section className="py-24 bg-navy-950 text-white overflow-hidden relative">
         <div className="container-padded relative z-10">
           <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="flex-1">
                <span className="mb-4 inline-block text-[10px] font-black uppercase tracking-[0.4em] text-gold-500">
                  Reliability Guaranteed
                </span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8">
                  Rigorous Japan-Standard <span className="text-gradient-gold">Inspection</span>
                </h2>
                <div className="space-y-6">
                  {[
                    "Mechanical malfunction detection & resolution",
                    "Hydraulic pressure performance verification",
                    "Structural integrity and rust depth analysis",
                    "Operating hour log authentication",
                    "Final export document compliance check"
                  ].map(point => (
                    <div key={point} className="flex items-center gap-4">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <span className="text-lg font-bold text-navy-100">{point}</span>
                    </div>
                  ))}
                </div>
             </div>
             <div className="flex-1 w-full bg-white/5 rounded-[3rem] border border-white/10 p-12 relative">
                <div className="absolute top-0 right-0 p-8">
                  <Globe2 className="h-24 w-24 text-white/5" />
                </div>
                <h3 className="text-2xl font-black text-white mb-6">Global Network</h3>
                <p className="text-lg text-navy-200 leading-relaxed mb-8">
                  Our network extends from local Japanese leasing companies to global port agents, ensuring that once you select your machine, the delivery process is seamless.
                </p>
                <div className="grid grid-cols-2 gap-6">
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <div className="text-2xl font-black text-gold-500">24/7</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-navy-300 mt-1">Support</div>
                   </div>
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <div className="text-2xl font-black text-gold-500">Secure</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-navy-300 mt-1">Logistics</div>
                   </div>
                </div>
             </div>
           </div>
         </div>
      </section>

      {/* Trust CTA */}
      <section className="py-24 text-center bg-white">
         <div className="container-padded">
           <div className="max-w-4xl mx-auto space-y-10">
             <h2 className="text-4xl md:text-5xl font-black text-navy-950 tracking-tight">Trust Built Over Thousands of Shipments</h2>
             <p className="text-xl text-slate-500 font-medium">
               Join the global construction leaders who rely on Kenki Trader for their primary machinery procurement.
             </p>
             <div className="flex flex-wrap justify-center gap-6 pt-4">
               <Link 
                 href="/inventory"
                 className="group inline-flex items-center gap-3 rounded-full bg-navy-950 px-12 py-6 text-sm font-black uppercase tracking-widest text-white shadow-xl transition-all hover:bg-gold-500 hover:text-navy-950 hover:scale-[1.05]"
               >
                 View Our Inventory
                 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
               </Link>
               <Link 
                 href="/contact"
                 className="inline-flex items-center gap-3 rounded-full border border-navy-200 px-12 py-6 text-sm font-black uppercase tracking-widest text-navy-950 hover:bg-slate-50 transition-all"
               >
                 Speak to an Expert
               </Link>
             </div>
           </div>
         </div>
      </section>
    </div>
  );
}


