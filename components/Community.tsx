"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Backpack, Coffee, HeartHandshake, Plus, Scissors, Sparkles } from "lucide-react";
import { communityPhotos } from "@/lib/media";
import { site } from "@/lib/site";
import { upcomingEvents } from "@/lib/events";
import Lightbox from "./Lightbox";
import { InstagramIcon, MaskedLines, Reveal } from "./ui";

const highlights = [
  { icon: Scissors, t: "Community haircuts" },
  { icon: Backpack, t: "Free backpacks & school supplies" },
  { icon: Coffee, t: "Local business collaborations" },
  { icon: HeartHandshake, t: "Supporting Reno's youth" },
  { icon: Sparkles, t: "A confident start to the school year" },
];

export default function Community() {
  const [index, setIndex] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const next = upcomingEvents()[0];

  return (
    <section id="community" className="relative overflow-hidden border-t border-white/10 py-24 sm:py-36" aria-labelledby="community-title">
      <div className="facets absolute inset-0 opacity-50" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-silver/60" />Community</p>
            </Reveal>
            <h2 id="community-title" className="h-display mt-6 text-[clamp(2.6rem,6.5vw,5.6rem)]">
              <MaskedLines lines={["More than a barbershop.", <span key="b" className="text-white/40">Part of the community.</span>]} />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:pt-14">
            <p className="text-lg leading-relaxed text-white/65">
              At Prestige Hair Studio, our commitment goes beyond the chair. We believe in supporting our community, creating meaningful connections, and giving back to the people who make Reno special.
            </p>
          </Reveal>
        </div>

        {/* Back to school feature */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <button type="button" onClick={() => setIndex(0)} className="group relative block aspect-square w-full overflow-hidden border border-white/10" aria-label="Open back-to-school event photos">
              <Image src={communityPhotos[0].src} alt={communityPhotos[0].alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition duration-[1.4s] group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 border border-white/30 bg-black/40 px-3 py-1.5 font-display text-[11px] uppercase tracking-[0.25em] backdrop-blur">Back-to-School Event</span>
            </button>
          </Reveal>
          <div>
            <Reveal>
              <h3 className="font-display text-4xl uppercase leading-none sm:text-5xl">Back-to-school,<br /><span className="font-serif normal-case italic text-white/60">the Prestige way.</span></h3>
              <p className="mt-6 leading-relaxed text-white/60">
                The studio opened its doors to the community, partnering with local businesses and creators to help students get ready for the school year — fresh cuts in the chairs, coffee out front and backpacks loaded with supplies for the kids.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-px">
              {highlights.map((h, i) => (
                <Reveal key={h.t} delay={i * 0.05}>
                  <li className="flex items-center gap-4 border-b border-white/10 py-4">
                    <h.icon className="h-5 w-5 text-silver" aria-hidden />
                    <span className="font-display uppercase tracking-wide">{h.t}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {/* Partners */}
        <div className="mt-20">
          <Reveal><p className="eyebrow">Featured community partners</p></Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {site.partners.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col justify-between gap-10 border border-white/15 bg-ink/60 p-7 backdrop-blur transition hover:border-white/60 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-3xl uppercase sm:text-4xl">{p.name}</h4>
                      <p className="mt-1 text-sm text-white/50">{p.handle}</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center border border-white/20 transition group-hover:bg-white group-hover:text-ink">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="leading-relaxed text-white/65">{p.contribution}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Event gallery */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {communityPhotos.slice(1, 6).map((p, i) => (
            <Reveal key={p.src} delay={(i % 4) * 0.06} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <button type="button" onClick={() => setIndex(i + 1)} className="group relative block aspect-square w-full overflow-hidden border border-white/10" aria-label={`Open photo: ${p.alt}`}>
                <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "50vw" : "25vw"} className="object-cover grayscale-[40%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              </button>
            </Reveal>
          ))}
        </div>

        {/* Future events */}
        <div className="mt-12 border border-white/15">
          <button
            type="button"
            onClick={() => setMore((v) => !v)}
            aria-expanded={more}
            aria-controls="future-events"
            className="flex w-full items-center justify-between gap-4 p-6 text-left font-display uppercase tracking-wide sm:p-8"
          >
            <span className="text-xl sm:text-2xl">Upcoming & future community events</span>
            <Plus className={`h-6 w-6 shrink-0 transition-transform duration-300 ${more ? "rotate-45" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {more && (
              <motion.div id="future-events" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="grid gap-6 border-t border-white/10 p-6 sm:p-8 md:grid-cols-2">
                  {next ? (
                    <a href="#event" className="group border border-white/15 p-6 hover:border-white/50">
                      <p className="eyebrow">{next.dateLabel} · {next.timeLabel}</p>
                      <p className="mt-3 font-display text-2xl uppercase">{next.title}</p>
                      <p className="mt-2 text-sm text-white/55">{next.summary}</p>
                    </a>
                  ) : null}
                  <div className="border border-dashed border-white/20 p-6">
                    <p className="eyebrow">More coming soon</p>
                    <p className="mt-3 text-white/60">Want to collaborate on a community event? Reach out through the contact form or message us on Instagram.</p>
                    <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-white">
                      <InstagramIcon className="h-4 w-4" /> Stay updated
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Lightbox items={communityPhotos} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}
