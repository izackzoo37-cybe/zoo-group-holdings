import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { jobs } from "@/content/careers";

export const metadata: Metadata = { title: "Careers", description: "Careers and internships at Zoo Group Holdings.", alternates: { canonical: "/careers" } };

export default function Careers() {
  const open = jobs.filter((j) => j.open);
  return (
    <>
      <PageHeader eyebrow="Careers" title="Build with us." intro="Join a group of builders creating enterprises with lasting value." />
      <Section tone="ivory">
        <h2 className="font-serif text-4xl">Open positions</h2>
        {open.length === 0 ? (
          <p className="mt-4 max-w-2xl text-obsidian/70">There are no open positions right now. You are welcome to submit a speculative application below.</p>
        ) : (
          <ul className="mt-8 divide-y divide-obsidian/10 border-y border-obsidian/10">
            {open.map((j) => (
              <li key={j.slug} className="py-6">
                <p className="eyebrow">{j.type} · {j.location}</p>
                <h3 className="mt-1 font-serif text-3xl">{j.title}</h3>
                <p className="mt-2 text-sm text-obsidian/65">{j.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <Section tone="white">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl">Apply</h2>
          <div className="mt-8">
            <EnquiryForm defaultType="Career application" types={["Career application"]} cv />
          </div>
        </div>
      </Section>
    </>
  );
}
