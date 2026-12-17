"use client";

import Image from "next/image";
import { LoaderLink } from "./RouteLoader";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { barbers } from "@/lib/barbers";
import { track } from "@/lib/analytics";
import { InstagramIcon, SectionHead } from "./ui";

export default function Barbers() {
  const reduce = useReducedMotion();
  return (
    <section id="barbers" className="relative py-24 sm:py-36" aria-labelledby="barbers-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            id="barbers-title"
            eyebrow="Our barbers"
            title={["The artists", "behind the chair."]}
            intro="Different styles. Shared passion. One commitment to excellence. Tap a barber to see their work, follow them and book."
          />
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {barbers.map((b, i) => (
            <motion.article
              key={b.slug}
              initial={reduce ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <LoaderLink
                href={`/barbers/${b.slug}`}
                label={`Pulling up ${b.name.split(" ")[0]}'s chair`}
                className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                onNavigate={() => track("barber_profile_view", { barber: b.slug })}
                ariaLabel={`View ${b.name}'s profile`}
              >
                <div className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-charcoal">
                  <Image
                    src={b.photo}
                    alt={b.photoAlt}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover object-top grayscale transition-all duration-[1.2s] ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                  <span className="absolute left-3 top-3 font-display sm:left-4 sm:top-4 text-xs tracking-[0.3em] text-white/60">0{i + 1}</span>
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    <h3 className="font-display text-2xl font-semibold uppercase leading-none sm:text-4xl">{b.name}</h3>
                    {b.instagram && <p className="mt-1.5 truncate text-xs text-white/60 sm:mt-2 sm:text-sm">{b.instagram.handle}</p>}
                    <span className="mt-3 flex items-center justify-between border-t border-white/20 pt-3 font-display text-[10px] sm:mt-5 sm:pt-4 sm:text-[11px] uppercase tracking-[0.25em] text-white/80">
                      View Profile
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </LoaderLink>
              {b.instagram && (
                <a
                  href={b.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-2 top-2 grid h-9 w-9 sm:right-4 sm:top-4 sm:h-10 sm:w-10 place-items-center border border-white/20 bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-ink"
                  aria-label={`${b.name} on Instagram (${b.instagram.handle})`}
                  onClick={() => track("social_click", { label: `barber_ig_${b.slug}` })}
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
