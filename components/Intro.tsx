"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLines, Reveal } from "./ui";

const stats = [
  { k: "2022", v: "Established in Reno" },
  { k: "5.0", v: "Google rating · 33 reviews" },
  { k: "4", v: "Barbers behind the chair" },
];

export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <section id="about" className="relative py-24 sm:py-36" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div ref={ref} className="relative order-2 lg:order-1">
          <div className="group relative aspect-[1322/928] overflow-hidden border border-white/10">
            <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0 origin-bottom">
              <Image
                src="/images/team/team-group.webp"
                alt="Daniel, Mikey, Aron and Jaime of Prestige Hair Studio in front of the studio's logo wall"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover object-center grayscale transition duration-1000 group-hover:grayscale-0"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-5 font-serif text-lg italic text-white/90 sm:text-xl">Daniel · Mikey · Aron · Jaime</p>
          </div>
          <div className="absolute -right-3 -top-3 hidden h-28 w-28 border-r border-t border-white/40 lg:block" aria-hidden />
          <div className="absolute -bottom-3 -left-3 hidden h-28 w-28 border-b border-l border-white/40 lg:block" aria-hidden />
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-silver/60" />About the studio</p>
          </Reveal>
          <h2 id="about-title" className="h-display mt-6 text-[clamp(2.6rem,6.5vw,5.5rem)]">
            <MaskedLines lines={["Not just a cut.", <span key="b" className="text-white/40">It&apos;s the experience.</span>]} />
          </h2>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-white/65">
              <p>
                At Prestige Hair Studio, we believe a great haircut is about more than appearance. It&apos;s about confidence, craftsmanship, and the experience you receive from the moment you walk through our doors.
              </p>
              <p>
                Established in 2022 in Reno, Nevada, Prestige Hair Studio brings together talented barbers who are passionate about delivering personalized grooming services, precision haircuts, and exceptional attention to detail.
              </p>
              <p>
                Whether you&apos;re maintaining your signature look, trying something new, or sharing a father-and-son grooming experience, our goal is simple: help you look good, feel good, and leave with confidence.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-3 border-y border-white/10">
              {stats.map((s, i) => (
                <div key={s.k} className={`py-6 ${i ? "border-l border-white/10 pl-4 sm:pl-6" : ""}`}>
                  <dt className="sr-only">{s.v}</dt>
                  <dd className="font-display text-3xl font-semibold sm:text-5xl">{s.k}</dd>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.15em] text-white/45 sm:text-xs">{s.v}</dd>
                </div>
              ))}
            </dl>
            <a href="#experience" className="btn-ghost mt-10">Discover the Prestige Experience</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
