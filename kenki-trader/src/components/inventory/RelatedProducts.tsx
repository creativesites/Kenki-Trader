import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getRelatedProducts } from "@/lib/database/products";
import { ProductCard } from "@/components/inventory/ProductCard";

interface RelatedProductsProps {
  categoryId: string;
  excludeSlug: string;
  categoryName: string;
}

/**
 * Server Component — fetches related products at render time.
 * Wrapped in Suspense on the product detail page for streaming.
 */
export async function RelatedProducts({
  categoryId,
  excludeSlug,
  categoryName,
}: RelatedProductsProps) {
  const { data: products } = await getRelatedProducts(categoryId, excludeSlug, 4);

  if (!products || products.length === 0) return null;

  return (
    <section className="border-t border-gray-200 pt-12" aria-labelledby="related-heading">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 id="related-heading" className="text-2xl font-bold text-navy-950">
            More {categoryName}
          </h2>
          <p className="text-gray-500 mt-1 text-sm">Other machines in the same category</p>
        </div>
        <Link
          href={`/inventory?category=${encodeURIComponent(categoryName.toLowerCase().replace(/\s+/g, "-"))}`}
          className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors"
        >
          View all {categoryName}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <ul
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        role="list"
        aria-label={`More ${categoryName} machines`}
      >
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
