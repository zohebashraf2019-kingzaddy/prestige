"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { reels, type Reel } from "@/lib/media";
import { site } from "@/lib/site";
import { InstagramIcon, SectionHead } from "./ui";

export default function Reels() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-coal py-24 sm:py-32" aria-labelledby="reels-title">
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHead id="reels-title" eyebrow="On the floor" title={["Inside", "the studio."]} />
        <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost self-start md:self-auto">
          <InstagramIcon className="h-4 w-4" /> {site.links.instagramHandle}
        </a>
      </div>
      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-12">
        {reels.map((r) => (
          <ReelCard key={r.id} reel={r} />
        ))}
        <span className="w-1 shrink-0" aria-hidden />
      </div>
    </section>
  );
}

function ReelCard({ reel }: { reel: Reel }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          if (!reduce) ref.current?.play().catch(() => {});
        } else ref.current?.pause();
      },
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="group relative aspect-[9/16] w-[72vw] max-w-[320px] shrink-0 snap-center overflow-hidden border border-white/10 bg-charcoal sm:w-[300px]">
      <video
        ref={ref}
        src={load ? reel.src : undefined}
        poster={reel.poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        controls={false}
        className="h-full w-full object-cover"
        aria-label={reel.title}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <span className="font-display text-sm uppercase leading-tight tracking-wide">{reel.title}</span>
        <button
          type="button"
          onClick={() => {
            const v = ref.current;
            if (!v) return;
            setMuted((m) => !m);
            v.play().catch(() => {});
          }}
          className="pointer-events-auto grid h-9 w-9 shrink-0 place-items-center border border-white/30 bg-black/40 backdrop-blur hover:bg-white hover:text-ink"
          aria-label={muted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </figcaption>
    </figure>
  );
}
