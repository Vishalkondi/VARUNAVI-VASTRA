"use client";

import { useActionState, useState } from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle2 } from "lucide-react";
import { submitReview, type ReviewFormState } from "@/lib/actions/reviews";
import StarRating from "./StarRating";
import type { Review } from "@/lib/types";

function timeAgo(iso: string): string {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

export default function ProductReviews({
  productId,
  productSlug,
  reviews,
  average,
  count,
}: {
  productId: string;
  productSlug: string;
  reviews: Review[];
  average: number;
  count: number;
}) {
  const boundAction = submitReview.bind(null, productId, productSlug);
  const [state, formAction, pending] = useActionState<ReviewFormState, FormData>(boundAction, {});
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="mt-24 max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="font-display text-2xl">Reviews</h2>
        {count > 0 && (
          <div className="flex items-center gap-2">
            <StarRating rating={average} />
            <span className="text-sm text-black/50">
              {average.toFixed(1)} · {count} {count === 1 ? "review" : "reviews"}
            </span>
          </div>
        )}
      </div>

      {reviews.length > 0 ? (
        <div className="space-y-6 mb-10">
          {reviews.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border-b border-black/10 pb-6"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-medium text-sm">{r.name}</span>
                <span className="text-xs text-black/40">{timeAgo(r.created_at)}</span>
              </div>
              <StarRating rating={r.rating} size={13} />
              <p className="text-sm text-black/70 mt-2 leading-relaxed">{r.comment}</p>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-black/50 mb-10">No reviews yet — be the first to share yours.</p>
      )}

      {state.success ? (
        <div className="flex items-center gap-2 text-sm text-[var(--color-bottle)] bg-[var(--color-bottle)]/5 border border-[var(--color-bottle)]/20 px-4 py-3">
          <CheckCircle2 size={16} />
          Thank you — your review has been posted.
        </div>
      ) : (
        <form action={formAction} className="border border-black/10 p-6 space-y-4">
          <h3 className="font-display text-lg">Write a review</h3>

          <div>
            <label className="block text-sm mb-1.5">Your rating</label>
            <div className="flex gap-1" onMouseLeave={() => setHoverRating(0)}>
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => setHoverRating(i)}
                  onClick={() => setRating(i)}
                  aria-label={`Rate ${i} stars`}
                >
                  <Star
                    size={22}
                    className={
                      i <= (hoverRating || rating)
                        ? "fill-[var(--color-gold)] text-[var(--color-gold)]"
                        : "text-black/20"
                    }
                  />
                </button>
              ))}
            </div>
            <input type="hidden" name="rating" value={rating} />
          </div>

          <div>
            <label className="block text-sm mb-1.5">Your name *</label>
            <input name="name" required className="w-full border border-black/20 px-4 py-2.5" />
          </div>

          <div>
            <label className="block text-sm mb-1.5">Your review *</label>
            <textarea
              name="comment"
              required
              rows={3}
              placeholder="How was the fabric, fit, and finish?"
              className="w-full border border-black/20 px-4 py-2.5"
            />
          </div>

          {state.error && <p className="text-sm text-[var(--color-maroon)]">{state.error}</p>}

          <button
            disabled={pending}
            className="bg-[var(--color-maroon)] text-white px-6 py-2.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)] disabled:opacity-50"
          >
            {pending ? "Posting…" : "Post Review"}
          </button>
        </form>
      )}
    </div>
  );
}
