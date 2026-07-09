import { createClient, createAdminClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Review } from "@/lib/types";

// Demo reviews shown out-of-the-box for the placeholder catalog. Keyed by the
// placeholder product id (see PLACEHOLDER_PRODUCTS in data/products.ts).
const PLACEHOLDER_REVIEWS: Record<string, Review[]> = {
  "1": [
    {
      id: "r1", product_id: "1", name: "Priya R.", rating: 5,
      comment: "The zari work was even richer in person. Draped beautifully for my sister's wedding.",
      created_at: new Date(Date.now() - 12 * 86400000).toISOString(),
    },
    {
      id: "r2", product_id: "1", name: "Meera S.", rating: 4,
      comment: "Gorgeous saree, slightly heavier than expected but the finish is excellent.",
      created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    },
  ],
  "2": [
    {
      id: "r3", product_id: "2", name: "Anjali M.", rating: 5,
      comment: "The gold booti work catches the light so well. Received so many compliments.",
      created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
    },
  ],
  "3": [
    {
      id: "r4", product_id: "3", name: "Kavita S.", rating: 5,
      comment: "Handloom cotton that actually breathes in summer. My go-to for office wear now.",
      created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    },
  ],
  "4": [
    {
      id: "r5", product_id: "4", name: "Ritu P.", rating: 4,
      comment: "Lovely sequin work, ready to wear straight out of the box.",
      created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    },
  ],
  "5": [
    {
      id: "r6", product_id: "5", name: "Sneha K.", rating: 5,
      comment: "Wore this for my reception — the zardozi detailing is stunning in photos.",
      created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    },
  ],
  "6": [],
};

export async function getReviewsForProduct(productId: string): Promise<Review[]> {
  if (!isSupabaseConfigured()) return PLACEHOLDER_REVIEWS[productId] ?? [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as Review[];
}

export function reviewStats(reviews: Review[]): { count: number; average: number } {
  if (reviews.length === 0) return { count: 0, average: 0 };
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return { count: reviews.length, average: Math.round((sum / reviews.length) * 10) / 10 };
}

/**
 * Get review stats for many products at once (used on catalog/listing pages).
 * Falls back to placeholder data when Supabase isn't configured.
 */
export async function getReviewStatsForProducts(
  productIds: string[]
): Promise<Record<string, { count: number; average: number }>> {
  if (!isSupabaseConfigured()) {
    const out: Record<string, { count: number; average: number }> = {};
    for (const id of productIds) {
      out[id] = reviewStats(PLACEHOLDER_REVIEWS[id] ?? []);
    }
    return out;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("product_id, rating")
    .in("product_id", productIds);
  if (error || !data) return {};
  const grouped: Record<string, number[]> = {};
  for (const row of data as { product_id: string; rating: number }[]) {
    grouped[row.product_id] = grouped[row.product_id] ?? [];
    grouped[row.product_id].push(row.rating);
  }
  const out: Record<string, { count: number; average: number }> = {};
  for (const [id, ratings] of Object.entries(grouped)) {
    const sum = ratings.reduce((a, b) => a + b, 0);
    out[id] = { count: ratings.length, average: Math.round((sum / ratings.length) * 10) / 10 };
  }
  return out;
}

export async function getAllReviews(): Promise<Review[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as Review[];
}

export async function deleteReview(id: string) {
  if (!isSupabaseConfigured()) return;
  const supabase = createAdminClient();
  await supabase.from("reviews").delete().eq("id", id);
}
