"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Enquiry } from "@/lib/types";

export async function updateEnquiryStatus(id: string, status: Enquiry["status"]) {
  const supabase = await createClient();
  await supabase.from("enquiries").update({ status }).eq("id", id);
  revalidatePath("/admin/enquiries");
}
