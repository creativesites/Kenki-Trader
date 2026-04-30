"use client";

import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Flame, Calendar, Clock, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import { ProductWithCategory } from "@/types/product";
import { formatPrice, formatHours, buildWhatsAppUrl, cn } from "@/lib/utils";

// Mapping categories to the specific images in public/icons/category-icons
const CATEGORY_IMAGES: Record<string, string> = {
  "excavators": "/icons/category-icons/excavators.jpeg",
  "wheel-loaders": "/icons/category-icons/wheels_loaders.jpeg",
  "bulldozers-graders": "/icons/category-icons/bulldozers_graders.jpeg",
  "trucks": "/icons/category-icons/trucks.jpeg",
  "attachments-parts": "/icons/category-icons/attachments.jpeg",
  "generators": "/icons/category-icons/generator.jpeg",
  "forklifts": "/icons/category-icons/fork-lift.jpeg",
  "road-machinery": "/icons/category-icons/road_machinery_1.jpeg",
  "cranes": "/icons/category-icons/cranes.jpeg",
  "concrete-equipment": "/icons/category-icons/concrete_trucks_equipment_1.jpeg",
  "crawler-dumps": "/icons/category-icons/crawler_dumps.jpeg",
  "special-purpose-vehicles": "/icons/category-icons/Special_purpose vehiclese.jfif.jpeg",
  "drill-rigs": "/icons/category-icons/drill_rigs_01.jpeg",
  "crushers": "/icons/category-icons/crushers.jpeg",
  "asphalt-plants": "/icons/category-icons/asphalt_plant.jpeg",
  "compressors": "/icons/category-icons/compressors.jpeg",
};

export function CategoryGridSection() {
  const [featuredProducts, setFeaturedProducts] = useState<ProductWithCategory[]>([]);
  const supabase = createClient();
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true },
    [Autoplay({ delay: 6000, stopOnInteraction: false })]
  );

  useEffect(() => {
    async function fetchFeatured() {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          categories (
            id,
            name,
            slug
          )
        `)
        .eq("status", "available")
        .eq("is_featured", true)
        .limit(6);
      
      if (!error && data) {
        setFeaturedProducts(data as any);
      }
    }
    fetchFeatured();
  }, [supabase]);

  return (
    <section className="py-12 lg:py-24 bg-slate-50/50" aria-labelledby="category-grid-heading">
      <div className="container-padded">
        {/* Hot Deals Slider */}
        {featuredProducts.length > 0 && (
          <div className="mb-24">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-extrabold text-navy-950 md:text-3xl">
                  <Flame className="h-8 w-8 text-orange-500 fill-orange-500 animate-pulse" />
                  Featured <span className="text-gradient-gold">Hot Deals</span>
                </h3>
                <p className="mt-1 text-sm text-navy-500 font-medium">Japanese inspection verified units with limited-time pricing.</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-950 shadow-sm transition-all hover:bg-gold-500 hover:border-gold-500"
                  aria-label="Previous featured machine"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-950 shadow-sm transition-all hover:bg-gold-500 hover:border-gold-500"
                  aria-label="Next featured machine"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="overflow-hidden p-1" ref={emblaRef}>
              <div className="flex">
                {featuredProducts.map((product) => {
                  const price = formatPrice(product.price, product.currency);
                  const hours = formatHours(product.operating_hours);
                  const quoteUrl = buildWhatsAppUrl(
                    `Hello Kenki Trader. I'm interested in the Featured Deal: ${product.name} (Stock #${product.stock_number})`
                  );
                  
                  return (
                    <div key={product.id} className="flex-[0_0_100%] min-w-0 pr-6">
                      <div className="flex flex-col lg:flex-row overflow-hidden rounded-[2.5rem] border border-navy-100 bg-white shadow-2xl transition-all hover:border-gold-400/50">
                        {/* Left: Image Container */}
                        <div className="relative aspect-video lg:aspect-auto lg:w-[45%] overflow-hidden group/img min-h-[300px]">
                          <Image
                            src={product.primary_image_url || "/images/machinery-placeholder.jpg"}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover/img:scale-110"
                          />
                          <div className="absolute top-8 left-8 z-10">
                            <span className="flex items-center gap-1.5 rounded-full bg-orange-600 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-gold-glow">
                              <Flame className="h-3.5 w-3.5 fill-white" />
                              Hot Deal
                            </span>
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent text-white" />
                          <div className="absolute bottom-8 left-8 text-white z-10">
                            <span className="text-xs font-bold uppercase tracking-widest bg-navy-950/60 backdrop-blur-sm px-3 py-1 rounded">Stock #{product.stock_number}</span>
                          </div>
                        </div>

                        {/* Right: Details Container */}
                        <div className="flex flex-col justify-center p-8 lg:p-14 lg:w-[55%]">
                          <div className="mb-6">
                            <div className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600 mb-2">{product.brand}</div>
                            <h4 className="text-2xl font-display font-extrabold text-navy-950 md:text-3xl lg:text-4xl leading-tight">
                              {product.name}
                            </h4>
                          </div>

                          <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:gap-6">
                            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 border border-navy-50/50">
                              <Calendar className="h-5 w-5 text-navy-400" />
                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-navy-300">Model Year</div>
                                <div className="text-sm font-bold text-navy-950">{product.year || "N/A"}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 border border-navy-50/50">
                              <Clock className="h-5 w-5 text-navy-400" />
                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-navy-300">Total Hours</div>
                                <div className="text-sm font-bold text-navy-950">{hours}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 border border-navy-50/50">
                              <MessageCircle className="h-5 w-5 text-navy-400" />
                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-navy-300">Rating</div>
                                <div className="text-sm font-bold text-navy-950 capitalize">{product.condition.replace("_", " ")}</div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-auto flex flex-col items-center justify-between gap-8 border-t border-navy-50 pt-10 lg:flex-row">
                            <div>
                              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy-400 mb-1">Direct Export Price</div>
                              <div className="text-3xl font-extrabold text-navy-950 lg:text-4xl tracking-tighter">
                                {product.price_on_request ? "Price on Request" : price}
                              </div>
                            </div>
                            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:gap-4">
                              <Link
                                href={`/inventory/${product.slug}`}
                                className="flex items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-8 py-4 text-sm font-bold text-navy-950 shadow-sm transition-all hover:bg-navy-50 hover:border-navy-300 active:scale-[0.98]"
                              >
                                View Specs
                                <ArrowRight className="h-4 w-4" />
                              </Link>
                              <a
                                href={quoteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 rounded-xl bg-navy-950 px-10 py-4 text-sm font-bold text-white shadow-card transition-all hover:bg-gold-500 hover:text-navy-950 active:scale-[0.98]"
                              >
                                Request Quote
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Category Grid */}
        <div className="mb-12 text-center">
          <h2 id="category-grid-heading" className="text-display-sm font-display font-extrabold text-navy-950 md:text-display-md">
            Find by <span className="text-gradient-gold">Body Type</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
            Rapidly filter Japan&apos;s largest used machinery inventory by specific equipment class.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/inventory?category=${category.slug}`}
              className="group flex flex-col items-center justify-center rounded-xl border border-navy-100 bg-white p-4 transition-all hover:border-gold-400 hover:shadow-elegant-glow hover:-translate-y-1"
            >
              <div className="relative mb-3 h-16 w-16 overflow-hidden rounded-lg bg-slate-100 flex items-center justify-center p-2">
                <Image
                  src={CATEGORY_IMAGES[category.slug] || "/images/machinery-placeholder.jpg"}
                  alt={`${category.name} icon`}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="text-center text-[11px] font-bold uppercase tracking-wider text-navy-900 group-hover:text-gold-600 leading-tight">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
