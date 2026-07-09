"use client";

import { motion } from "framer-motion";
import { Truck, Sparkles, Leaf, ShieldCheck, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/lib/site-info";

const BADGES = [
  { icon: Truck, label: SITE_INFO.shipping },
  { icon: Sparkles, label: "Handwoven & Handcrafted" },
  { icon: Leaf, label: "Pure Fabrics" },
  { icon: ShieldCheck, label: "Quality Checked" },
  { icon: MessageCircle, label: "WhatsApp Support" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function TrustBadges() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className="border-y border-black/5 bg-[var(--color-cream-card)]"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {BADGES.map((b) => (
          <motion.div key={b.label} variants={item} className="flex flex-col items-center text-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[var(--color-maroon)]/10 flex items-center justify-center">
              <b.icon size={17} className="text-[var(--color-maroon)]" />
            </div>
            <p className="text-xs text-black/60 leading-tight">{b.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
