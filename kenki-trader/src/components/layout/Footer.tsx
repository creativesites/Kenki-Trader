import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Globe, Share2 } from "lucide-react";
import { NAV_LINKS, COMPANY, CATEGORIES } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

/**
 * Footer — Server Component.
 * Contains LocalBusiness JSON-LD structured data.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Kenki Trader, I'd like to inquire about your machinery."
  );

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description: COMPANY.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nakamuraku Meieki 5-31-10, Links Meieki Building 201",
      addressLocality: "Nagoya",
      addressRegion: "Aichi",
      addressCountry: "JP",
    },
    telephone: COMPANY.phone,
    email: COMPANY.email,
    url: "https://kenkitrader.com",
    sameAs: [COMPANY.social.facebook, COMPANY.social.instagram],
    openingHours: "Mo-Fr 09:00-18:00",
    priceRange: "$$",
  };

  return (
    <footer className="relative bg-navy-950 pt-24 pb-12 text-navy-200 overflow-hidden" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold-500/5 blur-[100px]" />
      
      {/* JSON-LD structured data for local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="container-padded relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-block mb-8 group"
              aria-label="Kenki Trader — Home"
            >
              <Image
                src="/images/logo.png"
                alt="Kenki Trader Logo"
                width={200}
                height={60}
                className="h-14 w-auto brightness-0 invert opacity-90 transition-opacity group-hover:opacity-100"
              />
            </Link>
            <p className="text-[15px] leading-relaxed mb-8 text-white max-w-sm">
              Connecting global construction leaders with Japan&apos;s most reliable, verified heavy machinery since 2014.
            </p>
            <div className="flex gap-4">
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-navy-400 transition-all hover:bg-gold-500 hover:text-navy-950"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-navy-400 transition-all hover:bg-gold-500 hover:text-navy-950"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-navy-400 transition-all hover:bg-gold-500 hover:text-navy-950"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">
              Corporate
            </h3>
            <ul className="space-y-4" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-bold text-navy-100 hover:text-gold-400 flex items-center gap-2 transition-colors group"
                  >
                    <div className="h-1 w-1 rounded-full bg-navy-700 transition-colors group-hover:bg-gold-500" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/export-info"
                  className="text-[14px] font-bold text-navy-100 hover:text-gold-400 flex items-center gap-2 transition-colors group"
                >
                  <div className="h-1 w-1 rounded-full bg-navy-700 transition-colors group-hover:bg-gold-500" />
                  Logistics & Export
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Top categories */}
          <div>
            <h3 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">
              Machinery
            </h3>
            <ul className="space-y-4" role="list">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/inventory?category=${cat.slug}`}
                    className="text-[14px] font-bold text-navy-100 hover:text-gold-400 flex items-center justify-between transition-colors group"
                  >
                    {cat.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-white/5">
                <Link
                  href="/inventory"
                  className="text-[14px] font-black text-gold-500 hover:text-white transition-colors"
                >
                  View All Stock
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Global HQ */}
          <div>
            <h3 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">
              Global HQ
            </h3>
            <address className="not-italic space-y-6">
              <div className="flex gap-4 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-gold-500 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-[14px] leading-relaxed text-navy-100">{COMPANY.address}</span>
              </div>
              <div className="flex gap-4 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-gold-500 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-navy-300 mb-1">Direct Line</span>
                  <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`} className="text-[15px] font-bold text-white hover:text-gold-400 transition-colors">
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950 shadow-gold-glow">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-navy-300 mb-1">Live WhatsApp Support</span>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[15px] font-bold text-gold-500 hover:text-white transition-colors">
                    Chat Now
                  </a>
                </div>
              </div>
            </address>
          </div>
        </div>

        {/* Global Network bar */}
        <div className="py-10 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-navy-600">Global Service Reach:</div>
          {["Africa", "Middle East", "Southeast Asia", "South Asia", "Pacific Islands"].map(region => (
            <span key={region} className="text-[11px] font-black uppercase tracking-widest text-navy-400">{region}</span>
          ))}
        </div>

        {/* Bottom utility bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-8 text-[12px] font-medium text-navy-100">
            <p>© {currentYear} {COMPANY.name}. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Export</Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-black uppercase tracking-widest text-navy-700">Developed by</span>
             <span className="text-sm font-black text-navy-500">Creative <span className="text-navy-700">Sites</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
