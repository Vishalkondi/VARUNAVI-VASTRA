"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatINR } from "@/lib/types";
import StarRating from "./StarRating";

export default function ProductCard({
  product,
  rating,
  reviewCount,
}: {
  product: Product;
  rating?: number;
  reviewCount?: number;
}) {
  const discount =
    product.compare_at_price && product.compare_at_price > product.price
      ? Math.round(100 - (product.price / product.compare_at_price) * 100)
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-cream-card)] rounded-sm">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {discount && (
            <span className="absolute top-3 left-3 bg-[var(--color-maroon)] text-white text-[11px] px-2 py-1 tracking-wide">
              {discount}% OFF
            </span>
          )}
          {product.stock === 0 && (
            <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm tracking-widest uppercase">
              Sold Out
            </span>
          )}
        </div>
        <div className="mt-3">
          <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--color-gold)]">
            {product.category}
          </p>
          <h3 className="font-display text-base leading-snug mt-1 group-hover:text-[var(--color-maroon)] transition-colors">
            {product.name}
          </h3>
          {reviewCount !== undefined && reviewCount > 0 && (
            <div className="mt-1">
              <StarRating rating={rating ?? 0} size={12} showCount count={reviewCount} />
            </div>
          )}
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-semibold">{formatINR(product.price)}</span>
            {product.compare_at_price && (
              <span className="text-sm text-black/40 line-through">
                {formatINR(product.compare_at_price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

