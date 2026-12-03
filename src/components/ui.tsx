import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal, GoldLine } from "./Reveal";
import { LogoMark } from "./Logo";
import type { Business } from "@/content/businesses";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="bg-obsidian pb-20 pt-36 text-white md:pb-28 md:pt-44">
      <div className="container-x">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h-display mt-5 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        <GoldLine className="mt-8" />
        {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65">{intro}</p>}
      </div>
    </section>
  );
}

export function Section({ children, tone = "ivory", className = "" }: { children: ReactNode; tone?: "ivory" | "white" | "dark"; className?: string }) {
  const bg = tone === "dark" ? "bg-obsidian text-white" : tone === "white" ? "bg-white" : "bg-ivory";
  return <section className={`${bg} py-20 md:py-28 ${className}`}><div className="container-x">{children}</div></section>;
}

export function Heading({ eyebrow, title, tone = "light" }: { eyebrow: string; title: string; tone?: "light" | "dark" }) {
  return (
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`h-display mt-4 max-w-3xl text-4xl md:text-5xl ${tone === "dark" ? "text-white" : ""}`}>{title}</h2>
      <GoldLine className="mt-6" />
    </Reveal>
  );
}

export function BusinessCard({ b, i = 0 }: { b: Business; i?: number }) {
  return (
    <Reveal delay={i * 0.07}>
      <article className="group flex h-full flex-col border border-white/10 bg-charcoal p-8 transition-colors duration-500 hover:border-gold/60">
        <div className="flex items-start justify-between">
          <div className="grid h-14 w-14 place-items-center border border-white/10 bg-obsidian">
            {b.logo ? <img src={b.logo} alt={`${b.name} logo`} className="h-9 w-9 object-contain" loading="lazy" /> : <LogoMark size={30} />}
          </div>
          <span className="border border-gold/40 px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.2em] text-gold">{b.status}</span>
        </div>
        <p className="eyebrow mt-8">{b.industry}</p>
        <h3 className="mt-2 font-serif text-3xl text-white">{b.name}</h3>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-white/60">{b.short}</p>
        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs">
          <Link href={`/businesses/${b.slug}`} className="font-display uppercase tracking-[0.18em] text-white transition-colors group-hover:text-gold">Explore Business →</Link>
          {b.website && (
            <a href={b.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-white/60 hover:text-gold" aria-label={`Visit ${b.name} website`}>
              Website <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}
