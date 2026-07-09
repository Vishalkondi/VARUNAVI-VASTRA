"use server";

import { createClient } from "@/lib/supabase/server";

export type EnquiryFormState = { error?: string; success?: boolean };

export async function submitEnquiry(
  _: EnquiryFormState,
  formData: FormData
): Promise<EnquiryFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !phone || !message) {
    return { error: "Name, phone, and a short message are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").insert({
    name,
    phone,
    email: String(formData.get("email") ?? "").trim() || null,
    occasion: String(formData.get("occasion") ?? "").trim() || null,
    budget: String(formData.get("budget") ?? "").trim() || null,
    message,
  });

  if (error) {
    // Supabase not configured yet — fail gracefully rather than crash the form.
    return { error: "Could not submit right now. Please reach us directly on WhatsApp instead." };
  }

  return { success: true };
}
