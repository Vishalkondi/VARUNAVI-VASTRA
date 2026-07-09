"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SITE_INFO } from "@/lib/site-info";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence initial={false}>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[var(--color-ink)] text-[var(--color-ivory)] overflow-hidden"
        >
          <div className="relative mx-auto max-w-7xl px-10 py-2.5 text-center text-xs tracking-wide">
            <span className="text-[var(--color-gold-light)] font-medium">{SITE_INFO.shipping}.</span>{" "}
            Custom &amp; bulk orders welcome — message us on WhatsApp at {SITE_INFO.phone}.
            <button
              onClick={() => setDismissed(true)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
