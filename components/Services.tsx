"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import { pricingNotice, serviceFilters, services, type ServiceCategory } from "@/lib/services";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { Reveal, SectionHead } from "./ui";

export default function Services() {
  const [filter, setFilter] = useState<"all" | ServiceCategory>("all");
  const list = useMemo(
    () => (filter === "all" ? services : services.filter((s) => s.category.includes(filter))),
    [filter]
  );

  return (
    <section id="services" className="relative border-t border-white/10 bg-coal py-24 sm:py-36" aria-labelledby="services-title">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            id="services-title"
            eyebrow="Services & pricing"
            title={["The menu.", <span key="b" className="font-serif font-normal normal-case italic text-white/50">Crafted to order.</span>]}
            intro="Every appointment includes personalized attention, detailed grooming work and the time it takes to get it right."
          />
          <Reveal className="w-full lg:w-auto">
            <div role="tablist" aria-label="Filter services" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:max-w-md lg:justify-end">
              {serviceFilters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`chip ${filter === f.id ? "chip-active" : ""}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-white/10">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((s, i) => (
              <motion.li
                key={s.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border-b border-white/10"
              >
                <div className="absolute inset-0 origin-left scale-x-0 bg-white/[0.03] transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                <div className="relative grid gap-5 py-8 md:grid-cols-[64px_1fr_auto] md:items-center md:gap-8 md:py-10">
                  <span className="font-display text-sm text-white/30">{String(services.indexOf(s) + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl uppercase tracking-wide sm:text-3xl">{s.name}</h3>
                      {s.note && (
                        <span className="border border-white/20 px-2.5 py-1 font-display text-[10px] uppercase tracking-[0.2em] text-silver">{s.note}</span>
                      )}
                    </div>
                    <p className="mt-2 max-w-2xl text-white/55">{s.description}</p>
                  </div>
                  <div className="flex items-center justify-between gap-8 md:justify-end">
                    <div className="text-left md:text-right">
                      <p className="font-display text-3xl font-semibold">{s.price}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-white/45 md:justify-end">
                        <Clock className="h-3.5 w-3.5" /> {s.duration}
                      </p>
                    </div>
                    {s.contactOnly ? (
                      <a
                        href={site.links.instagramDM}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track("social_click", { label: `service_dm_${s.id}` })}
                        className="btn-ghost !px-5 !py-3 !text-[11px]"
                      >
                        <MessageCircle className="h-4 w-4" /> Request
                      </a>
                    ) : (
                      <a
                        href={site.links.booking}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track("booking_click", { label: `service_${s.id}` })}
                        className="btn-light !px-5 !py-3 !text-[11px]"
                        aria-label={`Book ${s.name}`}
                      >
                        Book <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <Reveal>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-white/45">{pricingNotice}</p>
            <a
              href={site.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("booking_click", { label: "view_all_services" })}
              className="btn-ghost shrink-0"
            >
              View All Services <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
