import { NextResponse } from "next/server";
import { enquirySchema, CV_MAX_BYTES, sniffCv } from "@/lib/enquiry";
import { site } from "@/config/site";

export const runtime = "nodejs";

// Simple in-memory rate limiter. For multi-instance production use Redis/Upstash.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  // CSRF: require same-origin
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const ip =
    req.headers.get("x-nf-client-connection-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Invalid form data." }, { status: 400 }); }

  const raw = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string"));
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const consent = parsed.error.issues.some((i) => i.path[0] === "consent");
    return NextResponse.json({ error: consent ? "Consent is required." : "Please check your details and try again." }, { status: 422 });
  }
  const d = parsed.data;

  // Spam: honeypot filled, or submitted faster than 3s after render
  if (d.website || Date.now() - d.ts < 3000) return NextResponse.json({ ok: true });

  let attachment: { filename: string; content: string } | undefined;
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    if (cv.size > CV_MAX_BYTES) return NextResponse.json({ error: "CV must be 5MB or smaller." }, { status: 422 });
    const buf = Buffer.from(await cv.arrayBuffer());
    const kind = sniffCv(buf);
    if (!kind) return NextResponse.json({ error: "CV must be a PDF or Word document." }, { status: 422 });
    attachment = { filename: `cv-${Date.now()}.${kind}`, content: buf.toString("base64") };
  }

  const html = `<h2>${esc(d.type)}</h2>
<p><b>Name:</b> ${esc(d.name)}<br><b>Email:</b> ${esc(d.email)}<br><b>Phone:</b> ${esc(d.phone || "-")}<br>
<b>Organisation:</b> ${esc(d.organisation || "-")}<br><b>Role applied for:</b> ${esc(d.position || "-")}</p>
<p>${esc(d.message).replace(/\n/g, "<br>")}</p>`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[enquiry] RESEND_API_KEY not set; enquiry not delivered by email:", d.type, d.email);
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please email us directly." }, { status: 503 });
    }
    return NextResponse.json({ ok: true, dev: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `Zoo Group Website <enquiries@${new URL(site.url).hostname}>`,
      to: [process.env.ENQUIRY_TO_EMAIL ?? site.email],
      reply_to: d.email,
      subject: `[Website] ${d.type} — ${d.name}`,
      html,
      attachments: attachment ? [attachment] : undefined,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "We could not send your message. Please try again." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
