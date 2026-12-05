import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";
import { InsightsArchive } from "@/components/InsightsArchive";
import { publishedArticles } from "@/content/articles";

export const metadata: Metadata = { title: "News & Insights", description: "Announcements, business developments and perspectives from Zoo Group Holdings.", alternates: { canonical: "/insights" } };

export default function Insights() {
  const all = publishedArticles();
  const featured = all.find((a) => a.featured);
  return (
    <>
      <PageHeader eyebrow="Insights" title="News & insights." intro="Corporate announcements, new ventures, product launches, partnerships, events and industry perspectives." />
      <Section tone="ivory">
        {featured && (
          <Link href={`/insights/${featured.slug}`} className="card card-link group mb-16 block border-gold/50 p-8 md:p-14">
            <p className="eyebrow">Featured · {featured.category}</p>
            <h2 className="h-display mt-4 max-w-3xl text-4xl md:text-5xl">{featured.title}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-obsidian/75">{featured.excerpt}</p>
            <span aria-hidden className="mt-8 inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">Read article <ArrowRight size={14} aria-hidden className="icon-move" /></span>
          </Link>
        )}
        <InsightsArchive articles={featured ? all.filter((a) => a.slug !== featured.slug) : all} />
      </Section>
    </>
  );
}
