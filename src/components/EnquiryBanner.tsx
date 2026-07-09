"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function EnquiryBanner() {
  return (
    <section className="bg-[var(--color-bottle)] text-[var(--color-ivory)] py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
      >
        <div>
          <h2 className="font-display text-2xl md:text-3xl mb-2">
            Didn&apos;t find quite the right one?
          </h2>
          <p className="text-white/70 text-sm max-w-md">
            Tell us the occasion, fabric, or color you have in mind — we take custom and bulk
            orders for weddings, festivals, and events.
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="shrink-0">
          <Link
            href="/enquiry"
            className="block bg-[var(--color-gold)] text-[var(--color-ink)] px-7 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)] transition-colors"
          >
            Send an Enquiry
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
