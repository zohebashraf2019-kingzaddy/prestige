"use client";

import { CalendarCheck, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { InstagramIcon } from "./ui";

export default function MobileBookBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 backdrop-blur-xl transition-transform duration-500 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-[auto_auto_1fr] gap-2 p-2.5">
        <a
          href={site.links.directions}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("directions_click", { label: "mobile_bar" })}
          className="grid h-12 w-12 place-items-center border border-white/15 text-white"
          aria-label="Get directions"
        >
          <MapPin className="h-5 w-5" />
        </a>
        <a
          href={site.links.instagramDM}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("social_click", { label: "mobile_bar_dm" })}
          className="grid h-12 w-12 place-items-center border border-white/15 text-white"
          aria-label="Message us on Instagram"
        >
          <InstagramIcon />
        </a>
        <a
          href={site.links.booking}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("booking_click", { label: "mobile_bar" })}
          className="btn-light h-12 !py-0"
        >
          <CalendarCheck className="h-4 w-4" /> Book Now
        </a>
      </div>
    </div>
  );
}
