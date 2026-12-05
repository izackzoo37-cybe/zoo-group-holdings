import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHeader, Section } from "@/components/ui";
import { activeBusinesses, getBusiness } from "@/content/businesses";
import { publishedArticles } from "@/content/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return activeBusinesses().map((b) => ({ slug: b.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBusiness((await params).slug);
  if (!b) return {};
  return {
    title: b.name, description: b.short, alternates: { canonical: `/businesses/${b.slug}` },
    ...(b.preview ? { openGraph: { title: b.name, description: b.short, images: [b.preview.src] } } : {}),
  };
}

export default async function BusinessPage({ params }: Props) {
  const b = getBusiness((await params).slug);
  if (!b) notFound();
  const related = publishedArticles().filter((a) => a.related?.includes(b.slug)).slice(0, 3);
  return (
    <>
      <PageHeader eyebrow={`${b.industry} · ${b.type}`} title={b.name} intro={b.short} crumbs={[{ label: "Home", href: "/" }, { label: "Our Businesses", href: "/businesses" }]} />
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            {b.preview && b.website && (
              <figure>
                <a href={b.website} target="_blank" rel="noopener noreferrer" className="card card-link group block overflow-hidden">
                  <div aria-hidden className="flex items-center gap-3 border-b border-obsidian/10 bg-ivory px-4 py-2.5">
                    <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-obsidian/15" /><span className="h-2.5 w-2.5 rounded-full bg-obsidian/15" /><span className="h-2.5 w-2.5 rounded-full bg-obsidian/15" /></span>
                    <span className="min-w-0 flex-1 truncate bg-white px-3 py-1 text-center text-xs text-obsidian/60">{new URL(b.website).host}</span>
                  </div>
                  <Image src={b.preview.src} width={b.preview.width} height={b.preview.height} alt={b.preview.alt}
                    sizes="(min-width: 1024px) 680px, 100vw" className="h-auto w-full" priority />
                  <span className="sr-only">Visit {b.name} (opens in a new tab)</span>
                </a>
                <figcaption className="mt-3 flex items-center gap-2 text-sm text-obsidian/65">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  Live at <a href={b.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 underline underline-offset-4 hover:text-gold-deep">{new URL(b.website).host}<ArrowUpRight size={14} aria-hidden /></a>
                </figcaption>
              </figure>
            )}
            <div><h2 className="font-serif text-4xl">Overview</h2><p className="mt-4 text-lg leading-relaxed text-obsidian/75">{b.overview}</p></div>
            <div><h2 className="font-serif text-4xl">Purpose</h2><p className="mt-4 text-lg leading-relaxed text-obsidian/75">{b.purpose}</p></div>
            <div>
              <h2 className="font-serif text-4xl">Products &amp; Services</h2>
              <ul className="mt-4 border-t border-obsidian/10">{b.offerings.map((o) => <li key={o} className="flex items-center gap-3 border-b border-obsidian/10 py-4"><span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-gold" />{o}</li>)}</ul>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Key Developments</h2>
              <p className="mt-4 text-obsidian/65">{b.developments.length ? b.developments.join(" ") : "Updates will be published here as they are confirmed."}</p>
            </div>
            {related.length > 0 && (
              <div>
                <h2 className="font-serif text-4xl">Related Announcements</h2>
                <ul className="mt-4 space-y-1">{related.map((a) => <li key={a.slug}><Link href={`/insights/${a.slug}`} className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold-deep">{a.title}</Link></li>)}</ul>
              </div>
            )}
          </div>
          <aside className="h-fit border border-obsidian/10 bg-white p-8 lg:sticky lg:top-28">
            <dl className="space-y-4 text-sm">
              <div><dt className="eyebrow">Classification</dt><dd className="mt-1">{b.type}</dd></div>
              <div><dt className="eyebrow">Status</dt><dd className="mt-1 flex items-center gap-2"><span aria-hidden className={`h-2 w-2 rounded-full ${b.status === "Operating" ? "bg-emerald-600" : b.status === "In development" ? "bg-gold" : "bg-obsidian/40"}`} />{b.status}</dd></div>
              <div><dt className="eyebrow">Industry</dt><dd className="mt-1">{b.industry}</dd></div>
            </dl>
            <div className="mt-8 grid gap-3">
              {b.website ? (
                <a href={b.website} target="_blank" rel="noopener noreferrer" className="btn btn-dark w-full">
                  Visit {b.name} <ArrowUpRight size={16} aria-hidden className="icon" /><span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <p className="text-sm text-obsidian/65">An official website will be linked here once available.</p>
              )}
              <Link href={`/partnerships?type=${encodeURIComponent("Business partnership")}#enquiry`} className={`btn w-full ${b.website ? "btn-outline" : "btn-dark"}`}>
                Discuss a partnership
              </Link>
            </div>
            <Link href="/businesses" className="text-link mt-4"><ArrowLeft size={14} aria-hidden className="shrink-0" />All businesses</Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
