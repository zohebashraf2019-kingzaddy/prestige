"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import type { PortfolioItem } from "@/lib/barbers";
import Lightbox from "./Lightbox";
import { Reveal } from "./ui";

export default function Portfolio({ items, name }: { items: PortfolioItem[]; name: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.src} delay={i * 0.08}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden border border-white/10 bg-charcoal"
              aria-label={`Open ${name} portfolio image ${i + 1}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-black/50 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </Reveal>
        ))}
        {Array.from({ length: Math.max(0, 4 - items.length) }).map((_, i) => (
          <div key={`ph-${i}`} className="facets grid aspect-[4/5] place-items-center border border-dashed border-white/15 p-4 text-center">
            <span className="font-display text-[11px] uppercase tracking-[0.25em] text-white/35">More work<br />coming soon</span>
          </div>
        ))}
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  );
}
