"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import AdminNavLinks from "./AdminNavLinks";
import AdminSignOutButton from "./AdminSignOutButton";

export default function AdminMobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden sticky top-0 z-40 bg-[var(--color-ivory)] border-b border-black/10 flex items-center justify-between px-5 h-16">
      <Link href="/admin" className="font-display text-lg">
        Varunavi <span className="text-xs uppercase tracking-widest text-black/40 font-sans">Admin</span>
      </Link>
      <button aria-label="Open admin menu" onClick={() => setOpen(true)}>
        <Menu size={22} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setOpen(false)}>
          <div
            className="bg-[var(--color-ivory)] w-72 h-full p-6 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-display text-lg">Menu</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <AdminNavLinks onNavigate={() => setOpen(false)} />
            <div className="mt-auto pt-6">
              <AdminSignOutButton />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
