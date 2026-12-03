import type { Metadata } from "next";
import { PageHeader, Section, Heading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = { title: "Investment & Business Development", description: "How Zoo Group Holdings develops enterprises, incubates ventures and approaches partnerships.", alternates: { canonical: "/investment" } };

const blocks = [
  ["Investment Philosophy", "We favour patient, purposeful enterprise building over short-term activity, backing businesses with clear value for customers."],
  ["Strategic Priorities", "Technology and software, digital commerce, education and youth development, business development and enterprise solutions."],
  ["Enterprise Development", "We develop businesses with their own identity, leadership and market focus, supported by group-level guidance."],
  ["Business Incubation", "Early-stage ideas aligned with our priorities can be shaped and tested before becoming standalone ventures."],
  ["Growth Strategy", "We grow by deepening existing businesses, confirming new ventures carefully and forming selective partnerships."],
  ["Partnership Approach", "We work with institutions and collaborators on shared terms, with transparency and mutual benefit."],
];

export default function Investment() {
  return (
    <>
      <PageHeader eyebrow="Investment" title="Investment & business development." intro="Zoo Group Holdings is a business group. It is not a licensed investment manager, regulated fund or public investment scheme." />
      <Section tone="ivory">
        <div className="grid gap-px bg-obsidian/10 md:grid-cols-2 lg:grid-cols-3">
          {blocks.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="bg-ivory p-8">
              <h2 className="font-serif text-3xl">{t}</h2>
              <p className="mt-4 text-sm leading-relaxed text-obsidian/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Heading eyebrow="Enquire" title="Discuss a business opportunity." />
          <EnquiryForm defaultType="Investment discussion" />
        </div>
      </Section>
    </>
  );
}
