import { BRANDS } from "@/lib/constants";

/**
 * Brand logo strip with infinite scroll — ZERO JavaScript.
 *
 * The trick: duplicate the list of brand names, then animate translateX(-50%).
 * When the animation is halfway through, you're looking at the duplicate —
 * which looks exactly like the start. Loop = seamless infinite scroll.
 *
 * The `pause-on-hover` behavior is pure CSS:
 *   .group:hover .animate-brand-scroll { animation-play-state: paused; }
 *
 * WHY this approach beats a JS carousel for this use case:
 * - Works with JavaScript disabled
 * - No layout reflow (only transform, GPU composited)
 * - Accessible: aria-hidden on the decorative logos, the section has a visible label
 * - prefers-reduced-motion: our globals.css rule disables it at the OS level
 */
export function BrandsStrip() {
  // Duplicate for seamless infinite loop
  const allBrands = [...BRANDS, ...BRANDS];

  return (
    <section
      className="py-12 bg-gray-50 border-y border-gray-100 overflow-hidden"
      aria-labelledby="brands-heading"
    >
      <div className="container-padded mb-8">
        <p
          id="brands-heading"
          className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest"
        >
          Trusted Brands We Source
        </p>
      </div>

      {/* Overflow hidden clips the scroll; group enables hover-pause via CSS */}
      <div
        className="group flex"
        role="list"
        aria-label="Machinery brands we carry"
      >
        <div className="flex animate-brand-scroll group-hover:[animation-play-state:paused] gap-12 whitespace-nowrap">
          {allBrands.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="text-lg font-bold text-gray-300 hover:text-amber-500 transition-colors cursor-default px-4"
              aria-hidden={i >= BRANDS.length} // hide duplicates from screen readers
              role={i < BRANDS.length ? "listitem" : undefined}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
