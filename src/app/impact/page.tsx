import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Our Impact", description: "Zoo Group Holdings' focus on education, youth mentorship, entrepreneurship, skills and digital opportunity.", alternates: { canonical: "/impact" } };

const areas = [
  ["Education", "Technology and tools that help schools and learners."],
  ["Youth Mentorship", "Guidance that helps young people plan and build their futures."],
  ["Entrepreneurship", "Support for people starting and growing enterprises."],
  ["Skills Development", "Practical skills for work and business."],
  ["Community Engagement", "Working with the communities our businesses serve."],
  ["Digital Opportunity", "Widening access to digital tools and markets."],
];

export default function Impact() {
  return (
    <>
      <PageHeader eyebrow="Our Impact" title="Opportunity is how we measure progress." intro="These are the areas our group is committed to. Verified project results, photographs and reports will be published as they become available." />
      <Section tone="ivory">
        <div className="grid gap-px bg-obsidian/10 md:grid-cols-2 lg:grid-cols-3">
          {areas.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="bg-ivory p-8">
              <h2 className="font-serif text-3xl">{t}</h2>
              <p className="mt-3 text-sm text-obsidian/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="white">
        <h2 className="font-serif text-4xl">Impact Reports</h2>
        <p className="mt-4 max-w-2xl text-obsidian/65">No impact reports have been published yet. Future reports will appear here.</p>
      </Section>
    </>
  );
}
