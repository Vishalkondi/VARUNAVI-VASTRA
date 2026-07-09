import Link from "next/link";
import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { getAllProducts } from "@/lib/data/products";
import { getReviewStatsForProducts } from "@/lib/data/reviews";
import { CATEGORIES } from "@/lib/types";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const { category } = await searchParams;
  return {
    title: category ? `${category} Sarees` : "Shop All Sarees & Ethnic Wear",
    description: category
      ? `Browse our ${category} collection — handwoven and ready to ship.`
      : "Browse Kanjeevaram, Banarasi, cotton, and designer sarees, lehengas, and kurta sets.",
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const all = await getAllProducts();
  const products = category ? all.filter((p) => p.category === category) : all;
  const reviewStats = await getReviewStatsForProducts(products.map((p) => p.id));

  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-14">
      <div className="mb-10">
        <p className="text-[11px] tracking-[0.35em] uppercase text-[var(--color-gold)] mb-2">
          {category ? category : "Full Collection"}
        </p>
        <h1 className="font-display text-4xl">
          {category ? category : "All Sarees & Ethnic Wear"}
        </h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/products"
          className={`px-4 py-1.5 text-sm border rounded-full transition-colors ${
            !category ? "bg-[var(--color-maroon)] text-white border-[var(--color-maroon)]" : "border-black/20 hover:border-black/50"
          }`}
        >
          All
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/products?category=${encodeURIComponent(c)}`}
            className={`px-4 py-1.5 text-sm border rounded-full transition-colors ${
              category === c ? "bg-[var(--color-maroon)] text-white border-[var(--color-maroon)]" : "border-black/20 hover:border-black/50"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <p className="text-center text-black/50 py-20">
          No pieces here yet — check back soon, or browse another weave.
        </p>
      ) : (
        <ProductGrid products={products} reviewStats={reviewStats} />
      )}
    </div>
  );
}
