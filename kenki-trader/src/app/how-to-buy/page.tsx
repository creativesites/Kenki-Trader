import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Search, FileText, Ship, Package, CheckCircle, CreditCard, Banknote, ShieldCheck, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Step-by-Step Guide: How to Buy Machinery from Japan",
  description:
    "A professional guide to purchasing and importing heavy machinery from Kenki Trader. Follow our 5-step process from stock selection to global delivery.",
  alternates: { canonical: "/how-to-buy" },
};

const STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Browse & Selection",
    description:
      "Choose the machinery or vehicle you would like to order by searching through our verified Japanese stock list. Take time to inspect all detailed high-resolution photos and technical specifications.",
    extra: "Set your purchase conditions, such as your country and preferred port of destination. If you can't find your exact match, our team will source it for you through our exclusive auction network.",
    color: "gold",
  },
  {
    number: "02",
    icon: FileText,
    title: "Request Pro Forma Invoice",
    description:
      "Once you've identified your machine, click 'Buy Now' or inquire. Our logistics department will calculate the total shipping cost and insurance to your destination port.",
    extra: "You will receive a formal Pro Forma Invoice (P/I) within 24 hours. This document locks in your pricing and outlines the terms of the transaction.",
    color: "navy",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Secure Payment Execution",
    description:
      "Execute your payment according to the Pro Forma invoice. We offer two secure methods for international transactions.",
    options: [
      { 
        name: "Telegraphic Transfer (T/T)", 
        desc: "Direct bank wire transfer. Please scan and email a copy of your bank's transfer confirmation to our sales representative.",
        icon: Banknote
      },
      { 
        name: "PayPal Payment", 
        desc: "Request a PayPal invoice from your sales representative for instant, digitally-secured payment processing.",
        icon: CreditCard
      }
    ],
    color: "gold",
  },
  {
    number: "04",
    icon: Ship,
    title: "Global Shipment Logistics",
    description:
      "After payment confirmation, we coordinate the vessel booking. We manage everything from Japanese port logistics to the final loading on a RoRo or container vessel.",
    extra: "Kenki Trader handles all original documentation, including the Bill of Lading (B/L), Original Invoice, and Export Certificate, courier-delivered to your door.",
    color: "navy",
  },
  {
    number: "05",
    icon: Package,
    title: "Customs Clearance & Arrival",
    description:
      "Upon arrival at your destination port, use the original documents we provided to proceed with local customs clearance.",
    extra: "Our documentation team ensures all paperwork complies with your specific import regulations (QISJ, JEVIC, etc.) for a smooth delivery process.",
    color: "gold",
  },
];

const whatsappUrl = buildWhatsAppUrl("Hello Kenki Trader! I would like to learn more about the buying process.");

export default function HowToBuyPage() {
  return (
    <div className="bg-white">
      {/* Premium Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/how-to-buy-hero.jpg.webp"
            alt="Kenki Trader Export Logistics"
            fill
            priority
            className="object-cover object-center opacity-40 "
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/40 to-white" /> */}
        </div>
        
        <div className="container-padded relative z-10 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="mb-6 inline-block text-xs font-black uppercase tracking-[0.5em] text-gold-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
              Procurement Excellence
            </span>
            <h1 className="mb-8 text-display-md font-extrabold text-white md:text-display-lg lg:text-display-xl tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              A Transparent Journey <span className="text-gradient-gold block mt-2">from Japan to Your Port</span>
            </h1>
            <p className="text-lg text-navy-100 md:text-xl leading-relaxed max-w-2xl mx-auto opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              We have refined our 5-step export process over a decade, ensuring every machine arrives verified, cleared, and ready for work.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Journey */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Subtle background detail */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/2" />
        
        <div className="container-padded relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Strong vertical connector */}
              <div className="absolute left-[31px] top-4 bottom-4 w-px bg-gradient-to-b from-gold-500 via-navy-100 to-slate-200 md:left-[47px]" />

              {/* Steps Journey */}
              <div className="space-y-16">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number} className="relative pl-16 md:pl-28 group">
                      {/* Step Marker */}
                      <div className="absolute left-0 top-0 flex items-start">
                         <div className={cn(
                           "relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-110 md:h-24 md:w-24 md:rounded-[2rem]",
                           step.color === "gold" ? "bg-gold-500 text-navy-950 shadow-gold-500/20" : "bg-navy-950 text-white shadow-navy-950/20"
                         )}>
                           <Icon className="h-6 w-6 md:h-10 md:w-10" />
                           
                           {/* Step numbering badge */}
                           <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-black text-navy-950 shadow-sm border border-navy-50 md:h-8 md:w-8 md:text-xs">
                             {step.number}
                           </div>
                         </div>
                      </div>

                      {/* Content Card */}
                      <div className="relative rounded-[2rem] border border-slate-100 bg-white p-8 md:p-12 transition-all duration-500 hover:border-gold-200 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
                        <div className="max-w-3xl">
                          <h3 className="mb-4 text-2xl font-black tracking-tight text-navy-950 md:text-3xl">
                            {step.title}
                          </h3>
                          
                          <p className="mb-8 text-lg leading-relaxed text-slate-600 font-medium">
                            {step.description}
                          </p>
                          
                          <div className="grid gap-8 lg:grid-cols-2">
                             {step.extra && (
                                <div className="space-y-4">
                                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400">Merchant Guidance</h4>
                                  <p className="text-sm leading-relaxed text-slate-500 italic">
                                    &ldquo;{step.extra}&rdquo;
                                  </p>
                                </div>
                             )}

                             {step.options && (
                                <div className="space-y-4">
                                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400">Available Methods</h4>
                                  <div className="space-y-3">
                                    {step.options.map(opt => (
                                      <div key={opt.name} className="flex gap-4 p-3 rounded-xl bg-slate-50/50 border border-slate-100">
                                        <opt.icon className="h-4 w-4 text-gold-600 mt-0.5" />
                                        <div>
                                          <div className="text-[13px] font-bold text-navy-900">{opt.name}</div>
                                          <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{opt.desc}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                             )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Sourcing - The Kenki Advantage */}
      <section className="bg-slate-50 py-24">
        <div className="container-padded">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-navy-950 shadow-2xl">
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 p-12 md:p-16">
                 <ShieldCheck className="mb-6 h-12 w-12 text-gold-500" />
                 <h2 className="mb-6 text-3xl font-black text-white">Can&apos;t Find Your Machine?</h2>
                 <p className="mb-10 text-lg text-navy-200">
                   If our current stock list doesn&apos;t have exactly what you need, don&apos;t worry. Our specialist sourcing team will scour the Japanese dealer network and auctions to find your specific model and hours.
                 </p>
                 <Link
                   href="/inventory"
                   className="group inline-flex items-center gap-3 rounded-full bg-gold-500 px-10 py-5 text-sm font-black uppercase tracking-widest text-navy-950 shadow-gold-glow transition-all hover:bg-white"
                 >
                   Browse Current Stock
                   <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                 </Link>
              </div>
              <div className="relative flex-1 bg-[url('/images/hero1.jpg.webp')] bg-cover bg-center min-h-[300px]">
                 <div className="absolute inset-0 bg-navy-950/60" />
                 <div className="absolute inset-0 flex items-center justify-center p-12">
                    <p className="text-xl font-bold italic text-white text-center">
                      &quot;Kenki Trader handles everything - we just focus on the project.&quot;
                    </p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 text-center">
        <div className="container-padded">
           <h2 className="mb-6 text-4xl font-extrabold text-navy-950">Still Have Questions?</h2>
           <p className="mb-12 text-lg text-slate-500">
             Our multilingual support team is ready to assist you in English, Swahili, and French.
           </p>
           <div className="flex flex-wrap justify-center gap-6">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-navy-950 px-10 py-5 text-xs font-black uppercase tracking-widest text-white shadow-card transition-all hover:bg-gold-500 hover:text-navy-950"
              >
                <MessageCircle className="h-4 w-4" />
                Chat with an Agent
              </a>
              <Link 
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-navy-200 px-10 py-5 text-xs font-black uppercase tracking-widest text-navy-950 hover:bg-slate-50 transition-all"
              >
                Contact HQ Office
              </Link>
           </div>
        </div>
      </section>
    </div>
  );
}


