"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type ReviewFormState = { error?: string; success?: boolean };

export async function submitReview(
  productId: string,
  productSlug: string,
  _: ReviewFormState,
  formData: FormData
): Promise<ReviewFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const rating = Number(formData.get("rating") ?? 0);
  const comment = String(formData.get("comment") ?? "").trim();

  if (!name || !comment || rating < 1 || rating > 5) {
    return { error: "Please add your name, a rating, and a short comment." };
  }

  if (!isSupabaseConfigured()) {
    return {
      error:
        "Reviews aren't connected to a database yet — this is placeholder data. Connect Supabase to accept real reviews.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("reviews").insert({
    product_id: productId,
    name,
    rating,
    comment,
  });

  if (error) {
    return { error: "Could not submit your review right now. Please try again." };
  }

  revalidatePath(`/products/${productSlug}`);
  return { success: true };
}
