"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHead } from "./ui";

export const faqs = [
  { q: "Do I need an appointment?", a: "Appointments are preferred and can be reserved online through SQUIRE." },
  { q: "Do you accept walk-ins?", a: "Walk-ins may be accommodated depending on barber availability." },
  { q: "Can I choose my barber?", a: "Yes. Customers can select their preferred barber through the booking platform — or choose no preference for the first available chair." },
  { q: "Do you offer children's haircuts?", a: "Yes. Traditional Kids Cuts are available for children ages 8–12." },
  { q: "Do you offer beard grooming?", a: "Yes. Beard trimming and combined haircut and beard services are available." },
  { q: "Can I book outside regular hours?", a: "Special Squeeze Me In appointments may be available before or after hours through direct coordination with the studio." },
  { q: "Where are you located?", a: "1717 Locust St, Reno, NV 89502 — in Reno's Wells Avenue District." },
  { q: "Is the studio wheelchair accessible?", a: "The studio is listed as having a wheelchair-accessible entrance, parking lot, and restroom." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-36" aria-labelledby="faq-title">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead id="faq-title" eyebrow="FAQ" title={["Good", "questions."]} intro="Everything you need to know before your next visit." />
        </div>
        <div className="border-t border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-xl uppercase tracking-wide sm:text-2xl">{f.q}</span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center border transition-colors duration-300 ${isOpen ? "border-white bg-white text-ink" : "border-white/20"}`}>
                      <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-[17px] leading-relaxed text-white/60">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
