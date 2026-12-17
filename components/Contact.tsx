"use client";

import { useRef, useState } from "react";
import { Accessibility, ArrowUpRight, CalendarCheck, Clock, Loader2, MapPin, MessageCircle, Navigation } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { barbers } from "@/lib/barbers";
import { track } from "@/lib/analytics";
import { FacebookIcon, InstagramIcon, MaskedLines, Reveal } from "./ui";

const inquiryTypes = [
  "General Inquiry",
  "Appointment Question",
  "Special Appointment Request",
  "Community Collaboration",
  "Business Partnership",
  "Other",
];

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };
type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const started = useRef(Date.now());

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (name.length < 2) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email address.";
    if (phone && !/^[+\d][\d\s().-]{6,19}$/.test(phone)) e.phone = "Please enter a valid phone number.";
    if (message.length < 10) e.message = "Please add a few more details (10+ characters).";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const payload = Object.fromEntries(fd.entries());
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, elapsed: Date.now() - started.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ kind: "error", message: data.message || "Something went wrong. Please try again or message us on Instagram." });
        return;
      }
      track("contact_submit", { inquiry: String(payload.inquiryType || "") });
      form.reset();
      setStatus({ kind: "ok", message: "Thanks — your message has been sent. The studio will get back to you soon." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again or message us on Instagram." });
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-36" aria-labelledby="contact-title">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow flex items-center gap-4"><span className="h-px w-10 bg-silver/60" />Contact & location</p>
        </Reveal>
        <h2 id="contact-title" className="h-display mt-6 text-[clamp(2.6rem,7.5vw,6.5rem)]">
          <MaskedLines lines={["Your next great cut", <span key="b" className="text-white/40">starts here.</span>]} />
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          {/* Info + map */}
          <div className="space-y-8">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-charcoal">
              <iframe
                title="Map showing Prestige Hair Studio at 1717 Locust St, Reno"
                src={site.links.mapEmbed}
                className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              <InfoCell icon={<MapPin className="h-4 w-4" />} title="Address">
                {site.name}<br />{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}
              </InfoCell>
              <InfoCell icon={<CalendarCheck className="h-4 w-4" />} title="Appointments">
                Appointments preferred.<br />Walk-ins subject to availability.
              </InfoCell>
              {site.hours.show && (
                <InfoCell icon={<Clock className="h-4 w-4" />} title="Hours">
                  <ul className="space-y-1">
                    {site.hours.rows.map((r) => (
                      <li key={r.day} className="flex justify-between gap-4">
                        <span>{r.day.slice(0, 3)}</span>
                        <span className={r.time === "Closed" ? "text-white/35" : ""}>{r.time}</span>
                      </li>
                    ))}
                  </ul>
                </InfoCell>
              )}
              <InfoCell icon={<Accessibility className="h-4 w-4" />} title="Accessibility">
                <ul className="space-y-1">
                  {site.amenities.map((a) => <li key={a}>{a.replace("Wheelchair-accessible ", "Accessible ")}</li>)}
                </ul>
              </InfoCell>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a href={site.links.directions} target="_blank" rel="noopener noreferrer" onClick={() => track("directions_click", { label: "contact" })} className="btn-ghost"><Navigation className="h-4 w-4" /> Get Directions</a>
              <a href={site.links.booking} target="_blank" rel="noopener noreferrer" onClick={() => track("booking_click", { label: "contact" })} className="btn-light">Reserve Appointment <ArrowUpRight className="h-4 w-4" /></a>
              <a href={site.links.instagramDM} target="_blank" rel="noopener noreferrer" onClick={() => track("social_click", { label: "contact_dm" })} className="btn-ghost"><MessageCircle className="h-4 w-4" /> Message on Instagram</a>
              <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" onClick={() => track("social_click", { label: "contact_fb" })} className="btn-ghost"><FacebookIcon className="h-4 w-4" /> Facebook</a>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} noValidate className="border border-white/15 bg-coal p-6 sm:p-10" aria-describedby="form-note">
            <h3 className="font-display text-3xl uppercase">Send a message</h3>
            <p id="form-note" className="mt-2 text-sm text-white/45">Submitting this form does not confirm an appointment. To reserve a time, book on SQUIRE.</p>

            {/* honeypot */}
            <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden>
              <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" name="name" required error={errors.name} autoComplete="name" />
              <Field label="Email Address" name="email" type="email" required error={errors.email} autoComplete="email" />
              <Field label="Phone Number" name="phone" type="tel" error={errors.phone} autoComplete="tel" optional />
              <Select label="Inquiry Type" name="inquiryType" options={inquiryTypes} />
              <Select label="Preferred Barber" name="barber" options={["No Preference", ...barbers.map((b) => b.name)]} />
              <Select label="Service of Interest" name="service" options={["Not sure yet", ...services.map((s) => s.name)]} />
              <div className="sm:col-span-2">
                <label htmlFor="message" className="label">Message <span className="text-white/60">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={2000}
                  className="field resize-none"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="How can we help?"
                />
                {errors.message && <p id="message-error" className="mt-2 text-sm text-red-300">{errors.message}</p>}
              </div>
            </div>

            <button type="submit" disabled={status.kind === "sending"} className="btn-light mt-8 w-full disabled:opacity-60">
              {status.kind === "sending" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : "Send Message"}
            </button>
            <div aria-live="polite" className="min-h-[1.5rem]">
              {status.kind === "ok" && <p className="mt-5 border border-white/30 bg-white/5 p-4 text-sm">{status.message}</p>}
              {status.kind === "error" && <p className="mt-5 border border-red-300/40 bg-red-500/10 p-4 text-sm text-red-200">{status.message}</p>}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-white/35">
              <InstagramIcon className="h-3.5 w-3.5" /> Quickest reply? DM <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="underline">{site.links.instagramHandle}</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function InfoCell({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink p-6">
      <p className="flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.25em] text-silver">{icon}{title}</p>
      <div className="mt-3 text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  );
}

function Field({
  label, name, type = "text", required, error, autoComplete, optional,
}: { label: string; name: string; type?: string; required?: boolean; error?: string; autoComplete?: string; optional?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-white/60">*</span>} {optional && <span className="normal-case tracking-normal text-white/30">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        maxLength={120}
        className="field"
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <p id={`${name}-error`} className="mt-2 text-sm text-red-300">{error}</p>}
    </div>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      <select id={name} name={name} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a6a6a6%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10">
        {options.map((o) => <option key={o} value={o} className="bg-charcoal">{o}</option>)}
      </select>
    </div>
  );
}
