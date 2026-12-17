"use client";

import Image from "next/image";
import { Reveal, SectionHead } from "./ui";

const features = [
  { t: "Precision Haircuts", d: "Clean lines, sharp fades and shape built around you." },
  { t: "Personalized Grooming", d: "A consultation-first approach to every chair." },
  { t: "Detailed Beard Work", d: "Shaping, lineups and refinement down to the edge." },
  { t: "Hot Towel Treatments", d: "A warm reset that turns a cut into a ritual." },
  { t: "Face Massage", d: "The finishing touch that keeps clients coming back." },
  { t: "Professional Styling", d: "Leave styled, sharp and ready for whatever's next." },
  { t: "Comfortable Studio Environment", d: "A bright, modern floor in the Wells Avenue District." },
  { t: "Appointment-Based Service", d: "Your time is reserved — walk-ins when the book allows." },
];

const shots = [
  { src: "/images/gallery/mikey-beard-shape.webp", alt: "Detailed beard work at Prestige Hair Studio" },
  { src: "/images/gallery/studio-hex-lights.webp", alt: "The Prestige floor under hexagon lights" },
  { src: "/images/gallery/jaime-beard-fade.webp", alt: "Skin fade finished with a sculpted beard" },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-36" aria-labelledby="exp-title">
      <div className="container-x">
        <SectionHead
          id="exp-title"
          eyebrow="Signature experience"
          title={["The details", <span key="b" className="metal">make the difference.</span>]}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Shot {...shots[0]} className="aspect-[4/5]" />
          </Reveal>
          <div className="grid gap-6 md:col-span-7">
            <Reveal delay={0.1}>
              <Shot {...shots[1]} className="aspect-[16/10]" pos="object-[center_30%]" />
            </Reveal>
            <Reveal delay={0.2} className="hidden md:block">
              <Shot {...shots[2]} className="aspect-[16/8]" pos="object-[center_35%]" />
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <li key={f.t} className="group relative border-b border-r border-white/10 p-7 transition-colors hover:bg-white hover:text-ink">
              <Reveal delay={(i % 4) * 0.06}>
                <span className="font-display text-xs tracking-[0.3em] text-white/35 group-hover:text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-xl uppercase tracking-wide">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50 group-hover:text-ink/65">{f.d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-white/40">Individual treatments may vary by service. Check each service on SQUIRE for what&apos;s included.</p>
      </div>
    </section>
  );
}

function Shot({ src, alt, className, pos = "object-center" }: { src: string; alt: string; className: string; pos?: string }) {
  return (
    <div className={`group relative overflow-hidden border border-white/10 ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width:768px) 50vw, 100vw" className={`object-cover ${pos} grayscale transition duration-[1.4s] group-hover:scale-105 group-hover:grayscale-0`} />
    </div>
  );
}
