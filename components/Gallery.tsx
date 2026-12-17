"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Expand } from "lucide-react";
import { gallery, galleryFilters, type GalleryCategory } from "@/lib/media";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import Lightbox from "./Lightbox";
import { InstagramIcon, Reveal, SectionHead } from "./ui";

const PREVIEW = 6;

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [index, setIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const items = useMemo(() => (filter === "all" ? gallery : gallery.filter((g) => g.category.includes(filter))), [filter]);
  const visible = expanded ? items : items.slice(0, PREVIEW);
  const hidden = items.length - PREVIEW;

  return (
    <section id="gallery" className="relative py-24 sm:py-36" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="gallery-title" eyebrow="Portfolio" title={["The Prestige", <span key="b" className="metal">standard.</span>]} intro="Real cuts from the Prestige chairs. Tap a photo to view it full screen." />
          <Reveal>
            <div role="tablist" aria-label="Filter gallery" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:max-w-lg lg:justify-end">
              {galleryFilters.map((f) => (
                <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => { setFilter(f.id); setExpanded(false); }} className={`chip ${filter === f.id ? "chip-active" : ""}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((g, i) => (
              <motion.button
                layout
                key={g.src}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setIndex(i)}
                className="group relative block aspect-[4/5] w-full overflow-hidden border border-white/10 bg-charcoal"
                aria-label={`Open image: ${g.caption}`}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width:1024px) 33vw, 50vw"
                  className="object-cover object-[center_35%] grayscale-[60%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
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
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {hidden > 0 && (
              <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} className="btn-light">
                {expanded ? "Show less" : `View more — ${hidden} more photo${hidden === 1 ? "" : "s"}`}
                <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
            )}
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
