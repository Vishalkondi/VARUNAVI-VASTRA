"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { formatINR } from "@/lib/types";
import { useMounted } from "@/lib/use-mounted";

export default function CartPage() {
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl px-5 py-24 text-center"
      >
        <h1 className="font-display text-3xl mb-4">Your bag is empty</h1>
        <p className="text-black/60 mb-8">Time to find a saree worth remembering.</p>
        <Link
          href="/products"
          className="inline-block bg-[var(--color-maroon)] text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)]"
        >
          Browse Collection
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 md:px-8 py-14">
      <h1 className="font-display text-3xl mb-10">Your Bag</h1>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 divide-y divide-black/10">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, x: -40, transition: { duration: 0.25 } }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="py-6 flex gap-5 overflow-hidden"
              >
                <div className="relative w-24 h-32 shrink-0 bg-[var(--color-cream-card)]">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between">
                    <Link href={`/products/${item.product.slug}`} className="font-display text-lg hover:text-[var(--color-maroon)]">
                      {item.product.name}
                    </Link>
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      aria-label="Remove item"
                      onClick={() => removeItem(item.product.id)}
                      className="text-black/40 hover:text-[var(--color-maroon)]"
                    >
                      <Trash2 size={18} />
                    </motion.button>
                  </div>
                  <p className="text-sm text-black/50 mt-1">{formatINR(item.product.price)} each</p>
                  <div className="mt-auto flex items-center gap-3">
                    <div className="flex items-center border border-black/20">
                      <button
                        className="px-3 py-1"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="px-3">{item.quantity}</span>
                      <button
                        className="px-3 py-1"
                        onClick={() =>
                          updateQuantity(item.product.id, Math.min(item.product.stock, item.quantity + 1))
                        }
                      >
                        +
                      </button>
                    </div>
                    <span className="ml-auto font-medium">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="border border-black/10 p-6 h-fit sticky top-28">
          <h2 className="font-display text-xl mb-5">Order Summary</h2>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-black/60">Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <span className="text-black/60">Shipping</span>
            <span>{subtotal > 199900 ? "Free" : formatINR(9900)}</span>
          </div>
          <div className="flex justify-between font-semibold text-base border-t border-black/10 pt-4 mb-6">
            <span>Total</span>
            <span>{formatINR(subtotal > 199900 ? subtotal : subtotal + 9900)}</span>
          </div>
          <Link
            href="/checkout"
            className="block text-center bg-[var(--color-maroon)] text-white py-3.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)]"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
