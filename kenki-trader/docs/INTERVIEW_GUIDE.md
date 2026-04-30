# Interview Prep Guide — Senior Frontend Engineer (Tailwind)

## micro1.ai Interview Format
- AI recruiter interview (~30 min conversational)
- Coding exercise (~20 min)
- Focus: React + JavaScript, Tailwind CSS, Pixel-perfect UI, Performance, Accessibility

---

## Topic 1: React + JavaScript Frontend Engineering

### "Walk me through your React architecture on a recent project."

**Answer structure** (use Kenki Trader as the example):
> "I'm building a Next.js 14 App Router application for a Japanese machinery exporter. The key architectural decision was using Server Components as the default. The inventory listing page is a Server Component that reads filter state from URL search params and queries Supabase directly — no useEffect, no fetch calls on the client. I split the header into two components: a Server Component shell for the nav links, and a thin Client Component wrapper just for the scroll-position behavior. This means almost no JavaScript ships for navigation.

> For the filter system, I used `nuqs` to sync all filter state to the URL. When a user selects a category, the URL updates (`?category=excavators`), Next.js re-runs the Server Component with the new searchParams, queries the DB server-side, and streams the results. Search engines see filtered results — that's an SEO win on top of the UX win."

### "Explain Server Components vs Client Components."

| | Server Component | Client Component |
|-|-----------------|-----------------|
| JS shipped to browser | None | Yes |
| Can async/await | Yes | No (use useEffect) |
| Can access DB directly | Yes | No (need API) |
| Can use hooks | No | Yes |
| Can use Context | No (provide only) | Yes (consume) |

**Senior answer**: "The boundary isn't between files, it's between subtrees. You can have a Client Component that imports a Server Component — that's fine. But a Server Component inside a Client Component won't run on the server. The pattern is: push the 'use client' boundary as far down the tree as possible. Only mark components as Client that actually need to be."

### "How do you handle state management?"

> "For this project I deliberately avoided global state managers like Redux or Zustand. Instead:
> - **Filter state**: URL via `nuqs` (shareable, survives refresh, SSR reads it)
> - **Form state**: `react-hook-form` (uncontrolled inputs, minimal re-renders)
> - **Server state**: Server Components directly fetch from Supabase — no SWR/React Query needed for SSR data
> - **UI state** (open/close modals): local `useState` in the Client Component that owns it
>
> The rule is: state should live as close to where it's needed as possible. Global state is rarely the right answer for UI state."

### Custom hooks in this project
```tsx
useDebounce(value, delay)          // SearchBar: don't query on every keystroke
useScrollPosition(threshold)       // Header: transparent → opaque on scroll
useIntersectionObserver(ref)       // AnimatedCounter: trigger when scrolled into view
useMediaQuery(query)               // Detect mobile to show FilterSheet vs FilterSidebar
useFilters()                       // nuqs URL-synced filter state (the key hook)
```

**For each hook, be ready to explain**:
1. What problem it solves
2. The cleanup function (why it matters — memory leaks)
3. The dependency array choices

---

## Topic 2: Tailwind CSS + Responsive UI / Design Systems

### "How do you build a design system with Tailwind?"

> "I define all brand tokens in `tailwind.config.ts` — colors, type scale, shadows, animations. Nothing is hard-coded in components. For example, the navy scale goes from 50 to 950, and amber-500 is the primary accent. Every component uses `navy-950` for dark backgrounds and `amber-500` for CTAs.
>
> For shadcn/ui compatibility, I bridge the Tailwind tokens to CSS custom properties using HSL values. `--primary: 38 92% 50%` is my amber brand color expressed as HSL. shadcn/ui reads `hsl(var(--primary))`, and Tailwind reads `hsl(var(--primary))` via the colors config. One source of truth — both systems stay in sync."

### "Explain the CSS custom properties bridge."

```css
/* globals.css */
:root {
  --primary: 38 92% 50%;  /* amber-500 in HSL */
}

/* tailwind.config.ts */
colors: {
  primary: {
    DEFAULT: "hsl(var(--primary))",  /* reads the CSS custom property */
  }
}
```

Why HSL not hex? You can programmatically adjust lightness in CSS:
```css
hsl(var(--primary) / 0.8)  /* 80% opacity */
hsl(var(--primary-h) var(--primary-s) calc(var(--primary-l) + 10%))  /* lighter */
```

### "Why tailwind-merge?"

```tsx
// Without tailwind-merge:
cn("bg-red-500", "bg-blue-500")
// → "bg-red-500 bg-blue-500" — both in DOM, winner determined by CSS source order (unpredictable)

// With tailwind-merge:
cn("bg-red-500", "bg-blue-500")
// → "bg-blue-500" — last one wins, consistently
```

This is critical for variant-based components:
```tsx
function Button({ variant = "primary", className }) {
  return (
    <button className={cn(
      "px-4 py-2 rounded",
      variant === "primary" && "bg-amber-500 text-navy-950",
      variant === "ghost" && "bg-transparent border border-current",
      className  // caller can override without conflict
    )} />
  );
}
```

### "How do you handle responsive design?"

Mobile-first with Tailwind's breakpoint utilities:
```tsx
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
```
The base (no prefix) is mobile. `sm:`, `md:`, `lg:` override upward.

**Design system breakpoints** (in tailwind.config.ts):
- `xs: 480px` — large phones
- `sm: 640px` — small tablets
- `md: 768px` — tablets
- `lg: 1024px` — small desktop
- `xl: 1280px` — desktop
- `2xl: 1536px` — large desktop
- `3xl: 1920px` — ultra-wide

---

## Topic 3: Pixel-Perfect UI + Designer Collaboration

### "How do you achieve pixel-perfect implementation?"

> "I start by extracting every token from the design — colors, spacing, typography — into `tailwind.config.ts` before writing a single component. If the design uses a 2.25rem heading, I add `display-md` to the fontSize config with the exact line-height and letter-spacing. This means when I write `text-display-md`, it exactly matches what the designer spec'd.
>
> For components, I work from the outside in: layout/spacing first, then colors, then typography, then micro-interactions. I use the browser's inspector to measure anything unclear. For hover states, I implement them with Tailwind's `group-hover:` pattern — no JavaScript needed."

### "What's your workflow when working with Figma designs?"

1. Extract design tokens → `tailwind.config.ts`
2. Check component inventory → install shadcn/ui primitives that match
3. Build atomic components first (Button, Badge, Card) → verify against Figma
4. Compose pages from components
5. Test at all breakpoints the designer specified
6. Check hover/focus/active states against interactive Figma prototypes

### "Walk me through how you implemented the brands marquee."

```tsx
// The key insight: duplicate the list + animate translateX(-50%)
const allBrands = [...BRANDS, ...BRANDS]; // [A, B, C, A, B, C]

// CSS animation:
// @keyframes brand-scroll {
//   0%   { transform: translateX(0) }
//   100% { transform: translateX(-50%) }
// }
//
// When the animation is halfway: translateX(-50%) means we're showing
// the SECOND half of the list, which is identical to the first half.
// So the loop is seamless. Zero JavaScript.
```

**Why not use a carousel library?**
"For a simple text marquee, a CSS animation is more performant (GPU composited via transform), works without JavaScript, and is trivially accessible with `aria-hidden` on duplicates. A library would add kilobytes and JavaScript event listeners for a problem CSS already solves."

---

## Topic 4: Frontend Performance Optimization

### "What are the Core Web Vitals and how do you optimize for them?"

**LCP — Largest Contentful Paint** (< 2.5s)
- Caused by: large unoptimized images, render-blocking resources, slow server
- Fix: `priority={true}` on hero image (adds `<link rel="preload">`), WebP via `next/image`, Supabase CDN for images

**INP — Interaction to Next Paint** (< 200ms) — *replaced FID in March 2024*
- Caused by: long JavaScript tasks blocking the main thread
- Fix: minimal client JS via Server Components, `useTransition` for non-urgent state updates, passive event listeners

**CLS — Cumulative Layout Shift** (< 0.1)
- Caused by: images without explicit dimensions, font swap, dynamic content insertion
- Fix: always specify `width`/`height` (or `fill` + fixed-ratio wrapper) on `next/image`, `font-display: swap` with `size-adjust`, skeleton placeholders matching real content dimensions

### "Explain next/image optimizations."

```tsx
<Image
  src={url}
  alt="KOMATSU PC75UU-2 excavator front view"
  width={600}                    // explicit dimensions → zero CLS
  height={450}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  // ↑ tells browser how wide the image renders at each breakpoint
  // → browser downloads smallest sufficient image from srcset
  priority={isAboveFold}         // preloads in <head> for LCP
  placeholder="blur"             // shows blur while loading (perceived perf)
/>
```

`next/image` automatically:
- Converts to WebP/AVIF (30-50% smaller)
- Generates responsive srcset
- Adds lazy loading to non-priority images
- Prevents layout shift via explicit dimensions

### "What's ISR and when would you use it?"

> "ISR — Incremental Static Regeneration — gives you the speed of static (served from CDN) with the freshness of dynamic. You add `export const revalidate = 3600` to a page. It's built statically at deploy time. After an hour, the next request triggers a background rebuild. The user still gets the cached version while the rebuild happens. The next user after the rebuild gets the fresh version.
>
> I use it for product detail pages: pre-built at deploy (fast), but if an admin updates a product, the page refreshes within an hour. For immediate updates, I also wire up on-demand revalidation via `revalidateTag('products')` in Server Actions — the admin updates a product, the Server Action calls revalidateTag, and the cache is cleared immediately."

### "Why no barrel imports?"

```tsx
// ✗ Barrel import — imports ALL exports from the index file
import { Button, Input, Card } from "@/components/ui";

// ✓ Direct import — tree-shaker can eliminate unused code
import { Button } from "@/components/ui/button";
import { Input }  from "@/components/ui/input";
```

With barrel imports, bundlers often can't tree-shake because side effects in the barrel file are ambiguous. Direct imports are always safe.

---

## Topic 5: Accessibility (a11y) & Usability Standards

### "How do you approach accessibility?"

> "I treat accessibility as architecture, not afterthought. The structure comes first: one H1 per page, logical heading hierarchy (h1→h2→h3), semantic HTML landmarks (`<main>`, `<nav>`, `<footer>`, `<article>`). Then I layer in ARIA attributes where HTML semantics aren't sufficient.
>
> For interactive components, I use Radix UI primitives via shadcn/ui. Radix has done the hard work: focus trapping, Escape key handling, aria-modal, keyboard navigation within composites. I don't reinvent that.
>
> The one global rule I always add: `@media (prefers-reduced-motion: reduce)` in globals.css that disables all animations. This covers WCAG 2.1 SC 2.3.3."

### "What's aria-live and when do you use it?"

```tsx
{/* Screen reader announces new content without user action */}
<div aria-live="polite" aria-atomic="true">
  {submitResult && <p>{submitResult.message}</p>}
</div>
```

- `aria-live="polite"`: reads the announcement at the next natural break (after current speech)
- `aria-live="assertive"`: interrupts current speech immediately (use sparingly — disruptive)
- Use on: form results, loading status changes, error messages, toast notifications
- `aria-atomic="true"`: reads the entire region when any part changes

### "What's the difference between aria-label and aria-labelledby?"

```tsx
// aria-label: inline string (use when no visible label exists)
<button aria-label="Remove Excavators filter">×</button>

// aria-labelledby: references another element's text (use when visible label exists)
<section aria-labelledby="inventory-heading">
  <h2 id="inventory-heading">All Machinery</h2>
  {/* screen reader announces the section as "All Machinery, region" */}
</section>
```

### "What WCAG level do you target?"

> "WCAG 2.1 AA as the minimum — it's the legal baseline in most markets. On this project, I specifically implemented:
> - 1.1.1 (A): descriptive alt text on all images, empty alt for decorative images
> - 1.4.3 (AA): 4.5:1 contrast for body text, 3:1 for large text — verified with Chrome DevTools
> - 2.1.1 (A): keyboard-only navigation of every interactive element
> - 2.4.1 (A): skip link at the top of every page
> - 2.4.3 (A): logical focus order matching visual reading order
> - 2.3.3 (AAA): prefers-reduced-motion global rule in CSS
> - 4.1.2 (A): every form control has a name, role, and value via proper ARIA"

---

## Coding Exercise Preparation

### Likely Tasks
1. Build a responsive card grid from a Figma screenshot
2. Implement a filter/search component
3. Create an accessible form with validation
4. Convert a design to pixel-perfect Tailwind markup
5. Optimize a component for performance

### Card Grid Pattern (muscle memory)
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map((item) => (
    <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-4">
      <h3 className="font-semibold text-gray-900">{item.name}</h3>
    </div>
  ))}
</div>
```

### Accessible Form Pattern
```tsx
<form>
  <div className="space-y-2">
    <label htmlFor="email" className="text-sm font-medium text-gray-700">
      Email <span aria-hidden="true">*</span>
    </label>
    <input
      id="email"
      type="email"
      aria-required="true"
      aria-invalid={!!error}
      aria-describedby={error ? "email-error" : undefined}
      className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
    />
    {error && <p id="email-error" className="text-red-600 text-sm">{error}</p>}
  </div>
</form>
```

### Debounced Search Pattern
```tsx
"use client";
const [query, setQuery] = useState("");
const debouncedQuery = useDebounce(query, 300);

useEffect(() => {
  // This only runs 300ms after the user stops typing
  performSearch(debouncedQuery);
}, [debouncedQuery]);
```

### Conditional Classes Pattern
```tsx
// Always use cn() — never string concatenation
className={cn(
  "base-styles",
  isActive && "active-styles",
  size === "large" && "large-styles",
  externalClassName  // always last so caller can override
)}
```

---

## Quick Reference: Senior vs Junior Answers

| Question | Junior Answer | Senior Answer |
|----------|--------------|---------------|
| How to center a div? | `margin: auto` or flexbox | "Depends on context — flex for dynamic, grid for alignment with siblings, `mx-auto` for block-level horizontal only. What's the parent's layout context?" |
| Why Tailwind? | "It's faster to write" | "Co-located styles eliminate context-switching, build-time purging ships only used CSS, design system via config prevents inconsistency, great DX with IntelliSense" |
| How to optimize images? | "Use WebP" | "next/image: explicit dimensions (CLS), priority on LCP image (preload), sizes prop for responsive srcset, blur placeholder for perceived perf, CDN for delivery" |
| How to handle auth? | "Store JWT in localStorage" | "HTTP-only cookies (not injectable via XSS), @supabase/ssr for server-side session access, middleware for fast redirects, layout for security double-check, never trust client-side auth alone" |
| What's CLS? | "Layout jumping" | "Cumulative Layout Shift — Google Core Web Vital. Caused by images without explicit dimensions, late-injected fonts, dynamic content. Fixed by reserving space before content loads (explicit image dimensions, skeleton placeholders, font-display: swap + size-adjust)" |
| How do you test accessibility? | "I use an automated tool" | "Automated tools (axe-core) catch ~30-40% of a11y issues. The rest requires: keyboard-only navigation (Tab/Enter/Escape/arrows), screen reader testing (VoiceOver on macOS), manual color contrast checking (Chrome DevTools), actual user testing when possible" |
