"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { upcomingEvents, type StudioEvent } from "@/lib/events";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { InstagramIcon, MaskedLines, Reveal } from "./ui";

export default function EventFeature() {
  const [event, setEvent] = useState<StudioEvent | null>(() => upcomingEvents()[0] ?? null);
  useEffect(() => setEvent(upcomingEvents()[0] ?? null), []);
  if (!event) return null;

  return (
    <section id="event" className="relative overflow-hidden bg-white py-24 text-ink sm:py-32" aria-labelledby="event-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="flex items-center gap-3 font-display text-xs uppercase tracking-mega text-ink/60">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
              </span>
              Happening at Prestige · {event.kicker}
            </p>
          </Reveal>
          <h2 id="event-title" className="h-display mt-6 text-[clamp(3rem,9vw,7.5rem)]">
            <MaskedLines lines={[event.title, <span key="d" className="font-serif font-normal normal-case italic text-ink/50">{event.dateLabel}.</span>]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{event.summary}</p>
            <div className="mt-8 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3">
              {[
                { icon: <CalendarDays className="h-4 w-4" />, k: "Date", v: event.dateLabel },
                { icon: <Clock className="h-4 w-4" />, k: "Time", v: event.timeLabel },
                { icon: <MapPin className="h-4 w-4" />, k: "Where", v: event.location },
              ].map((r) => (
                <div key={r.k} className="bg-white p-5">
                  <p className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.25em] text-ink/50">{r.icon}{r.k}</p>
                  <p className="mt-2 font-display text-lg uppercase">{r.v}</p>
                </div>
              ))}
            </div>
            <ul className="mt-8 space-y-3">
              {event.details.map((d) => (
                <li key={d} className="flex gap-3 text-ink/75">
                  <span className="mt-2.5 h-px w-5 shrink-0 bg-ink" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={site.links.directions} target="_blank" rel="noopener noreferrer" onClick={() => track("directions_click", { label: "event" })} className="btn bg-ink text-white hover:bg-charcoal">
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
              <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" onClick={() => track("social_click", { label: "event_ig" })} className="btn border border-ink/30 hover:border-ink hover:bg-ink hover:text-white">
                <InstagramIcon className="h-4 w-4" /> Updates on Instagram
              </a>
            </div>
            <p className="mt-6 text-sm text-ink/50">
              In collaboration with{" "}
              {event.partners.map((p, i) => (
                <span key={p.name}>
                  {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{p.name}</a> : p.name}
                  {i < event.partners.length - 1 ? " × " : ""}
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-md rotate-[1.5deg] border border-ink/10 bg-white p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] transition-transform duration-700 hover:rotate-0">
            <Image src={event.flyer} alt={event.flyerAlt} width={1028} height={1396} sizes="(min-width:1024px) 420px, 90vw" className="h-auto w-full" />
            {event.price && (
              <span className="absolute -left-4 -top-4 grid h-20 w-20 place-items-center rounded-full bg-ink font-display text-2xl font-semibold text-white">{event.price}</span>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
