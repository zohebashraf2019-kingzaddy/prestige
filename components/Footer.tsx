import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { barbers } from "@/lib/barbers";
import { FacebookIcon, GoogleIcon, InstagramIcon } from "./ui";
import { LoaderLink } from "./RouteLoader";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/10 bg-ink pb-28 pt-20 md:pb-10">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Image src="/brand/logo-white-600.png" alt="Prestige Hair Studio logo" width={600} height={503} className="h-28 w-auto" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
              A premium barbershop and men&apos;s grooming studio in Reno&apos;s Wells Avenue District. Look good, feel good — since 2022.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: site.links.instagram, label: "Instagram", icon: <InstagramIcon className="h-4 w-4" /> },
                { href: site.links.facebook, label: "Facebook", icon: <FacebookIcon className="h-4 w-4" /> },
                { href: site.links.google, label: "Google reviews", icon: <GoogleIcon className="h-4 w-4" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center border border-white/15 text-white/70 transition hover:border-white hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Explore">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
            ))}
          </FooterCol>

          <FooterCol title="Services">
            {services.map((s) => (
              <li key={s.id}><a href={site.links.booking} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.name.replace("Traditional ", "")}</a></li>
            ))}
          </FooterCol>

          <FooterCol title="Barbers">
            {barbers.map((b) => (
              <li key={b.slug}><LoaderLink href={`/barbers/${b.slug}`} label={`Pulling up ${b.name.split(" ")[0]}'s chair`} className="hover:text-white">{b.name}</LoaderLink></li>
            ))}
          </FooterCol>

          <FooterCol title="Visit">
            <li>
              <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}
              </a>
            </li>
            {site.hours.show && <li>{site.hours.summary}</li>}
            <li>
              <a href={site.links.booking} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                Book online via SQUIRE
              </a>
            </li>
            <li>
              <a href={site.links.google} target="_blank" rel="noopener noreferrer" className="hover:text-white">Google Reviews</a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <span>
              Designed &amp; Developed by{" "}
              <a href={site.credit.url} target="_blank" rel="noopener" className="text-white/60 hover:text-white">
                {site.credit.name}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-5 text-white">{title}</h3>
      <ul className="space-y-3 text-sm text-white/50">{children}</ul>
    </div>
  );
}
