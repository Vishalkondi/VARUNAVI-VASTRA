import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import StarRating from "@/components/StarRating";
import DeleteReviewButton from "@/components/DeleteReviewButton";
import type { Review } from "@/lib/types";

type ReviewWithProduct = Review & { products: { name: string; slug: string } | null };

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("reviews")
    .select("*, products(name, slug)")
    .order("created_at", { ascending: false });

  const reviews = (data ?? []) as unknown as ReviewWithProduct[];

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Reviews</h1>

      {reviews.length === 0 ? (
        <p className="text-sm text-black/50 border border-black/10 p-6">
          No reviews yet — they&apos;ll appear here as customers post them on product pages.
        </p>
      ) : (
        <div className="border border-black/10 divide-y divide-black/10">
          {reviews.map((r) => (
            <div key={r.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-xs text-black/40">
                    {r.products ? (
                      <Link href={`/products/${r.products.slug}`} className="underline underline-offset-4">
                        {r.products.name}
                      </Link>
                    ) : (
                      "Product removed"
                    )}
                    {" · "}
                    {new Date(r.created_at).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <StarRating rating={r.rating} size={14} />
                  <DeleteReviewButton id={r.id} />
                </div>
              </div>
              <p className="text-sm text-black/70">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
