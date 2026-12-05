"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { enquiryTypes } from "@/lib/enquiry";

type Errors = Partial<Record<string, string>>;

/** Human messages for the browser's built-in constraint checks. */
function messageFor(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, label: string): string {
  const v = el.validity;
  if (v.valid) return "";
  if (v.valueMissing) return el instanceof HTMLInputElement && el.type === "checkbox" ? "Please tick this box so we can respond." : `Enter your ${label.toLowerCase()}.`;
  if (v.typeMismatch && el.type === "email") return "Enter an email address like name@example.com.";
  if (v.tooShort) return `${label} must be at least ${(el as HTMLInputElement).minLength} characters.`;
  if (v.tooLong) return `${label} must be ${(el as HTMLInputElement).maxLength} characters or fewer.`;
  return `Check your ${label.toLowerCase()}.`;
}

export function EnquiryForm({ defaultType = "General enquiry", types = enquiryTypes.filter((t) => t !== "Career application"), cv = false, position }: {
  defaultType?: string; types?: readonly string[]; cv?: boolean; position?: string;
}) {
  const uid = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [type, setType] = useState(defaultType);
  const [count, setCount] = useState(0);
  const ts = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  // Allow deep links such as /partnerships?type=Corporate%20client%20enquiry to preselect the enquiry type.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && types.includes(t)) setType(t);
  }, [types]);

  useEffect(() => { if (state === "done") doneRef.current?.focus(); }, [state]);

  const id = (name: string) => `${uid}-${name}`;
  const labelOf = (el: Element) => el.getAttribute("data-label") ?? "This field";

  function validateField(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) {
    if (!el.name || el.type === "hidden" || el.tabIndex === -1) return;
    const m = messageFor(el, labelOf(el));
    setErrors((e) => ({ ...e, [el.name]: m || undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Array.from(form.elements).filter((el): el is HTMLInputElement => "validity" in el && !!(el as HTMLInputElement).name && (el as HTMLInputElement).tabIndex !== -1);
    const next: Errors = {};
    for (const el of fields) { const m = messageFor(el, labelOf(el)); if (m) next[el.name] = m; }
    const file = form.querySelector<HTMLInputElement>('input[type="file"]')?.files?.[0];
    if (file && file.size > 5 * 1024 * 1024) next.cv = "Your CV is larger than 5MB. Please upload a smaller file.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    setState("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: new FormData(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again, or email us directly.");
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again, or email us directly.");
      setState("error");
      requestAnimationFrame(() => alertRef.current?.focus());
    }
  }

  if (state === "done")
    return (
      <div role="status" className="border border-gold/50 bg-white p-8 md:p-10">
        <CheckCircle2 aria-hidden className="text-gold-deep" size={32} />
        <h3 ref={doneRef} tabIndex={-1} className="mt-4 font-serif text-3xl outline-none">Thank you, your message is on its way.</h3>
        <p className="mt-3 text-obsidian/75">We have received your {type.toLowerCase()} and will respond as soon as we can.</p>
        <button type="button" onClick={() => { setState("idle"); setErrors({}); setCount(0); ts.current = Date.now(); }} className="text-link mt-6">
          Send another message <ArrowRight size={14} aria-hidden className="icon-move" />
        </button>
      </div>
    );

  const err = (name: string) => errors[name];
  const describe = (name: string, hint?: boolean) => [hint ? id(`${name}-hint`) : "", err(name) ? id(`${name}-err`) : ""].filter(Boolean).join(" ") || undefined;
  const FieldError = ({ name }: { name: string }) =>
    err(name) ? (
      <p id={id(`${name}-err`)} className="flex items-start gap-1.5 text-sm font-normal text-[#B42318]">
        <AlertCircle size={16} aria-hidden className="mt-0.5 shrink-0" />{err(name)}
      </p>
    ) : null;
  const Req = () => <span aria-hidden className="text-[#B42318]"> *</span>;
  const Opt = () => <span className="font-normal text-obsidian/60"> (optional)</span>;
  const blur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { if (e.target.value || errors[e.target.name]) validateField(e.target); };
  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { if (errors[e.target.name]) validateField(e.target); };

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-6" noValidate aria-busy={state === "sending"}>
      <p className="text-sm text-obsidian/65">Fields marked <span className="text-[#B42318]">*</span> are required.</p>
      <input type="hidden" name="ts" value={ts.current} />
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      {types.length > 1 ? (
        <div className="grid gap-2">
          <label htmlFor={id("type")} className="text-sm font-medium">Enquiry type<Req /></label>
          <select id={id("type")} name="type" value={type} onChange={(e) => setType(e.target.value)} className="field" required data-label="Enquiry type">
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      ) : (
        <input type="hidden" name="type" value={types[0] ?? defaultType} />
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid content-start gap-2">
          <label htmlFor={id("name")} className="text-sm font-medium">Full name<Req /></label>
          <input id={id("name")} name="name" className="field" required minLength={2} maxLength={120} autoComplete="name" data-label="Full name"
            aria-invalid={!!err("name")} aria-describedby={describe("name")} onBlur={blur} onChange={change} />
          <FieldError name="name" />
        </div>
        <div className="grid content-start gap-2">
          <label htmlFor={id("email")} className="text-sm font-medium">Email<Req /></label>
          <input id={id("email")} name="email" type="email" inputMode="email" className="field" required autoComplete="email" data-label="Email"
            aria-invalid={!!err("email")} aria-describedby={describe("email")} onBlur={blur} onChange={change} />
          <FieldError name="email" />
        </div>
        <div className="grid content-start gap-2">
          <label htmlFor={id("phone")} className="text-sm font-medium">Phone<Opt /></label>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="e.g. 0712 345 678" data-label="Phone" />
        </div>
        <div className="grid content-start gap-2">
          <label htmlFor={id("organisation")} className="text-sm font-medium">Organisation<Opt /></label>
          <input id={id("organisation")} name="organisation" className="field" autoComplete="organization" data-label="Organisation" />
        </div>
      </div>
      {position && <input type="hidden" name="position" value={position} />}

      <div className="grid gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor={id("message")} className="text-sm font-medium">Message<Req /></label>
          <span id={id("message-hint")} className="text-xs tabular-nums text-obsidian/60">{count.toLocaleString()} / 5,000</span>
        </div>
        <textarea id={id("message")} name="message" rows={6} className="field resize-y" required minLength={10} maxLength={5000} data-label="Message"
          aria-invalid={!!err("message")} aria-describedby={describe("message", true)} onBlur={blur}
          onChange={(e) => { setCount(e.target.value.length); change(e); }} />
        <FieldError name="message" />
      </div>

      {cv && (
        <div className="grid gap-2">
          <label htmlFor={id("cv")} className="text-sm font-medium">CV<Opt /></label>
          <p id={id("cv-hint")} className="text-sm text-obsidian/65">PDF or Word document, up to 5MB.</p>
          <input id={id("cv")} name="cv" type="file" accept=".pdf,.doc,.docx" className="field" data-label="CV"
            aria-invalid={!!err("cv")} aria-describedby={describe("cv", true)} onChange={() => setErrors((e) => ({ ...e, cv: undefined }))} />
          <FieldError name="cv" />
        </div>
      )}

      <div className="grid gap-2">
        <label className="flex items-start gap-3 text-sm text-obsidian/75">
          <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#080808]" data-label="Consent"
            aria-invalid={!!err("consent")} aria-describedby={describe("consent")} onChange={change} />
          <span>I consent to Zoo Group Holdings processing my details to respond to this enquiry, as described in the <a href="/privacy" className="underline underline-offset-2 hover:text-obsidian">Privacy Policy</a>.<Req /></span>
        </label>
        <FieldError name="consent" />
      </div>

      {state === "error" && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="flex items-start gap-3 border border-[#B42318]/40 bg-[#FEF3F2] p-4 text-sm text-[#7A271A] outline-none">
          <AlertCircle size={18} aria-hidden className="mt-0.5 shrink-0" />
          <p>{msg}</p>
        </div>
      )}
      <button type="submit" className="btn btn-dark justify-self-start" disabled={state === "sending"}>
        {state === "sending" ? (<><Loader2 size={16} aria-hidden className="animate-spin" />Sending…</>) : "Send message"}
      </button>
    </form>
  );
}
