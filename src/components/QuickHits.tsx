"use client";

import Image from "next/image";
import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const REELS = [
  "/images/products/reel-1.svg",
  "/images/products/reel-2.svg",
  "/images/products/reel-3.svg",
  "/images/products/reel-4.svg",
  "/images/products/reel-5.svg",
];

export default function QuickHits() {
  const [mutedIndex, setMutedIndex] = useState<Record<number, boolean>>({});

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="font-display text-3xl md:text-4xl text-center mb-10">Quick Hits</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto px-5 md:px-8 pb-4 snap-x snap-mandatory scrollbar-hide">
        {REELS.map((src, i) => {
          const muted = mutedIndex[i] ?? true;
          return (
            <div
              key={i}
              className="relative w-[42%] sm:w-[26%] md:w-[19%] shrink-0 aspect-[9/16] snap-start bg-[var(--color-cream-card)] overflow-hidden"
            >
              <Image src={src} alt="Styling reel" fill sizes="20vw" className="object-cover" />
              <button
                aria-label={muted ? "Unmute" : "Mute"}
                onClick={() => setMutedIndex((m) => ({ ...m, [i]: !muted }))}
                className="absolute bottom-3 right-3 bg-black/50 text-white rounded-full p-1.5"
              >
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
            </div>
          );
        })}
      </div>
      <p className="text-center text-xs text-black/40 mt-2 px-5">
        Drape tutorials & styling reels — swap in real video clips any time.
      </p>
    </section>
  );
}
