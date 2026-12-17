"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { upcomingEvents } from "@/lib/events";
import { track } from "@/lib/analytics";
import { InstagramIcon, FacebookIcon } from "./ui";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [event, setEvent] = useState<ReturnType<typeof upcomingEvents>[number] | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    setEvent(upcomingEvents()[0] ?? null);
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {event && (
          <Link
            href="/#event"
            className={`group block overflow-hidden border-b border-white/10 bg-white text-ink transition-[max-height] duration-500 ${
              scrolled ? "max-h-0" : "max-h-12"
            }`}
          >
            <div className="container-x flex items-center justify-center gap-3 py-2 text-center font-display text-[11px] uppercase tracking-[0.22em] sm:text-xs">
              <span className="hidden h-1.5 w-1.5 animate-pulse rounded-full bg-ink sm:inline-block" aria-hidden />
              <span>
                {event.title} · {event.dateLabel} · {event.timeLabel}
                <span className="hidden sm:inline"> — limited collab long sleeve, fewer than 24 made</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        )}
        <div
          className={`transition-all duration-500 ${
            solid ? "border-b border-white/10 bg-ink/90 backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent"
          }`}
        >
          <nav className="container-x flex h-[76px] items-center justify-between gap-6" aria-label="Main">
            <Link href="/#top" className="relative flex items-center gap-3" aria-label="Prestige Hair Studio home" onClick={() => setOpen(false)}>
              <Image src="/brand/logo-white-600.png" alt="Prestige Hair Studio" width={600} height={503} className="h-12 w-auto sm:h-14" priority />
            </Link>

            <ul className="hidden items-center gap-7 xl:flex">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative py-2 font-display text-[12px] uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href={site.links.booking}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("booking_click", { label: "nav" })}
                className="btn-light hidden !py-3 !text-[12px] sm:inline-flex"
              >
                Book Now
              </a>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center border border-white/20 text-white xl:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
          <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-white/70" aria-hidden />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="facets fixed inset-0 z-40 flex flex-col overflow-y-auto pt-[110px] xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="container-x flex flex-col">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  className="border-b border-white/10"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-display text-[2rem] uppercase leading-none tracking-tight text-white"
                  >
                    {item.label}
                    <span className="font-sans text-xs text-white/30">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-x mt-auto flex flex-col gap-4 pb-28 pt-10">
              <a href={site.links.booking} target="_blank" rel="noopener noreferrer" className="btn-light w-full" onClick={() => track("booking_click", { label: "mobile_menu" })}>
                Book Your Appointment
              </a>
              <div className="flex items-center justify-between text-sm text-white/50">
                <span>{site.address.full}</span>
                <span className="flex gap-4">
                  <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
                  <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
