"use client";

import { useState } from "react";
import { Sparkles, Copy, Check } from "lucide-react";
import { whatsappLink } from "@/lib/site-info";
import type { Enquiry } from "@/lib/types";

export default function AiDraftReplyButton({ enquiry }: { enquiry: Enquiry }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai-draft-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: enquiry.name,
          message: enquiry.message,
          occasion: enquiry.occasion,
          budget: enquiry.budget,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setDraft(data.reply);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    if (!draft) return;
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!draft && !loading && !error) {
    return (
      <button
        onClick={generate}
        className="flex items-center gap-1.5 text-xs text-[var(--color-maroon)] hover:text-[var(--color-maroon-dark)]"
      >
        <Sparkles size={13} />
        AI draft reply
      </button>
    );
  }

  return (
    <div className="mt-2 border border-[var(--color-gold)]/30 bg-[var(--color-cream-card)] p-3 text-sm">
      {loading && <p className="text-black/40">Drafting a reply…</p>}
      {error && <p className="text-[var(--color-maroon)]">{error}</p>}
      {draft && !loading && (
        <>
          <p className="text-black/70 mb-2">{draft}</p>
          <div className="flex gap-3">
            <button
              onClick={copy}
              className="flex items-center gap-1 text-xs text-black/50 hover:text-[var(--color-maroon)]"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <a
              href={whatsappLink(draft)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#25D366] underline underline-offset-4"
            >
              Send on WhatsApp
            </a>
            <button onClick={generate} className="text-xs text-black/40 hover:text-[var(--color-maroon)]">
              Regenerate
            </button>
          </div>
        </>
      )}
    </div>
  );
}
