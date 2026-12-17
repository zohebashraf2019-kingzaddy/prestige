"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoaderScreen } from "./RouteLoader";

export const INTRO_KEY = "prestige-intro-seen";
const SHOW_FOR = 1900; // ms

declare global {
  interface Window {
    __prestigeIntroDone?: boolean;
  }
}

function finish() {
  window.__prestigeIntroDone = true;
  window.dispatchEvent(new Event("prestige:intro-done"));
}

/** Branded welcome screen — shown once per browser session on the first page a visitor lands on. */
export default function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    if (seen) {
      setShow(false);
      finish();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setShow(false);
      document.documentElement.style.overflow = "";
      finish();
    }, SHOW_FOR);
    return () => {
      window.clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div id="intro-loader">
      <AnimatePresence>{show && <LoaderScreen label="Est. 2022 · Reno, Nevada" />}</AnimatePresence>
    </div>
  );
}
