"use client";

import React, { useState, useMemo } from "react";
import { ProductCard } from "@/components/inventory/ProductCard";
import { ProductWithCategory } from "@/types/product";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { ArrowRight, Filter, Check, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { BRANDS } from "@/lib/constants";

interface CategoryGroup {
  id: string;
  name: string;
  products: ProductWithCategory[];
}

interface CategoryTabsProps {
  categoryGroups: CategoryGroup[];
}

const MAKER_ICONS: Record<string, string> = {
  "Caterpillar": "/icons/makers/cat.jpeg",
  "CAT": "/icons/makers/cat.jpeg",
  "Hitachi": "/icons/makers/hitachi.jpeg",
  "Komatsu": "/icons/makers/komaisu.jpeg",
  "Kobelco": "/icons/makers/kobelco.jpeg",
  "Kubota": "/icons/makers/kubota.jpeg",
  "Yanmar": "/icons/makers/yanmar.jpeg",
  "Tadano": "/icons/makers/tadano.jpeg",
  "TCM": "/icons/makers/tcm.jpeg",
  "Furukawa": "/icons/makers/furukawa.jpeg",
  "Isuzu": "/icons/makers/isuzu.jpeg",
  "Denyo": "/icons/makers/denyo.png",
  "Atlas Copco": "/icons/makers/atlas_copco.png",
  "Bomag": "/icons/makers/bomag.png",
  "Ingersoll Rand": "/icons/makers/ingersoll_rand.png",
  "John Deere": "/icons/makers/john_deere.png",
  "Mikasa": "/icons/makers/mikasa.png",
  "Morooka": "/icons/makers/morooka.png",
  "Sakai": "/icons/makers/sakai.png",
  "Shindaiwa": "/icons/makers/shindaiwa.png",
  "Toku": "/icons/makers/toku.png",
};

export function CategoryTabs({ categoryGroups }: CategoryTabsProps) {
  const [activeTab, setActiveTab] = useState(categoryGroups[0]?.id || "");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  if (categoryGroups.length === 0) return null;

  // Reset brand when tab changes to avoid empty states
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setSelectedBrand(null);
  };

  // Filter products by brand within the active tab
  const filteredProducts = useMemo(() => {
    const activeGroup = categoryGroups.find((g) => g.id === activeTab);
    if (!activeGroup) return [];
    
    if (!selectedBrand) return activeGroup.products;
    
    return activeGroup.products.filter(
      (p) => p.brand.toLowerCase() === selectedBrand.toLowerCase()
    );
  }, [activeTab, selectedBrand, categoryGroups]);

  // Find available brands for the current category to show in filter
  const availableBrands = useMemo(() => {
    const activeGroup = categoryGroups.find((g) => g.id === activeTab);
    if (!activeGroup) return [];
    
    const brands = new Set<string>();
    activeGroup.products.forEach(p => brands.add(p.brand));
    return Array.from(brands).sort();
  }, [activeTab, categoryGroups]);

  return (
    <section className="section-padding bg-white" aria-labelledby="catalog-heading">
      <div className="container-padded">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 id="catalog-heading" className="text-display-sm font-extrabold text-navy-950 md:text-display-md">
              Explore Our <span className="text-gradient-gold">Product Catalog</span>
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Browse high-quality machinery by category. We focus on low-hour, verified Japanese stock.
            </p>
          </div>
          <Link
            href="/inventory"
            className="group inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-gold-600"
          >
            Explore Complete Inventory
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <div className="mb-10 overflow-x-auto pb-2 scrollbar-hide border-b border-navy-100">
            <TabsList className="inline-flex h-auto w-auto min-w-full justify-start rounded-none bg-transparent p-0">
              {categoryGroups.map((group) => (
                <TabsTrigger
                  key={group.id}
                  value={group.id}
                  className={cn(
                    "relative rounded-none border-b-2 border-transparent bg-transparent px-8 py-4 text-sm font-bold text-navy-400 transition-all hover:text-navy-900 data-[state=active]:border-gold-500 data-[state=active]:bg-transparent data-[state=active]:text-navy-950"
                  )}
                >
                  {group.name}
                  <span className={cn(
                    "ml-2 rounded-full px-2 py-0.5 text-[10px] transition-colors",
                    activeTab === group.id ? "bg-gold-100 text-gold-700" : "bg-slate-100 text-navy-400"
                  )}>
                    {group.products.length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Maker Filter Bar with Icons */}
          <div className="mb-10">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-navy-400">
              <Filter className="h-3.5 w-3.5" />
              Filter by Manufacturer:
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setSelectedBrand(null)}
                className={cn(
                  "flex h-16 items-center justify-center rounded-xl border px-6 text-xs font-bold transition-all",
                  selectedBrand === null
                    ? "bg-navy-950 border-navy-950 text-white shadow-card"
                    : "bg-white border-navy-100 text-navy-500 hover:border-gold-400 hover:text-navy-950"
                )}
              >
                All Brands
              </button>
              {availableBrands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={cn(
                    "group relative flex h-16 w-28 items-center justify-center rounded-xl border p-2 transition-all",
                    selectedBrand === brand
                      ? "bg-white border-gold-500 shadow-gold-glow"
                      : "bg-white border-navy-50 grayscale hover:grayscale-0 hover:border-gold-400"
                  )}
                  title={brand}
                >
                  {(() => {
                    const iconPath = MAKER_ICONS[brand] || 
                                   MAKER_ICONS[brand.charAt(0).toUpperCase() + brand.slice(1).toLowerCase()] ||
                                   (brand.toLowerCase() === "cat" ? MAKER_ICONS["Caterpillar"] : null);
                                   
                    return iconPath ? (
                      <div className="relative h-10 w-full">
                        <Image
                          src={iconPath}
                          alt={brand}
                          fill
                          className="object-contain"
                          sizes="80px"
                        />
                      </div>
                    ) : (
                      <span className="text-[10px] font-black uppercase text-navy-400 text-center px-1 leading-tight">{brand}</span>
                    );
                  })()}
                  {selectedBrand === brand && (
                    <div className="absolute -top-1.5 -right-1.5 rounded-full bg-gold-500 p-0.5 text-navy-950 shadow-sm ring-2 ring-white">
                      <Check className="h-3 w-3 mt-[-1px]" />
                    </div>
                  )}
                </button>
              ))}
              <Link 
                href="/inventory"
                className="flex h-16 w-16 items-center justify-center rounded-xl border border-dashed border-navy-200 bg-slate-50 text-navy-400 hover:border-gold-400 hover:text-gold-500 hover:bg-white transition-all"
                title="View more brands"
              >
                <MoreHorizontal className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {categoryGroups.map((group) => (
            <TabsContent key={group.id} value={group.id} className="mt-0 ring-offset-white focus-visible:outline-none">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.slice(0, 8).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                  
                  {/* View More Card */}
                  <div className="group relative flex h-full min-h-[350px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-navy-100 bg-slate-50 p-8 text-center transition-all hover:border-gold-500/50 hover:bg-gold-500/5">
                    <h3 className="mb-2 text-lg font-bold text-navy-950">More in {group.name}</h3>
                    <p className="mb-6 text-sm text-navy-500">
                      Explore our complete stock of verified {group.name.toLowerCase()}.
                    </p>
                    <Link
                      href={`/inventory?category=${group.id}${selectedBrand ? `&brand=${selectedBrand}` : ""}`}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-white shadow-elegant-glow transition-all group-hover:bg-gold-500 group-hover:scale-110"
                    >
                      <ArrowRight className="h-6 w-6" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl bg-slate-50 p-12 text-center border border-navy-50">
                  <div className="mb-4 text-4xl">🚜</div>
                  <h3 className="mb-2 text-xl font-bold text-navy-950">No {selectedBrand} {group.name} in Stock</h3>
                  <p className="mb-6 text-navy-500">
                    We currently do not have any {selectedBrand} units matching this category in our public inventory.
                  </p>
                  <Link
                    href={`/contact?subject=Sourcing inquiry for ${selectedBrand} ${group.name}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-3 text-sm font-bold text-navy-950 shadow-gold-glow transition-all hover:scale-[1.02] hover:bg-gold-400"
                  >
                    Request {selectedBrand} Sourcing
                  </Link>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
