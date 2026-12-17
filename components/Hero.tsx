"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { Stars } from "./ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [src, setSrc] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    setSrc(window.matchMedia("(max-width: 767px)").matches ? "/video/hero-mobile.mp4" : "/video/hero.mp4");
  }, [reduce]);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, [src]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink" aria-label="Welcome">
      <motion.div style={reduce ? undefined : { scale, y }} className="absolute inset-0">
        <Image
          src="/video/hero-poster.jpg"
          alt="Barber performing a precision fade in a dark, luxury grooming studio"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {src && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster="/video/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
        )}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75)_100%)]" aria-hidden />

      <motion.div style={reduce ? undefined : { opacity: fade }} className="container-x relative z-10 flex h-full flex-col justify-end pb-24 pt-40 sm:pb-28">
        <motion.p
          className="eyebrow flex items-center gap-4 text-white/80"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <span className="h-px w-10 bg-white/60" aria-hidden /> Est. 2022 <span className="text-white/30">|</span> Reno, Nevada
        </motion.p>

        <h1 className="h-display mt-6 text-[clamp(3.1rem,11vw,10.5rem)]">
          {["More than", "a haircut."].map((l, i) => (
            <span key={l} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.35 + i * 0.12, ease }}
              >
                {l}
              </motion.span>
            </span>
          ))}
          <span className="block overflow-hidden">
            <motion.span
              className="metal block animate-sheen font-serif text-[0.5em] font-normal normal-case italic leading-[1.15] tracking-normal"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, delay: 0.62, ease }}
            >
              The Prestige Experience.
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
        >
          <div className="max-w-xl">
            <p className="text-[17px] leading-relaxed text-white/70 sm:text-lg">
              Precision craftsmanship. Personalized grooming. Unmatched attention to detail. Experience a barbershop where looking good and feeling good go hand in hand.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.links.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
                onClick={() => track("booking_click", { label: "hero" })}
              >
                Reserve Your Appointment
              </a>
              <a href="#barbers" className="btn-ghost">Meet Your Barber</a>
            </div>
          </div>

          <a
            href={site.links.google}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 self-start border border-white/15 bg-black/30 px-5 py-4 backdrop-blur-md transition hover:border-white/40 lg:self-auto"
          >
            <span className="font-display text-4xl font-semibold">{site.rating.value.toFixed(1)}</span>
            <span className="flex flex-col gap-1">
              <Stars className="h-3.5 w-3.5 text-white" />
              <span className="font-display text-[11px] uppercase tracking-[0.2em] text-white/60">
                Google Rating <span className="text-white/30">|</span> Est. 2022 <span className="text-white/30">|</span> Reno, NV
              </span>
            </span>
          </a>
        </motion.div>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 sm:flex"
        aria-label="Scroll to learn more"
      >
        <span className="relative h-9 w-5 rounded-full border border-white/40">
          <span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 animate-scrollDot rounded-full bg-white" />
        </span>
        <span className="font-display text-[10px] uppercase tracking-[0.3em]">Scroll</span>
      </a>
    </section>
  );
}
