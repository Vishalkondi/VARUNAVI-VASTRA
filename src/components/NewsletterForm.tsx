"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      className="flex max-w-md mx-auto"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        setEmail("");
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="flex-1 bg-transparent border border-white/25 px-4 py-2.5 text-sm placeholder:text-white/40 focus:border-[var(--color-gold-light)] outline-none"
      />
      <button className="bg-[var(--color-gold)] text-[var(--color-ink)] px-6 py-2.5 text-xs tracking-widest uppercase hover:bg-[var(--color-gold-light)] transition-colors">
        {done ? "Subscribed ✓" : "Subscribe"}
      </button>
    </form>
  );
}
