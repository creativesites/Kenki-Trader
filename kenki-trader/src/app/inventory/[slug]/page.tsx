import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Calendar, Clock, Tag, Share2, Hash } from "lucide-react";
import { getProductBySlug } from "@/lib/database/products";
import { createStaticClient } from "@/lib/supabase/static";
import { ProductImageGallery } from "@/components/inventory/ProductImageGallery";
import { ProductSpecTable, formatCondition } from "@/components/inventory/ProductSpecTable";
import { InquiryForm } from "@/components/inventory/InquiryForm";
import { RelatedProducts } from "@/components/inventory/RelatedProducts";
import { ProductCardSkeleton } from "@/components/inventory/ProductCardSkeleton";
import { formatPrice, formatHours, buildWhatsAppUrl } from "@/lib/utils";
import { COMPANY } from "@/lib/constants";

/**
 * ISR: rebuild this page at most once per hour.
 * On-demand revalidation via revalidateTag('products') in admin Server Actions.
 */
export const revalidate = 3600;

/** Pre-render all known product slugs at build time. */
export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from("products")
    .select("slug")
    .eq("status", "available");
  return (data ?? []).map((row) => ({ slug: (row as { slug: string }).slug }));
}

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { data: product } = await getProductBySlug(params.slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = product.meta_title ?? `${product.brand} ${product.model} — ${product.name}`;
  const description =
    product.meta_description ??
    `Buy ${product.year ? product.year + " " : ""}${product.brand} ${product.model} from Japan. ${
      product.operating_hours ? formatHours(product.operating_hours) + " operating hours. " : ""
    }Export-ready heavy machinery from Kenki Trader.`;

  return {
    title,
    description,
    alternates: { canonical: `/inventory/${params.slug}` },
    openGraph: {
      title: `${title} | ${COMPANY.name}`,
      description,
      url: `https://kenkitrader.com/inventory/${params.slug}`,
      images: product.primary_image_url
        ? [
            {
              url: `/api/og?title=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}`,
              width: 1200,
              height: 630,
              alt: product.name,
            },
          ]
        : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { data: product } = await getProductBySlug(params.slug);

  if (!product) notFound();

  const allImages = [
    ...(product.primary_image_url ? [product.primary_image_url] : []),
    ...(product.image_urls ?? []).filter((url) => url !== product.primary_image_url),
  ];

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Kenki Trader! I'm interested in the ${product.name} (Stock: ${product.stock_number ?? params.slug}). Can you provide more details?`
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description ?? undefined,
    brand: { "@type": "Brand", name: product.brand },
    model: product.model,
    image: allImages,
    sku: product.stock_number ?? params.slug,
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      ...(product.price && !product.price_on_request
        ? { price: product.price, priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] }
        : {}),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: COMPANY.name },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="bg-gray-50 border-b border-gray-200"
      >
        <div className="container-padded py-3">
          <ol className="flex items-center gap-1 text-sm text-gray-500 flex-wrap" role="list">
            <li>
              <Link href="/" className="hover:text-navy-950 transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-4 h-4" />
            </li>
            <li>
              <Link href="/inventory" className="hover:text-navy-950 transition-colors">
                Inventory
              </Link>
            </li>
            {product.categories && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="w-4 h-4" />
                </li>
                <li>
                  <Link
                    href={`/inventory?category=${product.categories.slug}`}
                    className="hover:text-navy-950 transition-colors"
                  >
                    {product.categories.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRight className="w-4 h-4" />
            </li>
            <li>
              <span className="text-navy-950 font-medium truncate max-w-[200px] inline-block">
                {product.name}
              </span>
            </li>
          </ol>
        </div>
      </nav>

      <article className="bg-white">
        <div className="container-padded py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 xl:gap-16">
            {/* Left column: gallery + specs */}
            <div className="min-w-0">
              <ProductImageGallery images={allImages} productName={product.name} />

              <div className="mt-8">
                <ProductSpecTable product={product} />
              </div>

              {/* Description */}
              {product.description && (
                <div className="mt-8 prose prose-sm max-w-none text-gray-700">
                  <h2 className="text-lg font-semibold text-navy-950 not-prose mb-3">
                    Description
                  </h2>
                  <p>{product.description}</p>
                </div>
              )}

              {/* Features list */}
              {product.features && product.features.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-lg font-semibold text-navy-950 mb-3">Features</h2>
                  <ul className="space-y-2" role="list">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right column: product info + inquiry form */}
            <div className="space-y-6 lg:sticky lg:top-24 self-start">
              {/* Product header */}
              <div>
                <div className="flex items-center gap-3 flex-wrap mb-2">
                  {product.categories && (
                    <Link
                      href={`/inventory?category=${product.categories.slug}`}
                      className="text-xs font-semibold text-amber-600 uppercase tracking-wider hover:text-amber-700 transition-colors"
                    >
                      {product.categories.name}
                    </Link>
                  )}
                  {product.stock_number && (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-400 font-medium">
                      <Hash className="w-3 h-3" aria-hidden="true" />
                      Stock {product.stock_number}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl xl:text-3xl font-bold text-navy-950 leading-tight">
                  {product.name}
                </h1>
                <p className="text-gray-500 mt-1 text-sm">{product.brand} · {product.model}</p>

                {/* Price */}
                <div className="mt-3">
                  {product.price_on_request ? (
                    <p className="text-2xl font-bold text-navy-950">Price on Request</p>
                  ) : product.price ? (
                    <p className="text-2xl font-bold text-navy-950">
                      {formatPrice(product.price, product.currency)}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Quick stats — only render tiles for data that exists */}
              {(() => {
                const stats = [
                  product.year
                    ? { icon: <Calendar className="w-4 h-4 text-amber-500 mb-1" aria-hidden="true" />, label: "Year", value: String(product.year) }
                    : null,
                  product.operating_hours != null
                    ? { icon: <Clock className="w-4 h-4 text-amber-500 mb-1" aria-hidden="true" />, label: "Hours", value: formatHours(product.operating_hours) }
                    : null,
                  product.condition
                    ? { icon: <Tag className="w-4 h-4 text-amber-500 mb-1" aria-hidden="true" />, label: "Condition", value: formatCondition(product.condition) }
                    : null,
                ].filter(Boolean);
                return stats.length > 0 ? (
                  <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
                    {stats.map((stat) => stat && (
                      <div key={stat.label} className="flex flex-col items-center text-center p-3 rounded-lg bg-gray-50 border border-gray-100">
                        {stat.icon}
                        <span className="text-xs text-gray-500">{stat.label}</span>
                        <span className="text-sm font-bold text-navy-950">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                ) : null;
              })()}

              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold text-sm transition-colors"
                data-analytics-event="lead_start_quote"
                data-analytics-section="product_detail"
                data-analytics-label="whatsapp_cta"
                data-analytics-type="primary"
                data-analytics-destination="whatsapp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Quick Quote via WhatsApp
              </a>

              {/* Share button */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 px-2 flex items-center gap-1">
                  <Share2 className="w-3 h-3" aria-hidden="true" />
                  or send an inquiry form
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <InquiryForm productId={product.id} productName={product.name} />
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <Suspense
              fallback={
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[...Array(4)].map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              }
            >
              <RelatedProducts
                categoryId={product.category_id}
                excludeSlug={params.slug}
                categoryName={product.categories?.name ?? "Machinery"}
              />
            </Suspense>
          </div>
        </div>
      </article>
    </>
  );
}
