import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShieldCheck, Target, Eye, Building2, Landmark, Globe2, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Kenki Trader — Japan's Construction Machinery Authorities",
  description:
    "With over 10 years of experience, Kenki Trader is a premier heavy machinery exporter based in Aichi, Japan. We specialize in supply for global infrastructure and road construction projects.",
  alternates: { canonical: "/about" },
};

const whatsappUrl = buildWhatsAppUrl("Hello Kenki Trader! I'm interested in global machinery sourcing.");

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/global.avif"
            alt="Kenki Trader Global Operations"
            fill
            priority
            className="object-cover object-center opacity-60 brightness-75"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" /> */}
        </div>
        
        <div className="container-padded relative z-10">
          <div className="max-w-4xl">
            <span className="mb-6 inline-block text-xs font-black uppercase tracking-[0.5em] text-gold-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
               Establishment 2014
            </span>
            <h1 className="mb-8 text-display-md font-extrabold text-white md:text-display-lg lg:text-display-xl tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Japan&apos;s Strategic Partner for <span className="text-gradient-gold block mt-2">Heavy Infrastructure</span>
            </h1>
            <p className="text-lg text-navy-100 md:text-xl leading-relaxed max-w-2xl opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000 font-medium">
              Kenki Trader is an industrial-scale machinery trader based in Aichi, Japan, specializing in high-tech equipment for global road and bridge construction projects.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container-padded">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Mission Card */}
            <div className="group relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-10 md:p-16 shadow-sm transition-all hover:border-gold-200">
              <div className="mb-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-gold-500 text-navy-950 shadow-gold-500/20">
                <Target className="h-10 w-10" />
              </div>
              <h2 className="mb-6 text-3xl font-black tracking-tight text-navy-950">Our Mission</h2>
              <p className="text-xl leading-relaxed text-slate-600 font-medium italic">
                &ldquo;To continuously provide the best customer services and meet our clientele&apos;s construction machinery and vehicle demands worldwide.&rdquo;
              </p>
            </div>

            {/* Vision Card */}
            <div className="group relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-navy-950 p-10 md:p-16 shadow-xl">
              <div className="mb-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-gold-500">
                <Eye className="h-10 w-10" />
              </div>
              <h2 className="mb-6 text-3xl font-black tracking-tight text-white">Our Vision</h2>
              <p className="text-xl leading-relaxed text-navy-200 font-medium italic">
                &ldquo;To contribute to the growth of developing countries by providing new and used vehicles for mobility and construction machinery that can be used to improve humanitarian lives through various construction projects.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Narrative */}
      <section className="py-24 bg-slate-50/50">
        <div className="container-padded">
          <div className="mx-auto max-w-4xl">
            <div className="mb-16 text-center">
              <h2 className="text-display-sm font-black text-navy-950 tracking-tight mb-6">Who We Are</h2>
              <div className="h-1.5 w-24 bg-gold-500 mx-auto rounded-full" />
            </div>
            
            <div className="space-y-8 text-lg leading-relaxed text-slate-600 font-medium">
              <p>
                Kenki Trader is a construction machinery and vehicle trader based in Aichi, Japan. We have over 10 years of experience with new and used construction machinery and vehicle export worldwide, and we strive every day to find the best machines for our clients.
              </p>
              <p>
                We have helped several clients source construction machinery for major tenders and construction projects, including road and bridge construction projects requiring high-tech machinery. With our experience, you can tell us what kind of construction work you do, and we will do our best to offer the most suitable machine for your construction work.
              </p>
              <p>
                We supply everything from standard to specialized equipment: excavators, attachments, wheel loaders, bulldozers, dump trucks, concrete pumps, asphalt finishers, asphalt rollers, cranes, asphalt plants, and small road construction equipment. We also provide our clients with **OEM Japanese parts** for their construction machinery and other related equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate & Bank Data Section */}
      <section className="py-24">
        <div className="container-padded">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Company Info */}
            <div className="rounded-[2.5rem] border border-slate-100 bg-white shadow-sm overflow-hidden">
              <div className="bg-navy-950 p-8 flex items-center gap-4">
                 <Building2 className="h-6 w-6 text-gold-500" />
                 <h3 className="text-xl font-bold text-white uppercase tracking-wider">Company Information</h3>
              </div>
              <div className="p-8 md:p-12">
                <dl className="grid grid-cols-1 gap-y-6 sm:grid-cols-2">
                  <div className="sm:col-span-2 pb-6 border-b border-slate-50">
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-2">Company Name</dt>
                    <dd className="text-xl font-black text-navy-950">Kenki Trader</dd>
                  </div>
                  <div className="pt-6">
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-2">Primary Address</dt>
                    <dd className="text-sm font-bold text-slate-600 leading-relaxed">
                      Nakamuraku Meieki 5-31-10<br />
                      Links Meieki Building 201<br />
                      Nagoya-shi, Aichi<br />
                      Japan
                    </dd>
                  </div>
                  <div className="pt-6">
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-2">Direct Contact</dt>
                    <dd className="space-y-2">
                      <a href="tel:+818036580510" className="block text-sm font-bold text-gold-600 hover:text-navy-950 transition-colors">
                        +81 80 3658 0510
                      </a>
                      <p className="text-sm font-bold text-slate-500">kenkitrader.com</p>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Bank Info */}
            <div className="rounded-[2.5rem] border border-slate-100 bg-slate-50/50 shadow-sm overflow-hidden">
              <div className="bg-gold-500 p-8 flex items-center gap-4">
                 <Landmark className="h-6 w-6 text-navy-950" />
                 <h3 className="text-xl font-bold text-navy-950 uppercase tracking-wider">Bank Information</h3>
              </div>
              <div className="p-8 md:p-12">
                <dl className="grid grid-cols-1 gap-y-6 sm:grid-cols-2">
                  <div className="sm:col-span-2 pb-6 border-b border-slate-200">
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-2">Bank Name</dt>
                    <dd className="text-xl font-black text-navy-950 uppercase">Sumitomo Mitsui Banking Corporation</dd>
                  </div>
                  <div className="pt-6 border-b border-slate-200 pb-6 sm:pb-0 sm:border-b-0">
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-2">Account Name</dt>
                    <dd className="text-sm font-black text-navy-950 uppercase">Kenki Trader</dd>
                  </div>
                  <div className="pt-6">
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-2">SWIFT Code</dt>
                    <dd className="text-sm font-black text-navy-950 tracking-widest uppercase">SMBCJPJT</dd>
                  </div>
                  <div className="pt-6 border-t border-slate-200 sm:col-span-2">
                     <p className="text-[11px] text-slate-400 font-medium italic">
                       Transfer information for telegraphic transfers (T/T). Head Office: 1-1-2 Marunouchi, Chiyoda-ku, Tokyo, Japan.
                     </p>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Outreach Map Section */}
      <section className="py-24 bg-navy-950 text-white">
        <div className="container-padded">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                <Globe2 className="h-6 w-6" />
              </div>
              <h2 className="text-4xl font-black tracking-tight leading-tight">
                Operating from the Heart of <span className="text-gold-500">Japan&apos;s Industrial Corridor</span>
              </h2>
              <p className="text-lg text-navy-200 leading-relaxed">
                Our Aichi headquarters puts us at the epicenter of Japan&apos;s heavy machinery market, giving us direct access to dealer networks, auction houses, and port logistics in Nagoya and Yokohama.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link 
                  href="/contact"
                  className="rounded-full bg-white px-8 py-4 text-xs font-black uppercase tracking-widest text-navy-950 hover:bg-gold-500 transition-all"
                >
                  Contact HQ Office
                </Link>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-8 py-4 text-xs font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Live Support
                </a>
              </div>
            </div>
            <div className="flex-1 w-full aspect-video rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
              <iframe
                title="Kenki Trader office location in Nagoya, Japan"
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

      {/* Sourcing Call to Action */}
      <section className="py-24 bg-white text-center">
         <div className="container-padded">
           <div className="max-w-3xl mx-auto space-y-10">
             <ShieldCheck className="h-16 w-16 text-gold-500 mx-auto" />
             <h2 className="text-4xl font-extrabold text-navy-950 tracking-tight">Need Specialized Machinery?</h2>
             <p className="text-xl text-slate-500 font-medium">
               If we do not have it on our stock list, please let us know so we can outsource it for you through our strategic network.
             </p>
             <Link 
               href="/inventory"
               className="group inline-flex items-center gap-3 rounded-full bg-navy-950 px-12 py-6 text-sm font-black uppercase tracking-widest text-white shadow-xl transition-all hover:bg-gold-500 hover:text-navy-950 hover:scale-[1.05]"
             >
               Explore Stock List
               <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
             </Link>
           </div>
         </div>
      </section>
    </div>
  );
}


