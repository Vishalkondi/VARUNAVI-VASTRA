"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import type { Product } from "@/lib/types";
import { formatINR } from "@/lib/types";
import { SITE_INFO, whatsappLink } from "@/lib/site-info";

export default function AddToCartButton({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();

  const productUrl =
    typeof window !== "undefined" ? `${window.location.origin}/products/${product.slug}` : `/products/${product.slug}`;

  const whatsappMessage = `Hi ${SITE_INFO.name}, I'd like to order:\n\n${product.name}\nQty: ${qty}\nPrice: ${formatINR(product.price)}\n${productUrl}`;

  if (product.stock === 0) {
    return (
      <div className="space-y-3">
        <button
          disabled
          className="w-full bg-black/10 text-black/40 py-3.5 text-sm tracking-widest uppercase cursor-not-allowed"
        >
          Sold Out
        </button>
        <a
          href={whatsappLink(`Hi ${SITE_INFO.name}, is ${product.name} coming back in stock?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full border border-[#25D366] text-[#25D366] py-3 text-sm tracking-widest uppercase hover:bg-[#25D366] hover:text-white transition-colors"
        >
          <MessageCircle size={16} /> Ask on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="text-sm text-black/60">Quantity</span>
        <div className="flex items-center border border-black/20">
          <button
            aria-label="Decrease quantity"
            className="px-3 py-1.5"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="px-4 min-w-[2.5rem] text-center">{qty}</span>
          <button
            aria-label="Increase quantity"
            className="px-3 py-1.5"
            onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
          >
            +
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => {
            addItem(
              { id: product.id, slug: product.slug, name: product.name, price: product.price, images: product.images, stock: product.stock },
              qty
            );
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
          className="flex-1 border border-[var(--color-maroon)] text-[var(--color-maroon)] py-3.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon)] hover:text-white transition-colors"
        >
          {added ? "Added ✓" : "Add to Bag"}
        </button>
        <button
          onClick={() => {
            addItem(
              { id: product.id, slug: product.slug, name: product.name, price: product.price, images: product.images, stock: product.stock },
              qty
            );
            router.push("/checkout");
          }}
          className="flex-1 bg-[var(--color-maroon)] text-white py-3.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)] transition-colors"
        >
          Buy Now
        </button>
      </div>

      <a
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full border border-[#25D366] text-[#25D366] py-3 text-sm tracking-widest uppercase hover:bg-[#25D366] hover:text-white transition-colors"
      >
        <MessageCircle size={16} /> Order via WhatsApp
      </a>
    </div>
  );
}
