"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { MaskedLines, Reveal } from "./ui";

/** Compact booking call-out. Pricing and live availability live on SQUIRE. */
export default function BookingBand({ id = "services", barberName }: { id?: string; barberName?: string }) {
  const first = barberName?.split(" ")[0];
  return (
    <section id={id} className="relative overflow-hidden border-y border-white/10 bg-coal py-24 sm:py-32" aria-labelledby={`${id}-title`}>
      <div className="facets absolute inset-0 opacity-40" aria-hidden />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-silver/60" />Services & booking</p>
          </Reveal>
          <h2 id={`${id}-title`} className="h-display mt-6 text-[clamp(2.6rem,7vw,6rem)]">
            <MaskedLines
              lines={[
                first ? `Book with ${first}.` : "Your chair is waiting.",
                <span key="b" className="font-serif font-normal normal-case italic text-white/50">Reserve in seconds.</span>,
              ]}
            />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/60">
              See every service, live availability and current pricing on SQUIRE — our official booking platform.
              {first ? ` Select ${first} when you book.` : " Choose your barber or the first available chair."}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Services offered">
              {services.map((s) => (
                <li key={s.id} className="border border-white/15 px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.2em] text-white/70">
                  {s.name.replace("Traditional ", "")}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="flex flex-col gap-3 lg:items-end">
            <a
              href={site.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("booking_click", { label: first ? `band_${first}` : "band" })}
              className="btn-light w-full !py-5 !text-sm lg:w-auto lg:min-w-[340px]"
            >
              {first ? `Book with ${first}` : "Book Your Appointment"} <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={site.links.instagramDM}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { label: "band_squeeze_me_in" })}
              className="btn-ghost w-full lg:w-auto lg:min-w-[340px]"
            >
              <MessageCircle className="h-4 w-4" /> Before / after hours? Message us
            </a>
            <p className="mt-2 text-sm text-white/40 lg:text-right">Appointments preferred · Walk-ins subject to availability</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
