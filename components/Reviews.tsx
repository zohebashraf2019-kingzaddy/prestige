"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, PenLine } from "lucide-react";
import { reviews } from "@/lib/media";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { GoogleIcon, MaskedLines, Reveal, Stars } from "./ui";

export default function Reviews() {
  const [i, setI] = useState(0);
  return (
    <section id="reviews" className="relative border-y border-white/10 bg-coal py-24 sm:py-36" aria-labelledby="reviews-title">
      <div className="container-x grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-silver/60" />Reputation</p>
          </Reveal>
          <h2 id="reviews-title" className="h-display mt-6 text-[clamp(2.8rem,8vw,7rem)]">
            <MaskedLines lines={["Reno trusts", <span key="b" className="metal">Prestige.</span>]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-lg text-white/60">
              Every chair, every client, every detail. See what Reno is saying — and tell us about your experience.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={site.links.google} target="_blank" rel="noopener noreferrer" onClick={() => track("social_click", { label: "read_reviews" })} className="btn-light">
                <GoogleIcon className="h-4 w-4" /> Read Google Reviews
              </a>
              <a href={site.links.googleReview} target="_blank" rel="noopener noreferrer" onClick={() => track("social_click", { label: "write_review" })} className="btn-ghost">
                <PenLine className="h-4 w-4" /> Share Your Experience
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <a
            href={site.links.google}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden border border-white/15 bg-ink p-8 transition hover:border-white/50 sm:p-12"
            aria-label={`${site.rating.value.toFixed(1)} out of 5 stars from ${site.rating.count} Google reviews — open Google Business profile`}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/[0.04] blur-2xl" aria-hidden />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-white/60"><GoogleIcon className="h-4 w-4" /> Google Business</span>
              <ArrowUpRight className="h-5 w-5 text-white/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </div>
            <p className="mt-10 font-display text-[clamp(6rem,16vw,11rem)] font-semibold leading-none">{site.rating.value.toFixed(1)}</p>
            <div className="mt-2 flex items-center gap-4">
              <Stars className="h-6 w-6 text-white" />
              <span className="text-white/50">out of 5</span>
            </div>
            <p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/50">
              Based on {site.rating.count} Google reviews.
            </p>
          </a>
        </Reveal>
      </div>

      {reviews.length > 0 && (
        <div className="container-x mt-16">
          <figure className="border border-white/15 p-8 sm:p-12">
            <Stars className="h-4 w-4 text-white" />
            <blockquote className="mt-6 font-serif text-2xl italic leading-snug sm:text-3xl">&ldquo;{reviews[i].text}&rdquo;</blockquote>
            <figcaption className="mt-6 flex items-center justify-between">
              <span className="font-display uppercase tracking-[0.2em] text-white/70">— {reviews[i].name}</span>
              <span className="flex gap-2">
                <button onClick={() => setI((i - 1 + reviews.length) % reviews.length)} className="grid h-10 w-10 place-items-center border border-white/20" aria-label="Previous review"><ChevronLeft className="h-4 w-4" /></button>
                <button onClick={() => setI((i + 1) % reviews.length)} className="grid h-10 w-10 place-items-center border border-white/20" aria-label="Next review"><ChevronRight className="h-4 w-4" /></button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
