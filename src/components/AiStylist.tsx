"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const STARTER: Message = {
  role: "assistant",
  content:
    "Namaste! I'm your Varunavi stylist. Tell me the occasion and I'll help you find the right weave.",
};

const QUICK_PROMPTS = [
  "Something for a wedding",
  "Everyday office wear",
  "Festive under ₹5,000",
];

export default function AiStylist() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([STARTER]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const send = async (text?: string) => {
    const value = (text ?? input).trim();
    if (!value || loading) return;
    const next = [...messages, { role: "user" as const, content: value }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-stylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply ?? data.error ?? "Something went wrong." },
      ]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            key="trigger"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            onClick={() => setOpen(true)}
            aria-label="Open AI Saree Stylist"
            className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 bg-[var(--color-maroon)] text-white rounded-full px-5 py-3.5 shadow-lg flex items-center gap-2 hover:bg-[var(--color-maroon-dark)] animate-pulse-glow"
          >
            <motion.span
              animate={{ rotate: [0, 15, -10, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
            >
              <Sparkles size={18} className="text-[var(--color-gold-light)]" />
            </motion.span>
            <span className="text-sm tracking-wide">Ask the Stylist</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 w-[92vw] max-w-sm h-[65vh] md:h-[72vh] max-h-[580px] bg-[var(--color-ivory)] border border-black/10 shadow-2xl flex flex-col rounded-md overflow-hidden origin-bottom-right"
          >
            <div className="flex items-center justify-between px-4 py-4 bg-gradient-to-r from-[var(--color-ink)] to-[var(--color-maroon-dark)] text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Sparkles size={15} className="text-[var(--color-gold-light)]" />
                </span>
                <div>
                  <p className="font-display text-sm leading-none">AI Saree Stylist</p>
                  <p className="text-[10px] text-white/50 mt-1">Powered by Varunavi &amp; Claude</p>
                </div>
              </div>
              <button aria-label="Close" onClick={() => setOpen(false)} className="hover:opacity-70">
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-hide">
              <AnimatePresence initial={false}>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed rounded-lg ${
                      m.role === "user"
                        ? "ml-auto bg-[var(--color-maroon)] text-white rounded-br-sm"
                        : "bg-white border border-black/10 rounded-bl-sm"
                    }`}
                  >
                    {m.content}
                  </motion.div>
                ))}
              </AnimatePresence>

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white border border-black/10 rounded-lg rounded-bl-sm w-fit px-3.5 py-3 flex gap-1"
                >
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-black/30"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </motion.div>
              )}

              {messages.length === 1 && !loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap gap-2 pt-2"
                >
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => send(p)}
                      className="text-xs border border-[var(--color-gold)] text-[var(--color-maroon)] px-3 py-1.5 rounded-full hover:bg-[var(--color-gold)] hover:text-white transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            <div className="p-3 border-t border-black/10 flex gap-2 bg-[var(--color-ivory)] shrink-0">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about an occasion, fabric, or color…"
                className="flex-1 border border-black/20 px-3 py-2 text-sm bg-white rounded-sm focus:border-[var(--color-maroon)] outline-none"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => send()}
                disabled={loading}
                aria-label="Send"
                className="bg-[var(--color-maroon)] text-white px-3 py-2 rounded-sm hover:bg-[var(--color-maroon-dark)] disabled:opacity-50"
              >
                <Send size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
