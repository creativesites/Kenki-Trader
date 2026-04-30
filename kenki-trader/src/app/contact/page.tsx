import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Clock, Globe2, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Kenki Trader — Strategic Machinery Procurement HQ",
  description:
    "Connect with Kenki Trader HQ in Aichi, Japan. We provide 24/7 multilingual support for global machinery inquiries, document logistics, and port shipping coordination.",
  alternates: { canonical: "/contact" },
};

const whatsappUrl = buildWhatsAppUrl("Hello Kenki Trader! I would like to get in touch regarding your machinery.");

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/global.avif"
            alt="Kenki Trader HQ Communication Hub"
            fill
            priority
            className="object-cover object-center opacity-60 brightness-[0.5]"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-navy-950/20 via-transparent to-white" /> */}
        </div>
        
        <div className="container-padded relative z-10 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="mb-6 inline-block text-xs font-black uppercase tracking-[0.5em] text-gold-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
               Direct Support Hub
            </span>
            <h1 className="mb-8 text-display-md font-extrabold text-white md:text-display-lg lg:text-display-xl tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Kenki Trader <span className="text-gradient-gold block mt-2">HQ Communications</span>
            </h1>
            <p className="text-lg text-navy-50 md:text-xl leading-relaxed max-w-2xl mx-auto opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000">
               Connecting you directly with Japan&apos;s primary machinery market. Our experts respond in under 2 hours during JST business cycles.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 relative">
        <div className="container-padded">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-16 lg:grid-cols-12">
              
              {/* Left Column: Essential Contacts */}
              <div className="lg:col-span-5 space-y-12">
                <div className="space-y-4">
                   <h2 className="text-3xl font-black text-navy-950">Global Engagement</h2>
                   <p className="text-lg text-slate-500 font-medium">
                      Select your preferred channel for machinery inquiries, shipping quotes, or document verification.
                   </p>
                </div>

                <div className="space-y-6">
                   {/* WhatsApp Priority */}
                   <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group block relative overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white transition-all hover:shadow-2xl hover:scale-[1.02]"
                   >
                      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
                         <MessageCircle className="h-20 w-20" />
                      </div>
                      <div className="relative z-10">
                        <span className="mb-3 inline-block text-[10px] font-black uppercase tracking-widest text-gold-500">Fastest Response</span>
                        <h3 className="mb-2 text-2xl font-black">WhatsApp Line</h3>
                        <p className="mb-6 text-sm text-navy-200">Instant connection with our procurement desk.</p>
                        <div className="inline-flex items-center gap-2 font-black text-gold-500">
                           {COMPANY.whatsapp} <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                   </a>

                   {/* Standard Contacts */}
                   <div className="grid gap-4 sm:grid-cols-2">
                      <div className="p-6 rounded-[2rem] border border-slate-100 bg-slate-50/50">
                        <Phone className="h-6 w-6 text-gold-600 mb-4" />
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-navy-400 mb-2">Direct Phone</h4>
                        <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`} className="text-[15px] font-bold text-navy-950">
                           {COMPANY.phone}
                        </a>
                      </div>
                      <div className="p-6 rounded-[2rem] border border-slate-100 bg-slate-50/50">
                        <Mail className="h-6 w-6 text-gold-600 mb-4" />
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-navy-400 mb-2">Email Desk</h4>
                        <a href={`mailto:${COMPANY.email}`} className="text-[15px] font-bold text-navy-950">
                           {COMPANY.email}
                        </a>
                      </div>
                   </div>

                   {/* Business Hours */}
                   <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex gap-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                         <Clock className="h-6 w-6 text-gold-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-navy-950 mb-1">HQ Operating Hours</h4>
                        <p className="text-sm text-slate-500 font-medium">Monday &ndash; Friday: 09:00 &ndash; 18:00 JST</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Nagoya, Japan (UTC+9)</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Right Column: Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="relative rounded-[3rem] bg-white p-8 md:p-14 shadow-[0_30px_100px_rgba(0,0,0,0.06)] border border-slate-100">
                   <div className="mb-10">
                      <h2 className="text-3xl font-black text-navy-950 mb-4">Official Inquiry</h2>
                      <p className="text-slate-500 font-medium font-medium">
                         Complete our procurement form for a formal CIF/FOB quote within 24 business hours.
                      </p>
                   </div>
                   <ContactForm />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Corporate Location Section */}
      <section className="py-24 bg-navy-950 text-white overflow-hidden relative">
        <div className="container-padded relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                <Globe2 className="h-6 w-6" />
              </div>
              <h2 className="text-4xl font-black tracking-tight leading-tight">
                 Strategically Located in <span className="text-gold-500">Aichi&apos;s Industrial Heart</span>
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 text-gold-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-navy-300 mb-2">Registered HQ Address</h4>
                    <p className="text-lg font-bold text-white uppercase leading-relaxed">
                       Nakamuraku Meieki 5-31-10<br />
                       Links Meieki Building 201<br />
                       Nagoya-shi, Aichi, Japan
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <p className="text-navy-300 text-sm italic">
                    Our HQ is located 10 minutes from Nagoya Station, with direct access to the main Japanese infrastructure corridor.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full aspect-square md:aspect-video rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
              <iframe
                title="Kenki Trader HQ office location in Nagoya, Japan"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.5!2d136.881!3d35.170!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDEwJzEyLjAiTiAxMzbCsDUyJzUxLjYiRQ!5e0!3m2!1sen!2sjp!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Pre-Contact Resources */}
      <section className="py-24 bg-white text-center">
         <div className="container-padded">
            <h2 className="text-3xl font-black text-navy-950 mb-12">Helpful Infrastructure Resources</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
               <Link href="/how-to-buy" className="group p-8 rounded-[2rem] border border-slate-100 hover:border-gold-200 transition-all text-left">
                  <h4 className="text-lg font-black text-navy-950 mb-2 group-hover:text-gold-600 transition-colors">Buying Guide</h4>
                  <p className="text-sm text-slate-500 font-medium mb-4">Master our 5-step export journey from Japan to you.</p>
                  <span className="text-[10px] font-black uppercase tracking-widest text-navy-400">View Guide →</span>
               </Link>
               <Link href="/export-info" className="group p-8 rounded-[2rem] border border-slate-100 hover:border-gold-200 transition-all text-left">
                  <h4 className="text-lg font-black text-navy-950 mb-2 group-hover:text-gold-600 transition-colors">Export Info</h4>
                  <p className="text-sm text-slate-500 font-medium mb-4">Learn about FOB/CIF terms and shipping methods.</p>
                  <span className="text-[10px] font-black uppercase tracking-widest text-navy-400">View Logistics →</span>
               </Link>
               <Link href="/faq" className="group p-8 rounded-[2rem] border border-slate-100 hover:border-gold-200 transition-all text-left">
                  <h4 className="text-lg font-black text-navy-950 mb-2 group-hover:text-gold-600 transition-colors">Instant FAQ</h4>
                  <p className="text-sm text-slate-500 font-medium mb-4">Get immediate answers to common procurement queries.</p>
                  <span className="text-[10px] font-black uppercase tracking-widest text-navy-400">View FAQ →</span>
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}
