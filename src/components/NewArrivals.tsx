import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";
import { getReviewStatsForProducts } from "@/lib/data/reviews";

export default async function NewArrivals({ products }: { products: Product[] }) {
  const stats = await getReviewStatsForProducts(products.map((p) => p.id));

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="font-display text-3xl md:text-4xl text-center mb-10">New Arrivals</h2>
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
