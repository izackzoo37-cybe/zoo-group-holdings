import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Briefcase, ChevronRight, Code2, GraduationCap, Plus, ShoppingBag, Users, type LucideIcon } from "lucide-react";
import { Reveal, GoldLine } from "./Reveal";
import type { Business, BusinessStatus } from "@/content/businesses";

type Crumb = { label: string; href: string };

/** Inner-page hero. `image` shows the shared hero photograph behind a heavy overlay; pass image={false} for a plain header. */
export function PageHeader({ eyebrow, title, intro, crumbs, image = true }: { eyebrow: string; title: string; intro?: string; crumbs?: Crumb[]; image?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-obsidian pb-20 pt-32 text-white md:pb-28 md:pt-40">
      {image && (
        <>
          <Image src="/brand/hero-background.webp" alt="" fill priority sizes="100vw" quality={75} aria-hidden
            className="pointer-events-none object-cover object-[50%_40%] opacity-60" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/55" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-obsidian to-transparent" />
        </>
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(212,175,55,0.10),transparent_55%)]" />
      <div className="container-x relative">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/60">
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1">
                  <Link href={c.href} className="inline-flex min-h-[44px] items-center hover:text-gold">{c.label}</Link>
                  <ChevronRight size={14} aria-hidden className="text-white/30" />
                </li>
              ))}
              <li aria-current="page" className="max-w-[24ch] truncate text-white/85">{title}</li>
            </ol>
          </nav>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h-display mt-5 max-w-4xl text-[clamp(2.5rem,7vw,4.5rem)]">{title}</h1>
        <GoldLine className="mt-8" />
        {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
      </div>
    </section>
  );
}

export function Section({ children, tone = "ivory", className = "", id, labelledBy }: {
  children: ReactNode; tone?: "ivory" | "white" | "dark"; className?: string; id?: string; labelledBy?: string;
}) {
  const bg = tone === "dark" ? "bg-obsidian text-white" : tone === "white" ? "bg-white" : "bg-ivory";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${bg} py-20 md:py-28 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, tone = "light", id }: { eyebrow: string; title: string; tone?: "light" | "dark"; id?: string }) {
  return (
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className={`h-display mt-4 max-w-3xl text-4xl md:text-5xl ${tone === "dark" ? "text-white" : ""}`}>{title}</h2>
      <GoldLine className="mt-6" />
    </Reveal>
  );
}

const statusStyle: Record<BusinessStatus, string> = {
  Operating: "border-emerald-400/50 text-emerald-300 before:bg-emerald-400",
  "In development": "border-gold/50 text-gold before:bg-gold",
  Proposed: "border-white/25 text-white/70 before:bg-white/50",
};

export function StatusBadge({ status }: { status: BusinessStatus }) {
  return (
    <span className={`inline-flex items-center gap-2 border px-2.5 py-1 font-display text-[10px] font-medium uppercase tracking-[0.18em] before:h-1.5 before:w-1.5 before:rounded-full before:content-[''] ${statusStyle[status]}`}>
      <span className="sr-only">Status: </span>{status}
    </span>
  );
}

/** Industry icon used when a business has no logo of its own (a repeated group mark tells visitors nothing). */
function industryIcon(industry: string): LucideIcon {
  const i = industry.toLowerCase();
  if (i.includes("education") && i.includes("youth")) return Users;
  if (i.includes("education")) return GraduationCap;
  if (i.includes("commerce")) return ShoppingBag;
  if (i.includes("enterprise") || i.includes("software") || i.includes("technology")) return Code2;
  return Briefcase;
}

/** Entire card is the click target (stretched link); the optional external website link sits above it. */
export function BusinessCard({ b, i = 0 }: { b: Business; i?: number }) {
  const Icon = industryIcon(b.industry);
  return (
    <Reveal delay={Math.min(i, 5) * 0.06} className="h-full">
      <article className="card-dark card-link group relative flex h-full flex-col p-8 focus-within:border-gold">
        <div className="flex items-start justify-between gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center border border-white/10 bg-obsidian text-gold transition-colors duration-300 group-hover:border-gold/50">
            {b.logo ? <img src={b.logo} alt="" className="h-9 w-9 object-contain" loading="lazy" /> : <Icon size={24} strokeWidth={1.5} aria-hidden />}
          </div>
          <StatusBadge status={b.status} />
        </div>
        <p className="eyebrow mt-8">{b.industry}</p>
        <h3 className="mt-2 font-serif text-3xl text-white">
          <Link href={`/businesses/${b.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {b.name}
          </Link>
        </h3>
        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/65">{b.short}</p>
        <div className="mt-8 flex min-h-[44px] items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs">
          <span aria-hidden className="flex items-center gap-2 font-display uppercase tracking-[0.18em] text-white transition-colors group-hover:text-gold">
            Explore business <ArrowRight size={14} className="icon-move" />
          </span>
          {b.website && (
            <a href={b.website} target="_blank" rel="noopener noreferrer"
              className="relative z-10 -my-2 -mr-2 flex min-h-[44px] items-center gap-1 px-2 font-display uppercase tracking-[0.18em] text-white/70 hover:text-gold">
              Visit site <ArrowUpRight size={14} aria-hidden /><span className="sr-only"> of {b.name} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

/** Closing card for the portfolio grid: fills the empty slot and gives a next step. */
export function ProposeVentureCard({ i = 0 }: { i?: number }) {
  return (
    <Reveal delay={Math.min(i, 5) * 0.06} className="h-full">
      <Link href={`/partnerships?type=${encodeURIComponent("Business partnership")}#enquiry`}
        className="card-link group flex h-full min-h-[280px] flex-col justify-between border border-dashed border-white/20 p-8 hover:border-gold hover:border-solid">
        <span aria-hidden className="grid h-14 w-14 place-items-center border border-white/15 text-gold transition-colors group-hover:border-gold">
          <Plus size={24} strokeWidth={1.5} />
        </span>
        <span>
          <span className="eyebrow block">Build with us</span>
          <span className="mt-2 block font-serif text-3xl text-white">Have a venture in mind?</span>
          <span className="mt-4 block text-[15px] leading-relaxed text-white/65">We partner with founders and organisations whose ideas fit our priorities.</span>
          <span className="mt-6 flex items-center gap-2 font-display text-xs uppercase tracking-[0.18em] text-gold">
            Start a conversation <ArrowRight size={14} aria-hidden className="icon-move" />
          </span>
        </span>
      </Link>
    </Reveal>
  );
}
