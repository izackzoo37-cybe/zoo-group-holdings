import type { Metadata } from "next";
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
          <Link href={`/insights/${featured.slug}`} className="mb-14 block border border-gold/50 bg-white p-10 md:p-14">
            <p className="eyebrow">Featured · {featured.category}</p>
            <h2 className="h-display mt-4 max-w-3xl text-4xl md:text-5xl">{featured.title}</h2>
            <p className="mt-4 max-w-2xl text-obsidian/70">{featured.excerpt}</p>
          </Link>
        )}
        <InsightsArchive articles={all} />
      </Section>
    </>
  );
}
