"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { Article } from "@/content/articles";

export function InsightsArchive({ articles }: { articles: Article[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const list = useMemo(
    () => articles.filter((a) => (cat === "All" || a.category === cat) && (a.title + " " + a.excerpt).toLowerCase().includes(q.trim().toLowerCase())),
    [articles, q, cat]
  );
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="archive-title">
      <h2 id="archive-title" className="font-serif text-3xl">More insights</h2>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative md:w-80">
          <Search size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-obsidian/50" />
          <input type="search" aria-label="Search insights" placeholder="Search insights" value={q} onChange={(e) => setQ(e.target.value)} className="field pl-11 pr-11" />
          {q && (
            <button type="button" onClick={() => setQ("")} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-obsidian/60 hover:text-obsidian" aria-label="Clear search">
              <X size={16} aria-hidden />
            </button>
          )}
        </div>
        {cats.length > 2 && (
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`min-h-[44px] rounded-full px-5 font-display text-[11px] font-medium uppercase tracking-[0.16em] ${cat === c ? "bg-obsidian text-white" : "border border-obsidian/20 hover:border-obsidian"}`}>{c}</button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} {list.length === 1 ? "article" : "articles"} shown</p>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((a) => (
          <li key={a.slug}>
            <Link href={`/insights/${a.slug}`} className="card card-link group flex h-full flex-col p-8">
              <p className="eyebrow">{a.category} · <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-KE", { dateStyle: "medium" })}</time></p>
              <h3 className="mt-3 font-serif text-3xl leading-snug">{a.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-obsidian/70">{a.excerpt}</p>
              <span aria-hidden className="mt-6 flex items-center gap-2 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep">Read <ArrowRight size={14} aria-hidden className="icon-move" /></span>
            </Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && (
        <div className="mt-10 border border-dashed border-obsidian/20 p-10 text-center">
          <p className="text-obsidian/70">No articles match {q ? <>“{q}”</> : "this filter"}.</p>
          <button type="button" onClick={() => { setQ(""); setCat("All"); }} className="text-link mt-2">Clear filters</button>
        </div>
      )}
    </section>
  );
}
