import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getAllProducts } from "@/lib/data/products";
import { getReviewsForProduct, reviewStats, getReviewStatsForProducts } from "@/lib/data/reviews";
import { formatINR } from "@/lib/types";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import CompleteTheLook from "@/components/CompleteTheLook";
import FadeIn from "@/components/FadeIn";
import StarRating from "@/components/StarRating";
import ProductReviews from "@/components/ProductReviews";
import { SITE_INFO } from "@/lib/site-info";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.name} | ${SITE_INFO.name}`;
  const description = product.description ?? `${product.name} — ${product.category}, available at ${SITE_INFO.name}.`;

  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: product.images[0] }] },
    twitter: { card: "summary_large_image", title, description, images: [product.images[0]] },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const all = await getAllProducts();
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const reviews = await getReviewsForProduct(product.id);
  const { count, average } = reviewStats(reviews);
  const relatedStats = await getReviewStatsForProducts(related.map((p) => p.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    category: product.category,
    ...(count > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: average,
        reviewCount: count,
      },
    }),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: (product.price / 100).toFixed(2),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-xs text-black/40 mb-8 flex gap-2">
        <Link href="/" className="hover:text-[var(--color-maroon)]">Home</Link>
        <span>/</span>
        <Link href={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-[var(--color-maroon)]">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-black/60">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12">
        <FadeIn className="relative aspect-[3/4] bg-[var(--color-cream-card)]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </FadeIn>

        <FadeIn delay={0.12}>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold)] mb-2">
            {product.category} {product.fabric ? `· ${product.fabric}` : ""}
          </p>
          <h1 className="font-display text-3xl md:text-4xl leading-tight">{product.name}</h1>

          {count > 0 && (
            <a href="#reviews" className="inline-flex items-center gap-2 mt-2 hover:opacity-75">
              <StarRating rating={average} />
              <span className="text-sm text-black/50">
                {average.toFixed(1)} · {count} {count === 1 ? "review" : "reviews"}
              </span>
            </a>
          )}

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-semibold">{formatINR(product.price)}</span>
            {product.compare_at_price && (
              <span className="text-lg text-black/40 line-through">
                {formatINR(product.compare_at_price)}
              </span>
            )}
          </div>

          <p className="mt-6 text-black/70 leading-relaxed">{product.description}</p>

          <p className="mt-4 text-sm text-black/50">
            {product.stock > 0 ? `${product.stock} in stock — ships in 2–4 business days` : "Currently out of stock"}
          </p>

          <div className="mt-8 space-y-4">
            <AddToCartButton product={product} />
            <CompleteTheLook slug={product.slug} />
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-y-3 text-sm border-t border-black/10 pt-6">
            <dt className="text-black/50">Fabric</dt>
            <dd>{product.fabric ?? "—"}</dd>
            <dt className="text-black/50">Care</dt>
            <dd>Dry clean only</dd>
            <dt className="text-black/50">Returns</dt>
            <dd>{SITE_INFO.policy}</dd>
            <dt className="text-black/50">Shipping</dt>
            <dd>{SITE_INFO.shipping}</dd>
          </dl>

          <p className="mt-6 text-sm text-black/50 border-t border-black/10 pt-6">
            Need a different color or blouse size?{" "}
            <Link href="/enquiry" className="underline underline-offset-4 text-[var(--color-maroon)]">
              Send a custom order enquiry
            </Link>{" "}
            before you buy — since we don&apos;t offer exchanges.
          </p>
        </FadeIn>
      </div>

      <div id="reviews">
        <ProductReviews
          productId={product.id}
          productSlug={product.slug}
          reviews={reviews}
          average={average}
          count={count}
        />
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="font-display text-2xl mb-8">You may also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                rating={relatedStats[p.id]?.average}
                reviewCount={relatedStats[p.id]?.count}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
