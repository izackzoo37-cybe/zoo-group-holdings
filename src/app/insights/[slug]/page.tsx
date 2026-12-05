import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/ui";
import { getArticle, publishedArticles } from "@/content/articles";
import { site } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return publishedArticles().map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/insights/${a.slug}` }, openGraph: { type: "article", publishedTime: a.date, title: a.title, description: a.excerpt } };
}

export default async function Article({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const url = `${site.url}/insights/${a.slug}`;
  const related = publishedArticles().filter((r) => a.related?.includes(r.slug));
  return (
    <>
      <PageHeader eyebrow={`${a.category} · ${new Date(a.date).toLocaleDateString("en-KE", { dateStyle: "long" })}`} title={a.title} crumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }]} />
      <Section tone="ivory">
        <article className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed text-obsidian/80">
          <p className="eyebrow">By {a.author}</p>
          {a.body.map((p, i) => <p key={i}>{p}</p>)}
          <div className="flex flex-wrap items-center gap-x-5 border-t border-obsidian/10 pt-6 text-sm">
            <span className="eyebrow">Share</span>
            <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold-deep" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
            <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold-deep" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title)}`}>X</a>
            <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold-deep" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(a.title + " " + url)}`}>WhatsApp</a>
          </div>
        </article>
        {related.length > 0 && (
          <div className="mx-auto mt-16 max-w-2xl">
            <h2 className="font-serif text-3xl">Related</h2>
            <ul className="mt-4 space-y-1">{related.map((r) => <li key={r.slug}><Link className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold-deep" href={`/insights/${r.slug}`}>{r.title}</Link></li>)}</ul>
          </div>
        )}
        <div className="mx-auto mt-12 max-w-2xl"><Link href="/insights" className="text-link"><ArrowLeft size={14} aria-hidden className="shrink-0" />All insights</Link></div>
      </Section>
    </>
  );
}
