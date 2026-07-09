import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";
import { getReviewStatsForProducts } from "@/lib/data/reviews";

export default async function BestSelling({ products }: { products: Product[] }) {
  const stats = await getReviewStatsForProducts(products.map((p) => p.id));

  return (
    <section className="py-16 bg-[var(--color-cream-card)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8 text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl mb-6">Best Selling</h2>
        <Link
          href="/products"
          className="inline-block bg-[var(--color-ink)] text-white px-6 py-2.5 text-xs tracking-widest uppercase hover:bg-[var(--color-maroon)] transition-colors"
        >
          View All
        </Link>
      </div>
      <div className="flex gap-5 overflow-x-auto px-5 md:px-8 pb-4 snap-x snap-mandatory scrollbar-hide">
        {products.map((p) => (
          <div key={p.id} className="w-[46%] sm:w-[30%] md:w-[22%] shrink-0 snap-start">
            <ProductCard product={p} rating={stats[p.id]?.average} reviewCount={stats[p.id]?.count} />
          </div>
        ))}
      </div>
    </section>
  );
}
