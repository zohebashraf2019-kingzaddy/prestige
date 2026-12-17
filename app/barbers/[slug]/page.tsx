import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { barbers, getBarber } from "@/lib/barbers";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import BookingPlanner from "@/components/BookingPlanner";
import Portfolio from "@/components/Portfolio";
import { InstagramIcon, MaskedLines, Reveal } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return barbers.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = getBarber(slug);
  if (!b) return {};
  const title = `${b.name} — Barber in Reno, NV`;
  const description = `Book with ${b.name} at Prestige Hair Studio, 1717 Locust St, Reno. See ${b.name.split(" ")[0]}'s work${b.instagram ? `, follow ${b.instagram.handle}` : ""} and reserve your next cut online.`;
  return {
    title,
    description,
    alternates: { canonical: `/barbers/${b.slug}` },
    openGraph: { title: `${title} | Prestige Hair Studio`, description, url: `/barbers/${b.slug}`, images: [{ url: b.photo }] },
    twitter: { card: "summary_large_image", title, description, images: [b.photo] },
  };
}

export default async function BarberPage({ params }: Props) {
  const { slug } = await params;
  const b = getBarber(slug);
  if (!b) notFound();
  const idx = barbers.indexOf(b);
  const next = barbers[(idx + 1) % barbers.length];
  const others = barbers.filter((x) => x.slug !== b.slug);
  const first = b.name.split(" ")[0];

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: b.name,
    jobTitle: "Barber",
    image: `${site.url}${b.photo}`,
    worksFor: { "@id": `${site.url}/#business` },
    ...(b.instagram ? { sameAs: [b.instagram.url] } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />

      {/* Profile hero */}
      <section className="relative overflow-hidden pt-[76px]">
        <div className="facets absolute inset-0 opacity-50" aria-hidden />
        <div className="container-x relative grid gap-10 pb-20 pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16 lg:pb-28 lg:pt-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-charcoal">
              <Image src={b.photo} alt={b.photoAlt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 font-display text-xs uppercase tracking-[0.3em] text-white/70">
                0{idx + 1} / 0{barbers.length} · Prestige Hair Studio
              </span>
            </div>
          </Reveal>

          <div>
            <Link href="/#barbers" className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-white/50 hover:text-white">
              <ArrowLeft className="h-4 w-4" /> All barbers
            </Link>
            <p className="eyebrow mt-10">{b.role} · Reno, Nevada</p>
            <h1 className="h-display mt-4 text-[clamp(4rem,13vw,10rem)]">
              <MaskedLines lines={[b.name]} />
            </h1>
            {b.displayName !== b.name && <p className="font-serif text-2xl italic text-white/55">{b.displayName}</p>}

            <Reveal delay={0.1}>
              <div className="mt-8 max-w-xl space-y-4 text-[17px] leading-relaxed text-white/65">
                {b.bio ? (
                  <p>{b.bio}</p>
                ) : (
                  <p>
                    {first} is part of the Prestige Hair Studio team in Reno&apos;s Wells Avenue District — delivering precision cuts, detailed beard work and the full Prestige experience from the chair.
                    {b.instagram && <> Follow {b.instagram.handle} for {first}&apos;s latest work.</>}
                  </p>
                )}
              </div>

              {(b.specialties?.length || b.likes?.length) ? (
                <div className="mt-8 space-y-5">
                  {b.specialties?.length ? <ChipRow title="Specialties" items={b.specialties} /> : null}
                  {b.likes?.length ? <ChipRow title="Outside the chair" items={b.likes} /> : null}
                </div>
              ) : null}

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href={b.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-light">
                  Book with {first} <ArrowUpRight className="h-4 w-4" />
                </a>
                {b.instagram && (
                  <a href={b.instagram.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <InstagramIcon className="h-4 w-4" /> {b.instagram.handle}
                  </a>
                )}
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-white/40">
                <MapPin className="h-4 w-4" /> {site.address.full}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Instagram feature */}
      {b.instagram && (
        <section className="border-y border-white/10 bg-white text-ink">
          <a href={b.instagram.url} target="_blank" rel="noopener noreferrer" className="group container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
            <span className="flex items-center gap-5">
              <span className="grid h-14 w-14 place-items-center rounded-full border border-ink/20">
                <InstagramIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-display text-xs uppercase tracking-[0.3em] text-ink/50">Follow {first} on Instagram</span>
                <span className="block font-display text-3xl uppercase sm:text-5xl">{b.instagram.handle}</span>
              </span>
            </span>
            <span className="flex items-center gap-3 font-display text-sm uppercase tracking-[0.25em]">
              Open profile <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </section>
      )}

      {/* Portfolio */}
      <section className="py-24 sm:py-32" aria-labelledby="work-title">
        <div className="container-x">
          <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-silver/60" />Portfolio</p>
          <h2 id="work-title" className="h-display mt-6 text-[clamp(2.4rem,6vw,5rem)]">
            <MaskedLines lines={[`${first}'s work.`]} />
          </h2>
          <Portfolio items={b.portfolio} name={b.name} />
          <p className="mt-6 text-sm text-white/40">
            More of {first}&apos;s cuts on{" "}
            {b.instagram ? <a href={b.instagram.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{b.instagram.handle}</a> : <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{site.links.instagramHandle}</a>}.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-white/10 bg-coal py-24 sm:py-32" aria-labelledby="svc-title">
        <div className="container-x">
          <p className="eyebrow">Book with {first}</p>
          <h2 id="svc-title" className="h-display mt-6 text-[clamp(2.2rem,5vw,4rem)]">Services</h2>
          <ul className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id} className="flex flex-col justify-between gap-6 bg-coal p-6">
                <div>
                  <h3 className="font-display text-xl uppercase tracking-wide">{s.name}</h3>
                  <p className="mt-2 text-sm text-white/50">{s.description}</p>
                </div>
                <div className="flex items-end justify-between">
                  <span>
                    <span className="block font-display text-2xl font-semibold">{s.price}</span>
                    <span className="text-xs uppercase tracking-[0.15em] text-white/40">{s.duration}</span>
                  </span>
                  <a
                    href={s.contactOnly ? site.links.instagramDM : b.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-xs uppercase tracking-[0.25em] text-white underline decoration-white/30 underline-offset-8 hover:decoration-white"
                  >
                    {s.contactOnly ? "Request" : "Book"}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/40">Pricing and duration may vary by barber. Final pricing is shown on SQUIRE.</p>
        </div>
      </section>

      <BookingPlanner presetBarber={b.slug} />

      {/* Other barbers */}
      <section className="py-24 sm:py-32" aria-labelledby="team-title">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <h2 id="team-title" className="h-display text-[clamp(2.2rem,5vw,4rem)]">Meet the team</h2>
            <Link href={`/barbers/${next.slug}`} className="hidden items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-white/60 hover:text-white sm:flex">
              Next: {next.name} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/barbers/${o.slug}`} className="group relative block aspect-[3/4] overflow-hidden border border-white/10">
                <Image src={o.photo} alt={o.photoAlt} fill sizes="33vw" className="object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-display text-lg uppercase sm:bottom-5 sm:left-5 sm:text-3xl">{o.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ChipRow({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="label">{title}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => (
          <span key={i} className="border border-white/20 px-3 py-1.5 text-sm text-white/80">{i}</span>
        ))}
      </div>
    </div>
  );
}
