import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminSignOutButton from "@/components/AdminSignOutButton";
import AdminNavLinks from "@/components/AdminNavLinks";
import AdminMobileNav from "@/components/AdminMobileNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // The /admin/login page itself renders through this layout too, so only
  // gate when there's genuinely no session — proxy.ts handles the redirect,
  // this is a defense-in-depth check for direct server renders.
  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--color-ivory)]">
      <AdminMobileNav />

      <aside className="w-64 shrink-0 border-r border-black/10 p-6 hidden md:flex md:flex-col">
        <Link href="/admin" className="font-display text-xl block mb-10">
          Varunavi Vastra
          <span className="block text-xs tracking-widest uppercase text-black/40 font-sans mt-1">
            Admin
          </span>
        </Link>
        <AdminNavLinks />
        <div className="mt-auto pt-10">
          <AdminSignOutButton />
        </div>
      </aside>

      <div className="flex-1 p-5 md:p-10 min-w-0">{children}</div>
    </div>
  );
}
