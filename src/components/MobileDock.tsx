"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, LayoutGrid, MessageCircle } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { SITE_INFO, whatsappLink } from "@/lib/site-info";
import { useMounted } from "@/lib/use-mounted";

export default function MobileDock() {
  const pathname = usePathname();
  const mounted = useMounted();
  const count = useCartStore((s) => s.count());

  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--color-ivory)] border-t border-black/10 flex items-center justify-around h-16">
      <Link
        href="/"
        className={`flex flex-col items-center gap-1 text-[11px] ${isActive("/") ? "text-[var(--color-maroon)]" : "text-black/60"}`}
      >
        <Home size={19} />
        Home
      </Link>
      <Link
        href="/products"
        className={`flex flex-col items-center gap-1 text-[11px] ${isActive("/products") ? "text-[var(--color-maroon)]" : "text-black/60"}`}
      >
        <LayoutGrid size={19} />
        Shop
      </Link>
      <Link
        href="/cart"
        className={`relative flex flex-col items-center gap-1 text-[11px] ${isActive("/cart") ? "text-[var(--color-maroon)]" : "text-black/60"}`}
      >
        <ShoppingBag size={19} />
        {mounted && count > 0 && (
          <span className="absolute -top-1 right-2 bg-[var(--color-maroon)] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
            {count}
          </span>
        )}
        Cart
      </Link>
      <a
        href={whatsappLink(`Hi ${SITE_INFO.name}, I'd like some help.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-[11px] text-[#25D366]"
      >
        <MessageCircle size={19} />
        Help
      </a>
    </nav>
  );
}
