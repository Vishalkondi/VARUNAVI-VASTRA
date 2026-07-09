"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { SITE_INFO } from "@/lib/site-info";

// NEXT_PUBLIC_ vars are inlined at build time, so this is safe to read in a client component.
const SUPABASE_CONFIGURED = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!SUPABASE_CONFIGURED) return;
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <form onSubmit={handleLogin} className="w-full max-w-sm border border-black/10 p-8">
        <h1 className="font-display text-2xl mb-1 text-center">{SITE_INFO.name}</h1>
        <p className="text-center text-sm text-black/50 mb-8">Store administration</p>

        {!SUPABASE_CONFIGURED ? (
          <p className="text-sm text-[var(--color-maroon)] bg-[var(--color-maroon)]/5 border border-[var(--color-maroon)]/20 p-3">
            The admin dashboard needs a Supabase project connected. Add{" "}
            <code className="text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
            <code className="text-xs">.env.local</code> — see the README for setup steps.
          </p>
        ) : (
          <>
            <label className="block text-sm mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-black/20 px-4 py-2.5 mb-4"
            />

            <label className="block text-sm mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-black/20 px-4 py-2.5 mb-6"
            />

            {error && <p className="text-sm text-[var(--color-maroon)] mb-4">{error}</p>}

            <button
              disabled={loading}
              className="w-full bg-[var(--color-maroon)] text-white py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)] disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>

            <p className="text-xs text-black/40 mt-6 text-center">
              Admin accounts are created in the Supabase dashboard under Authentication → Users.
            </p>
          </>
        )}
      </form>
    </div>
  );
}
