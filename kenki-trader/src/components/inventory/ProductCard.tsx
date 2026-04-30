import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, ArrowRight, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatPrice, formatHours, buildWhatsAppUrl } from "@/lib/utils";
import type { ProductCardProps } from "@/types/product";

/**
 * Product Card — Server Component.
 *
 * Why React.memo isn't used here even though it's a list item:
 * Server Components don't re-render on state changes — they only re-render
 * when the URL changes (new server request). React.memo is a client-side
 * optimization. If ProductCard were a Client Component, we'd add it.
 *
 * Image optimization decisions:
 * - `sizes` prop tells the browser how wide the image will be at each breakpoint
 *   so it downloads the smallest sufficient size from the srcset.
 * - `priority` is passed as a prop: only the first 3 cards get it (above fold).
 * - The aspect ratio is enforced via the wrapper div, not the Image — this
 *   means the layout never shifts while the image loads (zero CLS).
 *
 * Hover effects: `group` + `group-hover:` utilities — no JS, no event listeners.
 */
export function ProductCard({ product, priority = false }: ProductCardProps) {
  const price = formatPrice(product.price, product.currency);
  const hours = formatHours(product.operating_hours);
  const quoteUrl = buildWhatsAppUrl(
    `Hello Kenki Trader. Please quote ${product.name}${product.stock_number ? ` (Stock #${product.stock_number})` : ""}.`
  );

  const conditionColors: Record<string, string> = {
    excellent: "bg-emerald-500/90 border-emerald-400/50 text-white",
    good: "bg-blue-500/90 border-blue-400/50 text-white",
    fair: "bg-amber-500/90 border-amber-400/50 text-white",
    as_is: "bg-gray-800/90 border-gray-600/50 text-white",
  };

  return (
    <article
      className="group bg-white rounded-2xl border border-gray-200 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
      aria-label={`${product.name}, ${product.year ?? "year unknown"}`}
    >
      {/* Image container — fixed aspect ratio prevents CLS */}
      <Link
        href={`/inventory/${product.slug}`}
        className="block relative aspect-[4/3] overflow-hidden bg-gray-100"
        tabIndex={-1}
        aria-hidden="true"
      >
        {product.primary_image_url ? (
          <Image
            src={product.primary_image_url}
            alt={`${product.name} – ${product.categories?.name ?? "construction machinery"}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-navy-950/5">
            <span className="text-navy-300 text-sm">No image</span>
          </div>
        )}

        {/* Overlay gradient for text legibility */}
        <div
          className="absolute inset-0 bg-card-gradient"
          aria-hidden="true"
        />

        {/* Stock number badge */}
        {product.stock_number && (
          <div className="absolute top-3 left-3">
            <span className="bg-navy-950/40 backdrop-blur-md border border-white/20 text-white text-xs font-mono px-2.5 py-1 rounded-md shadow-elegant-glow">
              #{product.stock_number}
            </span>
          </div>
        )}

        {/* Condition badge */}
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              "text-xs font-semibold px-2.5 py-1 rounded-md capitalize backdrop-blur-md border shadow-sm",
              conditionColors[product.condition] ?? "bg-white/80 border-white/40 text-gray-800"
            )}
          >
            {product.condition.replace("_", " ")}
          </span>
        </div>
      </Link>

      {/* Card body */}
      <div className="p-5">
        {/* Brand badge */}
        <Badge
          variant="secondary"
          className="bg-navy-50 text-navy-700 border border-navy-100 text-xs mb-3 px-2.5 py-0.5"
        >
          {product.brand}
        </Badge>

        {/* Product name */}
        <h3 className="font-extrabold text-navy-950 text-lg leading-tight mb-3 line-clamp-2">
          <Link
            href={`/inventory/${product.slug}`}
            className="hover:text-gold-500 transition-colors focus-visible:underline"
            data-analytics-event="product_click"
            data-analytics-section="product_card"
            data-analytics-label="product_title"
            data-analytics-value={product.slug}
          >
            {product.name}
          </Link>
        </h3>

        {/* Specs row */}
        <dl className="flex gap-4 text-xs text-gray-500 mb-4">
          {product.year && (
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              <dt className="sr-only">Year</dt>
              <dd>{product.year}</dd>
            </div>
          )}
          {product.operating_hours !== null && (
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <dt className="sr-only">Operating hours</dt>
              <dd>{hours}</dd>
            </div>
          )}
        </dl>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-gray-100">
          <div>
            {product.price_on_request || !price ? (
              <span className="text-navy-600 font-semibold text-sm">
                Price on Request
              </span>
            ) : (
              <span className="text-gradient-gold text-xl tracking-tight">{price}</span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Link
              href={`/inventory/${product.slug}`}
              className="group/link flex items-center gap-1.5 text-xs font-bold text-navy-500 hover:text-gold-500 transition-colors"
              aria-label={`View details for ${product.name}`}
              data-analytics-event="product_click"
              data-analytics-section="product_card"
              data-analytics-label="view_specs"
              data-analytics-value={product.slug}
            >
              Specs
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
            </Link>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-navy-950 hover:bg-gold-500 px-3 py-1.5 rounded-md transition-colors"
              data-analytics-event="lead_start_quote"
              data-analytics-section="product_card"
              data-analytics-label="quick_quote_whatsapp"
              data-analytics-value={product.slug}
              data-analytics-destination="whatsapp"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Quote
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
