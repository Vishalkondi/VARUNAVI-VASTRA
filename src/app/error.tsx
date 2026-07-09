"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">
      <h1 className="font-display text-3xl mb-3">Something tore at the seam</h1>
      <p className="text-black/60 mb-8 max-w-sm">
        We hit an unexpected snag loading this page. Please try again, or head back to the shop.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="bg-[var(--color-maroon)] text-white px-6 py-2.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-black/20 px-6 py-2.5 text-sm tracking-widest uppercase hover:border-black/50"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
