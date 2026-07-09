"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "The zari work on my Kanjeevaram was even richer in person. Draped beautifully for my sister's wedding.",
    name: "Priya R.",
    city: "Pune",
  },
  {
    quote:
      "Ordered a bulk set of kurta sets for a family function — the team coordinated everything over WhatsApp.",
    name: "Anjali M.",
    city: "Hyderabad",
  },
  {
    quote:
      "Handloom cotton that actually breathes in summer. My go-to for everyday office sarees now.",
    name: "Kavita S.",
    city: "Bengaluru",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Testimonials() {
  return (
    <section className="bg-[var(--color-ivory)] py-20 border-t border-black/5">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[11px] tracking-[0.35em] uppercase text-[var(--color-gold)] mb-3"
        >
          From our customers
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl md:text-4xl text-center mb-12"
        >
          Worn &amp; Loved
        </motion.h2>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((t) => (
            <motion.figure key={t.name} variants={item} className="border-t-2 border-[var(--color-gold)] pt-5">
              <blockquote className="text-black/70 leading-relaxed text-[15px]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-medium">{t.name}</span>
                <span className="text-black/40"> · {t.city}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
