"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const FEATURED_CATEGORIES = [
  {
    name: "Kanjeevaram",
    image: "/images/products/category-kanjeevaram.svg",
    tagline: "Temple weaves from Tamil Nadu",
  },
  {
    name: "Banarasi",
    image: "/images/products/category-banarasi.svg",
    tagline: "Brocade from the ghats of Varanasi",
  },
  {
    name: "Cotton Sarees",
    image: "/images/products/category-cotton.svg",
    tagline: "Handloom, everyday elegance",
  },
  {
    name: "Lehengas",
    image: "/images/products/category-lehengas.svg",
    tagline: "For the biggest days ahead",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-display text-3xl md:text-4xl">Shop by Weave</h2>
        <Link href="/products" className="text-sm underline underline-offset-4 hover:text-[var(--color-maroon)]">
          View all
        </Link>
      </div>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
      >
        {FEATURED_CATEGORIES.map((cat) => (
          <motion.div key={cat.name} variants={item} whileHover={{ y: -5 }}>
            <Link
              href={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-sm block"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <p className="font-display text-lg">{cat.name}</p>
                <p className="text-xs text-white/75 mt-0.5 hidden md:block">{cat.tagline}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
