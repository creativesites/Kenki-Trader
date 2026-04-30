# Architecture & Technical Reference

## Technology Stack

| Layer | Technology | Version | Why |
|-------|-----------|---------|-----|
| Framework | Next.js App Router | 14.x | SSR/SSG/ISR/Streaming, Server Components, Server Actions |
| Language | TypeScript | 5.x | Type safety, interview credibility, Supabase type gen |
| Styling | Tailwind CSS | 3.x | Core interview requirement, build-time purging, design system |
| UI Primitives | shadcn/ui (Radix UI) | latest | Accessible components, customizable with Tailwind |
| Backend | Supabase | 2.x | PostgreSQL + Auth + Storage + RLS + Realtime |
| Forms | react-hook-form + zod | latest | Industry standard, minimal re-renders, type-safe validation |
| URL State | nuqs | latest | Type-safe search params, prevents filter state loss on refresh |
| Fonts | next/font/google (Inter) | built-in | Zero layout shift, CSS variable injection, font subsetting |
| Icons | lucide-react | latest | Tree-shakeable, consistent stroke-width, TypeScript types |

---

## Next.js App Router Concepts

### Server Components vs Client Components

**The rule**: Components are Server by default. Add `"use client"` only when needed.

```
When to use "use client":
  ├── useState, useReducer, useEffect, useRef
  ├── usePathname, useSearchParams, useRouter (navigation hooks)
  ├── Event handlers (onClick, onChange, onSubmit)
  ├── Browser APIs (window, document, IntersectionObserver)
  └── Context consumers (useContext)

When to keep as Server Component:
  ├── Data fetching (async/await directly in component)
  ├── Static HTML rendering
  ├── Importing server-only modules (DB clients, secrets)
  └── Heavy computation (runs on server, not in user's browser)
```

**Performance implication**: Every Client Component ships its module to the browser. Server Components ship zero JavaScript. This is why the Header outer shell is a Server Component — the nav links don't need JS.

### Streaming SSR with Suspense

```tsx
// page.tsx (Server Component)
export default function Page() {
  return (
    <>
      <StaticHero />           {/* Included in initial HTML — fast */}
      <Suspense fallback={<Skeleton />}>
        <AsyncDataSection />   {/* Streams in when DB query resolves */}
      </Suspense>
      <StaticFooter />         {/* Included in initial HTML — fast */}
    </>
  );
}
```

Next.js sends the HTML shell immediately. As `AsyncDataSection` resolves its `async/await`, the HTML chunk is streamed to the browser and the skeleton is replaced — no full page reload, no client-side fetch.

### generateStaticParams (ISR/SSG for dynamic routes)

```tsx
// src/app/inventory/[slug]/page.tsx
export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const revalidate = 3600; // ISR: rebuild page in background every hour
```

This pre-builds all 21+ product pages at deploy time. They're served from CDN edge — fastest possible TTFB. ISR means new products added in the admin appear on the site within an hour without a full redeploy.

### Server Actions

```tsx
// src/actions/submitInquiry.ts
"use server";
import { z } from "zod";

const schema = z.object({ name: z.string().min(2), email: z.string().email() });

export async function submitInquiry(prevState: unknown, formData: FormData) {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.flatten() };
  
  const supabase = await createClient();
  const { error } = await supabase.from("inquiries").insert(parsed.data);
  if (error) return { error: "Failed. Please try again." };
  
  revalidatePath("/admin/inquiries");
  return { success: true };
}
```

Server Actions run on the server. They're called from forms via `action={submitInquiry}` or from Client Components via a regular function call. They enable progressive enhancement: the form works even without JavaScript (full page reload submits the form, Server Action runs, redirect happens).

---

## Supabase Architecture

### Client Selection
```
Request type          → Client to use
─────────────────────────────────────────────────────
Server Component      → createClient() from @/lib/supabase/server
Server Action         → createClient() from @/lib/supabase/server
Route Handler         → createClient() from @/lib/supabase/server
Client Component      → createClient() from @/lib/supabase/client
Middleware            → createServerClient() from @supabase/ssr directly
```

### Why @supabase/ssr
The browser client stores the session in `localStorage` — inaccessible on the server. `@supabase/ssr` uses HTTP cookies instead, so the same authenticated session is readable in Server Components, Server Actions, and middleware without any client-side hydration.

### Row Level Security (RLS)
```sql
-- Public: read available products and categories (no auth required)
-- Anyone: insert inquiries and contact messages
-- Authenticated (admin): full access to everything
```

RLS is enforced at the database level, not at the application level. This means even if a bug bypasses the UI auth check, the database still enforces access control.

### Storage
- Bucket `product-images` (public): product photos, stored via admin upload
- Bucket `brand-logos` (public): brand SVG logos
- Images served via Supabase Storage CDN, optimized by `next/image`

---

## URL State Architecture (Filter System)

### Why URL > React State for filters

| Concern | URL State | React useState |
|---------|-----------|----------------|
| Shareable link | ✓ `/inventory?category=excavators&brand=komatsu` | ✗ resets on share |
| Browser back/forward | ✓ works natively | ✗ lost on navigation |
| SSR visibility | ✓ searchParams passed to Server Components | ✗ invisible to server |
| SEO crawlability | ✓ Google crawls `/inventory?category=excavators` | ✗ Google never sees filtered state |
| Survives refresh | ✓ | ✗ |
| No prop drilling | ✓ read from URL anywhere | ✗ need Context or lifting |

### nuqs — Type-safe URL State
```tsx
import { useQueryState, parseAsString } from "nuqs";

const [category, setCategory] = useQueryState(
  "category",
  parseAsString.withDefault("")
);
// → reads/writes ?category= in the URL
// → updates URL with router.replace (no page reload, just URL change)
// → triggers Next.js App Router re-render with new searchParams
```

### How Server-Side Filtering Works
```
User changes filter
  → nuqs updates URL (?category=excavators)
  → Next.js App Router detects searchParams change
  → /inventory/page.tsx re-runs on the server with new searchParams
  → getProducts({ category: "excavators" }) runs
  → New HTML streams to browser
  → No client-side JS fetch needed
```

---

## Performance Architecture

### Bundle Strategy
- **Server Components**: zero JavaScript shipped (the HTML is pre-rendered)
- **Tailwind CSS**: build-time purged — only used classes ship
- **shadcn/ui**: each component is a separate file, imported individually (tree-shakeable)
- **lucide-react**: named imports only (prevents bundling all 1000+ icons)
- **Dynamic imports**: heavy client-only components loaded on demand

```tsx
// Heavy components: load only when needed
const Lightbox = dynamic(() => import("yet-another-react-lightbox"), { ssr: false });
const ImageUpload = dynamic(() => import("@/components/admin/ImageUpload"), { ssr: false });
```

### Image Optimization
```tsx
<Image
  src={product.primary_image_url}
  alt={`${product.name} – construction machinery`}
  fill                          // fills parent container
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  priority={index < 3}          // preload first 3 (LCP candidates)
  className="object-cover"
/>
```

- `next/image` converts to WebP/AVIF automatically
- `sizes` prevents downloading a 1920px image for a 300px card
- `priority` injects `<link rel="preload">` in `<head>` for LCP images
- `fill` with a fixed-ratio wrapper = zero CLS

### Core Web Vitals Targets

| Metric | Target | What causes failure | Our fix |
|--------|--------|-------------------|---------|
| **LCP** | < 2.5s | Large unoptimized hero image | `priority` on hero image, WebP, Supabase CDN |
| **INP** | < 200ms | Long JS tasks blocking main thread | Minimal client JS, `useTransition` for filter updates |
| **CLS** | < 0.1 | Images without explicit dimensions | `width`+`height` on all images, skeleton placeholders |

**INP replaced FID in March 2024** — interviewers expect you to know this.

### Caching Layers
```
Request → Next.js Edge Cache (static pages from CDN)
        → React Server Component cache (per-request dedup)
        → Supabase connection pool (PgBouncer)
        → PostgreSQL

On data mutation (admin updates product):
  Server Action → revalidateTag("products") → Next.js clears cache → next request rebuilds
```

---

## Accessibility Architecture

### Landmark Structure (every page)
```html
<body>
  <a href="#main-content">Skip to main content</a>  <!-- WCAG 2.4.1 -->
  <header>
    <nav aria-label="Main navigation">...</nav>
  </header>
  <main id="main-content">
    <!-- Page content -->
  </main>
  <footer>...</footer>
</body>
```

### Form Accessibility Pattern
```tsx
<form>
  <label htmlFor="email">Email address</label>
  <input
    id="email"
    type="email"
    aria-required="true"
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? "email-error" : undefined}
  />
  {errors.email && (
    <p id="email-error" role="alert">{errors.email.message}</p>
  )}
  <div aria-live="polite" aria-atomic="true">
    {submitResult && <p>{submitResult.message}</p>}
  </div>
</form>
```

### WCAG 2.1 Requirements We Implement
| Criterion | Level | Implementation |
|-----------|-------|---------------|
| 1.1.1 Non-text Content | A | `alt` on all images |
| 1.4.3 Contrast (Minimum) | AA | Navy on white: 19.8:1 |
| 2.1.1 Keyboard | A | All interactive elements reachable by Tab |
| 2.1.2 No Keyboard Trap | A | Radix Dialog handles focus trap correctly |
| 2.3.3 Animation from Interactions | AAA | `prefers-reduced-motion` in globals.css |
| 2.4.1 Bypass Blocks | A | Skip link at top of layout |
| 2.4.3 Focus Order | A | Logical DOM order matches visual order |
| 4.1.2 Name, Role, Value | A | All components have appropriate ARIA |

### Why Radix UI / shadcn
Radix handles: focus trapping, Escape key, aria-modal, focus return on close, keyboard navigation within composites (Menu, Select, etc.). These are complex to implement correctly from scratch and easy to get wrong. Radix has been tested across screen readers and assistive technologies.

---

## File Naming Conventions

| Location | Convention | Example |
|----------|-----------|---------|
| `src/app/` pages | lowercase with hyphens | `how-to-buy/page.tsx` |
| `src/components/` | PascalCase | `ProductCard.tsx` |
| `src/hooks/` | camelCase with `use` prefix | `useDebounce.ts` |
| `src/lib/` | camelCase | `constants.ts`, `utils.ts` |
| `src/actions/` | camelCase verb | `submitInquiry.ts` |
| `src/types/` | camelCase | `product.ts`, `database.ts` |

---

## Environment & Deployment

```bash
# Development
npm run dev           # Next.js dev server (hot reload)

# Type checking (fast, no build needed)
npx tsc --noEmit

# Production build
npm run build         # Run before committing to catch build errors

# Bundle analysis
ANALYZE=true npm run build   # Requires @next/bundle-analyzer config in next.config.mjs

# Supabase type generation (run after DB schema changes)
npx supabase gen types typescript --project-id uhohpnnogcycwhzwwfxi > src/types/database.ts
```
