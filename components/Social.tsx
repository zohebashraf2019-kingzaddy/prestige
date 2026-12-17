import Image from "next/image";
import { socialGrid } from "@/lib/media";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, Reveal, SectionHead } from "./ui";

export default function Social() {
  return (
    <section className="relative border-t border-white/10 bg-coal py-24 sm:py-32" aria-labelledby="social-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead id="social-title" eyebrow={site.links.instagramHandle} title={["Stay fresh.", <span key="b" className="text-white/40">Stay connected.</span>]} />
          <div className="flex gap-3">
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="btn-light"><InstagramIcon className="h-4 w-4" /> Instagram</a>
            <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" className="btn-ghost"><FacebookIcon className="h-4 w-4" /> Facebook</a>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
          {socialGrid.map((src, i) => (
            <Reveal key={src} delay={i * 0.05}>
              <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden bg-charcoal" aria-label="View on Instagram">
                <Image src={src} alt="" fill sizes="(min-width:1024px) 16vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                  <InstagramIcon className="h-7 w-7" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
