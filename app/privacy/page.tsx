import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Prestige Hair Studio handles information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  const updated = "December 2026";
  return (
    <section className="container-x max-w-3xl pb-24 pt-40">
      <p className="eyebrow">Legal</p>
      <h1 className="h-display mt-4 text-6xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-white/40">Last updated {updated}</p>
      <div className="mt-10 space-y-8 leading-relaxed text-white/70 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:uppercase [&_h2]:text-white">
        <div>
          <h2>Information we collect</h2>
          <p className="mt-3">When you use our contact form we collect the details you provide — your name, email address, optional phone number, preferred barber, service of interest and message — so we can respond to your inquiry.</p>
        </div>
        <div>
          <h2>Appointments</h2>
          <p className="mt-3">Appointments are booked through SQUIRE, a third-party booking platform. Information you enter there is handled under SQUIRE&apos;s own privacy policy.</p>
        </div>
        <div>
          <h2>Analytics</h2>
          <p className="mt-3">We may use Google Analytics to understand how visitors use this site (for example, page views and clicks on booking or directions buttons). This data is aggregated and does not identify you personally.</p>
        </div>
        <div>
          <h2>Third-party links & embeds</h2>
          <p className="mt-3">This site links to Instagram, Facebook, Google and SQUIRE, and embeds Google Maps. Those services have their own privacy practices.</p>
        </div>
        <div>
          <h2>How we use your information</h2>
          <p className="mt-3">We use contact-form information only to reply to you. We don&apos;t sell your information.</p>
        </div>
        <div>
          <h2>Contact</h2>
          <p className="mt-3">Questions about this policy? Visit us at {site.address.full} or message us on Instagram at {site.links.instagramHandle}.</p>
        </div>
      </div>
    </section>
  );
}
