"use client";

import { useState } from "react";
import { Sparkles, RefreshCw } from "lucide-react";

export default function CompleteTheLook({ slug }: { slug: string }) {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);

  const load = async () => {
    setOpened(true);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai-complete-look", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setSuggestion(data.suggestion);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!opened) {
    return (
      <button
        onClick={load}
        className="w-full flex items-center justify-center gap-2 border border-dashed border-[var(--color-gold)] text-[var(--color-maroon)] py-3.5 text-sm tracking-wide hover:bg-[var(--color-gold)]/10 transition-colors"
      >
        <Sparkles size={16} className="text-[var(--color-gold)]" />
        Complete the Look with AI
      </button>
    );
  }

  return (
    <div className="border border-[var(--color-gold)]/40 bg-gradient-to-br from-[var(--color-cream-card)] to-white p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-sm font-display">
          <Sparkles size={15} className="text-[var(--color-gold)]" />
          Complete the Look
        </div>
        {!loading && (
          <button
            onClick={load}
            aria-label="Regenerate suggestion"
            className="text-black/40 hover:text-[var(--color-maroon)]"
          >
            <RefreshCw size={14} />
          </button>
        )}
      </div>

      {loading && (
        <div className="flex gap-1 py-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      )}

      {error && <p className="text-sm text-[var(--color-maroon)]">{error}</p>}

      {suggestion && !loading && (
        <p className="text-sm text-black/70 leading-relaxed whitespace-pre-line">{suggestion}</p>
      )}
    </div>
  );
}
