"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Ctx = { go: (href: string, label?: string) => void };
const LoaderCtx = createContext<Ctx>({ go: () => {} });

const MIN_SHOW = 1100; // ms — long enough to read the brand, short enough not to annoy

export function RouteLoaderProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [label, setLabel] = useState<string | null>(null);
  const target = useRef<string | null>(null);
  const started = useRef(0);

  const go = useCallback(
    (href: string, l?: string) => {
      if (href === pathname) return;
      target.current = href;
      started.current = Date.now();
      setLabel(l ?? "Loading");
      router.prefetch(href);
      window.setTimeout(() => router.push(href), 650);
    },
    [pathname, router]
  );

  // Hide once the new route has rendered (and the minimum time has passed)
  useEffect(() => {
    if (!label || pathname !== target.current) return;
    const wait = Math.max(0, MIN_SHOW - (Date.now() - started.current));
    const t = window.setTimeout(() => {
      setLabel(null);
      target.current = null;
    }, wait);
    return () => window.clearTimeout(t);
  }, [pathname, label]);

  return (
    <LoaderCtx.Provider value={{ go }}>
      {children}
      <AnimatePresence>{label && <LoaderScreen label={label} />}</AnimatePresence>
    </LoaderCtx.Provider>
  );
}

export const useRouteLoader = () => useContext(LoaderCtx);

/** Internal link that shows the branded loader before navigating. */
export function LoaderLink({
  href,
  label,
  className,
  children,
  ariaLabel,
  onNavigate,
}: {
  href: string;
  label: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onNavigate?: () => void;
}) {
  const { go } = useRouteLoader();
  return (
    <Link
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
        e.preventDefault();
        onNavigate?.();
        go(href, label);
      }}
    >
      {children}
    </Link>
  );
}

export function LoaderScreen({ label }: { label: string }) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.05 } }}
      transition={{ duration: 0.3 }}
    >
      <div className="facets absolute inset-0 opacity-40" aria-hidden />
      <motion.div
        className="relative flex w-full max-w-md flex-col items-center px-8 text-center"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image src="/brand/logo-white-600.png" alt="" width={600} height={503} priority className="h-32 w-auto sm:h-40" />
        <p className="mt-6 font-display text-sm uppercase tracking-mega text-white">Prestige Hair Studio</p>

        <div className="pole mt-8 h-3.5 w-full overflow-hidden rounded-full border border-white/20" aria-hidden />

        <p className="mt-6 flex items-center gap-3 font-display text-[11px] uppercase tracking-[0.3em] text-white/60">
          <Clipper />
          {label}
        </p>
        <span className="sr-only">Loading, please wait</span>
      </motion.div>
    </motion.div>
  );
}

function Clipper() {
  return (
    <svg viewBox="0 0 48 20" className="clipper h-4 w-10 text-white" fill="currentColor" aria-hidden>
      <rect x="0" y="5" width="32" height="10" rx="5" />
      <rect x="6" y="8.5" width="14" height="1.2" rx="0.6" fill="#050505" />
      <rect x="6" y="10.8" width="14" height="1.2" rx="0.6" fill="#050505" />
      <rect x="32" y="2.5" width="5" height="15" rx="1" fill="#A6A6A6" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x="37" y={3 + i * 2.4} width="4" height="1.2" fill="#A6A6A6" />
      ))}
    </svg>
  );
}
