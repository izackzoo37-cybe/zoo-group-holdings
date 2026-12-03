"use client";
import { useState, useRef } from "react";
import { enquiryTypes } from "@/lib/enquiry";

export function EnquiryForm({ defaultType = "General enquiry", types = enquiryTypes.filter((t) => t !== "Career application"), cv = false, position }: {
  defaultType?: string; types?: readonly string[]; cv?: boolean; position?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const ts = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: new FormData(e.currentTarget) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done")
    return (
      <div role="status" className="border border-gold/50 bg-white p-8">
        <h3 className="font-serif text-3xl">Thank you.</h3>
        <p className="mt-3 text-obsidian/70">Your message has been received. We will respond as soon as we can.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      <input type="hidden" name="ts" value={ts.current} />
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <label className="grid gap-2 text-sm font-medium">Enquiry type
        <select name="type" defaultValue={defaultType} className="field" required>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">Full name<input name="name" className="field" required minLength={2} maxLength={120} autoComplete="name" /></label>
        <label className="grid gap-2 text-sm font-medium">Email<input name="email" type="email" className="field" required autoComplete="email" /></label>
        <label className="grid gap-2 text-sm font-medium">Phone (optional)<input name="phone" type="tel" className="field" autoComplete="tel" /></label>
        <label className="grid gap-2 text-sm font-medium">Organisation (optional)<input name="organisation" className="field" autoComplete="organization" /></label>
      </div>
      {position && <input type="hidden" name="position" value={position} />}
      <label className="grid gap-2 text-sm font-medium">Message
        <textarea name="message" rows={6} className="field" required minLength={10} maxLength={5000} />
      </label>
      {cv && (
        <label className="grid gap-2 text-sm font-medium">CV (PDF or Word, max 5MB)
          <input name="cv" type="file" accept=".pdf,.doc,.docx" className="field" />
        </label>
      )}
      <label className="flex items-start gap-3 text-sm text-obsidian/70">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[#D4AF37]" />
        <span>I consent to Zoo Group Holdings processing my details to respond to this enquiry, as described in the <a href="/privacy" className="underline">Privacy Policy</a>.</span>
      </label>
      {state === "error" && <p role="alert" className="text-sm text-red-700">{msg}</p>}
      <button className="btn btn-dark justify-self-start" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
