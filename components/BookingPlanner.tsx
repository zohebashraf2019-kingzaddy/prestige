"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, MessageCircle, RotateCcw, Scissors, User } from "lucide-react";
import { services } from "@/lib/services";
import { barbers } from "@/lib/barbers";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { SectionHead } from "./ui";

const steps = ["Service", "Barber", "Review", "Book"] as const;

export default function BookingPlanner({ presetBarber }: { presetBarber?: string } = {}) {
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberSlug, setBarberSlug] = useState<string | null>(presetBarber ?? null);
  const service = services.find((s) => s.id === serviceId);
  const barber = barbers.find((b) => b.slug === barberSlug);
  const barberChosen = barberSlug !== null;
  const step = !service ? 0 : !barberChosen ? 1 : 2;

  const reset = () => {
    setServiceId(null);
    setBarberSlug(presetBarber ?? null);
  };

  return (
    <section id="book" className="relative overflow-hidden border-y border-white/10 bg-coal py-24 sm:py-36" aria-labelledby="book-title">
      <div className="facets absolute inset-0 opacity-40" aria-hidden />
      <div className="container-x relative">
        <SectionHead
          id="book-title"
          eyebrow="Plan your visit"
          title={["Build your", "appointment."]}
          intro="Pick your service and barber, review the estimate, then lock in your time on SQUIRE — our official booking platform."
        />

        <ol className="mt-12 grid grid-cols-4 gap-2" aria-label="Booking steps">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-col gap-3">
              <span className={`h-[2px] transition-colors duration-500 ${i <= step ? "bg-white" : "bg-white/15"}`} />
              <span className={`font-display text-[11px] uppercase tracking-[0.25em] ${i <= step ? "text-white" : "text-white/35"}`}>
                <span className="text-white/40">0{i + 1}</span> {s}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-12">
            <fieldset>
              <legend className="eyebrow mb-5 text-white">Step 1 — Choose your service</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((s) => {
                  const active = s.id === serviceId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setServiceId(s.id)}
                      className={`group flex items-start justify-between gap-4 border p-5 text-left transition-all ${
                        active ? "border-white bg-white text-ink" : "border-white/15 hover:border-white/50"
                      }`}
                    >
                      <span>
                        <span className="block font-display text-lg uppercase tracking-wide">{s.name}</span>
                        <span className={`mt-1 block text-sm ${active ? "text-ink/60" : "text-white/45"}`}>
                          {s.price} · {s.duration}
                        </span>
                      </span>
                      <span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center border ${active ? "border-ink bg-ink text-white" : "border-white/30"}`}>
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset disabled={!service} className={`transition-opacity ${service ? "opacity-100" : "opacity-35"}`}>
              <legend className="eyebrow mb-5 text-white">Step 2 — Choose your barber</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[...barbers.map((b) => ({ slug: b.slug, name: b.name, photo: b.photo })), { slug: "any", name: "No Preference", photo: "" }].map((b) => {
                  const active = barberSlug === b.slug;
                  return (
                    <button
                      key={b.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBarberSlug(b.slug)}
                      className={`group relative flex flex-col overflow-hidden border text-left transition-all ${
                        active ? "border-white" : "border-white/15 hover:border-white/50"
                      }`}
                    >
                      <span className="relative block aspect-square w-full overflow-hidden bg-charcoal">
                        {b.photo ? (
                          <Image src={b.photo} alt="" fill sizes="200px" className={`origin-bottom scale-[1.35] object-cover object-[center_88%] transition ${active ? "" : "grayscale"}`} />
                        ) : (
                          <span className="grid h-full place-items-center">
                            <User className="h-10 w-10 text-white/40" />
                          </span>
                        )}
                        {active && (
                          <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center bg-white text-ink">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </span>
                      <span className={`px-3 py-3 font-display text-sm uppercase tracking-wide ${active ? "bg-white text-ink" : ""}`}>{b.name}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start" aria-live="polite">
            <div className="border border-white/15 bg-ink/80 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-white">Step 3 — Your summary</p>
                {(service || barberChosen) && (
                  <button type="button" onClick={reset} className="text-white/50 hover:text-white" aria-label="Start over">
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
              </div>
              <dl className="mt-6 space-y-5">
                <SummaryRow icon={<Scissors className="h-4 w-4" />} label="Service" value={service?.name} />
                <SummaryRow
                  icon={<User className="h-4 w-4" />}
                  label="Barber"
                  value={barberSlug === "any" ? "No preference" : barber?.name}
                />
                <SummaryRow icon={<Clock className="h-4 w-4" />} label="Est. duration" value={service?.duration} />
              </dl>
              <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-6">
                <span className="eyebrow">Estimated</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={service?.id ?? "none"}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="font-display text-5xl font-semibold"
                  >
                    {service?.price ?? "—"}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="mt-6">
                {service?.contactOnly ? (
                  <a
                    href={site.links.instagramDM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light w-full"
                    onClick={() => track("social_click", { label: "planner_squeeze_me_in" })}
                  >
                    <MessageCircle className="h-4 w-4" /> Message the Studio
                  </a>
                ) : (
                  <a
                    href={site.links.booking}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={step < 2}
                    onClick={(e) => {
                      if (step < 2) {
                        e.preventDefault();
                        return;
                      }
                      track("booking_click", { label: "planner", service: service?.id ?? "", barber: barberSlug ?? "" });
                    }}
                    className={`btn-light w-full ${step < 2 ? "pointer-events-auto cursor-not-allowed opacity-40" : ""}`}
                  >
                    Step 4 — Continue to SQUIRE <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <p className="mt-4 text-xs leading-relaxed text-white/40">
                  {service?.contactOnly
                    ? "Squeeze Me In appointments are coordinated directly with the studio."
                    : step < 2
                      ? "Choose a service and barber to continue."
                      : `On SQUIRE, select ${barberSlug === "any" ? "any available barber" : barber?.name} and ${service?.name} to see live availability and final pricing.`}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function SummaryRow({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-white/15 text-white/60">{icon}</span>
      <div>
        <dt className="font-display text-[10px] uppercase tracking-[0.25em] text-white/40">{label}</dt>
        <dd className={`mt-0.5 ${value ? "text-white" : "text-white/30"}`}>{value ?? "Not selected"}</dd>
      </div>
    </div>
  );
}
