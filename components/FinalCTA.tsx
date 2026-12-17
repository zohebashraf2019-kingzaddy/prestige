"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Navigation } from "lucide-react";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { MaskedLines } from "./ui";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-white/10 py-32 sm:py-48" aria-labelledby="cta-title">
      <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0">
        <Image src="/images/gallery/studio-hex-lights.webp" alt="" fill sizes="100vw" className="object-cover opacity-25 grayscale" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" aria-hidden />
      <motion.div style={reduce ? undefined : { rotate }} className="pointer-events-none absolute -right-24 top-1/2 hidden w-[520px] -translate-y-1/2 opacity-[0.07] lg:block" aria-hidden>
        <Image src="/brand/monogram-white.png" alt="" width={474} height={460} className="h-auto w-full" />
      </motion.div>

      <div className="container-x relative text-center">
        <h2 id="cta-title" className="h-display text-[clamp(3.4rem,13vw,12rem)]">
          <MaskedLines lines={["Look good.", <span key="2" className="text-white/45">Feel good.</span>, <span key="3" className="metal">Be Prestige.</span>]} />
        </h2>
        <p className="mx-auto mt-8 max-w-md text-lg text-white/60">Your next grooming experience is only one appointment away.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={site.links.booking} target="_blank" rel="noopener noreferrer" onClick={() => track("booking_click", { label: "final_cta" })} className="btn-light">Book Your Appointment</a>
          <a href={site.links.directions} target="_blank" rel="noopener noreferrer" onClick={() => track("directions_click", { label: "final_cta" })} className="btn-ghost"><Navigation className="h-4 w-4" /> Get Directions</a>
        </div>
      </div>
    </section>
  );
}
