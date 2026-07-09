import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Returns true if the current request comes from an authenticated admin.
 * Use inside API routes that shouldn't be callable by anonymous visitors
 * (e.g. AI features that cost money per call and are only meant to be
 * used from the admin dashboard).
 */
export async function isAdminRequest(): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return Boolean(user);
}
