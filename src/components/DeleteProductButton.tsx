"use client";

import { useTransition } from "react";
import { deleteProduct } from "@/lib/actions/products";

export default function DeleteProductButton({ productId }: { productId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      className="underline underline-offset-4 text-[var(--color-maroon)] disabled:opacity-50"
      disabled={isPending}
      onClick={() => {
        if (confirm("Delete this product? This can't be undone.")) {
          startTransition(() => deleteProduct(productId));
        }
      }}
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
