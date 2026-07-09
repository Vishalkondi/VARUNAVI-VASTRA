"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const SLIDES = [
  {
    image: "/images/products/hero-autumn-weave.svg",
    eyebrow: "The Autumn Weave Edit",
    title: "Six yards.\nA thousand years\nof hands.",
    cta: { label: "Shop the Edit", href: "/products" },
  },
  {
    image: "/images/products/hero-bridal-occasion.svg",
    eyebrow: "Bridal & Occasion",
    title: "Woven for the\ndays you'll\nreplay forever.",
    cta: { label: "Shop Bridal", href: "/products?category=Lehengas" },
  },
  {
    image: "/images/products/hero-everyday-cotton.svg",
    eyebrow: "Everyday Handloom",
    title: "Cotton that\nbreathes with\nevery drape.",
    cta: { label: "Shop Cotton", href: "/products?category=Cotton%20Sarees" },
  },
];

const textContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const textItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500);
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[index];

  return (
    <section className="relative h-[92vh] min-h-[600px] overflow-hidden bg-[var(--color-ink)] text-[var(--color-ivory)]">
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.image}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1, ease: "easeInOut" }, scale: { duration: 5.5, ease: "linear" } }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            variants={textContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="flex flex-col items-center"
          >
            <motion.p
              variants={textItem}
              className="text-[11px] tracking-[0.4em] uppercase text-[var(--color-gold-light)] mb-5"
            >
              {slide.eyebrow}
            </motion.p>
            <motion.h1
              variants={textItem}
              className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.1] whitespace-pre-line"
            >
              {slide.title}
            </motion.h1>
            <motion.div variants={textItem} className="mt-9">
              <Link
                href={slide.cta.href}
                className="inline-block bg-[var(--color-gold)] text-[var(--color-ink)] px-8 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)] transition-colors"
              >
                {slide.cta.label}
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-[var(--color-gold-light)]" : "w-1.5 bg-white/40"
            }`}
          />
        ))}
      </div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/70 text-xs tracking-widest uppercase gap-1"
      >
        Scroll down to see more
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
