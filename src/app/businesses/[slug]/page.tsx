import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, Section } from "@/components/ui";
import { activeBusinesses, getBusiness } from "@/content/businesses";
import { publishedArticles } from "@/content/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return activeBusinesses().map((b) => ({ slug: b.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBusiness((await params).slug);
  if (!b) return {};
  return { title: b.name, description: b.short, alternates: { canonical: `/businesses/${b.slug}` } };
}

export default async function BusinessPage({ params }: Props) {
  const b = getBusiness((await params).slug);
  if (!b) notFound();
  const related = publishedArticles().filter((a) => a.related?.includes(b.slug)).slice(0, 3);
  return (
    <>
      <PageHeader eyebrow={`${b.industry} · ${b.type}`} title={b.name} intro={b.short} />
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            <div><h2 className="font-serif text-4xl">Overview</h2><p className="mt-4 text-lg leading-relaxed text-obsidian/75">{b.overview}</p></div>
            <div><h2 className="font-serif text-4xl">Purpose</h2><p className="mt-4 text-lg leading-relaxed text-obsidian/75">{b.purpose}</p></div>
            <div>
              <h2 className="font-serif text-4xl">Products &amp; Services</h2>
              <ul className="mt-4 space-y-2">{b.offerings.map((o) => <li key={o} className="border-b border-obsidian/10 py-3">{o}</li>)}</ul>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Key Developments</h2>
              <p className="mt-4 text-obsidian/65">{b.developments.length ? b.developments.join(" ") : "Updates will be published here as they are confirmed."}</p>
            </div>
            {related.length > 0 && (
              <div>
                <h2 className="font-serif text-4xl">Related Announcements</h2>
                <ul className="mt-4 space-y-2">{related.map((a) => <li key={a.slug}><Link href={`/insights/${a.slug}`} className="underline">{a.title}</Link></li>)}</ul>
              </div>
            )}
          </div>
          <aside className="h-fit border border-obsidian/10 bg-white p-8">
            <dl className="space-y-4 text-sm">
              <div><dt className="eyebrow">Classification</dt><dd className="mt-1">{b.type}</dd></div>
              <div><dt className="eyebrow">Status</dt><dd className="mt-1">{b.status}</dd></div>
              <div><dt className="eyebrow">Industry</dt><dd className="mt-1">{b.industry}</dd></div>
            </dl>
            {b.website ? (
              <a href={b.website} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-8 w-full">Visit website <ArrowUpRight size={16} /></a>
            ) : (
              <p className="mt-8 text-sm text-obsidian/55">An official website will be linked here once available.</p>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
