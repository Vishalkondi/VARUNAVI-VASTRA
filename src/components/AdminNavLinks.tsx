"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/", label: "View storefront" },
];

export default function AdminNavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="space-y-1 text-sm">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={`block px-3 py-2 rounded transition-colors ${
            pathname === link.href
              ? "bg-[var(--color-maroon)] text-white"
              : "hover:bg-black/5"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
