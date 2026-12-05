import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Section, Heading, BusinessCard, ProposeVentureCard } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { activeBusinesses } from "@/content/businesses";
import { publishedArticles } from "@/content/articles";
import { industries, site } from "@/config/site";
import { leaders } from "@/content/leadership";

const pillars = [
  ["Strategic business development", "Identifying, shaping and growing enterprises with clear purpose."],
  ["Innovation-led growth", "Using technology to build businesses that adapt and endure."],
  ["Enterprise building", "Developing independent businesses with their own identity and leadership."],
  ["Sustainable value creation", "Prioritising lasting outcomes over short-term gains."],
  ["Long-term partnerships", "Collaborating with organisations that share our commitment to progress."],
];
const impact = ["Youth empowerment", "Entrepreneurship", "Education", "Skills development", "Digital inclusion", "Business opportunities"];

export default function Home() {
  const biz = activeBusinesses();
  const news = publishedArticles().slice(0, 3);
  return (
    <>
      <Hero />

      <Section tone="ivory" id="the-group">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Heading eyebrow="The Group" title="A parent group built to develop enterprises." />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-obsidian/75">
                Zoo Group Holdings is the parent business group responsible for developing, managing and strategically overseeing a portfolio of independent businesses, ventures and technology products.
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-obsidian/65">
                Our philosophy is simple: build enterprises with discipline, back them with innovation, and measure success by the lasting value they create for customers, partners and communities. We are headquartered in Kenya, with ambitions for regional and international growth.
              </p>
              <Link href="/about" className="btn btn-dark mt-9">About the Group</Link>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <blockquote className="border-l-2 border-gold bg-white p-10 md:p-14">
              <p className="font-serif text-3xl font-light leading-snug md:text-4xl">“{site.supporting}”</p>
            </blockquote>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading eyebrow="Our Businesses" title="A growing portfolio, one shared standard." tone="dark" />
          <Link href="/businesses" className="text-link shrink-0">View full portfolio <ArrowRight size={14} aria-hidden className="icon-move" /></Link>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {biz.map((b, i) => <BusinessCard key={b.slug} b={b} i={i} />)}
          {biz.length % 3 !== 0 && <ProposeVentureCard i={biz.length} />}
        </div>
      </Section>

      <Section tone="white">
        <Heading eyebrow="Investment Philosophy" title="Patient, purposeful and built to last." />
        <div className="mt-14 grid gap-px bg-obsidian/10 md:grid-cols-2 lg:grid-cols-5">
          {pillars.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="bg-white p-7">
              <span aria-hidden className="font-serif text-4xl text-gold-deep">0{i + 1}</span>
              <h3 className="mt-4 font-display text-sm font-semibold leading-snug">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-obsidian/70">{d}</p>
            </Reveal>
          ))}
        </div>
        <Link href="/investment" className="btn btn-dark mt-12">Our Investment Approach <ArrowRight size={16} aria-hidden className="icon icon-move" /></Link>
      </Section>

      <Section tone="ivory">
        <Heading eyebrow="Industries" title="Where we build." />
        <ul className="mt-14 divide-y divide-obsidian/10 border-y border-obsidian/10">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.name} delay={i * 0.04}>
              <div className="grid gap-2 py-7 md:grid-cols-[1fr_1.4fr] md:items-baseline">
                <h3 className="font-serif text-3xl md:text-4xl">{ind.name}</h3>
                <p className="text-obsidian/70">{ind.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="dark">
        <Heading eyebrow="Impact & Development" title="Opportunity is the measure of progress." tone="dark" />
        <ul className="mt-14 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {impact.map((i) => (
            <li key={i} className="flex items-center gap-3 font-serif text-2xl text-white/90 md:text-3xl">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{i}
            </li>
          ))}
        </ul>
        <Link href="/impact" className="btn btn-ghost mt-12">Our Impact</Link>
      </Section>

      <Section tone="white">
        <Heading eyebrow="Leadership" title="Accountable leadership, steady direction." />
        <p className="mt-8 max-w-2xl text-obsidian/70">
          {leaders.length ? "Meet the people guiding the group." : "Our leadership profiles will be published here once confirmed."}
        </p>
        <Link href="/leadership" className="btn btn-dark mt-9">Leadership</Link>
      </Section>

      <Section tone="ivory">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading eyebrow="Insights" title="Perspectives from the group." />
          <Link href="/insights" className="text-link shrink-0">All insights <ArrowRight size={14} aria-hidden className="icon-move" /></Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {news.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08} className="h-full">
              <Link href={`/insights/${a.slug}`} className="card card-link group flex h-full flex-col p-8">
                <p className="eyebrow">{a.category}</p>
                <h3 className="mt-3 font-serif text-2xl leading-snug">{a.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-obsidian/70">{a.excerpt}</p>
                <span aria-hidden className="mt-6 flex items-center gap-2 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep">Read <ArrowRight size={14} aria-hidden className="icon-move" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <section aria-labelledby="cta-title" className="relative overflow-hidden bg-charcoal py-24 text-white md:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(212,175,55,0.16),transparent_60%)]" />
        <div className="container-x relative text-center">
          <p className="eyebrow">Work with us</p>
          <h2 id="cta-title" className="h-display mx-auto mt-5 max-w-3xl text-4xl md:text-6xl">Let’s Build Something That Creates Lasting Value.</h2>
          <p className="mx-auto mt-6 max-w-xl text-white/70">Tell us what you have in mind. Choose a starting point and we will route your message to the right people.</p>
          <ul className="mt-10 flex flex-wrap justify-center gap-3 text-xs">
            {[["Partnership enquiries", "Business partnership"], ["Corporate collaboration", "Corporate client enquiry"], ["Business proposals", "General proposal"], ["Institutional partnerships", "Institutional collaboration"]].map(([l, t]) => (
              <li key={l}>
                <Link href={`/partnerships?type=${encodeURIComponent(t)}#enquiry`} className="inline-flex min-h-[48px] items-center rounded-full border border-white/25 px-6 font-display uppercase tracking-[0.18em] hover:border-gold hover:bg-gold hover:text-obsidian">{l}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
