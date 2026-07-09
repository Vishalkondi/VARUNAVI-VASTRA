"use client";

import { useTransition } from "react";
import { deleteReviewAction } from "@/lib/actions/review-moderation";

export default function DeleteReviewButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      className="text-xs underline underline-offset-4 text-[var(--color-maroon)] disabled:opacity-50"
      disabled={isPending}
      onClick={() => {
        if (confirm("Delete this review? This can't be undone.")) {
          startTransition(() => deleteReviewAction(id));
        }
      }}
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
