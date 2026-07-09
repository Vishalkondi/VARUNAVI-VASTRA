"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ShoppingBag, Menu, X, Search, MessageCircle } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { CATEGORIES } from "@/lib/types";
import { SITE_INFO, whatsappLink } from "@/lib/site-info";
import { useMounted } from "@/lib/use-mounted";

export default function Header() {
  const [open, setOpen] = useState(false);
  const mounted = useMounted();
  const count = useCartStore((s) => s.count());

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-ivory)]/95 backdrop-blur border-b border-black/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between h-20">
        <button
          className="md:hidden"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={24} />
        </button>

        <Link href="/" className="flex flex-col items-center">
          <Image src="/logo.png" alt="Varunavi" width={168} height={68} className="h-12 md:h-14 w-auto" priority />
          <span className="hidden md:block text-[10px] tracking-[0.3em] uppercase text-[var(--color-gold)] -mt-1">
            {SITE_INFO.tagline}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {CATEGORIES.slice(0, 4).map((c) => (
            <Link
              key={c}
              href={`/products?category=${encodeURIComponent(c)}`}
              className="hover:text-[var(--color-maroon)] transition-colors"
            >
              {c}
            </Link>
          ))}
          <Link href="/enquiry" className="hover:text-[var(--color-maroon)] transition-colors">
            Custom Order
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={whatsappLink(`Hi ${SITE_INFO.name}, I'd like to know more about your sarees.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="hidden md:block text-[#25D366] hover:opacity-75"
          >
            <MessageCircle size={22} />
          </a>
          <Link href="/products" aria-label="Search products" className="hidden md:block">
            <Search size={20} />
          </Link>
          <Link href="/cart" aria-label="View cart" className="relative">
            <ShoppingBag size={22} />
            {mounted && count > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--color-maroon)] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <div
            className="bg-[var(--color-ivory)] w-72 h-full p-6 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Image src="/logo.png" alt="Varunavi" width={100} height={40} className="h-9 w-auto" />
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={24} />
              </button>
            </div>
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/products?category=${encodeURIComponent(c)}`}
                onClick={() => setOpen(false)}
                className="text-lg font-display"
              >
                {c}
              </Link>
            ))}
            <Link href="/enquiry" onClick={() => setOpen(false)} className="text-lg font-display">
              Custom Order
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
