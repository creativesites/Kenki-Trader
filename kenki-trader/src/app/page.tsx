import { Suspense } from "react";
import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import { GlobalStatsSection } from "@/components/home/GlobalStatsSection";
import { BrandSearchSection } from "@/components/home/BrandSearchSection";
import { QuickFinderSection } from "@/components/home/QuickFinderSection";
import { CategoryGridSection } from "@/components/home/CategoryGridSection";
import { CategoryTabs } from "@/components/home/CategoryTabs";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { ActionFeed } from "@/components/home/ActionFeed";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ProductGridSkeleton } from "@/components/inventory/ProductCardSkeleton";
import { COMPANY } from "@/lib/constants";
import { getProducts } from "@/lib/database/products";

export const metadata: Metadata = {
  title: "Used Construction Machinery Exporter from Japan",
  description:
    "Kenki Trader supplies used excavators, wheel loaders, bulldozers, cranes, and generators from Japan with export support for global construction projects.",
  keywords: [
    "used excavators Japan",
    "construction machinery exporter Japan",
    "heavy equipment procurement",
    "Komatsu used machinery",
    "Hitachi excavator export",
    "bulldozer exporter Japan",
    "wheel loader sourcing Japan",
    "heavy equipment quote",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "https://kenkitrader.com",
    title: "Kenki Trader | Used Construction Machinery Export from Japan",
    description:
      "Browse verified heavy machinery inventory and request fast quotations for global infrastructure projects.",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: COMPANY.name,
  url: "https://kenkitrader.com",
  description: COMPANY.description,
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://kenkitrader.com/inventory?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: "https://kenkitrader.com",
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nakamuraku Meieki 5-31-10, Links Meieki Building 201",
    addressLocality: "Nagoya",
    addressRegion: "Aichi",
    addressCountry: "JP",
  },
  sameAs: [COMPANY.social.facebook, COMPANY.social.instagram],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Used and New Construction Machinery Export",
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
  },
  areaServed: ["Africa", "Middle East", "Southeast Asia", "South Asia"],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Construction companies, procurement managers, machinery dealers",
  },
};

/**
 * Homepage — Server Component (SSG).
 * Modular architecture inspired by SANY Global.
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <HeroSlider />
      <GlobalStatsSection />
      <QuickFinderSection />
      <CategoryGridSection />
      <Suspense fallback={<CatalogFallback />}>
        <CatalogSection />
      </Suspense>
      <BrandSearchSection />

      <SolutionsGrid />
      {/* <ActionFeed /> */}
      <CtaBanner />
    </>
  );
}

/** Featured Category Catalog Component */
async function CatalogSection() {
  // Fetch major categories in parallel
  const [excavators, loaders, dozers, generators] = await Promise.all([
    getProducts({ category: "excavators", limit: 8 }),
    getProducts({ category: "wheel-loaders", limit: 8 }),
    getProducts({ category: "bulldozers-graders", limit: 8 }),
    getProducts({ category: "generators", limit: 8 }),
  ]);

  const categoryGroups = [
    { id: "excavators", name: "Excavators", products: excavators.data?.products || [] },
    { id: "wheel-loaders", name: "Wheel Loaders", products: loaders.data?.products || [] },
    { id: "bulldozers-graders", name: "Bulldozers", products: dozers.data?.products || [] },
    { id: "generators", name: "Generators", products: generators.data?.products || [] },
  ].filter(group => group.products.length > 0 || ["excavators", "wheel-loaders"].includes(group.id));

  return <CategoryTabs categoryGroups={categoryGroups} />;
}

function CatalogFallback() {
  return (
    <section className="section-padding bg-white">
      <div className="container-padded">
        <div className="mb-10">
          <div className="mb-2 h-8 w-72 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-64 animate-pulse rounded bg-gray-200" />
        </div>
        <ProductGridSkeleton count={8} />
      </div>
    </section>
  );
}
