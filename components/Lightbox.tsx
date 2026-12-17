"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = { src: string; alt: string; w: number; h: number; caption?: string };

export default function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const touch = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const prev = useCallback(() => index !== null && onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => index !== null && onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus();
    };
  }, [open, onClose, prev, next]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
            touch.current = null;
          }}
        >
          <div className="flex items-center justify-between p-4 sm:p-6">
            <span className="font-display text-xs tracking-[0.3em] text-white/60">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button ref={closeRef} onClick={onClose} className="grid h-11 w-11 place-items-center border border-white/20 hover:bg-white hover:text-ink" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="relative h-full max-h-[78vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-white/20 hover:bg-white hover:text-ink sm:left-6 sm:grid" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-white/20 hover:bg-white hover:text-ink sm:right-6 sm:grid" aria-label="Next image">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          {item.caption && <p className="pb-8 text-center font-display text-sm uppercase tracking-[0.2em] text-white/70">{item.caption}</p>}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
