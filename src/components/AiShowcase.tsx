"use client";

import { motion } from "framer-motion";
import { Sparkles, Wand2, MessageSquareText } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Saree Stylist",
    body: "Tell our chat assistant the occasion, budget, or color you have in mind — it recommends real pieces from our collection, instantly.",
  },
  {
    icon: Wand2,
    title: "Complete the Look",
    body: "On every product page, get an AI styling suggestion — blouse pairing, jewelry, occasion tips — plus one complementary piece from our shelves.",
  },
  {
    icon: MessageSquareText,
    title: "Faster Answers",
    body: "Questions about fabric, sizing, or a custom order get answered by AI first, with a real person on WhatsApp whenever you need one.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function AiShowcase() {
  return (
    <section className="relative py-20 overflow-hidden bg-[var(--color-ink)] text-[var(--color-ivory)]">
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--color-gold-light) 0, transparent 45%), radial-gradient(circle at 80% 70%, var(--color-gold-light) 0, transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-[var(--color-gold-light)] mb-3 flex items-center justify-center gap-2">
            <Sparkles size={13} /> Shop Smarter
          </p>
          <h2 className="font-display text-3xl md:text-4xl">Styled by AI, Rooted in Craft</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ y: -6 }}
              className="border border-white/10 bg-white/[0.03] p-7 hover:border-[var(--color-gold)]/50 hover:bg-white/[0.06] transition-colors"
            >
              <motion.div
                whileHover={{ rotate: 12, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-11 h-11 rounded-full bg-[var(--color-gold)]/15 flex items-center justify-center mb-5"
              >
                <f.icon size={19} className="text-[var(--color-gold-light)]" />
              </motion.div>
              <h3 className="font-display text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
