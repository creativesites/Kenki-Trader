"use client";

import { ArrowRight, Globe, HardHat, Search } from "lucide-react";
import Link from "next/link";

const SOLUTIONS = [
  {
    id: "export",
    title: "Global Export Logistics",
    description: "End-to-end shipping solutions from Japan to major ports worldwide. We handle the paperwork, inspections, and sea freight.",
    icon: Globe,
    image: "/images/DSC00373.jpg.webp",
    link: "/export-info",
  },
  {
    id: "procurement",
    title: "Project Procurement",
    description: "Strategic sourcing for contractors and government tenders. Bulk pricing and technical compliance support available.",
    icon: HardHat,
    image: "/images/excavator-2-1024x1024.jpg",
    link: "/about",
  },
  {
    id: "sourcing",
    title: "Custom Sourcing",
    description: "Can't find it in stock? We tap into Japan's largest machinery networks to find the exact brand and year match for you.",
    icon: Search,
    image: "/images/df4368faf6a8255d6f9aefe6b21e6531.jpg.webp",
    link: "/contact",
  },
];

export function SolutionsGrid() {
  return (
    <section className="section-padding bg-navy-950 text-white" aria-labelledby="solutions-heading">
      <div className="container-padded">
        <div className="mb-12 text-center">
          <h2 id="solutions-heading" className="text-display-sm font-extrabold md:text-display-md">
            Integrated <span className="text-gradient-gold">Services & Solutions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-200">
            Beyond just exporting machinery, we provide the technical and logistics layers 
            required for successful international project delivery.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {SOLUTIONS.map((solution) => {
            const Icon = solution.icon;
            return (
              <Link
                key={solution.id}
                href={solution.link}
                className="group relative h-[480px] overflow-hidden rounded-3xl border border-white/5 bg-navy-900/40 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/30 hover:shadow-gold-glow"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                  style={{ backgroundImage: `url(${solution.image})` }}
                />
                
                {/* Layered Overlays for Depth */}
                <div className="absolute inset-0 bg-gradient-to-b from-navy-950/20 via-navy-950/60 to-navy-950" />
                <div className="absolute inset-0 bg-navy-950/40 group-hover:bg-navy-950/10 transition-colors duration-500" />
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 h-32 w-32 bg-gold-500/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-10">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-gold-400 backdrop-blur-xl border border-white/10 transition-all duration-500 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:border-gold-400 group-hover:shadow-gold-glow">
                    <Icon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-white group-hover:text-gold-400 transition-colors">
                    {solution.title}
                  </h3>
                  <p className="mb-8 text-sm leading-relaxed text-navy-200 opacity-80 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    {solution.description}
                  </p>
                  
                  <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-gold-500 group-hover:text-white transition-colors">
                    Explore Solution
                    <div className="h-[2px] w-8 bg-gold-500 transition-all group-hover:w-12 group-hover:bg-white" />
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
                
                {/* Accent Bottom Bar */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gold-500 transition-all duration-500 group-hover:w-full" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
