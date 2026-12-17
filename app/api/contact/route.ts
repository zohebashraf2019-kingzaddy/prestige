import { NextResponse } from "next/server";

/**
 * Contact form endpoint.
 * Sends via Resend (https://resend.com) using RESEND_API_KEY.
 * Required env: RESEND_API_KEY, CONTACT_TO_EMAIL
 * Optional env: CONTACT_FROM_EMAIL (must be a verified Resend sender, defaults to onboarding@resend.dev)
 * Never reports success unless the email provider accepted the message.
 */

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ message: "Too many messages. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // Spam traps: honeypot field + minimum time on page
  if (clean(body.company) || Number(body.elapsed) < 2500) {
    return NextResponse.json({ message: "Message could not be sent." }, { status: 400 });
  }

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 30),
    inquiryType: clean(body.inquiryType, 60),
    barber: clean(body.barber, 60),
    service: clean(body.service, 80),
    message: clean(body.message, 2000),
  };

  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !/^[+\d][\d\s().-]{6,19}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.message.length < 10) errors.message = "Please add a few more details (10+ characters).";
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Prestige Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn("[contact] Email not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return NextResponse.json(
      { message: "Online messages aren't switched on yet. Please message us on Instagram @prestige.hairstudio or book through SQUIRE." },
      { status: 503 }
    );
  }

  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Inquiry", data.inquiryType || "—"],
    ["Preferred barber", data.barber || "—"],
    ["Service", data.service || "—"],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="margin:0 0 16px">New website inquiry — Prestige Hair Studio</h2>
      <table style="border-collapse:collapse;width:100%">${rows
        .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;white-space:nowrap">${k}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`)
        .join("")}</table>
      <p style="margin-top:20px;white-space:pre-wrap;line-height:1.5">${esc(data.message)}</p>
      <p style="margin-top:24px;color:#999;font-size:12px">Sent from the Prestige Hair Studio website contact form.</p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `Website inquiry: ${data.inquiryType || "General"} — ${data.name}`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${data.message}`,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return NextResponse.json({ message: "We couldn't send your message right now. Please try again or message us on Instagram." }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json({ message: "We couldn't send your message right now. Please try again or message us on Instagram." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
