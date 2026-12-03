import type { Metadata } from "next";
import { PageHeader, Section, Heading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { site } from "@/config/site";
import { governanceNote } from "@/content/leadership";

export const metadata: Metadata = { title: "About Us", description: "Zoo Group Holdings is a Kenya-based diversified business group building enterprises, investing in innovation and creating lasting value.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="A group built on enterprise." intro="Zoo Group Holdings develops, manages and oversees a portfolio of independent businesses, ventures and technology products." />
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Heading eyebrow="Our Story" title="From a single idea to a group of enterprises." />
          <Reveal className="space-y-5 text-lg leading-relaxed text-obsidian/75">
            <p>Zoo Group Holdings began with a conviction: that well-built enterprises are among the most powerful ways to create opportunity. From Kenya, we are assembling a portfolio spanning technology, digital commerce, education, youth development and business development.</p>
            <p>Each business in the group keeps its own identity and focus. The parent group provides strategic direction, shared standards and a long-term view, so that every venture can grow with discipline.</p>
          </Reveal>
        </div>
      </Section>
      <Section tone="dark">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal><p className="eyebrow">Vision</p><p className="h-display mt-5 text-3xl md:text-4xl">{site.vision}</p></Reveal>
          <Reveal delay={0.1}><p className="eyebrow">Mission</p><p className="h-display mt-5 text-3xl md:text-4xl">{site.mission}</p></Reveal>
        </div>
      </Section>
      <Section tone="white">
        <Heading eyebrow="Core Values" title="What we hold ourselves to." />
        <dl className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {site.values.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05}>
              <dt className="font-serif text-3xl">{t}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-obsidian/65">{d}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>
      <Section tone="ivory">
        <div className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-4xl">Business Philosophy</h2>
            <p className="mt-5 leading-relaxed text-obsidian/70">We believe in building slowly and well. Businesses should solve real problems, earn trust and be able to stand on their own. Technology is a tool; enterprise is the goal.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-4xl">Strategic Direction</h2>
            <p className="mt-5 leading-relaxed text-obsidian/70">Our focus is on developing the existing portfolio, confirming new ventures carefully, and forming partnerships that expand our reach across the region over time.</p>
          </Reveal>
          <Reveal className="md:col-span-2">
            <h2 className="font-serif text-4xl">Corporate Governance</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-obsidian/70">{governanceNote}</p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
