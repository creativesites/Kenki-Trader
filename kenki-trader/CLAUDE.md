# Kenki Trader — Claude Code Project Guide

## Project Overview
Rebuild of kenkitrader.com — a Japanese heavy machinery export company (Nagoya, Japan).
Built as a practical learning project to prepare for a **Senior Frontend Engineer (Tailwind)** interview at micro1.ai.

Stack: **Next.js 14 App Router · TypeScript · Tailwind CSS v3 · shadcn/ui · Supabase**

---

## Quick Start

```bash
cd kenki-trader
npm run dev        # dev server (usually port 3001 if 3000 is taken)
npm run build      # production build
npx tsc --noEmit   # type-check only (fast)
```

All work happens inside `kenki-trader/`. The outer `Kenki Trader/` folder is just the git repo root.

---

## Environment Variables

Already in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://uhohpnnogcycwhzwwfxi.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_1IxCYAKg5KrzN2ijUU3iEg_SzEs7O5S
```

After applying the DB schema, regenerate types:
```bash
npx supabase gen types typescript --project-id uhohpnnogcycwhzwwfxi > src/types/database.ts
```

---

## Directory Structure

```
kenki-trader/
├── docs/                    # Architecture, DB schema, design system, interview guide
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── layout.tsx       # Root layout — Header, Footer, skip link, fonts
│   │   ├── page.tsx         # Homepage (SSG + Streaming SSR via Suspense)
│   │   ├── inventory/
│   │   │   ├── page.tsx     # Inventory listing (SSR, URL-synced filters)
│   │   │   └── [slug]/      # Product detail (SSG + ISR)
│   │   ├── admin/           # Auth-protected admin dashboard
│   │   └── api/             # Route handlers (OG images, revalidation webhook)
│   ├── components/
│   │   ├── ui/              # shadcn/ui generated — DO NOT edit directly
│   │   ├── layout/          # Header, Footer, ScrollAwareHeader, MobileMenu
│   │   ├── home/            # HeroSection, CategoryGrid, FeaturedInventory, etc.
│   │   ├── inventory/       # ProductCard, FilterSidebar, SearchBar, etc.
│   │   ├── common/          # WhatsAppButton, SectionHeader, AnimatedCounter
│   │   └── admin/           # Admin-only components
│   ├── hooks/               # useDebounce, useScrollPosition, useIntersectionObserver
│   ├── lib/
│   │   ├── supabase/        # server.ts (SSR client), client.ts (browser client)
│   │   ├── database/        # products.ts, categories.ts — all DB queries
│   │   ├── constants.ts     # Categories, brands, company info, nav links
│   │   └── utils.ts         # cn(), formatPrice(), slugify(), buildWhatsAppUrl()
│   ├── types/
│   │   ├── database.ts      # Supabase-generated types (or manual approximation)
│   │   └── product.ts       # Derived types: ProductWithCategory, FilterState, etc.
│   └── actions/             # Server Actions (submitInquiry, createProduct, etc.)
├── middleware.ts             # Supabase session refresh + /admin route protection
├── tailwind.config.ts        # Full design system — edit this to change brand tokens
├── components.json           # shadcn/ui config
└── next.config.mjs           # Image domains, compression, security headers
```

---

## Core Patterns

### Server vs Client Components
Default to Server Components. Add `"use client"` only when the component:
- Uses `useState`, `useEffect`, or other hooks
- Handles user events (onClick, onChange, onSubmit)
- Uses browser APIs (window, localStorage, IntersectionObserver)
- Consumes React context

**Pattern**: Split components at the boundary.
```
Header.tsx (Server) → renders nav links
  └── ScrollAwareHeader.tsx (Client) → handles scroll position
  └── MobileMenu.tsx (Client) → handles open/close state
```

### cn() for conditional classes
Always use `cn()` from `@/lib/utils` for conditional or merged Tailwind classes:
```tsx
import { cn } from "@/lib/utils";
className={cn("base-class", condition && "conditional-class", props.className)}
```
Never string-concatenate Tailwind classes — `tailwind-merge` handles conflicts.

### Supabase clients
- **Server Components / Server Actions / Route Handlers**: `import { createClient } from "@/lib/supabase/server"`
- **Client Components**: `import { createClient } from "@/lib/supabase/client"`

Never use the server client in a Client Component or vice versa.

### URL as filter state
Inventory filters live in the URL (`?category=excavators&brand=komatsu`), not in React state.
Use `nuqs` for type-safe URL search params:
```tsx
import { useQueryState } from "nuqs";
const [category, setCategory] = useQueryState("category");
```

### Server Actions
All form submissions use Server Actions (not API routes + fetch):
```tsx
// src/actions/submitInquiry.ts
"use server";
// 1. Validate with zod
// 2. Insert to Supabase
// 3. revalidatePath or revalidateTag
// 4. return { success: true } | { error: string }
```

---

## Tailwind Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `navy-950` | `#0A1628` | Hero backgrounds, header, footer |
| `amber-500` | `#F59E0B` | Primary accent, CTAs, highlights |
| `font-sans` | Inter | All body text |
| `display-2xl` | 4.5rem/700 | Hero headings |
| `display-md` | 2.25rem/700 | Section headings (h2) |
| `shadow-card` | soft card shadow | Product cards at rest |
| `shadow-card-hover` | lifted card shadow | Product cards on hover |
| `animate-brand-scroll` | 30s linear infinite | Brand logo marquee |
| `animate-shimmer` | 2s shimmer | Skeleton loading state |

---

## Accessibility Rules (always apply)
- One `<h1>` per page
- All `<input>` elements must have an associated `<label>` (never placeholder-only)
- `aria-required`, `aria-invalid`, `aria-describedby` on form fields
- `aria-current="page"` on active navigation links
- Icon-only buttons must have `aria-label`
- `aria-live="polite"` on form result areas
- All `next/image` must have meaningful `alt` text
- `prefers-reduced-motion` — already handled globally in globals.css

---

## Performance Rules
- Hero image (when added): `priority={true}` on `<Image>`
- All other images: explicit `width`/`height` and `sizes` prop
- Never import everything from lucide-react — import named exports only:
  ```tsx
  import { ArrowRight, Shield } from "lucide-react"; // ✓
  import * as Icons from "lucide-react";              // ✗ (kills tree-shaking)
  ```
- No barrel exports in `src/components/` — import directly from file paths
- Heavy client components: `dynamic(() => import('./Heavy'), { ssr: false })`

---

## shadcn/ui Components Installed
`button` `input` `textarea` `select` `badge` `card` `dialog` `sheet` `accordion`
`skeleton` `separator` `label` `form` `checkbox` `slider` `tabs` `table`
`dropdown-menu` `navigation-menu` `breadcrumb` `command` `popover` `toast`

Do NOT edit files in `src/components/ui/` directly — re-run `npx shadcn add <component>` to update.

---

## Implementation Phases
See `docs/SITE_PLAN.md` for the full 8-phase plan and interview talking points.

| Phase | Status | Description |
|-------|--------|-------------|
| 1 | ✅ Done | Foundation + Design System |
| 2 | ✅ Done | Database Types + Query Layer |
| 3 | ✅ Done | Layout + Navigation |
| 4 | ✅ Done | Homepage (Hero, Categories, Featured, Why Us, Brands, CTA) |
| 5 | ✅ Done | Inventory Listing + Filtering System |
| 6 | ✅ Done | Product Detail + Inquiry Form |
| 7 | ✅ Done | Static Pages + SEO + Performance Audit |
| 8 | ✅ Done | Admin Dashboard + Auth |
