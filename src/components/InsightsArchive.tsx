"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Article } from "@/content/articles";

export function InsightsArchive({ articles }: { articles: Article[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const list = useMemo(
    () => articles.filter((a) => (cat === "All" || a.category === cat) && (a.title + a.excerpt).toLowerCase().includes(q.toLowerCase())),
    [articles, q, cat]
  );
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <input type="search" aria-label="Search articles" placeholder="Search insights" value={q} onChange={(e) => setQ(e.target.value)} className="field md:max-w-sm" />
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] ${cat === c ? "bg-obsidian text-white" : "border border-obsidian/20"}`}>{c}</button>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((a) => (
          <li key={a.slug}>
            <Link href={`/insights/${a.slug}`} className="block h-full border border-obsidian/10 bg-white p-8 transition-colors hover:border-gold">
              <p className="eyebrow">{a.category} · {new Date(a.date).toLocaleDateString("en-KE", { dateStyle: "medium" })}</p>
              <h3 className="mt-3 font-serif text-3xl leading-snug">{a.title}</h3>
              <p className="mt-3 text-sm text-obsidian/65">{a.excerpt}</p>
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="text-obsidian/60">No articles match your search.</li>}
      </ul>
    </div>
  );
}
