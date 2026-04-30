# Kenki Trader — Site Plan & Implementation Roadmap

## Business Context

**Client**: Kenki Trader  
**Location**: Nakamuraku Meieki 5-31-10, Links Meieki Building 201, Nagoya, Aichi, Japan  
**Industry**: Heavy construction machinery export  
**Experience**: 10+ years  
**Phone**: +81-72-392-4971 | **WhatsApp**: +81 80 3658 0510 | **Email**: csd@kenkitrader.com

### What They Do
Source and export new and used construction equipment worldwide. They handle procurement for clients doing major infrastructure projects (road, bridge, building construction). If the machine isn't in stock, they source it.

### Target Customers
- Construction companies in Southeast Asia, Middle East, Africa, South Asia
- Procurement managers for large infrastructure tenders
- International machinery dealers and resellers

### Conversion Goals (what the site must do)
1. Build trust (10+ years, Japan quality, verified stock)
2. Show inventory with clear filtering (find the right machine fast)
3. Drive inquiries (WhatsApp, contact form, quote requests)
4. Rank on Google for "used excavators Japan", "construction machinery export Japan"

---

## Site Structure

| Route | Type | Data Source | Purpose |
|-------|------|-------------|---------|
| `/` | SSG + Streaming | Supabase (featured products) | Brand, trust, conversion |
| `/inventory` | SSR | Supabase (filtered query) | Browsable stock, SEO |
| `/inventory/[slug]` | SSG + ISR | Supabase (product by slug) | Product detail, inquiry |
| `/how-to-buy` | SSG | Static content | Reduce friction, educate |
| `/why-choose-us` | SSG | Static content | Trust building |
| `/faq` | SSG | Static content | Objection handling |
| `/export-info` | SSG | Static content | Shipping clarity |
| `/about` | SSG | Static content | Company credibility |
| `/contact` | SSG + Server Action | Supabase (insert) | Lead capture |
| `/admin` | SSR + Auth | Supabase | Internal CMS |
| `/admin/inventory` | SSR + Auth | Supabase | CRUD products |
| `/admin/inquiries` | SSR + Auth | Supabase | View leads |

### Rendering Strategy Explanation
- **SSG** (Static Site Generation): Built once at deploy time. Served from CDN edge — fastest possible TTFB.
- **SSR** (Server-Side Rendering): Rebuilt on every request. Used for `/inventory` so filters arrive via URL and search engines see filtered results.
- **ISR** (Incremental Static Regeneration): SSG but refreshed every hour in the background (`export const revalidate = 3600`). Used for product detail pages.
- **Streaming SSR**: Homepage uses `<Suspense>` so the static shell loads instantly and data sections stream in. Featured products don't block the hero.

---

## Product Categories (16)

| Slug | Display Name | Lucide Icon |
|------|-------------|-------------|
| excavators | Excavators | Shovel |
| wheel-loaders | Wheel Loaders | Truck |
| bulldozers-graders | Bulldozers & Graders | Construction |
| trucks | Trucks | Truck |
| attachments-parts | Attachments & Parts | Wrench |
| generators | Generators | Zap |
| forklifts | Forklifts | Package |
| road-machinery | Road Machinery | Route |
| cranes | Cranes | ArrowUp |
| concrete-equipment | Concrete Equipment | Layers |
| crawler-dumps | Crawler Dumps | Navigation |
| special-purpose-vehicles | Special Purpose Vehicles | Car |
| drill-rigs | Drill Rigs | Drill |
| crushers | Crushers | Hammer |
| asphalt-plants | Asphalt Plants | Factory |
| compressors | Compressors | Wind |

---

## Brands Supported
Caterpillar, Hitachi, Komatsu, Kobelco, Yanmar, Kubota, Tadano, TCM, Furukawa, Isuzu, Linde, Denyo, Metso, Volvo, Liebherr, Doosan

---

## Inventory Data (scraped from kenkitrader.com)

### Sample Products (to seed the database)
| Stock # | Name | Year | Hours | Price | Category |
|---------|------|------|-------|-------|----------|
| 332 | KOMATSU PC75UU-2 | 2012 | 2645 | ASK | Excavators |
| 331 | HITACHI EX120-3 | 1999 | 7330 | ASK | Excavators |
| 329 | Linde C4531 | 2009 | 6 | ASK | Forklifts |
| 325 | HITACHI EX22 | 1998 | 2042 | ASK | Excavators |
| 324 | KOMATSU FG35AT | 2005 | 0 | ASK | Forklifts |
| 323 | KOMATSU PC120-5 | 1998 | 8615 | ASK | Excavators |
| 322 | KOMATSU D35P-21 | 2006 | 0 | ASK | Bulldozers & Graders |
| 321 | CATERPILLAR 312 | 2004 | 3129 | $33,458 | Excavators |
| 95 | DENYO DCA-60US | 2022 | 20 | $38,000 | Generators |
| 93 | DENYO 13LS | 2021 | 22 | $14,200 | Generators |
| 86 | METSO LT200HPS | 2013 | — | ASK | Crushers |
| 85 | METSO LT106 | 2013 | — | ASK | Crushers |

Total known inventory: 21+ units across 3 pages on the current site.

---

## Implementation Phases

### Phase 1 — Foundation + Design System ✅
**Interview topic: Tailwind CSS + Design Systems**

What was built:
- Next.js 14 App Router bootstrapped
- Full `tailwind.config.ts` with navy/amber brand colors, custom type scale, animations, shadows
- `globals.css` with CSS custom properties bridging Tailwind → shadcn/ui HSL variable system
- `cn()` utility with `tailwind-merge` for safe class composition
- All 25 shadcn/ui components installed
- Supabase browser + server clients (using `@supabase/ssr` for cookie-based sessions)
- Custom hooks: `useDebounce`, `useScrollPosition`, `useIntersectionObserver`, `useMediaQuery`

**Key interview talking point**: The CSS custom properties bridge between Tailwind tokens and shadcn/ui's HSL variable system — why `hsl(var(--primary))` is needed instead of a direct hex value.

---

### Phase 2 — Database + Type System ✅
**Interview topic: TypeScript + React Engineering**

What was built:
- TypeScript types in `src/types/database.ts` (to be replaced with `supabase gen types`)
- Derived types in `src/types/product.ts`: `ProductWithCategory`, `FilterState`, `SortOption`
- Database query functions: `getProducts()`, `getProductBySlug()`, `getFeaturedProducts()`, `getAllProductSlugs()`
- Middleware for session refresh + `/admin` route protection

**Key interview talking point**: Why `@supabase/ssr` over the plain browser client — cookie-based sessions are readable server-side, localStorage is not. Why query functions return `{ data, error }` tuples.

**TODO**: Run SQL schema in Supabase, then regenerate types:
```bash
npx supabase gen types typescript --project-id uhohpnnogcycwhzwwfxi > src/types/database.ts
```

---

### Phase 3 — Layout + Navigation ✅
**Interview topic: Tailwind Responsive UI + Accessibility**

What was built:
- `Header.tsx` (Server Component) + `ScrollAwareHeader.tsx` (Client Component — scroll behavior only)
- `MobileMenu.tsx` using shadcn Sheet (Radix Dialog under the hood — handles focus trap, Escape, aria-modal)
- `Footer.tsx` with LocalBusiness JSON-LD structured data for local SEO
- Skip link in root layout (`sr-only focus:not-sr-only`)

**Key interview talking point**: "Pushing client boundaries down" — the Header is mostly a Server Component. Only the scroll-behavior wrapper is a Client Component. This means zero JavaScript is shipped for the static nav links.

---

### Phase 4 — Homepage ✅
**Interview topic: Pixel-Perfect UI + Performance + Accessibility**

What was built:
- `HeroSection.tsx` — full viewport, navy gradient bg, amber word highlight, CSS dot texture, GPU-composited glow
- `CategoryGrid.tsx` — 4→3→2 col responsive, hover: scale + amber border (pure CSS transitions)
- `FeaturedInventory.tsx` — async Server Component, Suspense boundary with skeleton fallback (Streaming SSR)
- `WhyUsSnapshot.tsx` — stats in `<dl>` semantic markup
- `BrandsStrip.tsx` — infinite scroll marquee with **zero JavaScript** (pure CSS `@keyframes`)
- `CtaBanner.tsx` — full-width gradient with dual CTAs
- `ProductCard.tsx` + `ProductCardSkeleton.tsx`

**Key interview talking point**: The brands marquee — CSS-only infinite scroll. Duplicate the list, animate `translateX(-50%)`. When animation is halfway, you're looking at the duplicate which looks identical to the start. Seamless loop.

---

### Phase 5 — Inventory Listing + Filtering System 🚧
**Interview topic: React Engineering + Performance + Tailwind**

Files to build:
- `src/app/inventory/page.tsx` — SSR, reads searchParams, calls `getProducts(filters)` server-side
- `src/app/inventory/loading.tsx` — skeleton shown during navigation
- `src/components/inventory/FilterSidebar.tsx` — desktop persistent filter panel
- `src/components/inventory/FilterSheet.tsx` — mobile bottom drawer (shadcn Sheet)
- `src/components/inventory/SearchBar.tsx` — debounced, URL-synced
- `src/components/inventory/SortSelect.tsx` — URL-synced sort option
- `src/components/inventory/ActiveFilters.tsx` — removable pill badges
- `src/components/inventory/ProductGrid.tsx` — responsive grid wrapper
- `src/hooks/useFilters.ts` — `nuqs` URL-synced filter state

**Key interview talking points**:
- URL = source of truth (shareable links, SSR visibility, survives page refresh)
- `useTransition` marks filter updates as non-urgent (keeps UI responsive)
- Server-side filtering = bots crawl `/inventory?category=excavators` and see real results

---

### Phase 6 — Product Detail + Inquiry Flow ⬜
**Interview topic: React Patterns + TypeScript + Accessibility**

Files to build:
- `src/app/inventory/[slug]/page.tsx` — `generateStaticParams`, `generateMetadata`, Product JSON-LD
- `src/components/inventory/ProductImageGallery.tsx` — thumbnail strip + lightbox
- `src/components/inventory/ProductSpecTable.tsx` — `<dl>` semantic markup
- `src/components/inventory/InquiryForm.tsx` — react-hook-form + zod + Server Action
- `src/components/inventory/RelatedProducts.tsx` — same-category suggestions
- `src/app/api/og/route.tsx` — dynamic OG images with `next/og`
- `src/actions/submitInquiry.ts` — Server Action

---

### Phase 7 — Static Pages + SEO + Performance ⬜
**Interview topic: Frontend Performance Optimization**

Files to build:
- `/how-to-buy`, `/why-choose-us`, `/faq`, `/export-info`, `/about`, `/contact` pages
- `src/app/sitemap.ts` — dynamic XML sitemap from DB
- Performance audit: Lighthouse ≥ 90 on all metrics
- Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1

---

### Phase 8 — Admin Dashboard + Auth ⬜
**Interview topic: Full-Stack React Patterns**

Files to build:
- Auth middleware + login page (Supabase Auth)
- Dashboard with stats cards
- Inventory CRUD (sortable table, ProductForm, ImageUpload to Supabase Storage)
- Inquiries management

---

## SEO Strategy

### Target Keywords
- "used excavators Japan export"
- "construction machinery Japan"
- "Komatsu used equipment"
- "Caterpillar excavator Japan"
- "heavy equipment exporter Nagoya"

### Technical SEO Implementation
- `generateMetadata()` on every page (unique title, description, OG image)
- Product pages: Product JSON-LD schema (price, brand, condition, availability)
- Homepage: LocalBusiness JSON-LD in Footer
- FAQ page: FAQPage JSON-LD schema
- `src/app/sitemap.ts`: auto-generated XML sitemap including all product slugs
- `public/robots.txt` pointing to sitemap
- Canonical URLs in all metadata
- Open Graph images: dynamic per-product via `next/og`
- All images: WebP via `next/image`, explicit dimensions (zero CLS)

---

## Conversion Optimization

### Primary CTAs (in order of priority)
1. WhatsApp floating button (every page, bottom-right)
2. "Get a Quote" in header
3. "Inquire" on every product card
4. Product detail inquiry form (above the fold)
5. CtaBanner at bottom of homepage

### Trust Signals
- "10+ Years Experience" stat with icon
- "50+ Countries" export stat
- "Verified Stock" badge
- LocalBusiness structured data (Google Knowledge Panel)
- Brand logos strip (Caterpillar, Komatsu, Hitachi)
- "Price on Request" (creates conversation, not a barrier)

### Mobile Optimization
- WhatsApp CTA in mobile menu
- Mobile-first filter drawer (Sheet)
- All tap targets ≥ 44px
- Single-column product grid on mobile
