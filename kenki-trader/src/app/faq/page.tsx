import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle, HelpCircle, ArrowRight, ShieldCheck, Headphones } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Your Guide to Machinery Export",
  description:
    "Get detailed answers about the purchasing process, global shipping terms (FOB, CIF), payment methods, and machinery inspections at Kenki Trader.",
  alternates: { canonical: "/faq" },
};

const FAQ_ITEMS = [
  {
    q: "What do I have to do to buy construction machinery or vehicles?",
    a: "Registration is required. After registration, you can order the specific construction equipment or vehicles you need. Our team will then guide you through the formal invoicing and reservation process.",
  },
  {
    q: "What payment methods are accepted by Kenki Trader?",
    a: "We primarily accept Telegraphic Transfers (TT) for speed and security. We also offer options for Credit Card and PayPal payments to our designated Japanese bank account to suit your business preferences.",
  },
  {
    q: "How long will it take me to receive my machinery?",
    a: "The exact delivery time depends on the shipping schedule and machine size. Some larger machinery may require specialized disassembly for secure transportation. Typically, machinery is shipped on the earliest available vessel, with a port arrival time of 4 to 8 weeks after shipment.",
  },
  {
    q: "Are there any membership fees?",
    a: "No. Kenki Trader requires no membership fees or hidden charges. We encourage you to sign up to receive direct notifications of our latest daily stock offers and auction arrivals.",
  },
  {
    q: "What do the shipping terms FOB, C&F, and CIF mean?",
    a: "FOB (Free On Board) includes the unit cost and Japanese port expenses only; you manage freight and destination costs. C&F (Cost and Freight) includes the unit and ocean shipping to your port. CIF includes everything in C&F plus Marine Insurance for total peace of mind.",
  },
  {
    q: "Have the construction machinery and vehicles been inspected?",
    a: "Yes. We employ highly skilled industrial professionals who perform rigorous mechanical and structural inspections. We identify any potential defects before the machinery is cleared for sale.",
  },
];

const whatsappUrl = buildWhatsAppUrl("Hello Kenki Trader! I'm reviewing the FAQ and have an additional question.");

export default function FAQPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-navy-950">
         <div className="absolute inset-0 z-0 text-white">
          <Image
            src="/images/hero/global.avif"
            alt="Kenki Trader Global Support"
            fill
            priority
            className="object-cover object-center opacity-60 brightness-[0.4]"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" /> */}
        </div>
        
        <div className="container-padded relative z-10 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="mb-6 inline-flex text-xs font-black uppercase tracking-[0.5em] text-gold-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
               Support Center
            </span>
            <h1 className="mb-8 text-display-md font-extrabold text-white md:text-display-lg lg:text-display-xl tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Clarity at Every <span className="text-gradient-gold block mt-2">Stage of Procurement</span>
            </h1>
            <p className="text-lg text-navy-100 md:text-xl leading-relaxed max-w-2xl mx-auto opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Everything you need to know about purchasing, logistics, and global equipment standards.
            </p>
          </div>
        </div>
      </section>

      {/* Main FAQ Accordion */}
      <section className="py-24 bg-white">
        <div className="container-padded">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-16 lg:grid-cols-12">
               {/* Left sidebar info */}
               <div className="lg:col-span-4 space-y-8">
                  <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100">
                     <HelpCircle className="h-10 w-10 text-gold-500 mb-6" />
                     <h2 className="text-2xl font-black text-navy-950 mb-4">Common Inquiries</h2>
                     <p className="text-sm text-slate-500 font-medium leading-relaxed">
                        We believe in total transparency. If your question isn&apos;t covered here, our team is available 24/7 via WhatsApp.
                     </p>
                  </div>
                  
                  <div className="p-8 rounded-[2rem] bg-navy-950 text-white">
                     <ShieldCheck className="h-10 w-10 text-gold-500 mb-6" />
                     <h3 className="text-xl font-bold mb-4">Verified Trading</h3>
                     <p className="text-xs text-navy-200 font-medium leading-relaxed mb-6">
                        Every transaction is protected by Japanese commercial law and our internal quality commitment.
                     </p>
                     <Link href="/about" className="text-xs font-black uppercase tracking-widest text-gold-500 hover:text-white transition-colors inline-flex items-center gap-2">
                        Trust Metrics <ArrowRight className="h-3 w-3" />
                     </Link>
                  </div>
               </div>

               {/* FAQ Items */}
               <div className="lg:col-span-8">
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {FAQ_ITEMS.map((item, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`item-${index}`}
                        className="border border-slate-100 rounded-[2rem] px-8 bg-white transition-all data-[state=open]:border-gold-200 data-[state=open]:shadow-xl overflow-hidden"
                      >
                        <AccordionTrigger className="py-6 text-left hover:no-underline group">
                          <span className="text-lg font-black text-navy-950 group-hover:text-gold-600 transition-colors">
                            {item.q}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-8">
                           <p className="text-[17px] leading-relaxed text-slate-500 font-medium">
                              {item.a}
                           </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-24 bg-slate-50/50">
        <div className="container-padded">
          <div className="mx-auto max-w-5xl rounded-[3rem] bg-navy-950 overflow-hidden shadow-2xl flex flex-col md:flex-row">
             <div className="flex-1 p-12 md:p-16">
                <Headphones className="h-12 w-12 text-gold-500 mb-8" />
                <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Can&apos;t find what you need?</h2>
                <p className="text-lg text-navy-200 mb-10">
                   Our multilingual support desk is ready to assist you in English, Swahili, and French. Get a response in under 2 hours.
                </p>
                <div className="flex flex-wrap gap-6 text-white">
                   <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="rounded-full bg-gold-500 px-10 py-5 text-xs font-black uppercase tracking-widest text-navy-950 hover:bg-white transition-all shadow-gold-glow flex items-center gap-2"
                   >
                     <MessageCircle className="h-4 w-4" />
                     Chat on WhatsApp
                   </a>
                   <Link 
                    href="/contact"
                    className="rounded-full border border-white/20 px-10 py-5 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                   >
                     Email Logistics Office
                   </Link>
                </div>
             </div>
             <div className="relative flex-1 min-h-[300px] bg-[url('/images/hero1.jpg.webp')] bg-cover bg-center">
                <div className="absolute inset-0 bg-navy-950/40" />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="text-center">
                      <div className="text-display-sm font-black text-white leading-none">24<span className="text-gold-500">/</span>7</div>
                      <div className="text-xs font-black uppercase tracking-[0.5em] text-white/60 mt-4">Global Network Support</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
