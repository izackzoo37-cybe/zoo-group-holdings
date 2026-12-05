import type { Metadata } from "next";
import { PageHeader, Section, BusinessCard, ProposeVentureCard } from "@/components/ui";
import { activeBusinesses } from "@/content/businesses";

export const metadata: Metadata = { title: "Our Businesses", description: "The businesses, brands and divisions of Zoo Group Holdings across technology, commerce, education and business development.", alternates: { canonical: "/businesses" } };

export default function Businesses() {
  return (
    <>
      <PageHeader eyebrow="Our Businesses" title="The Zoo Group portfolio." intro="Each business has its own purpose and identity. Entries are classified accurately: not every brand or product is a separately incorporated subsidiary." />
      <Section tone="dark">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activeBusinesses().map((b, i) => <BusinessCard key={b.slug} b={b} i={i} />)}
          {activeBusinesses().length % 3 !== 0 && <ProposeVentureCard i={activeBusinesses().length} />}
        </div>
      </Section>
    </>
  );
}
