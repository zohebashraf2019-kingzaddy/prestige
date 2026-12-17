"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import { gallery, galleryFilters, type GalleryCategory } from "@/lib/media";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import Lightbox from "./Lightbox";
import { InstagramIcon, Reveal, SectionHead } from "./ui";

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [index, setIndex] = useState<number | null>(null);
  const items = useMemo(() => (filter === "all" ? gallery : gallery.filter((g) => g.category.includes(filter))), [filter]);

  return (
    <section id="gallery" className="relative py-24 sm:py-36" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="gallery-title" eyebrow="Portfolio" title={["The Prestige", <span key="b" className="metal">standard.</span>]} intro="Real cuts from the Prestige chairs. Tap any photo to view it full screen." />
          <Reveal>
            <div role="tablist" aria-label="Filter gallery" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:max-w-lg lg:justify-end">
              {galleryFilters.map((f) => (
                <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} className={`chip ${filter === f.id ? "chip-active" : ""}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 columns-2 gap-3 sm:gap-4 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.button
                layout
                key={g.src}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setIndex(i)}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden border border-white/10 bg-charcoal sm:mb-4"
                aria-label={`Open image: ${g.caption}`}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="h-auto w-full grayscale-[60%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                  loading="lazy"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-left font-display text-xs uppercase tracking-[0.2em]">{g.caption}</span>
                  <Expand className="h-4 w-4 shrink-0" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <div className="mt-12 flex justify-center">
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" onClick={() => track("social_click", { label: "gallery_follow" })} className="btn-ghost">
              <InstagramIcon className="h-4 w-4" /> Follow Our Work on Instagram
            </a>
          </div>
        </Reveal>
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}
